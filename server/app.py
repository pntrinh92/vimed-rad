"""ViMed demo server: serves the project page and the demo API.

    GET  /api/health      what this server can do
    POST /api/generate    multipart: modality, variant, region, sample, files[] + roles[]  -> {report, ...}
    POST /api/similarity  JSON {reference, candidate, modality}                    -> {bertscore_f1, lexical}

Run from the project_page/ folder:

    pip install -r server/requirements.txt
    uvicorn server.app:app --host 0.0.0.0 --port 8000

Live generation is a plug-in, because the model needs its checkpoints and GPU environment:
point VIMED_GENERATOR at "module:factory" (see server/generator_template.py). Without it the
server still serves the page, the sample cases and BERTScore (if bert-score is installed).

Environment:
    VIMED_GENERATOR        "package.module:factory" returning a generator object (optional)
    VIMED_CORS_ORIGINS     comma-separated origins allowed to call the API from another host,
                           e.g. "https://your-lab.github.io" (default: same origin only)
    VIMED_MAX_UPLOAD_MB    upload limit per request (default 1024)
    VIMED_BERTSCORE        "0" turns BERTScore off (default on when bert-score is importable)
    VIMED_BERTSCORE_DEVICE device for BERTScore (default "cpu", so it never competes with the model)
"""

from __future__ import annotations

import importlib
import importlib.util
import inspect
import logging
import math
import os
import re
import secrets
import tempfile
import threading
import time
import unicodedata
from collections import defaultdict
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

ROOT = Path(__file__).resolve().parents[1]          # project_page/
MODALITIES = ("xray", "ct", "mri", "pet")
ROLES = {
    "xray": {"view1", "view2", "view3", "view4"},
    "ct": {"series"},
    "mri": {"t1", "t2", "flair", "t1c"},
    "pet": {"pet", "ct"},
}
REGIONS = {"chest", "head_neck", "abdomen_pelvis"}   # keys of PET_REGION_PHRASE in jm/data/prompts.py
ALLOWED_EXT = {".png", ".jpg", ".jpeg", ".dcm", ".dicom", ".nii", ".nii.gz", ".npy", ".zip"}
MAX_FILES = 8
MAX_UPLOAD = int(os.environ.get("VIMED_MAX_UPLOAD_MB", "1024")) * 1024 * 1024

log = logging.getLogger("vimed")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")


# --------------------------------------------------------------------------- generator

def load_generator():
    spec = os.environ.get("VIMED_GENERATOR", "").strip()
    if not spec:
        log.info("VIMED_GENERATOR not set: live generation is off")
        return None
    mod_name, _, factory = spec.partition(":")
    module = importlib.import_module(mod_name)
    gen = getattr(module, factory or "create")()
    log.info("generator loaded: %s", getattr(gen, "name", type(gen).__name__))
    return gen


GENERATOR = load_generator()
GEN_LOCK = threading.Lock()      # one GPU: run one generation at a time
# generators may take `sample`: the id of a public sample study when the page sends its untouched files
GEN_TAKES_SAMPLE = GENERATOR is not None and "sample" in inspect.signature(GENERATOR.generate).parameters
SAMPLE_ID = re.compile(r"^(xray|ct|mri|petct)_(train|val|test)_\d{4,6}$")


# --------------------------------------------------------------------------- scoring
# Same algorithms as the paper's scorer (jm/eval/metrics.py) and the page (static/js/metrics.js).
# Texts are NFC-normalized first, as in the page.

HYP_TRUNCATION = {"mri": 1024}
_SENT_END = re.compile(r"(?<=[.!?;])\s+")


def truncate_at_sentence(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    out, total = [], 0
    for sent in _SENT_END.split(text):
        if total + len(sent) > limit:
            break
        out.append(sent)
        total += len(sent) + 1
    if out:
        return " ".join(out).strip()
    clipped = text[:limit]
    return clipped[: clipped.rfind(" ")].strip() if " " in clipped else clipped.strip()


def apply_policy(hypothesis: str, modality: str) -> str:
    limit = HYP_TRUNCATION.get(modality)
    return truncate_at_sentence(hypothesis, limit) if limit else hypothesis


def _tokens(text: str) -> list[str]:
    return re.findall(r"\w+", text.lower(), flags=re.UNICODE)


def _ngrams(tokens, n):
    c = defaultdict(int)
    for i in range(len(tokens) - n + 1):
        c[tuple(tokens[i:i + n])] += 1
    return c


def lexical(reference: str, candidate: str, modality: str) -> dict[str, float]:
    hyp, ref = _tokens(apply_policy(candidate, modality)), _tokens(reference)
    out: dict[str, float] = {}
    if hyp:
        bp = 1.0 if len(hyp) > len(ref) else math.exp(1 - len(ref) / len(hyp))
        log_sum = 0.0
        for n in range(1, 5):
            h, r = _ngrams(hyp, n), _ngrams(ref, n)
            num = sum(min(c, r.get(g, 0)) for g, c in h.items())
            den = max(len(hyp) - n + 1, 0)
            if n > 1:
                num, den = num + 1, den + 1
            p = num / den if den else 0.0
            if p <= 0:
                out[f"bleu{n}"], log_sum = 0.0, float("-inf")
                continue
            log_sum += math.log(p)
            out[f"bleu{n}"] = 100 * bp * math.exp(log_sum / n)
    else:
        out.update({f"bleu{n}": 0.0 for n in range(1, 5)})

    def f1(p, r):
        return 2 * p * r / (p + r) if p + r else 0.0

    for n in (1, 2):
        h, r = _ngrams(hyp, n), _ngrams(ref, n)
        o = sum(min(c, r.get(g, 0)) for g, c in h.items())
        nh, nr = max(len(hyp) - n + 1, 0), max(len(ref) - n + 1, 0)
        out[f"rouge{n}"] = 100 * f1(o / nh if nh else 0.0, o / nr if nr else 0.0)
    prev = [0] * (len(ref) + 1)
    for x in hyp:
        cur = [0]
        for j, y in enumerate(ref):
            cur.append(prev[j] + 1 if x == y else max(cur[j], prev[j + 1]))
        prev = cur
    lcs = prev[-1]
    out["rougeL"] = 100 * f1(lcs / len(hyp) if hyp else 0.0, lcs / len(ref) if ref else 0.0)
    return out


class _BertScore:
    """bert-base-multilingual-cased, layer 9, no idf, no baseline rescaling: the paper's setting."""

    def __init__(self):
        wanted = os.environ.get("VIMED_BERTSCORE", "1") != "0"
        self.available = wanted and importlib.util.find_spec("bert_score") is not None
        self._scorer = None
        self._lock = threading.Lock()

    def score(self, reference: str, candidate: str) -> float:
        with self._lock:
            if self._scorer is None:
                from bert_score import BERTScorer
                self._scorer = BERTScorer(
                    model_type="bert-base-multilingual-cased", num_layers=9, idf=False,
                    rescale_with_baseline=False, use_fast_tokenizer=False,
                    device=os.environ.get("VIMED_BERTSCORE_DEVICE", "cpu"),
                )
            _, _, f1 = self._scorer.score([candidate], [reference], verbose=False)
            return 100 * float(f1.mean().item())


BERT = _BertScore()


# --------------------------------------------------------------------------- app

app = FastAPI(title="ViMed demo API", docs_url="/api/docs", openapi_url="/api/openapi.json")
_origins = [o.strip() for o in os.environ.get("VIMED_CORS_ORIGINS", "").split(",") if o.strip()]
if _origins:
    app.add_middleware(CORSMiddleware, allow_origins=_origins, allow_methods=["GET", "POST"], allow_headers=["Content-Type"])


@app.exception_handler(Exception)
async def _unhandled(request: Request, exc: Exception):           # never leak a traceback to the page
    log.exception("unhandled error on %s", request.url.path)
    return JSONResponse({"detail": "Internal server error."}, status_code=500)


@app.get("/api/health")
def health() -> dict[str, Any]:
    g = GENERATOR
    return {
        "ok": True,
        "generate": g is not None,
        "model": getattr(g, "name", None) if g else None,
        "variants": list(getattr(g, "variants", ["joint_f"])) if g else [],
        "modalities": list(getattr(g, "modalities", MODALITIES)) if g else [],
        "bertscore": BERT.available,
    }


def _ext(name: str) -> str:
    n = (name or "").lower()
    return ".nii.gz" if n.endswith(".nii.gz") else Path(n).suffix


@app.post("/api/generate")
async def generate(
    modality: str = Form(...),
    variant: str = Form("joint_f"),
    region: str = Form("chest"),
    files: list[UploadFile] = File(...),
    roles: list[str] = Form([]),
    sample: str = Form(""),
):
    if GENERATOR is None:
        raise HTTPException(503, "No model is loaded on this server (VIMED_GENERATOR is not set).")
    if modality not in MODALITIES:
        raise HTTPException(400, f"Unknown modality {modality!r}.")
    if modality not in getattr(GENERATOR, "modalities", MODALITIES):
        raise HTTPException(400, f"The loaded model does not serve {modality}.")
    if not files or len(files) > MAX_FILES:
        raise HTTPException(400, f"Send between 1 and {MAX_FILES} files.")
    if roles and len(roles) != len(files):
        raise HTTPException(400, "roles must match files one to one.")
    if region not in REGIONS:
        raise HTTPException(400, f"Unknown region {region!r}.")
    if sample and not SAMPLE_ID.match(sample):
        raise HTTPException(400, "Malformed sample id.")

    with tempfile.TemporaryDirectory(prefix="vimed_") as tmp:
        saved, total = [], 0
        for i, up in enumerate(files):
            ext = _ext(up.filename)
            if ext not in ALLOWED_EXT:
                raise HTTPException(400, f"File type {ext or '(none)'} is not accepted.")
            role = roles[i] if roles else ("series" if modality == "ct" else f"view{i + 1}")
            if role not in ROLES[modality]:
                raise HTTPException(400, f"Role {role!r} does not fit {modality}.")
            path = Path(tmp) / f"{i:02d}_{role}_{secrets.token_hex(4)}{ext}"   # never trust the client's file name
            with open(path, "wb") as fh:
                while chunk := await up.read(1 << 20):
                    total += len(chunk)
                    if total > MAX_UPLOAD:
                        raise HTTPException(413, f"Upload larger than {MAX_UPLOAD // (1024 * 1024)} MB.")
                    fh.write(chunk)
            saved.append((role, path))

        def _run():
            with GEN_LOCK:
                extra = {"sample": sample or None} if GEN_TAKES_SAMPLE else {}
                return GENERATOR.generate(modality=modality, files=saved, variant=variant, region=region, **extra)

        t0 = time.perf_counter()
        try:
            report = await run_in_threadpool(_run)
        except ValueError as e:                       # the generator rejects the input: tell the user why
            raise HTTPException(400, str(e)) from e
        elapsed = int(1000 * (time.perf_counter() - t0))
    log.info("generated %s report in %d ms", modality, elapsed)  # no file names, no report text
    return {"report": unicodedata.normalize("NFC", report or ""), "model": getattr(GENERATOR, "name", None),
            "variant": variant, "elapsed_ms": elapsed}


class SimilarityIn(BaseModel):
    reference: str = Field(..., max_length=50_000)
    candidate: str = Field(..., max_length=50_000)
    modality: str = "xray"


@app.post("/api/similarity")
async def similarity(body: SimilarityIn):
    if body.modality not in MODALITIES:
        raise HTTPException(400, f"Unknown modality {body.modality!r}.")
    ref = unicodedata.normalize("NFC", body.reference)
    cand = unicodedata.normalize("NFC", body.candidate)
    out: dict[str, Any] = {"lexical": lexical(ref, cand, body.modality), "bertscore_f1": None}
    if BERT.available and ref.strip() and cand.strip():
        out["bertscore_f1"] = await run_in_threadpool(BERT.score, ref, apply_policy(cand, body.modality))
    return out


# The page itself (mounted last so /api/* wins). Only the site folders are exposed, not server/.
app.mount("/static", StaticFiles(directory=ROOT / "static"), name="static")


@app.get("/", include_in_schema=False)
def index():
    return FileResponse(ROOT / "index.html")

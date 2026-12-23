# Demo server

`app.py` serves the page and three endpoints. Interactive docs: `/api/docs`.

| Endpoint | In | Out |
|---|---|---|
| `GET /api/health` | | `{ok, generate, model, variants, modalities, bertscore}` |
| `POST /api/generate` | multipart: `modality` (xray, ct, mri, pet), `variant`, `region` (PET/CT: chest, head_neck, abdomen_pelvis), `sample` (id of a sample study when its files are sent untouched), `files` + `roles` in the same order | `{report, model, variant, elapsed_ms}` |
| `POST /api/similarity` | JSON `{reference, candidate, modality}` | `{bertscore_f1, lexical}` (0-100) |

Roles: X-ray `view1`..`view4`; CT `series`; MRI `t1`, `t2`, `flair`, `t1c`; PET/CT `pet`, `ct`.
Accepted files: `.png .jpg .jpeg .dcm .nii .nii.gz .npy .zip` (a zipped DICOM series).

## Run

```bash
cd project_page
pip install -r server/requirements.txt
uvicorn server.app:app --host 0.0.0.0 --port 8000
```

## Plug in the model

Live generation needs the model, so it is a plug-in. Implement `create()` returning an object with

```python
name = "ViMed Joint-F"
variants = ("joint_f",)
modalities = ("xray", "ct", "mri", "pet")
def generate(self, modality, files, variant, region, sample=None) -> str: ...   # files: [(role, Path), ...]
```

`generator_template.py` lists the preprocessing per modality (paper Table A5), where the encoders
and `JointVLM.generate` live in `JointModalities/exp_jointft_20261111`, and a safe zip extractor.
Then:

```bash
VIMED_GENERATOR="server.generator_template:create" uvicorn server.app:app --host 0.0.0.0 --port 8000
```

Requests run one at a time (one GPU). Raise `ValueError` for unusable input; its message is shown
to the user.

## Page on GitHub Pages, model on a lab machine

1. Run the server where the model is, behind HTTPS (the browser blocks an `http://` API called from
   an `https://` page).
2. `VIMED_CORS_ORIGINS="https://<your-pages-domain>"` on the server.
3. `api: "https://<server>/api"` in `static/js/config.js`.

## Settings

| Variable | Default | |
|---|---|---|
| `VIMED_GENERATOR` | unset | `module:factory` of the model plug-in |
| `VIMED_CORS_ORIGINS` | unset | origins allowed to call the API from another host |
| `VIMED_MAX_UPLOAD_MB` | 1024 | upload limit per request |
| `VIMED_BERTSCORE` | 1 | `0` turns BERTScore off |
| `VIMED_BERTSCORE_DEVICE` | cpu | keeps BERTScore off the model's GPU |

## Uploads

Each request writes its files to a fresh temporary folder under random names and deletes the folder
when the request ends. Client file names are never used as paths. Logs record the modality and the
timing, not file names or report text.

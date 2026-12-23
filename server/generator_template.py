"""Template: plug the ViMed model into the demo server.

The server calls, one request at a time:

    text = generator.generate(modality=..., files=[(role, Path), ...], variant=..., region=...)

    modality  "xray" | "ct" | "mri" | "pet"
    files     roles: xray view1..view4 · ct series · mri t1, t2, flair, t1c · pet pet, ct
              extensions: .png .jpg .jpeg .dcm .nii .nii.gz .npy .zip (a DICOM series)
    variant   "joint_f" | "joint_i" | "single" (only what `variants` lists is offered)
    region    PET/CT body region: "chest" | "head_neck" | "abdomen_pelvis" (as in jm/data/prompts.py)
    sample    id of a public sample study (e.g. "ct_test_0011") when the page sends that sample's files
              untouched; they are web-sized copies, so a generator may load the full-resolution study
              from the public release instead. None for the user's own files.

Raise ValueError("...") for input the model cannot use; the message is shown to the user.

To wire it to the real pipeline (paths refer to JointModalities/exp_jointft_20261111):
 1. Preprocess each upload the way the training data was built (paper Table A5, Appendix A.3):
      X-ray   DICOM -> 8-bit grayscale with rescale + VOI, then min-max; up to 4 views; 448 x 448
              (jm/encoders/xray_medsiglip.py uses monai Resize, mode "area")
      CT      series -> NIfTI (dicom2nifti), HU; M3D preprocessing to 32 x 256 x 256
              (percentile 0.5-99.5, crop, resize: the feature_reextract_20261111 scripts)
      MRI     map series to T1/T2/FLAIR/T1c; RAS+, 1 mm, HD-BET skull strip, crop to the brain;
              128^3 patches, z-score inside the mask; zero-fill and mask a missing sequence
      PET/CT  one region volume, 140 x 480 x 480, scaled to [0, 1] (ViMed-PET protocol)
 2. Run the frozen encoder of that modality (jm/encoders/*.py, after the Phase 2 weights) to get
    the same tensor the feature cache holds.
 3. Build a one-sample batch the way jm/data/cache_dataset.py + collate.py do for task "report",
    with the fixed report prompt (generate.py --report-ask-index 0).
 4. JointVLM.generate(batch, do_sample=False) with the Joint-F visual weights and LoRA
    (greedy decoding, as in the paper), decode with skip_special_tokens=True.

Then start the server with:

    VIMED_GENERATOR="server.generator_template:create" uvicorn server.app:app --host 0.0.0.0 --port 8000
"""

from __future__ import annotations

import zipfile
from pathlib import Path


class ViMedGenerator:
    name = "ViMed Joint-F"
    variants = ("joint_f",)
    modalities = ("xray", "ct", "mri", "pet")

    def __init__(self) -> None:
        # Load encoders, projector/resampler weights, Qwen3-4B-Instruct-2507 and the LoRA adapter
        # once, on the GPU, here.
        raise NotImplementedError(
            "ViMedGenerator is a template: load the checkpoints in __init__ and implement generate() "
            "(see the module docstring) before setting VIMED_GENERATOR."
        )

    def generate(self, modality: str, files: list[tuple[str, Path]], variant: str = "joint_f",
                 region: str = "chest", sample: str | None = None) -> str:
        raise NotImplementedError


def create() -> ViMedGenerator:
    return ViMedGenerator()


def safe_extract_zip(path: Path, dest: Path, max_files: int = 4000, max_bytes: int = 4 << 30) -> list[Path]:
    """Unpack an uploaded DICOM series without path traversal or zip bombs."""
    dest = dest.resolve()
    out: list[Path] = []
    with zipfile.ZipFile(path) as zf:
        infos = [i for i in zf.infolist() if not i.is_dir()]
        if len(infos) > max_files:
            raise ValueError(f"The zip holds more than {max_files} files.")
        if sum(i.file_size for i in infos) > max_bytes:
            raise ValueError("The zip unpacks to more than the allowed size.")
        for i, info in enumerate(infos):
            target = (dest / f"{i:05d}_{Path(info.filename).name}").resolve()
            if dest not in target.parents:
                raise ValueError("Unsafe path inside the zip.")
            with zf.open(info) as src, open(target, "wb") as dst:
                dst.write(src.read())
            out.append(target)
    return out

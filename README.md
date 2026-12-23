# ViMed-Rad project page

Project page for *Unifying Medical Vision-Language Learning across Imaging Modalities in
Vietnamese: A Multimodal Dataset and Benchmark* (ICLR 2027). The layout and visual language
are adapted from the [ROAM project page](https://roam-hiking.github.io/).

The page is static HTML/CSS/JS with no build step. One optional Python server adds live report
generation and BERTScore.

## View it

```bash
cd project_page
python -m http.server 8000              # static: sample cases and the similarity check work
# or, with the demo API (live generation once a model is plugged in, BERTScore):
pip install -r server/requirements.txt
uvicorn server.app:app --host 0.0.0.0 --port 8000
```

Open http://localhost:8000. On a remote machine in VS Code, forward port 8000 from the Ports panel.

## What is where

| Path | Content |
|---|---|
| `index.html` | All sections and their text |
| `static/css/site.css` | Styles |
| `static/js/config.js` | **Links (paper, arXiv, dataset, code) and the inference API URL.** Edit this file |
| `static/js/main.js` | Navigation, hero, the interactive figures |
| `static/js/demo.js` | The demo: upload, previews, generation, similarity |
| `static/js/metrics.js` | Similarity metrics and the approximate finding check |
| `static/js/volume.js` | In-browser previews of NIfTI, NumPy and uncompressed DICOM |
| `static/data/paper.js` | Every number shown on the page, with the table or figure it comes from |
| `static/data/cases.js` | The four test cases of Figs. 6-9 (hero card, benchmark examples) |
| `static/data/samples.js`, `static/samples/` | The demo's sample studies (29: X-ray 8, CT 8, MRI 7, PET/CT 6): web-sized files, thumbnails, reference reports and stored predictions |
| `static/img/` | Figures cropped from the paper PDF |
| `static/img/hero/` | Hero images, all from the four test studies of Figs. 6-9, built from the LaTeX figure sources (`Multimodal_Radiology_Report_Generation/figures/prompt_inputs`, `examples_fig`). The background cine loops use the Fig. 11 model inputs with the slice-number badges removed; only slices whose badge sat on the background are kept, so no anatomy is painted in. The card uses the Fig. 6-9 panels without their printed labels; the MRI background is set to black and PET is shown with an inverted grey scale (bright = FDG uptake). |
| `server/` | Demo API (`app.py`), model plug-in template, its README |

## Before publishing

1. **Links**: fill `links` in `static/js/config.js`. A button without a link shows "(soon)".
2. **Sample studies** (`static/data/samples.js`, `static/samples/`, about 66 MB, fetched only when a
   visitor loads one): studies of the anonymous public ViMed-Rad sample, test split (PET/CT: public
   scans that the experiments held out). Images are re-sized copies of the released files (NIfTI headers
   carry no text fields); reports are the references and the stored test-set predictions of Single,
   Joint-I and Joint-F, with dates removed. They were chosen for good agreement (translated GREEN,
   findings caught), and the page says so. The build scripts read private ID maps and live outside this
   folder, in `../project_page_tools/`.
3. **Live generation**: on GitHub Pages there is no server. Set `api` in `config.js` to the URL of
   a running `server/app.py` (and allow the page's origin there, see `server/README.md`), or to
   `""` to hide live generation. With `"auto"` the page looks for `/api` on its own host and falls
   back to sample cases and scoring when it finds nothing.

## Deploy on GitHub Pages

Copy everything except `server/` into the Pages repository (or point Pages at this folder) and
push. The page loads its fonts from Google Fonts and nothing else from outside.

## How the similarity check works

All in the browser (`static/js/metrics.js`):

- **BLEU-1..4, ROUGE-1/2/L**: a port of the paper's scorer (`jm/eval/metrics.py`): syllable
  tokens (lower-cased `\w+`), +1 smoothing for n > 1, F1 for ROUGE, and the MRI rule that cuts the
  hypothesis at 1,024 characters. It reproduces the Python scorer exactly on NFC text. Unlike the
  Python scorer, it normalizes text to NFC first. (324 of the 365 MRI test references, 145 X-ray
  and 15 CT references are stored in decomposed NFD form, which the Python scorer splits at every
  diacritic.)
- **BERTScore**: only with the server (mBERT, layer 9, no rescaling, as in the paper).
- **Findings check**: Vietnamese keyword patterns with simple negation and hedging, scored like the
  paper (TP / FP / FN; agreeing on "absent" earns nothing). It is an approximation for one report
  pair, not the paper's GPT-4o extractor.

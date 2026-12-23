/* Site settings. Edit this file, not the page. */
window.VIMED_CONFIG = {
  /* Inference server for live report generation (server/app.py implements it).
     "auto": use /api on the same origin. This works when server/app.py serves the page.
     A full URL, e.g. "https://gpu-box.example.org/api": use when the page is hosted
       elsewhere (GitHub Pages) and the model runs on another machine. That server must allow
       the page's origin (VIMED_CORS_ORIGINS in server/app.py).
     "": no live generation; the demo keeps the sample cases and the similarity check.
     The URL parameter ?api=... overrides this value for a single visit. */
  api: "",

  /* Header and release buttons. An empty link shows the button as "(soon)";
     an empty arXiv link hides that button. */
  links: {
    paper: "",
    arxiv: "",
    dataset: "",
    code: ""
  }
};

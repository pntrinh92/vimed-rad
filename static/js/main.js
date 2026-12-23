/* ViMed-Rad project page: navigation, reveal, hero, and the paper's interactive figures. */
(function () {
  "use strict";
  var D = window.VIMED, CASES = window.VIMED_CASES || [], CFG = window.VIMED_CONFIG || {};
  var MODS = ["xray", "ct", "mri", "pet"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fmt(v, d) { return v == null ? "–" : Number(v).toFixed(d == null ? 2 : d); }
  function int(v) { return v == null ? "–" : Number(v).toLocaleString("en-US"); }
  function modName(m) { return D.modalities[m].name; }
  window.VimedUI = { el: el, fmt: fmt, int: int };

  /* ---------------- links from config ---------------- */
  $$("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link"), href = (CFG.links || {})[key];
    if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; return; }
    if (key === "arxiv") { a.hidden = true; return; }
    a.classList.add("disabled"); a.setAttribute("aria-disabled", "true"); a.removeAttribute("href");
    var s = a.querySelector("span"); if (s) s.textContent = s.textContent + " (soon)";
  });

  /* ---------------- nav, progress, active section ---------------- */
  var nav = $("#nav"), progress = $("#progress"), hero = $("#top");
  var navLinks = $$(".nav ul a"), sections = navLinks.map(function (a) { return $(a.getAttribute("href")); });
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("show", y > hero.offsetHeight * 0.6);
    progress.style.width = (h > 0 ? Math.min(100, 100 * y / h) : 0) + "%";
    var cur = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) cur = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- reveal on scroll ---------------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (n) { io.observe(n); });
  } else $$(".rv").forEach(function (n) { n.classList.add("in"); });

  /* ---------------- tooltip (shared) ---------------- */
  var tip = $("#tip");
  function showTip(target, ev) {
    var t = target.getAttribute("data-tip"); if (!t) return;
    var parts = t.split("\n");
    tip.textContent = "";
    tip.appendChild(el("b", null, parts[0]));
    parts.slice(1).forEach(function (p) { tip.appendChild(el("span", null, p)); tip.appendChild(document.createElement("br")); });
    tip.classList.add("show");
    var r = target.getBoundingClientRect(), x = ev && ev.clientX != null ? ev.clientX : r.left + r.width / 2, y = ev && ev.clientY != null ? ev.clientY : r.top;
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(window.innerWidth - tw - 8, x + 12)) + "px";
    tip.style.top = Math.max(8, y - th - 12) + "px";
  }
  function hideTip() { tip.classList.remove("show"); }
  document.addEventListener("pointermove", function (e) { var t = e.target.closest && e.target.closest("[data-tip]"); if (t) showTip(t, e); else hideTip(); });
  document.addEventListener("focusin", function (e) { if (e.target.hasAttribute && e.target.hasAttribute("data-tip")) showTip(e.target); });
  document.addEventListener("focusout", hideTip);
  window.addEventListener("scroll", hideTip, { passive: true });
  window.VimedUI.hideTip = hideTip;

  /* ---------------- lightbox ---------------- */
  var lb = $("#lb"), lbImg = $("img", lb), lbCap = $(".lbcap", lb), lbList = [], lbIdx = 0;
  function openLb(i) { lbIdx = (i + lbList.length) % lbList.length; var f = lbList[lbIdx]; lbImg.src = f.querySelector("img").src; lbImg.alt = f.querySelector("img").alt; lbCap.textContent = f.getAttribute("data-cap") || ""; lb.classList.add("open"); $(".x", lb).focus(); }
  function closeLb() { lb.classList.remove("open"); }
  $$("[data-lb]").forEach(function (f) {
    lbList.push(f); f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", "Enlarge: " + (f.getAttribute("data-cap") || "figure"));
    f.addEventListener("click", function () { openLb(lbList.indexOf(f)); });
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(lbList.indexOf(f)); } });
  });
  $(".x", lb).addEventListener("click", closeLb);
  $(".prev", lb).addEventListener("click", function () { openLb(lbIdx - 1); });
  $(".next", lb).addEventListener("click", function () { openLb(lbIdx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb(); else if (e.key === "ArrowLeft") openLb(lbIdx - 1); else if (e.key === "ArrowRight") openLb(lbIdx + 1);
  });

  /* ---------------- BibTeX ---------------- */
  function copyText(text, btn, done) {
    function ok() { if (btn) { var t = btn.textContent; btn.textContent = done || "Copied"; setTimeout(function () { btn.textContent = t; }, 1500); } }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    function fallback() { var ta = el("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (e) { /* ignore */ } ta.remove(); }
  }
  window.VimedUI.copyText = copyText;
  $("#copy").addEventListener("click", function () { copyText($("#bib").textContent, this); });

  /* ---------------- segmented controls helper ---------------- */
  function buttons(container, items, current, onPick, attr) {
    attr = attr || "aria-pressed";
    container.textContent = "";
    items.forEach(function (it) {
      var b = el("button", container.classList.contains("chips") ? "chip" : null, it[1]);
      b.type = "button"; b.setAttribute(attr, String(it[0] === current));
      if (attr === "aria-selected") b.setAttribute("role", "tab");
      b.addEventListener("click", function () {
        $$("button", container).forEach(function (x) { x.setAttribute(attr, String(x === b)); });
        onPick(it[0]);
      });
      container.appendChild(b);
    });
  }
  window.VimedUI.buttons = buttons;

  /* ---------------- bar charts ---------------- */
  function niceMax(v) {
    if (!(v > 0)) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  }
  function drawAxis(axisEl, max) {
    var t = axisEl.querySelector(".ticks"); t.textContent = "";
    for (var i = 0; i <= 4; i++) { var s = el("span", null, String(+(max * i / 4).toFixed(2))); s.style.left = (i * 25) + "%"; t.appendChild(s); }
  }
  /* rows: [{label, tag, cls, bars: [{v, cls, tip}]}] */
  function barChart(container, axisEl, rows, max) {
    container.textContent = "";
    rows.forEach(function (r) {
      var row = el("div", "bar-row" + (r.cls ? " " + r.cls : ""));
      var lbl = el("div", "lbl", r.label);
      if (r.tag) lbl.appendChild(el("small", null, r.tag));
      row.appendChild(lbl);
      var track = el("div", "track" + (r.bars.length > 1 ? " pair" : ""));
      r.bars.forEach(function (b) {
        var bar = el("div", "bar " + (b.v == null ? "na" : (b.cls || "")));
        bar.style.width = b.v == null ? "0" : Math.max(0.4, 100 * b.v / max) + "%";
        bar.tabIndex = 0; bar.setAttribute("data-tip", b.tip); bar.setAttribute("aria-label", b.tip.replace(/\n/g, ", "));
        var val = el("span", "val" + (b.dim ? " dim" : ""), b.v == null ? "n/a" : fmt(b.v));
        bar.appendChild(val); track.appendChild(bar);
      });
      row.appendChild(track);
      container.appendChild(row);
    });
    if (axisEl) drawAxis(axisEl, max);
  }

  function table(container, head, rows) {
    container.textContent = "";
    var t = el("table", "data"), thead = el("thead"), tr = el("tr");
    head.forEach(function (h) { tr.appendChild(el("th", null, h)); });
    thead.appendChild(tr); t.appendChild(thead);
    var tb = el("tbody");
    rows.forEach(function (r) {
      var row = el("tr", r.cls || null);
      r.cells.forEach(function (c) { var td = el("td", c && c.cls ? c.cls : null, c && typeof c === "object" ? c.t : c); row.appendChild(td); });
      tb.appendChild(row);
    });
    t.appendChild(tb); container.appendChild(t);
  }

  $$(".tbl-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var w = $("#tbl-" + b.getAttribute("data-table")), open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open)); w.hidden = !open;
      if (!/Show Table|Hide Table/.test(b.textContent)) b.textContent = open ? "Hide the numbers" : "Show the numbers";
      else b.textContent = b.textContent.replace(open ? "Show" : "Hide", open ? "Hide" : "Show");
    });
  });

  /* ---------------- hero: cine wall + study viewer ----------------
     All images are the four test studies of Figs. 6-9. The wall plays the Fig. 11 model inputs as
     cine loops (slice-number badges removed, only slices whose badge sat on background are kept);
     the card shows the Fig. 6-9 panels with their labels moved into HTML (MRI background set to black,
     PET shown with an inverted grey scale so that bright = FDG uptake). */
  (function hero() {
    var H = "static/img/hero/";
    var CINE = {
      ct: { src: H + "ct_cine.jpg", n: 8, cols: 5, rows: 2 },
      mri: { src: H + "mri_cine.jpg", n: 10, cols: 5, rows: 3 },   // the last two slices are nearly empty
      pet: { src: H + "pet_cine.jpg", n: 22, cols: 10, rows: 3 }
    };
    function spritePos(c, k) {
      var col = k % c.cols, row = Math.floor(k / c.cols);
      return (c.cols > 1 ? 100 * col / (c.cols - 1) : 0) + "% " + (c.rows > 1 ? 100 * row / (c.rows - 1) : 0) + "%";
    }
    function pingPong(t, n) { var p = 2 * (n - 1); if (p <= 0) return 0; var k = t % p; return k < n ? k : p - k; }

    var wall = $("#hero-wall"), heroEl = $("#top"), tiles = [], tick = 0, timer = null, onScreen = true, seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }   // same wall on every load
    function buildWall() {
      if (!wall) return;
      wall.textContent = ""; tiles = []; seed = 7;
      var S = 206, cols = Math.ceil((heroEl.offsetWidth + 180) / S) + 1, rows = Math.ceil((heroEl.offsetHeight + 180) / S) + 1;
      var kinds = ["ct", "mri", "pet", "ct", "mri", "pet", "xray"];   // X-ray is one still image: show it less often
      var grid = [];
      for (var r = 0; r < rows; r++) {
        grid.push([]);
        for (var c = 0; c < cols; c++) {
          var k0 = (c + 3 * r + (rnd() < 0.3 ? 1 : 0)) % kinds.length, kind = kinds[k0];
          // never the same kind next to itself (left or above)
          for (var tries = 1; tries < kinds.length && ((c && grid[r][c - 1] === kind) || (r && grid[r - 1][c] === kind)); tries++) kind = kinds[(k0 + tries) % kinds.length];
          grid[r].push(kind);
          var t = el("div", "t " + kind);
          if (kind === "xray") t.style.backgroundImage = "url(" + H + "xray.jpg)";
          else {
            var cd = CINE[kind];
            t.style.backgroundImage = "url(" + cd.src + ")";
            t.style.backgroundSize = (cd.cols * 100) + "% " + (cd.rows * 100) + "%";
            tiles.push({ el: t, c: cd, phase: Math.floor(rnd() * 2 * cd.n), slow: rnd() < 0.45 ? 2 : 1 });
          }
          wall.appendChild(t);
        }
      }
      wall.style.gridTemplateColumns = "repeat(" + cols + ", 200px)";
      drawWall();
    }
    function drawWall() { tiles.forEach(function (x) { x.el.style.backgroundPosition = spritePos(x.c, pingPong(Math.floor(tick / x.slow) + x.phase, x.c.n)); }); }
    function play() { if (timer || reduceMotion) return; timer = setInterval(function () { tick++; drawWall(); }, 110); }
    function pause() { clearInterval(timer); timer = null; }
    buildWall();
    var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { buildWall(); drawView(); }, 200); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen && !document.hidden) play(); else pause(); }).observe(heroEl);
    } else play();
    document.addEventListener("visibilitychange", function () { if (document.hidden) pause(); else if (onScreen) play(); });

    /* study viewer in the card */
    var VIEWS = {
      xray: { src: H + "card_xray.jpg", cols: 1, rows: 1, labels: ["Frontal radiograph · nodule circled"] },
      ct: { src: H + "ct_panels.jpg", cols: 4, rows: 2, labels: ["Lung window · slice 14 / 32", "Lung window · slice 16 / 32", "Lung window · slice 18 / 32", "Lung window · slice 20 / 32 · mass circled",
        "Mediastinal window · slice 20 / 32", "Mediastinal window · slice 21 / 32", "Mediastinal window · slice 22 / 32", "Mediastinal window · slice 23 / 32"] },
      mri: { src: H + "mri_seq.jpg", cols: 4, rows: 2, labels: ["FLAIR · cerebellar vermis", "T1c · cerebellar vermis", "T1 · cerebellar vermis", "T2 · cerebellar vermis",
        "FLAIR · ventricular level", "T1c · ventricular level", "T1 · ventricular level", "T2 · ventricular level"] },
      pet: { src: H + "pet_panels.jpg", cols: 4, rows: 2, labels: [18, 22, 26, 30, 34, 38, 42, 46].map(function (k) { return "slice " + k + " / 138 · bright = FDG uptake" + (k === 38 ? " · nodule circled" : ""); }) }
    };
    var card = $("#scan-card"); if (!card) return;
    var tabs = $(".sc-tabs", card), cv = $("#sc-canvas"), ctx = cv.getContext("2d"), src = $("#sc-src"), rep = $("#sc-report"), en = $("#sc-en"), bar = $("#sc-bar"), figL = $("#sc-fig");
    var idx = 0, frame = 0, timer2 = null, frameTimer = null, typer = null, typing = false, paused = false, DWELL = 7000, imgs = {}, view = null, caseInfo = null;
    function img(srcUrl) { if (!imgs[srcUrl]) { var im = new Image(); im.decoding = "async"; im.src = srcUrl; imgs[srcUrl] = im; } return imgs[srcUrl]; }
    Object.keys(VIEWS).forEach(function (k) { img(VIEWS[k].src); });   // warm the cache
    function drawView() {
      if (!view) return;
      var im = img(view.src);
      if (!im.complete || !im.naturalWidth) { im.addEventListener("load", drawView, { once: true }); return; }
      var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      var W = Math.max(1, Math.round(r.width * dpr)), Hh = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; }
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, Hh);
      var cw = im.naturalWidth / view.cols, ch = im.naturalHeight / view.rows, col = frame % view.cols, row = Math.floor(frame / view.cols);
      var sc = Math.min(W / cw, Hh / ch), dw = cw * sc, dh = ch * sc;
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.drawImage(im, col * cw, row * ch, cw, ch, (W - dw) / 2, (Hh - dh) / 2, dw, dh);
      src.textContent = caseInfo.title + " · " + view.labels[frame];
      cv.setAttribute("aria-label", caseInfo.title + ", " + view.labels[frame] + ", test case of Fig. " + caseInfo.fig);
    }
    var tabBtns = MODS.map(function (m, i) {
      var b = el("button", null, modName(m)); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", "false");
      b.addEventListener("click", function () { show(i, true); }); tabs.appendChild(b); return b;
    });
    function show(i, manual) {
      idx = (i + MODS.length) % MODS.length;
      var m = MODS[idx], ex = D.examples[m].report;
      caseInfo = CASES.filter(function (x) { return x.modality === m; })[0];
      view = VIEWS[m]; frame = 0; drawView();
      clearInterval(frameTimer);
      if (view.labels.length > 1 && !reduceMotion) frameTimer = setInterval(function () { frame = (frame + 1) % view.labels.length; drawView(); }, 1300);
      tabBtns.forEach(function (b, j) { b.setAttribute("aria-selected", String(j === idx)); });
      figL.textContent = "Fig. " + caseInfo.fig;
      clearTimeout(timer2); clearInterval(typer); bar.style.transition = "none"; bar.style.width = "0";
      en.textContent = "";
      if (manual) paused = false;
      var text = ex.vi;
      if (reduceMotion) { rep.textContent = text; en.textContent = ex.en; schedule(); return; }
      var k = 0, caret = el("span", "caret"); rep.textContent = ""; typing = true;
      typer = setInterval(function () {
        k += 2; rep.textContent = text.slice(0, k); rep.appendChild(caret);
        if (k >= text.length) { clearInterval(typer); typing = false; rep.textContent = text; en.textContent = ex.en; schedule(); }
      }, 22);
    }
    function schedule() {
      if (paused) return;
      requestAnimationFrame(function () { bar.style.transition = "width " + DWELL + "ms linear"; bar.style.width = "100%"; });
      timer2 = setTimeout(function () { show(idx + 1); }, DWELL);
    }
    card.addEventListener("mouseenter", function () { paused = true; clearTimeout(timer2); bar.style.transition = "none"; });
    card.addEventListener("mouseleave", function () { paused = false; if (!typing) schedule(); });
    show(0);
  })();

  /* ---------------- 01: language gap (Table 2) ---------------- */
  (function langGap() {
    var LG = D.langGap, METRICS = [["0", "BLEU-4"], ["1", "ROUGE-1"], ["2", "ROUGE-L"], ["3", "BERTScore"]];
    var st = { bench: "iu", m: 2 };
    function render() {
      var rows = LG.rows[st.bench], bname = LG.benchmarks.filter(function (b) { return b.key === st.bench; })[0].name, mname = METRICS[st.m][1];
      var models = Object.keys(rows), max = niceMax(Math.max.apply(null, models.map(function (k) { return Math.max(rows[k].en[st.m], rows[k].vi[st.m]); })));
      var worst = null;
      barChart($("#lang-bars"), $("#lang-axis"), models.map(function (k) {
        var e = rows[k].en[st.m], v = rows[k].vi[st.m], drop = e > 0 ? 100 * (v - e) / e : 0;
        if (!worst || drop < worst.drop) worst = { k: k, e: e, v: v, drop: drop };
        return { label: k, bars: [
          { v: e, cls: "en", tip: fmt(e) + "\n" + k + " · " + mname + " · English reference\n" + bname },
          { v: v, cls: "vi", tip: fmt(v) + "\n" + k + " · " + mname + " · Vietnamese reference\n" + (drop >= 0 ? "+" : "") + drop.toFixed(0) + "% vs English" }
        ] };
      }), max);
      var drops = models.map(function (k) { var e = rows[k].en[st.m]; return e > 0 ? 100 * (rows[k].vi[st.m] - e) / e : 0; });
      var falling = drops.filter(function (d) { return d <= -10; }).length;
      $("#lang-take").textContent = falling + " of " + models.length + " models lose at least 10% of their " + mname + " on " + bname + " when the reference is Vietnamese. Largest drop: " +
        worst.k + ", " + fmt(worst.e) + " → " + fmt(worst.v) + " (" + (worst.drop < 0 ? "−" + Math.abs(worst.drop).toFixed(0) : "+" + worst.drop.toFixed(0)) + "%).";
      table($("#tbl-lang"), ["Model", "Lang.", "B-4", "R-1", "R-L", "BERT"], [].concat.apply([], models.map(function (k) {
        return [{ cells: [k, "EN"].concat(rows[k].en.map(function (x) { return fmt(x); })) }, { cells: ["", "VI"].concat(rows[k].vi.map(function (x) { return fmt(x); })) }];
      })));
    }
    buttons($("#lang-bench"), LG.benchmarks.map(function (b) { return [b.key, b.name]; }), st.bench, function (k) { st.bench = k; render(); });
    buttons($("#lang-metric"), METRICS, "2", function (k) { st.m = +k; render(); });
    render();
  })();

  /* ---------------- 01: dataset comparison (Table 1) ---------------- */
  (function compare() {
    var t = $("#cmp-table"), head = ["Dataset", "X-ray", "CT", "MRI", "PET/CT", "Format", "Samples", "Text", "Lang.", "Source"];
    var thead = el("thead"), tr = el("tr"); head.forEach(function (h) { tr.appendChild(el("th", null, h)); }); thead.appendChild(tr); t.appendChild(thead);
    var tb = el("tbody");
    D.compare.forEach(function (r) {
      var row = el("tr", r.ours ? "ours" : null);
      row.appendChild(el("td", null, r.name));
      ["xray", "ct", "mri", "pet"].forEach(function (m) { row.appendChild(el("td", r[m] ? "y" : "n", r[m] || "–")); });
      [r.format, r.samples, r.text, r.lang, r.source].forEach(function (v) { row.appendChild(el("td", null, v)); });
      tb.appendChild(row);
    });
    t.appendChild(tb);
  })();

  /* ---------------- 02: modality explorer ---------------- */
  (function explorer() {
    function render(m) {
      var s = D.dataset[m], kv = $("#mx-kv"); kv.textContent = "";
      function item(k, v, small) { var d = el("div"), dt = el("dt", null, k), dd = el("dd", null, v); if (small) dd.appendChild(el("small", null, " " + small)); d.appendChild(dt); d.appendChild(dd); kv.appendChild(d); }
      item("Studies", int(s.studies)); item("Patients", int(s.patients));
      item("Age", s.age, "(" + s.ageRange + ")"); item("Male", s.male);
      item("Per study", s.perStudy); item("Total slices", s.slices ? int(s.slices) : "–", s.slicesPerVol ? "(" + s.slicesPerVol + " per volume)" : "");
      item("Report length", s.tokens ? s.tokens + " tokens" : "region by region", s.tokens ? "(median)" : "");
      item("Negation / uncertainty", s.negation ? s.negation + "%" : "–", s.uncertainty ? "/ " + s.uncertainty + "% of reports" : (s.negation ? "of reports" : ""));
      item("Collected", s.years);
      $("#mx-note").textContent = s.note;
      var reg = $("#mx-regions");
      if (s.regions) {
        $("#mx-reg-h").textContent = "Most frequent anatomical regions (" + int(s.studies) + " studies)";
        var max = niceMax(s.regions[0][1]);
        barChart(reg, null, s.regions.map(function (r) {
          var share = (100 * r[1] / s.studies).toFixed(1);
          return { label: r[0], bars: [{ v: r[1], cls: "", tip: int(r[1]) + " studies\n" + r[0] + " · " + share + "% of " + modName(m) }] };
        }), max);
        $$(".bar .val", reg).forEach(function (v, i) { v.textContent = int(s.regions[i][1]); });
      } else {
        $("#mx-reg-h").textContent = "Whole-body scans, reported region by region";
        reg.textContent = "";
        var g = el("div", "pet-regions");
        [["Head and neck", "region report 1"], ["Chest", "region report 2"], ["Abdomen and pelvis", "region report 3"]].forEach(function (r) { var d = el("div"); d.appendChild(el("b", null, r[0])); d.appendChild(document.createTextNode(r[1])); g.appendChild(d); });
        reg.appendChild(g);
        reg.appendChild(el("p", "cap", "All 6,376 scans are whole-body FDG PET/CT. For the benchmark, each of the 2,757 ViMed-PET scans and its report are split into three region pairs, giving 8,271 region reports."));
      }
    }
    buttons($("#mx-seg"), MODS.map(function (m) { return [m, modName(m)]; }), "xray", render);
    render("xray");
  })();

  /* ---------------- 03: task ladder + examples ---------------- */
  (function bench() {
    var lad = $("#ladder");
    D.tasks.forEach(function (t, i) {
      var li = el("li", "rv" + (i ? " d" + Math.min(i, 3) : ""));
      li.appendChild(el("b", null, t.name)); li.appendChild(el("span", "n", t.n)); li.appendChild(el("p", null, t.what));
      lad.appendChild(li); li.classList.add("in");
    });
    var st = { mod: "xray", task: "report", lang: "vi" };
    var TASKS = [["report", "Report"], ["select", "VQA-Select"], ["respond", "VQA-Respond"], ["compose", "VQA-Compose"]];
    function render() {
      var ex = D.examples[st.mod], c = CASES.filter(function (x) { return x.modality === st.mod; })[0], L = st.lang, qa = $("#ex-qa");
      $("#ex-img").src = c.img; $("#ex-img").alt = c.title + " test case (Fig. " + c.fig + ")";
      $("#ex-cap").textContent = c.title + " · " + c.sub + " · test case of Fig. " + c.fig;
      qa.textContent = "";
      function box(cls, k, text) { var d = el("div", "qa " + cls); d.appendChild(el("span", "k", k)); d.appendChild(document.createTextNode(text)); qa.appendChild(d); return d; }
      var lab = L === "vi" ? { q: "Câu hỏi", a: "Đáp án", r: "Báo cáo" } : { q: "Question", a: "Answer", r: "Report" };
      if (st.task === "report") {
        // report prompt template 0 of jm/data/prompts.py, as used at test time
        var PROMPT = {
          xray: ["Hãy viết báo cáo chẩn đoán hình ảnh cho ảnh X-quang lồng ngực.", "Write the imaging report for this chest X-ray."],
          ct: ["Hãy viết báo cáo chẩn đoán hình ảnh cho ảnh CT lồng ngực.", "Write the imaging report for this chest CT."],
          mri: ["Hãy viết báo cáo chẩn đoán hình ảnh cho ảnh cộng hưởng từ (MRI) sọ não.", "Write the imaging report for this brain MRI."],
          pet: ["Hãy viết báo cáo chẩn đoán hình ảnh cho ảnh PET vùng lồng ngực.", "Write the imaging report for the chest region of this PET scan."]
        };
        box("q", L === "vi" ? "Yêu cầu" : "Instruction", PROMPT[st.mod][L === "vi" ? 0 : 1]);
        box("a", lab.r + (st.mod === "pet" ? (L === "vi" ? " · vùng ngực" : " · chest region") : ""), ex.report[L]);
      } else {
        var t = ex[st.task], q = box("q", lab.q, t.q[L]);
        if (st.task === "select") {
          var ul = el("ul", "opts");
          t.opts[L].forEach(function (o, i) { var li = el("li", i === t.ans ? "correct" : null); li.appendChild(el("b", null, "ABCD"[i] + ".")); li.appendChild(document.createTextNode(o)); ul.appendChild(li); });
          q.appendChild(ul);
        }
        box("a", lab.a, t.a[L]);
      }
      $("#ex-lvls").hidden = st.task !== "compose";
    }
    buttons($("#ex-mod"), MODS.map(function (m) { return [m, modName(m)]; }), st.mod, function (m) { st.mod = m; render(); });
    buttons($("#ex-task"), TASKS, st.task, function (t) { st.task = t; render(); });
    $$("#ex-lang button").forEach(function (b) {
      b.addEventListener("click", function () { $$("#ex-lang button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); st.lang = b.getAttribute("data-lang"); render(); });
    });
    render();

    var sb = $("#split-bars");
    MODS.forEach(function (m) {
      var s = D.splits[m], tot = s.train + s.val + s.test, row = el("div", "bar-row");
      row.appendChild(el("div", "lbl", modName(m)));
      var cell = el("div"), bar = el("div", "splitbar");
      [["tr", s.train, "train"], ["va", s.val, "validation"], ["te", s.test, "test"]].forEach(function (p) {
        var i = el("i", p[0]); i.style.width = (100 * p[1] / tot) + "%"; i.tabIndex = 0;
        i.setAttribute("data-tip", int(p[1]) + "\n" + modName(m) + " · " + p[2] + " · " + (100 * p[1] / tot).toFixed(1) + "%"); bar.appendChild(i);
      });
      cell.appendChild(bar);
      cell.appendChild(el("div", "split-n", s.subset + " · " + int(s.train) + " / " + int(s.val) + " / " + int(s.test) + " · VQA " + int(s.select) + " / " + int(s.respond) + " / " + int(s.compose)));
      row.appendChild(cell); sb.appendChild(row);
    });
  })();

  /* ---------------- 04: architecture + phases ---------------- */
  (function model() {
    var encs = $("#arch-encs");
    MODS.forEach(function (m) {
      var e = D.encoders[m], b = el("div", "blk"); b.setAttribute("data-part", "enc-" + m);
      b.appendChild(el("span", "st")); b.appendChild(el("b", null, modName(m) + " · " + e.enc)); b.appendChild(el("small", null, e.input));
      encs.appendChild(b);
    });
    var phasesEl = $("#phases"), cur = 0, tour = null, touring = false;
    var btns = D.phases.map(function (p, i) {
      var b = el("button"); b.type = "button"; b.setAttribute("role", "tab");
      b.appendChild(el("small", null, "Phase " + p.n)); b.appendChild(el("b", null, p.name));
      b.addEventListener("click", function () { stopTour(); pick(i); });
      phasesEl.appendChild(b); return b;
    });
    function setState(blk, state) { blk.classList.remove("train", "frozen", "idle"); blk.classList.add(state); $(".st", blk).textContent = state === "train" ? "🔥" : state === "frozen" ? "❄️" : ""; }
    function pick(i) {
      cur = i; var p = D.phases[i], t = p.train;
      btns.forEach(function (b, j) { b.setAttribute("aria-selected", String(j === i)); });
      MODS.forEach(function (m) { setState($('[data-part="enc-' + m + '"]'), t.enc.indexOf(m) >= 0 ? "train" : (i === 0 || i === 1 ? (t.enc.length ? "frozen" : "idle") : "frozen")); });
      setState($('[data-part="adapter"]'), t.adapter ? "train" : (i < 2 ? "idle" : "frozen"));
      setState($('[data-part="resampler"]'), t.resampler ? "train" : (i < 2 ? "idle" : "frozen"));
      setState($('[data-part="projector"]'), t.projector ? "train" : (i < 2 ? "idle" : "frozen"));
      setState($('[data-part="llm"]'), i < 2 ? "idle" : "frozen");
      $("#llm-lora").classList.toggle("off", !t.lora);
      $("#phase-text").innerHTML = p.text;   // trusted text from paper.js
      var meta = $("#phase-meta"); meta.textContent = "";
      [["Data", p.data], ["Objective", t.loss === "contrastive" ? "image-report contrastive, against PhoBERT" : "next-token prediction"], ["Encoder layers", t.encDepth || "frozen"]].forEach(function (r) {
        var s = el("span"); s.appendChild(el("b", null, r[0] + ": ")); s.appendChild(document.createTextNode(r[1])); meta.appendChild(s);
      });
    }
    function stopTour() { touring = false; clearInterval(tour); phasesEl.classList.remove("touring"); }
    pick(0);
    if (!reduceMotion && "IntersectionObserver" in window) {
      var seen = false, obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !seen) {
            seen = true; touring = true; phasesEl.classList.add("touring");
            tour = setInterval(function () { if (!touring) return; pick((cur + 1) % 4); phasesEl.classList.remove("touring"); void phasesEl.offsetWidth; phasesEl.classList.add("touring"); if (cur === 3) setTimeout(stopTour, 5800); }, 6000);
          }
        });
      }, { threshold: 0.4 });
      obs.observe($("#arch-lab"));
    }
    table($("#inputs-table"), ["Modality", "Encoder", "Input", "Intensity", "Tokens to resampler"], MODS.map(function (m) {
      var e = D.encoders[m]; return { cells: [modName(m), e.enc + " (" + e.from + ")", e.input, e.intensity, e.tokens] };
    }));
    $("#inputs-table table").classList.add("text");
  })();

  /* ---------------- 05: results ---------------- */
  (function results() {
    var T = D.textResults, C = D.clinical;
    var st = { tm: "xray", tk: 2, cm: "xray", ck: 2, gk: 2 };
    function txt() {
      var names = ["BLEU-4", "ROUGE-L", "BERTScore"], vals = T.models.map(function (k) { return T[st.tm][k][st.tk]; });
      var max = st.tk === 2 ? 100 : niceMax(Math.max.apply(null, vals.filter(function (v) { return v != null; })));
      barChart($("#txt-bars"), $("#txt-axis"), T.models.map(function (k) {
        var ours = T.ours.indexOf(k) >= 0, v = T[st.tm][k][st.tk];
        return { label: k, tag: ours ? "ours" : "", cls: ours ? "" : "base", bars: [{ v: v, cls: ours ? "ours" : "", tip: (v == null ? "n/a" : fmt(v)) + "\n" + k + " · " + names[st.tk] + " · " + modName(st.tm) }] };
      }), max);
      table($("#tbl-txt"), ["Model", "X-ray B-4", "R-L", "BERT", "CT B-4", "R-L", "BERT", "MRI B-4", "R-L", "BERT", "PET/CT B-4", "R-L", "BERT"], T.models.map(function (k) {
        return { cls: T.ours.indexOf(k) >= 0 ? "ours" : "", cells: [k].concat([].concat.apply([], MODS.map(function (m) { return T[m][k].map(function (x) { return fmt(x); }); }))) };
      }));
    }
    function cl() {
      var names = ["Precision", "Recall", "F1"];
      var max = niceMax(Math.max.apply(null, C.models.map(function (k) { return C[st.cm][k][st.ck]; })));
      barChart($("#cl-bars"), $("#cl-axis"), C.models.map(function (k) {
        var ours = C.ours.indexOf(k) >= 0, v = C[st.cm][k][st.ck];
        return { label: k, tag: ours ? "ours" : "", cls: ours ? "" : "base", bars: [{ v: v, cls: ours ? "ours" : "", tip: fmt(v) + "\n" + k + " · clinical " + names[st.ck] + " · " + modName(st.cm) }] };
      }), max);
      var take = {
        xray: "Single leads (F1 48.82); Joint-F is 0.7 points behind with one model for all four modalities.",
        ct: "DeepSeek-v4.1 comes within 1.0 F1 point of Single and beats both joint models: templated CT reports are partly recoverable without the images.",
        mri: "Single leads (48.67). MRI is where joint training costs the most.",
        pet: "Lesion-level PET/CT reporting needs supervision: 58.95 for Joint-I against 20.16 for DeepSeek-v4.1 and 6.97 for GPT-4o."
      };
      $("#cl-take").textContent = "Macro precision, recall and F1 over each modality's finding labels. " + take[st.cm];
      table($("#tbl-cl"), ["Model", "X-ray P", "R", "F1", "CT P", "R", "F1", "MRI P", "R", "F1", "PET/CT P", "R", "F1"], C.models.map(function (k) {
        return { cls: C.ours.indexOf(k) >= 0 ? "ours" : "", cells: [k].concat([].concat.apply([], MODS.map(function (m) { return C[m][k].map(function (x) { return fmt(x); }); }))) };
      }));
    }
    function dumbbell() {
      var db = $("#db"), lo = 40, hi = 62; db.textContent = "";
      MODS.forEach(function (m) {
        var s = C[m]["Single"][2], j = C[m]["Joint-F"][2], d = 100 * (j - s) / s;
        var row = el("div", "db-row"), lbl = el("div", "lbl", modName(m));
        lbl.appendChild(el("div", "split-n", fmt(s) + " → " + fmt(j)));
        row.appendChild(lbl);
        var tr = el("div", "db-track"), x = function (v) { return (100 * (v - lo) / (hi - lo)) + "%"; };
        var line = el("div", "db-line"); line.style.left = x(Math.min(s, j)); line.style.width = (100 * Math.abs(j - s) / (hi - lo)) + "%"; tr.appendChild(line);
        var a = el("div", "db-dot single"); a.style.left = x(s); a.tabIndex = 0; a.setAttribute("data-tip", fmt(s) + "\nSingle · clinical F1 · " + modName(m)); tr.appendChild(a);
        var b = el("div", "db-dot"); b.style.left = x(j); b.tabIndex = 0; b.setAttribute("data-tip", fmt(j) + "\nJoint-F · clinical F1 · " + modName(m) + "\n" + d.toFixed(2) + "% vs Single"); tr.appendChild(b);
        row.appendChild(tr); row.appendChild(el("div", "delta", d.toFixed(2) + "%"));
        db.appendChild(row);
      });
      var ax = el("div", "db-row"); ax.appendChild(el("span")); var t = el("div", "axis"); t.style.display = "block"; t.style.margin = "0";
      var ticks = el("div", "ticks"); ticks.style.marginRight = "0"; [40, 45, 50, 55, 60].forEach(function (v) { var s = el("span", null, String(v)); s.style.left = (100 * (v - lo) / (hi - lo)) + "%"; ticks.appendChild(s); });
      t.appendChild(ticks); ax.appendChild(t); ax.appendChild(el("span", "split-n", "clinical F1")); db.appendChild(ax);
      table($("#tbl-combo"), ["Setting", "X-ray P", "R", "F1", "CT P", "R", "F1", "MRI P", "R", "F1", "PET/CT P", "R", "F1"], D.combos.map(function (r) {
        return { cells: [r.setting].concat([].concat.apply([], MODS.map(function (m) { return r[m] ? r[m].map(function (x) { return fmt(x); }) : ["–", "–", "–"]; }))) };
      }));
    }
    function gen() {
      var names = ["BLEU-4", "ROUGE-1", "ROUGE-L", "BERTScore"], rows = [];
      D.general.forEach(function (g) {
        rows.push({ label: g.base, cls: "base", bars: [{ v: g.baseScores[st.gk], cls: "", tip: fmt(g.baseScores[st.gk]) + "\n" + g.base + " (zero-shot) · " + names[st.gk] + "\n" + g.bench }] });
        rows.push({ label: "Joint-F · " + modName(g.mod), tag: "", bars: [{ v: g.ours[st.gk], cls: "ours", tip: fmt(g.ours[st.gk]) + "\nJoint-F · " + names[st.gk] + "\n" + g.bench }] });
      });
      var max = st.gk === 3 ? 100 : niceMax(Math.max.apply(null, D.general.map(function (g) { return g.ours[st.gk]; })));
      barChart($("#gen-bars"), $("#gen-axis"), rows, max);
      // a thin gap between modality groups
      $$("#gen-bars .bar-row").forEach(function (r, i) { if (i && i % 2 === 0) r.style.marginTop = "12px"; });
    }
    var MOD_ITEMS = MODS.map(function (m) { return [m, modName(m)]; });
    buttons($("#txt-mod"), MOD_ITEMS, st.tm, function (m) { st.tm = m; txt(); });
    buttons($("#txt-metric"), [["0", "BLEU-4"], ["1", "ROUGE-L"], ["2", "BERTScore"]], "2", function (k) { st.tk = +k; txt(); });
    buttons($("#cl-mod"), MOD_ITEMS, st.cm, function (m) { st.cm = m; cl(); });
    buttons($("#cl-metric"), [["0", "Precision"], ["1", "Recall"], ["2", "F1"]], "2", function (k) { st.ck = +k; cl(); });
    buttons($("#gen-metric"), [["0", "BLEU-4"], ["1", "ROUGE-1"], ["2", "ROUGE-L"], ["3", "BERTScore"]], "2", function (k) { st.gk = +k; gen(); });
    txt(); cl(); dumbbell(); gen();
  })();
})();

/* ViMed demo: pick a modality, add a study (upload one, or load a sample study in one click),
 * generate a report, add the ground truth, and score the pair.
 *
 * Generation runs on the inference server when one is connected. Without it, a sample study shows
 * the stored test-set prediction of the chosen model for that study, labelled as such; an upload
 * of your own needs the server. Scoring runs in the browser (metrics.js); BERTScore needs the server.
 *
 * Server API (all JSON responses):
 *   GET  {api}/health      -> {ok, generate, variants: [...], modalities: [...], bertscore, model}
 *   POST {api}/generate    multipart: modality, variant, region (PET/CT), sample (sample-study id, if the
 *                          files are an untouched sample), files[] + roles[] (same order)
 *                          -> {report, model, variant, elapsed_ms}
 *   POST {api}/similarity  JSON {reference, candidate, modality} -> {bertscore_f1 (0-100)} */
(function () {
  "use strict";
  var M = window.VimedMetrics, V = window.VimedVolume, D = window.VIMED, UI = window.VimedUI, CFG = window.VIMED_CONFIG || {};
  var SAMPLES = window.VIMED_SAMPLES || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = UI.el, fmt = UI.fmt;

  var MODS = {
    xray: { kind: "images", max: 4, accept: ".png,.jpg,.jpeg,.dcm,.dicom,image/png,image/jpeg,application/dicom",
            drop: "Drop up to four radiographs of one study", formats: "PNG, JPEG or DICOM",
            spec: "<b>MedSigLIP</b> encoder · up to 4 radiographs of one study · resized to 448 × 448 · 256 tokens per image" },
    ct:   { kind: "volume", accept: ".nii,.gz,.npy,.dcm,.zip",
            drop: "Drop one CT series", formats: "NIfTI (.nii, .nii.gz), NumPy (.npy), or a .zip of the DICOM series",
            spec: "<b>ViT-3D</b> encoder (M3D) · one series · 32 × 256 × 256 · percentile window, values in HU",
            windows: [["lung", "Lung"], ["med", "Mediastinal"], ["auto", "Auto"]] },
    mri:  { kind: "slots", slots: [["t1", "T1"], ["t2", "T2"], ["flair", "FLAIR"], ["t1c", "T1c"]], accept: ".nii,.gz,.npy,.zip",
            formats: "NIfTI, NumPy or a .zip of the DICOM series",
            spec: "<b>M2FTrans</b> encoder · up to four sequences (T1, T2, FLAIR, T1c), 1 mm³, skull-stripped, 128³ patches · a missing sequence is zero-filled and masked, as in training",
            windows: [["auto", "Auto"]] },
    pet:  { kind: "slots", slots: [["pet", "PET"], ["ct", "CT (optional)"]], accept: ".nii,.gz,.npy,.zip",
            formats: "NIfTI, NumPy or a .zip of the DICOM series",
            spec: "<b>CT-ViT</b> encoder (ViMed-PET checkpoint) · one body region, 140 × 480 × 480 · reports are written region by region",
            windows: [["inv", "Dark = uptake"], ["auto", "Auto"]], regions: [["chest", "Chest"], ["head_neck", "Head and neck"], ["abdomen_pelvis", "Abdomen and pelvis"]] }
  };
  var VARIANT_NAMES = { joint_f: "Joint-F", joint_i: "Joint-I", single: "Single" };
  var BY_MOD = { xray: [], ct: [], mri: [], pet: [] };
  SAMPLES.forEach(function (s) { if (BY_MOD[s.modality]) BY_MOD[s.modality].push(s); });

  var S = {
    mod: "xray", variant: "joint_f", region: "chest",
    files: { xray: [], ct: [], mri: {}, pet: {} },
    sample: { xray: null, ct: null, mri: null, pet: null },   // the sample study whose files are loaded, per modality
    nextSample: { xray: 0, ct: 0, mri: 0, pet: 0 },
    view: null, win: "auto", slice: 0, gtFromSample: false,
    server: { base: null, online: false, info: null }
  };

  /* ---------------- server ---------------- */
  function apiBase() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("api"); } catch (e) { /* old browser */ }
    var v = q != null ? q : CFG.api;
    if (v === "auto" || v == null) return /^https?:$/.test(location.protocol) ? new URL("api", location.href.split("#")[0].replace(/[^/]*$/, "")).href : null;
    return v ? String(v).replace(/\/+$/, "") : null;
  }
  function fetchJSON(url, opts, timeoutMs) {
    var ctl = "AbortController" in window ? new AbortController() : null, t = null;
    if (ctl) { opts = Object.assign({ signal: ctl.signal }, opts || {}); t = setTimeout(function () { ctl.abort(); }, timeoutMs || 15000); }
    return fetch(url, opts).then(function (r) {
      clearTimeout(t);
      return r.text().then(function (txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) { /* not JSON */ }
        if (!r.ok) throw new Error((j && (j.detail || j.error)) || ("HTTP " + r.status));
        if (!j) throw new Error("The server did not answer with JSON.");
        return j;
      });
    }, function (e) { clearTimeout(t); throw e.name === "AbortError" ? new Error("The server took too long to answer.") : e; });
  }
  function setStatus(state, text, retry) {
    var p = $("#srv-status"); p.className = "status-pill " + (state || "");
    p.textContent = ""; p.appendChild(el("i")); p.appendChild(el("span", null, text));
    if (retry) { var b = el("button", null, "Retry"); b.type = "button"; b.addEventListener("click", checkServer); p.appendChild(b); }
  }
  function checkServer() {
    S.server.base = apiBase();
    if (!S.server.base) { S.server.online = false; setStatus("off", "No model server: sample studies show stored predictions"); refresh(); return; }
    setStatus("", "Checking for a model server…");
    fetchJSON(S.server.base + "/health", {}, 5000).then(function (j) {
      S.server.online = !!j.ok; S.server.info = j;
      if (j.ok && j.generate) setStatus("on", "Model server online" + (j.model ? " · " + j.model : ""));
      else if (j.ok) setStatus("off", "Server online, no model loaded" + (j.bertscore ? " · BERTScore available" : ""), true);
      refresh();
    }).catch(function () {
      S.server.online = false; S.server.info = null;
      setStatus("off", "No model server: sample studies show stored predictions", true); refresh();
    });
  }
  function canGenerateLive() { return S.server.online && S.server.info && S.server.info.generate && (!S.server.info.modalities || S.server.info.modalities.indexOf(S.mod) >= 0); }
  function canBert() { return S.server.online && S.server.info && S.server.info.bertscore; }

  /* ---------------- messages ---------------- */
  function msg(kind, html) { var m = $("#gen-msg"); if (!kind) { m.hidden = true; return; } m.className = "msg " + kind; m.innerHTML = html; m.hidden = false; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mb(n) { return n > 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1e3)) + " KB"; }

  /* ---------------- modality ---------------- */
  function setMod(m) {
    S.mod = m;
    $$("#mod-seg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mod") === m)); });
    $("#mod-spec").innerHTML = MODS[m].spec;   // trusted text defined above
    S.win = MODS[m].windows ? MODS[m].windows[0][0] : "auto";
    if (S.gtFromSample) {                       // the ground truth belonged to another modality's sample
      var cur = S.sample[m];
      $("#gt-text").value = cur ? cur.gt : ""; S.gtFromSample = !!cur;
    }
    renderUpload(); renderStrip(); showDefaultView(); markStale(); refresh();
  }

  /* ---------------- sample studies ---------------- */
  function renderStrip() {
    var strip = $("#sample-strip"), list = BY_MOD[S.mod], cur = S.sample[S.mod];
    strip.textContent = "";
    list.forEach(function (s, i) {
      var b = el("button"); b.type = "button"; b.setAttribute("aria-pressed", String(!!cur && cur.id === s.id));
      b.title = s.id + " · GREEN " + s.green.toFixed(2) + " · " + mb(s.bytes);
      b.setAttribute("aria-label", "Load sample study " + s.id);
      var img = el("img"); img.src = s.thumb; img.alt = ""; img.loading = "lazy"; b.appendChild(img);
      b.appendChild(el("span", "g", "GREEN " + s.green.toFixed(2)));
      b.addEventListener("click", function () { S.nextSample[S.mod] = (i + 1) % list.length; loadSample(s); });
      strip.appendChild(b);
    });
    strip.hidden = !list.length; $("#btn-sample").hidden = !list.length;
    sampleInfo();
  }
  function sampleInfo() {
    var info = $("#sample-info"), list = BY_MOD[S.mod], cur = S.sample[S.mod];
    info.textContent = "";
    if (!list.length) return;
    if (!cur) { info.textContent = list.length + " " + D.modalities[S.mod].name + " sample studies · one click loads the files and the ground truth"; return; }
    info.appendChild(el("b", null, cur.id));
    info.appendChild(document.createTextNode(" · " + (cur.split === "held-out" ? "held-out scan" : "public test study") + " · GREEN " + cur.green.toFixed(2) + " · download: "));
    cur.files.forEach(function (f, k) {
      if (k) info.appendChild(document.createTextNode(", "));
      var a = el("a", null, f.role); a.href = f.url; a.setAttribute("download", f.name); info.appendChild(a);
    });
  }
  function loadSample(s) {
    var btn = $("#btn-sample");
    if (s.modality !== S.mod) setMod(s.modality);
    busy(btn, true); msg("info", "Loading <b>" + esc(s.id) + "</b> (" + mb(s.bytes) + ")…");
    Promise.all(s.files.map(function (f) {
      return fetch(f.url).then(function (r) { if (!r.ok) throw new Error(f.url + ": HTTP " + r.status); return r.blob(); })
        .then(function (b) { return { role: f.role, file: new File([b], f.name, { type: b.type || "application/octet-stream" }) }; });
    })).then(function (loaded) {
      var spec = MODS[s.modality];
      if (spec.kind === "slots") { S.files[s.modality] = {}; loaded.forEach(function (x) { S.files[s.modality][x.role] = x.file; }); }
      else S.files[s.modality] = loaded.map(function (x) { return x.file; });
      if (s.region) S.region = s.region;
      S.sample[s.modality] = s;
      $("#gt-text").value = s.gt; S.gtFromSample = true;
      $("#gen-text").value = ""; $("#gen-meta").textContent = "";
      renderUpload(); renderStrip();
      var first = loaded[0];
      preview(first.file, roleLabel(s.modality, first.role), s.slice);
      msg("info", "Loaded <b>" + esc(s.id) + "</b>: the files are in step 2 and the radiologist's report in box 4. Press <b>Generate report</b>." +
        (canGenerateLive() ? "" : " With no model server connected, you will see the stored test-set prediction of the selected model for this study."));
      markStale(); refresh();
    }).catch(function (e) {
      msg("err", "<b>Could not load the sample.</b> " + esc(e.message || e));
    }).finally(function () { busy(btn, false); refresh(); });
  }
  function roleLabel(mod, role) {
    var spec = MODS[mod];
    if (spec.kind === "slots") { var r = spec.slots.filter(function (x) { return x[0] === role; })[0]; return r ? r[1].replace(" (optional)", "") : role; }
    return spec.kind === "images" ? "View " + role.replace("view", "") : "Series";
  }
  function dropSample() {            // the user changed the files: they are no longer the sample study
    if (S.sample[S.mod]) { S.sample[S.mod] = null; renderStrip(); }
  }

  /* ---------------- upload area ---------------- */
  function fileMeta(f) { return mb(f.size); }
  function okExt(f) {
    var e = V.ext(f.name);
    return MODS[S.mod].accept.split(",").some(function (a) { a = a.trim().toLowerCase(); return a[0] === "." ? (e === a.slice(1) || (a === ".gz" && e === "nii.gz")) : f.type === a; });
  }
  function bindDrop(zone, onFiles) {
    ["dragenter", "dragover"].forEach(function (t) { zone.addEventListener(t, function (e) { e.preventDefault(); zone.classList.add("drag"); }); });
    ["dragleave", "drop"].forEach(function (t) { zone.addEventListener(t, function (e) { e.preventDefault(); zone.classList.remove("drag"); }); });
    zone.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files.length) onFiles(Array.prototype.slice.call(e.dataTransfer.files)); });
  }
  function renderUpload() {
    var area = $("#upload-area"), spec = MODS[S.mod]; area.textContent = "";
    if (spec.kind === "slots") {
      var grid = el("div", "slots");
      spec.slots.forEach(function (sl) {
        var f = S.files[S.mod][sl[0]], lab = el("label", "slot" + (f ? " filled" : ""));
        var inp = el("input"); inp.type = "file"; inp.accept = spec.accept;
        inp.addEventListener("change", function () { if (inp.files[0]) addSlot(sl[0], inp.files[0]); });
        lab.appendChild(inp); lab.appendChild(el("b", null, sl[1])); lab.appendChild(el("span", null, f ? f.name + " · " + fileMeta(f) : "drop or browse"));
        bindDrop(lab, function (fs) { addSlot(sl[0], fs[0]); });
        if (f) {
          // a filled slot previews on click; × empties it (a new file can also be dropped on it)
          lab.addEventListener("click", function (e) { if (e.target.tagName !== "INPUT") { e.preventDefault(); preview(f, sl[1].replace(" (optional)", "")); } });
          var x = el("button", null, "×"); x.type = "button"; x.setAttribute("aria-label", "Remove " + sl[1]);
          x.style.cssText = "position:absolute;top:6px;right:8px;border:0;background:none;cursor:pointer;color:var(--ink-faint);font-size:16px;line-height:1";
          x.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); delete S.files[S.mod][sl[0]]; dropSample(); renderUpload(); showDefaultView(); markStale(); refresh(); });
          lab.appendChild(x);
        }
        grid.appendChild(lab);
      });
      area.appendChild(grid);
      if (spec.regions) {
        var row = el("div", "tools-row"); row.appendChild(el("span", "field-lbl", "Body region"));
        var seg = el("div", "seg small"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Body region");
        UI.buttons(seg, spec.regions, S.region, function (r) { S.region = r; dropSample(); });
        row.appendChild(seg); area.appendChild(row);
      }
    } else {
      var lab2 = el("label", "drop"), inp2 = el("input");
      inp2.type = "file"; inp2.accept = spec.accept; inp2.multiple = spec.kind === "images";
      inp2.addEventListener("change", function () { addFiles(Array.prototype.slice.call(inp2.files)); inp2.value = ""; });
      lab2.appendChild(inp2);
      lab2.appendChild(el("b", null, spec.drop));
      lab2.appendChild(el("small", null, spec.formats + " · or click to browse"));
      bindDrop(lab2, addFiles);
      area.appendChild(lab2);
    }
    renderFileList();
  }
  function renderFileList() {
    var ul = $("#file-list"), spec = MODS[S.mod]; ul.textContent = "";
    var thumbs = $("#vw-thumbs"); thumbs.textContent = "";
    if (spec.kind === "slots") return;
    S.files[S.mod].forEach(function (f, i) {
      var li = el("li"); li.appendChild(el("span", "nm", f.name)); li.appendChild(el("span", "meta", fileMeta(f)));
      var x = el("button", null, "×"); x.type = "button"; x.setAttribute("aria-label", "Remove " + f.name);
      x.addEventListener("click", function () { S.files[S.mod].splice(i, 1); dropSample(); renderFileList(); showDefaultView(); markStale(); refresh(); });
      li.appendChild(x); ul.appendChild(li);
      if (spec.kind === "images" && S.files[S.mod].length > 1) {
        var tb = el("button"); tb.type = "button"; tb.setAttribute("aria-label", "Show " + f.name); tb.setAttribute("aria-pressed", String(S.view && S.view.key === f));
        if (/^image\//.test(f.type) || /\.(png|jpe?g)$/i.test(f.name)) { var im = el("img"); im.src = URL.createObjectURL(f); im.alt = ""; tb.appendChild(im); }
        else tb.appendChild(el("span", "mono", "DCM"));
        tb.addEventListener("click", function () { preview(f, "View " + (i + 1)); });
        thumbs.appendChild(tb);
      }
    });
  }
  function addFiles(list) {
    var spec = MODS[S.mod], bad = list.filter(function (f) { return !okExt(f); });
    list = list.filter(okExt);
    if (bad.length) msg("warn", "Skipped <b>" + bad.map(function (f) { return esc(f.name); }).join(", ") + "</b>: expected " + esc(spec.formats) + ".");
    else msg(null);
    if (!list.length) return;
    dropSample();
    if (spec.kind === "images") S.files.xray = S.files.xray.concat(list).slice(0, spec.max);
    else S.files[S.mod] = [list[0]];
    if (spec.kind === "images" && list.length > spec.max) msg("warn", "The model reads at most four radiographs per study; extra files were dropped.");
    renderFileList(); markStale(); refresh();
    preview(list[0], spec.kind === "images" ? "View " + (S.files[S.mod].indexOf(list[0]) + 1) : "Series");
  }
  function addSlot(key, f) {
    if (!okExt(f)) { msg("warn", "<b>" + esc(f.name) + "</b>: expected " + esc(MODS[S.mod].formats) + "."); return; }
    msg(null); dropSample(); S.files[S.mod][key] = f; renderUpload(); markStale(); refresh();
    preview(f, roleLabel(S.mod, key));
  }
  function uploadedList() {
    var spec = MODS[S.mod], out = [];
    if (spec.kind === "slots") spec.slots.forEach(function (sl) { if (S.files[S.mod][sl[0]]) out.push({ file: S.files[S.mod][sl[0]], role: sl[0] }); });
    else S.files[S.mod].forEach(function (f, i) { out.push({ file: f, role: spec.kind === "images" ? "view" + (i + 1) : "series" }); });
    return out;
  }

  /* ---------------- viewer ---------------- */
  var canvas = $("#vw-canvas");
  function showDefaultView() {
    var up = uploadedList(), s = S.sample[S.mod];
    if (up.length) preview(up[0].file, roleLabel(S.mod, up[0].role), s && s.files[0].role === up[0].role ? s.slice : undefined);
    else { S.view = null; $("#viewer").hidden = true; $("#vw-tools").hidden = true; }
  }
  function preview(file, label, slice) {
    var v = $("#viewer"); v.hidden = false; $("#vw-lbl").textContent = "Reading " + file.name + "…";
    $("#vw-tools").hidden = true;
    var e = V.ext(file.name);
    if (/^image\/(png|jpeg)$/.test(file.type) || e === "png" || e === "jpg" || e === "jpeg") {
      S.view = { img: URL.createObjectURL(file), label: label + " · " + file.name, key: file };
      drawView(); renderFileList(); return;
    }
    if (e === "zip") { S.view = null; drawEmpty("A .zip of a DICOM series is sent to the server as is; no preview here.", label + " · " + file.name); return; }
    if (file.size > 600 * 1024 * 1024) { S.view = null; drawEmpty("Too large to preview in the browser (" + fileMeta(file) + "). It can still be sent to the server.", label + " · " + file.name); return; }
    V.readVolume(file).then(function (vol) {
      S.view = { vol: vol, label: label + " · " + file.name + " · " + vol.info, key: file, role: label };
      S.slice = slice != null && slice < vol.d ? slice : Math.floor(vol.d / 2);
      var mw = MODS[S.mod].windows;
      S.win = mw ? mw[0][0] : (vol.wc != null && vol.ww ? "dicom" : "auto");
      if (S.mod === "xray") S.win = vol.wc != null && vol.ww ? "dicom" : "auto";
      if (S.mod === "pet" && label === "CT") S.win = "med";   // the CT of a PET/CT study
      S.view.auto = V.autoWindow(vol);
      drawView(); renderFileList();
    }).catch(function (err) {
      S.view = null; drawEmpty(err.message || String(err), label + " · " + file.name);
    });
  }
  function drawEmpty(text, label) {
    var v = $("#viewer"); v.hidden = false; $("#vw-lbl").textContent = label || "";
    canvas.hidden = true;
    var old = $(".vw-empty", v); if (old) old.remove();
    v.appendChild(el("div", "vw-empty", text));
    $("#vw-tools").hidden = true;
  }
  function windowFor(vol) {
    if (S.win === "lung") return { lo: -600 - 750, hi: -600 + 750 };
    if (S.win === "med") return { lo: 40 - 200, hi: 40 + 200 };
    if (S.win === "dicom" && vol.wc != null && vol.ww) return { lo: vol.wc - vol.ww / 2, hi: vol.wc + vol.ww / 2 };
    return S.view.auto || V.autoWindow(vol);
  }
  function drawView() {
    var v = $("#viewer"), old = $(".vw-empty", v); if (old) old.remove();
    if (!S.view) { v.hidden = true; return; }
    v.hidden = false; canvas.hidden = false; $("#vw-lbl").textContent = S.view.label;
    var tools = $("#vw-tools");
    if (S.view.img) {
      var im = new Image();
      im.onload = function () { var c = canvas.getContext("2d"); canvas.width = im.naturalWidth; canvas.height = im.naturalHeight; c.drawImage(im, 0, 0); };
      im.src = S.view.img; tools.hidden = true; return;
    }
    var vol = S.view.vol, inv = S.win === "inv" || !!vol.invert;
    V.renderSlice(vol, Math.min(S.slice, vol.d - 1), windowFor(vol), inv, canvas);
    tools.hidden = false;
    var sl = $("#vw-slice"); sl.max = String(vol.d - 1); sl.value = String(S.slice); sl.disabled = vol.d < 2;
    $("#vw-slice-lbl").textContent = vol.d > 1 ? "slice " + (S.slice + 1) + " / " + vol.d : "single image";
    var wins = (MODS[S.mod].windows || []).slice();
    if (S.mod === "pet" && S.view.role === "CT") wins = [["med", "Soft tissue"], ["lung", "Lung"], ["auto", "Auto"]];
    if (vol.wc != null && vol.ww && !wins.some(function (w) { return w[0] === "dicom"; })) wins.unshift(["dicom", "DICOM window"]);
    if (!wins.some(function (w) { return w[0] === "auto"; })) wins.push(["auto", "Auto"]);
    UI.buttons($("#vw-win"), wins, S.win, function (k) { S.win = k; drawView(); });
  }
  $("#vw-slice").addEventListener("input", function () { S.slice = +this.value; if (S.view && S.view.vol) drawView(); });

  /* ---------------- generate ---------------- */
  var pipeTimer = null;
  function pipeRun(on) {
    var p = $("#pipe-run"), spans = $$("span", p), k = 0;
    clearInterval(pipeTimer);
    if (!on) { spans.forEach(function (s) { s.className = "done"; }); setTimeout(function () { p.hidden = true; }, 1200); return; }
    p.hidden = false; spans.forEach(function (s) { s.className = ""; });
    pipeTimer = setInterval(function () { spans.forEach(function (s, i) { s.className = i < k % 5 ? "done" : i === k % 5 ? "on" : ""; }); k++; }, 650);
  }
  function busy(btn, on) { btn.classList.toggle("busy", on); btn.disabled = on; }
  function setMeta(items) {
    var m = $("#gen-meta"); m.textContent = "";
    items.forEach(function (it) { m.appendChild(el("span", it[0], it[1])); });
  }

  function generate() {
    var btn = $("#btn-gen"), up = uploadedList(), sample = S.sample[S.mod]; msg(null);
    if (!up.length) {
      msg("warn", "Add a study first: drop a file into step 2, or press <b>Load a sample study</b>."); return;
    }
    if (canGenerateLive()) {
      var fd = new FormData();
      fd.append("modality", S.mod); fd.append("variant", S.variant);
      if (MODS[S.mod].regions) fd.append("region", S.region);
      if (sample) fd.append("sample", sample.id);
      up.forEach(function (u) { fd.append("files", u.file, u.file.name); fd.append("roles", u.role); });
      busy(btn, true); pipeRun(true);
      var t0 = performance.now();
      fetchJSON(S.server.base + "/generate", { method: "POST", body: fd }, 600000).then(function (j) {
        $("#gen-text").value = j.report || "";
        var secs = ((j.elapsed_ms != null ? j.elapsed_ms : performance.now() - t0) / 1000).toFixed(1);
        setMeta([["src", "Live generation"], [null, j.model || VARIANT_NAMES[j.variant || S.variant]], [null, secs + " s"], [null, M.tokens(j.report || "").length + " tokens"]]);
        msg(null); markStale();
      }).catch(function (err) {
        msg("err", "<b>Generation failed.</b> " + esc(err.message || String(err)));
      }).finally(function () { busy(btn, false); pipeRun(false); refresh(); });
      return;
    }
    if (sample) {
      var out = sample.outputs[S.variant];
      $("#gen-text").value = out;
      setMeta([["src", "Stored test-set prediction"], [null, VARIANT_NAMES[S.variant]], [null, sample.id], [null, M.tokens(out).length + " tokens"]]);
      msg("info", "No model server is connected, so this is the report the paper's <b>" + esc(VARIANT_NAMES[S.variant]) +
        "</b> model wrote for <b>" + esc(sample.id) + "</b> during the test-set evaluation, copied verbatim. Now press <b>Check similarity</b>.");
      markStale(); refresh(); return;
    }
    msg("warn", S.server.online
      ? "The server is online but has no model for <b>" + esc(D.modalities[S.mod].name) + "</b> loaded, so it cannot generate a report from your files. Load a <b>sample study</b> to see a stored prediction, or paste a report from your own run into box 3 and score it."
      : "No model server is connected to this page, so your own files cannot be turned into a report here. Load a <b>sample study</b> to see a stored prediction, or paste a report from your own run into box 3 and score it against the ground truth.");
  }

  /* ---------------- ground truth input ---------------- */
  function readGtFile(f) {
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || "");
      if (/\.json$/i.test(f.name)) {
        try {
          var j = JSON.parse(text), pick = function (o) { if (!o || typeof o !== "object") return null; var keys = ["report", "reference", "ground_truth", "gt", "answer", "text", "findings"]; for (var i = 0; i < keys.length; i++) if (typeof o[keys[i]] === "string") return o[keys[i]]; return null; };
          text = pick(Array.isArray(j) ? j[0] : j) || (typeof j === "string" ? j : text);
        } catch (e) { /* keep raw text */ }
      }
      $("#gt-text").value = text.replace(/^\uFEFF/, "").trim(); S.gtFromSample = false; markStale(); refresh();
    };
    reader.readAsText(f, "utf-8");
  }
  $("#gt-file").addEventListener("change", function () { if (this.files[0]) readGtFile(this.files[0]); this.value = ""; });
  bindDrop($("#gt-text"), function (fs) { readGtFile(fs[0]); });
  $("#btn-clear-gt").addEventListener("click", function () { $("#gt-text").value = ""; S.gtFromSample = false; markStale(); refresh(); });
  $("#btn-copy-gen").addEventListener("click", function () { UI.copyText($("#gen-text").value, this); });
  ["input", "change"].forEach(function (t) {
    $("#gt-text").addEventListener(t, function () { S.gtFromSample = false; markStale(); refresh(); });
    $("#gen-text").addEventListener(t, function () { markStale(); refresh(); });
  });

  /* ---------------- check similarity ---------------- */
  function markStale() { var r = $("#demo-res"); if (!r.hidden) r.style.opacity = ".45"; }
  function meter(key, label, value, ref, sub, pending) {
    var m = el("div", "meter"), k = el("div", "k"); k.appendChild(el("span", null, label));
    if (ref != null) k.appendChild(el("span", null, "paper " + fmt(ref)));
    m.appendChild(k);
    var v = el("div", "v" + (value == null ? " na" : ""));
    if (value == null) v.textContent = pending ? "computing…" : "—"; else { v.textContent = fmt(value); v.appendChild(el("small", null, "/100")); }
    m.appendChild(v);
    var tr = el("div", "meter-track"), fill = el("div", "meter-fill"); tr.appendChild(fill);
    if (ref != null) { var r = el("div", "meter-ref"); r.style.left = ref + "%"; r.setAttribute("data-tip", fmt(ref) + "\nJoint-F test-set average, " + D.modalities[S.mod].name + " (Table 4)"); r.tabIndex = 0; tr.appendChild(r); }
    m.appendChild(tr);
    if (sub) { var s = el("div", "sub"); s.innerHTML = sub; m.appendChild(s); }
    m.setAttribute("data-key", key);
    requestAnimationFrame(function () { fill.style.width = (value == null ? 0 : Math.max(0, Math.min(100, value))) + "%"; });
    return m;
  }
  function highlight(target, text, tags, side) {
    var ts = M.tokenSpans(text), last = 0, frag = document.createDocumentFragment();
    ts.spans.forEach(function (sp, i) {
      if (sp.start > last) frag.appendChild(document.createTextNode(ts.text.slice(last, sp.start)));
      var tag = i < tags.length ? tags[i] : "cut", word = ts.text.slice(sp.start, sp.end);
      if (tag === "m") frag.appendChild(document.createTextNode(word));
      else {
        var s = el("span", tag === "o" ? "o" : tag === "x" ? "x " + side : "cut", word);
        if (tag === "cut") s.title = "Not scored (MRI hypotheses are cut at 1,024 characters)";
        frag.appendChild(s);
      }
      last = sp.end;
    });
    if (last < ts.text.length) frag.appendChild(document.createTextNode(ts.text.slice(last)));
    target.textContent = ""; target.appendChild(frag);
  }
  function pill(rec) {
    var wrap = el("div");
    if (!rec) { wrap.appendChild(el("span", "pill none", "—")); return wrap; }
    wrap.appendChild(el("span", "pill " + rec.status, rec.status + (rec.uncertain ? " · hedged" : "")));
    if (rec.evidence && rec.evidence.length) { var ev = el("div", "ev"); ev.style.fontSize = "12px"; ev.style.color = "var(--ink-dim)"; ev.style.marginTop = "3px"; ev.textContent = "“" + rec.evidence.join("”, “") + "”"; wrap.appendChild(ev); }
    return wrap;
  }
  var OUTCOME = { TP: ["tp", "✓", "true positive"], FP: ["fp", "!", "false positive"], FN: ["fn", "✕", "false negative"], "agree-absent": ["agree", "", "agree absent · not counted"], "not-scored": ["agree", "", "not scored"] };

  function check() {
    var gt = $("#gt-text").value, gen = $("#gen-text").value;
    if (!gt.trim() || !gen.trim()) return;
    var btn = $("#btn-check"); busy(btn, true);
    var mod = S.mod, ref = D.demoRef[mod];
    var r = M.compare(gt, gen, mod), refT = M.tokens(gt), hypT = M.tokens(r.scoredHypothesis), al = M.align(refT, hypT), fx = M.compareFindings(gt, gen, mod);
    var res = $("#demo-res"); res.hidden = false; res.style.opacity = "1";
    var ms = $("#meters"); ms.textContent = "";
    ms.appendChild(meter("b4", "BLEU-4", r.b4, ref.b4, "BLEU-1/2/3: <b>" + fmt(r.b1, 1) + "</b> / " + fmt(r.b2, 1) + " / " + fmt(r.b3, 1) + " · brevity " + r.bp.toFixed(2)));
    ms.appendChild(meter("r1", "ROUGE-1", r.r1, null, "ROUGE-2: <b>" + fmt(r.r2, 1) + "</b> · " + r.refLen + " vs " + r.hypLen + " tokens"));
    ms.appendChild(meter("rl", "ROUGE-L", r.rl, ref.rl, "longest common subsequence: <b>" + r.lcs + "</b> tokens"));
    var bertM = meter("bert", "BERTScore", null, ref.bert, canBert() ? "mBERT layer 9, F1, as in the paper" : "needs the model server (mBERT, layer 9)", canBert());
    ms.appendChild(bertM);
    if (canBert()) {
      fetchJSON(S.server.base + "/similarity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reference: gt, candidate: gen, modality: mod }) }, 120000)
        .then(function (j) { if (j.bertscore_f1 != null) bertM.replaceWith(meter("bert", "BERTScore", j.bertscore_f1, ref.bert, "mBERT layer 9, F1, as in the paper")); })
        .catch(function (e) { bertM.replaceWith(meter("bert", "BERTScore", null, ref.bert, "server error: " + esc(e.message || e))); });
    }
    highlight($("#al-ref"), gt, al.refTags, "ref");
    highlight($("#al-hyp"), gen, al.hypTags, "hyp");
    $("#al-ref-n").textContent = refT.length + " tokens";
    $("#al-hyp-n").textContent = hypT.length + " tokens" + (r.truncated ? " scored" : "");
    var notes = ["Tokens are syllables (the paper's scorer: lower-cased <code>\\w+</code>, punctuation dropped). The dashed tick on each bar is Joint-F's average on the " + esc(D.modalities[mod].name) + " test set; BLEU-4 there is corpus-level, so a single report can land far from it either way."];
    if (r.truncated) notes.push("The generated report was cut to 1,024 characters before scoring, the paper's MRI policy (the MRI references were truncated at that length in the source).");
    if (!al.complete) notes.push("These reports are too long for the in-order highlight; words are marked only as shared or not.");
    $("#words-note").innerHTML = notes.join(" ");
    var sum = $("#fx-sum"); sum.textContent = "";
    function stat(lbl, v) { var s = el("span"); s.appendChild(el("span", "lbl", lbl)); s.appendChild(el("b", null, v)); sum.appendChild(s); }
    stat("Precision", fx.precision == null ? "—" : (100 * fx.precision).toFixed(0));
    stat("Recall", fx.recall == null ? "—" : (100 * fx.recall).toFixed(0));
    stat("F1", fx.f1 == null ? "—" : (100 * fx.f1).toFixed(0));
    sum.appendChild(el("span", "dim", fx.tp + " TP · " + fx.fp + " FP · " + fx.fn + " FN · paper Joint-F test F1 " + fmt(ref.f1) + " (GPT-4o extractor)"));
    var t = $("#fx-table"); t.textContent = "";
    var th = el("thead"), hr = el("tr");
    ["Finding", "Ground truth", "Generated", "Scored as"].forEach(function (h) { hr.appendChild(el("th", null, h)); });
    th.appendChild(hr); t.appendChild(th);
    var tb = el("tbody");
    if (!fx.rows.length) { var er = el("tr"), td0 = el("td", null, "Neither report mentions a finding of the " + D.modalities[mod].long + " schema."); td0.colSpan = 4; er.appendChild(td0); tb.appendChild(er); }
    fx.rows.forEach(function (row) {
      var tr = el("tr"); if (row.outcome === "not-scored") tr.style.opacity = ".6";
      tr.appendChild(el("td", null, row.label));
      var a = el("td"); a.appendChild(pill(row.ref)); tr.appendChild(a);
      var b = el("td"); b.appendChild(pill(row.gen)); tr.appendChild(b);
      var o = OUTCOME[row.outcome], c = el("td"), p = el("span", "pill " + o[0]);
      if (o[1]) p.appendChild(el("span", "ic", o[1])); p.appendChild(document.createTextNode(o[2])); c.appendChild(p); tr.appendChild(c);
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    busy(btn, false); refresh();
    var top = res.getBoundingClientRect().top;
    if (top > window.innerHeight * 0.8 || top < 0) res.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------------- result tabs ---------------- */
  $$("#res-seg button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#res-seg button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var k = b.getAttribute("data-res");
      $("#res-words").hidden = k !== "words"; $("#res-findings").hidden = k !== "findings"; $("#al-legend").style.visibility = k === "words" ? "visible" : "hidden";
    });
  });

  /* ---------------- enable / disable ---------------- */
  function refresh() {
    var gt = $("#gt-text").value.trim(), gen = $("#gen-text").value.trim(), btn = $("#btn-check"), hint = $("#check-hint");
    if (!btn.classList.contains("busy")) btn.disabled = !(gt && gen);
    hint.textContent = gt && gen ? "Scores " + D.modalities[S.mod].name + " reports in your browser" + (canBert() ? "; BERTScore on the server." : ".") : !gen ? "Needs a generated report (step 3)." : "Needs a ground-truth report (step 4).";
    $("#gt-count").textContent = gt ? M.tokens(gt).length + " tokens" : "";
    var vs = S.server.info && S.server.info.variants;
    $$("#variant option").forEach(function (o) { o.disabled = canGenerateLive() && vs && vs.indexOf(o.value) < 0; });
  }

  /* ---------------- wire up ---------------- */
  $$("#mod-seg button").forEach(function (b) { b.addEventListener("click", function () { setMod(b.getAttribute("data-mod")); }); });
  $("#variant").addEventListener("change", function () {
    S.variant = this.value;
    var s = S.sample[S.mod];
    if (s && !canGenerateLive() && $("#gen-text").value.trim()) generate();   // show the other model's stored prediction
  });
  $("#btn-sample").addEventListener("click", function () {
    var list = BY_MOD[S.mod]; if (!list.length) return;
    var i = S.nextSample[S.mod] % list.length; S.nextSample[S.mod] = (i + 1) % list.length;
    loadSample(list[i]);
  });
  $("#btn-gen").addEventListener("click", generate);
  $("#btn-check").addEventListener("click", check);

  setMod("xray");
  checkServer();
})();

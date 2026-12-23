/* ViMed demo metrics.
 *
 * 1. Text similarity: a line-for-line port of the paper's scorer (jm/eval/metrics.py):
 *    syllable tokens = \w+ on lower-cased text, BLEU-1..4 with +1 smoothing for n > 1
 *    (Chen & Cherry method 1) and brevity penalty, ROUGE-1/2/L F1, and the MRI policy that
 *    truncates the hypothesis to 1,024 characters at a sentence boundary.
 *    For one pair, corpus BLEU equals sentence BLEU. One deliberate difference: text is
 *    NFC-normalized first. The Python scorer is not, so a reference typed with decomposed
 *    (NFD) diacritics gets its syllables split at every combining mark; on NFC text the two
 *    agree to the last digit.
 * 2. An APPROXIMATE finding check: keyword patterns + simple Vietnamese negation, scored
 *    like the paper (present in both = TP, asserted only by the prediction = FP, asserted
 *    only by the reference = FN, agreeing on "absent" earns nothing). The paper itself uses
 *    a GPT-4o extractor with radiologist-designed schemas; this is a stand-in that runs in
 *    the browser, not that metric.
 *
 * Works in the browser (window.VimedMetrics) and in Node (module.exports) for testing. */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------------ text ---- */

  function nfc(s) { return String(s == null ? "" : s).normalize("NFC"); }

  // Python's re.findall(r"\w+", text.lower()) on NFC text
  function tokens(text) { return nfc(text).toLowerCase().match(/[\p{L}\p{N}_]+/gu) || []; }

  // Same tokens, with their character spans in the NFC text (for highlighting)
  function tokenSpans(text) {
    var s = nfc(text), re = /[\p{L}\p{N}_]+/gu, out = [], m;
    while ((m = re.exec(s))) out.push({ t: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length });
    return { text: s, spans: out };
  }

  var HYP_TRUNCATION = { mri: 1024 };

  // Python: re.split(r"(?<=[.!?;])\s+", text)
  function splitSentences(text) {
    var parts = [], start = 0, i = 0, n = text.length;
    while (i < n) {
      if (i > 0 && /\s/.test(text[i]) && ".!?;".indexOf(text[i - 1]) >= 0) {
        var j = i;
        while (j < n && /\s/.test(text[j])) j++;
        parts.push(text.slice(start, i));
        start = i = j;
        continue;
      }
      i++;
    }
    parts.push(text.slice(start));
    return parts;
  }

  function truncateAtSentence(text, limit) {
    if (text.length <= limit) return text;
    var out = [], total = 0, sents = splitSentences(text);
    for (var k = 0; k < sents.length; k++) {
      if (total + sents[k].length > limit) break;
      out.push(sents[k]);
      total += sents[k].length + 1;
    }
    if (out.length) return out.join(" ").trim();
    var clipped = text.slice(0, limit);
    return clipped.indexOf(" ") >= 0 ? clipped.slice(0, clipped.lastIndexOf(" ")).trim() : clipped.trim();
  }

  function applyPolicy(hypothesis, modality) {
    var limit = HYP_TRUNCATION[String(modality || "").toLowerCase()];
    return limit ? truncateAtSentence(nfc(hypothesis), limit) : nfc(hypothesis);
  }

  function ngramCounts(toks, n) {
    var m = new Map();
    for (var i = 0; i + n <= toks.length; i++) {
      var k = toks.slice(i, i + n).join("\u0001");
      m.set(k, (m.get(k) || 0) + 1);
    }
    return m;
  }

  function overlap(h, r) {
    var o = 0;
    h.forEach(function (c, g) { o += Math.min(c, r.get(g) || 0); });
    return o;
  }

  function bleu(hyp, ref, maxN) {
    maxN = maxN || 4;
    var out = {}, n;
    if (!hyp.length) { for (n = 1; n <= maxN; n++) out["bleu" + n] = 0; out.bp = 0; return out; }
    var bp = hyp.length > ref.length ? 1 : Math.exp(1 - ref.length / hyp.length);
    var logSum = 0;
    for (n = 1; n <= maxN; n++) {
      var num = overlap(ngramCounts(hyp, n), ngramCounts(ref, n));
      var den = Math.max(hyp.length - n + 1, 0);
      if (n > 1) { num += 1; den += 1; }
      var p = den ? num / den : 0;
      if (p <= 0) { out["bleu" + n] = 0; logSum = -Infinity; continue; }
      logSum += Math.log(p);
      out["bleu" + n] = bp * Math.exp(logSum / n);
    }
    out.bp = bp;
    return out;
  }

  function f1(p, r) { return p + r ? 2 * p * r / (p + r) : 0; }

  function lcsLength(a, b) {
    var prev = new Uint32Array(b.length + 1), cur = new Uint32Array(b.length + 1);
    for (var i = 0; i < a.length; i++) {
      cur[0] = 0;
      for (var j = 0; j < b.length; j++) cur[j + 1] = a[i] === b[j] ? prev[j] + 1 : Math.max(cur[j], prev[j + 1]);
      var t = prev; prev = cur; cur = t;
    }
    return prev[b.length];
  }

  function rouge(hyp, ref) {
    var res = {};
    [1, 2].forEach(function (n) {
      var o = overlap(ngramCounts(hyp, n), ngramCounts(ref, n));
      var nh = Math.max(hyp.length - n + 1, 0), nr = Math.max(ref.length - n + 1, 0);
      res["rouge" + n] = f1(nh ? o / nh : 0, nr ? o / nr : 0);
    });
    var l = lcsLength(hyp, ref);
    res.rougeL = f1(hyp.length ? l / hyp.length : 0, ref.length ? l / ref.length : 0);
    res.lcs = l;
    return res;
  }

  /* Token alignment for display. Tags: "m" = on the longest common subsequence (what
     ROUGE-L counts), "o" = the word occurs in the other text but out of order,
     "x" = the word does not occur in the other text at all. */
  var ALIGN_MAX_CELLS = 6e6;
  function align(ref, hyp) {
    var n = ref.length, m = hyp.length, refTags = new Array(n), hypTags = new Array(m), i, j;
    var refSet = new Set(ref), hypSet = new Set(hyp);
    for (i = 0; i < n; i++) refTags[i] = hypSet.has(ref[i]) ? "o" : "x";
    for (j = 0; j < m; j++) hypTags[j] = refSet.has(hyp[j]) ? "o" : "x";
    if (!n || !m) return { refTags: refTags, hypTags: hypTags, complete: true };
    if (n * m > ALIGN_MAX_CELLS) return { refTags: refTags, hypTags: hypTags, complete: false };
    // the cell cap keeps min(n, m) < 2,450, so LCS lengths fit in 16 bits
    var w = m + 1, dp = new Uint16Array((n + 1) * w);
    for (i = 1; i <= n; i++) {
      for (j = 1; j <= m; j++) {
        dp[i * w + j] = ref[i - 1] === hyp[j - 1] ? dp[(i - 1) * w + j - 1] + 1
          : Math.max(dp[(i - 1) * w + j], dp[i * w + j - 1]);
      }
    }
    i = n; j = m;
    while (i > 0 && j > 0) {
      if (ref[i - 1] === hyp[j - 1]) { refTags[i - 1] = "m"; hypTags[j - 1] = "m"; i--; j--; }
      else if (dp[(i - 1) * w + j] >= dp[i * w + j - 1]) i--;
      else j--;
    }
    return { refTags: refTags, hypTags: hypTags, complete: true };
  }

  /* Everything the demo shows for one (reference, candidate) pair, scaled 0-100. */
  function compare(reference, candidate, modality) {
    var hypText = applyPolicy(candidate, modality);
    var truncated = hypText.length < nfc(candidate).length;
    var ref = tokens(reference), hyp = tokens(hypText);
    var b = bleu(hyp, ref), r = rouge(hyp, ref);
    return {
      b1: 100 * b.bleu1, b2: 100 * b.bleu2, b3: 100 * b.bleu3, b4: 100 * b.bleu4, bp: b.bp,
      r1: 100 * r.rouge1, r2: 100 * r.rouge2, rl: 100 * r.rougeL, lcs: r.lcs,
      refLen: ref.length, hypLen: hyp.length,
      truncated: truncated, scoredHypothesis: hypText
    };
  }

  /* ------------------------------------------------------- finding check ---- */

  // Lower-case, strip Vietnamese diacritics, đ -> d. Patterns are written with diacritics
  // for readability and folded the same way.
  function fold(s) {
    return nfc(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  function foldTokens(s) { return fold(s).match(/[\p{L}\p{N}]+/gu) || []; }

  /* Schema: [key, English label, positive patterns, explicit negative patterns].
     Pattern syntax: words must be contiguous; "A ~ B" lets up to 4 words sit between A and B
     in the same clause, "A ~9 B" up to 9; "!X Y" matches Y unless the word before it is X
     ("!huyết khối": a "khối" that is not part of "huyết khối", thrombus). */
  var SCHEMAS = {
    xray: [
      ["cardiomegaly", "Cardiomegaly", ["bóng tim ~3 to", "tim to", "bóng tim ~3 lớn", "chỉ số tim ngực ~3 tăng"], ["bóng tim bình thường", "kích thước tim bình thường"]],
      ["aortic_calc", "Aortic calcification", ["động mạch chủ ~4 vôi", "vôi hóa ~4 động mạch chủ", "xơ vữa động mạch chủ", "vữa xơ động mạch chủ"], []],
      ["pa_enlarge", "Pulmonary-artery enlargement", ["động mạch phổi ~3 giãn", "giãn ~3 động mạch phổi", "động mạch phổi ~3 to", "tăng áp động mạch phổi"], []],
      ["mediastinal_widening", "Mediastinal widening", ["trung thất ~3 rộng", "trung thất ~3 giãn"], []],
      ["interstitial", "Interstitial abnormality", ["dày mô kẽ", "tổn thương mô kẽ", "hội chứng mô kẽ", "dày tổ chức kẽ", "tổn thương dạng kẽ"], []],
      ["opacity", "Pulmonary opacity", ["đám mờ", "đông đặc", "kính mờ", "thâm nhiễm", "viêm phổi", "bất thường đậm độ", "tăng đậm độ"], []],
      ["mass", "Mass", ["!huyết khối"], []],
      ["nodule", "Nodule", ["nốt"], []],
      ["bronchiectasis", "Bronchiectasis", ["giãn phế quản", "phế quản ~3 giãn"], []],
      ["emphysema", "Emphysema", ["khí phế thũng", "giãn phế nang"], []],
      ["bronchial_wall", "Bronchial-wall thickening", ["dày thành phế quản", "thành phế quản ~3 dày"], []],
      ["effusion", "Pleural effusion", ["tràn dịch màng phổi", "tràn dịch ~3 màng phổi", "màng phổi ~9 tràn dịch", "góc sườn hoành ~4 tù"], ["góc sườn hoành ~4 nhọn", "góc sườn hoành ~4 sáng"]],
      ["pneumothorax", "Pneumothorax", ["tràn khí"], []],
      ["skeletal", "Skeletal abnormality", ["gãy xương", "gãy ~2 sườn", "can xương", "xẹp đốt sống", "thoái hóa cột sống", "vẹo cột sống", "loãng xương", "tổn thương xương"], []]
    ],
    ct: [
      ["consolidation", "Consolidation", ["đông đặc"], []],
      ["ggo", "Ground-glass opacity", ["kính mờ"], []],
      ["tree_in_bud", "Tree-in-bud nodules", ["cây nảy chồi", "chồi cây", "nụ cây"], []],
      ["interstitial", "Interstitial thickening", ["dày mô kẽ", "tổn thương mô kẽ", "dày tổ chức kẽ"], []],
      ["septal", "Interlobular septal thickening", ["dày vách liên tiểu thùy", "vách liên tiểu thùy ~3 dày"], []],
      ["fibrotic", "Fibrotic bands", ["dải xơ", "xơ hóa", "xơ xẹp"], []],
      ["solid_nodule", "Solid nodule", ["nốt đặc", "nốt mô mềm", "nốt đậm độ mô mềm"], []],
      ["calc_nodule", "Calcified nodule", ["nốt vôi"], []],
      ["mass", "Mass", ["!huyết khối"], []],
      ["bronchiectasis", "Bronchiectasis", ["giãn phế quản", "phế quản ~3 giãn"], []],
      ["emphysema", "Emphysema", ["khí phế thũng", "giãn phế nang"], []],
      ["bronchial_wall", "Bronchial-wall thickening", ["dày thành phế quản", "thành phế quản ~3 dày"], []],
      ["endobronchial", "Endobronchial fluid", ["dịch ~3 lòng phế quản", "dịch trong phế quản", "dịch tiết phế quản"], []],
      ["pleural_thick", "Pleural thickening", ["dày màng phổi", "màng phổi ~4 dày"], []],
      ["effusion", "Pleural effusion", ["tràn dịch màng phổi", "tràn dịch ~3 màng phổi", "màng phổi ~10 tràn dịch"], []],
      ["pneumothorax", "Pneumothorax", ["tràn khí màng phổi", "màng phổi ~12 tràn khí", "tràn khí khoang màng phổi"], []],
      ["pleural_calc", "Pleural calcification", ["vôi hóa màng phổi", "màng phổi ~6 đóng vôi", "màng phổi ~6 vôi hóa"], []],
      ["mediastinal_mass", "Mediastinal mass", ["khối trung thất", "trung thất ~6 choán chỗ", "tổn thương choán chỗ"], []],
      ["lymph", "Lymphadenopathy", ["hạch"], []],
      ["pericardial", "Pericardial effusion", ["tràn dịch màng tim", "tràn dịch màng ngoài tim", "tràn dịch ngoài màng tim"], []],
      ["thrombus", "Thrombus in great vessels", ["huyết khối"], []],
      ["arterial_calc", "Arterial calcification", ["vôi hóa ~3 động mạch", "động mạch ~4 vôi hóa", "xơ vữa", "vữa xơ"], []],
      ["rib_fracture", "Rib fracture", ["gãy ~3 sườn", "xương sườn ~4 gãy"], []],
      ["pectus", "Pectus deformity", ["ngực lõm", "lõm ngực", "ngực ức gà"], []],
      ["adrenal", "Adrenal abnormality", ["thượng thận ~4 to", "thượng thận ~4 nốt", "thượng thận ~4 khối", "nốt ~4 thượng thận", "khối ~4 thượng thận", "dày ~2 thượng thận"], []]
    ],
    mri: [
      ["infarct", "Acute infarction", ["nhồi máu", "thiếu máu cục bộ cấp"], []],
      ["hemorrhage", "Hemorrhage", ["xuất huyết", "chảy máu", "tụ máu"], []],
      ["wml", "White-matter lesions", ["tổn thương ~4 chất trắng", "chất trắng ~4 tăng tín hiệu", "fazekas", "mất myelin", "thoái hóa myelin"], []],
      ["mass", "Mass-occupying lesion", ["!huyết khối", "choán chỗ"], []],
      ["malformation", "Congenital malformation", ["dị dạng", "bất sản", "thiểu sản", "nang màng nhện"], []],
      ["atrophy", "Cerebral atrophy", ["teo não", "teo vỏ não", "rãnh ~4 giãn rộng", "rãnh vỏ não ~6 giãn"], []],
      ["ventricles", "Ventricular enlargement", ["giãn hệ thống não thất", "não thất ~4 giãn", "giãn não thất", "não úng thủy", "úng thủy"], []],
      ["midline", "Midline shift", ["đường giữa ~4 đẩy", "đường giữa ~4 lệch", "lệch đường giữa"], []],
      ["sinus", "Sinus mucosal thickening", ["dày ~2 niêm mạc xoang", "niêm mạc xoang ~3 dày", "viêm xoang", "tụ dịch ~4 xoang"], []]
    ]
  };

  // Negation and hedging, folded. "không đồng nhất/đều/rõ" describe a finding, they do not deny it.
  var NOT_NEGATION = [["khong", "dong", "nhat"], ["khong", "deu"], ["khong", "ro"], ["khong", "loai", "tru"], ["khong", "thay", "doi"]];
  var NEG_TRIGGERS = [["khong"], ["chua", "thay"], ["chua", "ghi", "nhan"], ["chua", "phat", "hien"], ["chua", "co"], ["am", "tinh"]];
  var LIST_NEG_STARTS = [["khong", "thay"], ["khong", "co"], ["khong", "ghi", "nhan"], ["khong", "phat", "hien"], ["chua", "thay"], ["chua", "ghi", "nhan"], ["chua", "phat", "hien"]];
  var SCOPE_BREAKS = ["nhung"];
  var HEDGES = [["theo", "doi"], ["nghi"], ["nghi", "ngo"], ["co", "the"], ["goi", "y"], ["chua", "loai", "tru"], ["khong", "loai", "tru"], ["kha", "nang"]];

  function compilePattern(p) {
    var segs = [], gaps = [], cur = [], notAfter = [];
    fold(p).split(/\s+/).forEach(function (w) {
      var g = /^~(\d*)$/.exec(w);
      if (g) { segs.push(cur); cur = []; gaps.push(g[1] ? +g[1] : 4); }
      else if (w.charAt(0) === "!") notAfter.push(w.slice(1));
      else if (w) cur.push(w);
    });
    segs.push(cur);
    return { segs: segs, gaps: gaps, notAfter: notAfter };
  }

  var COMPILED = {};
  Object.keys(SCHEMAS).forEach(function (mod) {
    COMPILED[mod] = SCHEMAS[mod].map(function (row) {
      return { key: row[0], label: row[1], pos: row[2].map(compilePattern), neg: row[3].map(compilePattern) };
    });
  });

  function seqAt(toks, i, seq) {
    if (i + seq.length > toks.length) return false;
    for (var k = 0; k < seq.length; k++) if (toks[i + k] !== seq[k]) return false;
    return true;
  }
  function findSeq(toks, seq, from, to) {
    for (var i = from; i <= to && i + seq.length <= toks.length; i++) if (seqAt(toks, i, seq)) return i;
    return -1;
  }

  // All matches of a compiled pattern in one clause: [{start, end}]
  function matchPattern(toks, pat) {
    var res = [];
    for (var i = 0; i + pat.segs[0].length <= toks.length; i++) {
      if (!seqAt(toks, i, pat.segs[0])) continue;
      if (i > 0 && pat.notAfter.indexOf(toks[i - 1]) >= 0) continue;
      var end = i + pat.segs[0].length, ok = true;
      for (var s = 1; s < pat.segs.length; s++) {
        var at = findSeq(toks, pat.segs[s], end, end + pat.gaps[s - 1]);
        if (at < 0) { ok = false; break; }
        end = at + pat.segs[s].length;
      }
      if (ok) res.push({ start: i, end: end });
    }
    return res;
  }

  // Indices covered by phrases that look like negation but are not ("không đồng nhất" ...)
  function maskedNegations(toks) {
    var masked = new Set();
    for (var i = 0; i < toks.length; i++) {
      NOT_NEGATION.forEach(function (seq) { if (seqAt(toks, i, seq)) for (var k = 0; k < seq.length; k++) masked.add(i + k); });
    }
    return masked;
  }

  // A trigger before a scope break ("nhưng") does not reach past it.
  function hasTrigger(toks, from, to, masked) {
    var found = false;
    for (var i = Math.max(0, from); i < to; i++) {
      if (SCOPE_BREAKS.indexOf(toks[i]) >= 0) { found = false; continue; }
      if (masked.has(i)) continue;
      for (var t = 0; t < NEG_TRIGGERS.length; t++) if (seqAt(toks, i, NEG_TRIGGERS[t])) { found = true; break; }
    }
    return found;
  }

  /* Clause = sentence or bullet; comma segments inside a clause carry negation scope:
     a negation in the mention's own segment (before or inside the mention) negates it, and a
     list such as "không thấy tràn dịch, tràn khí" carries over short comma segments. */
  // Split the original text: the separators are ASCII, so folding cannot move a boundary.
  function clauses(text) {
    return nfc(text).toLowerCase().split(/[.;\n\u2022]+(?!\d)|\s-\s/).map(function (c) { return c.trim(); }).filter(Boolean);
  }

  function isNegated(toks, commaStarts, m, masked) {
    var seg = 0;
    while (seg + 1 < commaStarts.length && commaStarts[seg + 1] <= m.start) seg++;
    var segStart = commaStarts[seg];
    if (hasTrigger(toks, Math.max(segStart, m.start - 12), m.end, masked)) return true;
    if (seqAt(toks, segStart, ["co"]) || seqAt(toks, segStart, ["nhung"])) return false;
    // a list item carried by an earlier "không thấy ..." is short
    var segEnd = seg + 1 < commaStarts.length ? commaStarts[seg + 1] : toks.length;
    if (segEnd - segStart > 6) return false;
    for (var back = seg - 1, hops = 0; back >= 0 && hops < 3; back--, hops++) {
      var s0 = commaStarts[back], s1 = commaStarts[back + 1];
      for (var t = 0; t < LIST_NEG_STARTS.length; t++) if (seqAt(toks, s0, LIST_NEG_STARTS[t])) return true;
      if (s1 - s0 > 5) return false;
    }
    return false;
  }

  function isHedged(toks) {
    for (var i = 0; i < toks.length; i++) for (var h = 0; h < HEDGES.length; h++) if (seqAt(toks, i, HEDGES[h])) return true;
    return false;
  }

  // Folded tokens for matching, the original words for display, and the token index where
  // each comma segment starts.
  function tokenizeClause(c) {
    var toks = [], orig = [], starts = [];
    c.split(",").forEach(function (p) {
      starts.push(toks.length);
      (p.match(/[\p{L}\p{N}]+/gu) || []).forEach(function (w) { orig.push(w); toks.push(fold(w)); });
    });
    return { toks: toks, orig: orig, starts: starts };
  }

  function addEvidence(rec, phrase) { if (rec.evidence.indexOf(phrase) < 0 && rec.evidence.length < 4) rec.evidence.push(phrase); }

  // -> { key: {status: "present"|"absent", uncertain: bool, evidence: [phrase in the report]} }
  // Evidence lists the asserting phrases of a present finding, or the denying ones of an absent one.
  function extractSchema(text, mod) {
    var out = {};
    clauses(text).forEach(function (c) {
      var tc = tokenizeClause(c), toks = tc.toks, masked = maskedNegations(toks), hedged = isHedged(toks);
      COMPILED[mod].forEach(function (f) {
        var rec = out[f.key] || (out[f.key] = { status: null, uncertain: false, evidence: [] });
        f.pos.forEach(function (p) {
          matchPattern(toks, p).forEach(function (m) {
            var phrase = tc.orig.slice(m.start, m.end).join(" ");
            if (!isNegated(toks, tc.starts, m, masked)) {
              if (rec.status !== "present") rec.evidence = [];
              rec.status = "present"; rec.uncertain = rec.uncertain || hedged; addEvidence(rec, phrase);
            } else if (rec.status !== "present") {
              rec.status = "absent"; addEvidence(rec, tc.orig.slice(Math.max(tc.starts[0], m.start - 3), m.end).join(" "));
            }
          });
        });
        f.neg.forEach(function (p) {
          matchPattern(toks, p).forEach(function (m) {
            if (rec.status !== "present" && !isNegated(toks, tc.starts, m, masked)) { rec.status = "absent"; addEvidence(rec, tc.orig.slice(m.start, m.end).join(" ")); }
          });
        });
      });
    });
    Object.keys(out).forEach(function (k) { if (!out[k].status) delete out[k]; });
    return out;
  }

  /* PET/CT: the paper scores lesions of the lungs, mediastinum, pleura and cervical/axillary
     nodes, matched on shape, location and FDG uptake. Approximation: one label per
     (lesion group, uptake class) found in a sentence. */
  var PET_GROUPS = [
    ["lung", "Lung lesion"], ["med", "Mediastinal / hilar nodes"], ["neck", "Supraclavicular / neck nodes"], ["axilla", "Axillary nodes"]
  ];
  var PET_LUNG_LESION = ["not", "khoi", "dam mo", "kinh mo", "dong dac", "ton thuong"];
  var PET_LUNG_SITE = ["phoi", "thuy tren", "thuy duoi", "thuy giua"];
  var PET_MED_SITE = ["trung that", "ron phoi", "khi quan", "carina", "quai dong mach chu", "canh thuc quan", "cua so phe chu"];
  var PET_NECK_SITE = ["thuong don", "vung co", "hach co"];
  function hasAny(s, list) { return list.some(function (w) { return (" " + s + " ").indexOf(" " + w + " ") >= 0; }); }

  function extractPet(text) {
    var out = {};
    function put(key, label, status, ev) {
      var r = out[key] || (out[key] = { status: null, uncertain: false, evidence: [], label: label });
      if (status === "present") { r.status = "present"; r.evidence.push(ev); }
      else if (r.status !== "present") { r.status = "absent"; r.evidence.push(ev); }
    }
    nfc(text).split(/[.;\n]+(?!\d)/).forEach(function (raw) {
      var s = " " + (fold(raw).match(/[\p{L}\p{N}]+/gu) || []).join(" ") + " ";
      if (s.trim() === "") return;
      var negSentence = /^ (khong|chua) (phat hien|thay|ghi nhan|co) /.test(s);
      var uptake = /khong tang chuyen hoa/.test(s) ? "non-avid" : (/tang chuyen hoa|suvmax/.test(s) ? "FDG-avid" : null);
      var groups = [], nodes = / hach /.test(s);
      // "rốn phổi" (hilum) is a node station, not lung parenchyma; "tổn thương" alone is
      // only a lung lesion when the sentence is not about nodes
      var lungLesion = hasAny(s, PET_LUNG_LESION.slice(0, 5)) || (!nodes && hasAny(s, ["ton thuong"]));
      if (lungLesion && hasAny(s.replace(/ ron phoi /g, " "), PET_LUNG_SITE)) groups.push("lung");
      if (nodes) {
        if (hasAny(s, PET_MED_SITE)) groups.push("med");
        if (hasAny(s, PET_NECK_SITE)) groups.push("neck");
        if (hasAny(s, ["nach"])) groups.push("axilla");
      }
      groups.forEach(function (g) {
        var label = PET_GROUPS.filter(function (x) { return x[0] === g; })[0][1];
        if (negSentence) put(g + ":any", label, "absent", "none reported");
        else put(g + ":" + (uptake || "unspecified"), label + (uptake ? " · " + uptake : ""), "present", raw.trim().slice(0, 80));
      });
      if (/tran dich mang phoi/.test(s)) put("effusion", "Pleural effusion", /(khong|chua) (phat hien|thay|co|ghi nhan)/.test(s) ? "absent" : "present", "tràn dịch màng phổi");
      if (/tran dich mang (ngoai )?tim/.test(s)) put("pericardial", "Pericardial effusion", /(khong|chua) (phat hien|thay|co|ghi nhan)/.test(s) ? "absent" : "present", "tràn dịch màng tim");
    });
    // an "any" absent record is shadowed by any present record of the same group
    Object.keys(out).forEach(function (k) {
      if (/:any$/.test(k)) {
        var g = k.split(":")[0];
        if (Object.keys(out).some(function (o) { return o !== k && o.split(":")[0] === g && out[o].status === "present"; })) delete out[k];
      }
    });
    return out;
  }

  function labelsFor(mod) {
    var m = {};
    if (mod === "pet") return m;
    COMPILED[mod].forEach(function (f) { m[f.key] = f.label; });
    return m;
  }

  function extractFindings(text, mod) { return mod === "pet" ? extractPet(text) : extractSchema(text, mod); }

  /* Compare two reports finding by finding, scored like the paper. */
  function compareFindings(reference, candidate, mod) {
    var A = extractFindings(reference, mod), B = extractFindings(applyPolicy(candidate, mod), mod), labels = labelsFor(mod);
    var keys = Object.keys(A).concat(Object.keys(B).filter(function (k) { return !(k in A); }));
    var rows = [], tp = 0, fp = 0, fn = 0;
    keys.forEach(function (k) {
      var a = A[k] || null, b = B[k] || null;
      var ap = a && a.status === "present", bp = b && b.status === "present", outcome;
      if (ap && bp) { outcome = "TP"; tp++; }
      else if (bp) { outcome = "FP"; fp++; }
      else if (ap) { outcome = "FN"; fn++; }
      else outcome = (a && b) ? "agree-absent" : "not-scored";
      rows.push({ key: k, label: labels[k] || (a && a.label) || (b && b.label) || k, ref: a, gen: b, outcome: outcome });
    });
    var order = { FN: 0, FP: 1, TP: 2, "agree-absent": 3, "not-scored": 4 };
    rows.sort(function (x, y) { return order[x.outcome] - order[y.outcome]; });
    var p = tp + fp ? tp / (tp + fp) : null, r = tp + fn ? tp / (tp + fn) : null;
    return { rows: rows, tp: tp, fp: fp, fn: fn, precision: p, recall: r, f1: p != null && r != null && p + r ? 2 * p * r / (p + r) : (p === 0 || r === 0 ? 0 : null) };
  }

  var api = {
    tokens: tokens, tokenSpans: tokenSpans, applyPolicy: applyPolicy, truncateAtSentence: truncateAtSentence,
    bleu: bleu, rouge: rouge, align: align, compare: compare,
    fold: fold, extractFindings: extractFindings, compareFindings: compareFindings, schemas: SCHEMAS
  };
  root.VimedMetrics = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

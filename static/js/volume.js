/* In-browser previews for the demo: NIfTI-1/2 (.nii, .nii.gz), NumPy (.npy) and uncompressed
 * DICOM. Preview only - the inference server does the real preprocessing (Table A5).
 * Nothing here leaves the browser. */
(function (root) {
  "use strict";

  function isGzip(buf) { var b = new Uint8Array(buf, 0, 2); return b[0] === 0x1f && b[1] === 0x8b; }

  async function gunzip(buf) {
    if (typeof DecompressionStream === "undefined") throw new Error("This browser cannot unpack .gz files. Try an uncompressed .nii file.");
    var stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
    return await new Response(stream).arrayBuffer();
  }

  function f16(h) {
    var s = (h & 0x8000) ? -1 : 1, e = (h >> 10) & 0x1f, f = h & 0x3ff;
    if (e === 0) return s * Math.pow(2, -14) * (f / 1024);
    if (e === 31) return f ? NaN : s * Infinity;
    return s * Math.pow(2, e - 15) * (1 + f / 1024);
  }

  function typed(buf, offset, count, kind, little) {
    // kind: u1 i1 u2 i2 u4 i4 f2 f4 f8 i8 u8 b1
    var bytes = { u1: 1, i1: 1, b1: 1, u2: 2, i2: 2, f2: 2, u4: 4, i4: 4, f4: 4, f8: 8, i8: 8, u8: 8 }[kind];
    if (!bytes) throw new Error("Unsupported data type: " + kind);
    if (offset + count * bytes > buf.byteLength) throw new Error("The file is shorter than its header says.");
    var sameEndian = little === (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1);
    var aligned = offset % bytes === 0;
    if (bytes === 1) return kind === "i1" ? new Int8Array(buf, offset, count) : new Uint8Array(buf, offset, count);
    if (sameEndian && aligned && kind !== "f2" && kind !== "i8" && kind !== "u8") {
      var C = { u2: Uint16Array, i2: Int16Array, u4: Uint32Array, i4: Int32Array, f4: Float32Array, f8: Float64Array }[kind];
      return new C(buf, offset, count);
    }
    var dv = new DataView(buf, offset, count * bytes), out = new Float32Array(count), i;
    for (i = 0; i < count; i++) {
      var o = i * bytes;
      switch (kind) {
        case "u2": out[i] = dv.getUint16(o, little); break;
        case "i2": out[i] = dv.getInt16(o, little); break;
        case "f2": out[i] = f16(dv.getUint16(o, little)); break;
        case "u4": out[i] = dv.getUint32(o, little); break;
        case "i4": out[i] = dv.getInt32(o, little); break;
        case "f4": out[i] = dv.getFloat32(o, little); break;
        case "f8": out[i] = dv.getFloat64(o, little); break;
        case "i8": out[i] = Number(dv.getBigInt64(o, little)); break;
        case "u8": out[i] = Number(dv.getBigUint64(o, little)); break;
      }
    }
    return out;
  }

  /* ---------------- NIfTI ---------------- */
  var NII_TYPES = { 2: "u1", 4: "i2", 8: "i4", 16: "f4", 64: "f8", 256: "i1", 512: "u2", 768: "u4", 1024: "i8", 1280: "u8" };

  function parseNifti(buf) {
    var dv = new DataView(buf), little, v2 = false;
    var h = dv.getInt32(0, true);
    if (h === 348) little = true;
    else if (dv.getInt32(0, false) === 348) little = false;
    else if (h === 540) { little = true; v2 = true; }
    else if (dv.getInt32(0, false) === 540) { little = false; v2 = true; }
    else throw new Error("Not a NIfTI file.");
    var dims = [], pix = [], dtype, off, slope, inter, i, sformCode, srow = [];
    if (!v2) {
      for (i = 0; i < 8; i++) dims.push(dv.getInt16(40 + 2 * i, little));
      dtype = dv.getInt16(70, little);
      for (i = 0; i < 8; i++) pix.push(dv.getFloat32(76 + 4 * i, little));
      off = Math.round(dv.getFloat32(108, little)) || 352;
      slope = dv.getFloat32(112, little); inter = dv.getFloat32(116, little);
      sformCode = dv.getInt16(254, little);
      for (i = 0; i < 12; i++) srow.push(dv.getFloat32(280 + 4 * i, little));
    } else {
      dtype = dv.getInt16(12, little);
      for (i = 0; i < 8; i++) dims.push(Number(dv.getBigInt64(16 + 8 * i, little)));
      for (i = 0; i < 8; i++) pix.push(dv.getFloat64(104 + 8 * i, little));
      off = Number(dv.getBigInt64(168, little)) || 544;
      slope = dv.getFloat64(176, little); inter = dv.getFloat64(184, little);
      sformCode = dv.getInt32(348, little);
      for (i = 0; i < 12; i++) srow.push(dv.getFloat64(400 + 8 * i, little));
    }
    /* Radiological display of axial slices: patient's right on the viewer's left, anterior at the top.
       World space is RAS+, so flip columns when the i axis runs toward +x (right) and rows when the j
       axis runs toward +y (anterior). Without an sform, assume the common RAS storage. */
    var flipX = true, flipY = true;
    if (sformCode > 0) {
      var ix = srow[0], iy = srow[4], jx = srow[1], jy = srow[5];
      if (Math.abs(ix) >= Math.abs(iy) && Math.abs(jy) >= Math.abs(jx)) { flipX = ix > 0; flipY = jy > 0; }
    }
    var kind = NII_TYPES[dtype];
    if (!kind) throw new Error("NIfTI data type " + dtype + " is not supported for preview.");
    var nx = Math.max(dims[1], 1), ny = Math.max(dims[2] || 1, 1), nz = Math.max(dims[0] >= 3 ? dims[3] : 1, 1);
    var data = typed(buf, off, nx * ny * nz, kind, little); // first volume of a 4D series
    return {
      w: nx, h: ny, d: nz, data: data, flipY: flipY, flipX: flipX,
      slope: slope && isFinite(slope) ? slope : 1, inter: isFinite(inter) ? inter : 0,
      spacing: [pix[1], pix[2], pix[3]], frames: dims[0] >= 4 ? dims[4] : 1,
      info: nx + " × " + ny + " × " + nz + (dims[0] >= 4 && dims[4] > 1 ? " × " + dims[4] : "")
    };
  }

  /* ---------------- NumPy ---------------- */
  function parseNpy(buf) {
    var b = new Uint8Array(buf);
    if (b[0] !== 0x93 || String.fromCharCode(b[1], b[2], b[3], b[4], b[5]) !== "NUMPY") throw new Error("Not a .npy file.");
    var dv = new DataView(buf), major = b[6];
    var hlen = major === 1 ? dv.getUint16(8, true) : dv.getUint32(8, true), hstart = major === 1 ? 10 : 12;
    var header = new TextDecoder("latin1").decode(b.subarray(hstart, hstart + hlen));
    var descr = /'descr':\s*'([^']+)'/.exec(header), fortran = /'fortran_order':\s*True/.test(header);
    var shapeM = /'shape':\s*\(([^)]*)\)/.exec(header);
    if (!descr || !shapeM) throw new Error("Unreadable .npy header.");
    var shape = shapeM[1].split(",").map(function (s) { return s.trim(); }).filter(Boolean).map(Number);
    var d = descr[1], little = d[0] !== ">", kind = d.slice(1).replace("b1", "u1");
    var map = { u1: "u1", i1: "i1", u2: "u2", i2: "i2", u4: "u4", i4: "i4", f2: "f2", f4: "f4", f8: "f8", i8: "i8", u8: "u8" };
    if (!map[kind]) throw new Error("dtype " + d + " is not supported for preview.");
    var count = shape.reduce(function (a, c) { return a * c; }, 1);
    var data = typed(buf, hstart + hlen, count, map[kind], little);
    if (fortran) shape = shape.slice().reverse();
    var full = shape.slice(), sq = shape.filter(function (s) { return s !== 1; });
    var channels = 1;
    if (sq.length === 4) { channels = sq[0]; sq = sq.slice(1); }         // (C, D, H, W): first channel
    if (sq.length === 2) sq = [1].concat(sq);
    if (sq.length !== 3) throw new Error("Expected a 2D or 3D array, got shape (" + full.join(", ") + ").");
    var D = sq[0], H = sq[1], W = sq[2];
    return {
      w: W, h: H, d: D, data: channels > 1 ? data.subarray(0, D * H * W) : data, flipY: false, slope: 1, inter: 0,
      info: "shape (" + full.join(", ") + ")" + (channels > 1 ? ", showing channel 1 of " + channels : "") + (fortran ? ", Fortran order" : "")
    };
  }

  /* ---------------- DICOM (uncompressed transfer syntaxes only) ---------------- */
  var LONG_VR = { OB: 1, OD: 1, OF: 1, OL: 1, OW: 1, SQ: 1, UC: 1, UR: 1, UT: 1, UN: 1, OV: 1, SV: 1, UV: 1 };
  var WANT = {
    "00020010": "ts", "00280010": "rows", "00280011": "cols", "00280100": "bits", "00280103": "signed", "00280004": "photo",
    "00280002": "spp", "00281050": "wc", "00281051": "ww", "00281052": "inter", "00281053": "slope", "00280008": "frames",
    "00080060": "modality", "7FE00010": "pixels"
  };
  var US_TAGS = { rows: 1, cols: 1, bits: 1, signed: 1, spp: 1 };

  function hex4(n) { return ("0000" + n.toString(16).toUpperCase()).slice(-4); }

  function parseDicom(buf) {
    var dv = new DataView(buf), b = new Uint8Array(buf), L = buf.byteLength, pos = 0, out = {};
    var preamble = L > 132 && String.fromCharCode(b[128], b[129], b[130], b[131]) === "DICM";

    function str(o, len) { return new TextDecoder("latin1").decode(b.subarray(o, Math.min(o + len, L))).replace(/[\0\s]+$/, "").trim(); }

    function readElement(expl, little) {
      if (pos + 8 > L) return null;
      var g = dv.getUint16(pos, little), e = dv.getUint16(pos + 2, little), tag = hex4(g) + hex4(e), vr = null, len;
      pos += 4;
      if (g === 0xfffe) { len = dv.getUint32(pos, little); pos += 4; return { tag: tag, vr: null, len: len }; }   // item tags carry no VR
      if (expl) {
        vr = String.fromCharCode(b[pos], b[pos + 1]);
        if (LONG_VR[vr]) { len = dv.getUint32(pos + 4, little); pos += 8; }
        else { len = dv.getUint16(pos + 2, little); pos += 4; }
      } else { len = dv.getUint32(pos, little); pos += 4; }
      return { tag: tag, vr: vr, len: len };
    }

    // skip a sequence or item of undefined length, nested ones included
    function skipUndefined(expl, little, depth) {
      if (depth > 32) throw new Error("DICOM sequences nest too deep.");
      while (pos < L) {
        var el = readElement(expl, little);
        if (!el) return;
        if (el.tag === "FFFEE0DD" || el.tag === "FFFEE00D") return;
        if (el.len === 0xffffffff) skipUndefined(expl, little, depth + 1);
        else pos += el.len;
      }
    }

    // 1. file meta information (group 0002): always explicit VR, little endian
    if (preamble) {
      pos = 132;
      while (pos + 8 <= L && dv.getUint16(pos, true) === 0x0002) {
        var m = readElement(true, true);
        if (m.tag === "00020010") out.ts = str(pos, m.len);
        pos += m.len;
      }
    }
    var ts = out.ts || "1.2.840.10008.1.2", little = ts !== "1.2.840.10008.1.2.2", explicit = ts !== "1.2.840.10008.1.2";
    if (!preamble) explicit = b[4] >= 65 && b[4] <= 90 && b[5] >= 65 && b[5] <= 90;   // VR letters right after the first tag?

    // 2. data set, up to the pixel data
    while (pos + 8 <= L) {
      var el = readElement(explicit, little);
      if (!el) break;
      var key = WANT[el.tag];
      if (el.len === 0xffffffff) {
        if (key === "pixels") { out.encapsulated = true; break; }
        skipUndefined(explicit, little, 0);
        continue;
      }
      if (key === "pixels") { out.pixels = { offset: pos, len: Math.min(el.len, L - pos) }; break; }
      if (pos + el.len > L) break;
      if (key) out[key] = (US_TAGS[key] || el.vr === "US") && el.len >= 2 ? dv.getUint16(pos, little) : str(pos, el.len);
      pos += el.len;
    }

    var uncompressed = { "1.2.840.10008.1.2": 1, "1.2.840.10008.1.2.1": 1, "1.2.840.10008.1.2.2": 1 };
    if (out.encapsulated || !uncompressed[ts]) throw new Error("Compressed DICOM (transfer syntax " + ts + "). It is still sent to the server, but cannot be previewed here.");
    if (!out.pixels || !out.rows || !out.cols) throw new Error("No image data found in this DICOM file.");
    var spp = out.spp || 1, frames = parseInt(out.frames, 10) || 1;
    var kind = out.bits === 8 ? (out.signed ? "i1" : "u1") : out.bits === 32 ? (out.signed ? "i4" : "u4") : (out.signed ? "i2" : "u2");
    var bytes = kind === "u1" || kind === "i1" ? 1 : kind === "u4" || kind === "i4" ? 4 : 2;
    var count = Math.min(out.rows * out.cols * spp * frames, Math.floor(out.pixels.len / bytes));
    if (count < out.rows * out.cols * spp) throw new Error("Truncated DICOM pixel data.");
    frames = Math.floor(count / (out.rows * out.cols * spp));
    var data = typed(buf, out.pixels.offset, count, kind, little);
    function num(s) { var v = parseFloat(String(s == null ? "" : s).split("\\")[0]); return isFinite(v) ? v : null; }
    var slope = num(out.slope);
    return {
      w: out.cols, h: out.rows, d: spp === 3 ? 1 : frames, data: data, flipY: false, rgb: spp === 3,
      slope: slope || 1, inter: num(out.inter) || 0,
      wc: num(out.wc), ww: num(out.ww), invert: out.photo === "MONOCHROME1", modality: out.modality || "",
      info: out.cols + " × " + out.rows + (frames > 1 ? " × " + frames + " frames" : "") + (out.modality ? " · " + out.modality : "")
    };
  }

  /* ---------------- reading + rendering ---------------- */
  function ext(name) {
    var n = name.toLowerCase();
    if (/\.nii\.gz$/.test(n)) return "nii.gz";
    var m = /\.([a-z0-9]+)$/.exec(n);
    return m ? m[1] : "";
  }

  async function readVolume(file) {
    var buf = await file.arrayBuffer(), e = ext(file.name);
    if (isGzip(buf)) buf = await gunzip(buf);
    if (e === "npy") return parseNpy(buf);
    if (e === "nii" || e === "nii.gz" || e === "gz") return parseNifti(buf);
    if (e === "dcm" || e === "dicom" || e === "") return parseDicom(buf);
    // sniff
    var b = new Uint8Array(buf, 0, Math.min(buf.byteLength, 132));
    if (b[0] === 0x93) return parseNpy(buf);
    if (b.length === 132 && String.fromCharCode(b[128], b[129], b[130], b[131]) === "DICM") return parseDicom(buf);
    return parseNifti(buf);
  }

  // percentile window from a strided sample of the volume
  function autoWindow(vol, lo, hi) {
    var n = vol.w * vol.h * vol.d, step = Math.max(1, Math.floor(n / 200000)), s = [];
    for (var i = 0; i < n; i += step) { var v = vol.data[i] * vol.slope + vol.inter; if (isFinite(v)) s.push(v); }
    s.sort(function (a, b) { return a - b; });
    if (!s.length) return { lo: 0, hi: 1 };
    var a = s[Math.floor((lo || 0.01) * (s.length - 1))], b = s[Math.floor((hi || 0.995) * (s.length - 1))];
    if (b <= a) { a = s[0]; b = s[s.length - 1]; }
    if (b <= a) b = a + 1;
    return { lo: a, hi: b };
  }

  function renderSlice(vol, z, win, invert, canvas) {
    var w = vol.w, h = vol.h, ctx = canvas.getContext("2d");
    canvas.width = w; canvas.height = h;
    var img = ctx.createImageData(w, h), px = img.data, base = z * w * h, span = win.hi - win.lo || 1, x, y;
    if (vol.rgb) {
      for (var i = 0; i < w * h; i++) { px[4 * i] = vol.data[3 * i]; px[4 * i + 1] = vol.data[3 * i + 1]; px[4 * i + 2] = vol.data[3 * i + 2]; px[4 * i + 3] = 255; }
    } else {
      for (y = 0; y < h; y++) {
        var row = vol.flipY ? h - 1 - y : y;
        for (x = 0; x < w; x++) {
          var col = vol.flipX ? w - 1 - x : x;
          var v = (vol.data[base + row * w + col] * vol.slope + vol.inter - win.lo) / span;
          var g = v <= 0 ? 0 : v >= 1 ? 255 : Math.round(v * 255);
          if (invert) g = 255 - g;
          var o = 4 * (y * w + x);
          px[o] = px[o + 1] = px[o + 2] = g; px[o + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  root.VimedVolume = { readVolume: readVolume, renderSlice: renderSlice, autoWindow: autoWindow, ext: ext };
})(window);

// Direction A "EYE FAMILY": the shared drawing kit for the ghost setting sheets.
//  SH.blob   inflates any silhouette into a solid, cel-shaded volume (distance field -> height -> normals -> 4 flat
//            bands, ink hatching only in the core shadow, reflected rim light, a brush keyline thicker on the dark side).
//  EYE       the family eyeball (adapted from mockups/v1b/lit/eye.js) with one pupil shape and iris style per species.
//  SLIT      the family torn slit (adapted from mockups/v1b/lit/marker.js): black hole, eye, lid shadow, curled lips,
//            fibres; and the family "sewn shut" seam an exorcised ghost leaves behind.
//  TXT       clause layout for the paper panels (word boxes, phrase rectangles).
//  UI        comic words, plates, labels with a Chinese gloss.
window.SH = (() => {
  const { C } = L;
  const hexC = new Map();
  const rgb = h => { let v = hexC.get(h); if (!v) { v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); hexC.set(h, v); } return v; };
  const norm = v => { const m = Math.hypot(...v); return v.map(a => a / m); };
  const LIGHT = norm([-0.52, -0.66, 0.56]);
  const scaleOf = ctx => { const t = ctx.getTransform(); return Math.hypot(t.a, t.b); };
  const BIG = 1e10;

  // exact squared Euclidean distance transform, 1-D pass (Felzenszwalb & Huttenlocher)
  function dt1(f, n, d, v, z) {
    let k = 0; v[0] = 0; z[0] = -BIG; z[1] = BIG;
    for (let q = 1; q < n; q++) {
      let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
      k++; v[k] = q; z[k] = s; z[k + 1] = BIG;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
  }
  function edt(A, w, h) {
    const g = new Float64Array(w * h), m = Math.max(w, h), f = new Float64Array(m), d = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1);
    for (let i = 0; i < w * h; i++) g[i] = A[i] > 127 ? BIG : 0;
    for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = g[y * w + x]; dt1(f, h, d, v, z); for (let y = 0; y < h; y++) g[y * w + x] = d[y]; }
    for (let y = 0; y < h; y++) { const o = y * w; for (let x = 0; x < w; x++) f[x] = g[o + x]; dt1(f, w, d, v, z); for (let x = 0; x < w; x++) g[o + x] = d[x]; }
    const out = new Float32Array(w * h); for (let i = 0; i < w * h; i++) out[i] = Math.sqrt(g[i]); return out;
  }
  function blur1(src, w, h, r, horiz) {
    const out = new Float32Array(w * h), n = horiz ? w : h, step = horiz ? 1 : w, lines = horiz ? h : w;
    for (let l = 0; l < lines; l++) {
      const base = horiz ? l * w : l; let acc = 0, cnt = 0;
      for (let k = -r; k <= r; k++) if (k >= 0 && k < n) { acc += src[base + k * step]; cnt++; }
      for (let i = 0; i < n; i++) {
        out[base + i * step] = acc / cnt;
        const a = i - r, b = i + r + 1;
        if (a >= 0) { acc -= src[base + a * step]; cnt--; }
        if (b < n) { acc += src[base + b * step]; cnt++; }
      }
    }
    return out;
  }
  const blurField = (f, w, h, r, passes = 2) => { r = Math.max(1, Math.round(r)); for (let p = 0; p < passes; p++) f = blur1(blur1(f, w, h, r, true), w, h, r, false); return f; };

  function maskCanvas(W, H, d, x, y, draw, blurPx) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, -x * d, -y * d); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
    draw(g);
    if (!blurPx) return c;
    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const g2 = c2.getContext('2d');
    g2.filter = `blur(${blurPx}px)`; g2.drawImage(c, 0, 0); return c2;
  }
  const alphaOf = c => { const D = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, a = new Uint8Array(c.width * c.height); for (let i = 0; i < a.length; i++) a[i] = D[i * 4 + 3]; return a; };

  // Inflate a silhouette into a shaded solid.
  // o: x,y,w,h (local box), shape(c) fills the silhouette, R (puff radius), profile 'round'|'dome', soft (height blur),
  //    bump(c)+bumpAmt(+raise/-groove)+bumpBlur, paints:[{draw, pal}], pal {hi, base, shade, core, rim, line},
  //    bands [hi, base, shade] thresholds, spec (shininess; 0 = matte), hatch (spacing; 0 = none), line, lineMax,
  //    rim (width), alpha, fade(x,y)->0..1, relief (normal strength), light [x,y,z]
  function blob(ctx, o) {
    const sc = scaleOf(ctx), d = Math.min(5, Math.max(1, sc * (o.ss || 2))), dev = d / sc; // offscreen px per local unit / per device px
    const pad = 3, x = o.x - pad, y = o.y - pad, wl = o.w + pad * 2, hl = o.h + pad * 2, W = Math.ceil(wl * d), H = Math.ceil(hl * d);
    if (W < 2 || H < 2) return;
    const A = alphaOf(maskCanvas(W, H, d, x, y, o.shape)), dist = edt(A, W, H);
    const Rp = Math.max(1.5, (o.R || 16) * d), prof = o.profile || 'round';
    let hg = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) if (A[i] > 127) {
      const t = Math.min(dist[i] / Rp, 1);
      hg[i] = prof === 'dome' ? Rp * Math.sqrt(t) : prof === 'flat' ? Rp * t : Rp * Math.sqrt(1 - (1 - t) * (1 - t));
    }
    if (o.bump) {
      const B = alphaOf(maskCanvas(W, H, d, x, y, o.bump, (o.bumpBlur ?? 1.5) * d)), k = (o.bumpAmt ?? -4) * d / 255;
      for (let i = 0; i < W * H; i++) if (A[i] > 127) hg[i] += B[i] * k;
    }
    hg = blurField(hg, W, H, Math.max(1, (o.soft ?? 1) * d), 2);
    const paints = (o.paints || []).map(p => ({ A: alphaOf(maskCanvas(W, H, d, x, y, p.draw)), pal: p.pal }));
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const oc = out.getContext('2d'), img = oc.createImageData(W, H), D = img.data;
    const Lv = o.light ? norm(o.light) : LIGHT, Lxy = norm([Lv[0], Lv[1]]), Hv = norm([Lv[0], Lv[1], Lv[2] + 1]);
    const bands = o.bands || [0.86, 0.58, 0.28], rel = o.relief ?? 1;
    const linePx = Math.max((o.line ?? 2.2) * d, 1.15 * dev), lineX = (o.lineMax ?? 1.8) * d;
    const hatchSp = o.hatch ? Math.max(o.hatch * d, 3.4 * dev) : 0, rimPx = (o.rim ?? 3.2) * d;
    const P = o.pal, prep = p => ({ hi: rgb(p.hi), base: rgb(p.base), shade: rgb(p.shade), core: rgb(p.core), rim: rgb(p.rim || p.shade), line: rgb(p.line || C.ink) });
    const P0 = prep(P), PP = paints.map(p => prep(p.pal)), WH = [255, 255, 255], specCol = o.specCol ? rgb(o.specCol) : WH;
    const alpha = o.alpha ?? 1;
    for (let py = 1; py < H - 1; py++) for (let px = 1; px < W - 1; px++) {
      const i = py * W + px, a = A[i]; if (!a) continue;
      const gx = (hg[i + 1] - hg[i - 1]) * 0.5 * rel, gy = (hg[i + W] - hg[i - W]) * 0.5 * rel;
      const nm = Math.hypot(gx, gy, 1), nx = -gx / nm, ny = -gy / nm, nz = 1 / nm;
      const lam = nx * Lv[0] + ny * Lv[1] + nz * Lv[2], away = -(nx * Lxy[0] + ny * Lxy[1]) / Math.max(1e-6, Math.hypot(nx, ny));
      let pal = P0; for (let k = PP.length - 1; k >= 0; k--) if (paints[k].A[i] > 127) { pal = PP[k]; break; }
      let col = lam > bands[0] ? pal.hi : lam > bands[1] ? pal.base : lam > bands[2] ? pal.shade : pal.core;
      const dd = dist[i];
      if (rimPx && dd < rimPx && away > 0.35 && lam < bands[1] && Math.hypot(nx, ny) > 0.55) col = pal.rim;
      if (hatchSp && lam < bands[2] + 0.12) {
        const s = (((px + py) * 0.7071 / hatchSp) % 1 + 1) % 1, duty = Math.min(0.5, (bands[2] + 0.12 - lam) * 1.5);
        if (s < duty) col = pal.line;
      }
      if (o.spec) { const sp = Math.pow(Math.max(0, nx * Hv[0] + ny * Hv[1] + nz * Hv[2]), o.spec); if (sp > (o.specT ?? 0.55)) col = specCol; }
      if (dd < linePx + lineX * Math.max(0, away) * (lam < bands[1] ? 1 : 0.35)) col = pal.line;
      let al = a * alpha; if (o.fade) al *= Math.max(0, Math.min(1, o.fade(x + px / d, y + py / d)));
      D[i * 4] = col[0]; D[i * 4 + 1] = col[1]; D[i * 4 + 2] = col[2]; D[i * 4 + 3] = al;
    }
    oc.putImageData(img, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(out, x, y, wl, hl); ctx.restore();
  }

  // flat cast shadow / glow helpers (shape(c) only fills)
  function shadow(ctx, shape, dx, dy, col, blur = 0) {
    ctx.save(); ctx.translate(dx, dy); ctx.fillStyle = ctx.strokeStyle = col; if (blur) ctx.filter = `blur(${blur}px)`; shape(ctx); ctx.restore();
  }
  function glow(ctx, shape, col, blur) {
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur * scaleOf(ctx); ctx.fillStyle = ctx.strokeStyle = col; shape(ctx); ctx.restore();
  }
  // a tapered tube along a polyline: returns a closed Path2D (w0 -> w1 half widths, optional width function)
  function tube(pts, wf) {
    const L2 = [], R2 = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
      const w = wf(i / (n - 1)); L2.push([pts[i][0] - dy / m * w, pts[i][1] + dx / m * w]); R2.push([pts[i][0] + dy / m * w, pts[i][1] - dx / m * w]);
    }
    const p = new Path2D(); L2.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y));
    // round end caps
    const e = pts[n - 1], we = wf(1), a1 = Math.atan2(R2[n - 1][1] - e[1], R2[n - 1][0] - e[0]);
    p.arc(e[0], e[1], we, a1 + Math.PI, a1, true);
    for (let i = n - 1; i >= 0; i--) p.lineTo(R2[i][0], R2[i][1]);
    const s = pts[0], ws = wf(0), a0 = Math.atan2(L2[0][1] - s[1], L2[0][0] - s[0]);
    p.arc(s[0], s[1], ws, a0 + Math.PI, a0, true);
    p.closePath(); return { path: p, left: L2, right: R2 };
  }
  // sample a cubic bezier
  const bez = (p0, p1, p2, p3, n) => [...Array(n + 1)].map((_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); });
  // walk a polyline and return points every `step` along it with tangent angle
  function along(pts, step, offset = 0) {
    const out = []; let next = offset, done = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], seg = Math.hypot(x1 - x0, y1 - y0); if (!seg) continue;
      while (next <= done + seg) { const t = (next - done) / seg; out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.atan2(y1 - y0, x1 - x0)]); next += step; }
      done += seg;
    }
    return out;
  }
  return { blob, shadow, glow, tube, bez, along, rgb, scaleOf, LIGHT, norm };
})();

// ------------------------------------------------------------------------------------------------ the family eye
window.EYE = (() => {
  const { C, rng } = L, { rgb, norm, scaleOf } = SH;
  const Lv = norm([-0.4, -0.6, 0.7]);
  const pack = c => (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0;
  const mix = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
  // pupil shapes in iris coordinates (iris radius 1; v points down)
  const PUP = {
    round: (u, v) => u * u + v * v < 0.19,
    keyhole: (u, v) => u * u + (v + 0.2) * (v + 0.2) < 0.085 || (v > -0.14 && v < 0.6 && Math.abs(u) < 0.09 + (v + 0.14) * 0.25),
    slot: (u, v) => { const ax = Math.max(0, Math.abs(u) - 0.44); return ax * ax + v * v < 0.013; },
    double: (u, v) => (u + 0.36) ** 2 + v * v < 0.05 || (u - 0.36) ** 2 + v * v < 0.05,
    weight: (u, v) => (v > -0.2 && v < 0.42 && Math.abs(u) < 0.16 + (v + 0.2) * 0.44) || Math.abs(Math.hypot(u, v + 0.33) - 0.12) < 0.055,
    aperture: (u, v) => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.26; if (u * Math.cos(a) + v * Math.sin(a) > 0.33) return false; } return true; },
    vslit: (u, v) => u * u / 0.021 + v * v / 0.7 < 1,
    hourglass: (u, v) => (Math.abs(v) < 0.5 && Math.abs(u) < 0.045 + Math.abs(v) * 0.62) || (Math.abs(v) >= 0.47 && Math.abs(v) < 0.62 && Math.abs(u) < 0.42),
    none: () => false
  };
  const cache = new Map();
  function ball(R, look, sp, d) {
    const key = [R, look[0].toFixed(3), look[1].toFixed(3), sp.pupil, sp.style, sp.iris, d.toFixed(2)].join('|');
    if (cache.has(key)) return cache.get(key);
    const S = Math.max(4, Math.ceil(R * 2 * d)), buf = document.createElement('canvas'); buf.width = buf.height = S;
    const bx = buf.getContext('2d'), img = bx.createImageData(S, S), D32 = new Uint32Array(img.data.buffer);
    const INK = rgb(C.ink), SCL = rgb(sp.sclera || C.sclera), PNK = rgb(C.pink), I1 = rgb(sp.iris[0]), I2 = rgb(sp.iris[1]);
    const I3 = sp.iris[2] ? rgb(sp.iris[2]) : I1, I4 = sp.iris[3] ? rgb(sp.iris[3]) : I2, MILK = rgb('#f4eefb');
    const g = norm([look[0], look[1], 1]), t1 = norm([g[2], 0, -g[0]]);
    const t2 = [g[1] * t1[2] - g[2] * t1[1], g[2] * t1[0] - g[0] * t1[2], g[0] * t1[1] - g[1] * t1[0]];
    const ia = sp.irisAng || 0.52, cI = Math.cos(ia), sI = Math.sin(ia), small = R < 34;
    const hatch = Math.max(2.3, R * 0.05) * d, cell = Math.max(2.8, R * 0.064) * d, pf = PUP[sp.pupil || 'round'];
    const NS = (small ? 15 : 32) / (Math.PI * 2), style = sp.style || 'stripes';
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      const x = (px / d - R) / R, y = (py / d - R) / R, rr = x * x + y * y; if (rr > 1) continue;
      const z = Math.sqrt(1 - rr), lam = Math.max(0, x * Lv[0] + y * Lv[1] + z * Lv[2]);
      const s = (((px + py) * 0.7071 / hatch) % 1 + 1) % 1, s2 = (((px - py) * 0.7071 / hatch) % 1 + 1) % 1;
      const ink = s < 0.5 - lam * 0.95 || (lam < 0.22 && s2 < 0.4 - lam * 1.3);
      const idx = py * S + px; if (ink) { D32[idx] = pack(INK); continue; }
      const ca = x * g[0] + y * g[1] + z * g[2]; let col;
      if (ca > cI) {
        const u = (x * t1[0] + y * t1[1] + z * t1[2]) / sI, v = (x * t2[0] + y * t2[1] + z * t2[2]) / sI, r = Math.hypot(u, v), th = Math.atan2(v, u);
        if (r > 0.9) { D32[idx] = pack(INK); continue; }
        if (pf(u, v)) { D32[idx] = pack(style === 'milky' ? mix(INK, MILK, 0.55) : INK); continue; }
        const st = ((th * NS) % 1 + 1) % 1 < 0.38;
        if (style === 'coin') col = r > 0.74 ? ((((th * 60 / (Math.PI * 2)) % 1 + 1) % 1 < 0.45) ? I2 : I1) : r > 0.68 ? I2 : (r < 0.5 ? I3 : I1);
        else if (style === 'split') col = u < 0 ? (st ? I2 : I1) : (st ? I4 : I3);
        else if (style === 'blades') { const b = ((th + r * 2.4) * 6 / (Math.PI * 2)), fr = ((b % 1) + 1) % 1; col = fr < 0.07 ? INK : (Math.floor(b) & 1 ? I2 : I1); }
        else if (style === 'milky') col = mix(st ? I2 : I1, MILK, 0.62);
        else if (style === 'ring') col = r < 0.62 ? (st ? I4 : I3) : (st ? I2 : I1);
        else col = st ? I2 : I1;
      } else {
        const qx = px % cell - cell / 2, qy = py % cell - cell / 2, cov = Math.max(0, (1 - z) - 0.35) * 1.6, rc = Math.sqrt(Math.min(1, cov)) * cell * 0.62;
        col = cov > 0 && qx * qx + qy * qy < rc * rc ? PNK : SCL;
      }
      D32[idx] = pack(col);
    }
    bx.putImageData(img, 0, 0); cache.set(key, buf); return buf;
  }
  // full eye: ball + veins + comic highlight + keyline. sp: {pupil, style, iris:[...], sclera, veins}
  function draw(ctx, cx, cy, R, sp, look = [0, 0], seed = 4) {
    const d = Math.max(1.5, scaleOf(ctx) * 2), buf = ball(R, look, sp, d), k = R / 112, r = rng(seed);
    ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(buf, cx - R, cy - R, R * 2, R * 2);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const nv = sp.veins ?? (R < 34 ? 7 : 15);
    for (let v = 0; v < nv; v++) {
      let a = r() * Math.PI * 2, rad = 0.97; const pts = [[Math.cos(a) * rad, Math.sin(a) * rad]];
      while (rad > 0.55) { rad -= 0.06 + r() * 0.07; a += (r() - 0.5) * 0.34; pts.push([Math.cos(a) * rad, Math.sin(a) * rad]); }
      for (const [w, c] of [[Math.max(1.2, 3.6 * k), C.ink], [Math.max(0.7, 2 * k), sp.veinCol || C.red]]) {
        ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * R, cy + y * R) : ctx.moveTo(cx + x * R, cy + y * R)); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke();
      }
    }
    const h = norm([Lv[0], Lv[1], Lv[2] + 1]), hx = cx + h[0] * R * 0.92, hy = cy + h[1] * R * 0.92;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1, 2.5 * k);
    ctx.beginPath(); ctx.ellipse(hx, hy, R * 0.17, R * 0.11, -0.6, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(hx + R * 0.22, hy + R * 0.13, R * 0.045, 0, 7); ctx.fill(); ctx.stroke();
    ctx.lineWidth = Math.max(1.4, 4.5 * k); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    ctx.restore();
  }
  return { draw, ball, PUP };
})();

// ------------------------------------------------------------------------------------------------ the family slit
window.SLIT = (() => {
  const { C, rng } = L;
  // o: hw, th, bh (half width, top / bottom opening), open 0..1, rot, seed, lip [light, shade], eye {R, ox, oy, look, ...sp},
  //    sewn (closed seam with stitches), lw (keyline), glow (colour of a faint ectoplasm glow around the hole)
  function edges(o) {
    const r = rng(o.seed || 7), N = 30, k = o.hw / 41, top = [], bot = [], lt = [], lb = [];
    const op = o.sewn ? 0.16 : (o.open ?? 1);
    for (let i = 0; i <= N; i++) {
      const u = i / N, x = -o.hw + u * 2 * o.hw, s = Math.pow(Math.sin(Math.PI * u), 0.75);
      top.push([x, s * op * (-o.th + (r() - 0.5) * 3.4 * k)]); bot.push([x, s * op * (o.bh + (r() - 0.5) * 3.4 * k)]);
      lt.push(r()); lb.push(r());
    }
    return { top, bot, lt, lb, N, k, op };
  }
  function draw(ctx, cx, cy, o) {
    const { top, bot, lt, lb, N, k, op } = edges(o), lw = o.lw ?? Math.max(1.3, 1.7 * k);
    ctx.save(); ctx.translate(cx, cy); if (o.rot) ctx.rotate(o.rot);
    const tear = new Path2D(); top.forEach(([x, y], i) => i ? tear.lineTo(x, y) : tear.moveTo(x, y));
    for (let i = N; i >= 0; i--) tear.lineTo(bot[i][0], bot[i][1]); tear.closePath();
    ctx.save(); if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 10 * k * SH.scaleOf(ctx); }
    ctx.fillStyle = C.ink; ctx.fill(tear); ctx.restore();
    if (!o.sewn && op > 0.05 && o.eye) {
      const e = o.eye; ctx.save(); ctx.clip(tear);
      EYE.draw(ctx, e.ox || 0, e.oy ?? o.hw * 0.04, e.R, e, e.look || [0, 0], e.seed || 5);
      ctx.fillStyle = C.ink; ctx.beginPath();
      top.forEach(([x, y], i) => i ? ctx.lineTo(x, y + (3.2 + lt[i] * 2.6) * k * Math.min(1, op)) : ctx.moveTo(x, y)); ctx.lineTo(o.hw, -o.th * 3); ctx.lineTo(-o.hw, -o.th * 3); ctx.fill();
      ctx.restore();
    }
    // curled lips along both edges
    const lip = o.lip || [C.lip, '#b39a68'], lipK = (o.lipK ?? 1) * Math.min(1.15, 0.4 + op * 0.75) * k;
    for (const [edge, dir, lr] of [[top, -1, lt], [bot, 1, lb]]) {
      const p = new Path2D(), inner = new Path2D();
      edge.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y));
      for (let i = N; i >= 0; i--) { const [x, y] = edge[i], s = Math.sin(Math.PI * i / N); p.lineTo(x, y + dir * (1.1 * k + s * (3.8 + lr[i] * 1.7) * lipK)); }
      p.closePath();
      edge.forEach(([x, y], i) => i ? inner.lineTo(x, y) : inner.moveTo(x, y));
      for (let i = N; i >= 0; i--) { const [x, y] = edge[i], s = Math.sin(Math.PI * i / N); inner.lineTo(x, y + dir * (0.5 * k + s * (1.5 + lr[i] * 0.7) * lipK)); }
      inner.closePath();
      ctx.fillStyle = lip[0]; ctx.fill(p); ctx.fillStyle = lip[1]; ctx.fill(inner);
      ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(0.6, 0.8 * k);
      edge.forEach(([x, y], i) => { if (i % 3 || !i || i === N) return; const s = Math.sin(Math.PI * i / N); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.8 * k, y + dir * (1.4 + s * 3.2) * lipK); ctx.stroke(); });
      ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(p);
    }
    if (o.sewn) { // the family mark of an exorcised ghost: sewn shut with red-thread cross stitches
      const n = Math.max(4, Math.round(o.hw / 7)), span = o.hw * 1.5;
      ctx.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const x = -span / 2 + span * i / (n - 1), hh = (6.5 - Math.abs(i - (n - 1) / 2) * (2.6 / n) * 2) * k;
        ctx.lineWidth = Math.max(1.4, 2.6 * k); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(x - 3.6 * k, -hh); ctx.lineTo(x + 3.6 * k, hh); ctx.moveTo(x + 3.6 * k, -hh); ctx.lineTo(x - 3.6 * k, hh); ctx.stroke();
        ctx.lineWidth = Math.max(0.8, 1.2 * k); ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(x - 3.1 * k, -hh + 0.6 * k); ctx.lineTo(x + 3.1 * k, hh - 0.6 * k); ctx.stroke();
      }
    }
    ctx.restore();
    return tear;
  }
  return { draw };
})();

// ------------------------------------------------------------------------------------------------ clause text
window.TXT = (() => {
  // lay out a clause: head (bold) + body text, wrapped to width; returns words with char ranges and a phrase finder
  function layout(ctx, o) {
    const fam = o.family || "'Libre Caslon Text'", size = o.size || 17, lh = o.lh || 27, W = o.width;
    const words = [], lines = []; let x = 0, line = 0;
    const toks = [];
    if (o.head) o.head.split(' ').forEach(w => toks.push({ s: w, b: true, i0: -1 }));
    let pos = 0; for (const w of o.text.split(' ')) { toks.push({ s: w, b: false, i0: pos }); pos += w.length + 1; }
    for (const t of toks) {
      ctx.font = `${t.b ? 'bold ' : ''}${size}px ${fam}`;
      const w = ctx.measureText(t.s).width, sp = ctx.measureText(' ').width;
      if (x > 0 && x + w > W) { x = 0; line++; }
      words.push({ ...t, x: o.x + x, y: o.y + line * lh, w, line }); x += w + sp;
    }
    for (let l = 0; l <= line; l++) lines.push(o.y + l * lh);
    const find = phrase => {
      const a = o.text.indexOf(phrase); if (a < 0) return [];
      const b = a + phrase.length, rects = [];
      for (const w of words) {
        if (w.i0 < 0) continue; const w1 = w.i0 + w.s.length; if (w1 <= a || w.i0 >= b) continue;
        ctx.font = `${size}px ${fam}`;
        const x0 = w.x + (a > w.i0 ? ctx.measureText(w.s.slice(0, a - w.i0)).width : 0);
        const x1 = w.x + (b < w1 ? ctx.measureText(w.s.slice(0, b - w.i0)).width : w.w);
        const last = rects[rects.length - 1];
        if (last && last.line === w.line) last.x1 = x1; else rects.push({ line: w.line, x0, x1, y: w.y });
      }
      return rects;
    };
    return { words, lines, size, lh, fam, find, height: (line + 1) * lh, x: o.x, y: o.y, width: W };
  }
  function draw(ctx, T, col) {
    ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col;
    for (const w of T.words) { ctx.font = `${w.b ? 'bold ' : ''}${T.size}px ${T.fam}`; ctx.fillText(w.s, w.x, w.y); }
    ctx.restore();
  }
  function underline(ctx, T, phrase, col, lw = 1.6) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    for (const r of T.find(phrase)) { ctx.beginPath(); ctx.moveTo(r.x0, r.y + 4); ctx.lineTo(r.x1, r.y + 4); ctx.stroke(); }
    ctx.restore();
  }
  return { layout, draw, underline };
})();

// ------------------------------------------------------------------------------------------------ comic UI bits
window.UI = (() => {
  const { C, F, rect, plate } = L;
  function word(ctx, text, x, y, size, rot, fill, drop, depth = 5, align = 'left') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${F.display}`; ctx.lineJoin = 'round'; ctx.textAlign = align;
    for (let k = depth; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k * size / 70, k * size / 70); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill; ctx.fillText(text, size / 40, -size / 70); ctx.restore();
  }
  function tag(ctx, text, x, y, size, fill, ink, rot = 0, padX = 12) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${F.display}`;
    const w = ctx.measureText(text).width + padX * 2, h = size * 1.32;
    plate(ctx, rect(0, 0, w, h, 2.2, (text.length * 7) | 0), fill, 3, [2, 2]);
    ctx.fillStyle = ink; ctx.textBaseline = 'middle'; ctx.fillText(text, padX, h / 2 + size * 0.05); ctx.restore(); return w;
  }
  function zh(ctx, text, x, y, size, col, align = 'left', weight = 400) {
    ctx.save(); ctx.font = `${weight} ${size}px 'Microsoft YaHei', 'PingFang SC', sans-serif`; ctx.fillStyle = col; ctx.textAlign = align; ctx.fillText(text, x, y); ctx.restore();
  }
  function letter(ctx, text, x, y, size, col, align = 'left', weight = 700) {
    ctx.save(); ctx.font = `${weight} ${size}px ${F.letter}`; ctx.fillStyle = col; ctx.textAlign = align; ctx.fillText(text, x, y); ctx.restore();
  }
  // a setting-sheet callout: a dot on the art, a leader line, an English label with its Chinese gloss under it
  function callout(ctx, ax, ay, lx, ly, en, cn, o = {}) {
    const col = o.col || C.cream, align = o.align || (lx < ax ? 'right' : 'left'), size = o.size || 15;
    ctx.save(); ctx.font = `700 ${size}px ${F.letter}`; const w = ctx.measureText(en).width; ctx.restore();
    const l0 = align === 'right' ? lx - w : lx, l1 = l0 + w, ex = ax < l0 ? l0 - 6 : ax > l1 ? l1 + 6 : Math.max(l0, Math.min(l1, ax)), ey = ax >= l0 && ax <= l1 ? (ay < ly ? ly - size - 2 : ly + 24) : ly - 5;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.beginPath(); ctx.arc(ax, ay, 3.4, 0, 7); ctx.fill();
    ctx.restore();
    if (o.pill !== false) { // a dark tag behind the label so it stays legible where it meets the art
      ctx.save(); ctx.font = `400 13px 'Microsoft YaHei', sans-serif`; const zw = cn ? ctx.measureText(cn).width : 0; ctx.restore();
      const pw = Math.max(w, zw) + 14, px = align === 'right' ? lx - pw + 7 : lx - 7;
      ctx.save(); ctx.fillStyle = 'rgba(24,10,48,.8)'; ctx.beginPath(); ctx.roundRect(px, ly - size - 3, pw, cn ? 44 : 24, 6); ctx.fill(); ctx.restore();
    }
    letter(ctx, en, lx, ly, size, col, align);
    if (cn) zh(ctx, cn, lx, ly + 18, 13, o.zhCol || '#d9c7f2', align);
  }
  return { word, tag, zh, letter, callout };
})();

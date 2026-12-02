// Direction B drawing toolkit: smooth paths, tubes, cel-shaded solids with ink keylines, comic text.
// Builds on mockups/comic/lib.js (palette C, seeded rng). Light comes from the upper left everywhere.
window.K = (() => {
  const { C, rng } = L;
  const DPR = () => window.devicePixelRatio || 1;
  const lerp = (a, b, t) => a + (b - a) * t;
  const LIGHT = [-0.6, -0.8];
  // css-px size of one local unit under the current transform
  const pxs = ctx => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) / DPR(); };
  // a line width in local units that never gets thinner than `min` css px
  const lw = (ctx, w, min = 0.9) => Math.max(w, min / pxs(ctx));

  // Catmull-Rom spline through pts, sampled `per` points per segment
  function spline(pts, per = 10, closed = false) {
    const n = pts.length, out = [];
    if (n < 2) return pts.map(p => p.slice());
    const P = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
    const segs = closed ? n : n - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      for (let k = 0; k < per; k++) {
        const t = k / per, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    if (!closed) out.push(pts[n - 1].slice());
    return out;
  }
  function poly(pts, closed = true) { const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); if (closed) p.closePath(); return p; }
  const smooth = (pts, closed = true, per = 10) => poly(spline(pts, per, closed), closed);
  const ell = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, Math.PI * 2); return p; };
  const circ = (cx, cy, r) => ell(cx, cy, r, r);
  // wobbly ellipse (hand-inked blob)
  function blobPts(cx, cy, rx, ry, seed = 1, amp = 0.06, n = 14, rot = 0) {
    const r = rng(seed), pts = [], c = Math.cos(rot), s = Math.sin(rot);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * amp, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; pts.push([cx + x * c - y * s, cy + x * s + y * c]); }
    return pts;
  }
  const blob = (...a) => smooth(blobPts(...a), true, 6);
  // rounded rectangle with a slight hand wobble
  function rrect(x, y, w, h, r, seed = 3, amp = 0.8) {
    const q = rng(seed), pts = [], cs = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
    for (const [cx, cy, a0] of cs) for (let k = 0; k <= 4; k++) { const a = a0 + k / 4 * Math.PI / 2; pts.push([cx + Math.cos(a) * r + (q() - 0.5) * amp, cy + Math.sin(a) * r + (q() - 0.5) * amp]); }
    return poly(pts);
  }
  // points every `step` along a polyline, with the tangent angle
  function resample(pts, step) {
    const out = []; let acc = 0, need = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0); if (!d) continue;
      while (need <= acc + d) { const t = (need - acc) / d; out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.atan2(y1 - y0, x1 - x0)]); need += step; }
      acc += d;
    }
    return out;
  }
  const length = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);

  // Outline of a tube around a spine; w(t) = full width at t in 0..1 (or a number). Round caps.
  function tubeFrame(spine, w, per = 8) {
    const S = spine.length > 2 ? spline(spine, per) : spine.map(p => p.slice()), n = S.length, len = [0];
    for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    const T = len[n - 1] || 1, W = t => (typeof w === 'function' ? w(t) : w) / 2, F = [];
    for (let i = 0; i < n; i++) {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
      F.push({ p: S[i], t: len[i] / T, d: [dx, dy], n: [-dy, dx], r: W(len[i] / T) });
    }
    return F;
  }
  function tubePts(spine, w, per = 8) {
    const F = tubeFrame(spine, w, per), n = F.length, Lf = [], Rt = [];
    for (const f of F) { Lf.push([f.p[0] + f.n[0] * f.r, f.p[1] + f.n[1] * f.r]); Rt.push([f.p[0] - f.n[0] * f.r, f.p[1] - f.n[1] * f.r]); }
    const cap = (f, back) => { const out = []; for (let k = 1; k < 8; k++) { const th = Math.PI * k / 8, c = Math.cos(th), s = Math.sin(th), sg = back ? -1 : 1; out.push([f.p[0] + sg * (f.n[0] * f.r * c + f.d[0] * f.r * s), f.p[1] + sg * (f.n[1] * f.r * c + f.d[1] * f.r * s)]); } return out; };
    return [...Lf, ...cap(F[n - 1], false), ...Rt.reverse(), ...cap(F[0], true)];
  }
  const tube = (spine, w, per) => poly(tubePts(spine, w, per));

  const shifted = (path, dx, dy) => { const p = new Path2D(); p.addPath(path, new DOMMatrix([1, 0, 0, 1, dx, dy])); return p; };
  const outside = (path, dx, dy) => { const p = new Path2D(); p.rect(-6000, -6000, 12000, 12000); p.addPath(path, new DOMMatrix([1, 0, 0, 1, dx, dy])); return p; };
  const union = (...ps) => { const p = new Path2D(); ps.forEach(q => p.addPath(q)); return p; };

  function hatchBox(ctx, box, sp, w, ang = 0.75, col = C.ink) {
    const [x, y, W, H] = box, cx = x + W / 2, cy = y + H / 2, R = Math.hypot(W, H) / 2, ca = Math.cos(ang), sa = Math.sin(ang);
    ctx.beginPath();
    for (let v = -R; v <= R; v += sp) { ctx.moveTo(cx - R * ca - v * sa, cy - R * sa + v * ca); ctx.lineTo(cx + R * ca - v * sa, cy + R * sa + v * ca); }
    ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'butt'; ctx.stroke();
  }
  // halftone dots inside the current clip; f(x,y) in 0..1 gives coverage
  function dots(ctx, box, sp, f, col) {
    const [x0, y0, W, H] = box; ctx.fillStyle = col; ctx.beginPath();
    for (let y = y0; y < y0 + H; y += sp) for (let x = x0 + ((Math.round((y - y0) / sp) % 2) * sp / 2); x < x0 + W; x += sp) {
      const c = f(x, y); if (c <= 0.03) continue; const r = Math.sqrt(Math.min(1, c)) * sp * 0.5; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  // Solid comic body. o: fill, shade, deep, hl, d (shadow width), h (rim width), hatch, lw, glow, inner(ctx), after(ctx), dash, L
  function cel(ctx, path, o) {
    const s = pxs(ctx), d = o.d ?? 10, L0 = o.L || LIGHT, small = s < (o.lod ?? 0.55);
    const m = s >= 1 ? 1 / s : 1, mr = o.mr === false ? [0, 0] : [1.7 * m, -1.1 * m];
    ctx.save();
    if (o.glow) { ctx.save(); ctx.shadowColor = o.glow; ctx.shadowBlur = (o.glowR || 16) * Math.min(1.4, s) * DPR(); ctx.fillStyle = o.fill; ctx.fill(path); ctx.restore(); }
    ctx.save(); ctx.translate(mr[0], mr[1]); ctx.clip(path);
    ctx.fillStyle = o.fill; ctx.fill(path);
    if (o.inner) o.inner(ctx);
    if (o.hl) { const h = o.h ?? d * 0.4; ctx.fillStyle = o.hl; ctx.fill(outside(path, -L0[0] * h, -L0[1] * h), 'evenodd'); }
    if (o.shade) { ctx.fillStyle = o.shade; ctx.fill(outside(path, L0[0] * d, L0[1] * d), 'evenodd'); }
    if (o.deep || o.hatch) {
      const d2 = o.d2 ?? d * 0.42;
      ctx.save(); ctx.clip(outside(path, L0[0] * d2, L0[1] * d2), 'evenodd');
      if (o.deep && (small || !o.hatch)) { ctx.fillStyle = o.deep; ctx.fillRect(-6000, -6000, 12000, 12000); }
      else if (o.hatch) hatchBox(ctx, o.box || [-300, -300, 600, 600], o.hatchSp || 4.2, lw(ctx, o.hatchW || 1.1, 0.5), o.hatchAng ?? 0.75, o.hatchCol || C.ink);
      ctx.restore();
    }
    if (o.after) o.after(ctx);
    ctx.restore();
    if (o.lw !== 0) {
      ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = lw(ctx, o.lw ?? 3, o.lwMin ?? 1.1); ctx.strokeStyle = o.ink || C.ink;
      if (o.dash) ctx.setLineDash(o.dash.map(v => v)); ctx.stroke(path); ctx.setLineDash([]);
    }
    ctx.restore();
  }
  // a flat fill with keyline (no shading)
  function flat(ctx, path, fill, w = 2, ink = C.ink, min = 0.8) {
    if (fill) { ctx.fillStyle = fill; ctx.fill(path); }
    if (w) { ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = lw(ctx, w, min); ctx.strokeStyle = ink; ctx.stroke(path); }
  }
  // tapered brush stroke along pts: width w0 at start to w1 at end
  function brush(ctx, pts, w0, w1, col = C.ink, min = 0.6) {
    const k = lw(ctx, 1, min) > 1 ? lw(ctx, 1, min) : 1;
    ctx.fillStyle = col; ctx.fill(tube(pts, t => Math.max(lerp(w0, w1, t), 0.0001) * (w0 > 0.01 && w1 > 0.01 ? k : 1)));
  }
  function line(ctx, pts, w, col = C.ink, min = 0.8, smoothIt = true) {
    const p = smoothIt && pts.length > 2 ? poly(spline(pts, 8), false) : poly(pts, false);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = lw(ctx, w, min); ctx.strokeStyle = col; ctx.stroke(p);
  }
  // white comic highlight with a thin keyline
  function spec(ctx, x, y, rx, ry, rot = -0.6, w = 1.2) { const p = ell(x, y, rx, ry, rot); ctx.fillStyle = '#fff'; ctx.fill(p); ctx.lineWidth = lw(ctx, w, 0.5); ctx.strokeStyle = C.ink; ctx.stroke(p); }
  // flat cel glow: two hard-edged translucent bands behind a ghost (darkness is drawn as flat bands too)
  function aura(ctx, cx, cy, rx, ry, col, seed = 5, a = [0.16, 0.28]) {
    ctx.save(); ctx.globalAlpha = a[0]; ctx.fillStyle = col; ctx.fill(blob(cx, cy, rx * 1.25, ry * 1.25, seed, 0.05, 16));
    ctx.globalAlpha = a[1]; ctx.fill(blob(cx, cy, rx, ry, seed + 1, 0.05, 16)); ctx.restore();
  }
  // soft cast shadow on the paper
  function cast(ctx, path, dx, dy, a = 0.32, blur = 6) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.filter = `blur(${blur * pxs(ctx)}px)`; ctx.fillStyle = `rgba(59,29,99,${a})`; ctx.fill(shifted(path, dx, dy)); ctx.restore();
  }

  // ---- comic lettering ----
  function bang(ctx, text, x, y, size, fill = C.yellow, drop = C.red, depth = 5, rot = 0, align = 'left', ink = C.ink) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Bangers`; ctx.textAlign = align; ctx.lineJoin = 'round';
    for (let k = depth; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k, k); }
    ctx.lineWidth = Math.max(2, size * 0.09); ctx.strokeStyle = ink; ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill; ctx.fillText(text, 1.2, -0.8); ctx.restore();
  }
  function txt(ctx, text, x, y, font, col = C.ink, align = 'left') { ctx.font = font; ctx.fillStyle = col; ctx.textAlign = align; ctx.fillText(text, x, y); ctx.textAlign = 'left'; }
  // yellow caption box with Bangers text
  function tag(ctx, text, x, y, size = 20, fill = C.yellow, ink = C.ink, rot = -0.015, padX = 10) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Bangers`;
    const w = ctx.measureText(text).width + padX * 2, h = size * 1.32;
    ctx.fillStyle = ink; ctx.fillRect(3, 3, w, h); L.plate(ctx, L.rect(0, 0, w, h, 1.5, x + y), fill, 2.5);
    ctx.fillStyle = ink; ctx.fillText(text, padX, h * 0.78); ctx.restore(); return w;
  }

  return { C, rng, lerp, LIGHT, pxs, lw, spline, poly, smooth, ell, circ, blobPts, blob, rrect, resample, length, tubeFrame, tubePts, tube,
    shifted, outside, union, hatchBox, dots, cel, flat, brush, line, spec, aura, cast, bang, txt, tag };
})();

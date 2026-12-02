// Direction C ("green-eye family") ghost sheets: shared drawing helpers.
// Comic inking in code: off-register colour plates, cel shading in flat bands (no gradients on the bodies),
// a black keyline that is heavier on the side away from the light, light halftone only inside ghost shadows.
// The one family trait, eyes(), is the acid-green eye pair from the lights-off margin hint (v1b dark/ui.js hintEyes).
window.INK = (() => {
  const { C, F, rng, clamp } = L;
  const MIS = [2.2, -1.4]; // colour plate printed slightly off-register (screen px)
  const nrm = (x, y) => { const m = Math.hypot(x, y) || 1; return [x / m, y / m]; };
  const LIGHT = nrm(-0.62, -0.78); // light from the upper left
  const P = d => new Path2D(d);
  const xf = (p, m) => { const q = new Path2D(); q.addPath(p, m); return q; };
  const shift = (p, dx, dy) => xf(p, new DOMMatrix([1, 0, 0, 1, dx, dy]));
  const tf = (p, x, y, s = 1, r = 0) => xf(p, new DOMMatrix().translate(x, y).rotate(r * 180 / Math.PI).scale(s));
  const outside = p => { const q = new Path2D(); q.rect(-1e5, -1e5, 2e5, 2e5); q.addPath(p); return q; }; // clip(q, 'evenodd')
  const union = (...ps) => { const q = new Path2D(); ps.forEach(p => q.addPath(p)); return q; };
  const ell = (x, y, rx, ry, r = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, r, 0, Math.PI * 2); return p; };
  const circ = (x, y, r) => ell(x, y, r, r);
  // screen px per local unit for the current transform (for shadowBlur and hairlines)
  const unit = ctx => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) / (window.devicePixelRatio || 1); };

  // ---- cel shading: deep rim, shade band, base, light-side highlight crescent; optional halftone in the shade
  // pal: { base, shade, deep, hi }   o: { d1, d2, h (local units), dots: [spacing, radius], mis, light }
  function cel(ctx, p, pal, o = {}) {
    const [lx, ly] = o.light || LIGHT, d1 = o.d1 ?? 4, d2 = o.d2 ?? 11, h = o.h ?? 3.5, u = 1 / unit(ctx);
    ctx.save();
    if (o.mis !== false) ctx.translate(MIS[0] * u, MIS[1] * u);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ctx.clip(p);
    ctx.fillStyle = pal.deep || pal.shade; ctx.fill(p);
    ctx.fillStyle = pal.shade; ctx.fill(shift(p, lx * d1, ly * d1));
    if (o.dots) { // a few Ben-Day dots fading out of the deep rim into the shade band
      const [sp, rr] = o.dots, b = o.box || [-300, -300, 300, 300];
      ctx.save(); ctx.clip(outside(shift(p, lx * (d1 + d2) * 0.5, ly * (d1 + d2) * 0.5)), 'evenodd');
      ctx.fillStyle = pal.deep || pal.shade; ctx.beginPath();
      for (let y = b[1], j = 0; y < b[3]; y += sp * 0.866, j++) for (let x = b[0] + (j % 2) * sp / 2; x < b[2]; x += sp) { ctx.moveTo(x + rr, y); ctx.arc(x, y, rr, 0, 7); }
      ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = pal.base; ctx.fill(shift(p, lx * d2, ly * d2));
    if (o.hatch) { // a few ink feathering strokes across the shade band, reaching a little into the light
      const [sp, hw] = o.hatch, b = o.box || [-300, -300, 300, 300], hgt = b[3] - b[1];
      ctx.save(); ctx.clip(outside(shift(p, lx * d2 * 1.18, ly * d2 * 1.18)), 'evenodd');
      ctx.strokeStyle = pal.deep || pal.shade; ctx.lineWidth = hw * u; ctx.lineCap = 'round'; ctx.beginPath();
      for (let k = b[0] - hgt; k < b[2]; k += sp) { ctx.moveTo(k, b[3]); ctx.lineTo(k + hgt, b[1]); }
      ctx.stroke(); ctx.restore();
    }
    if (pal.hi && h > 0) { ctx.save(); ctx.clip(outside(shift(p, -lx * h, -ly * h)), 'evenodd'); ctx.fillStyle = pal.hi; ctx.fill(p); ctx.restore(); }
    ctx.restore();
  }
  // flat plate (no shading), off-register like cel()
  function flat(ctx, p, color, alpha) {
    const u = 1 / unit(ctx); ctx.save(); ctx.translate(MIS[0] * u, MIS[1] * u); if (alpha != null) ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.fill(p); ctx.restore();
  }
  // keyline: lw in screen px; the far side (away from the light) gets a heavier line, like a brush
  function keyline(ctx, p, lw = 3, o = {}) {
    const u = 1 / unit(ctx), w = lw * u, [lx, ly] = o.light || LIGHT;
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = o.color || C.ink;
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ctx.lineWidth = w; ctx.stroke(p);
    if (o.heavy !== 0) { ctx.clip(outside(p), 'evenodd'); ctx.lineWidth = w * (o.heavy || 1.7); ctx.stroke(shift(p, -lx * w * 0.55, -ly * w * 0.55)); }
    ctx.restore();
  }
  // interior ink line (folds, rings, wrinkles), lw in screen px
  function line(ctx, p, lw = 1.6, color = C.ink, alpha) {
    const u = 1 / unit(ctx); ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = color; ctx.lineWidth = lw * u;
    if (alpha != null) ctx.globalAlpha *= alpha; ctx.stroke(typeof p === 'string' ? P(p) : p); ctx.restore();
  }
  // a whole inked part: shaded fill + keyline
  function part(ctx, p, pal, lw, o = {}) { cel(ctx, p, pal, o); keyline(ctx, p, lw, o); }

  // ---- tubes: outline of a spine with a width profile (worms, tentacles, fingers, arms, tendrils)
  function bez(segs, n = 24) { // segs: [p0, c1, c2, p1, c1, c2, p2, ...]
    const pts = [], k = (segs.length - 1) / 3;
    for (let s = 0; s < k; s++) {
      const [a, b, c, d] = [segs[3 * s], segs[3 * s + 1], segs[3 * s + 2], segs[3 * s + 3]];
      for (let i = s ? 1 : 0; i <= n; i++) {
        const t = i / n, m = 1 - t, A = m * m * m, B = 3 * m * m * t, Cc = 3 * m * t * t, D = t * t * t;
        pts.push([A * a[0] + B * b[0] + Cc * c[0] + D * d[0], A * a[1] + B * b[1] + Cc * c[1] + D * d[1]]);
      }
    }
    return pts;
  }
  function tube(pts, wf, o = {}) {
    const N = pts.length, Ls = [0];
    for (let i = 1; i < N; i++) Ls.push(Ls[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = Ls[N - 1] || 1, fr = [], left = [], right = [];
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], [tx, ty] = nrm(b[0] - a[0], b[1] - a[1]), nx = -ty, ny = tx, t = Ls[i] / tot, w = wf(t);
      fr.push({ x: pts[i][0], y: pts[i][1], tx, ty, nx, ny, w, t });
      left.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); right.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    }
    const p = new Path2D(), e = fr[N - 1], s = fr[0], an = f => Math.atan2(f.ny, f.nx);
    p.moveTo(...left[0]); for (let i = 1; i < N; i++) p.lineTo(...left[i]);
    if (o.capEnd !== false && e.w > 0.3) p.arc(e.x, e.y, e.w, an(e), an(e) - Math.PI, true); else p.lineTo(...right[N - 1]);
    for (let i = N - 2; i >= 0; i--) p.lineTo(...right[i]);
    if (o.capStart !== false && s.w > 0.3) p.arc(s.x, s.y, s.w, an(s) + Math.PI, an(s), true);
    p.closePath();
    const at = t => { const i = Math.min(N - 1, Math.max(0, Math.round(t * (N - 1)))); for (let k = 0; k < N; k++) if (fr[k].t >= t) return fr[k]; return fr[i]; };
    // offset curve along the tube between t0..t1 at side s (-1..1 of the half width)
    const along = (t0, t1, side) => { const q = new Path2D(); let first = true; for (const f of fr) { if (f.t < t0 || f.t > t1) continue; const x = f.x + f.nx * f.w * side, y = f.y + f.ny * f.w * side; first ? q.moveTo(x, y) : q.lineTo(x, y); first = false; } return q; };
    // a curved cross-ring at t (bulging toward the tangent, so the tube reads round)
    const ring = (t, bulge = 0.35, k = 1) => { const f = at(t), q = new Path2D(); q.moveTo(f.x + f.nx * f.w * k, f.y + f.ny * f.w * k); q.quadraticCurveTo(f.x + f.tx * f.w * bulge * 2, f.y + f.ty * f.w * bulge * 2, f.x - f.nx * f.w * k, f.y - f.ny * f.w * k); return q; };
    return { path: p, fr, at, along, ring, len: tot };
  }
  const prof = stops => t => { // piecewise-linear width profile: [[t, w], ...]
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const [t0, w0] = stops[i - 1], [t1, w1] = stops[i], u = (t - t0) / (t1 - t0 || 1); const s = u * u * (3 - 2 * u); return w0 + (w1 - w0) * s; }
    return stops[stops.length - 1][1];
  };

  // ---- THE FAMILY TRAIT: the acid-green eye pair from the lights-off margin hint, at any size.
  const EYE = { min: 0 }; // screen px per eye unit; set by margin-size views
  // Geometry is hintEyes() from mockups/v1b/dark/ui.js at s = 1 (each eye 16.8 x ~10 units, centres 20 apart),
  // so the eyes that glow in the dark margin are exactly the eyes the body grows around.
  // o: { look:[x,y] -1..1, open 0..1, glow 0..1, rot, dark (stronger glow), shut (exorcised: lids closed) }
  function eyePath(side, open) {
    const ex = side * 10, ey = side > 0 ? -0.6 : 0.6, w = 8.4, h = 5 * open, p = new Path2D();
    p.moveTo(ex - w, ey); p.quadraticCurveTo(ex, ey - h * 1.5 - (side > 0 ? 1 : 0.4), ex + w, ey - (side > 0 ? 1.4 : -1.4) * 0.3);
    p.quadraticCurveTo(ex, ey + h * 1.2, ex - w, ey); p.closePath(); return p;
  }
  function eyes(ctx, x, y, s, o = {}) {
    const look = o.look || [0, 0], open = o.open ?? 1, glow = o.glow ?? 1;
    if (EYE.min) { const u0 = unit(ctx); if (u0 * s < EYE.min) s = EYE.min / u0; } // margin views: the trait never shrinks below the hint size
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
    const px = unit(ctx), big = px * 1 > 2.2; // px: screen px per eye unit
    if (o.shut) { // exorcised: both lids closed, glow off
      for (const side of [-1, 1]) {
        const ex = side * 10, ey = side > 0 ? -0.6 : 0.6, q = new Path2D();
        q.moveTo(ex - 8.2, ey - 0.6); q.quadraticCurveTo(ex, ey + 4.2, ex + 8.2, ey - 0.6 - side * 0.4);
        line(ctx, q, Math.max(1.3, px * 1.5), o.shutColor || C.ink);
        if (big) for (const k of [-0.5, 0, 0.5]) { const qx = ex + k * 9, qy = ey + 1.6 - Math.abs(k) * 1.2 + 0.4; line(ctx, `M${qx} ${qy + 0.8}l${k * 1.6} 2.4`, Math.max(1, px * 0.9), o.shutColor || C.ink); }
      }
      ctx.restore(); return;
    }
    if (o.socket) { // a soft dark socket behind the pair gives depth on big heads
      ctx.save(); ctx.fillStyle = o.socket; ctx.beginPath(); ctx.ellipse(0, 0.6, 22.5, 8.5 + 3 * open, 0, 0, 7); ctx.fill(); ctx.restore();
    }
    for (const side of [-1, 1]) {
      const ex = side * 10, ey = side > 0 ? -0.6 : 0.6, p = eyePath(side, open);
      ctx.save();
      ctx.shadowColor = `rgba(198,240,74,${(o.dark ? 0.95 : 0.7) * glow})`; ctx.shadowBlur = (o.dark ? 12 : 7) * glow * Math.max(1, Math.sqrt(px)) * (window.devicePixelRatio || 1);
      ctx.fillStyle = C.acid; ctx.fill(p); ctx.restore();
      ctx.save(); ctx.clip(p);
      if (big) { ctx.fillStyle = '#86c52c'; ctx.beginPath(); ctx.ellipse(ex + 1, ey + 4.6, 10, 3.6, 0, 0, 7); ctx.fill(); } // lower lid shade
      ctx.fillStyle = '#eaff9a'; ctx.beginPath(); ctx.ellipse(ex - 1.5, ey - 1.2, 3.4, 1.4, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(ex + look[0] * 3.8, ey + look[1] * 1.3, 1.35, 4, 0, 0, 7); ctx.fill();
      if (big) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + look[0] * 3.8 - 0.4, ey + look[1] * 1.3 - 1.9, 0.55, 0, 7); ctx.fill(); }
      ctx.restore();
      ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1.2, Math.min(3.2, px * 1.2)) / px; ctx.strokeStyle = 'rgba(22,17,15,.85)'; ctx.stroke(p);
    }
    ctx.restore();
  }

  // ---- links of chain along a polyline (alternating face-on rings and edge-on links), iron palette
  function chain(ctx, pts, o = {}) {
    const len = o.len || 18, wid = o.wid || 7, pal = o.pal || IRON, lw = o.lw || 2.2, skip = o.skip || (() => false);
    const segs = []; let acc = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push([pts[i - 1], pts[i], acc, d]); acc += d; }
    const pos = s => { for (const [a, b, s0, d] of segs) if (s <= s0 + d) { const u = (s - s0) / (d || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; } const [a, b] = segs[segs.length - 1]; return [b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    const links = []; for (let s = 0, k = 0; s < acc; s += len * 0.78, k++) links.push([s, k]);
    // edge-on links first (they sit behind the rings they pass through)
    for (const face of [false, true]) for (const [s, k] of links) {
      if ((k % 2 === 0) !== face || skip(k, links.length)) continue;
      const [x, y, a] = pos(s + len * 0.39); ctx.save(); ctx.translate(x, y); ctx.rotate(a + (o.twist ? Math.sin(k) * 0.15 : 0));
      if (face) {
        const ring = new Path2D(); ring.ellipse(0, 0, len * 0.56, wid, 0, 0, 7); ring.ellipse(0, 0, len * 0.56 - wid * 0.62, wid * 0.36, 0, 0, 7, true);
        part(ctx, ring, pal, lw, { d1: wid * 0.18, d2: wid * 0.45, h: wid * 0.2, heavy: 1.4 });
      } else {
        const bar = new Path2D(); bar.roundRect(-len * 0.56, -wid * 0.36, len * 1.12, wid * 0.72, wid * 0.36);
        part(ctx, bar, { base: pal.shade, shade: pal.deep, deep: pal.deep, hi: pal.base }, lw, { d1: 0.6, d2: wid * 0.25, h: wid * 0.16, heavy: 1.2 });
      }
      ctx.restore();
    }
  }
  const IRON = { base: '#9a8fc0', shade: '#5c4f86', deep: '#2b2245', hi: '#efe9ff' };

  // ---- text layout for clauses (word boxes so ghosts can act on the gaps around key words)
  function layout(ctx, c, x0, y0, width, size, lh) {
    const words = [];
    if (c.h) c.h.split(' ').forEach(w => words.push({ t: w, b: true }));
    c.t.split(' ').forEach(w => words.push({ t: w, b: false }));
    const fB = `bold ${size}px ${F.body}`, fR = `${size}px ${F.body}`;
    ctx.font = fR; const sp = ctx.measureText(' ').width;
    let x = x0, y = y0, line = 0; const out = [];
    for (const w of words) {
      ctx.font = w.b ? fB : fR; const ww = ctx.measureText(w.t).width;
      if (x > x0 && x + ww > x0 + width) { x = x0; y += lh; line++; }
      out.push({ t: w.t, b: w.b, x, y, w: ww, line, font: ctx.font }); x += ww + sp;
    }
    return { words: out, x0, y0, width, size, lh, lines: line + 1, top: y0 - size * 0.85, bottom: y + size * 0.3, lastY: y };
  }
  function drawLayout(ctx, lay, color, alpha) {
    ctx.save(); if (alpha != null) ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
    for (const w of lay.words) { ctx.font = w.font; ctx.fillText(w.t, w.x, w.y); }
    ctx.restore();
  }
  // rects (one per line) covering a phrase: [{x0, x1, y, line}] (y = baseline); trailing punctuation is ignored
  const bare = s => s.replace(/[.,;:]+$/, '');
  function phrase(lay, str) {
    const want = str.split(' ').map(bare), W = lay.words, out = [];
    for (let i = 0; i + want.length <= W.length; i++) {
      let ok = true; for (let k = 0; k < want.length; k++) if (bare(W[i + k].t) !== want[k]) { ok = false; break; }
      if (!ok) continue;
      for (let k = 0; k < want.length; k++) {
        const w = W[i + k], last = out[out.length - 1];
        if (last && last.line === w.line) last.x1 = w.x + w.w; else out.push({ x0: w.x, x1: w.x + w.w, y: w.y, line: w.line, words: [] });
        out[out.length - 1].words.push(w);
      }
      return out;
    }
    console.warn('phrase not found:', str); return out;
  }
  function underline(ctx, rects, color, lw = 2, dy = 4) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
    for (const r of rects) { ctx.beginPath(); ctx.moveTo(r.x0, r.y + dy); ctx.lineTo(r.x1, r.y + dy); ctx.stroke(); }
    ctx.restore();
  }
  // an "echo" of key words: a small coloured copy lifted into the gap above the line; the original words never move
  function echo(ctx, rects, dx, dy, color, alpha, o = {}) {
    const k = o.k || 0.66; ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
    for (const r of rects) for (const w of r.words) { ctx.font = w.font; ctx.save(); ctx.translate(r.x0 + (w.x - r.x0) * k + dx, w.y + dy); ctx.scale(k, k); if (o.skew) ctx.transform(1, 0, o.skew, 1, 0, 0); ctx.fillText(w.t, 0, 0); ctx.restore(); }
    ctx.restore();
  }

  // ---- the lights-on page (the only page now, owner 2026-11-16): cream paper sheet on the violet room,
  // the whole contract readable, flagged quotes with a thin slime underline (values from mockups/v1b/lit/lit.css)
  const LT = { room: '#4b2a85', roomDeep: '#33195e', paper: '#f6e8c6', paperHi: '#fbf1d8', edge: '#e2cfa3', slime: '#8fb52a', key: C.red, ink: C.ink };
  // sheet: [x0, y0, x1, y1] of the paper inside the panel; the rest is the room
  function litPage(ctx, W, H, o = {}) {
    ctx.fillStyle = LT.room; ctx.fillRect(0, 0, W, H);
    // flat darker band toward the panel corners (cel shading of the room, no gradient)
    ctx.save(); ctx.fillStyle = LT.roomDeep; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.45, W * 0.85, H * 0.95, 0, 0, 7); ctx.rect(W * 2, -H, -W * 4, H * 3); ctx.fill('evenodd'); ctx.restore();
    const sh = o.sheet || [0, 0, W, H], sp = L.rect(sh[0], sh[1], sh[2] - sh[0], sh[3] - sh[1], o.sheetWob ?? 1.5, 5);
    ctx.save(); ctx.translate(10, 14); ctx.fillStyle = 'rgba(20,8,44,.55)'; ctx.fill(sp); ctx.restore();
    ctx.fillStyle = LT.paper; ctx.fill(sp);
    ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(sp);
    if (o.under) o.under(ctx);
    for (const lay of o.lays || []) drawLayout(ctx, lay, C.ink, lay.alpha);
    for (const [rects, col, lw] of o.lines || []) underline(ctx, rects, col, lw || 2, 4.5);
  }
  // soft shadow a ghost casts on the paper (depth)
  function halo(ctx, x, y, r, col = 'rgba(75,42,133,.28)') {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(75,42,133,0)');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
  }
  // cast shadow of a ghost hovering over the paper
  function castShadow(ctx, x, y, rx, ry, col = 'rgba(20,8,40,.45)', blur = 6) {
    ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
  }

  // ---- comic lettering
  function sfx(ctx, text, x, y, size, rot, fill = C.orange, drop = C.purple, depth = 5, align = 'center') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${F.display}`; ctx.textAlign = align; ctx.lineJoin = 'round';
    for (let k = depth; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k, k); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill; ctx.fillText(text, MIS[0], MIS[1]); ctx.restore();
  }
  // yellow caption tag with Bangers text; returns its width
  function tag(ctx, text, x, y, o = {}) {
    const size = o.size || 20, padX = o.padX ?? 10, h = o.h || size + 12;
    ctx.save(); ctx.font = `${size}px ${F.display}`; const w = ctx.measureText(text).width + padX * 2;
    ctx.translate(x, y); ctx.rotate(o.rot ?? -0.012);
    const r = L.rect(0, 0, w, h, 2.2, o.seed || 3);
    ctx.save(); ctx.translate(MIS[0], MIS[1]); ctx.fillStyle = o.fill || C.yellow; ctx.fill(r); ctx.restore();
    ctx.lineWidth = o.lw || 3; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(r);
    ctx.fillStyle = o.ink || C.ink; ctx.textBaseline = 'middle'; ctx.fillText(text, padX, h / 2 + 1.5); ctx.restore();
    return w;
  }
  // small lettered note (Comic Neue bold caps)
  function note(ctx, text, x, y, o = {}) {
    ctx.save(); ctx.font = `bold ${o.size || 13}px ${F.letter}`; ctx.fillStyle = o.color || C.ink; ctx.textAlign = o.align || 'left';
    if (o.ls) ctx.letterSpacing = o.ls + 'px';
    const lines = Array.isArray(text) ? text : [text];
    lines.forEach((t, i) => ctx.fillText(t, x, y + i * (o.lh || (o.size || 13) * 1.3)));
    ctx.restore();
  }
  // comic panel frame (wobbly ink border); draw(ctx, w, h) runs clipped inside, in panel-local coordinates
  function panel(ctx, x, y, w, h, draw, o = {}) {
    const fr = L.rect(x, y, w, h, o.wob ?? 2.5, o.seed || 7);
    ctx.save(); ctx.clip(fr); ctx.translate(x, y); draw(ctx, w, h); ctx.restore();
    ctx.save(); ctx.lineWidth = o.lw || 4; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(fr); ctx.restore();
  }
  // a little arrow-and-label callout
  function callout(ctx, text, x, y, tx, ty, o = {}) {
    ctx.save(); ctx.strokeStyle = o.color || C.cream; ctx.fillStyle = o.color || C.cream; ctx.lineWidth = 2; ctx.lineCap = 'round';
    const mx = (x + tx) / 2 + (o.bend || 0), my = (y + ty) / 2 - Math.abs(o.bend || 0) * 0.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
    const a = Math.atan2(ty - my, tx - mx); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - Math.cos(a - 0.45) * 9, ty - Math.sin(a - 0.45) * 9); ctx.lineTo(tx - Math.cos(a + 0.45) * 9, ty - Math.sin(a + 0.45) * 9); ctx.closePath(); ctx.fill();
    ctx.restore();
    note(ctx, text, x + (o.dx || 0), y + (o.dy ?? -8), { color: o.color || C.cream, size: o.size || 13, align: o.align || 'left', lh: o.lh });
  }
  // the hold cursor the owner chose: a thin ring with a clear centre that fills while the user holds
  function holdRing(ctx, x, y, prog, r = 16) {
    ctx.save(); ctx.lineWidth = 2; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(251,243,220,.9)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r + 1.8, 0, 7); ctx.stroke();
    if (prog > 0) { ctx.lineCap = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog); ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 3.6; ctx.stroke(); }
    ctx.restore();
  }
  // speed / motion lines
  function speed(ctx, x0, y0, x1, y1, n, spread, color = C.cream, lw = 2, seed = 3) {
    const r = rng(seed), [dx, dy] = nrm(x1 - x0, y1 - y0), nx = -dy, ny = dx; ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const o = (i / (n - 1 || 1) - 0.5) * spread + (r() - 0.5) * 6, a = r() * 0.3, b = 0.55 + r() * 0.45; ctx.lineWidth = lw * (0.6 + r() * 0.6);
      ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * a + nx * o, y0 + (y1 - y0) * a + ny * o); ctx.lineTo(x0 + (x1 - x0) * b + nx * o, y0 + (y1 - y0) * b + ny * o); ctx.stroke(); }
    ctx.restore();
  }

  // waiting state in the margin (before the ghost shows itself): only the family eyes, peering out of a small
  // patch of shadow on the paper (two flat bands, no tear: the torn slit belongs to direction A)
  function peek(ctx, x, y, s, o = {}) {
    const r = rng(o.seed || 5), pts = 26, mk = (k, rx, ry) => { const p = new Path2D(); for (let i = 0; i <= pts; i++) { const a = i / pts * Math.PI * 2, w = 1 + (r() - 0.5) * 0.14 * k; const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? p.lineTo(px, py) : p.moveTo(px, py); } p.closePath(); return p; };
    const outer = mk(1, 30 * s, 13 * s), inner = mk(1, 25 * s, 9.5 * s);
    ctx.save(); ctx.fillStyle = 'rgba(75,42,133,.32)'; ctx.fill(outer); ctx.fillStyle = '#2a1650'; ctx.fill(inner); ctx.restore();
    eyes(ctx, x, y, s, { look: o.look || [0, 0], open: o.open ?? 0.9, dark: true, shut: o.shut });
  }

  return { MIS, LIGHT, nrm, P, xf, shift, tf, outside, union, ell, circ, unit, cel, flat, keyline, line, part, bez, tube, prof, eyes, eyePath, EYE, chain, IRON,
    layout, drawLayout, phrase, underline, echo, LT, litPage, halo, castShadow, sfx, tag, note, panel, callout, holdRing, speed, peek };
})();

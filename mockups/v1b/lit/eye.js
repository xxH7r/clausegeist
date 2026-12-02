// Engraved eyeball, adapted from mockups/comic/eye.js: per-pixel lighting decides where the ink hatching goes,
// flat comic inks underneath. Changes for the small margin eyes on the lights-on page:
//  - the offscreen buffer is reused (the eyes redraw while they follow the cursor),
//  - hatch spacing, halftone cells, iris stripes, veins and line widths scale with the eye size,
//  - iris colours are parameters, so each ghost gets its own eye.
window.Eye = (() => {
  const { C, rng } = L;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const INK = hex(C.ink), SCL = hex(C.sclera), PNK = hex(C.pink);
  const Lv = (() => { const v = [-0.4, -0.6, 0.7], m = Math.hypot(...v); return v.map(a => a / m); })();
  const veinCache = new Map();

  function veins(seed, count) {
    const key = seed + ':' + count; if (veinCache.has(key)) return veinCache.get(key);
    const r = rng(seed), out = [];
    for (let k = 0; k < count; k++) {
      let a = r() * Math.PI * 2, rad = 0.97; const pts = [[Math.cos(a) * rad, Math.sin(a) * rad]];
      while (rad > 0.52) { rad -= 0.06 + r() * 0.07; a += (r() - 0.5) * 0.34; pts.push([Math.cos(a) * rad, Math.sin(a) * rad]); }
      out.push(pts);
    }
    veinCache.set(key, out); return out;
  }

  // Per-pixel geometry, light and engraving do not depend on the gaze: compute them once per size,
  // so following the cursor only recomputes the iris and pupil.
  const geoCache = new Map();
  function geo(R, d) {
    const key = R + ':' + d; if (geoCache.has(key)) return geoCache.get(key);
    const S = Math.ceil(R * 2 * d), hatch = Math.max(2.3, R * 0.049) * d, cell = Math.max(2.8, R * 0.0625) * d;
    const idx = [], X = [], Y = [], Z = [], kind = [];
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      const x = (px / d - R) / R, y = (py / d - R) / R, rr = x * x + y * y; if (rr > 1) continue;
      const z = Math.sqrt(1 - rr), lam = Math.max(0, x * Lv[0] + y * Lv[1] + z * Lv[2]);
      const qx = px % cell - cell / 2, qy = py % cell - cell / 2, cov = Math.max(0, (1 - z) - 0.35) * 1.6, rc = Math.sqrt(Math.min(1, cov)) * cell * 0.62;
      const s = (((px + py) * 0.7071 / hatch) % 1 + 1) % 1, s2 = (((px - py) * 0.7071 / hatch) % 1 + 1) % 1;
      const ink = s < 0.5 - lam * 0.95 || (lam < 0.22 && s2 < 0.4 - lam * 1.3);
      idx.push(py * S + px); X.push(x); Y.push(y); Z.push(z); kind.push(ink ? 2 : cov > 0 && qx * qx + qy * qy < rc * rc ? 1 : 0);
    }
    const g = { S, n: idx.length, idx: Int32Array.from(idx), X: Float32Array.from(X), Y: Float32Array.from(Y), Z: Float32Array.from(Z), kind: Uint8Array.from(kind) };
    geoCache.set(key, g); return g;
  }
  const pack = c => (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0;
  const P_INK = pack(INK), P_SCL = pack(SCL), P_PNK = pack(PNK);

  // Render the ball (sclera, iris, pupil, engraving) into buf at d device px per css px.
  function ball(buf, R, look, iris, d) {
    const G = geo(R, d), S = G.S;
    if (buf.width !== S || !buf._img) { buf.width = S; buf.height = S; buf._img = buf.getContext('2d').createImageData(S, S); buf._d32 = new Uint32Array(buf._img.data.buffer); }
    const D = buf._d32, IR1 = pack(hex(iris[0])), IR2 = pack(hex(iris[1]));
    const g = (() => { const v = [look[0], look[1], 1], m = Math.hypot(...v); return v.map(a => a / m); })();
    const t1 = (() => { const v = [g[2], 0, -g[0]], m = Math.hypot(...v); return v.map(a => a / m); })();
    const t2 = [g[1] * t1[2] - g[2] * t1[1], g[2] * t1[0] - g[0] * t1[2], g[0] * t1[1] - g[1] * t1[0]];
    const cI = Math.cos(0.5), cP = Math.cos(0.22), cL = Math.cos(0.46) + 0.004, stripes = (R < 40 ? 15 : 34) / (Math.PI * 2);
    const { n, idx, X, Y, Z, kind } = G, g0 = g[0], g1 = g[1], g2 = g[2];
    for (let i = 0; i < n; i++) {
      const k = kind[i]; if (k === 2) { D[idx[i]] = P_INK; continue; }
      const x = X[i], y = Y[i], z = Z[i], ca = x * g0 + y * g1 + z * g2;
      if (ca > cI) {
        if (ca > cP || ca < cL) { D[idx[i]] = P_INK; continue; }
        const th = Math.atan2(x * t2[0] + y * t2[1] + z * t2[2], x * t1[0] + y * t1[1] + z * t1[2]);
        D[idx[i]] = ((th * stripes) % 1 + 1) % 1 < 0.38 ? IR2 : IR1;
      } else D[idx[i]] = k === 1 ? P_PNK : P_SCL;
    }
    buf.getContext('2d').putImageData(buf._img, 0, 0);
    return buf;
  }

  // Composite the ball, veins, highlight and keyline into ctx (css px units).
  function draw(ctx, cx, cy, R, buf, seed) {
    ctx.drawImage(buf, cx - R, cy - R, R * 2, R * 2);
    const k = R / 112, vs = veins(seed, R < 40 ? 7 : 16);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const pts of vs) for (const [w, c] of [[Math.max(1.5, 3.6 * k), C.ink], [Math.max(0.8, 2 * k), C.red]]) {
      ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * R, cy + y * R) : ctx.moveTo(cx + x * R, cy + y * R));
      ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke();
    }
    const h = [Lv[0], Lv[1], Lv[2] + 1], hm = Math.hypot(...h), hx = cx + h[0] / hm * R * 0.92, hy = cy + h[1] / hm * R * 0.92;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(1.1, 2.5 * k);
    ctx.beginPath(); ctx.ellipse(hx, hy, R * 0.17, R * 0.11, -0.6, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(hx + R * 0.22, hy + R * 0.13, R * 0.045, 0, 7); ctx.fill(); ctx.stroke();
    ctx.lineWidth = Math.max(1.6, 4.5 * k); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
  }
  return { ball, draw };
})();

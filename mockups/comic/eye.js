// Engraved eyeball: per-pixel lighting decides where ink hatching goes; flat comic inks underneath.
window.drawEye = function (ctx, cx, cy, R, look, seed) {
  const { C, rng } = L, d = 2, S = Math.ceil(R * 2 * d), off = document.createElement('canvas'); off.width = off.height = S;
  const o = off.getContext('2d'), img = o.createImageData(S, S), D = img.data;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const INK = hex(C.ink), SCL = hex(C.sclera), PNK = hex(C.pink), IR1 = hex(C.green), IR2 = hex(C.iris2), RED = hex(C.red);
  const Lv = (() => { const v = [-0.45, -0.55, 0.7], m = Math.hypot(...v); return v.map(a => a / m); })();
  const g = (() => { const v = [look[0], look[1], 1], m = Math.hypot(...v); return v.map(a => a / m); })();
  const t1 = (() => { const v = [g[2], 0, -g[0]], m = Math.hypot(...v); return v.map(a => a / m); })();
  const t2 = [g[1] * t1[2] - g[2] * t1[1], g[2] * t1[0] - g[0] * t1[2], g[0] * t1[1] - g[1] * t1[0]];
  const cI = Math.cos(0.43), cP = Math.cos(0.2), cLimb = Math.cos(0.4);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const x = (px / d - R) / R, y = (py / d - R) / R, rr = x * x + y * y; if (rr > 1) continue;
    const z = Math.sqrt(1 - rr), lam = Math.max(0, x * Lv[0] + y * Lv[1] + z * Lv[2]), ca = x * g[0] + y * g[1] + z * g[2];
    let col = SCL;
    const cell = 7 * d, qx = px % cell - cell / 2, qy = py % cell - cell / 2, cov = Math.max(0, (1 - z) - 0.35) * 1.6;
    if (cov > 0 && Math.hypot(qx, qy) < Math.sqrt(Math.min(1, cov)) * cell * 0.62) col = PNK;
    if (ca > cI) {
      const th = Math.atan2(x * t2[0] + y * t2[1] + z * t2[2], x * t1[0] + y * t1[1] + z * t1[2]);
      col = ((th / (Math.PI * 2) * 34) % 1 + 1) % 1 < 0.38 ? IR2 : IR1;
      if (ca < cLimb + 0.004) col = INK;
      if (ca > cP) col = INK;
    }
    const s = (((px + py) * 0.7071 / (5.5 * d)) % 1 + 1) % 1, s2 = (((px - py) * 0.7071 / (5.5 * d)) % 1 + 1) % 1;
    if (s < 0.5 - lam * 0.95 || (lam < 0.22 && s2 < 0.4 - lam * 1.3)) col = INK;
    const i = (py * S + px) * 4; D[i] = col[0]; D[i + 1] = col[1]; D[i + 2] = col[2]; D[i + 3] = 255;
  }
  o.putImageData(img, 0, 0);
  ctx.drawImage(off, cx - R, cy - R, R * 2, R * 2);
  // veins
  const r = rng(seed || 4);
  for (let k = 0; k < 16; k++) {
    let a = r() * Math.PI * 2, rad = R * 0.97; const pts = [[cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]];
    while (rad > R * 0.5) { rad -= R * (0.05 + r() * 0.06); a += (r() - 0.5) * 0.3; pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]); }
    for (const [w, c] of [[3.6, C.ink], [2, C.red]]) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.stroke(); }
  }
  // comic highlight
  const h = [Lv[0] + 0, Lv[1] + 0, Lv[2] + 1], hm = Math.hypot(...h), hx = cx + h[0] / hm * R * 0.92, hy = cy + h[1] / hm * R * 0.92;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(hx, hy, R * 0.15, R * 0.1, -0.6, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(hx + R * 0.2, hy + R * 0.12, R * 0.035, 0, 7); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
};

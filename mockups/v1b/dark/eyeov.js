// Static ink overlay for the shader eyeball (adapted from mockups/comic/eye.js): veins, comic highlight, rim.
// Canvas covers [-1.1R, 1.1R]; the shader samples it at e / 1.1 * 0.5 + 0.5.
window.eyeOverlay = function (R, k, seed) {
  const { C, rng } = L, S = Math.ceil(R * 2.2 * k), cv = document.createElement('canvas'); cv.width = cv.height = S;
  const ctx = cv.getContext('2d'); ctx.scale(S / (R * 2.2), S / (R * 2.2)); ctx.translate(R * 1.1, R * 1.1);
  const w = Math.max(0.55, R / 112); // line weight scales with the eye
  const r = rng(seed || 4);
  for (let i = 0; i < (R > 50 ? 16 : 9); i++) {
    let a = r() * Math.PI * 2, rad = R * 0.97; const pts = [[Math.cos(a) * rad, Math.sin(a) * rad]];
    while (rad > R * 0.52) { rad -= R * (0.05 + r() * 0.06); a += (r() - 0.5) * 0.3; pts.push([Math.cos(a) * rad, Math.sin(a) * rad]); }
    for (const [lw, c] of [[3.6 * w, C.ink], [2 * w, C.red]]) { ctx.beginPath(); pts.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  }
  const Lv = [-0.45, -0.55, 0.7], m = Math.hypot(...Lv), h = [Lv[0] / m, Lv[1] / m, Lv[2] / m + 1], hm = Math.hypot(...h);
  const hx = h[0] / hm * R * 0.92, hy = h[1] / hm * R * 0.92;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5 * w;
  ctx.beginPath(); ctx.ellipse(hx, hy, R * 0.15, R * 0.1, -0.6, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(hx + R * 0.2, hy + R * 0.12, R * 0.035, 0, 7); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 4.5 * w; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
  return cv;
};

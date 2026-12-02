const CAP = 'MOVE OUT, AND YOU\u2019LL NEVER SEE YOUR $4,300 DEPOSIT AGAIN.';

// 1. The clause's own text is shoved aside into a face.
window.G1 = function (cell) {
  const t = T.tile(cell), ctx = t.ctx; T.paper(ctx, 1);
  const chars = T.layout(ctx), b = T.bbox(chars, '4');
  const cx = b.x + b.w * 0.52, cy = b.y + b.h * 0.6;
  const voids = [{ cx: cx - 72, cy: cy - 26, rx: 48, ry: 30 }, { cx: cx + 72, cy: cy - 26, rx: 48, ry: 30 }, { cx, cy: cy + 74, rx: 30, ry: 46 }];
  for (const k of chars) for (const v of voids) {
    const px = k.x + 4, py = k.y - 5, dx = (px - v.cx) / v.rx, dy = (py - v.cy) / v.ry, d = Math.hypot(dx, dy);
    if (d >= 1.8) continue;
    const nd = d < 1 ? 1 + d * 0.2 : d + (1.8 - d) ** 2 * 0.3125, s = nd / Math.max(d, 0.04);
    k.x = v.cx + dx * s * v.rx - 4; k.y = v.cy + dy * s * v.ry + 5;
    if (d < 1.2) { k.rot = Math.atan2(dy, dx) * 0.18; k.s = k.size * 0.86; }
  }
  T.draw(ctx, chars);
  for (const v of voids) {
    ctx.save(); ctx.translate(v.cx, v.cy); ctx.scale(v.rx, v.ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.08);
    g.addColorStop(0, 'rgba(0,0,0,.96)'); g.addColorStop(0.72, 'rgba(0,0,0,.88)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1.08, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.shadowColor = '#fff'; ctx.shadowBlur = 8; ctx.fillStyle = '#fff';
  for (const v of voids.slice(0, 2)) { ctx.beginPath(); ctx.arc(v.cx + 5, v.cy + 3, 2.6, 0, 7); ctx.fill(); }
  ctx.shadowBlur = 0;
  T.light(ctx, cx, cy); T.vhs(t, 3, CAP);
};

// 2. The clause tears itself off the page and floats up as a paper sheet-ghost.
window.G2 = function (cell) {
  const t = T.tile(cell), ctx = t.ctx; T.paper(ctx, 2);
  const chars = T.layout(ctx), b = T.bbox(chars, '4'), r = T.rng(5);
  chars.forEach(k => { if (k.pid === '4') k.skip = true; });
  T.draw(ctx, chars);
  const X0 = b.x - 10, Y0 = b.y - 4, X1 = b.x + b.w + 8, Y1 = b.y + b.h + 2, pts = [];
  for (let x = X0; x < X1; x += 5) pts.push([x, Y0 + (r() - 0.5) * 5]);
  for (let y = Y0; y < Y1; y += 5) pts.push([X1 + (r() - 0.5) * 5, y]);
  for (let x = X1; x > X0; x -= 5) pts.push([x, Y1 + (r() - 0.5) * 5]);
  for (let y = Y1; y > Y0; y -= 5) pts.push([X0 + (r() - 0.5) * 5, y]);
  const hole = new Path2D(); pts.forEach(([x, y], i) => i ? hole.lineTo(x, y) : hole.moveTo(x, y)); hole.closePath();
  ctx.fillStyle = '#060505'; ctx.fill(hole); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.3; ctx.stroke(hole);

  const GW = 230, GH = 262, gx = b.x + b.w * 0.5, gy = 6, sheet = new Path2D();
  sheet.moveTo(GW * 0.05, GH * 0.88); sheet.bezierCurveTo(GW * 0.0, GH * 0.28, GW * 0.2, 0, GW * 0.5, 0);
  sheet.bezierCurveTo(GW * 0.8, 0, GW * 1.0, GH * 0.28, GW * 0.95, GH * 0.88);
  for (let x = GW * 0.95; x > GW * 0.05; x -= 9) sheet.lineTo(x - 4.5, GH * (0.9 + r() * 0.08));
  sheet.closePath();
  ctx.save(); ctx.translate(gx + GW / 2, gy + GH / 2); ctx.rotate(0.1); ctx.translate(-GW / 2, -GH / 2);
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.translate(-18, 30); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fill(sheet); ctx.restore();
  ctx.save(); ctx.clip(sheet);
  const pg = ctx.createLinearGradient(0, 0, GW, 0); pg.addColorStop(0, '#f6f3ea'); pg.addColorStop(0.65, '#e4e0d4'); pg.addColorStop(1, '#bdb7a8');
  ctx.fillStyle = pg; ctx.fillRect(0, 0, GW, GH);
  for (const [fx, fw] of [[0.3, 22], [0.62, 28], [0.84, 18]]) {
    const fg = ctx.createLinearGradient(GW * fx - fw, 0, GW * fx + fw, 0);
    fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(0.5, 'rgba(60,50,40,.16)'); fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg; ctx.fillRect(GW * fx - fw, GH * 0.3, fw * 2, GH);
  }
  ctx.font = '11.5px Tinos'; ctx.fillStyle = 'rgba(30,30,30,.9)';
  const words = ('4. SECURITY DEPOSIT. ' + LEASE.clauses[3].t + ' ' + LEASE.clauses[3].t).split(' ');
  let x = 16, y = 30;
  for (const w of words) { const ww = ctx.measureText(w + ' ').width; if (x + ww > GW - 12) { x = 16; y += 14.5; } if (y > GH) break;
    ctx.fillText(w, x, y + Math.sin(x / 16) * 1.6); x += ww; }
  ctx.restore();
  ctx.fillStyle = '#050404';
  for (const [ex, ey, rx, ry] of [[0.37, 0.33, 15, 21], [0.63, 0.32, 15, 21], [0.5, 0.52, 9, 13]]) { ctx.beginPath(); ctx.ellipse(GW * ex, GH * ey, rx, ry, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.stroke(sheet);
  ctx.restore();
  T.light(ctx, b.x + b.w * 0.6, b.y - 30); T.vhs(t, 4, CAP);
};

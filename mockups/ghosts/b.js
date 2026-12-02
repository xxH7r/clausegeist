// 3. The clause rips open and an eye looks out from behind the paper.
window.G3 = function (cell) {
  const t = T.tile(cell), ctx = t.ctx; T.paper(ctx, 3);
  const chars = T.layout(ctx), b = T.bbox(chars, '4'), r = T.rng(8);
  T.draw(ctx, chars);
  const cx = b.x + b.w * 0.5, cy = b.y + b.h * 0.55, HW = 215, HH = 60, top = [], bot = [];
  for (let i = 0; i <= 70; i++) {
    const u = i / 70, x = cx - HW + u * HW * 2, s = Math.sin(Math.PI * u) ** 0.8;
    top.push([x, cy - HH * s + (r() - 0.5) * 7 * s]); bot.push([x, cy + HH * 0.78 * s + (r() - 0.5) * 7 * s]);
  }
  const tear = new Path2D(); top.forEach(([x, y], i) => i ? tear.lineTo(x, y) : tear.moveTo(x, y));
  bot.slice().reverse().forEach(([x, y]) => tear.lineTo(x, y)); tear.closePath();
  ctx.fillStyle = '#030202'; ctx.fill(tear);
  ctx.save(); ctx.clip(tear);
  const ex = cx + 10, ey = cy + 6, R = 104, IR = 45;
  const sg = ctx.createRadialGradient(ex - 12, ey - 14, 6, ex, ey, R);
  sg.addColorStop(0, '#f1ebe1'); sg.addColorStop(0.5, '#dcd1c3'); sg.addColorStop(0.82, '#9c7264'); sg.addColorStop(1, '#3a2520');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ex, ey, R, 0, 7); ctx.fill();
  for (let i = 0; i < 30; i++) {
    let a = r() * Math.PI * 2, rad = R * 0.96; ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * rad, ey + Math.sin(a) * rad);
    while (rad > IR + 4) { rad -= 6 + r() * 6; a += (r() - 0.5) * 0.18; ctx.lineTo(ex + Math.cos(a) * rad, ey + Math.sin(a) * rad); }
    ctx.strokeStyle = `rgba(150,18,18,${0.3 + r() * 0.35})`; ctx.lineWidth = 0.5 + r() * 0.9; ctx.stroke();
  }
  const ig = ctx.createRadialGradient(ex, ey, 8, ex, ey, IR);
  ig.addColorStop(0, '#2b2a1b'); ig.addColorStop(0.45, '#5c5b34'); ig.addColorStop(0.8, '#8e7b42'); ig.addColorStop(1, '#2a2316');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(ex, ey, IR, 0, 7); ctx.fill();
  for (let i = 0; i < 170; i++) {
    const a = i / 170 * Math.PI * 2 + r() * 0.02, o = IR * (0.82 + r() * 0.18);
    ctx.strokeStyle = r() < 0.5 ? 'rgba(20,14,5,.3)' : 'rgba(210,190,130,.22)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 17, ey + Math.sin(a) * 17); ctx.lineTo(ex + Math.cos(a) * o, ey + Math.sin(a) * o); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(10,8,5,.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, IR, 0, 7); ctx.stroke();
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(ex, ey, 17, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.ellipse(ex - 14, ey - 15, 7, 5, -0.5, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(ex + 12, ey + 11, 2, 0, 7); ctx.fill();
  const lid = ctx.createLinearGradient(0, cy - HH, 0, cy - HH + 48); lid.addColorStop(0, 'rgba(0,0,0,.9)'); lid.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = lid; ctx.fillRect(cx - HW, cy - HH, HW * 2, 48);
  ctx.restore();
  ctx.strokeStyle = '#f7f4ec'; ctx.lineWidth = 2.6; ctx.stroke(tear);
  ctx.strokeStyle = 'rgba(250,248,240,.9)'; ctx.lineWidth = 0.8;
  for (const [arr, sgn] of [[top, -1], [bot, 1]]) arr.forEach(([x, y], i) => {
    if (i % 2) return; const L = 1 + r() * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 3, y + sgn * L); ctx.stroke();
  });
  T.light(ctx, cx, cy); T.vhs(t, 6, CAP);
};

// 4. Ink leaking from the clause pools into a mirrored ink-blot creature.
window.G4 = function (cell) {
  const t = T.tile(cell), ctx = t.ctx, d = t.d; T.paper(ctx, 4);
  const chars = T.layout(ctx, 92, 214), b = T.bbox(chars, '4'), r = T.rng(21);
  T.draw(ctx, chars);
  const cx = b.x + b.w * 0.5, cy = b.y - 98, BW = 380, BH = 270, circ = [];
  for (let i = 0; i < 16; i++) circ.push([r() * 150, (r() - 0.6) * 160, 9 + r() * 32]);
  circ.push([0, -15, 52], [0, 35, 40], [34, -72, 24], [88, -96, 12], [120, -40, 16]);
  for (let i = 0; i < 4; i++) { const x = 18 + r() * 110; for (let k = 0; k < 7; k++) circ.push([x, 42 + k * 15, 7.5 - k * 0.8]); }
  const eyes = [[-36, -34, 15, 8], [36, -34, 15, 8]];
  const off = document.createElement('canvas'); off.width = BW * d; off.height = BH * d;
  const o = off.getContext('2d'), img = o.createImageData(off.width, off.height);
  for (let py = 0; py < off.height; py++) for (let px = 0; px < off.width; px++) {
    const x = px / d - BW / 2, y = py / d - BH / 2, ax = Math.abs(x);
    let f = 0; for (const [qx, qy, rr] of circ) { const dx = ax - qx, dy = y - qy, q = (dx * dx + dy * dy) / (rr * rr * 3.2); if (q < 1) f += (1 - q) ** 2; }
    for (const [qx, qy, rx, ry] of eyes) { const q = ((x - qx) / rx) ** 2 + ((y - qy) / ry) ** 2; if (q < 1.8) f *= Math.min(1, q * q * 0.4); }
    const a = f < 0.42 ? 0 : f < 0.56 ? (f - 0.42) / 0.14 : 1;
    if (a > 0) { const i = (py * off.width + px) * 4; img.data[i] = 13; img.data[i + 1] = 10; img.data[i + 2] = 10; img.data[i + 3] = 255 * a * (f < 0.9 ? 1 : 0.9); }
  }
  o.putImageData(img, 0, 0);
  ctx.drawImage(off, cx - BW / 2, cy - BH / 2, BW, BH);
  ctx.fillStyle = 'rgba(13,10,10,.9)';
  for (let i = 0; i < 40; i++) { const a = r() * Math.PI * 2, dd = 120 + r() * 90; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * dd, cy + Math.sin(a) * dd * 0.7, 0.6 + r() * 2.6, 0, 7); ctx.fill(); }
  T.light(ctx, cx, cy + 40); T.vhs(t, 9, CAP);
};

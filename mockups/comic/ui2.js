// Pared-down UI: header, one speech balloon, one caption, the hold badge, a small disclaimer.
window.UI2 = (() => {
  const { C, F, G, plate, rect } = L, K = () => G.stroke || C.ink;
  function ghostIcon(ctx, x, y, s, filled, col) {
    const p = new Path2D(`M${x} ${y + s}V${y + s * 0.45}a${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.8} 0V${y + s}l-${s * 0.13}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.14}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.13}-${s * 0.1}z`);
    if (filled) { ctx.fillStyle = col; ctx.fill(p); } ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.stroke(p);
  }
  function word(ctx, text, x, y, size, rot, fill, drop, depth = 6) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${F.display}`; ctx.lineJoin = 'round';
    for (let k = depth; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k, k); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = K(); if (G.glow) { ctx.shadowColor = G.glow; ctx.shadowBlur = 16; } ctx.strokeText(text, 0, 0);
    ctx.shadowBlur = 0; ctx.fillStyle = fill; ctx.fillText(text, G.misreg[0], G.misreg[1]); ctx.restore();
  }
  function header(ctx, W, S) {
    ctx.font = `20px ${F.display}`; ctx.fillStyle = S.headInk; ctx.fillText('GHOSTS  3 / 9', 34, 52);
    const gx = 34 + ctx.measureText('GHOSTS  3 / 9').width + 18;
    for (let i = 0; i < 9; i++) ghostIcon(ctx, gx + i * 25, 32, 20, i < 3, S.headInk);
    let ms = S.mastSize; ctx.font = `${ms}px ${F.display}`;
    const room = W - 2 * Math.max(gx + 9 * 25 + 24, 240); // keep clear of the ghost row and the button
    if (ctx.measureText('HAUNTED CONTRACT').width > room) { ms *= room / ctx.measureText('HAUNTED CONTRACT').width; ctx.font = `${ms}px ${F.display}`; }
    const tw = ctx.measureText('HAUNTED CONTRACT').width;
    word(ctx, 'HAUNTED CONTRACT', W / 2 - tw / 2, 74, ms, -0.01, S.mastFill, S.mastDrop, S.mastDepth);
    const b = rect(W - 214, 26, 184, 50, 3, 9); plate(ctx, b, S.btnFill, 3);
    ctx.font = `22px ${F.display}`; ctx.fillStyle = S.btnInk; ctx.fillText(S.btnText, W - 192, 60);
  }
  function balloon(ctx, cx, cy, rx, ry, tail, lines) {
    const p = new Path2D(), n = 90;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, w = 1 + Math.sin(a * 11) * 0.035; const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; i ? p.lineTo(x, y) : p.moveTo(x, y); }
    p.closePath();
    const t = new Path2D(), [tx, ty] = tail;
    t.moveTo(cx - rx * 0.32, cy + ry * 0.62); t.bezierCurveTo(cx - rx * 0.4, cy + ry * 1.4, tx + 60, ty - 70, tx, ty);
    t.bezierCurveTo(tx + 90, ty - 40, cx - rx * 0.05, cy + ry * 1.2, cx - rx * 0.02, cy + ry * 0.8); t.closePath();
    for (const q of [t, p]) plate(ctx, q, C.balloon, 4);
    ctx.save(); ctx.clip(p); ctx.fillStyle = C.balloon; ctx.fillRect(cx - rx * 0.4, cy + ry * 0.4, rx * 0.5, ry * 0.6); ctx.restore();
    let y = cy - (lines.length - 1) * 17 + 10;
    for (const l of lines) {
      let x = cx - l.reduce((s, [t, , f]) => (ctx.font = f, s + ctx.measureText(t).width), 0) / 2;
      for (const [t, c, f] of l) { ctx.font = f; ctx.fillStyle = c; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
      y += 35;
    }
  }
  function caption(ctx, x, y, S) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02);
    plate(ctx, rect(0, 0, 420, 104, 3, 4), S.capFill, 4);
    ctx.fillStyle = S.capInk; ctx.font = `34px ${F.display}`; ctx.fillText('THE LEECH', 20, 44);
    ctx.font = `bold 16px ${F.letter}`; ctx.fillText('\u00a74  \u00b7  MONEY FLOWING OUT  \u00b7  STRONG', 20, 70);
    ctx.fillText('\u2714 FOUND WORD FOR WORD IN THE CONTRACT', 20, 92);
    ctx.restore();
  }
  function holdBadge(ctx, x, y, S) {
    const c = new Path2D(); c.arc(x, y, 54, 0, 7); plate(ctx, c, S.holdFill, 4.5);
    ctx.save(); if (G.glow) { ctx.shadowColor = S.holdRing; ctx.shadowBlur = 14; }
    ctx.strokeStyle = S.holdRing; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 0.62); ctx.stroke(); ctx.restore();
    let fs = 24; ctx.font = `${fs}px ${F.display}`;
    const ww = ctx.measureText('EXORCISE').width; if (ww > 90) { fs *= 90 / ww; ctx.font = `${fs}px ${F.display}`; }
    ctx.fillStyle = S.holdInk; ctx.textAlign = 'center'; ctx.fillText('HOLD TO', x, y - 3); ctx.fillText('EXORCISE', x, y + fs); ctx.textAlign = 'left';
  }
  function disclaimer(ctx, x, y, col) { ctx.font = `bold 13px ${F.letter}`; ctx.fillStyle = col; ctx.fillText('NOT LEGAL ADVICE', x, y); }
  return { header, word, balloon, caption, holdBadge, disclaimer };
})();

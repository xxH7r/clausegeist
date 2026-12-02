window.UI = (() => {
  const { C, plate, rect, wobblePoly, rng } = L;
  function ghostIcon(ctx, x, y, s, filled) {
    const p = new Path2D(`M${x} ${y + s}V${y + s * 0.45}a${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.8} 0V${y + s}l-${s * 0.13}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.14}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.13}-${s * 0.1}z`);
    ctx.fillStyle = filled ? C.cream : 'transparent'; ctx.fill(p); ctx.lineWidth = 2; ctx.strokeStyle = filled ? C.ink : C.cream; ctx.stroke(p);
    if (filled) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x + s * 0.28, y + s * 0.45, s * 0.07, 0, 7); ctx.arc(x + s * 0.52, y + s * 0.45, s * 0.07, 0, 7); ctx.fill(); }
  }
  // comic lettering with off-register colour, keyline and extruded drop
  function sfx(ctx, text, x, y, size, rot, fill, drop, font = 'Bangers') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${font}`; ctx.lineJoin = 'round'; ctx.textBaseline = 'alphabetic';
    for (let k = 7; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k, k); }
    ctx.lineWidth = size * 0.11; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill; ctx.fillText(text, 2, -1.5); ctx.restore();
  }
  function header(ctx, W) {
    ctx.fillStyle = C.ink; ctx.fill(rect(26, 22, 300, 58, 3, 2));
    ctx.font = '19px Bangers'; ctx.fillStyle = C.yellow; ctx.fillText('GHOSTS CAUGHT  3 / 9', 44, 47);
    for (let i = 0; i < 9; i++) ghostIcon(ctx, 44 + i * 30, 54, 22, i < 3);
    sfx(ctx, 'HAUNTED CONTRACT', W / 2 - 250, 72, 72, -0.012, C.yellow, C.red);
    ctx.font = '15px Bangers'; ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText('T A L E S   F R O M   T H E   F I N E   P R I N T', W / 2 + 6, 95); ctx.textAlign = 'left';
    const b = rect(W - 236, 26, 206, 54, 3, 9); plate(ctx, b, C.yellow, 3.5);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(W - 206, 47, 10, Math.PI * 0.8, Math.PI * 2.2); ctx.lineTo(W - 200, 60); ctx.lineTo(W - 212, 60); ctx.closePath(); ctx.stroke();
    ctx.font = '26px Bangers'; ctx.fillStyle = C.ink; ctx.fillText('LIGHTS ON', W - 182, 63);
  }
  function balloon(ctx, cx, cy, rx, ry, tail, lines) {
    const p = new Path2D(), n = 90;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, w = 1 + Math.sin(a * 11) * 0.035; const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; i ? p.lineTo(x, y) : p.moveTo(x, y); }
    p.closePath();
    const t = new Path2D(); const [tx, ty] = tail;
    t.moveTo(cx - rx * 0.32, cy + ry * 0.62); t.bezierCurveTo(cx - rx * 0.4, cy + ry * 1.4, tx + 60, ty - 70, tx, ty);
    t.bezierCurveTo(tx + 90, ty - 40, cx - rx * 0.05, cy + ry * 1.2, cx - rx * 0.02, cy + ry * 0.8); t.closePath();
    for (const q of [t, p]) plate(ctx, q, '#effbdc', 4);
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#effbdc'; ctx.fillRect(cx - rx * 0.4, cy + ry * 0.4, rx * 0.5, ry * 0.6); ctx.restore();
    ctx.textAlign = 'center'; let y = cy - (lines.length - 1) * 17 + 10;
    for (const l of lines) {
      let x = cx - l.reduce((s, [t, , f]) => (ctx.font = f, s + ctx.measureText(t).width), 0) / 2; ctx.textAlign = 'left';
      for (const [t, c, f] of l) { ctx.font = f; ctx.fillStyle = c; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
      y += 34;
    }
    ctx.textAlign = 'left';
  }
  function caption(ctx, x, y) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02);
    plate(ctx, rect(0, 0, 420, 92, 3, 4), C.yellow, 4);
    ctx.fillStyle = C.ink; ctx.font = "bold 25px 'Comic Neue'"; ctx.fillText('SOMETHING HUNGRY LURKS', 20, 38); ctx.fillText('IN SECTION 4 . . .', 20, 70);
    ctx.fillStyle = C.ink; ctx.fill(rect(14, 100, 392, 40, 2, 5));
    ctx.font = '20px Bangers'; ctx.fillStyle = C.acid; ctx.fillText('THE LEECH', 30, 128); ctx.fillStyle = C.cream; ctx.fillText('\u00b7  MONEY FLOWING OUT  \u00b7  STRONG', 122, 128);
    ctx.restore();
  }
  function finePrint(ctx, x, y) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.025);
    plate(ctx, rect(0, 0, 372, 262, 3, 6), C.cream, 4.5);
    plate(ctx, rect(0, 0, 372, 46, 2, 7), C.red, 0); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(rect(0, 0, 372, 46, 2, 7));
    ctx.font = '28px Bangers'; ctx.fillStyle = C.cream; ctx.fillText('THE FINE PRINT', 18, 34);
    const q = ['\u201c\u2026the Security Deposit is non-refundable', 'and shall be retained by Landlord as a', 'cleaning and administrative fee upon', 'termination of this Lease, regardless of', 'the condition of the Premises.\u201d'];
    ctx.font = "15.5px 'Libre Caslon Text'"; ctx.fillStyle = C.ink; q.forEach((l, i) => ctx.fillText(l, 18, 80 + i * 25));
    ctx.strokeStyle = C.red; ctx.lineWidth = 2.5;
    for (const [x1, x2, li] of [[202, 333, 0], [18, 160, 3], [270, 340, 3], [18, 210, 4]]) { ctx.beginPath(); ctx.moveTo(x1, 85 + li * 25); ctx.lineTo(x2, 85 + li * 25); ctx.stroke(); }
    ctx.fillStyle = '#2f7d32'; ctx.font = "bold 17px 'Comic Neue'"; ctx.fillText('\u2714 FOUND WORD FOR WORD IN \u00a74', 18, 236);
    ctx.restore();
  }
  function holdBadge(ctx, x, y) {
    const c = new Path2D(); c.arc(x, y, 56, 0, 7); plate(ctx, c, C.yellow, 4.5);
    ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 0.62); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 74, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.stroke();
    ctx.font = '25px Bangers'; ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText('HOLD TO', x, y - 4); ctx.fillText('EXORCISE', x, y + 24); ctx.textAlign = 'left';
  }
  function tag(ctx, x, y, text) { ctx.fillStyle = C.ink; ctx.fill(rect(x, y, 186, 30, 2, 8)); ctx.font = "bold 14px 'Comic Neue'"; ctx.fillStyle = C.cream; ctx.fillText(text, x + 14, y + 20); }
  return { header, sfx, balloon, caption, finePrint, holdBadge, tag, ghostIcon };
})();

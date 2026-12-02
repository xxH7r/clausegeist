// Species 7, HIDDEN DEADLINE: THE HOURGLASS GHOUL. An hourglass whose upper sand is a face draining away; a brass plate
// on its base shows the deadline found in the clause. Local units: about 250 tall.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { wood: '#c46a2c', woodS: '#7a3a12', woodD: '#4a2008', woodH: '#f0a060', glass: '#e9e1f7', glassS: '#b59cdb', sand: '#f8d33a', sandS: '#e0901c', sandD: '#94450a',
    brass: '#f8d33a', web: '#fbf3dc' };

  function cap(ctx, y, top) {
    const rx = 74, ry = 14, h = 16;
    const band = new Path2D(); band.ellipse(0, y + h, rx, ry, 0, 0, Math.PI); band.lineTo(-rx, y); band.ellipse(0, y, rx, ry, 0, Math.PI, 0, true); band.closePath();
    k.cel(ctx, band, { fill: T.wood, shade: T.woodS, deep: T.woodD, hl: T.woodH, d: 18, d2: 7, h: 4, lw: 3, L: [-0.9, -0.2] });
    k.cel(ctx, k.ell(0, y, rx, ry), { fill: top ? T.woodH : T.wood, shade: T.wood, d: 5, lw: 3 });
    if (k.pxs(ctx) > 0.6) for (const x of [-50, -18, 22, 54]) k.line(ctx, [[x, y + ry * 0.6 + 2], [x + 2, y + h + ry * 0.6]], 1.4, T.woodS);
  }
  function post(ctx, x, y0, y1) {
    const p = k.tube([[x, y0], [x, y1]], t => 9 + 5 * Math.abs(Math.sin(t * Math.PI * 3)), 6);
    k.cel(ctx, p, { fill: T.wood, shade: T.woodS, hl: T.woodH, d: 4, h: 1.6, lw: 2.4, L: [-0.9, -0.2] });
  }
  const bulb = (dir) => k.smooth([[-6, 0], [-30, dir * 14], [-52, dir * 46], [-50, dir * 80], [-34, dir * 96], [34, dir * 96], [50, dir * 80], [52, dir * 46], [30, dir * 14], [6, 0]], true, 6);

  // st.pose: idle | pour | perch | snap (tipped over) | remnant; st.fill 0..1 sand left on top; st.label plate text
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'snap' || pose === 'remnant') { ctx.save(); ctx.translate(0, 40); ctx.rotate(-Math.PI / 2 + 0.06); body(ctx, { ...st, tipped: true }); ctx.restore(); return; }
    body(ctx, st);
  }
  function body(ctx, st) {
    const top = bulb(-1), bot = bulb(1), big = k.pxs(ctx) > 0.5, f = st.fill ?? 0.62, tipped = !!st.tipped;
    post(ctx, 8, -100, 100); // back post
    // glass, then sand inside
    for (const g of [top, bot]) { ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = T.glass; ctx.fill(g); ctx.restore(); }
    ctx.save(); ctx.clip(top);
    if (!tipped) { // the sand in the top bulb is a face, sagging toward the neck
      const sy = -96 + (1 - f) * 70;
      const sand = k.smooth([[-56, sy + 18], [-30, sy - 4], [0, sy - 10], [30, sy - 4], [56, sy + 18], [56, 0], [-56, 0]], true, 6);
      k.cel(ctx, sand, { fill: T.sand, shade: T.sandS, deep: T.sandD, hl: '#fff3a8', d: 12, d2: 5, h: 3, lw: 2.4, mr: false, hatch: false });
      const ey = sy + 22;
      for (const sg of [-1, 1]) { const e = k.smooth([[sg * 10, ey - 6], [sg * 26, ey - 9], [sg * 30, ey + 2], [sg * 24, ey + 14], [sg * 14, ey + 10]], true, 5); ctx.fillStyle = T.sandD; ctx.fill(e); ctx.fillStyle = C.ink; ctx.fill(k.ell(sg * 20, ey + 3, 4, 5));
        k.brush(ctx, [[sg * 20, ey + 12], [sg * 21, ey + 22], [sg * 19, ey + 30]], 2.4, 0.4, T.sandD); }
      const m = k.smooth([[-10, ey + 26], [0, ey + 22], [10, ey + 26], [6, ey + 44], [0, ey + 54], [-6, ey + 44]], true, 5); ctx.fillStyle = C.ink; ctx.fill(m);
    } else { ctx.fillStyle = T.sand; ctx.fillRect(-60, -6, 10, 10); }
    ctx.restore();
    ctx.save(); ctx.clip(bot);
    const pile = tipped ? k.smooth([[-60, 50], [60, 50], [60, 100], [-60, 100]], true, 2) : k.smooth([[-54, 100], [-50, 74], [-26, 58], [0, 50 - (1 - f) * 22], [26, 58], [50, 74], [54, 100]], true, 6);
    k.cel(ctx, pile, { fill: T.sand, shade: T.sandS, hl: '#fff3a8', d: 10, h: 3, lw: 2.4, mr: false });
    if (big) k.dots(ctx, [-56, 40, 112, 60], 6, (x, y) => 0.18, T.sandD);
    ctx.restore();
    if (!tipped) { ctx.fillStyle = T.sand; ctx.fillRect(-1.6, -2, 3.2, 54 - (1 - f) * 22); ctx.fillStyle = T.sandS; ctx.fillRect(0.4, -2, 1.2, 54 - (1 - f) * 22); }
    // glass keylines and glints
    for (const g of [top, bot]) { ctx.lineWidth = k.lw(ctx, 3, 1); ctx.strokeStyle = C.ink; ctx.stroke(g); }
    if (big) for (const sg of [-1, 1]) { k.line(ctx, [[-40, sg * 76], [-44, sg * 50], [-30, sg * 22]], 4, '#fff', 0.8); k.line(ctx, [[-30, sg * 84], [-34, sg * 70]], 2.4, '#fff', 0.6); }
    post(ctx, -66, -100, 100); post(ctx, 66, -100, 100);
    cap(ctx, -116, true); cap(ctx, 98, false);
    // cobweb in the top-left corner
    if (big) { ctx.save(); ctx.lineWidth = k.lw(ctx, 1, 0.4); ctx.strokeStyle = T.web; ctx.globalAlpha = 0.9;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-64, -96); ctx.lineTo(-64 + 26 * Math.cos(i * 0.5), -96 + 26 * Math.sin(i * 0.5)); ctx.stroke(); }
      for (const r of [9, 17, 25]) { ctx.beginPath(); for (let i = 0; i < 4; i++) { const a = i * 0.5, x = -64 + r * Math.cos(a), y = -96 + r * Math.sin(a); i ? ctx.quadraticCurveTo(-64 + r * 0.8 * Math.cos(a - 0.25), -96 + r * 0.8 * Math.sin(a - 0.25), x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      ctx.restore(); }
    // brass plate with the deadline it found
    const pl = k.rrect(-30, 104, 60, 18, 3, 8, 0.4);
    k.cel(ctx, pl, { fill: T.brass, shade: '#c77a12', d: 3, lw: 2.2, mr: false });
    if (k.pxs(ctx) * 11 > 5) { ctx.save(); ctx.font = '13px Bangers'; ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.fillText(st.label || '30 DAYS', 0, 118); ctx.restore(); }
  }

  SP.deadline = { key: 'deadline', no: 7, name: 'THE HOURGLASS GHOUL', type: 'HIDDEN DEADLINE', hue: T.sand, colors: T, draw, poses: ['idle', 'perch', 'snap', 'remnant'],
    box: [-80, -135, 160, 265], markS: 0.3 };
})();

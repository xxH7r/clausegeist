// Species 4, PUTS THE RISK ON YOU: THE DEAD WEIGHT. A cast-iron "1 TON" weight with a heavy brow, furnace eyes and
// gritted teeth, hanging from a fraying rope. Local units: about 230 tall without the rope.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { base: '#5b5180', shade: '#3a3259', deep: '#231d3a', hl: '#9a90c4', top: '#7d72a8', side: '#2b2444', hot: '#f28b22', core: '#f8d33a',
    rope: '#d9a35b', ropeS: '#8f5a1e', tooth: '#efe6cf' };
  const E = [20, -13];
  const frontPts = [[-40, -22], [40, -22], [72, 82], [-72, 82]];
  const frontPath = () => k.smooth([[-34, -22], [0, -23], [34, -22], [42, -18], [58, 30], [72, 76], [66, 83], [0, 84], [-66, 83], [-72, 76], [-58, 30], [-42, -18]], true, 4);

  function slab(ctx, front) {
    const n = 12, Q = [38, -20];
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = k.lw(ctx, 7, 2.2); ctx.strokeStyle = C.ink;
    for (let i = 0; i <= n; i++) ctx.stroke(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.fillStyle = T.side; for (let i = 0; i <= n; i++) ctx.fill(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.save(); const nu = [-13, -20]; ctx.beginPath();
    ctx.moveTo(Q[0] - E[0] * 9, Q[1] - E[1] * 9); ctx.lineTo(Q[0] + E[0] * 9, Q[1] + E[1] * 9); ctx.lineTo(Q[0] + E[0] * 9 + nu[0] * 40, Q[1] + E[1] * 9 + nu[1] * 40); ctx.lineTo(Q[0] - E[0] * 9 + nu[0] * 40, Q[1] - E[1] * 9 + nu[1] * 40); ctx.clip();
    ctx.fillStyle = T.top; for (let i = 0; i <= n; i++) ctx.fill(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.restore();
    k.line(ctx, [[Q[0] + 4, Q[1] + 2], [Q[0] + 4 + E[0], Q[1] + 2 + E[1]]], 2.4, C.ink, 0.8, false);
    // glowing cracks in the side face
    if (k.pxs(ctx) > 0.4) for (const cr of [[[66, 40], [74, 30], [72, 18], [80, 8]], [[70, 70], [80, 62], [84, 50]]]) { k.line(ctx, cr, 4.2, C.ink, 1, false); k.line(ctx, cr, 2, T.hot, 0.6, false); k.line(ctx, cr, 0.8, T.core, 0.3, false); }
    ctx.restore();
  }
  function ring(ctx) {
    const c = [E[0] * 0.5, -60 + E[1] * 0.5], p = new Path2D();
    p.ellipse(c[0], c[1], 30, 34, 0, 0, Math.PI * 2); p.ellipse(c[0], c[1], 18, 22, 0, 0, Math.PI * 2, true);
    k.cel(ctx, p, { fill: T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 8, h: 3, lw: 3, hatch: k.pxs(ctx) > 0.8, box: [c[0] - 40, c[1] - 40, 80, 80] });
    k.cel(ctx, k.rrect(c[0] - 16, -40 + E[1] * 0.5, 32, 16, 4, 6, 0.5), { fill: T.top, shade: T.shade, d: 5, lw: 2.6 });
    return c;
  }
  function face(ctx, dead, glare) {
    // V-shaped iron brow
    const brow = k.poly([[-50, -12], [-6, 0], [0, 6], [6, 0], [50, -12], [52, -3], [5, 11], [-5, 11], [-52, -3]]);
    // sockets
    for (const sg of [-1, 1]) {
      const so = k.ell(sg * 23, 15, 13, 9, sg * 0.25); ctx.fillStyle = C.ink; ctx.fill(so);
      if (!dead) { ctx.save(); ctx.shadowColor = T.hot; ctx.shadowBlur = 14 * Math.min(1.5, k.pxs(ctx)) * devicePixelRatio; ctx.fillStyle = T.hot; ctx.fill(k.circ(sg * 19, 16, 5.5)); ctx.restore(); ctx.fillStyle = T.core; ctx.fill(k.circ(sg * 19 - 1, 15, 2.6)); }
    }
    k.cel(ctx, brow, { fill: T.hl, shade: T.base, d: 4, lw: 2.6 });
    // gritted teeth
    const m = k.rrect(-34, 29, 68, 19, 7, 12, 0.6); ctx.fillStyle = C.ink; ctx.fill(m);
    if (!dead || true) { ctx.save(); ctx.clip(m); ctx.fillStyle = T.tooth; for (let i = 0; i < 7; i++) { ctx.fillRect(-32 + i * 9.4, 30.5, 8, 7.2); ctx.fillRect(-32 + i * 9.4, 39.5, 8, 7.4); } ctx.restore();
      ctx.lineWidth = k.lw(ctx, 2.6, 0.8); ctx.strokeStyle = C.ink; ctx.stroke(m); }
    for (const sg of [-1, 1]) k.brush(ctx, [[sg * 34, 38], [sg * 41, 44], [sg * 44, 52]], 3, 0.5); // grimace creases
    // embossed 1 TON
    ctx.save(); ctx.font = '25px Bangers'; ctx.textAlign = 'center';
    ctx.fillStyle = T.deep; ctx.fillText('1 TON', 2, 76); ctx.fillStyle = T.hl; ctx.fillText('1 TON', 0, 74);
    ctx.lineWidth = k.lw(ctx, 1, 0.4); ctx.strokeStyle = C.ink; ctx.strokeText('1 TON', 0, 74); ctx.restore();
  }
  function rope(ctx, from, to, fray) {
    const p = k.tube([from, to], 10);
    k.cel(ctx, p, { fill: T.rope, shade: T.ropeS, hl: '#f6d39a', d: 3.5, lw: 2.4 });
    const d = [to[0] - from[0], to[1] - from[1]], m = Math.hypot(...d);
    ctx.save(); ctx.clip(p); for (let s = 0; s < m; s += 7) { const x = from[0] + d[0] * s / m, y = from[1] + d[1] * s / m; k.line(ctx, [[x - 6, y + 2], [x + 6, y - 5]], 1.1); } ctx.restore();
    if (fray) for (let i = 0; i < 7; i++) { const x = to[0] + (i - 3) * 1.6, y = to[1]; k.line(ctx, [[x, y], [x + (i - 3) * 2.6, y - 10 - (i % 3) * 4]], 1.4, T.ropeS); }
  }

  function solid(ctx, st) {
    const dead = st.dead, front = frontPath();
    if (st.rope) { const c = [E[0] * 0.5, -60 + E[1] * 0.5]; rope(ctx, [c[0], c[1] - 30], [c[0] + 2, -210], false); }
    slab(ctx, front); ring(ctx);
    k.cel(ctx, front, { fill: T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 22, d2: 8, h: 6, lw: 3.6, hatch: k.pxs(ctx) > 0.55, box: [-80, -30, 160, 120],
      inner: c => { if (!dead) { c.save(); c.globalAlpha = 0.35; c.fillStyle = T.hot; c.fill(k.blob(0, 18, 52, 16, 6, 0.06)); c.restore(); } } });
    face(ctx, dead);
  }

  // st.pose: idle (hangs on a fraying rope) | drop (falling) | perch (landed) | snap (cracked in two) | remnant
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'snap' || pose === 'remnant') return broken(ctx, pose === 'remnant');
    if (pose !== 'drop' && st.dust !== false) { // squashed shadow / dust under it when it sits
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(59,29,99,.35)'; ctx.fill(k.ell(6, 88, 92, 11)); ctx.restore();
    }
    solid(ctx, { rope: pose === 'idle', dead: false });
    if (pose === 'idle') { const c = [E[0] * 0.5, -94 + E[1] * 0.5]; rope(ctx, [c[0], c[1]], [c[0] + 1, c[1] - 46], true);
      rope(ctx, [c[0] + 3, c[1] - 62], [c[0] + 3, -230], false); for (let i = 0; i < 6; i++) k.line(ctx, [[c[0] + 3 + (i - 2.5) * 1.6, c[1] - 62], [c[0] + 3 + (i - 2.5) * 3.2, c[1] - 50 + (i % 2) * 3]], 1.4, T.ropeS); }
    if (pose === 'drop' && k.pxs(ctx) > 0.4) for (const x of [-60, -30, 30, 62]) k.brush(ctx, [[x, -150], [x, -60]], 0.5, 3.4);
  }
  function broken(ctx, small) {
    const crack = [[6, -40], [-4, -10], [10, 14], [-6, 40], [8, 62], [0, 96]];
    const half = (sg, rot, dx) => {
      ctx.save(); ctx.translate(dx, 0); ctx.rotate(rot);
      const cl = new Path2D(); cl.moveTo(sg * 300, -300); crack.forEach(([x, y]) => cl.lineTo(x, y)); cl.lineTo(sg * 300, 300); cl.closePath();
      ctx.save(); ctx.clip(cl); solid(ctx, { dead: true }); ctx.restore();
      k.line(ctx, crack, 3.2, C.ink, 1, false); ctx.restore();
    };
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(59,29,99,.32)'; ctx.fill(k.ell(4, 90, 104, 11)); ctx.restore();
    half(-1, -0.16, -18); half(1, 0.14, 20);
    if (!small) for (const [x, y, r, a] of [[-6, 96, 9, 0.4], [16, 100, 7, 1.2], [-92, 70, 6, 0.2], [96, 76, 5, 2], [40, 102, 5, 0.7]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); k.cel(ctx, k.poly([[-r, -r * 0.6], [r * 0.8, -r], [r, r * 0.7], [-r * 0.6, r]]), { fill: T.base, shade: T.shade, d: 3, lw: 2, mr: false }); ctx.restore(); }
  }

  SP.risk = { key: 'risk', no: 4, name: 'THE DEAD WEIGHT', type: 'PUTS THE RISK ON YOU', hue: T.base, colors: T, draw, poses: ['idle', 'drop', 'perch', 'snap', 'remnant'],
    box: [-100, -120, 200, 220], markS: 0.36 };
})();

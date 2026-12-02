// Species 3, CHANGES THE RULES ON YOU: THE SHAPESHIFTER. An ink octopus caught mid colour-change (purple turning
// yellow), goat-like bar pupils under heavy lids, a red pen in one arm and an eraser in another. Local units: ~260 tall.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { base: '#8a52d6', shade: '#5a2f8c', deep: '#3b1d63', hl: '#c9a6f5', yel: '#f8d33a', yelS: '#e0901c', sucker: '#f3e7c9', suckerI: '#f08aa0',
    pen: '#cf2430', penS: '#7a1018', gold: '#f8d33a', eraser: '#f08aa0', band: '#2fb3a8', ink: '#2a1150' };
  const taper = (a, b) => t => a + (b - a) * Math.pow(t, 0.85);

  function arm(ctx, sp, w0, side, o = {}) {
    const w = taper(w0, 2.5), F = k.tubeFrame(sp, w, 10), p = k.tube(sp, w, 10);
    k.cel(ctx, p, { fill: o.fill || T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 7, d2: 3, h: 2.5, lw: 2.8, hatch: k.pxs(ctx) > 0.8, hatchSp: 3.6,
      inner: o.inner });
    if (k.pxs(ctx) < 0.36) return F;
    for (let i = 4; i < F.length - 3; i += 3) { // suckers along one side
      const f = F[i], r = f.r * 0.36; if (r < 1.6) continue;
      const x = f.p[0] + f.n[0] * f.r * 0.62 * side, y = f.p[1] + f.n[1] * f.r * 0.62 * side;
      const s = k.ell(x, y, r, r * 0.8, Math.atan2(f.d[1], f.d[0]));
      ctx.fillStyle = T.sucker; ctx.fill(s); ctx.lineWidth = k.lw(ctx, 1.1, 0.4); ctx.strokeStyle = C.ink; ctx.stroke(s);
      ctx.fillStyle = T.suckerI; ctx.fill(k.ell(x, y, r * 0.42, r * 0.32, Math.atan2(f.d[1], f.d[0])));
    }
    return F;
  }
  function pen(ctx, a, b) { // red fountain pen from cap end a to nib b
    const d = [b[0] - a[0], b[1] - a[1]], m = Math.hypot(...d), u = [d[0] / m, d[1] / m];
    const P = t => [a[0] + d[0] * t, a[1] + d[1] * t];
    k.cel(ctx, k.tube([a, P(0.78)], 13), { fill: T.pen, shade: T.penS, hl: '#ff8a8a', d: 4, h: 2, lw: 2.6 });
    k.cel(ctx, k.tube([P(0.5), P(0.56)], 14), { fill: T.gold, shade: '#c77a12', d: 2.5, lw: 2 });
    const nb = new Path2D(), q = P(0.78), n = [-u[1], u[0]];
    nb.moveTo(q[0] + n[0] * 6, q[1] + n[1] * 6); nb.lineTo(b[0], b[1]); nb.lineTo(q[0] - n[0] * 6, q[1] - n[1] * 6); nb.closePath();
    k.cel(ctx, nb, { fill: T.gold, shade: '#c77a12', d: 3, lw: 2.4 });
    k.line(ctx, [[q[0] + u[0] * 4, q[1] + u[1] * 4], [b[0] - u[0] * 3, b[1] - u[1] * 3]], 1.2);
    ctx.fillStyle = C.red; ctx.fill(k.tube([[b[0], b[1]], [b[0] + 1, b[1] + 7], [b[0], b[1] + 12]], t => 1.5 + 5 * Math.pow(t, 0.7)));
    ctx.lineWidth = k.lw(ctx, 1.2, 0.5); ctx.strokeStyle = C.ink; ctx.stroke(k.tube([[b[0], b[1]], [b[0] + 1, b[1] + 7], [b[0], b[1] + 12]], t => 1.5 + 5 * Math.pow(t, 0.7)));
  }
  function eraser(ctx, x, y, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    k.cel(ctx, k.rrect(-17, -9, 34, 18, 4, 9, 0.5), { fill: T.eraser, shade: '#c23c5c', hl: '#ffd0da', d: 5, lw: 2.6 });
    k.cel(ctx, k.rrect(6, -9, 11, 18, 3, 10, 0.4), { fill: T.band, shade: '#1b7d76', d: 3, lw: 2.2 });
    ctx.restore();
    if (k.pxs(ctx) > 0.6) for (const [dx, dy] of [[-22, 14], [-28, 8], [-18, 20]]) { ctx.fillStyle = T.eraser; ctx.fill(k.circ(x + dx, y + dy, 1.8)); }
  }
  function eye(ctx, x, y, r, sg, shut) {
    k.cel(ctx, k.circ(x, y, r * 1.35), { fill: T.base, shade: T.shade, hl: T.hl, d: r * 0.45, lw: 2.6 });
    const ball = k.circ(x, y, r);
    if (shut) { ctx.fillStyle = T.deep; ctx.fill(ball); k.line(ctx, [[x - r * 0.7, y - r * 0.5], [x + r * 0.7, y + r * 0.5]], 2.6); k.line(ctx, [[x - r * 0.7, y + r * 0.5], [x + r * 0.7, y - r * 0.5]], 2.6); return; }
    k.cel(ctx, ball, { fill: T.yel, shade: T.yelS, d: r * 0.35, lw: 2.2, mr: false,
      inner: c => { c.fillStyle = C.ink; c.fill(k.rrect(x - r * 0.62 + sg * 2, y - r * 0.16 + 2, r * 1.24, r * 0.34, r * 0.17, 4, 0)); } });
    // heavy lid: smug, slanted toward the middle
    const lid = new Path2D(); lid.moveTo(x - r * 1.2, y - r * (sg < 0 ? 0.05 : 0.45)); lid.lineTo(x + r * 1.2, y - r * (sg < 0 ? 0.45 : 0.05)); lid.lineTo(x + r * 1.4, y - r * 1.6); lid.lineTo(x - r * 1.4, y - r * 1.6); lid.closePath();
    ctx.save(); ctx.clip(ball); k.cel(ctx, lid, { fill: T.base, shade: T.shade, d: 3, lw: 2.4, mr: false }); ctx.restore();
    k.spec(ctx, x - r * 0.4, y + r * 0.35, r * 0.17, r * 0.12);
  }
  const mantlePts = [[2, -124], [40, -114], [62, -82], [66, -42], [56, -6], [32, 14], [0, 20], [-32, 14], [-56, -6], [-66, -42], [-60, -84], [-34, -114]];

  // st.pose: idle | perch | write (st.target = [x,y] for the pen nib) | snap (blotted) | remnant
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'snap' || pose === 'remnant') return blot(ctx, pose === 'remnant');
    const big = k.pxs(ctx) > 0.5, mantle = k.smooth(mantlePts, true, 8);
    // morphing echoes: the outline will not hold still
    if (big) { ctx.save(); ctx.setLineDash([10, 7]); ctx.lineWidth = k.lw(ctx, 2.2, 0.8); ctx.strokeStyle = T.hl;
      ctx.stroke(k.smooth(mantlePts.map(([x, y]) => [x * 1.12 + 10, y * 1.06 - 6]), true, 8)); ctx.strokeStyle = C.yellow; ctx.stroke(k.smooth(mantlePts.map(([x, y], i) => [x * 1.2 - 6 + (i % 3) * 3, y * 1.1 - 2]), true, 8)); ctx.restore(); }
    // back arms
    arm(ctx, [[-30, 10], [-64, 46], [-92, 84], [-82, 118], [-60, 116], [-62, 100]], 26, -1);
    arm(ctx, [[28, 10], [60, 52], [98, 80], [120, 66], [112, 50], [100, 58]], 26, 1);
    // pen arm and eraser arm
    const tgt = st.target || [-92, -106];
    const nibArm = pose === 'write' ? [[-40, 0], [-80, -10], [tgt[0] * 0.55 - 30, tgt[1] * 0.4 - 30], [tgt[0] + 18, tgt[1] - 34]] : [[-40, 0], [-80, -8], [-104, -42], [-98, -80], [-84, -96]];
    const nibA = pose === 'write' ? [tgt[0] + 36, tgt[1] - 70] : [-124, -150], nibB = pose === 'write' ? tgt : [-74, -76];
    pen(ctx, nibA, nibB);
    arm(ctx, nibArm, 24, 1);
    const pa = [nibA[0] + (nibB[0] - nibA[0]) * 0.45, nibA[1] + (nibB[1] - nibA[1]) * 0.45]; // arm tip wraps the pen
    arm(ctx, [[pa[0] - 10, pa[1] + 6], [pa[0] - 2, pa[1] - 8], [pa[0] + 10, pa[1] - 2], [pa[0] + 6, pa[1] + 8]], 9, 1);
    arm(ctx, [[40, 0], [80, -8], [104, -44], [100, -80], [88, -98]], 24, -1);
    eraser(ctx, 98, -108, -0.5);
    arm(ctx, [[86, -96], [94, -112], [106, -110], [104, -100]], 8, -1);
    // body
    k.cast(ctx, mantle, 8, 10, 0.3, 6);
    k.cel(ctx, mantle, { fill: T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 22, d2: 8, h: 6, lw: 3.6, hatch: big, box: [-80, -130, 160, 160],
      inner: c => { // the colour change sweeping across
        const bands = [[[18, -126], [52, -104], [40, -70], [70, -60], [70, -20], [44, -40], [30, -80], [10, -100]], [[60, -6], [40, 4], [30, -20], [46, -34], [70, -36]], [[-6, -126], [16, -112], [4, -90], [-14, -106]]];
        for (const b of bands) { const p = k.smooth(b, true, 6); c.fillStyle = T.yel; c.fill(p); c.lineWidth = k.lw(c, 1.6, 0.5); c.strokeStyle = T.yelS; c.stroke(p); }
        if (big) for (const [x, y, r] of [[-8, -70, 5], [-22, -88, 3.5], [8, -56, 4], [-30, -60, 3], [20, -30, 4.5], [-4, -40, 2.6]]) { c.fillStyle = T.yel; c.fill(k.circ(x, y, r)); }
      } });
    eye(ctx, -32, -12, 14, -1, false); eye(ctx, 34, -10, 14, 1, false);
    if (big) { k.line(ctx, [[-14, 6], [0, 10], [16, 4], [22, -2]], 2.4); ctx.fillStyle = C.cream; const f = new Path2D(); f.moveTo(12, 6.2); f.lineTo(17, 3.6); f.lineTo(15.5, 11); f.closePath(); ctx.fill(f); ctx.lineWidth = k.lw(ctx, 1, 0.4); ctx.strokeStyle = C.ink; ctx.stroke(f); }
    // front arms, with ink dripping from the tips
    arm(ctx, [[-12, 14], [-26, 62], [-16, 112], [6, 130], [18, 118], [10, 108]], 24, -1);
    arm(ctx, [[12, 14], [26, 60], [54, 100], [76, 120], [88, 106], [78, 98]], 24, 1);
    if (big) for (const [x, y] of [[-70, 128], [118, 84], [30, 140]]) { ctx.fillStyle = T.ink; const dp = k.tube([[x, y], [x, y + 6], [x, y + 11]], t => 1 + 5 * Math.pow(t, 0.7)); ctx.fill(dp); }
  }
  // exorcised: a flat dried ink blot that cannot change any more, eyes crossed out, the pen snapped
  function blot(ctx, small) {
    const r = k.rng(31), pts = [];
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, rr = (i % 2 ? 62 : 84) * (0.85 + r() * 0.3); pts.push([Math.cos(a) * rr * 1.25, Math.sin(a) * rr * 0.62 + 20]); }
    const p = k.smooth(pts, true, 5);
    k.cel(ctx, p, { fill: small ? '#6d4a96' : T.shade, shade: T.deep, hl: T.base, d: 10, lw: 3.2 });
    for (const [x, y, rr] of [[-120, -20, 7], [118, 52, 9], [96, -30, 5], [-96, 66, 6], [10, 80, 5]]) k.cel(ctx, k.circ(x, y, rr), { fill: T.shade, shade: T.deep, d: 2, lw: 2, mr: false });
    eye(ctx, -26, 8, 12, -1, true); eye(ctx, 26, 8, 12, 1, true);
    if (!small) {
      ctx.save(); ctx.translate(70, 40); ctx.rotate(0.5); pen(ctx, [-30, 0], [0, 0]); ctx.restore();
      ctx.save(); ctx.translate(-80, 56); ctx.rotate(-0.4); k.cel(ctx, k.tube([[0, 0], [26, 0]], 13), { fill: T.pen, shade: T.penS, d: 4, lw: 2.6 }); ctx.restore();
    }
  }

  SP.rules = { key: 'rules', no: 3, name: 'THE SHAPESHIFTER', type: 'CHANGES THE RULES ON YOU', hue: T.base, colors: T, draw, pen,
    poses: ['idle', 'write', 'snap', 'remnant'], box: [-140, -160, 280, 310], markS: 0.27 };
})();

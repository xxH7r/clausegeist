// Species 8, VAGUE ON PURPOSE: THE LURKER. A green fog bank with a broken outline (it will not commit to a shape),
// a wide grin, squinting crescent eyes and wisps that curl into question marks. Local units: about 240 wide.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { base: '#b5e07a', shade: '#74aa42', deep: '#3f6e1f', hl: '#eefbd0', mouth: '#1d3a10', tooth: '#fbf3dc', eye: '#f8d33a' };
  const LOBES = [[-70, 10, 40], [-34, -22, 46], [12, -36, 50], [56, -16, 44], [84, 18, 34], [40, 26, 46], [-12, 30, 48], [-58, 40, 32]];
  const DASH = [16, 5, 5, 5];

  function lobe(ctx, x, y, r, i, o = {}) {
    k.cel(ctx, k.blob(x, y, r, r * 0.9, 20 + i, 0.05, 12), { fill: o.fill || T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: r * 0.42, d2: r * 0.16, h: r * 0.12,
      lw: 2.8, dash: DASH, hatch: k.pxs(ctx) > 0.7, hatchSp: 4.4, box: [x - r, y - r, r * 2, r * 2] });
  }
  // a wisp ending in a question-mark curl
  function qwisp(ctx, x, y, s, flip = 1, alpha = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); ctx.globalAlpha = alpha;
    const sp = [[0, 40], [-4, 22], [2, 8], [14, 0], [22, -12], [18, -26], [6, -32], [-6, -28], [-10, -20]];
    k.cel(ctx, k.tube(sp, t => 11 * (1 - t * 0.7)), { fill: T.base, shade: T.shade, hl: T.hl, d: 4, lw: 2.4, dash: [10, 4], mr: false });
    k.cel(ctx, k.blob(2, 56, 7, 6.5, 3, 0.08, 8), { fill: T.base, shade: T.shade, d: 2.5, lw: 2.2, mr: false });
    ctx.restore();
  }
  function face(ctx, o = {}) {
    const g = o.grinOnly, big = k.pxs(ctx) > 0.45;
    // grin
    const m = k.smooth([[-56, 4], [-30, 14], [0, 18], [30, 14], [58, 2], [44, 26], [20, 40], [-10, 42], [-38, 30]], true, 6);
    ctx.fillStyle = T.mouth; ctx.fill(m);
    if (big) { ctx.save(); ctx.clip(m); ctx.fillStyle = T.tooth; ctx.strokeStyle = C.ink; ctx.lineWidth = k.lw(ctx, 1, 0.4);
      for (let i = 0; i < 13; i++) { const x = -52 + i * 8.6, yt = 4 + Math.sin((i / 12) * Math.PI) * 13, p = new Path2D(); p.moveTo(x - 3.6, yt - 4); p.lineTo(x + 3.6, yt - 4); p.lineTo(x, yt + 7); p.closePath(); ctx.fill(p); ctx.stroke(p); }
      for (let i = 0; i < 9; i++) { const x = -32 + i * 8, yb = 26 + Math.sin((i / 8) * Math.PI) * 15, p = new Path2D(); p.moveTo(x - 3.4, yb + 6); p.lineTo(x + 3.4, yb + 6); p.lineTo(x, yb - 4); p.closePath(); ctx.fill(p); ctx.stroke(p); }
      ctx.restore(); }
    ctx.lineWidth = k.lw(ctx, 2.6, 0.9); ctx.strokeStyle = C.ink; ctx.stroke(m);
    if (g) return;
    // squinting crescent eyes, glowing
    for (const sg of [-1, 1]) {
      const e = new Path2D(); e.moveTo(sg * 14, -22); e.quadraticCurveTo(sg * 30, -38, sg * 46, -22); e.quadraticCurveTo(sg * 30, -30, sg * 14, -22); e.closePath();
      ctx.save(); ctx.shadowColor = T.eye; ctx.shadowBlur = 10 * Math.min(1.5, k.pxs(ctx)) * devicePixelRatio; ctx.fillStyle = T.eye; ctx.fill(e); ctx.restore();
      ctx.lineWidth = k.lw(ctx, 2.2, 0.8); ctx.strokeStyle = C.ink; ctx.stroke(e);
    }
  }

  // st.pose: idle | perch | snap (blown apart, the grin last to go) | remnant (one small puff)
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'snap') {
      const r = k.rng(8);
      for (let i = 0; i < 9; i++) { const a = -0.6 + i * 0.16, d = 70 + r() * 70; lobe(ctx, Math.cos(a) * d + 30, Math.sin(a) * d * 0.8 - 10, 10 + r() * 14, i); }
      ctx.save(); ctx.globalAlpha = 0.85; face(ctx, { grinOnly: true }); ctx.restore();
      if (k.pxs(ctx) > 0.4) for (const y of [-40, -10, 20, 50]) k.brush(ctx, [[-130, y], [-60, y - 4], [-20, y - 2]], 0.4, 3);
      return;
    }
    if (pose === 'remnant') { lobe(ctx, 0, 0, 30, 1); lobe(ctx, 28, 10, 20, 2); ctx.save(); ctx.translate(6, 4); ctx.scale(0.42, 0.42); face(ctx, { grinOnly: true }); ctx.restore(); return; }
    cloud(ctx);
    face(ctx);
  }
  // one vapour body: a union of lobes with a single broken outer outline, a thin translucent halo and low fog streaks
  // outer outline of a union of circles, traced as one polygon by casting rays from the middle
  function unionPts(lobes, grow = 1, n = 260) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, u = [Math.cos(a), Math.sin(a) / 0.9]; const um = Math.hypot(...u), v = [u[0] / um, u[1] / um];
      let best = 0;
      for (const [cx, cy, r] of lobes) { const c = [cx, cy / 0.9], b = c[0] * v[0] + c[1] * v[1], disc = b * b - (c[0] * c[0] + c[1] * c[1]) + (r * grow) * (r * grow); if (disc >= 0) best = Math.max(best, b + Math.sqrt(disc)); }
      out.push([v[0] * best, v[1] * best * 0.9]);
    }
    return out;
  }
  function cloud(ctx) {
    const big = k.pxs(ctx) > 0.45, U = k.poly(unionPts(LOBES));
    // low streaks of fog the body trails along the page
    const streaks = [[[-128, 60], [-70, 56], [-10, 64], [50, 58], [112, 64]], [[-90, 78], [-30, 74], [30, 82], [80, 76]]];
    streaks.forEach((sp, i) => { ctx.save(); ctx.globalAlpha = 0.85 - i * 0.25; k.cel(ctx, k.tube(sp, t => (16 - i * 4) * Math.sin(Math.PI * Math.min(1, Math.max(0, t)) ) + 2), { fill: T.base, shade: T.shade, hl: T.hl, d: 5, lw: 2.2, dash: [18, 6, 4, 6], mr: false }); ctx.restore(); });
    if (big) { ctx.save(); ctx.globalAlpha = 0.32; ctx.fillStyle = T.hl; ctx.fill(k.poly(unionPts(LOBES, 1.16))); ctx.restore(); }
    qwisp(ctx, 92, -56, 0.9, -1);
    ctx.save(); ctx.lineWidth = k.lw(ctx, 3.4, 1.1); ctx.strokeStyle = C.ink; ctx.setLineDash([20, 6, 5, 6]); ctx.lineJoin = 'round'; ctx.stroke(U); ctx.restore();
    k.cel(ctx, U, { fill: T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 22, d2: 8, h: 6, lw: 0, hatch: big, hatchSp: 4.6, box: [-120, -100, 240, 190] });
    ctx.save(); ctx.lineWidth = k.lw(ctx, 3.4, 1.1); ctx.strokeStyle = C.ink; ctx.setLineDash([20, 6, 5, 6]); ctx.lineJoin = 'round'; ctx.stroke(U); ctx.restore();
  }

  SP.vague = { key: 'vague', no: 8, name: 'THE LURKER', type: 'VAGUE ON PURPOSE', hue: T.base, colors: T, draw, lobe, qwisp, poses: ['idle', 'perch', 'snap', 'remnant'],
    box: [-130, -90, 260, 170], markS: 0.36 };
})();

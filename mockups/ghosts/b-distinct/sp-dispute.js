// Species 6, DISPUTES STACKED AGAINST YOU: THE HANGING JUDGE. A faceless judge: a full-bottomed wig around a black
// void with two red pinpoint eyes, a red robe with white bands, and a gavel held by an empty sleeve. Local units: ~290 tall.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { wig: '#ece4f2', wigS: '#a993c9', wigD: '#6c5794', hl: '#ffffff', robe: '#cf2430', robeS: '#7a1018', robeD: '#4a0710', robeH: '#f2626a',
    band: '#fbf3dc', wood: '#c46a2c', woodS: '#7a3a12', woodH: '#f0a060', brass: '#f8d33a', eye: '#ff3b30', wisp: '#b59cdb' };

  function curl(ctx, x, y, rx, ry, rot = 0) {
    const p = k.ell(x, y, rx, ry, rot);
    k.cel(ctx, p, { fill: T.wig, shade: T.wigS, hl: T.hl, d: ry * 0.7, h: ry * 0.25, lw: 2.2, mr: false, lwMin: 0.6 });
    if (k.pxs(ctx) > 0.7) k.line(ctx, [[x - rx * 0.45, y - ry * 0.1], [x - rx * 0.05, y + ry * 0.3], [x + rx * 0.4, y - ry * 0.05]], 1.3, T.wigD, 0.4);
  }
  function wig(ctx, tilt = 0) {
    ctx.save(); ctx.translate(0, -60); ctx.rotate(tilt); ctx.translate(0, 60);
    // lappets: columns of sausage curls hanging down both sides, bottom rows first
    for (let row = 5; row >= 0; row--) for (const sg of [-1, 1]) {
      const y = -54 + row * 15, sw = 1 + row * 0.04;
      curl(ctx, sg * 58 * sw, y + 4, 15, 9, sg * 0.12); curl(ctx, sg * 38 * sw, y, 14, 8.5, sg * 0.08);
    }
    // crown
    const crown = k.smooth([[-50, -62], [-46, -96], [-24, -118], [0, -124], [24, -118], [46, -96], [50, -62], [30, -70], [0, -74], [-30, -70]], true, 6);
    k.cel(ctx, crown, { fill: T.wig, shade: T.wigS, deep: T.wigD, hl: T.hl, d: 14, h: 4, lw: 3, hatch: k.pxs(ctx) > 0.8, box: [-60, -130, 120, 70] });
    for (const [x, y] of [[-30, -104], [-8, -112], [16, -110], [34, -96], [-40, -84], [-16, -92], [10, -94], [38, -78]]) curl(ctx, x, y, 11, 7, 0.1);
    ctx.restore();
  }
  function gavel(ctx, x, y, ang, broken) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    // handle runs from 0 (in the sleeve) to -78; the head sits across the end
    k.cel(ctx, k.tube([[0, 6], [0, broken ? -36 : -78]], 9), { fill: T.wood, shade: T.woodS, hl: T.woodH, d: 3.5, lw: 2.4 });
    if (broken) { k.line(ctx, [[-4.5, -36], [-1, -41], [1.5, -36], [4.5, -40]], 2); ctx.restore(); return; }
    const head = k.rrect(-34, -100, 68, 30, 9, 4, 0.4);
    k.cel(ctx, head, { fill: T.wood, shade: T.woodS, deep: '#4a2008', hl: T.woodH, d: 9, h: 3, lw: 3, hatch: k.pxs(ctx) > 0.8, box: [-40, -104, 80, 40] });
    for (const bx of [-22, 18]) k.cel(ctx, k.rrect(bx, -101, 6, 32, 2, 7, 0.2), { fill: T.brass, shade: '#c77a12', d: 2, lw: 1.8, mr: false });
    k.cel(ctx, k.ell(-34, -85, 6, 15), { fill: T.woodH, shade: T.wood, d: 3, lw: 2.2, mr: false });
    ctx.restore();
  }
  function head(x) { return x; }
  function face(ctx, dead) {
    const v = k.ell(0, -48, 25, 31); ctx.fillStyle = C.ink; ctx.fill(v);
    if (dead) return;
    for (const sg of [-1, 1]) {
      const e = k.ell(sg * 10, -52, 5.2, 2.6, sg * 0.35);
      ctx.save(); ctx.shadowColor = T.eye; ctx.shadowBlur = 10 * Math.min(1.5, k.pxs(ctx)) * devicePixelRatio; ctx.fillStyle = T.eye; ctx.fill(e); ctx.restore();
      ctx.fillStyle = C.yellow; ctx.fill(k.circ(sg * 10, -52, 1.3));
    }
  }
  function robe(ctx, sag = 0) {
    const r = k.rng(4), hem = [];
    for (let i = 0; i <= 10; i++) { const x = 92 - i * 18.4; hem.push([x, 128 + (i % 2 ? 18 : -2) + r() * 6 - sag]); }
    const body = k.smooth([[-56, -16], [-20, -6], [20, -6], [56, -16], [78, 26], [90, 90], [96, 126], ...hem, [-96, 126], [-90, 90], [-78, 26]], true, 4);
    // ghostly wisps where the robe has no legs
    if (k.pxs(ctx) > 0.4) for (const [sp, w] of [[[[-60, 136], [-70, 160], [-56, 178]], 14], [[[10, 146], [4, 170], [16, 190]], 16], [[[66, 138], [80, 160], [70, 176]], 12]]) {
      ctx.save(); ctx.globalAlpha = 0.85; k.cel(ctx, k.tube(sp, t => w * (1 - t) + 1), { fill: T.wisp, shade: '#7d5bb8', d: 4, lw: 2, mr: false }); ctx.restore(); }
    k.cel(ctx, body, { fill: T.robe, shade: T.robeS, deep: T.robeD, hl: T.robeH, d: 26, d2: 10, h: 6, lw: 3.6, hatch: k.pxs(ctx) > 0.55, box: [-100, -20, 200, 180],
      inner: c => { for (const f of [[[-30, 20], [-40, 80], [-36, 130]], [[24, 24], [30, 84], [26, 136]], [[60, 40], [70, 100]]]) k.line(c, f, 2.2, T.robeS); } });
    // bands at the throat
    for (const sg of [-1, 1]) k.cel(ctx, k.poly([[sg * 1, -12], [sg * 13, -12], [sg * 15, 30], [sg * 3, 32]]), { fill: T.band, shade: '#e6d2a2', d: 3, lw: 2.2, mr: false });
  }
  function sleeve(ctx, from, to, w) {
    k.cel(ctx, k.tube([from, [(from[0] + to[0]) / 2 - 6, (from[1] + to[1]) / 2], to], t => w * (1 - t * 0.2)), { fill: T.robe, shade: T.robeS, hl: T.robeH, d: 10, h: 3, lw: 3.2 });
    const d = [to[0] - from[0], to[1] - from[1]], m = Math.hypot(...d), u = [d[0] / m, d[1] / m], n = [-u[1], u[0]];
    const cuff = k.ell(to[0], to[1], w * 0.5, w * 0.24, Math.atan2(n[1], n[0]));
    k.cel(ctx, k.ell(to[0], to[1], w * 0.56, w * 0.3, Math.atan2(n[1], n[0])), { fill: T.band, shade: '#e6d2a2', d: 3, lw: 2.4, mr: false });
    ctx.fillStyle = C.ink; ctx.fill(cuff); // empty: no hand inside
  }

  // st.pose: idle (gavel raised) | bang (gavel down at the right of the body) | perch | snap (gavel broken, wig falling) | remnant
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'remnant') return heap(ctx);
    const snap = pose === 'snap', bang = pose === 'bang';
    sleeve(ctx, [52, -8], [76, 70], 26); // hanging arm
    robe(ctx);
    if (snap) { // the wig lifts off: nobody is inside
      ctx.fillStyle = C.ink; ctx.fill(k.ell(0, -40, 22, 24));
      ctx.save(); ctx.translate(16, -30); ctx.rotate(0.35); wig(ctx); ctx.restore();
      sleeve(ctx, [-50, -8], [-92, -40], 30); gavel(ctx, -94, -44, -0.9, true);
      ctx.save(); ctx.translate(-150, -170); ctx.rotate(-1.2); gavel(ctx, 0, 70, 0, false); ctx.restore();
      return;
    }
    wig(ctx); face(ctx, false);
    if (bang) { sleeve(ctx, [-50, -8], [-96, 40], 30); gavel(ctx, -98, 46, -2.0, false); }
    else { sleeve(ctx, [-50, -8], [-92, -54], 30); gavel(ctx, -94, -58, -0.35, false); }
  }
  function heap(ctx) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(59,29,99,.3)'; ctx.fill(k.ell(0, 40, 104, 12)); ctx.restore();
    const cloth = k.smooth([[-96, 40], [-70, 6], [-30, 14], [0, -6], [36, 10], [76, 0], [100, 38], [40, 46], [-30, 46]], true, 5);
    k.cel(ctx, cloth, { fill: T.robe, shade: T.robeS, hl: T.robeH, d: 12, lw: 3.2 });
    ctx.save(); ctx.translate(-6, 74); ctx.scale(0.8, 0.8); ctx.rotate(-0.2); wig(ctx); ctx.restore();
    gavel(ctx, 70, 30, 1.4, true);
  }

  SP.dispute = { key: 'dispute', no: 6, name: 'THE HANGING JUDGE', type: 'DISPUTES STACKED AGAINST YOU', hue: T.robe, colors: T, draw, gavel,
    poses: ['idle', 'bang', 'snap', 'remnant'], box: [-150, -140, 260, 330], markS: 0.27 };
})();

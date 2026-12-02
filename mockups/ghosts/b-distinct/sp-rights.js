// Species 5, TAKES YOUR RIGHTS: THE SOUL SNATCHER. A long skeletal hand with black talons reaching out of a tattered
// shroud sleeve; it pinches words off the page. Local units: hand reaching left, about 260 wide.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { bone: '#f3e7c9', boneS: '#b9a1d8', boneD: '#7d62a8', hl: '#fffaf0', claw: '#16110f', sleeve: '#3b1d63', sleeveS: '#24103f', sleeveH: '#6b45a8',
    wisp: '#c9a6f5', gold: '#f8d33a', gem: '#cf2430' };
  // finger joint chains [knuckle, mid, end, tip] for each pose
  const POSES = {
    idle: { // clawed, reaching up-left
      thumb: [[-2, 34], [-28, 40], [-50, 34], [-64, 22]],
      index: [[-12, 6], [-44, -10], [-66, -26], [-80, -18]],
      middle: [[-2, -6], [-30, -34], [-52, -54], [-70, -54]],
      ring: [[12, -12], [-4, -46], [-18, -70], [-36, -78]],
      pinky: [[26, -10], [22, -40], [12, -60], [-2, -70]] },
    grab: { // pinching with thumb and index
      thumb: [[-2, 34], [-30, 36], [-54, 26], [-72, 12]],
      index: [[-12, 6], [-44, -4], [-66, 2], [-74, 10]],
      middle: [[-2, -6], [-32, -22], [-52, -14], [-58, -2]],
      ring: [[12, -12], [-8, -32], [-28, -28], [-34, -16]],
      pinky: [[26, -10], [16, -34], [0, -36], [-6, -26]] },
    open: { // flung open
      thumb: [[-2, 34], [-26, 52], [-46, 66], [-62, 82]],
      index: [[-12, 6], [-48, 0], [-76, -2], [-102, -4]],
      middle: [[-2, -6], [-36, -30], [-62, -46], [-86, -60]],
      ring: [[12, -12], [-2, -50], [-14, -78], [-24, -104]],
      pinky: [[26, -10], [30, -44], [30, -70], [30, -94]] }
  };
  const ORDER = ['pinky', 'ring', 'middle', 'index', 'thumb'];
  const W = { thumb: 13, index: 12, middle: 12.5, ring: 11.5, pinky: 10 };

  function bone(ctx, a, b, w, o = {}) {
    const p = k.tube([a, b], t => w * (0.5 + 0.62 * Math.pow(Math.abs(2 * t - 1), 2.4)), 4);
    k.cel(ctx, p, { fill: T.bone, shade: T.boneS, deep: T.boneD, hl: T.hl, d: w * 0.42, d2: w * 0.16, h: w * 0.14, lw: 2.6, hatch: k.pxs(ctx) > 0.9, hatchSp: 3.2, mr: false, ...o });
  }
  function claw(ctx, a, b, len) {
    const d = [b[0] - a[0], b[1] - a[1]], m = Math.hypot(...d), u = [d[0] / m, d[1] / m], n = [-u[1], u[0]];
    const tip = [b[0] + u[0] * len + n[0] * len * 0.45, b[1] + u[1] * len + n[1] * len * 0.45];
    const p = k.tube([b, [b[0] + u[0] * len * 0.6 + n[0] * len * 0.1, b[1] + u[1] * len * 0.6 + n[1] * len * 0.1], tip], t => 7.5 * (1 - t) + 0.3, 6);
    ctx.fillStyle = T.claw; ctx.fill(p); ctx.lineWidth = k.lw(ctx, 1.4, 0.5); ctx.strokeStyle = C.ink; ctx.stroke(p);
    if (k.pxs(ctx) > 0.6) k.line(ctx, [[b[0] + u[0] * len * 0.2 - n[0] * 1.5, b[1] + u[1] * len * 0.2 - n[1] * 1.5], [b[0] + u[0] * len * 0.62, b[1] + u[1] * len * 0.62]], 1.4, C.red, 0.4);
  }
  function sleeve(ctx, front) {
    const oc = [98, 80], ang = -0.85, ca = Math.cos(ang), sa = Math.sin(ang);
    const rim = n => [...Array(n)].map((_, i) => { const t = i / n * Math.PI * 2; return [oc[0] + Math.cos(t) * 40 * ca - Math.sin(t) * 17 * sa, oc[1] + Math.cos(t) * 40 * sa + Math.sin(t) * 17 * ca]; });
    if (!front) {
      // ectoplasm trailing from the shroud
      for (const [sp, w] of [[[[150, 40], [188, 22], [214, 40], [244, 18]], 18], [[[156, 128], [196, 142], [226, 124], [256, 136]], 15]]) {
        ctx.save(); ctx.globalAlpha = 0.92; k.cel(ctx, k.tube(sp, t => w * (1 - t) + 1), { fill: T.wisp, shade: T.sleeveH, d: 4, lw: 2, mr: false }); ctx.restore(); }
      // the sleeve: a cloth tube running back from the cuff, its far end ragged
      const cloth = k.poly([[64, 58], [96, 34], [126, 50], [168, 38], [186, 54], [210, 50], [222, 74], [206, 88], [224, 104], [204, 118], [214, 140], [180, 136], [160, 150], [136, 132], [114, 126]]);
      k.cel(ctx, cloth, { fill: T.sleeve, shade: T.sleeveS, hl: T.sleeveH, d: 16, h: 5, lw: 3.2 });
      if (k.pxs(ctx) > 0.5) for (const f of [[[118, 56], [160, 66], [200, 70]], [[124, 112], [164, 110], [198, 102]], [[132, 84], [176, 88]]]) k.line(ctx, f, 2, C.ink);
      const hole = k.smooth(rim(16), true, 4); ctx.fillStyle = C.ink; ctx.fill(hole);
    } else { // ragged rim of the cuff, drawn over the bones' roots
      const r = k.rng(12), pts = rim(26), lower = [];
      for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i], t = i / pts.length * Math.PI * 2; if (Math.sin(t) < -0.1) continue; lower.push([x, y]); }
      // lower half of the rim (the near lip) as a cloth band with tatters
      const band = [], tat = [];
      for (let i = 0; i < 13; i++) { const t = Math.PI * 0.05 + i / 12 * Math.PI * 0.9; const x = oc[0] + Math.cos(t) * 40 * ca - Math.sin(t) * 17 * sa, y = oc[1] + Math.cos(t) * 40 * sa + Math.sin(t) * 17 * ca; band.push([x, y]);
        const L2 = i % 2 ? 6 : 14 + r() * 8; tat.push([x + ca * 0 - sa * -L2 * 0.2 + 6, y + L2]); }
      const lip = k.poly([...band, ...tat.reverse()]);
      k.cel(ctx, lip, { fill: T.sleeve, shade: T.sleeveS, hl: T.sleeveH, d: 5, h: 2.5, lw: 2.6 });
    }
  }
  function hand(ctx, pose, o = {}) {
    const P = POSES[pose] || POSES.idle, big = k.pxs(ctx) > 0.5, jitter = o.scatter ? k.rng(9) : null;
    const J = (pt, i) => jitter ? [pt[0] + (jitter() - 0.5) * o.scatter * (i + 1), pt[1] + (jitter() - 0.5) * o.scatter * (i + 1)] : pt;
    sleeve(ctx, false);
    bone(ctx, [92, 82], [40, 40], 15); bone(ctx, [100, 66], [48, 28], 13); // forearm
    for (const [x, y, r] of [[34, 26, 9], [44, 18, 8], [30, 40, 8], [44, 34, 8.5], [22, 22, 7.5], [36, 8, 7]]) k.cel(ctx, k.blob(x, y, r, r * 0.86, x + y, 0.08, 9), { fill: T.bone, shade: T.boneS, hl: T.hl, d: r * 0.5, h: 1.6, lw: 2.2, mr: false });
    for (const f of ORDER) { // metacarpals then phalanges, back to front
      const ch = P[f].map(J), w = W[f], base = f === 'thumb' ? [24, 38] : [32, 18 + (ORDER.indexOf(f) - 1.5) * 4];
      bone(ctx, base, ch[0], w + 1.5);
      for (let i = 0; i < 3; i++) bone(ctx, ch[i], ch[i + 1], w * (1 - i * 0.14));
      if (big) for (let i = 1; i < 3; i++) k.cel(ctx, k.ell(ch[i][0], ch[i][1], w * 0.36, w * 0.3), { fill: T.bone, shade: T.boneS, hl: T.hl, d: w * 0.16, h: 1, lw: 1.6, mr: false });
      claw(ctx, ch[2], ch[3], f === 'thumb' ? 16 : 19);
      if (f === 'middle' && !o.scatter) { // signet ring with a red stone
        const m = [(ch[0][0] + ch[1][0]) / 2, (ch[0][1] + ch[1][1]) / 2], a = Math.atan2(ch[1][1] - ch[0][1], ch[1][0] - ch[0][0]);
        ctx.save(); ctx.translate(...m); ctx.rotate(a); k.cel(ctx, k.rrect(-3.5, -9, 7, 18, 3, 3, 0.2), { fill: T.gold, shade: '#c77a12', d: 2, lw: 1.8, mr: false });
        k.cel(ctx, k.circ(0, -8, 4.2), { fill: T.gem, shade: '#7a1018', hl: '#ff8a8a', d: 1.6, lw: 1.6, mr: false }); ctx.restore();
      }
    }
    sleeve(ctx, true);
  }
  // a scrap of paper with words on it, held or flying
  // text: a string or an array of lines (the words it copied off the page)
  function scrap(ctx, x, y, rot, text, w = 120) {
    const lines = Array.isArray(text) ? text : text ? [text] : [], hh = Math.max(10, lines.length * 6.5 + 4);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const p = k.smooth([[-w / 2, -hh], [0, -hh - 3], [w / 2, -hh + 1], [w / 2 + 2, hh - 1], [0, hh + 2], [-w / 2 - 1, hh]], true, 4);
    k.cel(ctx, p, { fill: '#fbf3dc', shade: '#e6d2a2', d: 4, lw: 2, mr: false });
    if (lines.length) { ctx.font = "italic 11px 'Libre Caslon Text'"; ctx.textAlign = 'center'; ctx.fillStyle = C.ink; lines.forEach((t, i) => ctx.fillText(t, 0, 4 + (i - (lines.length - 1) / 2) * 13)); ctx.textAlign = 'left'; }
    else { for (let i = 0; i < 2; i++) k.line(ctx, [[-w / 2 + 10, -2 + i * 7], [w / 2 - 14 - i * 20, -2 + i * 7]], 2, '#7b6a8e', 0.5, false); }
    ctx.restore();
  }

  // st.pose: idle | grab | perch (grab, holding a scrap) | snap (flung open, bones flying) | remnant (a pile of bones)
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle';
    if (pose === 'remnant') return pile(ctx);
    if (pose === 'grab' || pose === 'perch') { hand(ctx, 'grab'); if (st.scrap !== false) scrap(ctx, -82, 16, -0.25, st.text || null, 70); return; }
    if (pose === 'snap') return hand(ctx, 'open', { scatter: 16 });
    hand(ctx, 'idle');
  }
  function pile(ctx) {
    const r = k.rng(5);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(59,29,99,.3)'; ctx.fill(k.ell(0, 26, 80, 10)); ctx.restore();
    for (let i = 0; i < 11; i++) { const x = (r() - 0.5) * 120, y = 12 + r() * 14, a = (r() - 0.5) * 2.4, l = 16 + r() * 18; bone(ctx, [x - Math.cos(a) * l / 2, y - Math.sin(a) * l / 2], [x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2], 9); }
    claw(ctx, [30, 6], [40, 10], 15); claw(ctx, [-44, 10], [-36, 18], 14);
  }

  SP.rights = { key: 'rights', no: 5, name: 'THE SOUL SNATCHER', type: 'TAKES YOUR RIGHTS', hue: T.bone, colors: T, draw, scrap, poses: ['idle', 'grab', 'snap', 'remnant'],
    box: [-130, -110, 360, 260], markS: 0.3 };
})();

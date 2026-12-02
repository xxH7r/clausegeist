// Species 1, LOCKS YOU IN: THE CHAIN WRAITH, a living padlock. Jack-o-lantern cut-out eyes, a keyhole mouth on a
// brass plate, chains for arms. Local units: about 260 tall, origin near the body centre.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { base: '#2fb3a8', shade: '#1b7d76', deep: '#0e4e4a', hl: '#a3eadf', top: '#6fd8cc', side: '#12524e',
    steel: '#d9d3ec', steelS: '#8576b4', steelD: '#4b3f78', brass: '#f8d33a', brassS: '#c77a12', glow: '#f8d33a' };
  const E = [17, -11]; // extrusion toward the back (we see the top face and the right side)

  // one chain link: face-on ring or edge-on bar
  function link(ctx, x, y, a, face, s = 1, broken = false) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    if (face) {
      const p = new Path2D(); p.ellipse(0, 0, 12, 7.5, 0, 0, Math.PI * 2); p.ellipse(0, 0, 6.5, 2.6, 0, 0, Math.PI * 2, true);
      if (broken) { ctx.beginPath(); ctx.rect(-14, -10, 22, 20); ctx.clip(); }
      k.cel(ctx, p, { fill: T.steel, shade: T.steelS, hl: '#fff', d: 3.2, h: 1.6, lw: 2, lwMin: 0.7, mr: false });
    } else {
      const p = k.rrect(-12.5, -2.6, 25, 5.2, 2.6, 7, 0);
      k.cel(ctx, p, { fill: T.steel, shade: T.steelS, d: 2.2, lw: 2, lwMin: 0.7, mr: false });
    }
    ctx.restore();
  }
  // a chain along a smooth path; `skip` drops links (a broken chain), `from` starts mid-way
  function chain(ctx, pts, o = {}) {
    const S = k.resample(k.spline(pts, 12), o.step || 15.5), n = S.length, cut = o.cut ?? -1;
    for (const pass of [0, 1]) for (let i = 0; i < n; i++) {
      if (i === cut) continue;
      const face = i % 2 === 0; if ((pass === 0) === face) continue;
      const [x, y, a] = S[i]; link(ctx, x, y, a, face, o.s || 1, i === n - 1 && o.brokenEnd);
    }
    return S;
  }

  function shackle(ctx, open) {
    ctx.save(); ctx.translate(E[0] * 0.5, E[1] * 0.5);
    if (open) { ctx.translate(0, -30); ctx.translate(36, -16); ctx.rotate(-0.42); ctx.translate(-36, 16); }
    const sp = [[-36, -4], [-36, -52], [-30, -78], [-12, -93], [12, -93], [30, -78], [36, -52], [36, open ? 2 : -4]];
    const p = k.tube(sp, 20, 10);
    k.cel(ctx, p, { fill: T.steel, shade: T.steelS, deep: T.steelD, hl: '#fff', d: 7, h: 3, lw: 3, hatch: true, hatchSp: 3.6 });
    k.line(ctx, [[-29, -40], [-29, -60], [-22, -80], [-8, -88]], 2.6, '#fff', 0.6); // glint
    ctx.restore();
  }

  // stack the front face back along E: a solid slab with a lighter top face
  function slab(ctx, front) {
    const n = 12, Q = [44, -20];
    ctx.save(); ctx.lineJoin = 'round';
    ctx.lineWidth = k.lw(ctx, 7, 2.2); ctx.strokeStyle = C.ink;
    for (let i = 0; i <= n; i++) ctx.stroke(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.fillStyle = T.side; for (let i = 0; i <= n; i++) ctx.fill(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.save(); const nu = [-11, -17]; ctx.beginPath();
    ctx.moveTo(Q[0] - E[0] * 9, Q[1] - E[1] * 9); ctx.lineTo(Q[0] + E[0] * 9, Q[1] + E[1] * 9); ctx.lineTo(Q[0] + E[0] * 9 + nu[0] * 40, Q[1] + E[1] * 9 + nu[1] * 40); ctx.lineTo(Q[0] - E[0] * 9 + nu[0] * 40, Q[1] - E[1] * 9 + nu[1] * 40); ctx.clip();
    ctx.fillStyle = T.top; for (let i = 0; i <= n; i++) ctx.fill(k.shifted(front, E[0] * i / n, E[1] * i / n));
    ctx.restore();
    k.line(ctx, [[Q[0] + 6, Q[1] + 1], [Q[0] + 6 + E[0], Q[1] + 1 + E[1]]], 2.4, C.ink, 0.8, false);
    ctx.restore();
  }

  function face(ctx, st) {
    const dead = st.dead, big = k.pxs(ctx) > 0.6;
    // brows
    if (!dead) for (const sg of [-1, 1]) k.brush(ctx, [[sg * 50, -6], [sg * 30, -1], [sg * 11, 6]], 3.5, 6.5);
    // eye cut-outs
    for (const sg of [-1, 1]) {
      const cut = k.smooth([[sg * 45, 3], [sg * 13, 12], [sg * 17, 26], [sg * 40, 22]], true, 4);
      ctx.fillStyle = C.ink; ctx.fill(cut);
      if (!dead) {
        const g = k.smooth([[sg * 42, 6.5], [sg * 16, 14.5], [sg * 19, 24], [sg * 38.5, 20.5]], true, 4);
        ctx.save(); ctx.shadowColor = T.glow; ctx.shadowBlur = 12 * Math.min(1.5, k.pxs(ctx)) * devicePixelRatio; ctx.fillStyle = T.brass; ctx.fill(g); ctx.restore();
        ctx.save(); ctx.clip(g); ctx.fillStyle = C.orange; ctx.fillRect(sg * 50 - (sg < 0 ? 0 : 0), 18, sg * 0 + 100, 20); ctx.fillRect(-60, 18.5, 120, 20); ctx.restore();
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(sg * 25 + (st.look || 0) * 4, 16.5, 3.4, 0, 7); ctx.fill();
      } else {
        ctx.fillStyle = T.deep; ctx.fill(k.smooth([[sg * 41, 6], [sg * 16, 14], [sg * 19, 22.5], [sg * 37, 19.5]], true, 4));
      }
    }
    // brass plate with the keyhole mouth
    const plate = k.blob(0, 55, 20, 26, 11, 0.03, 12);
    k.cel(ctx, plate, { fill: T.brass, shade: T.brassS, hl: '#fff3a8', d: 5, lw: 2.6 });
    const g = st.gasp ? 1.3 : 1, hole = new Path2D();
    hole.arc(0, 47, 9.5 * g, Math.PI * 0.72, Math.PI * 2.28); hole.lineTo(10 * g, 72); hole.lineTo(-10 * g, 72); hole.closePath();
    ctx.fillStyle = C.ink; ctx.fill(hole);
    if (!dead) { ctx.save(); ctx.clip(hole); ctx.fillStyle = C.red; ctx.fillRect(-14, 63, 28, 12); ctx.fillStyle = C.orange; ctx.fill(k.ell(0, 72, 7, 4)); ctx.restore(); }
    if (big) { // fangs
      ctx.fillStyle = C.cream; ctx.strokeStyle = C.ink; ctx.lineWidth = k.lw(ctx, 1.1, 0.5);
      for (const a of [-2.35, -1.95, -1.19, -0.79]) { const x = Math.cos(a) * 9.5 * g, y = 47 + Math.sin(a) * 9.5 * g, p = new Path2D(); p.moveTo(x - 2.6, y - 0.6); p.lineTo(x + 2.6, y + 0.6); p.lineTo(x * 0.55, y + 5.2); p.closePath(); ctx.fill(p); ctx.stroke(p); }
      for (const sg of [-1, 1]) { const p = new Path2D(); p.moveTo(sg * 8.5 * g, 72); p.lineTo(sg * 4 * g, 72); p.lineTo(sg * 6.5 * g, 66); p.closePath(); ctx.fill(p); ctx.stroke(p); }
    }
    for (const [x, y] of [[-47, -8], [47, -8], [-47, 68], [47, 68]]) k.cel(ctx, k.circ(x, y, 4.2), { fill: T.steel, shade: T.steelS, d: 1.8, lw: 1.6, lwMin: 0.6, mr: false });
    if (big) { // scuffs
      for (const [x, y, a] of [[-54, 30, 0.5], [-52, 40, 0.5], [50, 46, 0.6], [53, 52, 0.6], [-30, 76, -0.2]]) k.brush(ctx, [[x, y], [x + Math.cos(a) * 7, y + Math.sin(a) * 7]], 1.4, 0.2);
    }
  }

  // st: { pose: 'idle' | 'perch' | 'snap' | 'remnant', chains: bool }
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle', open = pose === 'snap' || pose === 'remnant', dead = open;
    ctx.save();
    if (pose === 'remnant') { ctx.translate(0, 30); ctx.rotate(0.38); }
    if (st.chains !== false && pose === 'idle') {
      chain(ctx, [[-22, -96], [-62, -84], [-90, -40], [-96, 20], [-84, 80], [-104, 136], [-126, 156]]);
      chain(ctx, [[22, -98], [66, -78], [98, -30], [106, 34], [96, 92], [116, 140], [104, 172]], { brokenEnd: true });
    }
    if (pose === 'perch' && st.chains !== false) chain(ctx, [[0, -98], [4, -130], [-2, -170]]);
    shackle(ctx, open);
    if (pose === 'perch' && st.chains !== false) link(ctx, E[0] * 0.5, -100 + E[1] * 0.5, 1.57, true);
    const front = k.rrect(-60, -20, 120, 100, 20, 5, 1.2);
    slab(ctx, front);
    k.cel(ctx, front, { fill: T.base, shade: T.shade, deep: T.deep, hl: T.hl, d: 22, d2: 8, h: 5, lw: 3.4, hatch: true, box: [-70, -30, 140, 120],
      inner: c => {
        // the glow of the eyes lights the face from inside; the brow throws a shadow band above them
        if (!dead) { c.save(); c.globalAlpha = 0.55; c.fillStyle = '#7fe0c8'; c.fill(k.blob(-27, 18, 30, 17, 3, 0.05)); c.fill(k.blob(27, 18, 30, 17, 4, 0.05)); c.restore(); }
        c.fillStyle = T.shade; c.fill(k.smooth([[-62, -22], [62, -22], [62, -2], [20, 6], [0, 10], [-20, 6], [-62, -2]], true, 4));
        // rust tears running down from the eyes and the plate
        if (k.pxs(c) > 0.45) for (const [x, y, l] of [[-34, 26, 26], [-20, 27, 14], [33, 26, 34], [12, 80, 10], [-9, 81, 16]]) {
          k.brush(c, [[x, y], [x + 0.6, y + l * 0.5], [x - 0.4, y + l]], 3.4, 1.2, '#a8461b'); c.fillStyle = '#a8461b'; c.fill(k.circ(x - 0.4, y + l, 2.3));
        }
      } });
    face(ctx, { dead, gasp: pose === 'snap', look: st.look });
    ctx.restore();
    if (pose === 'idle' && k.pxs(ctx) > 0.6) { // rattle marks
      for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) k.brush(ctx, [[sg * (124 + i * 9), -10 + i * 14], [sg * (130 + i * 9), 2 + i * 14], [sg * (126 + i * 9), 14 + i * 14]], 2.6, 0.4);
    }
  }

  SP.lock = { key: 'lock', no: 1, name: 'THE CHAIN WRAITH', type: 'LOCKS YOU IN', hue: T.base, colors: T, draw, link, chain,
    box: [-130, -120, 260, 300], perchBox: [-80, -180, 170, 270] };
})();

// Direction C: eight ghost species, one per trap type. Each body is different; the only shared trait is the eye
// pair (INK.eyes), the same acid-green eyes that glow in the dark margin before the ghost shows itself.
// Every draw(ctx, o) works in local units, body roughly inside [-120, 120]; o.lw = keyline width in screen px.
// o.pose: 'hero' | 'perch' | 'act' | 'done'  (plus a few species-specific options), o.dark: drawn on the dark page.
window.SP = (() => {
  const { C } = L, I = INK, { P, part, cel, keyline, line, flat, tube, bez, prof, eyes, ell, circ, shift, tf, unit } = I;
  const small = (ctx, o = {}) => o.sm ?? unit(ctx) * (o.wk || 1) < 0.5;

  // ======================================================================= 1. THE LEECH (money flowing out)
  const LEECH = { base: '#d42b3c', shade: '#8f1535', deep: '#4b0b31', hi: '#ff9a92' };
  function leechBody(ctx, o) {
    const lw = o.lw || 3, sm = small(ctx, o), pal = o.pal || LEECH, fat = o.fat ?? 1, wk = o.wk || 1;
    const spine = o.spine || [[-112, 74], [-82, 102], [12, 106], [58, 76], [100, 50], [92, -8], [52, -40], [24, -60], [16, -84], [18, -104]];
    const pr = (o.prof || [[0, 13], [0.08, 15 * fat], [0.36, 28 * fat], [0.55, 33 * fat], [0.74, 23], [0.88, 22], [1, 30]]).map(([t, w]) => [t, w * wk]);
    const T = tube(bez(spine, 26), prof(pr));
    // the rear sucker: a disc the leech stands on
    if (!o.noTail) { const s0 = T.at(0), disc = ell(s0.x - 2 * wk, s0.y + 9 * wk, 22 * wk, 9 * wk, -0.15); part(ctx, disc, { base: '#ee6a6a', shade: pal.shade, deep: pal.deep, hi: '#ffc0b0' }, lw * 0.85, { d1: 1.5 * wk, d2: 4 * wk, h: 1.5 * wk }); }
    part(ctx, T.path, pal, lw, { d1: 5 * wk, d2: 15 * wk, h: 4.5 * wk, dots: sm ? null : [6 * wk, 1.5 * wk], hatch: sm ? null : [6 * wk, 1.1] });
    ctx.save(); ctx.clip(T.path);
    if (!sm) for (let t = 0.07; t < 0.86; t += 0.032) line(ctx, T.ring(t, 0.22), lw * 0.38, pal.deep, 0.75);
    // dorsal row of gold coin-spots: what it has been drinking
    for (let t = 0.1; t < 0.84; t += sm ? 0.075 : 0.05) {
      const f = T.at(t), side = -0.42, x = f.x + f.nx * f.w * side, y = f.y + f.ny * f.w * side, r = Math.max(2.2 * wk, f.w * 0.2) * (o.coinK || 1);
      const c = circ(x, y, r); flat(ctx, c, C.yellow); keyline(ctx, c, lw * 0.4, { heavy: 0 });
    }
    line(ctx, T.along(0.38, 0.6, -0.68), lw * 0.95, '#fff', 0.9);
    line(ctx, T.along(0.78, 0.9, -0.62), lw * 0.8, '#fff', 0.85);
    ctx.restore();
    return T;
  }
  function leechMouth(ctx, x, y, s, o) {
    const lw = o.lw || 3, sm = small(ctx, o);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.mouthRot || 0);
    const disc = ell(0, 0, 25, 19); part(ctx, disc, { base: '#ee6a6a', shade: '#b02a40', deep: '#5c0e2c', hi: '#ffc0b0' }, lw * 0.85, { d1: 2, d2: 6, h: 2.2 });
    const throat = ell(1, 1.5, 16, 11.5); flat(ctx, throat, '#1d0a1a'); keyline(ctx, throat, lw * 0.6, { heavy: 0 });
    if (!sm) { ctx.save(); ctx.translate(I.MIS[0] / unit(ctx), I.MIS[1] / unit(ctx)); ctx.fillStyle = C.sclera; ctx.strokeStyle = C.ink; ctx.lineWidth = lw * 0.3 / unit(ctx);
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, cx = 1 + Math.cos(a) * 15.2, cy = 1.5 + Math.sin(a) * 10.8, ix = 1 + Math.cos(a) * 9, iy = 1.5 + Math.sin(a) * 6, px = -Math.sin(a) * 2.4, py = Math.cos(a) * 1.8;
        ctx.beginPath(); ctx.moveTo(cx + px, cy + py); ctx.lineTo(ix, iy); ctx.lineTo(cx - px, cy - py); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.restore(); }
    if (o.drip !== false) { const d = P('M6 12 C7 20 10 26 9 31 C8 36 2 36 1 31 C0 26 4 20 6 12 Z'); part(ctx, d, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, lw * 0.6, { d1: 0.8, d2: 2, h: 0.8 }); }
    ctx.restore();
  }
  function leech(ctx, o = {}) {
    const T = leechBody(ctx, o), wk = o.wk || 1;
    const h = T.at(1), hx = h.x, hy = h.y;
    leechMouth(ctx, hx + 2 * wk, hy + 14 * wk, wk, o);
    eyes(ctx, hx + wk, hy - 12 * wk, 1.15 * wk, { look: o.look || [-0.3, 0.2], dark: o.dark, shut: o.shut, glow: o.glow, socket: small(ctx, o) ? null : 'rgba(75,11,49,.55)' });
    return T;
  }

  // ======================================================================= 2. THE CHAIN WRAITH (locks you in)
  const WRAITH = { base: '#e2f2e8', shade: '#9fcfc6', deep: '#4f7f98', hi: '#ffffff' };
  const WRAITH_BODY = P(`M0 -122 C34 -122 54 -98 56 -66 C74 -64 92 -58 106 -44 C114 -35 108 -22 96 -24 C82 -27 70 -28 60 -18
    C62 18 70 52 80 76 C86 92 98 98 114 92 C104 112 76 118 62 104 Q56 116 48 104 Q40 118 30 104 Q22 120 12 106 Q2 122 -8 106
    Q-18 120 -28 104 Q-38 116 -46 100 Q-56 110 -60 92 C-64 60 -62 22 -58 -18 C-68 -28 -82 -27 -96 -26 C-110 -25 -114 -40 -104 -48
    C-92 -58 -74 -64 -56 -66 C-54 -98 -34 -122 0 -122 Z`);
  function padlock(ctx, x, y, s, o = {}) {
    const lw = o.lw || 3;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
    const up = o.open ? -16 : 0;
    const sh = new Path2D(); sh.moveTo(-15, 2); sh.lineTo(-15, -12 + up); sh.arc(0, -12 + up, 15, Math.PI, 0); sh.lineTo(15, o.open ? -10 : 2); sh.lineTo(8.5, o.open ? -10 : 2); sh.lineTo(8.5, -12 + up); sh.arc(0, -12 + up, 8.5, 0, Math.PI, true); sh.lineTo(-8.5, 2); sh.closePath();
    part(ctx, sh, I.IRON, lw * 0.8, { d1: 1.5, d2: 3.5, h: 1.6 });
    const body = new Path2D(); body.roundRect(-22, 0, 44, 38, 7);
    part(ctx, body, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, lw, { d1: 2.5, d2: 7, h: 2.5 });
    const kh = P('M0 11 a5 5 0 1 1 -0.01 0 Z M-2.6 18 L2.6 18 L4 29 L-4 29 Z'); flat(ctx, kh, C.ink);
    if (o.label) { ctx.save(); ctx.font = `${o.labelSize || 9}px ${L.F.display}`; ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.fillText(o.label, 0, 36.5); ctx.restore(); }
    ctx.restore();
  }
  function wraith(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), al = o.alpha ?? 1;
    ctx.save(); ctx.globalAlpha *= al;
    part(ctx, WRAITH_BODY, WRAITH, lw, { d1: 6, d2: 17, h: 5, dots: sm ? null : [6.5, 1.6], hatch: sm ? null : [7, 1.1] });
    ctx.save(); ctx.clip(WRAITH_BODY);
    for (const d of ['M-30 -40 C-34 0 -36 40 -30 96', 'M20 -36 C26 4 30 44 40 98', 'M-6 -10 C-8 30 -6 60 -2 100', 'M44 -40 C52 -30 70 -32 90 -34', 'M-44 -42 C-56 -34 -76 -34 -94 -36'])
      line(ctx, d, lw * 0.5, WRAITH.deep, 0.8);
    ctx.restore();
    // the hood's hollow, with the family eyes glowing inside
    const hole = P('M-30 -74 C-30 -100 30 -100 30 -74 C30 -54 16 -42 0 -42 C-16 -42 -30 -54 -30 -74 Z');
    flat(ctx, hole, '#1a0f2e'); ctx.save(); ctx.clip(hole); flat(ctx, shift(hole, 4, 7), '#2d1b4d'); ctx.restore(); keyline(ctx, hole, lw * 0.8, { heavy: 0 });
    eyes(ctx, 0, -70, 1.25, { look: o.look || [0, 0.15], dark: true, shut: o.shut, glow: o.glow });
    ctx.restore();
    if (o.noChain) return;
    // chain from hand to hand, sagging over the chest, the padlock hanging at the lowest link
    const sag = bez([[-102, -36], [-70, 40], [70, 46], [100, -26]], 30);
    if (o.chainBroken) {
      I.chain(ctx, sag.slice(0, 13), { len: 15, wid: 5.6, lw: lw * 0.7 }); I.chain(ctx, sag.slice(19), { len: 15, wid: 5.6, lw: lw * 0.7 });
    } else I.chain(ctx, sag, { len: 15, wid: 5.6, lw: lw * 0.7 });
    if (!o.noLock) padlock(ctx, 0, 22, 1.05, { lw, label: o.lockLabel, open: o.lockOpen });
    // the hands gripping the chain ends
    for (const [hx, hy, r] of [[-102, -38, 0.3], [100, -26, -0.4]]) { const fist = ell(hx, hy, 10, 8, r); part(ctx, fist, WRAITH, lw * 0.8, { d1: 1.5, d2: 4, h: 1.5 }); }
  }

  // ======================================================================= 3. THE SHAPESHIFTER (changes the rules)
  const SQUID = { base: '#6c3bab', shade: '#43207c', deep: '#220f45', hi: '#b892f2' };
  const MANTLE = P('M-6 -130 C22 -126 44 -92 46 -50 C47 -40 44 -32 38 -28 L-38 -28 C-45 -32 -47 -40 -46 -50 C-43 -92 -32 -126 -6 -130 Z');
  const FIN_L = P('M-36 -90 C-66 -104 -88 -90 -92 -66 C-74 -70 -58 -66 -45 -56 Z');
  const FIN_R = P('M33 -94 C62 -110 86 -98 92 -74 C72 -76 56 -70 44 -60 Z');
  const HEAD = P('M-42 -34 C-48 -14 -38 6 -28 12 L28 12 C40 6 48 -14 42 -34 C20 -40 -20 -40 -42 -34 Z');
  const ARMS = [
    [[-26, 6], [-56, 36], [-84, 18], [-104, 44], [-112, 56], [-104, 74], [-92, 66]],
    [[-16, 10], [-30, 56], [-70, 70], [-62, 104]],
    [[-6, 12], [-12, 64], [-34, 96], [-14, 122]],
    [[4, 12], [8, 70], [26, 100], [8, 126]],
    [[12, 12], [26, 58], [56, 86], [48, 116]],
    [[22, 8], [54, 30], [76, 52], [96, 40]],
    [[26, 2], [60, 10], [84, -12], [104, 2], [112, 8], [114, 22], [104, 24]]
  ];
  function nib(ctx, x, y, s, rot, o = {}) {
    const lw = o.lw || 3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (o.broken) {
      const a = P('M0 -22 C12 -22 16 -10 14 0 L4 9 L-2 2 L-4 10 L-14 0 C-16 -10 -12 -22 0 -22 Z');
      part(ctx, a, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, lw * 0.8, { d1: 1.5, d2: 4, h: 1.6 });
      const b = P('M3 18 L11 24 L1 40 Z'); ctx.save(); ctx.translate(10, 6); ctx.rotate(0.7); part(ctx, b, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, lw * 0.7, { d1: 1, d2: 3, h: 1 }); ctx.restore();
    } else {
      const n = P('M0 -22 C12 -22 16 -10 14 0 L0 34 L-14 0 C-16 -10 -12 -22 0 -22 Z');
      part(ctx, n, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, lw * 0.8, { d1: 1.5, d2: 4.5, h: 1.8 });
      line(ctx, 'M0 4 L0 33', lw * 0.5); const hole = circ(0, 2, 3); flat(ctx, hole, C.ink);
      if (o.drip) { const d = P('M0 34 C2 40 4 44 3 48 C2 52 -2 52 -3 48 C-4 44 -2 40 0 34 Z'); part(ctx, d, { base: C.red, shade: '#8f1535', deep: '#4b0b31', hi: '#ff9a92' }, lw * 0.6, { d1: 0.6, d2: 1.6, h: 0.8 }); }
    }
    ctx.restore();
  }
  function squid(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), pal = o.pal || SQUID, arms = o.arms || ARMS;
    // back arms first (darker), then fins, mantle, head, front arms
    const T = arms.map((a, i) => tube(bez(a, 18), prof([[0, 10], [0.5, 6], [1, 1.4]])));
    const back = [1, 4], front = [0, 2, 3, 5, 6];
    for (const i of back) part(ctx, T[i].path, { base: pal.shade, shade: pal.deep, deep: '#14082c', hi: pal.base }, lw * 0.85, { d1: 2, d2: 5, h: 2 });
    for (const f of [FIN_L, FIN_R]) part(ctx, f, pal, lw, { d1: 3, d2: 8, h: 3 });
    part(ctx, MANTLE, pal, lw, { d1: 5, d2: 15, h: 4.5, dots: sm ? null : [6, 1.5] });
    // shifting chromatophore blotches (the skin keeps changing, like the rules)
    ctx.save(); ctx.clip(MANTLE);
    const blot = o.blots || [[-14, -96, 8, 5, 0.4, C.pink], [12, -78, 10, 6, -0.3, C.orange], [-22, -62, 7, 9, 0.2, C.pink], [18, -50, 6, 4, 0.8, C.pink], [-2, -112, 5, 4, 0, C.orange], [-30, -86, 4, 3, 0, C.orange]];
    for (const [x, y, rx, ry, r, c] of blot) { const b = ell(x, y, rx, ry, r); flat(ctx, b, c); if (!sm) keyline(ctx, b, lw * 0.35, { heavy: 0 }); }
    line(ctx, 'M-8 -120 C-14 -96 -16 -66 -12 -34', lw * 0.6, '#fff', 0.55);
    ctx.restore();
    part(ctx, HEAD, pal, lw, { d1: 3, d2: 9, h: 3 });
    for (const i of front) {
      part(ctx, T[i].path, pal, lw * 0.9, { d1: 2, d2: 5.5, h: 2 });
      if (!sm) { ctx.save(); ctx.clip(T[i].path); for (let t = 0.12; t < 0.86; t += 0.11) { const f = T[i].at(t), r = f.w * 0.36, s = circ(f.x - f.nx * f.w * 0.42, f.y - f.ny * f.w * 0.42, r); flat(ctx, s, '#f7c6d0'); keyline(ctx, s, lw * 0.3, { heavy: 0 }); } ctx.restore(); }
    }
    eyes(ctx, 0, -12, 1.2, { look: o.look || [0.35, 0.1], dark: o.dark, shut: o.shut, glow: o.glow, socket: sm ? null : 'rgba(20,8,40,.45)' });
    if (!o.noNib) { const e = T[5].at(1); nib(ctx, e.x + 4, e.y + 12, 0.9, -0.5, { lw, drip: o.drip ?? true, broken: o.nibBroken }); }
    return T;
  }

  // ======================================================================= 4. THE DEADWEIGHT (puts the risk on you)
  const STONE = { base: '#e3863e', shade: '#a64c25', deep: '#58221e', hi: '#ffc884' };
  const WEIGHT = { base: '#584d78', shade: '#332a4e', deep: '#17122a', hi: '#a99ed6' };
  function weight(ctx, x, y, s, o = {}) {
    const lw = o.lw || 3;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
    if (!o.cracked) {
      const handle = new Path2D(); handle.ellipse(0, -60, 25, 17, 0, 0, 7); handle.ellipse(0, -58, 14, 8, 0, 0, 7, true);
      part(ctx, handle, WEIGHT, lw * 0.9, { d1: 2, d2: 5, h: 2 });
      const w = P('M-50 -48 C-50 -54 -46 -56 -40 -56 L40 -56 C46 -56 50 -54 50 -48 L70 0 C72 6 68 10 62 10 L-62 10 C-68 10 -72 6 -70 0 Z');
      part(ctx, w, WEIGHT, lw, { d1: 4, d2: 12, h: 4, dots: small(ctx, o) ? null : [6, 1.4] });
      if (o.label !== '') { ctx.save(); ctx.translate(I.MIS[0] / unit(ctx), I.MIS[1] / unit(ctx)); ctx.font = `${o.labelSize || 30}px ${L.F.display}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.strokeText(o.label || 'YOURS', 0, -13); ctx.fillStyle = C.yellow; ctx.fillText(o.label || 'YOURS', 0, -13); ctx.restore(); }
    } else { // split in two, falling apart
      const a = P('M-50 -48 C-50 -54 -46 -56 -40 -56 L4 -56 L-6 -30 L6 -12 L-4 10 L-62 10 C-68 10 -72 6 -70 0 Z');
      const b = P('M10 -56 L40 -56 C46 -56 50 -54 50 -48 L70 0 C72 6 68 10 62 10 L2 10 L12 -12 L0 -30 Z');
      ctx.save(); ctx.translate(-10, 6); ctx.rotate(-0.22); part(ctx, a, WEIGHT, lw, { d1: 4, d2: 12, h: 4 }); ctx.restore();
      ctx.save(); ctx.translate(14, 10); ctx.rotate(0.28); part(ctx, b, WEIGHT, lw, { d1: 4, d2: 12, h: 4 }); ctx.restore();
    }
    ctx.restore();
  }
  function gargoyle(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), up = o.armsUp ?? true;
    const pal = STONE;
    // wings behind
    const wl = P('M-44 -6 C-74 -40 -112 -34 -126 -6 C-110 -10 -104 2 -112 14 C-96 6 -88 16 -92 28 C-78 14 -62 12 -48 12 Z');
    const wr = xf2(wl);
    for (const w of [wl, wr]) part(ctx, w, { base: pal.shade, shade: pal.deep, deep: '#2c1010', hi: pal.base }, lw * 0.9, { d1: 3, d2: 8, h: 3 });
    // legs crouched, feet with claws
    for (const sx of [-1, 1]) {
      const thigh = P(`M${-40 * sx} 44 C${-84 * sx} 42 ${-92 * sx} 84 ${-68 * sx} 104 C${-52 * sx} 114 ${-30 * sx} 104 ${-26 * sx} 82 Z`);
      part(ctx, thigh, pal, lw, { d1: 4, d2: 11, h: 3.5 });
      const foot = P(`M${-78 * sx} 104 L${-90 * sx} 120 L${-80 * sx} 116 L${-76 * sx} 124 L${-68 * sx} 115 L${-60 * sx} 122 L${-56 * sx} 108 Z`);
      part(ctx, foot, pal, lw * 0.85, { d1: 1.5, d2: 4, h: 1.5 });
    }
    const torso = P('M-50 -14 C-66 10 -62 54 -40 76 C-20 90 20 90 40 76 C62 54 66 10 50 -14 C30 -24 -30 -24 -50 -14 Z');
    part(ctx, torso, pal, lw, { d1: 5, d2: 15, h: 4.5, dots: sm ? null : [6, 1.5], hatch: sm ? null : [6.5, 1.1] });
    ctx.save(); ctx.clip(torso); // chest plates and a crack in the stone
    line(ctx, 'M-30 8 C-18 18 -4 18 0 10 C4 18 18 18 30 8', lw * 0.6, pal.deep);
    line(ctx, 'M-22 40 C-10 46 10 46 22 40 M-16 58 C-6 62 6 62 16 58', lw * 0.5, pal.deep, 0.8);
    line(ctx, 'M30 -6 L22 12 L30 22 L20 40', lw * 0.6, C.ink);
    ctx.restore();
    // arms: up holding the weight overhead, or hanging after the drop
    const armPts = sx => up ? bez([[-46 * sx, -6], [-80 * sx, -14], [-88 * sx, -60], [-60 * sx, -84]], 16) : bez([[-46 * sx, -6], [-74 * sx, 6], [-80 * sx, 40], [-66 * sx, 66]], 16);
    for (const sx of [-1, 1]) {
      const A = tube(armPts(sx), prof([[0, 15], [0.5, 12], [1, 11]]));
      part(ctx, A.path, pal, lw, { d1: 3, d2: 8, h: 3 });
      const e = A.at(1), claw = P(`M${e.x - 12} ${e.y - 6} l-6 -9 l8 4 l2 -10 l6 9 l4 -9 l4 11 l4 -6 l-2 12 Z`);
      part(ctx, claw, pal, lw * 0.8, { d1: 1.5, d2: 3.5, h: 1.2 });
    }
    // head: heavy brow, bat ears, horns, fanged grin
    for (const sx of [-1, 1]) {
      const ear = P(`M${-30 * sx} -46 L${-62 * sx} -60 L${-50 * sx} -44 L${-58 * sx} -36 L${-32 * sx} -28 Z`);
      part(ctx, ear, pal, lw * 0.9, { d1: 2, d2: 5, h: 2 });
      const horn = P(`M${-18 * sx} -66 C${-24 * sx} -78 ${-34 * sx} -84 ${-46 * sx} -82 C${-38 * sx} -78 ${-32 * sx} -70 ${-30 * sx} -60 Z`);
      part(ctx, horn, { base: '#fbf3dc', shade: '#c9b28a', deep: '#7a6248', hi: '#ffffff' }, lw * 0.85, { d1: 1.5, d2: 4, h: 1.5 });
    }
    const head = P('M-32 -64 C-40 -50 -40 -28 -30 -14 C-20 -2 20 -2 30 -14 C40 -28 40 -50 32 -64 C18 -74 -18 -74 -32 -64 Z');
    part(ctx, head, pal, lw, { d1: 4, d2: 12, h: 4 });
    if (!sm) { ctx.save(); ctx.clip(head); line(ctx, 'M-26 -62 L-20 -54 L-24 -46', lw * 0.5, C.ink); line(ctx, 'M18 -20 L24 -14', lw * 0.5, pal.deep); ctx.restore(); }
    const brow = P('M-32 -52 C-18 -44 -6 -44 0 -48 C6 -44 18 -44 32 -52 L30 -60 C16 -54 6 -56 0 -60 C-6 -56 -16 -54 -30 -60 Z');
    part(ctx, brow, { base: pal.shade, shade: pal.deep, deep: pal.deep, hi: pal.base }, lw * 0.8, { d1: 1, d2: 3, h: 1.5 });
    const socket = ell(0, -40, 24, 7.5); flat(ctx, socket, '#2a0f12');
    eyes(ctx, 0, -40, 1.12, { look: o.look || [-0.2, 0.4], dark: true, shut: o.shut, glow: o.glow });
    const mouth = P('M-20 -24 C-8 -14 8 -14 20 -24 C8 -18 -8 -18 -20 -24 Z'); flat(ctx, mouth, '#2a0f12'); keyline(ctx, mouth, lw * 0.6, { heavy: 0 });
    if (!sm) { ctx.save(); ctx.fillStyle = C.sclera; ctx.strokeStyle = C.ink; ctx.lineWidth = lw * 0.35 / unit(ctx);
      for (const [x, d] of [[-12, 1], [12, 1], [-5, -1], [5, -1]]) { ctx.beginPath(); if (d > 0) { ctx.moveTo(x - 3, -21); ctx.lineTo(x, -13); ctx.lineTo(x + 3, -21); } else { ctx.moveTo(x - 2.5, -16); ctx.lineTo(x, -22); ctx.lineTo(x + 2.5, -16); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.restore(); }
    if (up && !o.noWeight) weight(ctx, 0, -96, 1, { lw, label: o.label });
  }
  function xf2(p) { return I.xf(p, new DOMMatrix([-1, 0, 0, 1, 0, 0])); }

  // ======================================================================= 5. THE SNATCHER (takes your rights)
  const HAND = { base: '#f28da3', shade: '#b8507f', deep: '#5e2457', hi: '#ffd7e0' };
  const FINGERS = { // knuckle �?tip, open and pinching
    open: [[[-38, -54], [-56, -76], [-72, -94], [-90, -110]], [[-17, -66], [-25, -96], [-31, -120], [-39, -146]], [[5, -68], [9, -98], [13, -120], [18, -144]], [[26, -56], [37, -78], [45, -92], [58, -104]]],
    pinch: [[[-38, -54], [-60, -66], [-82, -74], [-100, -68]], [[-17, -66], [-34, -92], [-70, -104], [-94, -88]], [[5, -68], [-6, -98], [-52, -110], [-82, -98]], [[26, -56], [22, -84], [-16, -100], [-46, -98]]],
    limp: [[[-38, -54], [-54, -44], [-62, -22], [-60, 6]], [[-17, -66], [-34, -48], [-42, -20], [-38, 10]], [[5, -68], [-8, -48], [-14, -22], [-8, 8]], [[26, -56], [16, -38], [14, -16], [20, 8]]]
  };
  function hand(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), g = o.grip || 'open', pal = o.pal || HAND;
    // forearm rising out of a ragged ectoplasm cuff (at the paper edge, or wherever the arm starts)
    const armS = o.arm || [[96, 150], [70, 110], [30, 50], [2, 2]];
    const arm = tube(bez(armS, 22), prof([[0, 26], [0.7, 20], [1, 30]]));
    part(ctx, arm.path, pal, lw, { d1: 4, d2: 11, h: 3.5, hatch: sm ? null : [6, 1] });
    ctx.save(); ctx.clip(arm.path); line(ctx, arm.along(0.15, 0.85, 0.15), lw * 0.45, pal.deep, 0.7); line(ctx, arm.along(0.55, 0.8, -0.45), lw * 0.4, pal.deep, 0.6); ctx.restore();
    const cuff = shift(P('M52 112 C68 88 106 90 126 108 C116 116 120 124 110 126 C112 136 100 138 94 132 C92 144 78 142 76 132 C68 140 56 134 60 126 C48 126 46 116 52 112 Z'), armS[0][0] - 96, armS[0][1] - 150);
    if (!o.noCuff) part(ctx, cuff, { base: '#cdbfe9', shade: '#9883c9', deep: '#5a4596', hi: '#f4eeff' }, lw, { d1: 3, d2: 8, h: 3 });
    const F = FINGERS[g], ft = F.map(f => tube(bez(f, 16), prof([[0, 14], [0.3, 11.5], [0.34, 13], [0.38, 11], [0.64, 9], [0.68, 10], [0.72, 8.5], [1, 6.5]])));
    const thumb = tube(bez(g === 'limp' ? [[-42, -16], [-62, -6], [-72, 10], [-72, 28]] : g === 'pinch' ? [[-42, -16], [-68, -26], [-92, -42], [-102, -64]] : [[-42, -16], [-72, -20], [-94, -34], [-112, -58]], 14), prof([[0, 16], [0.5, 11], [1, 7]]));
    const back = P('M-50 -40 C-46 -64 -26 -76 -6 -76 C16 -76 36 -66 40 -46 C44 -24 34 2 14 14 C0 22 -24 18 -38 4 C-52 -10 -54 -26 -50 -40 Z');
    const NAIL = P('M-3 -6.5 C7 -6 16 -2.5 23 0 C16 2.5 7 6 -3 6.5 Z'), NP = { base: C.red, shade: '#8f1535', deep: '#4b0b31', hi: '#ff9a92' };
    const order = g === 'pinch' ? [3, 2, 1, 0] : [3, 0, 1, 2];
    for (const i of order) {
      part(ctx, ft[i].path, pal, lw * 0.9, { d1: 2, d2: 6, h: 2 });
      if (!sm) { ctx.save(); ctx.clip(ft[i].path); for (const t of [0.34, 0.68]) line(ctx, ft[i].ring(t, -0.3, 0.75), lw * 0.4, pal.deep); ctx.restore(); }
      const e = ft[i].at(1), a = Math.atan2(e.ty, e.tx); part(ctx, tf(NAIL, e.x, e.y, 1, a), NP, lw * 0.6, { d1: 1, d2: 2.8, h: 1 });
    }
    part(ctx, thumb.path, pal, lw * 0.9, { d1: 2, d2: 6, h: 2 });
    { const e = thumb.at(1), a = Math.atan2(e.ty, e.tx); part(ctx, tf(NAIL, e.x, e.y, 1, a), NP, lw * 0.6, { d1: 1, d2: 2.8, h: 1 }); }
    part(ctx, back, pal, lw, { d1: 4, d2: 13, h: 4, dots: sm ? null : [6, 1.4], hatch: sm ? null : [6, 1] });
    if (!sm) { ctx.save(); ctx.clip(back); for (const [x, y] of [[-34, -54], [-14, -66], [8, -66], [26, -54]]) line(ctx, `M${x - 6} ${y + 4} q6 -6 12 0`, lw * 0.45, pal.deep);
      // a stitched-shut grin under the eyes
      line(ctx, 'M-26 -6 C-14 2 2 2 12 -8', lw * 0.7, C.ink); for (const x of [-20, -12, -4, 4]) line(ctx, `M${x} ${-4 + Math.abs(x + 6) * 0.06} l1 -5 M${x} ${-4} l1 4`, lw * 0.45, C.ink); ctx.restore(); }
    // the face on the back of the hand
    eyes(ctx, -6, -34, 1.2, { look: o.look || [-0.5, -0.2], dark: o.dark, shut: o.shut, glow: o.glow, socket: sm ? null : 'rgba(94,36,87,.55)' });
  }

  // ======================================================================= 6. THE HANGING JUDGE (disputes stacked against you)
  const WIG = { base: '#f5eedb', shade: '#c7b4dc', deep: '#7b62a6', hi: '#ffffff' };
  const FACE = { base: '#d5c8ec', shade: '#9681c2', deep: '#4f3a85', hi: '#f6f0ff' };
  const ROBE = { base: '#33224f', shade: '#1d1233', deep: '#0e0819', hi: '#7553b0' };
  const WOOD = { base: '#bd6630', shade: '#7c3a18', deep: '#3e1c10', hi: '#f4a65e' };
  function gavel(ctx, x, y, s, rot, o = {}) {
    const lw = o.lw || 3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (o.broken) {
      const h1 = new Path2D(); h1.roundRect(-5, 0, 10, 46, 4); part(ctx, h1, WOOD, lw * 0.8, { d1: 1.2, d2: 3, h: 1.2 });
      line(ctx, 'M-5 2 l3 -6 l3 4 l3 -5 l1 5', lw * 0.6);
      ctx.save(); ctx.translate(30, -40); ctx.rotate(0.9);
      const hd = new Path2D(); hd.roundRect(-34, -16, 68, 32, 12); part(ctx, hd, WOOD, lw, { d1: 2, d2: 6, h: 2.2 });
      for (const bx of [-20, 20]) { const b = new Path2D(); b.rect(bx - 4, -16.5, 8, 33); flat(ctx, b, C.yellow); keyline(ctx, b, lw * 0.5, { heavy: 0 }); }
      ctx.restore();
    } else {
      const handle = new Path2D(); handle.roundRect(-5, -6, 10, 96, 4); part(ctx, handle, WOOD, lw * 0.85, { d1: 1.2, d2: 3.2, h: 1.2 });
      const hd = new Path2D(); hd.roundRect(-36, -40, 72, 34, 13); part(ctx, hd, WOOD, lw, { d1: 2.5, d2: 7, h: 2.5 });
      for (const bx of [-22, 22]) { const b = new Path2D(); b.rect(bx - 4, -40.5, 8, 35); flat(ctx, b, C.yellow); keyline(ctx, b, lw * 0.5, { heavy: 0 }); }
      const cap = ell(-36, -23, 5, 16.5); part(ctx, cap, WOOD, lw * 0.6, { d1: 0.8, d2: 2, h: 0.8 });
    }
    ctx.restore();
  }
  function bench(ctx, lw, sm) {
    const front = P('M-112 78 L112 78 L108 136 L-108 136 Z'); part(ctx, front, WOOD, lw, { d1: 3, d2: 9, h: 3, hatch: sm ? null : [7, 1] });
    if (!sm) for (const x0 of [-96, -30, 36]) line(ctx, `M${x0} 90 L${x0 + 60} 90 L${x0 + 58} 126 L${x0 + 2} 126 Z`, lw * 0.5, WOOD.deep);
    const ledge = P('M-122 66 L122 66 C126 66 128 70 126 74 L124 80 L-124 80 L-126 74 C-128 70 -126 66 -122 66 Z'); part(ctx, ledge, WOOD, lw, { d1: 1.5, d2: 4, h: 2 });
    const block = P('M96 54 L134 54 L136 66 L94 66 Z'); part(ctx, block, { base: '#6a3018', shade: '#3e1c10', deep: '#1e0c06', hi: '#a15a2a' }, lw * 0.8, { d1: 1, d2: 3, h: 1 });
  }
  function judge(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), strike = o.strike;
    // robe (bust: he rises from behind his bench)
    const robe = P('M-96 132 C-92 74 -64 44 -30 34 L30 34 C64 44 92 74 96 132 Z');
    part(ctx, robe, ROBE, lw, { d1: 4, d2: 12, h: 4 });
    ctx.save(); ctx.clip(robe); line(ctx, 'M-46 60 C-50 86 -52 110 -50 132 M48 64 C52 90 54 110 52 132', lw * 0.5, ROBE.hi, 0.7); ctx.restore();
    // the arm: raised with the gavel, or brought down on the sound block
    const arm = strike ? P('M40 44 C60 22 70 4 74 -12 C84 -20 98 -12 94 0 C88 22 72 50 56 70 Z') : P('M40 44 C66 26 82 0 90 -30 C100 -36 112 -30 110 -18 C104 16 86 50 56 70 Z');
    if (!o.noArm) part(ctx, arm, ROBE, lw, { d1: 3, d2: 9, h: 3 });
    if (!strike && !o.noArm) { if (!o.noGavel) gavel(ctx, 100, -34, 1, 0.42, { lw }); part(ctx, ell(100, -32, 12, 10, 0.4), FACE, lw * 0.85, { d1: 1.5, d2: 4, h: 1.5 }); }
    const wigOn = !o.wigOff;
    if (wigOn) for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) {
      const y = -34 + k * 20, x = sx * (44 + k * 2), roll = ell(x, y, 15, 11.5, sx * 0.12);
      part(ctx, roll, WIG, lw * 0.85, { d1: 2, d2: 5, h: 2 });
      if (!sm) line(ctx, `M${x - 7} ${y + 1} a7 5 0 1 1 ${14} 0`, lw * 0.4, WIG.deep);
    }
    const jab = P('M-12 30 L-2 30 L-4 64 L-14 60 Z M2 30 L12 30 L14 60 L4 64 Z'); part(ctx, jab, WIG, lw * 0.75, { d1: 1, d2: 3, h: 1.4 });
    if (!wigOn) { const scalp = P('M-28 -60 C-30 -96 30 -96 28 -60 Z'); part(ctx, scalp, FACE, lw, { d1: 3, d2: 9, h: 3 }); if (!sm) line(ctx, 'M-8 -86 q4 -10 10 -4 M4 -88 q6 -8 8 0', lw * 0.5); }
    const face = P('M-28 -62 C-32 -30 -26 -2 -14 20 C-8 32 8 32 14 20 C26 -2 32 -30 28 -62 Z');
    part(ctx, face, FACE, lw, { d1: 4, d2: 11, h: 3.5 });
    ctx.save(); ctx.clip(face);
    flat(ctx, P('M-26 -10 C-20 -2 -16 8 -12 18 L-22 6 Z M26 -10 C20 -2 16 8 12 18 L22 6 Z'), FACE.shade); // hollow cheeks
    line(ctx, 'M2 -30 C4 -20 6 -12 2 -6 C0 -4 -2 -6 -3 -7', lw * 0.6); // hooked nose
    line(ctx, o.shut ? 'M-10 9 C-4 5 4 5 10 9' : 'M-12 6 C-6 3 6 3 12 7', lw * 0.7); // the scowl
    line(ctx, 'M-14 -2 C-16 4 -15 9 -12 12 M14 -2 C16 4 15 9 12 12', lw * 0.45, FACE.deep);
    ctx.restore();
    const sock = P('M-26 -42 C-18 -50 -4 -48 0 -42 C4 -48 18 -50 26 -42 C20 -30 6 -30 0 -34 C-6 -30 -20 -30 -26 -42 Z'); if (!o.shut) flat(ctx, sock, '#241640');
    eyes(ctx, 0, -40, 1.12, { look: o.look || [-0.25, 0.35], dark: true, shut: o.shut, glow: o.glow });
    if (wigOn) {
      const crown = P('M-48 -46 C-54 -96 -22 -116 0 -116 C22 -116 54 -96 48 -46 C36 -58 20 -60 0 -58 C-20 -60 -36 -58 -48 -46 Z');
      part(ctx, crown, WIG, lw, { d1: 3, d2: 9, h: 3.5 });
      if (!sm) { ctx.save(); ctx.clip(crown); for (let r = 0; r < 4; r++) { const y = -100 + r * 13, q = new Path2D(); for (let x = -50; x <= 50; x += 10) q.moveTo(x, y), q.quadraticCurveTo(x + 5, y + 6, x + 10, y); line(ctx, q, lw * 0.42, WIG.deep, 0.85); } ctx.restore(); }
      else line(ctx, 'M-36 -80 Q0 -70 36 -80', lw * 0.5, WIG.deep);
    }
    if (o.bench !== false) bench(ctx, lw, sm);
    if (strike) { gavel(ctx, 108, 36, 1, 2.6, { lw }); part(ctx, ell(83, -6, 12, 10, -0.5), FACE, lw * 0.85, { d1: 1.5, d2: 4, h: 1.5 }); }
  }
  // the wig on its own (knocked off when he is exorcised)
  function wig(ctx, x, y, s, rot, o = {}) {
    const lw = o.lw || 3; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) part(ctx, ell(sx * (44 + k * 2), -34 + k * 20, 15, 11.5, sx * 0.12), WIG, lw * 0.85, { d1: 2, d2: 5, h: 2 });
    const crown = P('M-48 -46 C-54 -96 -22 -116 0 -116 C22 -116 54 -96 48 -46 C36 -58 20 -60 0 -58 C-20 -60 -36 -58 -48 -46 Z'); part(ctx, crown, WIG, lw, { d1: 3, d2: 9, h: 3.5 });
    ctx.restore();
  }

  // ======================================================================= 7. THE HOURGLASS (hidden deadline)
  const FRAME = { base: '#8a3d55', shade: '#55203a', deep: '#260d1e', hi: '#e07a8a' };
  const BONE = { base: '#f6ecd2', shade: '#cdb68e', deep: '#7a6248', hi: '#ffffff' };
  const SAND = { base: '#f8d33a', shade: '#e6901f', deep: '#94450d', hi: '#fff6b0' };
  const GLASS = P('M-50 -98 C-56 -58 -12 -18 -6 0 C-12 18 -56 58 -50 98 L50 98 C56 58 12 18 6 0 C12 -18 56 -58 50 -98 Z');
  function hourglass(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), left = o.sand ?? 0.55; // share of sand still in the top bulb
    if (o.shattered) return hourglassBroken(ctx, o);
    const post0 = new Path2D(); post0.roundRect(-5, -104, 10, 208, 5); part(ctx, post0, { base: BONE.shade, shade: BONE.deep, deep: '#3e3024', hi: BONE.base }, lw * 0.8, { d1: 1, d2: 3, h: 1 });
    // the glass (night inside it) and the sand spirit trapped in the top bulb, pouring away through the neck
    flat(ctx, GLASS, '#2a1650', 0.9);
    ctx.save(); ctx.clip(GLASS);
    const topY = -92 + (1 - left) * 56, k = left;
    const spirit = P(`M-30 ${topY + 26} C-30 ${topY + 2} -16 ${topY - 10} 0 ${topY - 10} C16 ${topY - 10} 30 ${topY + 2} 30 ${topY + 26}
      C30 ${topY + 34} 36 ${topY + 38} 44 ${topY + 36} C40 ${topY + 48} 26 ${topY + 50} 20 ${topY + 46} C14 -20 6 -8 3 0 L-3 0 C-6 -8 -14 -20 -20 ${topY + 46}
      C-26 ${topY + 50} -40 ${topY + 48} -44 ${topY + 36} C-36 ${topY + 38} -30 ${topY + 34} -30 ${topY + 26} Z`);
    part(ctx, spirit, SAND, lw * 0.8, { d1: 2.5, d2: 7, h: 2.5, dots: sm ? null : [5, 1.2] });
    const hy = 98 - 12 - (1 - k) * 36;
    const heap = P(`M-56 100 L-56 ${hy + 8} C-36 ${hy} -12 ${hy - 16} 0 ${hy - 18} C12 ${hy - 16} 36 ${hy} 56 ${hy + 8} L56 100 Z`);
    part(ctx, heap, SAND, lw * 0.8, { d1: 3, d2: 8, h: 3 });
    const stream = new Path2D(); stream.rect(-2.2, -2, 4.4, hy - 16); flat(ctx, stream, SAND.base); keyline(ctx, stream, lw * 0.35, { heavy: 0 });
    if (!sm) { ctx.fillStyle = SAND.deep; for (const [x, y] of [[-24, 12], [14, 18], [-6, 26], [30, 30], [-36, 34]]) { ctx.beginPath(); ctx.arc(x, hy + y - 8, 1.4, 0, 7); ctx.fill(); } }
    ctx.restore();
    eyes(ctx, 0, topY + 8, 1.0, { look: o.look || [0.2, 0.3], dark: true, shut: o.shut, glow: o.glow });
    // glass gloss and rim
    line(ctx, 'M-38 -88 C-42 -64 -26 -40 -14 -28 M-40 88 C-42 66 -30 44 -16 30', lw * 1.1, '#fff', 0.8);
    line(ctx, 'M36 -84 C38 -70 32 -58 26 -50', lw * 0.6, '#fff', 0.55);
    keyline(ctx, GLASS, lw * 0.85, { heavy: 1.4 });
    // bone posts and the carved caps
    for (const sx of [-1, 1]) {
      const post = P(`M${sx * 60 - 5} -100 C${sx * 60 - 7} -40 ${sx * 60 - 7} 40 ${sx * 60 - 5} 100 L${sx * 60 + 5} 100 C${sx * 60 + 7} 40 ${sx * 60 + 7} -40 ${sx * 60 + 5} -100 Z`);
      part(ctx, post, BONE, lw * 0.85, { d1: 1.5, d2: 4, h: 1.6 });
      for (const ky of [-100, 0, 100]) { const knob = ell(sx * 60, ky, 9, 6.5); part(ctx, knob, BONE, lw * 0.7, { d1: 1, d2: 3, h: 1.2 }); }
    }
    for (const cy of [-112, 112]) {
      const cap = P(`M-80 ${cy - 12} C-80 ${cy - 18} -74 ${cy - 20} -68 ${cy - 20} L68 ${cy - 20} C74 ${cy - 20} 80 ${cy - 18} 80 ${cy - 12} L80 ${cy + 8} C80 ${cy + 14} 74 ${cy + 16} 68 ${cy + 16} L-68 ${cy + 16} C-74 ${cy + 16} -80 ${cy + 14} -80 ${cy + 8} Z`);
      part(ctx, cap, FRAME, lw, { d1: 2.5, d2: 7, h: 2.5 });
      if (!sm) { ctx.save(); ctx.clip(cap); for (let x = -66; x <= 66; x += 12) line(ctx, `M${x} ${cy - 13} l0 22`, lw * 0.35, FRAME.deep, 0.8); ctx.restore(); }
    }
    if (o.capLabel) { ctx.save(); ctx.font = `${o.capLabelSize || 22}px ${L.F.display}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 4 / unit(ctx); ctx.strokeStyle = C.ink; const y = -110; ctx.strokeText(o.capLabel, 0, y); ctx.fillStyle = C.yellow; ctx.fillText(o.capLabel, 0, y); ctx.restore(); }
  }
  function hourglassBroken(ctx, o) {
    const lw = o.lw || 3;
    // the frame toppled on its side, glass in shards, sand spilled, the spirit lying in the sand with its eyes shut
    ctx.save(); ctx.rotate(-1.35); ctx.translate(-30, 10);
    for (const sx of [-1, 1]) { const post = new Path2D(); post.roundRect(sx * 60 - 5, -100, 10, 200, 5); part(ctx, post, BONE, lw * 0.85, { d1: 1.5, d2: 4, h: 1.6 }); }
    for (const cy of [-112, 112]) { const cap = new Path2D(); cap.roundRect(-80, cy - 20, 160, 36, 7); part(ctx, cap, FRAME, lw, { d1: 2.5, d2: 7, h: 2.5 }); }
    ctx.restore();
    const spill = P('M-124 118 C-104 86 -40 78 0 84 C40 78 104 92 126 118 Z'); part(ctx, spill, SAND, lw, { d1: 3, d2: 8, h: 3 });
    for (const [x, y, r] of [[-64, 36, 0.4], [44, 26, -0.8], [74, 64, 1.6], [-26, 54, 2.2], [12, 6, 0.2], [-90, 70, 1]]) { const sh = tf(P('M0 -14 L9 5 L-6 12 Z'), x, y, 1.1, r); flat(ctx, sh, 'rgba(236,228,255,.9)'); keyline(ctx, sh, lw * 0.7, { heavy: 0 }); }
    const head = P('M-40 92 C-40 62 20 62 20 92 Z'); part(ctx, head, SAND, lw * 0.9, { d1: 2, d2: 6, h: 2.5 });
    eyes(ctx, -10, 82, 1.2, { shut: true });
  }

  // ======================================================================= 8. THE FOG (vague on purpose)
  const FOG = { base: '#cfc1ec', shade: '#9a85cb', deep: '#5a4596', hi: '#f6f1ff' };
  const PUFFS = [[-70, 6, 36], [-22, -36, 48], [36, -22, 44], [76, 12, 32], [-92, 40, 26], [-40, 28, 42], [18, 32, 40], [62, 50, 26]];
  function fog(ctx, o = {}) {
    const lw = o.lw || 3, sm = small(ctx, o), puffs = o.puffs || PUFFS, al = o.alpha ?? 1;
    ctx.save(); ctx.globalAlpha *= al;
    // tendrils reaching out (behind the puffs), and wisps trailing off
    const tendrils = o.tendrils || [
      [[-80, 30], [-120, 20], [-136, -12], [-118, -36], [-108, -46], [-92, -40], [-98, -30]],
      [[-60, 52], [-96, 80], [-134, 70], [-150, 54]],
      [[70, 54], [96, 80], [128, 76], [146, 92]]
    ];
    for (const t of tendrils) { const T = tube(bez(t, 18), prof([[0, 15], [0.6, 8], [1, 2]])); part(ctx, T.path, FOG, lw * 0.85, { d1: 2.5, d2: 6, h: 2.5 }); }
    // outer keyline: stroke every puff thick, colours on top leave only the outer rim
    const sorted = puffs.slice().sort((a, b) => a[1] - b[1]);
    ctx.save(); ctx.lineWidth = lw * 2 / unit(ctx); ctx.strokeStyle = C.ink; for (const [x, y, r] of sorted) ctx.stroke(circ(x, y, r)); ctx.restore();
    for (const [x, y, r] of sorted) {
      const c = circ(x, y, r); cel(ctx, c, FOG, { d1: r * 0.12, d2: r * 0.34, h: r * 0.1, dots: sm ? null : [6, 1.4], box: [x - r, y - r, x + r, y + r] });
      if (!sm) { const q = new Path2D(); q.arc(x, y, r, 0.15 * Math.PI, 0.85 * Math.PI); line(ctx, q, lw * 0.55, FOG.deep, 0.9); }
      if (!sm && r > 38) { const q = new Path2D(); for (let i = 0; i <= 30; i++) { const a = -2.6 + i / 30 * 4.4, rr = r * (0.42 - i / 30 * 0.3), px = x + r * 0.18 + Math.cos(a) * rr, py = y - r * 0.28 + Math.sin(a) * rr * 0.8; i ? q.lineTo(px, py) : q.moveTo(px, py); } line(ctx, q, lw * 0.5, FOG.shade, 0.95); }
    }
    // the face: a dark hollow with the family eyes, and a slack open mouth
    const hollow = P('M-46 -6 C-44 -26 30 -30 34 -8 C36 8 18 14 -6 14 C-30 14 -48 10 -46 -6 Z'); flat(ctx, hollow, '#2a1b52'); keyline(ctx, hollow, lw * 0.6, { heavy: 0 });
    eyes(ctx, -6, -4, 1.2, { look: o.look || [-0.4, 0.2], dark: true, shut: o.shut, glow: o.glow });
    const mouth = P('M-16 26 C-14 18 4 18 6 26 C8 38 -18 40 -16 26 Z'); flat(ctx, mouth, '#2a1b52'); keyline(ctx, mouth, lw * 0.6, { heavy: 0 });
    ctx.restore();
  }

  // ======================================================================= the catalogue
  const LIST = [
    { key: 'leech', name: 'THE LEECH', trap: 'money', draw: leech, pal: LEECH, box: [-118, -134, 104, 104] },
    { key: 'wraith', name: 'THE CHAIN WRAITH', trap: 'lock', draw: wraith, pal: WRAITH, box: [-116, -124, 118, 122] },
    { key: 'squid', name: 'THE SHAPESHIFTER', trap: 'rules', draw: squid, pal: SQUID, box: [-116, -132, 118, 130] },
    { key: 'gargoyle', name: 'THE DEADWEIGHT', trap: 'risk', draw: gargoyle, pal: STONE, box: [-128, -166, 128, 126] },
    { key: 'hand', name: 'THE SNATCHER', trap: 'rights', draw: hand, pal: HAND, box: [-116, -146, 124, 142] },
    { key: 'judge', name: 'THE HANGING JUDGE', trap: 'dispute', draw: judge, pal: ROBE, box: [-130, -122, 142, 138] },
    { key: 'hourglass', name: 'THE HOURGLASS', trap: 'deadline', draw: hourglass, pal: SAND, box: [-82, -134, 82, 130] },
    { key: 'fog', name: 'THE FOG', trap: 'vague', draw: fog, pal: FOG, box: [-152, -86, 150, 98] }
  ];
  const TYPES = { money: 'MONEY FLOWING OUT', lock: 'LOCKS YOU IN', rules: 'CHANGES THE RULES ON YOU', risk: 'PUTS THE RISK ON YOU', rights: 'TAKES YOUR RIGHTS', dispute: 'DISPUTES STACKED AGAINST YOU', deadline: 'HIDDEN DEADLINE', vague: 'VAGUE ON PURPOSE' };
  LIST.forEach((s, i) => { s.n = i + 1; s.type = TYPES[s.trap]; });
  // draw a species fitted into a box (x, y, w, h) on the current context; returns the scale used
  function fit(ctx, s, x, y, w, h, o = {}) {
    const b = o.box || s.box, sc = Math.min(w / (b[2] - b[0]), h / (b[3] - b[1])) * (o.k || 1);
    ctx.save(); ctx.translate(x + w / 2 - (b[0] + b[2]) / 2 * sc, y + h / 2 - (b[1] + b[3]) / 2 * sc); if (o.flip) ctx.scale(-1, 1); ctx.scale(sc, sc);
    const keep = I.EYE.min; if (o.eyeMin) I.EYE.min = o.eyeMin;
    s.draw(ctx, Object.assign({ lw: o.lw || Math.max(1.3, Math.min(3.6, sc * 1.6)) }, o)); I.EYE.min = keep; ctx.restore(); return sc;
  }
  return { LIST, byKey: k => LIST.find(s => s.key === k), TYPES, fit, padlock, nib, weight, gavel, wig, bench, leechBody, leechMouth, hand, PAL: { LEECH, WRAITH, SQUID, STONE, WEIGHT, HAND, WIG, FACE, ROBE, WOOD, FRAME, BONE, SAND, FOG } };
})();

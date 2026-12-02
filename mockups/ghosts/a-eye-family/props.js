// Direction A: palettes, the 8 family eyes, shared props (chains, wisps, coins, motion marks) and the panels:
// the hero backdrop and the lights-on page panel (cream paper on the violet room, measured from mockups/v1b/lit/lit.css:
// 17px Libre Caslon, line-height 1.64, 15px between clauses, a 120px right margin holding the 116 x 94 marker box).
window.PR = (() => {
  const { C, rng, wobblePoly } = L;
  const PAL = {
    iron: { hi: '#ddd0f5', base: '#9a85d0', shade: '#5e48a2', core: '#2f1d5c', rim: '#2fb3a8' },
    chain: { hi: '#cdbfea', base: '#8570bd', shade: '#4d388a', core: '#24164a', rim: '#2fb3a8' },
    ecto: { hi: '#f7ffe6', base: '#d2efa6', shade: '#93c266', core: '#426e35', rim: '#a77ae0' },
    leech: { hi: '#ff8478', base: '#cf2430', shade: '#8e1531', core: '#4c0a24', rim: '#f28b22' },
    stripe: { hi: '#ffe08a', base: '#f8a83a', shade: '#c46a12', core: '#6b3008', rim: '#f8d33a' },
    belly: { hi: '#ffb0a0', base: '#f0606a', shade: '#b52a40', core: '#5c0f28', rim: '#f8d33a' },
    gold: { hi: '#fff6b8', base: '#f8d33a', shade: '#c9961a', core: '#6b4a08', rim: '#f28b22' },
    ink: { hi: '#c49af0', base: '#5a2f9a', shade: '#341765', core: '#1a0b33', rim: '#f08aa0' },
    steel: { hi: '#ffffff', base: '#d9d2e8', shade: '#968cb3', core: '#4f4668', rim: '#f08aa0' },
    weight: { hi: '#ffc98a', base: '#f28b22', shade: '#b8520f', core: '#5a2206', rim: '#a77ae0' },
    rawIron: { hi: '#9a90b4', base: '#5a5170', shade: '#383046', core: '#1b1624', rim: '#a77ae0' },
    rope: { hi: '#fbe9b8', base: '#d8b46a', shade: '#9c7638', core: '#4f3814', rim: '#f8d33a' },
    hand: { hi: '#f7ffe6', base: '#d2efa6', shade: '#93c266', core: '#426e35', rim: '#a77ae0' },
    nail: { hi: '#c4a0ef', base: '#6a3aa6', shade: '#3b1d63', core: '#1e0e36', rim: '#f08aa0' },
    wood: { hi: '#f6b878', base: '#b8642a', shade: '#7a3a14', core: '#3c1a08', rim: '#f8d33a' },
    wig: { hi: '#ffffff', base: '#f7f0de', shade: '#e2d6ec', core: '#a993cf', rim: '#f8d33a' },
    robe: { hi: '#8a6cc4', base: '#3b1d63', shade: '#26113f', core: '#130822', rim: '#ec4752' },
    bone: { hi: '#fffaf0', base: '#ecdcb4', shade: '#b89c6a', core: '#5c4630', rim: '#2fb3a8' },
    sand: { hi: '#fff3a6', base: '#f8c93a', shade: '#d18e1a', core: '#7a4a08', rim: '#f28b22' },
    fog: { hi: '#ffffff', base: '#e7def6', shade: '#b8a6dc', core: '#7d68ad', rim: '#c6f04a', line: '#3b1d63' },
    paperLip: [C.lip, '#b39a68']
  };
  // one eye per species: pupil shape + iris style + iris colours (the eyeball, slit and lids are the family trait)
  const EYES = {
    lock: { pupil: 'keyhole', style: 'stripes', iris: ['#33b8ad', '#145f58'] },
    money: { pupil: 'slot', style: 'coin', iris: ['#f8d33a', '#a2760a', '#ffe680'] },
    rules: { pupil: 'double', style: 'split', iris: ['#f08aa0', '#a03c55', '#33b8ad', '#145f58'] },
    risk: { pupil: 'weight', style: 'stripes', iris: ['#4aa8e0', '#1b5686'] },
    rights: { pupil: 'aperture', style: 'blades', iris: ['#f08aa0', '#a03c55'] },
    dispute: { pupil: 'vslit', style: 'stripes', iris: ['#ec4752', '#7a1018'] },
    deadline: { pupil: 'hourglass', style: 'ring', iris: ['#f28b22', '#94450a', '#f8d33a', '#a2760a'] },
    vague: { pupil: 'none', style: 'milky', iris: ['#b9a6e0', '#7d68ad'], veins: 4 }
  };
  const eye = (k, R, look = [0, 0], extra = {}) => ({ ...EYES[k], R, look, ...extra });
  const lwk = (ctx, w, minDev = 1) => Math.max(w, minDev / SH.scaleOf(ctx));

  // a chain along a polyline: face-on rings and edge-on bars alternate; skip: Set of link indices left out (a snapped chain)
  function chain(ctx, pts, o = {}) {
    const Lk = o.L || 30, P = SH.along(pts, Lk * 0.74, o.offset || 0), pal = o.pal || PAL.chain;
    if (!P.length) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const face = [], side = [];
    P.forEach((p, i) => { if (o.skip && o.skip.has(i)) return; ((i + (o.phase || 0)) % 2 ? side : face).push(p); });
    const ring = (c, [x, y, a]) => { c.save(); c.translate(x, y); c.rotate(a); const p = new Path2D(); p.ellipse(0, 0, Lk * 0.5, Lk * 0.33, 0, 0, 7); p.ellipse(0, 0, Lk * 0.3, Lk * 0.12, 0, 0, 7); c.fill(p, 'evenodd'); c.restore(); };
    const bar = (c, [x, y, a]) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.roundRect(-Lk * 0.52, -Lk * 0.11, Lk * 1.04, Lk * 0.22, Lk * 0.11); c.fill(); c.restore(); };
    const box = { x: x0 - Lk, y: y0 - Lk, w: x1 - x0 + Lk * 2, h: y1 - y0 + Lk * 2 };
    const common = { ...box, pal, hatch: o.hatch ?? 0, line: o.line ?? Lk * 0.055, lineMax: Lk * 0.04, rim: Lk * 0.06, spec: 26, specT: 0.72, soft: Lk * 0.02 };
    if (o.shadow) SH.shadow(ctx, c => { face.forEach(p => ring(c, p)); side.forEach(p => bar(c, p)); }, o.shadow[0], o.shadow[1], o.shadow[2] || 'rgba(20,8,44,.35)');
    SH.blob(ctx, { ...common, shape: c => face.forEach(p => ring(c, p)), R: Lk * 0.1 });
    SH.blob(ctx, { ...common, shape: c => side.forEach(p => bar(c, p)), R: Lk * 0.11 });
    return P;
  }
  // translucent ectoplasm (ghost matter) for any silhouette; folds(c) strokes soft fold grooves
  function ecto(ctx, shape, box, o = {}) {
    SH.glow(ctx, shape, o.glow || 'rgba(198,240,74,.35)', o.glowBlur ?? 18);
    SH.blob(ctx, { ...box, shape, R: o.R || 22, profile: o.profile || 'dome', pal: o.pal || PAL.ecto, alpha: o.alpha ?? 0.9, hatch: 0, line: o.line ?? 2, lineMax: 1.2, rim: 3, soft: o.soft ?? 3,
      bands: o.bands || [0.9, 0.66, 0.36], fade: o.fade, bump: o.folds, bumpAmt: o.foldAmt ?? -10, bumpBlur: o.foldBlur ?? 5 });
  }
  // a ghost-sheet tail hanging under a head: straight top edge, scalloped hem swaying sideways
  function hemPath(x0, x1, top, len, n, sway, seed) {
    const r = rng(seed), p = new Path2D(); p.moveTo(x0, top);
    p.bezierCurveTo(x0 - 10, top + len * 0.45, x0 + sway * 0.4, top + len * 0.8, x0 + sway, top + len);
    for (let i = 1; i <= n; i++) {
      const xa = x0 + sway + (x1 - x0) * (i - 0.5) / n, xb = x0 + sway + (x1 - x0) * i / n, up = len * (0.16 + r() * 0.1);
      p.quadraticCurveTo(xa, top + len - up * 2.1, xb, top + len - (i === n ? 0 : r() * len * 0.08));
    }
    p.bezierCurveTo(x1 + sway * 0.4, top + len * 0.8, x1 + 10, top + len * 0.45, x1, top);
    p.closePath(); return p;
  }
  function hem(ctx, x0, x1, top, len, sway, seed = 7, o = {}) {
    const H = hemPath(x0, x1, top, len, o.n || 4, sway, seed), n = o.n || 4;
    const folds = c => { c.lineWidth = 6; for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n; c.beginPath(); c.moveTo(x, top + len * 0.15); c.quadraticCurveTo(x + sway * 0.25, top + len * 0.55, x + sway * 0.8, top + len * 0.82); c.stroke(); } };
    ecto(ctx, c => c.fill(H), { x: Math.min(x0, x0 + sway) - 30, y: top - 10, w: x1 - x0 + Math.abs(sway) + 60, h: len + 30 }, { R: o.R || 60, alpha: o.alpha ?? 0.92, pal: o.pal, folds });
  }
  function coin(ctx, x, y, r, tilt = 0.45, o = {}) {
    const ry = r * (1 - tilt * 0.6);
    const edge = c => { c.beginPath(); c.ellipse(x, y + r * 0.16, r, ry, o.rot || 0, 0, 7); c.fill(); };
    SH.blob(ctx, { x: x - r - 2, y: y - ry - 2, w: r * 2 + 4, h: ry * 2 + r * 0.3 + 6, shape: edge, R: r * 0.2, pal: PAL.gold, line: Math.max(1, r * 0.07), hatch: 0, spec: 20, specT: 0.8 });
    SH.blob(ctx, { x: x - r - 2, y: y - ry - 2, w: r * 2 + 4, h: ry * 2 + 4, shape: c => { c.beginPath(); c.ellipse(x, y, r, ry, o.rot || 0, 0, 7); c.fill(); },
      R: r * 0.22, pal: PAL.gold, line: Math.max(1, r * 0.07), hatch: 0, spec: 24, specT: 0.75,
      bump: c => { c.lineWidth = Math.max(1, r * 0.08); c.beginPath(); c.ellipse(x, y, r * 0.72, ry * 0.72, o.rot || 0, 0, 7); c.stroke(); if (r > 9) { c.font = `${r * 1.05}px Bangers`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(x, y); c.scale(1, ry / r); c.fillText('$', 0, r * 0.06); c.restore(); } },
      bumpAmt: r * 0.12, bumpBlur: Math.max(0.6, r * 0.04) });
  }
  // short tapered ink strokes (speed lines): list of [x0, y0, x1, y1]
  function speed(ctx, lines, col = C.ink, w = 3) {
    ctx.save(); ctx.fillStyle = col;
    for (const [x0, y0, x1, y1] of lines) {
      const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), ww = lwk(ctx, w, 1.2);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + nx * ww / 2, y1 + ny * ww / 2); ctx.lineTo(x1 - nx * ww / 2, y1 - ny * ww / 2); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a dashed motion path with an arrow head
  function path(ctx, pts, col = C.purple, w = 2.4, dash = [7, 7], head = true) {
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
    if (head) { const [xa, ya] = pts[pts.length - 2], [xb, yb] = pts[pts.length - 1], a = Math.atan2(yb - ya, xb - xa);
      ctx.beginPath(); ctx.moveTo(xb, yb); ctx.lineTo(xb - Math.cos(a - 0.45) * 12, yb - Math.sin(a - 0.45) * 12); ctx.lineTo(xb - Math.cos(a + 0.45) * 12, yb - Math.sin(a + 0.45) * 12); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  // comic burst star behind a sound word
  function burst(ctx, x, y, r0, r1, n, fill, seed = 3) {
    const r = rng(seed), p = new Path2D();
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r0 : r1 * (0.8 + r() * 0.35); i ? p.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : p.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    p.closePath(); L.plate(ctx, p, fill, 3);
  }
  // little cartoon dust puff (union of circles, cel-shaded)
  function puff(ctx, x, y, r, seed = 1, pal = PAL.fog, alpha = 1) {
    const g = rng(seed), cs = [...Array(6)].map((_, i) => { const a = i / 6 * Math.PI * 2 + g(); return [x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.35, r * (0.38 + g() * 0.25)]; });
    SH.blob(ctx, { x: x - r * 1.3, y: y - r * 1.1, w: r * 2.6, h: r * 2.2, shape: c => { for (const [a, b, q] of cs) { c.beginPath(); c.arc(a, b, q, 0, 7); c.fill(); } }, R: r * 0.4, pal, hatch: 0, line: Math.max(1, r * 0.06), alpha, soft: r * 0.04 });
  }

  // ---------------------------------------------------------------------------------------------- panels
  function heroBg(ctx, W, H, o = {}) {
    ctx.fillStyle = '#2b1652'; ctx.fillRect(0, 0, W, H);
    const cx = o.cx ?? W / 2, cy = o.cy ?? H * 0.47, R = o.r ?? Math.min(W, H) * 0.44;
    ctx.fillStyle = '#3a1f6c'; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, 7); ctx.fill();
    ctx.fillStyle = '#48288a'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    if (o.floor !== false) { ctx.fillStyle = 'rgba(14,5,30,.5)'; ctx.beginPath(); ctx.ellipse(cx + (o.fx || 0), o.fy ?? H * 0.86, o.frx ?? W * 0.26, o.fry ?? 16, 0, 0, 7); ctx.fill(); }
  }
  const DOC = { size: 17, lh: 17 * 1.64, gap: 15, ink: C.ink, paper: '#f6e8c4', stripe: '#8fb52a', key: '#cf2430' };
  // The lights-on page around one clause. o: { W, H, clauses: [lease clause objects in order], n (target clause), anchor (y of
  // the target's first baseline), colX, colW, edge (paper's right edge), quote, keys, under (draw underlines), box (marker box?) }
  function page(ctx, o) {
    const W = o.W, H = o.H, colX = o.colX ?? 40, colW = o.colW ?? 400, edge = o.edge ?? colX + colW + 120;
    ctx.fillStyle = C.purple; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.violet; ctx.fillRect(edge + 60, 0, W, H);
    const sheet = wobblePoly([[-40, -40], [edge, -40], [edge, H + 40], [-40, H + 40]], 3.5, 5);
    ctx.save(); ctx.translate(10, 14); ctx.fillStyle = 'rgba(20,8,44,.55)'; ctx.fill(sheet); ctx.restore();
    ctx.fillStyle = DOC.paper; ctx.fill(sheet); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(sheet);
    // lay out every clause, then shift so the target's first line sits at o.anchor
    const Ts = []; let y = 0, target = null;
    for (const c of o.clauses) {
      const T = TXT.layout(ctx, { x: colX, y, width: colW, size: DOC.size, lh: DOC.lh, head: c.n + '. ' + c.h.toUpperCase() + '.', text: c.t });
      Ts.push([c, T]); if (c.n === o.n) target = T; y += T.height + DOC.gap;
    }
    const shift = (o.anchor === 'center' ? Math.round(H / 2 - target.height / 2 + DOC.size * 0.8) : (o.anchor ?? 120)) - target.y;
    for (const [, T] of Ts) { T.y += shift; T.words.forEach(w => w.y += shift); T.lines = T.lines.map(v => v + shift); }
    const find0 = target.find; // phrase finder uses word y, already shifted
    for (const [c, T] of Ts) {
      if (T.y > H + 30 || T.y + T.height < -30) continue;
      TXT.draw(ctx, T, DOC.ink);
      if (o.under !== false && c.n === o.n && o.quote) { TXT.underline(ctx, T, o.quote, DOC.stripe, 2); for (const k of o.keys || []) TXT.underline(ctx, T, k, DOC.key, 2.3); }
    }
    const qr = o.quote ? find0(o.quote) : [], qTop = qr.length ? qr[0].y - 14 : target.y - 14, qBot = qr.length ? qr[qr.length - 1].y + 6 : target.y + target.height;
    const box = { x: edge - 120 + 2, y: (qTop + qBot) / 2 - 47, w: 116, h: 94 };
    const last = target.lines[target.lines.length - 1];
    // gapAbove / gapBelow: the middle of the empty band between this clause and its neighbours (about 27px tall)
    return { T: target, all: Ts, colX, colW, edge, box, qTop, qBot, find: find0, top: target.y - 14, bottom: last + 6,
      gapAbove: target.y - 25, gapBelow: last + 18, W, H };
  }
  // the 116 x 94 marker box: strength tag under the art, as on lit.html
  function boxTag(ctx, box, text, col = '#b5361c') {
    if (!text) return; ctx.save(); ctx.font = `13px ${L.F.display}`; ctx.textAlign = 'center'; ctx.fillStyle = col;
    ctx.letterSpacing = '1.2px'; ctx.fillText(text, box.x + box.w / 2, box.y + 82); ctx.restore();
  }
  function boxOutline(ctx, box, col = 'rgba(90,47,140,.55)') {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1); ctx.restore();
  }
  // the agreed hold gesture: a thin ring with a clear centre that fills while the user holds; words beside it
  function holdRing(ctx, x, y, frac = 1, label = true, lx, ly, col = C.cream) {
    ctx.save();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.6; // cursor arrow
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 19); ctx.lineTo(x + 5, y + 14.5); ctx.lineTo(x + 8.5, y + 21.5); ctx.lineTo(x + 11.5, y + 20); ctx.lineTo(x + 8, y + 13); ctx.lineTo(x + 14, y + 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(22,17,15,.35)'; ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = C.red; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); ctx.stroke();
    ctx.restore();
    if (label) { ctx.save(); ctx.font = `15px ${L.F.display}`; ctx.fillStyle = col; ctx.letterSpacing = '0.8px'; ctx.fillText('HOLD TO', lx, ly); ctx.fillText('EXORCISE', lx, ly + 16); ctx.restore(); }
  }
  return { PAL, EYES, eye, lwk, chain, ecto, hem, hemPath, coin, speed, path, burst, puff, heroBg, page, boxTag, boxOutline, holdRing, DOC };
})();

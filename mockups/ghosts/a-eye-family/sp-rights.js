// 05 THE SOUL SNATCHER, trap type "rights" (TAKES YOUR RIGHTS, CONTENT, DATA OR IP). A long ghost hand that grabs what
// is yours. Family trait: the torn slit in its palm; the pupil is a camera aperture (it takes your pictures, data, work).
window.SPC = window.SPC || {};
SPC.rights = (() => {
  const { C } = L, { PAL } = PR;
  // fingers: base point, segment lengths, angles (radians, 0 = up), half-width at base
  const FING = [
    { b: [-46, -46], segs: [44, 34, 28], a: [-0.2, -0.05, 0.25], w: 14 },
    { b: [-15, -54], segs: [50, 38, 30], a: [-0.05, 0.08, 0.32], w: 15 },
    { b: [17, -52], segs: [47, 36, 28], a: [0.1, 0.2, 0.42], w: 14.5 },
    { b: [45, -40], segs: [36, 28, 22], a: [0.28, 0.4, 0.6], w: 12.5 },
    { b: [-60, 18], segs: [36, 30, 24], a: [-1.0, -0.7, -0.35], w: 16 } // thumb
  ];
  function fingerPts(f, curl = 0) {
    const pts = [f.b.slice()]; let [x, y] = f.b;
    f.segs.forEach((l, i) => { const a = f.a[i] + curl * (i + 1) * 0.28 * (f === FING[4] ? -1 : 1); x += Math.sin(a) * l; y -= Math.cos(a) * l; pts.push([x, y]); });
    return pts;
  }
  const dense = pts => { const out = []; for (let i = 1; i < pts.length; i++) for (let k = 0; k < 8; k++) { const t = k / 8; out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]); } out.push(pts[pts.length - 1]); return out; };
  // origin: palm centre. p: look, open, sewn, curl (0 open .. 1 clutching), wisp (tail length)
  function draw(ctx, p = {}) {
    const curl = p.curl ?? 0.2, F = FING.map(f => ({ f, pts: fingerPts(f, curl) }));
    if (p.wisp !== 0) PR.hem(ctx, -40, 44, 70, p.wisp ?? 150, p.sway ?? 30, 5, { n: 3, R: 40, pal: PAL.hand, alpha: 0.85 });
    const shape = c => {
      c.beginPath(); c.moveTo(-64, -46); c.quadraticCurveTo(0, -64, 60, -40); c.quadraticCurveTo(76, 20, 50, 80); c.lineTo(-44, 82); c.quadraticCurveTo(-74, 30, -64, -46); c.fill();
      for (const { f, pts } of F) c.fill(SH.tube(dense(pts), t => f.w * (1 - t * 0.32)).path);
    };
    SH.blob(ctx, { x: -150, y: -200, w: 300, h: 300, shape, R: 17, pal: PAL.hand, hatch: 5, spec: 0, line: 2.4,
      bump: c => { c.lineWidth = 2.2; for (const { f, pts } of F) for (let j = 1; j < 3; j++) { const [x, y] = pts[j], w = f.w * 0.8; c.beginPath(); c.moveTo(x - w, y + 2); c.lineTo(x + w, y - 2); c.stroke(); }
        c.lineWidth = 2.6; c.beginPath(); c.moveTo(-50, 50); c.quadraticCurveTo(0, 30, 44, 48); c.stroke(); c.beginPath(); c.moveTo(-46, -12); c.quadraticCurveTo(-58, 30, -30, 70); c.stroke(); },
      bumpAmt: -4, bumpBlur: 1.6 });
    // claws
    for (const { f, pts } of F) {
      const [x0, y0] = pts[pts.length - 2], [x1, y1] = pts[pts.length - 1], a = Math.atan2(y1 - y0, x1 - x0), w = f.w * 0.62;
      const claw = c => { c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(-6, -w); c.quadraticCurveTo(14, -w * 0.6, 22, w * 0.7); c.quadraticCurveTo(8, w * 0.3, -6, w); c.closePath(); c.fill(); c.restore(); };
      SH.blob(ctx, { x: x1 - 30, y: y1 - 30, w: 60, h: 60, shape: claw, R: 4, pal: PAL.nail, spec: 30, specT: 0.6, line: 1.8 });
    }
    const sk = p.slit ?? 1;
    SLIT.draw(ctx, -2, 18, { hw: 46 * sk, th: 19 * sk, bh: 16 * sk, seed: 41, lip: [PAL.hand.hi, PAL.hand.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('rights', 23 * sk, p.look || [0.1, 0.2]) });
  }
  // a torn strip of the contract with some of its words on it
  function strip(ctx, x, y, a, text, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.globalAlpha = o.alpha ?? 1;
    ctx.font = `${o.size || 15}px 'Libre Caslon Text'`; const w = ctx.measureText(text).width + 16, h = (o.size || 15) * 1.9;
    const p = L.wobblePoly([[0, 0], [w, -2], [w + 3, h], [-2, h + 1]], 2.6, 9);
    ctx.fillStyle = 'rgba(20,8,44,.3)'; ctx.save(); ctx.translate(4, 5); ctx.fill(p); ctx.restore();
    L.plate(ctx, p, o.fill || PR.DOC.paper, 2, [1, 1]);
    ctx.fillStyle = C.ink; ctx.fillText(text, 8, h * 0.68); ctx.restore();
    return w;
  }
  function flash(ctx, x, y, r) { PR.burst(ctx, x, y, r * 0.45, r, 10, '#ffffff', 5); }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 290, r: 250, fy: 590, frx: 120 });
    const ox = W / 2 + 10, oy = 330, s = 1.5;
    ctx.save(); ctx.translate(ox - 150, oy - 255); strip(ctx, 0, 0, -0.16, 'furnishings and belongings', { size: 20 }); ctx.restore();
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); draw(ctx, { curl: 0.25, look: [0, 0.15] }); ctx.restore();
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(0, 18), 740, 380, 'PUPIL: A CAMERA APERTURE', '瞳孔：相机光圈', 'right'],
      [...X(-36, 8), 40, 330, 'TORN SLIT + ONE EYE, IN THE PALM', '撕开的裂缝 + 一只眼，长在掌心', 'left'],
      [...X(-30, -128), 40, 120, 'IT GRABS YOUR THINGS, WORDS AND ALL', '它连字带东西一起抓走', 'left'],
      [...X(66, -110), 740, 200, 'LONG CLAWED FINGERS', '长长的带爪手指', 'right'],
      [...X(30, 160), 740, 560, 'WRIST: FADES INTO GHOST MATTER', '手腕：化成幽灵质', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx + 8, cy - 9); ctx.scale(0.34, 0.34); ctx.rotate(-0.95);
    draw(ctx, { wisp: 0, slit: 1.35, curl: st === 'awake' ? 0.5 : 0.3, open: st === 'rest' ? 0.7 : 1, look: st === 'awake' ? [-0.6, 0] : [0, 0.3] }); ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 8, cy - 12, { hw: 34, th: 15, bh: 12, seed: 41, sewn: true });
    ctx.save(); ctx.strokeStyle = PAL.hand.shade; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 20, cy + 22); ctx.bezierCurveTo(cx + 34, cy + 10, cx + 30, cy + 2, cx + 44, cy - 6); ctx.stroke(); ctx.restore();
  }
  const story = [
    (ctx, P) => { // 1 enters: long fingers creep over the paper's edge from behind the sheet
      const ey = P.box.y + 46;
      ctx.save(); ctx.translate(P.edge + 60, ey); ctx.scale(0.42, 0.42); ctx.rotate(-1.57); draw(ctx, { wisp: 0, curl: 0.7, look: [-0.7, 0], open: 0.9 }); ctx.restore();
      ctx.save(); ctx.fillStyle = PR.DOC.paper; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.restore();
      UI.word(ctx, 'SKRITCH...', P.edge - 20, P.box.y - 18, 22, -0.08, C.acid, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: it pinches a ghost copy of the words out of the clause and carries it off; FLASH from its palm.
      // The pull runs along the empty band under that line into the margin, never across other words.
      const r = P.find('furnishings and belongings'), last = r[r.length - 1], band = last.y + 10;
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.3; for (const q of r) { ctx.beginPath(); ctx.moveTo(q.x0, q.y + 4); ctx.lineTo(q.x1, q.y + 4); ctx.stroke(); } ctx.restore();
      PR.path(ctx, [[last.x0 + 20, band], [P.colX + P.colW + 4, band], [P.box.x + 30, P.box.y + 4]], C.purple, 2, [3, 6], false);
      flash(ctx, P.box.x + 64, P.box.y + 62, 30);
      ctx.save(); ctx.translate(P.box.x + 84, P.box.y + 62); ctx.scale(0.36, 0.36); ctx.rotate(-1.2); draw(ctx, { wisp: 0, curl: 0.65, look: [-0.8, -0.2], slit: 1.2 }); ctx.restore();
      strip(ctx, P.box.x + 2, P.box.y - 26, -0.12, 'furnishings and belongings', { size: 12, alpha: 0.95 });
      UI.word(ctx, 'SNATCH!', P.edge + 6, P.box.y + 130, 26, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'WEAK'); },
    (ctx, P) => { // 4 exorcised: the hand is forced open, the words fly back, the hand melts into smoke behind the edge
      const bx = P.box.x + 58, by = P.box.y + 47, r = P.find('furnishings and belongings'), last = r[r.length - 1], band = last.y + 10;
      PR.path(ctx, [[P.box.x + 6, band], [last.x1 + 6, band]], '#4c8a2b', 2.4, [7, 6], true);
      remnant(ctx, bx, by);
      ctx.save(); ctx.translate(P.edge + 40, by - 6); ctx.scale(0.32, 0.32); ctx.rotate(-1.4); ctx.globalAlpha = 0.45; draw(ctx, { wisp: 0, curl: 0, sewn: true, slit: 1.2 }); ctx.restore();
      PR.speed(ctx, [[P.edge + 20, by - 40, P.edge + 80, by - 54], [P.edge + 24, by + 30, P.edge + 84, by + 40]], C.cream, 3);
      UI.word(ctx, 'FWOOSH!', P.edge + 4, P.box.y + 130, 24, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 4, by + 4, 1, false);
    }
  ];
  return {
    key: 'rights', no: '05', name: 'THE SOUL SNATCHER', type: 'TAKES YOUR RIGHTS', zhName: '夺魂鬼手', zhType: '拿走你的权利',
    pupil: 'CAMERA APERTURE', zhPupil: '相机光圈', strength: 'WEAK', sfx: ['SKRITCH...', 'SNATCH!', 'FWOOSH!'],
    clause: '10', quote: 'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.',
    keys: ['perpetual, royalty-free license', 'including Tenant\u2019s furnishings and belongings'],
    hero, mini, story, draw, strip,
    reveal: 'Long fingers creep over the paper edge; the hand pinches a ghost copy of "furnishings and belongings" out of the clause and carries it off, with a camera FLASH from its palm.',
    result: 'The hand is forced open, the words fly back home, the hand melts into smoke.',
    caps: [
      ['Long clawed fingers creep over the paper\u2019s edge from behind the sheet.', '长长的带爪手指从纸背后翻过纸的边缘，慢慢爬进来。'],
      ['It pinches a ghost copy of "furnishings and belongings" out of the clause and carries it off. FLASH: its palm-eye takes the picture. The printed words stay.', '它从条款里捏走"furnishings and belongings"（你的家具和物品）的一个虚影带走，掌心的眼"咔嚓"一闪拍了照。印着的原文还在。'],
      ['Back in its box, awake, still clutching what it took.', '回到自己的小框里，醒着，手里还攥着抢走的东西。'],
      ['Hold: the hand is forced open, the words fly back home, the hand melts into smoke behind the edge.', '按住：手被掰开，字飞回原处，手化成烟缩回纸后面。']
    ]
  };
})();

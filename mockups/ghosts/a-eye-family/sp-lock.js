// 01 THE CHAIN WRAITH, trap type "lock" (LOCKS YOU IN). A ghost whose head is an iron padlock; chains with open
// manacles are its arms. Family trait: the torn slit across the lock body; the eye's pupil is a keyhole.
window.SPC = window.SPC || {};
SPC.lock = (() => {
  const { C } = L, { PAL } = PR;
  const ironDark = { hi: '#8a74c4', base: '#55409a', shade: '#38246f', core: '#1f1240', rim: '#2fb3a8' };
  const rr = (x, y, w, h, r) => c => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  // the creature. origin: centre of the lock body's top edge.
  // p: look, open, sewn, shackle (0 shut .. 1 sprung), legs, bodyH, slit (scale), hem (ghost tail), sway
  function draw(ctx, p = {}) {
    const legs = p.legs ?? 1, top = -50 * legs, sh = p.shackle || 0, bh = p.bodyH ?? 175, sk = p.slit ?? 1;
    if (p.hem !== false) PR.hem(ctx, -86, 92, bh - 22, p.hemLen ?? 150, p.sway ?? -46, 7);
    ctx.save();
    if (sh) { ctx.translate(-70, 20); ctx.rotate(-0.55 * sh); ctx.translate(70, -20 - 50 * sh); }
    SH.blob(ctx, { x: -92, y: top - 94, w: 184, h: 94 - top + 40, R: 15, pal: PAL.iron, hatch: 5, spec: 40, specT: 0.6,
      shape: c => { c.lineWidth = 30; c.lineCap = 'butt'; c.beginPath(); c.moveTo(-70, 26); c.lineTo(-70, top); c.arc(0, top, 70, Math.PI, 0); c.lineTo(70, 26); c.stroke(); } });
    ctx.restore();
    // extruded block: the body swept back-right gives the 3/4 depth, then the front face
    SH.blob(ctx, { x: -112, y: -16, w: 248, h: bh + 20, R: 6, pal: ironDark, hatch: 4, line: 2.2,
      shape: c => { for (let t = 0; t <= 1.001; t += 0.08) { c.beginPath(); c.roundRect(-110 + 18 * t, -10 * t, 218, bh, 30); c.fill(); } } });
    SH.blob(ctx, { x: -112, y: -2, w: 224, h: bh + 5, R: 22, pal: PAL.iron, hatch: 5, spec: 30, specT: 0.62, shape: rr(-110, 0, 218, bh, 30),
      bump: c => { for (const [x, y] of [[-86, 22], [84, 22], [-86, bh - 22], [84, bh - 22]]) { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); } c.lineWidth = 3; c.beginPath(); c.moveTo(-100, 38); c.lineTo(98, 38); c.stroke(); },
      bumpAmt: 5, bumpBlur: 1.2 });
    SLIT.draw(ctx, -2, 38 + (bh - 38) * 0.47, { hw: 80 * sk, th: 32 * sk, bh: 27 * sk, seed: 3, lip: [PAL.iron.hi, PAL.iron.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('lock', 39 * sk, p.look || [-0.25, 0.08]) });
  }
  // an open manacle (cuff) at the end of a chain arm
  function cuff(ctx, x, y, a, r = 22) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    SH.blob(ctx, { x: -r - 12, y: -r - 12, w: r * 2 + 24, h: r * 2 + 24, R: r * 0.2, pal: PAL.iron, hatch: 4, spec: 36,
      shape: c => { c.lineWidth = r * 0.42; c.lineCap = 'round'; c.beginPath(); c.arc(r * 0.2, 0, r, 0.9, Math.PI * 2 - 0.5); c.stroke(); c.beginPath(); c.arc(-r * 0.8, 0, r * 0.3, 0, 7); c.fill(); } });
    ctx.restore();
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 300, r: 250, fy: 572, frx: 150 });
    const ox = W / 2 + 6, oy = 196, s = 1.12;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    const left = SH.bez([-100, 70], [-200, 60], [-230, 190], [-160, 250], 40), right = SH.bez([112, 54], [200, 30], [250, -60], [200, -120], 40);
    PR.chain(ctx, left, { L: 30, phase: 1, shadow: [6, 8, 'rgba(14,5,30,.35)'] }); cuff(ctx, -150, 268, 1.9);
    PR.chain(ctx, right, { L: 30, shadow: [6, 8, 'rgba(14,5,30,.35)'] }); cuff(ctx, 196, -140, -1.2);
    draw(ctx, { look: [-0.28, 0.1] });
    ctx.restore();
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(10, 112), 600, 548, 'PUPIL: A KEYHOLE', '瞳孔：锁孔形', 'left'],
      [...X(-70, 84), 40, 70, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(118, 20), 560, 70, 'HEAD: AN IRON PADLOCK', '头：一把铁挂锁', 'left'],
      [...X(-196, 160), 40, 330, 'ARMS: CHAINS', '手臂：锁链', 'left'],
      [...X(-150, 268), 40, 470, 'HANDS: OPEN MANACLES', '手：张开的镣铐', 'left'],
      [...X(30, 280), 470, 600, 'BODY: GHOST MATTER', '身体：幽灵质', 'left']
    ];
  }
  // margin-size figure, centred in the 116 x 94 box (art above the strength tag)
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx - 2, cy - 18); ctx.scale(0.3, 0.3);
    PR.chain(ctx, SH.bez([116, 70], [168, 90], [176, 150], [150, 176], 20), { L: 30 });
    draw(ctx, { legs: 0.25, bodyH: 136, slit: 1.17, hem: false, look: st === 'awake' ? [-0.5, 0.05] : [-0.1, 0.3], open: st === 'rest' ? 0.7 : 1 });
    ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 6, cy - 10, { hw: 34, th: 15, bh: 12, seed: 3, sewn: true });
    PR.chain(ctx, [[cx + 22, cy + 12], [cx + 46, cy + 2]], { L: 15 });
  }
  const story = [
    (ctx, P) => { // 1 enters: the margin tears, chains shoot out from behind the sheet, up and down the margin
      const bx = P.box.x + 58, by = P.box.y + 44;
      PR.chain(ctx, SH.bez([bx - 4, by - 8], [bx + 34, by - 40], [bx - 16, by - 90], [bx + 18, by - 150], 30), { L: 18, shadow: [4, 5] });
      PR.chain(ctx, SH.bez([bx + 6, by + 8], [bx + 40, by + 50], [bx - 10, by + 100], [bx + 22, by + 170], 30), { L: 18, shadow: [4, 5], phase: 1 });
      PR.speed(ctx, [[bx + 46, by - 96, bx + 48, by - 140], [bx - 36, by - 80, bx - 40, by - 124], [bx + 50, by + 110, bx + 52, by + 150]], C.ink, 3.2);
      SLIT.draw(ctx, bx, by, { hw: 42, th: 19, bh: 16, seed: 3, eye: PR.eye('lock', 22, [-0.6, -0.1]) });
      UI.word(ctx, 'CLANK!', P.edge + 10, by + 12, 32, -0.12, C.orange, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: chains wrap the whole clause like a parcel, in the gaps, and the padlock clamps them in the margin
      const y0 = P.gapAbove, y1 = P.gapBelow, x0 = P.colX - 16, x1 = P.edge - 62, my = (y0 + y1) / 2;
      PR.chain(ctx, [[x1, y0], [x0, y0], [x0, y1], [x1, y1]], { L: 15, shadow: [3, 4] });
      PR.chain(ctx, [[x1, y0], [x1, y1]], { L: 15, shadow: [3, 4], phase: 1 });
      ctx.save(); ctx.translate(x1 + 2, my - 26); ctx.scale(0.28, 0.28); draw(ctx, { legs: 0.4, bodyH: 150, slit: 1.1, hem: false, look: [-0.7, 0] }); ctx.restore();
      UI.word(ctx, 'CLICK!', P.edge + 12, my + 12, 30, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { // 3 stays: back in its margin box, awake; the chain arm hangs from it
      mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'MEDIUM');
    },
    (ctx, P) => { // 4 exorcised: hold, the chain snaps, the shackle springs open, the slit is sewn shut
      const bx = P.box.x + 58, by = P.box.y + 47;
      ctx.save(); ctx.translate(bx - 4, by - 14); ctx.rotate(0.16); ctx.scale(0.3, 0.3);
      PR.chain(ctx, [[116, 70], [150, 86]], { L: 30 });
      draw(ctx, { legs: 0.25, bodyH: 136, slit: 1.17, hem: false, sewn: true, shackle: 1 }); ctx.restore();
      for (const [x, y, a] of [[bx + 44, by - 36, 0.6], [bx + 40, by + 34, -0.4], [bx - 50, by - 30, 1.2], [bx - 46, by + 26, 2.4]]) PR.chain(ctx, [[x, y], [x + Math.cos(a) * 9, y + Math.sin(a) * 9]], { L: 11 });
      PR.speed(ctx, [[bx + 36, by - 26, bx + 52, by - 58], [bx + 34, by + 22, bx + 52, by + 50], [bx - 40, by - 20, bx - 56, by - 50]], C.ink, 3);
      UI.word(ctx, 'SNAP!', P.edge + 14, P.box.y + 4, 32, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 8, by + 8, 1, true, P.edge + 14, P.box.y + 62);
    }
  ];
  return {
    key: 'lock', no: '01', name: 'THE CHAIN WRAITH', type: 'LOCKS YOU IN', zhName: '锁链怨灵', zhType: '把你锁住',
    pupil: 'KEYHOLE', zhPupil: '锁孔', strength: 'MEDIUM', sfx: ['CLANK!', 'CLICK!', 'SNAP!'],
    clause: '2', quote: 'This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term.',
    keys: ['automatically renew', 'no less than ninety (90) days prior'],
    hero, mini, story, draw,
    reveal: 'Chains burst out of the margin and tie the clause up like a parcel; the padlock snaps shut.',
    result: 'The chain snaps, the shackle springs open, the slit is sewn shut.',
    caps: [
      ['The margin tears open. Chains shoot out from behind the sheet, up and down the margin.', '页边撕开一道口子，锁链从纸背后射出来，沿页边上下窜。'],
      ['The chains tie the whole clause up like a parcel, through the gaps around the words. The padlock snaps shut.', '锁链穿过字周围的空隙，把整条条款像包裹一样捆住，挂锁"咔"地锁上。'],
      ['The chains pull back. It sits in its margin box, awake, one chain arm hanging.', '锁链收回。它回到页边自己的小框里，醒着，垂着一条锁链手臂。'],
      ['Hold: the chain snaps, the shackle springs open, the slit is sewn shut.', '按住：锁链崩断，锁扣弹开，裂缝被缝上。']
    ]
  };
})();

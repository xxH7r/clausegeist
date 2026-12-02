// 03 THE SHAPESHIFTER, trap type "rules" (CHANGES THE RULES ON YOU). A ghost made of a living drop of ink that never keeps
// one shape; it writes with a steel pen nib held in an ink arm. Family trait: the torn slit in the ink; two pupils, split iris.
window.SPC = window.SPC || {};
SPC.rules = (() => {
  const { C } = L, { PAL } = PR;
  function nibPath() {
    const p = new Path2D();
    p.moveTo(-74, -44); p.quadraticCurveTo(0, -78, 74, -44);
    p.bezierCurveTo(96, 20, 62, 100, 4, 175); p.lineTo(-4, 175);
    p.bezierCurveTo(-62, 100, -96, 20, -74, -44); p.closePath(); return p;
  }
  function dropPath(k = 1, wob = 0) {
    const p = new Path2D();
    p.moveTo(wob * 0.3, -200 * k);
    p.bezierCurveTo(34 + wob, -140 * k, 122, -96 * k, 124, 0);
    p.bezierCurveTo(126, 56, 96, 100, 0, 104);
    p.bezierCurveTo(-96, 100, -126, 56, -124, 0);
    p.bezierCurveTo(-122, -96 * k, -34 + wob, -140 * k, wob * 0.3, -200 * k);
    p.closePath(); return p;
  }
  const DRIPS = [[-74, 70, 11], [-26, 96, 13], [30, 60, 10], [72, 40, 8]];
  // origin: centre of the drop. p: look, open, sewn, k (height), drips (length scale), echoes, nib (false | 'broken'), arm
  function draw(ctx, p = {}) {
    const k = p.k ?? 1, dk = p.drips ?? 1, D = dropPath(k), [nx, ny, nr, ns] = p.nibAt || [192, 128, 0.62, 0.5];
    const arm = SH.tube(SH.bez([104, 30], [104 + (nx - 104) * 0.55, 34], [nx - 16, ny - 50], [nx - 6, ny - 24], 24), t => 15 - t * 5);
    if (p.echoes !== false) { // the shapes it was a moment ago, and the one it is turning into
      ctx.save(); ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
      ctx.strokeStyle = C.pink; ctx.save(); ctx.translate(-16, -6); ctx.scale(1.06, 0.98); ctx.stroke(dropPath(k, 30)); ctx.restore();
      ctx.strokeStyle = C.teal; ctx.save(); ctx.translate(14, 8); ctx.scale(0.95, 1.05); ctx.stroke(dropPath(k, -36)); ctx.restore();
      ctx.restore();
    }
    const shape = c => {
      c.fill(D); if (p.arm !== false) c.fill(arm.path);
      for (const [x, len, r] of DRIPS) { const L2 = len * dk; c.fill(SH.tube([[x, 90], [x + 2, 96 + L2 * 0.5], [x, 96 + L2]], t => r * (0.75 - t * 0.25)).path); c.beginPath(); c.arc(x, 100 + L2, r, 0, 7); c.fill(); }
    };
    SH.blob(ctx, { x: -150, y: -210 * k - 10, w: 360, h: 210 * k + 240, shape, R: 60, profile: 'dome', soft: 3, pal: PAL.ink, hatch: 5, spec: 22, specT: 0.6, line: 2.6 });
    // a comic gloss highlight
    ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-70, -60 * k); ctx.quadraticCurveTo(-60, -130 * k, -14, -168 * k); ctx.quadraticCurveTo(-46, -112 * k, -52, -50 * k); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-62, -28 * k, 7, 9, 0.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    if (p.nib !== false) {
      const nibAt = (side) => { ctx.save(); ctx.translate(nx, ny); ctx.rotate(nr); ctx.scale(ns, ns); if (side) { ctx.translate(side * 22, side * -6); ctx.rotate(side * 0.35); }
        SH.blob(ctx, { x: -100, y: -90, w: 200, h: 290, R: 18, pal: PAL.steel, hatch: 5, spec: 50, specT: 0.55, line: 3.4,
          shape: c => { if (side) { c.save(); c.beginPath(); c.rect(side < 0 ? -120 : 0, -120, 120, 400); c.clip(); c.fill(nibPath()); c.restore(); } else c.fill(nibPath()); },
          bump: c => { c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 38, -28, 16, 0, Math.PI * 1.6); c.stroke(); } c.beginPath(); c.arc(0, 40, 10, 0, 7); c.fill(); c.lineWidth = 5; c.beginPath(); c.moveTo(0, 50); c.lineTo(0, 175); c.stroke(); },
          bumpAmt: -5, bumpBlur: 1.2 });
        ctx.restore(); };
      if (p.nib === 'broken') { nibAt(-1); nibAt(1); } else nibAt(0);
    }
    const sk = p.slit ?? 1;
    SLIT.draw(ctx, -4, -18 * k, { hw: 62 * sk, th: 26 * sk, bh: 21 * sk, seed: 21, lip: [PAL.ink.hi, PAL.ink.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('rules', 30 * sk, p.look || [-0.2, 0.15]) });
  }
  // a little sheet of house rules, scribbled over
  function slip(ctx, x, y, a, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    const w = o.w || 92, h = o.h || 110;
    ctx.fillStyle = 'rgba(20,8,44,.35)'; ctx.fillRect(5, 6, w, h);
    L.plate(ctx, L.rect(0, 0, w, h, 1.5, 4), C.cream, 2.2, [1, 1]);
    ctx.font = `${Math.round(w * 0.17)}px ${L.F.display}`; ctx.fillStyle = C.ink; ctx.fillText('RULES', w * 0.12, h * 0.2);
    ctx.strokeStyle = 'rgba(22,17,15,.55)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) { const yy = h * (0.34 + i * 0.13); ctx.beginPath(); ctx.moveTo(w * 0.12, yy); ctx.lineTo(w * (0.82 - (i % 2) * 0.16), yy); ctx.stroke(); }
    if (o.struck) { ctx.strokeStyle = C.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.06, h * 0.3); ctx.lineTo(w * 0.94, h * 0.92); ctx.moveTo(w * 0.94, h * 0.3); ctx.lineTo(w * 0.06, h * 0.92); ctx.stroke(); }
    if (o.stamp) { ctx.save(); ctx.translate(w * 0.5, h * 0.62); ctx.rotate(-0.25); ctx.font = `${Math.round(w * 0.2)}px ${L.F.display}`; ctx.textAlign = 'center'; ctx.strokeStyle = C.red; ctx.lineWidth = 2;
      const tw = ctx.measureText(o.stamp).width; ctx.strokeRect(-tw / 2 - 5, -w * 0.18, tw + 10, w * 0.25); ctx.fillStyle = C.red; ctx.fillText(o.stamp, 0, 0); ctx.restore(); }
    ctx.restore();
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 290, r: 250, fy: 572, frx: 170 });
    slip(ctx, 470, 430, -0.3, { struck: true, w: 100, h: 120 }); slip(ctx, 510, 440, -0.06, { struck: true, w: 100, h: 120 }); slip(ctx, 556, 446, 0.16, { stamp: 'NEW!', w: 100, h: 120 });
    const ox = W / 2 - 30, oy = 296, s = 1.1;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); draw(ctx, { look: [0.3, 0.3] }); ctx.restore();
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(10, -12), 740, 330, 'PUPILS: TWO (TWO VERSIONS)', '瞳孔：两个（两个版本）', 'right'],
      [...X(-64, -26), 40, 380, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(-80, -110), 40, 120, 'BODY: A LIVING DROP OF INK', '身体：一滴活的墨水', 'left'],
      [...X(60, -170), 740, 100, 'DASHED: THE SHAPES IT TAKES NEXT', '虚线：它下一刻要变成的样子', 'right'],
      [...X(200, 126), 740, 230, 'HAND: A PEN NIB', '手：一支钢笔尖', 'right'],
      [...X(-26, 190), 40, 590, 'DRIPS: IT IS STILL WET', '滴落：墨还没干', 'left'],
      [620, 470, 740, 600, 'IT REWRITES THE RULES', '它把规则改了又改', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx - 12, cy - 8); ctx.scale(0.26, 0.26);
    draw(ctx, { k: 0.72, drips: 0.1, slit: 1.25, nibAt: [168, 74, 1.05, 0.44], echoes: st === 'awake', open: st === 'rest' ? 0.72 : 1, look: st === 'awake' ? [-0.5, 0.1] : [-0.1, 0.3] });
    ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 8, cy - 12, { hw: 34, th: 15, bh: 12, seed: 21, sewn: true });
    ctx.save(); ctx.translate(cx + 32, cy + 10); ctx.rotate(0.9); ctx.scale(0.13, 0.13);
    SH.blob(ctx, { x: -100, y: -90, w: 200, h: 290, R: 18, pal: PAL.steel, spec: 50, line: 3, shape: c => { c.save(); c.beginPath(); c.rect(0, -120, 120, 400); c.clip(); c.fill(nibPath()); c.restore(); } });
    ctx.restore();
    ctx.fillStyle = PAL.ink.base; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx + 16, cy + 22, 9, 3.5, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  const story = [
    (ctx, P) => { // 1 enters: ink bleeds out of the words "at any time", runs along the gap under the line and rises in the margin
      const r = P.find('at any time')[0], band = r.y + 9;
      ctx.save(); ctx.fillStyle = PAL.ink.base; ctx.strokeStyle = C.ink; ctx.lineWidth = 1;
      for (let x = r.x0 + 4, i = 0; x < P.box.x + 16; x += 10, i++) { const rr = 1.2 + (i % 3) * 0.3; ctx.beginPath(); ctx.ellipse(x, band, rr * 1.5, rr, 0, 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.translate(P.box.x + 50, band - 2); ctx.scale(0.24, 0.24);
      SH.blob(ctx, { x: -160, y: -40, w: 320, h: 90, R: 26, pal: PAL.ink, spec: 30, line: 4, shape: c => { c.beginPath(); c.ellipse(0, 10, 150, 30, 0, 0, 7); c.fill(); } });
      ctx.translate(0, -96); draw(ctx, { k: 0.6, drips: 0.2, slit: 1.2, echoes: false, nib: false, arm: false, look: [-0.7, 0.3], open: 0.5 }); ctx.restore();
      UI.word(ctx, 'BLOOP!', P.edge + 8, P.box.y + 10, 28, -0.12, C.pink, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: beside the clause it scribbles over the house rules, again and again
      slip(ctx, P.edge + 4, P.box.y - 34, -0.2, { struck: true, w: 66, h: 80 });
      slip(ctx, P.edge + 18, P.box.y - 20, 0.04, { struck: true, w: 66, h: 80 });
      slip(ctx, P.edge + 30, P.box.y + 2, 0.18, { stamp: 'NEW!', w: 66, h: 80 });
      ctx.save(); ctx.translate(P.box.x + 36, P.box.y + 44); ctx.scale(0.27, 0.27); draw(ctx, { k: 0.8, drips: 0.5, slit: 1.25, look: [0.6, 0.2] }); ctx.restore();
      PR.speed(ctx, [[P.edge + 36, P.box.y + 96, P.edge + 70, P.box.y + 100], [P.edge + 40, P.box.y + 108, P.edge + 66, P.box.y + 116]], C.cream, 2.4);
      UI.word(ctx, 'SCRITCH!', P.edge + 4, P.box.y + 136, 22, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'MEDIUM'); },
    (ctx, P) => { // 4 exorcised: the nib cracks in two and the ink collapses into a puddle
      const bx = P.box.x + 58, by = P.box.y + 47;
      ctx.save(); ctx.translate(bx - 14, by + 10); ctx.scale(0.27, 0.27);
      SH.blob(ctx, { x: -170, y: -50, w: 340, h: 110, R: 30, pal: PAL.ink, spec: 30, line: 4, shape: c => { c.beginPath(); c.ellipse(0, 20, 160, 36, 0, 0, 7); c.fill(); } });
      ctx.translate(0, -70); draw(ctx, { k: 0.45, drips: 0, slit: 1.2, sewn: true, echoes: false, nib: 'broken' }); ctx.restore();
      PR.speed(ctx, [[bx + 30, by - 26, bx + 46, by - 50], [bx + 44, by + 6, bx + 66, by - 4], [bx - 36, by - 26, bx - 52, by - 46]], C.ink, 3);
      UI.word(ctx, 'CRACK!', P.edge + 10, P.box.y + 4, 30, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx - 10, by - 2, 1, true, P.edge + 14, P.box.y + 60);
    }
  ];
  return {
    key: 'rules', no: '03', name: 'THE SHAPESHIFTER', type: 'CHANGES THE RULES ON YOU', zhName: '变形墨鬼', zhType: '随时改规则',
    pupil: 'TWO PUPILS', zhPupil: '两个瞳孔', strength: 'MEDIUM', sfx: ['BLOOP!', 'SCRITCH!', 'CRACK!'],
    clause: '6', quote: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.',
    keys: ['at any time', 'continued occupancy constitutes acceptance'],
    hero, mini, story, draw,
    reveal: 'Ink bleeds out of the words "at any time" and rises in the margin as a living ink drop, which scribbles over the house rules again and again with its pen-nib hand.',
    result: 'The nib cracks in two and the ink collapses into a puddle.',
    caps: [
      ['Ink bleeds out of the words "at any time", runs along the gap under the line and rises in the margin.', '墨水从"at any time"（随时）这几个字里渗出来，沿着行间空隙流到页边，长成一只鬼。'],
      ['Beside the clause it scribbles over the house rules again and again: struck out, struck out, NEW! The clause itself is not touched.', '它在条款旁边把"规则"一张张改：划掉、划掉、换新的！条款原文一个字不动。'],
      ['Back in its box, awake; dashed outlines show it is never the same shape twice.', '回到自己的小框里，醒着；虚线轮廓表示它的形状一直在变。'],
      ['Hold: the nib cracks in two and the ink collapses into a puddle.', '按住：笔尖裂成两半，墨水塌成一滩。']
    ]
  };
})();

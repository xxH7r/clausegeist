// 08 THE FOG LURKER, trap type "vague" (VAGUE ON PURPOSE). A bank of fog with vague words drifting inside it.
// Family trait: the torn slit in the fog; the eye is clouded over, with no pupil at all (it never says exactly).
window.SPC = window.SPC || {};
SPC.vague = (() => {
  const { C, rng } = L, { PAL } = PR;
  const PUFFS = [[-92, 14, 52], [-46, -36, 66], [24, -50, 72], [92, -8, 56], [64, 40, 52], [-12, 42, 60], [-118, 52, 36], [122, 44, 34], [-150, 70, 22], [156, 72, 20]];
  // origin: centre of the fog bank. p: look, open, sewn, spread (0..1 blown apart), words, tendril
  function draw(ctx, p = {}) {
    const sp = p.spread || 0, r = rng(81);
    const pf = PUFFS.map(([x, y, q], i) => [x + sp * (x * 0.6 + 60 + r() * 40), y + sp * (y * 0.4 - 10 + (r() - 0.5) * 30), q * (1 - sp * 0.45)]);
    const shape = c => {
      for (const [x, y, q] of pf) { c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); }
      if (p.tendril !== false && sp < 0.3) { c.fill(SH.tube(SH.bez([-120, 60], [-190, 90], [-200, 150], [-260, 140], 30), t => 22 * (1 - t) + 3).path);
        c.fill(SH.tube(SH.bez([90, 70], [120, 120], [70, 160], [110, 200], 30), t => 18 * (1 - t) + 3).path); }
    };
    SH.glow(ctx, shape, 'rgba(198,240,74,.22)', 24);
    SH.blob(ctx, { x: -300, y: -140, w: 600, h: 370, shape, R: 46, profile: 'dome', soft: 4, pal: PAL.fog, hatch: 0, line: 2.2, lineMax: 1.4, alpha: p.alpha ?? 0.95,
      bands: [0.9, 0.66, 0.4] });
    if (p.words !== false) { // vague words dissolving inside it
      ctx.save(); ctx.font = `italic 19px 'Libre Caslon Text'`; ctx.fillStyle = 'rgba(90,47,140,.5)';
      for (const [t, x, y, a] of [['reasonable', -150, 30, -0.1], ['appropriate', 40, 66, 0.06], ['may', -70, -64, -0.05], ['as needed', 84, -60, 0.1]]) { ctx.save(); ctx.translate(x + sp * 120, y); ctx.rotate(a); ctx.globalAlpha = 1 - sp; ctx.fillText(t, 0, 0); ctx.restore(); }
      ctx.restore();
    }
    if (sp > 0.6) return;
    const sk = p.slit ?? 1;
    SLIT.draw(ctx, -4, -6, { hw: 62 * sk, th: 26 * sk, bh: 22 * sk, seed: 81, lip: [PAL.fog.hi, PAL.fog.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('vague', 30 * sk, p.look || [-0.15, 0.1]) });
  }
  // a soft haze behind words (drawn under the ink, so the words stay crisp on top)
  function haze(ctx, rects, alpha = 0.75) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.filter = 'blur(5px)'; ctx.fillStyle = '#d9cdef';
    for (const q of rects) { ctx.beginPath(); ctx.ellipse((q.x0 + q.x1) / 2, q.y - 5, (q.x1 - q.x0) / 2 + 16, 17, 0, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function curl(ctx, x, y, w, dir = 1, a = 0.9, th = 6) { // a wisp of fog sitting in an empty gap
    ctx.save(); ctx.globalAlpha = a;
    SH.blob(ctx, { x: x - 10, y: y - 14, w: w + 20, h: 28, R: Math.max(2, th * 1.1), profile: 'dome', pal: PAL.fog, line: 1.2, hatch: 0,
      shape: c => { c.fill(SH.tube(SH.bez([x, y], [x + w * 0.3, y - th * 1.3 * dir], [x + w * 0.7, y + th * 1.3 * dir], [x + w, y], 30), t => th * Math.sin(Math.PI * t) + 1).path); } });
    ctx.restore();
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 290, r: 250, fy: 560, frx: 200 });
    const ox = W / 2 + 30, oy = 290, s = 1.45;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); draw(ctx, { look: [-0.2, 0.15] }); ctx.restore();
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(0, -2), 740, 110, 'NO PUPIL: A CLOUDED, MILKY EYE', '没有瞳孔：一只蒙了雾的白眼', 'right'],
      [...X(-56, -12), 40, 110, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(100, 62), 740, 520, 'VAGUE WORDS DISSOLVING IN IT', '模糊的字眼在里面化开', 'right'],
      [...X(-240, 140), 40, 600, 'TENDRILS: CREEP INTO THE GAPS', '雾须：钻进字缝', 'left'],
      [...X(110, -40), 740, 200, 'BODY: A BANK OF FOG', '身体：一团浓雾', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx + 2, cy - 6); ctx.scale(0.3, 0.3);
    draw(ctx, { tendril: false, words: false, slit: 1.2, open: st === 'rest' ? 0.72 : 1, look: st === 'awake' ? [-0.5, 0.1] : [-0.1, 0.3] }); ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 8, cy - 12, { hw: 34, th: 15, bh: 12, seed: 81, sewn: true });
    curl(ctx, cx + 14, cy + 18, 32, 1, 0.8);
  }
  const story = [
    (ctx, P) => { // 1 enters: fog seeps up out of the empty gaps above and below the clause
      for (const [y, d] of [[P.gapAbove, 1], [P.gapBelow, -1]]) { curl(ctx, P.colX + 30, y, 150, d, 0.85); curl(ctx, P.colX + 230, y + 2, 120, -d, 0.8); curl(ctx, P.colX + 380, y, 110, d, 0.85); }
      PR.path(ctx, [[P.colX + P.colW - 20, P.gapAbove - 2], [P.box.x + 20, P.box.y + 20]], C.purple, 2, [3, 6], true);
      ctx.save(); ctx.translate(P.box.x + 60, P.box.y + 44); ctx.scale(0.22, 0.22); draw(ctx, { tendril: false, words: false, slit: 1.2, open: 0.4, alpha: 0.7 }); ctx.restore();
      UI.word(ctx, 'HSSSS...', P.edge + 6, P.box.y + 12, 24, -0.1, C.cream, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: fog wraps itself around the vague words; it sits in the gaps and behind the ink, the words stay crisp
      const rr = [...P.find('reasonable times'), ...P.find('any purpose Landlord deems appropriate')];
      haze(ctx, rr); TXT.draw(ctx, P.T, PR.DOC.ink);
      TXT.underline(ctx, P.T, SPC.vague.quote, PR.DOC.stripe, 2); for (const k of SPC.vague.keys) TXT.underline(ctx, P.T, k, PR.DOC.key, 2.3);
      for (const q of rr) { curl(ctx, q.x0 - 6, q.y - 18, q.x1 - q.x0 + 12, 1, 0.9, 2.6); curl(ctx, q.x0 - 4, q.y + 10, q.x1 - q.x0 + 8, -1, 0.9, 2.4); }
      ctx.save(); ctx.translate(P.box.x + 62, P.box.y + 46); ctx.scale(0.32, 0.32); draw(ctx, { words: false, slit: 1.15, look: [-0.7, 0.2] }); ctx.restore();
      UI.word(ctx, 'WHOOO...', P.edge + 6, P.box.y + 130, 24, -0.1, C.cream, C.purple, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'WEAK'); },
    (ctx, P) => { // 4 exorcised: blown away
      const bx = P.box.x + 58, by = P.box.y + 47;
      ctx.save(); ctx.translate(P.edge + 10, by - 4); ctx.scale(0.24, 0.24); draw(ctx, { words: false, tendril: false, spread: 1, alpha: 0.7 }); ctx.restore();
      PR.speed(ctx, [[bx - 60, by - 30, bx + 10, by - 34], [bx - 64, by + 4, bx + 20, by + 2], [bx - 58, by + 34, bx + 6, by + 38], [P.edge - 10, by - 40, P.edge + 60, by - 46]], C.purple, 3);
      remnant(ctx, bx, by);
      UI.word(ctx, 'WHOOSH!', P.edge + 6, P.box.y + 130, 26, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 4, by + 4, 1, false);
    }
  ];
  return {
    key: 'vague', no: '08', name: 'THE FOG LURKER', type: 'VAGUE ON PURPOSE', zhName: '迷雾潜伏者', zhType: '故意含糊',
    pupil: 'NONE (CLOUDED)', zhPupil: '没有（蒙雾的白眼）', strength: 'WEAK', sfx: ['HSSSS...', 'WHOOO...', 'WHOOSH!'],
    clause: '7', quote: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.',
    keys: ['reasonable times', 'any purpose Landlord deems appropriate'],
    hero, mini, story, draw,
    reveal: 'Fog seeps up out of the gaps around the clause and wraps itself around the vague words, staying behind the ink.',
    result: 'Blown away: the words are left sharp and clear.',
    caps: [
      ['Fog seeps up out of the empty gaps above and below the clause and drifts into the margin.', '雾从条款上下的空隙里冒出来，飘向页边。'],
      ['It wraps itself around the vague words, "reasonable times" and "any purpose Landlord deems appropriate". It stays in the gaps and behind the ink, so the words stay sharp.', '它缠住那几个含糊的词："reasonable times"（合理时间）和"any purpose Landlord deems appropriate"（房东认为合适的任何目的）。雾只在空隙里、在墨迹下面，字照样清楚。'],
      ['Back in its box, awake, its milky eye never quite focusing.', '回到自己的小框里，醒着，那只白眼永远对不准焦。'],
      ['Hold: WHOOSH, the fog is blown away and the words are left sharp and clear.', '按住："呼"地一下雾被吹散，字干干净净地露出来。']
    ]
  };
})();

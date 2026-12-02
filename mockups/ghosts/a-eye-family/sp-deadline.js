// 07 THE HOURGLASS GHOUL, trap type "deadline" (HIDDEN DEADLINE). A bone-framed hourglass; its face is in the sand you
// have left, so it sinks as time runs out. Family trait: the torn slit in the sand; the pupil is an hourglass.
// The sample lease has no deadline trap, so its sheet uses an example clause (marked as such).
window.SPC = window.SPC || {};
SPC.deadline = (() => {
  const { C } = L, { PAL } = PR;
  const cap = { hi: '#8a6cc4', base: '#4a2b80', shade: '#2c1656', core: '#150a2a', rim: '#f8d33a' };
  function glass(k) {
    const p = new Path2D(), h = 148 * k;
    p.moveTo(-58, -h); p.bezierCurveTo(-84, -h * 0.74, -76, -h * 0.27, -8, -6); p.lineTo(-8, 6); p.bezierCurveTo(-76, h * 0.27, -84, h * 0.74, -58, h);
    p.lineTo(58, h); p.bezierCurveTo(84, h * 0.74, 76, h * 0.27, 8, 6); p.lineTo(8, -6); p.bezierCurveTo(76, -h * 0.27, 84, -h * 0.74, 58, -h); p.closePath(); return p;
  }
  // origin: centre (the neck). p: look, open, sewn, k (height), level (0..1 sand left on top), still (no stream)
  function draw(ctx, p = {}) {
    const k = p.k ?? 1, h = 148 * k, G = glass(k), lvl = p.level ?? 0.7, sk = p.slit ?? 1;
    const top = -h + (1 - lvl) * (h - 30);
    // posts (bones) behind the glass
    for (const s of [-1, 1]) SH.blob(ctx, { x: s * 80 - 16, y: -h - 6, w: 32, h: h * 2 + 12, R: 7, pal: PAL.bone, hatch: 4, line: 2,
      shape: c => { c.beginPath(); c.roundRect(s * 80 - 6, -h, 12, h * 2, 6); c.fill(); for (const y of [-h + 8, 0, h - 8]) { c.beginPath(); c.ellipse(s * 80, y, 11, 8, 0, 0, 7); c.fill(); } } });
    ctx.save(); ctx.fillStyle = 'rgba(220,210,255,.18)'; ctx.fill(G); ctx.restore();
    // sand: top heap (holding the face), stream, bottom pile
    SH.blob(ctx, { x: -90, y: -h - 4, w: 180, h: h + 8, R: 26, profile: 'dome', pal: PAL.sand, hatch: 4, line: 2.2,
      shape: c => { c.save(); c.clip(G); c.beginPath(); c.moveTo(-90, top); c.quadraticCurveTo(0, top + 22, 90, top); c.lineTo(90, 2); c.lineTo(-90, 2); c.fill(); c.restore(); } });
    const pileTop = h - (h - 20) * (1 - lvl) * 0.9 - 14;
    SH.blob(ctx, { x: -90, y: 0, w: 180, h: h + 6, R: 22, profile: 'dome', pal: PAL.sand, hatch: 4, line: 2.2,
      shape: c => { c.save(); c.clip(G); c.beginPath(); c.moveTo(-90, h); c.lineTo(-70, h - 4); c.quadraticCurveTo(0, pileTop - 30, 70, h - 4); c.lineTo(90, h); c.lineTo(90, h + 4); c.lineTo(-90, h + 4); c.fill(); c.restore(); } });
    if (!p.still) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, pileTop); ctx.stroke(); ctx.strokeStyle = PAL.sand.base; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore(); }
    // the face in the sand
    SLIT.draw(ctx, 0, Math.max(top + 46 * sk, -h * 0.45), { hw: 44 * sk, th: 19 * sk, bh: 16 * sk, seed: 71, lip: [PAL.sand.hi, PAL.sand.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('deadline', 22 * sk, p.look || [-0.2, 0.2]) });
    // glass highlights and keyline
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-50, -h * 0.8); ctx.quadraticCurveTo(-66, -h * 0.55, -44, -h * 0.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-50, h * 0.3); ctx.quadraticCurveTo(-66, h * 0.55, -54, h * 0.78); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(G); ctx.restore();
    // caps
    for (const s of [-1, 1]) SH.blob(ctx, { x: -104, y: s < 0 ? -h - 40 : h - 6, w: 208, h: 46, R: 11, pal: cap, hatch: 4, spec: 26, specT: 0.7, line: 2.4,
      shape: c => { c.beginPath(); c.roundRect(-98, s < 0 ? -h - 34 : h, 196, 34, 10); c.fill(); } });
  }
  function tag(ctx, x, y, a, text, sz = 22) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.font = `${sz}px ${L.F.display}`;
    const w = ctx.measureText(text).width + 22, hh = sz * 1.4;
    const p = new Path2D(); p.moveTo(0, hh / 2); p.lineTo(12, 0); p.lineTo(w, 0); p.lineTo(w, hh); p.lineTo(12, hh); p.closePath();
    L.plate(ctx, p, C.cream, 2.4, [1.5, 1.5]); ctx.fillStyle = C.red; ctx.fillText(text, 16, hh * 0.76);
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(9, hh / 2, 2.6, 0, 7); ctx.fill(); ctx.restore();
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 300, r: 250, fy: 566, frx: 150 });
    const ox = W / 2 + 56, oy = 304, s = 1.3;
    ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox + 80 * s, oy - 60 * s); ctx.quadraticCurveTo(ox + 140, oy - 40, ox + 156, oy + 6); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); draw(ctx, { level: 0.62, look: [-0.3, 0.3] }); ctx.restore();
    tag(ctx, ox + 150, oy - 6, 0.18, '3 DAYS');
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(0, -62), 740, 200, 'PUPIL: AN HOURGLASS', '瞳孔：沙漏形', 'right'],
      [...X(-34, -70), 40, 170, 'TORN SLIT + ONE EYE, IN THE SAND', '撕开的裂缝 + 一只眼，长在沙子里', 'left'],
      [...X(-60, -18), 40, 290, 'ITS FACE IS THE TIME YOU HAVE LEFT', '它的脸就是你剩下的时间', 'left'],
      [...X(0, 60), 40, 420, 'TIME RUNNING OUT', '时间在漏光', 'left'],
      [...X(80, 100), 740, 500, 'POSTS: BONES', '柱子：骨头', 'right'],
      [ox + 210, oy + 30, 740, 380, 'THE HIDDEN DEADLINE', '藏起来的期限', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx, cy - 10); ctx.scale(0.22, 0.22);
    draw(ctx, { k: 0.72, slit: 1.6, level: st === 'awake' ? 0.66 : 0.8, still: st === 'rest', open: st === 'rest' ? 0.72 : 1, look: st === 'awake' ? [-0.5, 0.1] : [-0.1, 0.3] }); ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 10, cy - 12, { hw: 34, th: 15, bh: 12, seed: 71, sewn: true });
    ctx.save(); ctx.translate(cx + 30, cy + 16); ctx.rotate(Math.PI / 2); ctx.scale(0.11, 0.11); draw(ctx, { k: 0.8, level: 0.5, still: true, sewn: true }); ctx.restore();
  }
  const story = [
    (ctx, P) => { // 1 enters: a ghost copy of "three (3) days" lifts out of the words and twists into an hourglass
      // (the copy travels along the empty band under its line into the margin; it never crosses other words)
      const r = P.find('three (3) days')[0], bx = P.box.x + 58, by = P.box.y + 50, band = r.y + 10;
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.moveTo(r.x0, r.y + 4); ctx.lineTo(r.x1, r.y + 4); ctx.stroke(); ctx.restore();
      PR.path(ctx, [[r.x0 + 30, band], [P.colX + P.colW + 4, band], [P.box.x + 10, P.box.y + 6]], '#a2760a', 2, [3, 6], false);
      ctx.save(); ctx.font = `italic 14px 'Libre Caslon Text'`; ctx.fillStyle = 'rgba(122,74,8,.85)'; ctx.translate(P.box.x + 6, P.box.y + 2); ctx.rotate(-0.1); ctx.fillText('three (3) days', 0, 0); ctx.restore();
      ctx.save(); ctx.strokeStyle = PAL.sand.shade; ctx.lineWidth = 2.4; for (const rr of [28, 40]) { ctx.beginPath(); ctx.arc(bx, by, rr, -0.2, 2.2); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.5); ctx.scale(0.2, 0.2); draw(ctx, { k: 0.72, slit: 1.6, level: 1, still: true, look: [-0.6, 0.2], open: 0.6 }); ctx.restore();
      UI.word(ctx, 'TICK!', P.edge + 12, P.box.y + 40, 32, -0.12, C.yellow, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: it flips itself over and the sand starts to run; the countdown falls out beside the clause
      const bx = P.box.x + 58, by = P.box.y + 46;
      PR.path(ctx, [[bx - 46, by - 30], [bx - 20, by - 66], [bx + 30, by - 64], [bx + 48, by - 34]], C.purple, 2.6, [1, 0], true);
      ctx.save(); ctx.translate(bx, by - 4); ctx.scale(0.22, 0.22); draw(ctx, { k: 0.72, slit: 1.6, level: 0.86, look: [-0.7, 0.2] }); ctx.restore();
      ctx.save(); ctx.font = `20px ${L.F.display}`; ctx.fillStyle = C.cream; [['3', 0, 0], ['2', 24, 34], ['1', 8, 70]].forEach(([t, x, y]) => ctx.fillText(t, P.edge + 20 + x, P.box.y + 4 + y)); ctx.restore();
      UI.word(ctx, 'TICK TOCK!', P.edge + 2, P.box.y + 130, 20, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'STRONG'); },
    (ctx, P) => { // 4 exorcised: laid on its side, the sand stops: time is no longer running against you
      const bx = P.box.x + 58, by = P.box.y + 47;
      ctx.save(); ctx.translate(bx, by + 2); ctx.rotate(Math.PI / 2); ctx.scale(0.22, 0.22); draw(ctx, { k: 0.8, slit: 1.4, level: 0.5, still: true, sewn: true }); ctx.restore();
      PR.speed(ctx, [[bx - 44, by - 30, bx - 30, by - 18], [bx + 44, by - 30, bx + 30, by - 18]], C.ink, 3);
      UI.word(ctx, 'CLUNK!', P.edge + 10, P.box.y + 4, 30, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 4, by + 4, 1, true, P.edge + 14, P.box.y + 60);
    }
  ];
  return {
    key: 'deadline', no: '07', name: 'THE HOURGLASS GHOUL', type: 'HIDDEN DEADLINE', zhName: '沙漏食尸鬼', zhType: '暗藏期限',
    pupil: 'HOURGLASS', zhPupil: '沙漏', strength: 'STRONG', sfx: ['TICK!', 'TICK TOCK!', 'CLUNK!'],
    clause: '11', quote: 'Tenant shall report any defect in the Premises in writing within three (3) days after move-in. Defects not reported within that period shall be deemed to have been caused by Tenant.',
    keys: ['within three (3) days after move-in', 'deemed to have been caused by Tenant'],
    hero, mini, story, draw,
    note: 'Example clause 11 is not in the sample lease (the lease has no deadline trap); written for this sheet only.',
    reveal: 'A ghost copy of "three (3) days" lifts out of the words and twists into an hourglass that flips itself and starts the sand running.',
    result: 'Laid on its side: the sand stops.',
    caps: [
      ['A ghost copy of "three (3) days" lifts out of the words and twists into an hourglass in the margin.', '"three (3) days"（三天）这几个字的虚影从字里浮起来，在页边拧成一个沙漏。'],
      ['It flips itself over and the sand starts to run: 3, 2, 1 drop out beside the clause.', '它自己翻过来，沙子开始往下漏：3、2、1 在条款旁边一个个掉出来。'],
      ['Back in its box, sand trickling, awake. Its face sinks as the sand runs out.', '回到自己的小框里，沙子在漏，醒着。沙子越漏，它的脸越往下沉。'],
      ['Hold: it is laid on its side and the sand stops.', '按住：沙漏被放倒，沙子停住不漏。']
    ]
  };
})();

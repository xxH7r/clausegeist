// 04 THE DEAD WEIGHT, trap type "risk" (PUTS THE RISK ON YOU). A cast-iron "1 TON" weight lowered onto you on a rope.
// Family trait: the torn slit across its face, under a heavy half-closed lid; the pupil is a little weight.
window.SPC = window.SPC || {};
SPC.risk = (() => {
  const { C } = L, { PAL } = PR;
  const side = { hi: '#f2a35a', base: '#b8520f', shade: '#7a3208', core: '#3c1604', rim: '#a77ae0' };
  const featherPal = { hi: '#ffffff', base: '#f7efd9', shade: '#c9b8e0', core: '#7d68ad', rim: '#f8d33a' };
  const trap = (k = 1) => { const p = new Path2D(), t = -190 * k; p.moveTo(-122, -6); p.quadraticCurveTo(-130, 0, -116, 0); p.lineTo(116, 0); p.quadraticCurveTo(130, 0, 122, -6);
    p.lineTo(84, t + 14); p.quadraticCurveTo(80, t, 62, t - 2); p.quadraticCurveTo(0, t - 12, -62, t - 2); p.quadraticCurveTo(-80, t, -84, t + 14); p.closePath(); return p; };
  // origin: centre of the base. p: look, open, sewn, k (height), rope (length above the handle), sink (dent shadow)
  function draw(ctx, p = {}) {
    const k = p.k ?? 1, t = -190 * k;
    if (p.rope) SH.blob(ctx, { x: -14, y: t - 60 - p.rope, w: 28, h: p.rope + 40, R: 6, pal: PAL.rope, hatch: 0, line: 2,
      shape: c => { c.beginPath(); c.roundRect(-7, t - 56 - p.rope, 14, p.rope + 20, 6); c.fill(); },
      bump: c => { c.lineWidth = 2.4; for (let y = t - 56 - p.rope; y < t - 40; y += 9) { c.beginPath(); c.moveTo(-8, y); c.lineTo(8, y + 7); c.stroke(); } }, bumpAmt: -3, bumpBlur: 0.8 });
    SH.blob(ctx, { x: -60, y: t - 96, w: 120, h: 100, R: 11, pal: PAL.rawIron, hatch: 4, spec: 30, line: 2.2,
      shape: c => { c.lineWidth = 22; c.beginPath(); c.arc(0, t - 34, 34, Math.PI * 0.86, Math.PI * 2.14); c.stroke(); } });
    // extruded block for depth, then the painted front
    SH.blob(ctx, { x: -134, y: t - 22, w: 288, h: -t + 26, R: 6, pal: side, hatch: 4, line: 2.2, shape: c => { for (let s = 0; s <= 1.001; s += 0.1) { c.save(); c.translate(16 * s, -9 * s); c.fill(trap(k)); c.restore(); } } });
    SH.blob(ctx, { x: -134, y: t - 18, w: 268, h: -t + 22, R: 22, pal: PAL.weight, hatch: 5, spec: 22, specT: 0.7, line: 2.6, shape: c => c.fill(trap(k)),
      bump: c => { c.font = `${74 * k}px Bangers`; c.textAlign = 'center'; c.fillText('1 TON', 0, -24 * k); }, bumpAmt: 6, bumpBlur: 1.4,
      paints: [{ pal: PAL.rawIron, draw: c => { for (const [x, y, r] of [[-108, -20, 14], [96, -150 * k, 11], [-70, -170 * k, 8], [112, -30, 9]]) { c.beginPath(); c.ellipse(x, y, r * 1.4, r, 0.5, 0, 7); c.fill(); } } }] });
    const sk = p.slit ?? 1;
    SLIT.draw(ctx, 0, -122 * k, { hw: 70 * sk, th: 28 * sk, bh: 24 * sk, seed: 31, lip: [PAL.weight.hi, PAL.weight.shade], open: (p.open ?? 1) * 0.86, sewn: p.sewn,
      eye: PR.eye('risk', 33 * sk, p.look || [-0.15, 0.35], { oy: 8 * sk }) });
    // the heavy lid: a thick iron brow pressing down on the eye
    ctx.save(); ctx.translate(0, -122 * k);
    SH.blob(ctx, { x: -80 * sk, y: -46 * sk, w: 160 * sk, h: 40 * sk, R: 8 * sk, pal: PAL.weight, hatch: 0, spec: 22, specT: 0.7, line: 2.4,
      shape: c => { c.beginPath(); c.moveTo(-74 * sk, -12 * sk); c.quadraticCurveTo(0, -42 * sk, 74 * sk, -12 * sk); c.quadraticCurveTo(0, -24 * sk, -74 * sk, -12 * sk); c.fill(); } });
    ctx.restore();
  }
  function feather(ctx, x, y, s, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    const vane = new Path2D(); vane.moveTo(0, -70); vane.bezierCurveTo(30, -50, 34, 10, 6, 62); vane.lineTo(-2, 62); vane.bezierCurveTo(-30, 20, -30, -40, 0, -70); vane.closePath();
    SH.blob(ctx, { x: -40, y: -80, w: 80, h: 150, R: 10, pal: featherPal, hatch: 0, line: 2.2, shape: c => c.fill(vane),
      bump: c => { c.lineWidth = 2; for (let i = -50; i < 50; i += 12) { c.beginPath(); c.moveTo(0, i); c.lineTo(24, i - 14); c.moveTo(0, i + 4); c.lineTo(-22, i - 10); c.stroke(); } }, bumpAmt: -3, bumpBlur: 1 });
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1, -66); ctx.quadraticCurveTo(4, 10, 0, 86); ctx.stroke();
    ctx.restore();
  }
  // crushed contract sheet under it, and crease lines in paper
  function creases(ctx, x, y, w, col = 'rgba(90,47,140,.55)') {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (const [a, l] of [[-2.7, 1], [-2.95, 0.7], [-0.35, 0.9], [-0.15, 0.6], [3.0, 0.5], [0.1, 0.55]]) { ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * w * 0.4, y + Math.sin(a) * 6); ctx.lineTo(x + Math.cos(a) * w * (0.4 + l * 0.5), y + Math.sin(a) * w * 0.35 * l); ctx.stroke(); }
    ctx.restore();
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 290, r: 250, fy: 540, frx: 230 });
    // the crushed contract
    const sheet = new Path2D(); sheet.moveTo(170, 500); sheet.lineTo(600, 486); sheet.lineTo(650, 548); sheet.lineTo(120, 566); sheet.closePath();
    L.plate(ctx, sheet, PR.DOC.paper, 3, [2, 2]);
    ctx.save(); ctx.strokeStyle = 'rgba(22,17,15,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(190 + i * 6, 512 + i * 12); ctx.lineTo(300 + i * 5, 508 + i * 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(470, 502 + i * 12); ctx.lineTo(590 + i * 6, 498 + i * 12); ctx.stroke(); } ctx.restore();
    creases(ctx, 390, 524, 330, 'rgba(22,17,15,.45)');
    const ox = W / 2 + 6, oy = 530, s = 1.32;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); draw(ctx, { rope: 160, look: [-0.25, 0.45] }); ctx.restore();
    PR.puff(ctx, 210, 520, 30, 3, PR.PAL.fog); PR.puff(ctx, 590, 516, 26, 4, PR.PAL.fog);
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(0, -112), 740, 160, 'PUPIL: A LITTLE WEIGHT', '瞳孔：一个小秤砣', 'right'],
      [...X(-50, -150), 40, 150, 'HEAVY IRON LID OVER THE SLIT', '沉重的铁眼皮压着裂缝', 'left'],
      [...X(-60, -112), 40, 236, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(60, -30), 740, 380, 'BODY: A 1-TON IRON WEIGHT', '身体：一吨重的铁砣', 'right'],
      [...X(0, -330), 410, 60, 'LOWERED ONTO YOU ON A ROPE', '用绳子放到你身上', 'left'],
      [...X(-150, -4), 40, 470, 'THE CONTRACT, CRUSHED UNDER IT', '被它压扁的合同', 'left']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx, cy + 18); ctx.scale(0.3, 0.3);
    draw(ctx, { k: 0.76, slit: 1.18, open: st === 'rest' ? 0.6 : 0.9, look: st === 'awake' ? [-0.55, 0.3] : [-0.1, 0.45] }); ctx.restore();
    creases(ctx, cx, cy + 19, 70);
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 8, cy - 10, { hw: 34, th: 15, bh: 12, seed: 31, sewn: true });
    feather(ctx, cx + 34, cy + 2, 0.24, 0.9);
  }
  const story = [
    (ctx, P) => { // 1 enters: dropped from the top of the page on its rope
      const bx = P.box.x + 58;
      ctx.fillStyle = 'rgba(48,18,84,.25)'; ctx.beginPath(); ctx.ellipse(bx, P.box.y + 74, 34, 7, 0, 0, 7); ctx.fill();
      PR.speed(ctx, [[bx - 44, P.box.y - 70, bx - 44, P.box.y - 20], [bx + 46, P.box.y - 90, bx + 46, P.box.y - 30], [bx - 30, P.box.y - 110, bx - 30, P.box.y - 64]], C.ink, 3);
      ctx.save(); ctx.translate(bx, P.box.y - 6); ctx.scale(0.3, 0.3); draw(ctx, { k: 0.76, slit: 1.18, rope: 600, look: [-0.2, 0.7] }); ctx.restore();
      UI.word(ctx, 'WHOOSH!', P.edge + 4, P.box.y + 20, 24, -0.12, C.cream, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: THUD, it lands beside the clause; the margin paper dents and creases, never the words
      const bx = P.box.x + 58, gy = P.box.y + 72;
      ctx.save(); ctx.fillStyle = 'rgba(48,18,84,.28)'; ctx.beginPath(); ctx.ellipse(bx + 2, gy, 52, 9, 0, 0, 7); ctx.fill(); ctx.restore();
      creases(ctx, bx, gy, 110);
      ctx.save(); ctx.strokeStyle = 'rgba(90,47,140,.5)'; ctx.lineWidth = 1.6; // creases running out along the empty gaps above and below the clause
      for (const yy of [P.gapAbove, P.gapBelow]) { ctx.beginPath(); ctx.moveTo(P.box.x - 6, yy + (yy > gy ? -4 : 4)); ctx.lineTo(P.colX + P.colW - 140, yy); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.translate(bx, gy + 2); ctx.scale(0.3, 0.3); draw(ctx, { k: 0.76, slit: 1.18, look: [-0.6, 0.3], open: 0.8 }); ctx.restore();
      PR.puff(ctx, bx - 50, gy - 4, 13, 5); PR.puff(ctx, bx + 52, gy - 6, 12, 6);
      UI.word(ctx, 'THUD!', P.edge + 6, P.box.y + 30, 34, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'MEDIUM'); },
    (ctx, P) => { // 4 exorcised: POOF, the weight turns into a feather that floats away
      const bx = P.box.x + 58, by = P.box.y + 47;
      PR.puff(ctx, bx, by + 6, 30, 8); remnant(ctx, bx, by);
      feather(ctx, P.edge + 44, P.box.y - 18, 0.38, -0.5);
      PR.path(ctx, [[bx + 30, by - 30], [P.edge + 10, P.box.y - 30], [P.edge + 30, P.box.y - 46]], C.cream, 2, [4, 6], false);
      UI.word(ctx, 'POOF!', P.edge + 10, P.box.y + 70, 30, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 6, by + 4, 1, false);
    }
  ];
  return {
    key: 'risk', no: '04', name: 'THE DEAD WEIGHT', type: 'PUTS THE RISK ON YOU', zhName: '千斤死砣', zhType: '风险压给你',
    pupil: 'A LITTLE WEIGHT', zhPupil: '小秤砣', strength: 'MEDIUM', sfx: ['WHOOSH!', 'THUD!', 'POOF!'],
    clause: '5', quote: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.',
    keys: ['all repairs', 'regardless of the cause of the damage'],
    hero, mini, story, draw, feather,
    reveal: 'Dropped from the top of the page on a rope, it lands THUD beside the clause; the margin dents and creases.',
    result: 'POOF: the weight turns into a feather and floats away.',
    caps: [
      ['It drops from the top of the page on its rope, straight down the margin.', '它从页面顶上顺着绳子掉下来，沿着页边直坠。'],
      ['THUD: it lands beside the clause. The margin paper dents and creases out along the gaps; the words are not touched.', '"咚"：它砸在条款旁边。页边的纸被压出凹痕，折痕沿着空隙散开；字一个不碰。'],
      ['Back in its box, sunk into the paper, heavy-lidded and awake.', '回到自己的小框里，压陷在纸里，眼皮沉沉地醒着。'],
      ['Hold: POOF, the weight turns into a feather and floats away.', '按住："噗"，铁砣变成一根羽毛飘走。']
    ]
  };
})();

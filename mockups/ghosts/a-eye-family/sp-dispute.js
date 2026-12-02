// 06 THE HANGING JUDGE, trap type "dispute" (DISPUTES STACKED AGAINST YOU). A gavel in a powdered judge's wig that
// slams down and cracks the paper. Family trait: the torn slit across the gavel head; a red, cat-slit pupil.
window.SPC = window.SPC || {};
SPC.dispute = (() => {
  const { C, rng } = L, { PAL } = PR;
  const brass = PAL.gold, endWood = { hi: '#ffd29a', base: '#d98a46', shade: '#9c5420', core: '#4c240a', rim: '#f8d33a' };
  const curls = (() => { const r = rng(61), out = [];
    for (let row = 0; row < 3; row++) { const n = 7 - row, y = -62 - row * 20, w = 110 - row * 24; for (let i = 0; i < n; i++) out.push([-w + (2 * w) * i / (n - 1) + (r() - 0.5) * 4, y + (r() - 0.5) * 4, 17 - row * 1.5]); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) out.push([s * (128 + (i % 2) * 4), -40 + i * 26, 15]);
    return out; })();
  function soundBlock(ctx) {
    SH.blob(ctx, { x: -130, y: 60, w: 260, h: 80, R: 12, pal: PAL.wood, hatch: 4, line: 2.4,
      shape: c => { c.beginPath(); c.ellipse(0, 112, 118, 22, 0, 0, Math.PI); c.lineTo(-118, 88); c.ellipse(0, 88, 118, 22, 0, Math.PI, 0); c.lineTo(118, 112); c.fill(); } });
  }
  // origin: centre of the gavel head. p: look, open, sewn, handle ('down' | 'snapped' | false), wig (true | 'off'), block
  function draw(ctx, p = {}) {
    const sk = p.slit ?? 1;
    if (p.block) soundBlock(ctx);
    if (p.handle !== false) {
      const snapped = p.handle === 'snapped', len = snapped ? 80 : 210;
      SH.blob(ctx, { x: -60, y: 30, w: 120, h: len + 60, R: 12, pal: PAL.wood, hatch: 4, spec: 20, specT: 0.75, line: 2.4,
        shape: c => { c.beginPath(); c.moveTo(-12, 40); c.lineTo(12, 40); c.lineTo(9, 40 + len); if (snapped) { c.lineTo(4, 30 + len); c.lineTo(-2, 46 + len); c.lineTo(-9, 36 + len); } c.lineTo(-9, 40 + len); c.fill(); if (!snapped) { c.beginPath(); c.ellipse(0, 40 + len + 10, 20, 15, 0, 0, 7); c.fill(); } } });
    }
    // head: a horizontal drum with its right end face showing
    SH.blob(ctx, { x: 96, y: -64, w: 48, h: 128, R: 10, pal: endWood, hatch: 4, line: 2.4, shape: c => { c.beginPath(); c.ellipse(118, 0, 20, 56, 0, 0, 7); c.fill(); },
      bump: c => { c.lineWidth = 2; for (const r of [14, 30, 44]) { c.beginPath(); c.ellipse(118, 0, r * 0.36, r, 0, 0, 7); c.stroke(); } }, bumpAmt: -2.5, bumpBlur: 1 });
    SH.blob(ctx, { x: -132, y: -62, w: 256, h: 124, R: 30, pal: PAL.wood, hatch: 5, spec: 18, specT: 0.78, line: 2.6,
      shape: c => { c.beginPath(); c.roundRect(-126, -56, 244, 112, [24, 6, 6, 24]); c.fill(); },
      bump: c => { c.lineWidth = 1.6; for (let y = -44; y < 50; y += 13) { c.beginPath(); c.moveTo(-120, y); c.bezierCurveTo(-60, y + 6, 20, y - 6, 116, y + 2); c.stroke(); } }, bumpAmt: -1.6, bumpBlur: 0.8,
      paints: [{ pal: brass, draw: c => { c.fillRect(-100, -60, 18, 120); c.fillRect(78, -60, 18, 120); } }] });
    SLIT.draw(ctx, -6, 4, { hw: 64 * sk, th: 27 * sk, bh: 22 * sk, seed: 61, lip: [PAL.wood.hi, PAL.wood.shade], open: p.open ?? 1, sewn: p.sewn,
      eye: PR.eye('dispute', 31 * sk, p.look || [-0.2, 0.2]) });
    if (p.wig !== false) {
      ctx.save(); if (p.wig === 'off') { ctx.translate(70, -120); ctx.rotate(0.6); }
      SH.blob(ctx, { x: -160, y: -120, w: 320, h: 200, R: 12, pal: PAL.wig, hatch: 0, line: 2.2, soft: 1.2,
        shape: c => { c.beginPath(); c.ellipse(0, -66, 112, 34, 0, 0, 7); c.fill(); for (const [x, y, r] of curls) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } } });
      ctx.restore();
    }
  }
  // a jagged crack in the paper: dark gap with a light edge
  function crack(ctx, pts, w = 3) {
    ctx.save(); ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
    ctx.strokeStyle = '#fff6dc'; ctx.lineWidth = w + 2.4; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x + 1, y + 1.5) : ctx.moveTo(x + 1, y + 1.5)); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore();
  }
  const jag = (x0, y0, x1, y1, n, amp, seed) => { const r = rng(seed), out = []; for (let i = 0; i <= n; i++) { const t = i / n; out.push([x0 + (x1 - x0) * t + (i && i < n ? (r() - 0.5) * amp * 0.4 : 0), y0 + (y1 - y0) * t + (i && i < n ? (r() - 0.5) * amp : 0)]); } return out; };
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 290, r: 250, fy: 566, frx: 230 });
    const ox = W / 2 - 40, oy = 236, s = 1.18, th = 0.3;
    // its sound block, cracked by the last blow
    ctx.save(); ctx.translate(ox + 175, 400); ctx.scale(0.9, 0.9); soundBlock(ctx); ctx.restore();
    crack(ctx, jag(ox + 120, 484, ox + 230, 476, 5, 10, 8), 2.4);
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); ctx.rotate(th); draw(ctx, { look: [-0.25, 0.25] }); ctx.restore();
    PR.speed(ctx, [[ox + 150, 140, ox + 190, 176], [ox + 176, 120, ox + 214, 150], [ox + 120, 168, ox + 160, 200]], C.cream, 3);
    const X = (x, y) => [ox + (x * Math.cos(th) - y * Math.sin(th)) * s, oy + (x * Math.sin(th) + y * Math.cos(th)) * s];
    return [
      [...X(-4, 6), 740, 330, 'PUPIL: A RED CAT SLIT', '瞳孔：红色猫眼竖瞳', 'right'],
      [...X(-56, -2), 40, 300, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(-40, -90), 40, 96, 'A POWDERED JUDGE\u2019S WIG', '法官的白色卷发套', 'left'],
      [...X(110, -30), 740, 96, 'HEAD: A GAVEL WITH BRASS BANDS', '头：带铜箍的法槌', 'right'],
      [ox + 175, 470, 740, 560, 'IT SLAMS DOWN AND CRACKS THE PAGE', '它一锤砸下，把纸砸裂', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx, cy - 6); ctx.scale(0.33, 0.33); ctx.rotate(-0.12);
    draw(ctx, { handle: false, slit: 1.25, open: st === 'rest' ? 0.7 : 1, look: st === 'awake' ? [-0.55, 0.15] : [-0.1, 0.35] }); ctx.restore();
    SH.blob(ctx, { x: cx - 40, y: cy + 10, w: 80, h: 28, R: 5, pal: PAL.wood, line: 1.6, shape: c => { c.beginPath(); c.roundRect(cx - 36, cy + 14, 72, 12, 5); c.fill(); } });
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 8, cy - 12, { hw: 34, th: 15, bh: 12, seed: 61, sewn: true });
    SH.blob(ctx, { x: cx + 10, y: cy + 4, w: 50, h: 24, R: 4, pal: PAL.wood, line: 1.5, shape: c => { c.save(); c.translate(cx + 32, cy + 16); c.rotate(-0.5); c.beginPath(); c.moveTo(-16, -4); c.lineTo(14, -4); c.lineTo(10, 0); c.lineTo(16, 4); c.lineTo(-16, 4); c.fill(); c.restore(); } });
  }
  const story = [
    (ctx, P) => { // 1 enters: it rises from behind the sheet, wig first, and swings up over the margin
      const bx = P.box.x + 58, by = P.box.y + 10;
      ctx.save(); ctx.strokeStyle = C.cream; ctx.lineWidth = 2.4; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(P.edge + 40, by + 90, 80, -2.6, -1.2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(bx + 30, by - 4); ctx.scale(0.3, 0.3); ctx.rotate(0.5); draw(ctx, { slit: 1.25, look: [-0.6, 0.4] }); ctx.restore();
      UI.word(ctx, 'ALL RISE!', P.edge + 2, P.box.y + 110, 22, -0.08, C.cream, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: BANG, it slams down beside the clause; cracks run through the margin and along the gaps, never the words
      const bx = P.box.x + 58, gy = P.box.y + 60, cx = P.colX + P.colW + 8;
      crack(ctx, [...jag(bx - 10, gy + 8, cx, P.gapBelow, 4, 10, 3), ...jag(cx, P.gapBelow, cx - 190, P.gapBelow + 1, 9, 5, 13).slice(1)], 2.6);
      crack(ctx, [...jag(bx + 6, gy - 34, cx, P.gapAbove, 4, 10, 4), ...jag(cx, P.gapAbove, cx - 130, P.gapAbove - 1, 7, 5, 14).slice(1)], 2.4);
      crack(ctx, jag(bx + 20, gy + 6, P.edge - 4, gy + 40, 4, 10, 5), 2.2);
      ctx.save(); ctx.translate(bx + 6, gy - 22); ctx.scale(0.3, 0.3); ctx.rotate(-0.1); draw(ctx, { slit: 1.25, look: [-0.7, 0.1] }); ctx.restore();
      PR.speed(ctx, [[bx - 50, gy - 60, bx - 36, gy - 40], [bx + 56, gy - 66, bx + 46, gy - 44]], C.ink, 3);
      UI.word(ctx, 'BANG!', P.edge + 8, P.box.y + 30, 34, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'STRONG'); },
    (ctx, P) => { // 4 exorcised: the handle snaps, the wig flies off, the crack is sewn up
      const bx = P.box.x + 58, by = P.box.y + 47, cx = P.colX + P.colW + 8;
      ctx.save(); ctx.globalAlpha = 0.35; crack(ctx, jag(cx, P.gapBelow, cx - 190, P.gapBelow + 1, 9, 5, 13), 2); ctx.restore();
      ctx.save(); ctx.translate(bx, by - 8); ctx.scale(0.3, 0.3); ctx.rotate(0.3); draw(ctx, { handle: 'snapped', wig: 'off', sewn: true, slit: 1.25 }); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 1.6; for (let i = 0; i < 11; i++) { const x = cx - 180 + i * 17; ctx.beginPath(); ctx.moveTo(x - 3, P.gapBelow - 5); ctx.lineTo(x + 3, P.gapBelow + 5); ctx.stroke(); } ctx.restore();
      PR.speed(ctx, [[bx - 30, by + 20, bx - 50, by + 40], [bx + 30, by + 26, bx + 52, by + 44]], C.ink, 3);
      UI.word(ctx, 'KRAK!', P.edge + 10, P.box.y + 4, 32, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx + 4, by + 6, 1, true, P.edge + 14, P.box.y + 60);
    }
  ];
  return {
    key: 'dispute', no: '06', name: 'THE HANGING JUDGE', type: 'DISPUTES STACKED AGAINST YOU', zhName: '绞刑法官', zhType: '争议对你不利',
    pupil: 'RED CAT SLIT', zhPupil: '红色竖瞳', strength: 'STRONG', sfx: ['ALL RISE!', 'BANG!', 'KRAK!'],
    clause: '9', quote: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.',
    keys: ['binding arbitration', 'waives any right to a jury trial or to participate in a class action'],
    hero, mini, story, draw,
    reveal: 'Rises from behind the sheet ("ALL RISE!") and slams down BANG beside the clause; cracks run through the margin and along the gaps.',
    result: 'The handle snaps, the wig flies off, the crack is sewn up.',
    caps: [
      ['ALL RISE: it swings up from behind the sheet, wig first, over the margin.', '"全体起立"：它从纸背后挥上来，先露出假发，悬在页边上空。'],
      ['BANG: it slams down beside the clause. Cracks run through the margin and along the empty gaps; the words are not touched.', '"砰"：它砸在条款旁边，裂缝穿过页边、沿着空隙蔓延；字一个不碰。'],
      ['Back in its box, resting on its block, awake.', '回到自己的小框里，搁在小木座上，醒着。'],
      ['Hold: the handle snaps, the wig flies off, the crack is stitched shut.', '按住：槌柄折断，假发飞掉，纸上的裂缝被缝起来。']
    ]
  };
})();

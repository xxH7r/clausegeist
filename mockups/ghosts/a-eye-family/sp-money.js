// 02 THE LEECH, trap type "money" (MONEY FLOWING OUT). A fat, wet, arching leech; its hump carries the torn slit.
// Family trait: the slit on its back; the eye is a gold coin with a coin-slot pupil.
window.SPC = window.SPC || {};
SPC.money = (() => {
  const { C } = L, { PAL } = PR;
  const husk = { hi: '#d9c7a0', base: '#a8916a', shade: '#76603e', core: '#3e301c', rim: '#e6d2a2' };
  function body(p) {
    const sw = p.swell ?? 1, hy = p.headY ?? 40, ty = p.tailY ?? 40, ar = p.arch ?? 1;
    const pts = SH.bez([-150, hy], [-122, hy - 175 * ar], [118, ty - 175 * ar - (ty - hy)], [152, ty], 64);
    const wf = t => (11 + 46 * sw * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(t, 0.82) * 1.05)), 0.9) + Math.max(0, t - 0.82) * 80) * (p.thin ?? 1);
    return { pts, wf, ...SH.tube(pts, wf) };
  }
  // origin: ground line between the suckers. p: look, open, sewn, swell, fed (gold glow), dry (shrivelled husk), slit (scale)
  function draw(ctx, p = {}) {
    const B = body(p), pal = p.dry ? husk : PAL.leech, n = B.pts.length;
    const box = { x: -200, y: -190, w: 400, h: 320 };
    SH.shadow(ctx, c => c.fill(B.path), 8, 10, 'rgba(14,5,30,.3)');
    SH.blob(ctx, { ...box, shape: c => c.fill(B.path), R: 46, soft: 3, pal, hatch: 5, spec: p.dry ? 0 : 30, specT: 0.56, line: 2.4,
      bump: c => { c.lineWidth = 2; for (let i = 3; i < n - 2; i += 2) { const a = B.left[i], b = B.right[i], m = B.pts[i]; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0] + (m[0] - (a[0] + b[0]) / 2) * 0, m[1] + 4, b[0], b[1]); c.stroke(); } },
      bumpAmt: p.dry ? -8 : -3.2, bumpBlur: 2.2,
      paints: p.dry ? [] : [
        { pal: PAL.belly, draw: c => { c.beginPath(); for (let i = 0; i < n; i++) { const s = B.pts[i], l = B.left[i]; c.lineTo(s[0] + (l[0] - s[0]) * 0.42, s[1] + (l[1] - s[1]) * 0.42); } for (let i = n - 1; i >= 0; i--) c.lineTo(B.left[i][0] * 1.02 - B.pts[i][0] * 0.02, B.left[i][1] * 1.02 - B.pts[i][1] * 0.02); c.fill(); } },
        { pal: PAL.stripe, draw: c => { c.lineWidth = 9; c.setLineDash([3, 15]); c.beginPath(); for (let i = 4; i < n - 4; i++) { const s = B.pts[i], r = B.right[i]; c.lineTo(s[0] + (r[0] - s[0]) * 0.5, s[1] + (r[1] - s[1]) * 0.5); } c.stroke(); } }
      ] });
    if (p.fed) { // swallowed money glowing through the skin
      ctx.save(); ctx.clip(B.path); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(10, -50, 6, 10, -50, 100); g.addColorStop(0, 'rgba(255,214,90,.75)'); g.addColorStop(1, 'rgba(255,140,40,0)');
      ctx.fillStyle = g; ctx.fillRect(-120, -160, 260, 220); ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(255,236,150,.85)'; ctx.lineWidth = 2.4;
      for (const [x, y, r] of [[-30, -40, 15], [12, -22, 13], [40, -48, 14], [-6, -64, 11]]) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0.3, 0, 7); ctx.stroke(); }
      ctx.restore();
    }
    // suckers: head (left) and tail (right), seen edge-on where they grip the ground
    const head = B.pts[0], tail = B.pts[n - 1];
    for (const [x, y, rx, ry] of [[head[0] - 2, head[1] + 8, 22, 9], [tail[0] + 2, tail[1] + 8, 30, 11]]) {
      SH.blob(ctx, { x: x - rx - 4, y: y - ry - 4, w: rx * 2 + 8, h: ry * 2 + 8, shape: c => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }, R: ry * 0.9, pal, hatch: 0, spec: p.dry ? 0 : 30, line: 2 });
    }
    if (!p.dry) { // tiny teeth showing at the head sucker's rim
      ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2;
      for (let k = -3; k <= 3; k++) { const x = head[0] - 2 + k * 5.5, y = head[1] + 12; ctx.beginPath(); ctx.moveTo(x - 2.4, y); ctx.lineTo(x, y + 5); ctx.lineTo(x + 2.4, y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    }
    const sw = Math.sqrt(p.swell ?? 1) * (p.slit ?? 1), peak = B.pts[Math.round(n * 0.52)];
    SLIT.draw(ctx, peak[0] + 2, peak[1] + 12 * sw, { hw: 50 * sw, th: 21 * sw, bh: 18 * sw, seed: 12, lip: p.dry ? [husk.hi, husk.shade] : [PAL.leech.hi, PAL.leech.shade],
      open: p.open ?? 1, sewn: p.sewn || p.dry, eye: PR.eye('money', 25 * sw, p.look || [-0.3, 0.15]) });
  }
  function hero(ctx, W, H) {
    PR.heroBg(ctx, W, H, { cy: 300, r: 250, fy: 486, frx: 250 });
    const ox = W / 2 + 20, oy = 360, s = 1.3;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    for (const [x, y, r] of [[-150, 98, 36], [-150, 78, 36], [-148, 58, 36]]) PR.coin(ctx, x, y, r, 0.62);
    PR.coin(ctx, 196, 92, 22, 0.62); PR.coin(ctx, -232, 98, 18, 0.62);
    draw(ctx, { headY: 34, tailY: 96, fed: true, swell: 1.12, look: [-0.35, 0.2] });
    ctx.restore();
    const X = (x, y) => [ox + x * s, oy + y * s];
    return [
      [...X(4, -84), 740, 96, 'PUPIL: A COIN SLOT', '瞳孔：投币口', 'right'],
      [...X(-26, -100), 40, 96, 'TORN SLIT + ONE EYE (FAMILY MARK)', '撕开的裂缝 + 一只眼（家族特征）', 'left'],
      [...X(34, -38), 740, 330, 'YOUR MONEY, GLOWING INSIDE', '你的钱，在它肚子里发光', 'right'],
      [...X(-150, 44), 40, 380, 'HEAD SUCKER: DRINKS FROM THE TOP COIN', '头部吸盘：从最上面的金币吸', 'left'],
      [...X(100, -80), 740, 200, 'WET, RINGED, ARCHING BODY', '湿滑、一节一节、拱起的身体', 'right']
    ];
  }
  function mini(ctx, cx, cy, st = 'rest') {
    if (st === 'caught') return remnant(ctx, cx, cy - 8);
    ctx.save(); ctx.translate(cx, cy + 6); ctx.scale(0.3, 0.3);
    draw(ctx, { swell: st === 'awake' ? 1.18 : 1, slit: 1.45, fed: st === 'awake', open: st === 'rest' ? 0.72 : 1, look: st === 'awake' ? [-0.5, 0.1] : [-0.1, 0.3] });
    ctx.restore();
  }
  function remnant(ctx, cx, cy) {
    SLIT.draw(ctx, cx - 6, cy - 12, { hw: 34, th: 15, bh: 12, seed: 12, sewn: true });
    ctx.save(); ctx.translate(cx + 26, cy + 14); ctx.scale(0.12, 0.12); ctx.rotate(-0.2); draw(ctx, { dry: true, thin: 0.5, arch: 0.4 }); ctx.restore();
  }
  const story = [
    (ctx, P) => { // 1 enters: it crawls in over the paper's edge
      const bx = P.edge - 6, by = P.box.y + 70;
      PR.speed(ctx, [[bx + 70, by - 40, bx + 104, by - 46], [bx + 66, by - 10, bx + 104, by - 12]], C.ink, 3);
      ctx.save(); ctx.translate(bx, by); ctx.scale(0.3, 0.3); draw(ctx, { arch: 1.15, look: [-0.8, 0.1], open: 0.85 }); ctx.restore();
      UI.word(ctx, 'SQUELCH!', P.edge + 6, P.box.y - 4, 22, -0.12, C.pink, C.purple, 4);
    },
    (ctx, P) => { // 2 acts: latched beside the clause, it drains "$4,300": a dotted drain line runs through the empty band
      // under that line into its mouth, where a ghost copy of the figure is swallowed. The printed figure is untouched.
      const r = P.find('$4,300')[0], band = r.y + 10, mx = P.box.x + 14;
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(r.x0, r.y + 4); ctx.lineTo(r.x1, r.y + 4); ctx.stroke(); ctx.restore();
      PR.path(ctx, [[r.x1 + 2, band], [P.colX + P.colW + 4, band], [mx, band - 6]], C.red, 2.2, [2, 5], false);
      ctx.save(); ctx.translate(mx + 46, band + 30); ctx.scale(0.31, 0.31); draw(ctx, { headY: -26, swell: 1.2, fed: true, look: [-0.8, -0.3] }); ctx.restore();
      ctx.save(); ctx.font = `19px ${L.F.display}`; ctx.lineWidth = 3; ctx.strokeStyle = C.red; ctx.fillStyle = '#ffe680'; ctx.globalAlpha = 0.85;
      ctx.translate(mx + 6, band - 16); ctx.rotate(0.18); ctx.strokeText('$4,300', -8, 0); ctx.fillText('$4,300', -8, 0); ctx.restore();
      UI.word(ctx, 'SHLURRP!', P.edge + 4, band + 64, 24, -0.1, C.yellow, C.red, 4);
    },
    (ctx, P) => { mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'STRONG'); },
    (ctx, P) => { // 4 exorcised: pulled off with a pop, the money flows back, it shrivels into a dry husk
      const bx = P.box.x + 58, by = P.box.y + 47, r = P.find('$4,300')[0], band = r.y + 10;
      PR.path(ctx, [[P.box.x + 6, band], [r.x1 + 6, band]], '#4c8a2b', 2.4, [7, 6], true);
      ctx.save(); ctx.translate(P.edge + 52, by + 30); ctx.rotate(0.5); ctx.scale(0.24, 0.24); draw(ctx, { dry: true, thin: 0.55, arch: 0.6 }); ctx.restore();
      PR.speed(ctx, [[P.edge + 20, by - 4, P.edge + 40, by + 14], [P.edge + 70, by - 10, P.edge + 84, by + 8]], C.ink, 3);
      remnant(ctx, bx, by);
      UI.word(ctx, 'POP!', P.edge + 12, P.box.y - 6, 34, -0.1, C.yellow, C.red, 4);
      PR.holdRing(ctx, bx - 4, by - 8, 1, false);
    }
  ];
  return {
    key: 'money', no: '02', name: 'THE LEECH', type: 'MONEY FLOWING OUT', zhName: '吸血水蛭', zhType: '钱往外流',
    pupil: 'COIN SLOT', zhPupil: '投币口', strength: 'STRONG', sfx: ['SQUELCH!', 'SHLURRP!', 'POP!'],
    clause: '4', quote: 'Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.',
    keys: ['non-refundable', 'regardless of the condition of the Premises'],
    hero, mini, story, draw,
    reveal: 'Crawls in over the paper edge, latches on beside the clause and sucks a ghost copy of "$4,300" out of the words.',
    result: 'Pulled off with a pop; the money flows back and the leech shrivels into a dry husk.',
    caps: [
      ['It crawls in over the paper\u2019s edge from the room, head first.', '它从纸外面爬进来，头先翻过纸的边缘。'],
      ['It latches on beside the clause and sucks a ghost copy of "$4,300" out of the words. The real figure stays printed and readable.', '它吸在条款旁边，把"$4,300"的一个虚影从字里吸走。原文的数字还在，照样能读。'],
      ['Back in its box, fat and glowing with your money, awake.', '回到自己的小框里，肚子鼓鼓的，透出你的钱的光，醒着。'],
      ['Hold: it is pulled off with a POP, the money flows back, the leech shrivels into a dry husk.', '按住："啵"地一声被拔下来，钱流回去，水蛭干瘪成一张空皮。']
    ]
  };
})();

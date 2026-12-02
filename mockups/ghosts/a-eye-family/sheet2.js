// Direction A: the family overview sheet and the "where it stays" sheet (open decision 2).
(() => {
  const { C, F } = L, S = SHEET;
  const ZH = "'Microsoft YaHei', 'PingFang SC', sans-serif";
  // every ghost of the sample lease, by clause (the species follows the trap type)
  const LEASE_GHOSTS = [
    ['2', 'lock'], ['3', 'money', 'MEDIUM', 'Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.', ['after 5:00 p.m. on the first', 'plus $25 for each additional day']],
    ['4', 'money'], ['5', 'risk'], ['6', 'rules'], ['7', 'vague'],
    ['8', 'risk', 'STRONG', 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.', ['waives all claims', 'including claims arising from Landlord\u2019s own negligence']],
    ['9', 'dispute'], ['10', 'rights']
  ].map(([n, k, st, q, keys]) => ({ n, k, sp: SPC[k], strength: st || SPC[k].strength, quote: q || SPC[k].quote, keys: keys || SPC[k].keys }));

  function heroCanvas(sp) { // the LOOK panel without callouts, for thumbnails
    const dpr = devicePixelRatio || 1, cv = document.createElement('canvas'); cv.width = 760 * dpr; cv.height = 624 * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr); sp.hero(c, 760, 624); return cv;
  }
  function title(ctx, W, en, zh, sub, subZh) {
    UI.word(ctx, 'HAUNTED CONTRACT', 32, 70, 58, -0.015, C.yellow, C.red, 5);
    UI.tag(ctx, en, 470, 26, 30, C.purple, C.cream, -0.01, 14);
    UI.zh(ctx, zh, 474, 100, 20, C.purple, 'left', 700);
    if (sub) { UI.letter(ctx, sub, 32, 134, 16, C.ink); UI.zh(ctx, subZh, 32, 156, 15, '#5a2f8c'); }
  }

  // ------------------------------------------------------------------------------------------- family overview
  S.family = host => {
    const W = 1600, H = 1730, ctx = S.mkCanvas(host, W, H, 'family');
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, H);
    title(ctx, W, 'GHOST SPECIES · DIRECTION A: THE EYE FAMILY', '鬼的种类 · 方向 A：眼睛家族',
      'Every ghost keeps the torn slit and the one eye. Its pupil, body, colour and action tell you which kind of trap it is.',
      '每只鬼都保留"撕开的裂缝 + 一只眼"。瞳孔、身体、颜色和动作告诉你它是哪一类陷阱。');
    // the family key: one slit, eight pupils
    S.panel(ctx, 32, 180, W - 64, 330, (c, w, h) => {
      c.fillStyle = '#2b1652'; c.fillRect(0, 0, w, h);
      UI.letter(c, 'SAME FOR ALL 8', 26, 38, 18, C.yellow); UI.zh(c, '8 种都一样', 26, 60, 14, '#d9c7f2');
      SLIT.draw(c, 150, 136, { hw: 100, th: 40, bh: 34, seed: 3, eye: { ...PR.EYES.lock, R: 50, look: [-0.2, 0.1], pupil: 'round', style: 'stripes', iris: ['#8fd14f', '#4c8a2b'] } });
      UI.callout(c, 70, 106, 26, 234, 'TORN SLIT, CURLED LIPS', '撕开的裂缝，卷起的纸边', { align: 'left', size: 13 });
      UI.callout(c, 176, 150, 230, 284, 'ONE SHADED EYEBALL', '一只有体积的眼球', { align: 'left', size: 13 });
      SLIT.draw(c, 340, 196, { hw: 50, th: 20, bh: 16, seed: 3, sewn: true });
      UI.letter(c, 'SEWN SHUT WHEN', 296, 230, 13, C.cream); UI.letter(c, 'EXORCISED', 296, 246, 13, C.cream); UI.zh(c, '驱走后被缝上', 296, 266, 13, '#d9c7f2');
      c.strokeStyle = 'rgba(251,243,220,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(430, 24); c.lineTo(430, h - 24); c.stroke();
      UI.letter(c, 'DIFFERENT FOR EACH: THE PUPIL (AND IRIS COLOUR)', 456, 38, 18, C.yellow); UI.zh(c, '每种不同：瞳孔形状（和虹膜颜色）', 456, 60, 14, '#d9c7f2');
      S.ORDER.forEach((k, i) => {
        const sp = SPC[k], x = 516 + i * 130, y = 150;
        SLIT.draw(c, x, y, { hw: 58, th: 26, bh: 22, seed: 10 + i, eye: PR.eye(k, 29, [0, 0]) });
        c.save(); c.textAlign = 'center'; c.font = `17px ${F.display}`; c.fillStyle = C.cream; c.letterSpacing = '0.6px'; c.fillText(sp.pupil, x, y + 62);
        c.restore();
        const tl = S.wrap(c, sp.type, `700 12px ${F.letter}`, 118); tl.forEach((l, j) => UI.letter(c, l, x, y + 82 + j * 15, 12, '#c9b8e6', 'center'));
        UI.zh(c, sp.zhPupil, x, y + 90 + tl.length * 15 + 6, 13, '#d9c7f2', 'center'); UI.zh(c, sp.zhType, x, y + 108 + tl.length * 15 + 6, 13, '#a993cf', 'center');
      });
    }, 3);
    // the lineup
    const TW = 372, TH = 306;
    S.ORDER.forEach((k, i) => {
      const sp = SPC[k], x = 32 + (i % 4) * (TW + 16), y = 550 + Math.floor(i / 4) * (TH + 112), hc = heroCanvas(sp);
      S.panel(ctx, x, y, TW, TH, c => { c.drawImage(hc, 0, 0, 760, 624, 0, 0, TW, TW * 624 / 760); }, 40 + i);
      UI.word(ctx, sp.no, x + 4, y + TH + 44, 36, -0.03, C.red, C.purple, 3);
      UI.tag(ctx, sp.name, x + 56, y + TH + 12, 22, C.yellow, C.ink, -0.01, 8);
      UI.letter(ctx, sp.type, x + 58, y + TH + 62, 13, C.red);
      UI.zh(ctx, `${sp.zhName} · ${sp.zhType}`, x + 58, y + TH + 82, 14, '#5a2f8c', 'left', 700);
    });
    // all eight at product size
    const my = 1436;
    S.label(ctx, 32, my, 'ALL 8 AT PRODUCT SIZE 1:1 (116 × 94 MARGIN BOX, LIGHTS-ON PAGE)', '8 种在产品里的真实大小（页边小框 116×94，开灯页）');
    S.panel(ctx, 32, my + 40, W - 64, 200, (c, w, h) => {
      c.fillStyle = PR.DOC.paper; c.fillRect(0, 0, w, h);
      S.ORDER.forEach((k, i) => {
        const sp = SPC[k], box = { x: 120 + i * 176, y: 10, w: 116, h: 94 };
        sp.mini(c, box.x + 58, box.y + 47, 'rest'); PR.boxTag(c, box, sp.strength);
        const b2 = { x: box.x, y: 104, w: 116, h: 94 }; sp.mini(c, b2.x + 58, b2.y + 47, 'caught'); PR.boxTag(c, b2, 'EXORCISED', '#4c8a2b');
      });
      UI.letter(c, 'AT REST', 16, 50, 14, C.ink); UI.zh(c, '平时', 16, 70, 13, '#5a2f8c');
      UI.letter(c, 'EXORCISED', 16, 150, 14, C.ink); UI.zh(c, '驱走之后', 16, 170, 13, '#5a2f8c');
    }, 5);
    UI.letter(ctx, 'Not legal advice · sample lease written for this demo · art made in code (canvas) · open decision 1 shown here: the eye stays as the family trait', 32, H - 12, 12, '#7b5a2c');
  };

  // ------------------------------------------------------------------------------------------- where it stays
  // the whole lights-on page at 1:1. o: { caught: Set of clause n, open: clause n (awake + filled pen), tag }
  function fullPage(ctx, W, H, o = {}) {
    const colX = 60, colW = 495, edge = 675;
    ctx.fillStyle = C.purple; ctx.fillRect(0, 0, W, H);
    const sheet = L.wobblePoly([[20, 20], [edge, 20], [edge, H - 20], [20, H - 20]], 3.5, 5);
    ctx.save(); ctx.translate(10, 14); ctx.fillStyle = 'rgba(20,8,44,.55)'; ctx.fill(sheet); ctx.restore();
    ctx.fillStyle = PR.DOC.paper; ctx.fill(sheet); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(sheet);
    ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.font = `bold 22px 'Libre Caslon Text'`; ctx.fillText('RESIDENTIAL LEASE AGREEMENT', colX + colW / 2, 92);
    ctx.font = `italic 15px 'Libre Caslon Text'`; ctx.fillText(LEASE.sub, colX + colW / 2, 116);
    ctx.font = `700 11.5px ${F.letter}`; ctx.fillStyle = '#7b5a2c'; ctx.letterSpacing = '2.3px'; ctx.fillText('SAMPLE LEASE, WRITTEN FOR THIS DEMO', colX + colW / 2, 142); ctx.restore();
    let y = 186;
    for (const c of LEASE.clauses) {
      const T = TXT.layout(ctx, { x: colX, y, width: colW, size: 17, lh: 17 * 1.64, head: c.n + '. ' + c.h.toUpperCase() + '.', text: c.t });
      const g = LEASE_GHOSTS.find(q => q.n === c.n);
      if (g && o.open === c.n) { // only the opened clause gets the filled pen
        ctx.save(); ctx.fillStyle = 'rgba(198,240,74,.55)'; for (const r of T.find(g.quote)) ctx.fillRect(r.x0 - 2, r.y - 15, r.x1 - r.x0 + 4, 21); ctx.restore();
      }
      TXT.draw(ctx, T, C.ink);
      if (g) {
        TXT.underline(ctx, T, g.quote, PR.DOC.stripe, 2); for (const k of g.keys) TXT.underline(ctx, T, k, PR.DOC.key, 2.3);
        const qr = T.find(g.quote), qTop = qr[0].y - 14, qBot = qr[qr.length - 1].y + 6, box = { x: edge - 118, y: (qTop + qBot) / 2 - 47, w: 116, h: 94 };
        const st = o.caught && o.caught.has(c.n) ? 'caught' : o.open === c.n ? 'awake' : 'rest';
        g.sp.mini(ctx, box.x + 58, box.y + 47, st); PR.boxTag(ctx, box, st === 'caught' ? 'EXORCISED' : g.strength, st === 'caught' ? '#4c8a2b' : '#b5361c');
      }
      y += T.height + 15;
    }
    return y;
  }
  function zoneDiagram(ctx, w, h) { // what the reveal may use and what it may never touch
    const sp = SPC.money, P = PR.page(ctx, { W: w, H: h, clauses: S.near(sp.clause), n: sp.clause, anchor: 'center', colX: 40, colW: 495, edge: 655, quote: sp.quote, keys: sp.keys });
    ctx.save();
    // the words: never
    ctx.strokeStyle = C.red; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
    for (const l of P.T.lines) { const ws = P.T.words.filter(q => q.y === l); const x1 = Math.max(...ws.map(q => q.x + q.w)); ctx.strokeRect(P.colX - 4, l - 15, x1 - P.colX + 8, 21); }
    ctx.setLineDash([]);
    // gaps, margin and room: the stage
    ctx.fillStyle = 'rgba(143,209,79,.28)';
    ctx.fillRect(P.colX - 30, P.gapAbove - 9, P.edge - P.colX + 30, 18); ctx.fillRect(P.colX - 30, P.gapBelow - 9, P.edge - P.colX + 30, 18);
    ctx.fillRect(P.colX + P.colW + 6, P.gapAbove - 9, P.box.x - P.colX - P.colW - 6, P.gapBelow - P.gapAbove + 18);
    ctx.fillRect(P.edge + 4, 0, w - P.edge - 4, h);
    // home: the box
    ctx.fillStyle = 'rgba(248,211,58,.55)'; ctx.fillRect(P.box.x, P.box.y, P.box.w, P.box.h); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(P.box.x, P.box.y, P.box.w, P.box.h);
    ctx.restore();
    sp.mini(ctx, P.box.x + 58, P.box.y + 47, 'awake'); PR.boxTag(ctx, P.box, 'STRONG');
    return P;
  }
  S.stays = host => {
    const W = 1600, H = 2710, ctx = S.mkCanvas(host, W, H, 'stays');
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, H);
    title(ctx, W, 'OPEN DECISION 2: WHERE A GHOST STAYS AFTER ITS REVEAL', '待定问题 2：鬼现形之后停在哪里');
    // the answer, in a caption box
    ctx.save(); ctx.translate(32, 130); L.plate(ctx, L.rect(0, 0, W - 64, 152, 3, 8), C.yellow, 4);
    ctx.font = `30px ${F.display}`; ctx.fillStyle = C.ink; ctx.fillText('OUR PICK: BACK IN ITS OWN MARGIN BOX, BESIDE ITS CLAUSE', 22, 44);
    ctx.font = `700 16px ${F.letter}`;
    ctx.fillText('The reveal plays once, big, around the clause: in the margin, in the empty gaps between paragraphs and lines, and in the room beside the sheet.', 22, 72);
    ctx.fillText('It never lands on the words. Then the ghost shrinks back into its 116 × 94 box and stays there, awake. Same spot at rest, after the reveal and when exorcised.', 22, 94);
    ctx.restore();
    S.para(ctx, '我们的选择：回到页边自己的小框里，在条款旁边。现形动作只播一次，在条款周围放大演：页边、段落和行之间的空隙、纸外的房间；从不压在字上。演完缩回 116×94 的小框里醒着待命。平时、现形后、驱走后都在同一个位置。', 54, 248, W - 120, `700 15px ${ZH}`, '#5a2f8c', 20);
    // zone diagram
    S.label(ctx, 32, 300, 'THE RULE, DRAWN ON THE PAGE (1:1)', '规则画在页面上（1:1）');
    S.panel(ctx, 32, 340, 760, 360, (c, w, h) => zoneDiagram(c, w, h), 9);
    const key = [['rgba(248,211,58,.85)', 'YELLOW: ITS HOME. AT REST, AFTER THE REVEAL, EXORCISED.', '黄色：它的家。平时、现形后、驱走后都在这里。'],
      ['rgba(143,209,79,.6)', 'GREEN: THE STAGE. THE REVEAL MAY PLAY HERE, ONCE.', '绿色：舞台。现形动作只能在这里演，只演一次。'],
      [null, 'RED DASHES: THE WORDS. NOTHING EVER COVERS THEM.', '红色虚线：条款的字。任何东西都不能盖住它们。']];
    key.forEach(([col, en, zh], i) => {
      const y = 360 + i * 66;
      if (col) { ctx.fillStyle = col; ctx.fillRect(820, y - 16, 34, 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.strokeRect(820, y - 16, 34, 24); }
      else { ctx.strokeStyle = C.red; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.strokeRect(820, y - 16, 34, 24); ctx.setLineDash([]); }
      UI.letter(ctx, en, 868, y, 15, C.ink); UI.zh(ctx, zh, 868, y + 22, 14, '#5a2f8c');
    });
    S.para(ctx, 'Why: the moment that matters is reading the clause. A ghost parked on the words would hide them right then. The box also keeps each species visible in the margin, so a long contract can be scanned by type.',
      820, 580, 740, `700 15px ${F.letter}`, C.ink, 20);
    S.para(ctx, '为什么：最值钱的一刻是用户读懂条款。鬼停在字上，恰好在那一刻把字挡住。停在小框里，每种鬼的样子一直留在页边，长合同可以按种类一眼扫过去。', 820, 646, 740, `400 14px ${ZH}`, '#5a2f8c', 20);
    // other places considered
    S.label(ctx, 32, 730, 'OTHER PLACES WE CONSIDERED (NOT PICKED)', '考虑过、没选的其他位置');
    const alt = [
      ['A. STAYS ON TOP OF THE CLAUSE', '停在条款上面', 'Covers the words at the moment they are read.', '正好在读的时候挡住字。', (c, w, h) => {
        const sp = SPC.money, P = PR.page(c, { W: w, H: h, clauses: S.near(sp.clause), n: sp.clause, anchor: 'center', colX: 24, colW: 300, edge: 380, quote: sp.quote, keys: sp.keys });
        c.save(); c.translate(P.colX + 190, P.T.lines[1] + 2); c.scale(0.42, 0.42); sp.draw(c, { swell: 1.15, fed: true, slit: 1.3 }); c.restore();
        c.strokeStyle = C.red; c.lineWidth = 5; c.beginPath(); c.moveTo(12, 12); c.lineTo(w - 12, h - 12); c.moveTo(w - 12, 12); c.lineTo(12, h - 12); c.stroke(); }],
      ['B. STAYS BIG IN THE ROOM BESIDE THE SHEET', '大大地停在纸外的房间里', 'Fights the card column for space; nine big ghosts crowd a long contract.', '和右边的说明卡抢地方；九只大鬼会把长合同挤满。', (c, w, h) => {
        const sp = SPC.money, P = PR.page(c, { W: w, H: h, clauses: S.near(sp.clause), n: sp.clause, anchor: 'center', colX: 24, colW: 230, edge: 270, quote: sp.quote, keys: sp.keys });
        c.save(); c.translate(P.edge + 70, P.T.lines[2] + 30); c.scale(0.38, 0.38); sp.draw(c, { swell: 1.15, fed: true, slit: 1.2 }); c.restore();
        c.strokeStyle = C.red; c.lineWidth = 5; c.beginPath(); c.moveTo(12, 12); c.lineTo(w - 12, h - 12); c.moveTo(w - 12, 12); c.lineTo(12, h - 12); c.stroke(); }],
      ['C. LEAVES; ONLY A PLAIN MARK REMAINS', '离开，只留一个普通记号', 'The species is gone from the margin, so the page cannot be scanned by type.', '页边上看不出种类了，没法按种类扫读。', (c, w, h) => {
        const sp = SPC.money, P = PR.page(c, { W: w, H: h, clauses: S.near(sp.clause), n: sp.clause, anchor: 'center', colX: 24, colW: 300, edge: 440, quote: sp.quote, keys: sp.keys });
        SLIT.draw(c, P.box.x + 58, P.box.y + 40, { hw: 34, th: 15, bh: 12, seed: 3, eye: PR.eye('lock', 18, [0, 0], { pupil: 'round', style: 'stripes', iris: ['#8fd14f', '#4c8a2b'] }) });
        c.strokeStyle = C.red; c.lineWidth = 5; c.beginPath(); c.moveTo(12, 12); c.lineTo(w - 12, h - 12); c.moveTo(w - 12, 12); c.lineTo(12, h - 12); c.stroke(); }]
    ];
    alt.forEach(([en, zh, why, whyZh, draw], i) => {
      const x = 32 + i * 520;
      S.panel(ctx, x, 770, 496, 220, draw, 60 + i);
      UI.letter(ctx, en, x + 2, 1014, 15, C.ink); UI.zh(ctx, zh, x + 2, 1034, 14, '#5a2f8c', 'left', 700);
      UI.letter(ctx, why, x + 2, 1056, 14, '#7b2a1c'); UI.zh(ctx, whyZh, x + 2, 1076, 13, '#5a2f8c');
    });
    // the whole page, twice
    S.label(ctx, 32, 1114, 'THE WHOLE LIGHTS-ON PAGE AT 1:1 WITH THE SAMPLE LEASE\u2019S 9 GHOSTS', '整页开灯页 1:1，样例租约的 9 只鬼');
    ctx.save(); ctx.font = `25px ${F.display}`; ctx.fillStyle = C.ink; ctx.letterSpacing = '0.9px';
    const counter = (x, y, n) => { ctx.fillStyle = C.red; ctx.fillText('9', x, y); ctx.fillStyle = C.ink; ctx.fillText(' GHOSTS FOUND \u00b7 ', x + 14, y); const w2 = ctx.measureText(' GHOSTS FOUND \u00b7 ').width; ctx.fillStyle = C.red; ctx.fillText(String(n), x + 14 + w2, y); ctx.fillStyle = C.ink; ctx.fillText(' EXORCISED', x + 28 + w2, y); };
    counter(32, 1182, 0); counter(816, 1182, 3); ctx.restore();
    UI.letter(ctx, 'At rest: every ghost waits in its box, so the margin already says what kind of trap each one is.', 32, 1206, 14, C.ink);
    UI.zh(ctx, '平时：每只鬼都在自己的小框里，页边一眼就能看出每条是哪类陷阱。', 32, 1226, 14, '#5a2f8c');
    UI.letter(ctx, 'Later: §9 opened (filled pen, ghost awake after its reveal); §2, §4 and §7 exorcised.', 816, 1206, 14, C.ink);
    UI.zh(ctx, '之后：打开了第 9 条（整条涂亮，鬼现形完醒着）；第 2、4、7 条已驱走。', 816, 1226, 14, '#5a2f8c');
    S.panel(ctx, 32, 1244, 752, 1430, (c, w, h) => fullPage(c, w, h + 30, {}), 70);
    S.panel(ctx, 816, 1244, 752, 1430, (c, w, h) => fullPage(c, w, h + 30, { open: '9', caught: new Set(['2', '4', '7']) }), 71);
    UI.letter(ctx, 'Not legal advice · sample lease written for this demo · art made in code (canvas)', 32, H - 12, 12, '#7b5a2c');
  };
})();

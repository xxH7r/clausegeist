// Direction A setting sheets: one card per species (look, 1:1 product view on the lights-on page, reveal, stays,
// exorcised), the family overview, and the "where it stays" sheet. Everything is drawn into canvases.
window.SHEET = (() => {
  const { C, F, rect, plate } = L;
  const ORDER = ['lock', 'money', 'rules', 'risk', 'rights', 'dispute', 'deadline', 'vague'];
  const EXTRA = { // example clause for the one trap type the sample lease does not have
    deadline: { n: '11', h: 'Move-in Condition', t: 'Tenant shall report any defect in the Premises in writing within three (3) days after move-in. Defects not reported within that period shall be deemed to have been caused by Tenant.' }
  };
  const clauseList = () => [...LEASE.clauses, EXTRA.deadline];
  const near = n => { const all = clauseList(), i = all.findIndex(c => c.n === n); return all.slice(Math.max(0, i - 1), i + 2); };

  function mkCanvas(host, W, H, id) {
    const dpr = devicePixelRatio || 1, cv = document.createElement('canvas');
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const sec = document.createElement('section'); sec.className = 'sheet'; if (id) sec.id = id; sec.appendChild(cv); host.appendChild(sec);
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); return ctx;
  }
  function frame(ctx, x, y, w, h, seed = 1, lw = 4) { ctx.save(); ctx.lineWidth = lw; ctx.strokeStyle = C.ink; ctx.stroke(rect(x, y, w, h, 2.4, seed)); ctx.restore(); }
  function panel(ctx, x, y, w, h, draw, seed) {
    ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); const r = draw(ctx, w, h); ctx.restore(); frame(ctx, x, y, w, h, seed); return r;
  }
  function label(ctx, x, y, en, zh, o = {}) {
    const w = UI.tag(ctx, en, x, y, o.size || 19, o.fill || C.yellow, o.ink || C.ink, o.rot ?? -0.012, 10);
    if (zh) UI.zh(ctx, zh, x + w + 10, y + (o.size || 19) * 0.95, 15, o.zhCol || '#5a2f8c', 'left', 700);
  }
  // wrap text into lines of a max width; CJK text may break between any two characters, Latin words stay whole
  function wrap(ctx, text, font, maxW) {
    ctx.font = font; const out = []; let line = '';
    const toks = text.match(/[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF\u201C\u201D\u2018\u2019]|[^\s\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF\u201C\u201D\u2018\u2019]+|\s+/g) || [];
    for (const t of toks) {
      const next = line + t;
      if (ctx.measureText(next.trimEnd()).width > maxW && line.trim()) { out.push(line.trimEnd()); line = /^\s+$/.test(t) ? '' : t; }
      else line = next;
    }
    if (line.trim()) out.push(line.trimEnd()); return out;
  }
  function para(ctx, text, x, y, maxW, font, col, lh) { const ls = wrap(ctx, text, font, maxW); ctx.save(); ctx.font = font; ctx.fillStyle = col; ls.forEach((l, i) => ctx.fillText(l, x, y + i * lh)); ctx.restore(); return ls.length * lh; }
  const zhFont = (s, w = 400) => `${w} ${s}px 'Microsoft YaHei', 'PingFang SC', sans-serif`;

  function header(ctx, W, S) {
    UI.word(ctx, S.no, 30, 96, 92, -0.03, C.red, C.purple, 5);
    const w = UI.tag(ctx, S.name, 146, 18, 54, C.yellow, C.ink, -0.015, 16);
    UI.tag(ctx, S.type, 146 + w + 16, 34, 26, C.red, C.cream, 0.01, 12);
    UI.zh(ctx, `${S.zhName} · 陷阱类型：${S.zhType}`, 150, 112, 20, C.purple, 'left', 700);
    ctx.save(); ctx.textAlign = 'right'; ctx.font = `24px ${F.display}`; ctx.fillStyle = C.purple; ctx.letterSpacing = '1px';
    ctx.fillText('DIRECTION A · EYE FAMILY', W - 32, 40); ctx.restore();
    UI.letter(ctx, `Family trait: a torn slit + one eye.  This species' pupil: ${S.pupil}.`, W - 32, 66, 16, C.ink, 'right');
    UI.zh(ctx, `方向 A·眼睛家族：撕开的裂缝 + 一只眼是共同特征；这一种的瞳孔：${S.zhPupil}`, W - 32, 90, 15, '#5a2f8c', 'right');
  }

  // the lights-on page at 1:1 (lit.css: .doc padding 60px left, 120px right margin, 17px / 1.64, 15px between clauses)
  function litCrop(ctx, w, h, S, st = 'rest', anchor = 92) {
    const P = PR.page(ctx, { W: w, H: h, clauses: near(S.clause), n: S.clause, anchor, colX: 60, colW: 495, edge: 675, quote: S.quote, keys: S.keys });
    S.mini(ctx, P.box.x + 58, P.box.y + 47, st); if (st !== 'caught') PR.boxTag(ctx, P.box, S.strength); else PR.boxTag(ctx, P.box, 'EXORCISED', '#4c8a2b');
    return P;
  }
  function storyPanel(ctx, w, h, S, i) {
    const P = PR.page(ctx, { W: w, H: h, clauses: near(S.clause), n: S.clause, anchor: S.storyAnchor || 'center', colX: 40, colW: 495, edge: 655, quote: S.quote, keys: S.keys });
    S.story[i](ctx, P);
    return P;
  }

  function card(host, S) {
    const W = 1600, H = 1826, ctx = mkCanvas(host, W, H, 'card-' + S.key);
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, H);
    header(ctx, W, S);
    // LOOK
    const LX = 32, LY = 134, LW = 760, LH = 624;
    const calls = panel(ctx, LX, LY, LW, LH, (c, w, h) => S.hero(c, w, h), 11);
    ctx.save(); ctx.translate(LX, LY); ctx.beginPath(); ctx.rect(0, 0, LW, LH); ctx.clip();
    for (const [ax, ay, lx, ly, en, zh, al] of calls || []) UI.callout(ctx, ax, ay, lx, ly, en, zh, { align: al });
    ctx.restore();
    label(ctx, LX + 14, LY + 14, 'THE LOOK', '形象');
    // 1:1 product view
    const RX = 816, RW = 752;
    label(ctx, RX, LY - 2, 'AT PRODUCT SIZE 1:1 · LIGHTS-ON PAGE', '产品实际尺寸 1:1 · 开灯页');
    panel(ctx, RX, LY + 36, RW, 404, (c, w, h) => litCrop(c, w, h, S, 'rest', S.cropAnchor || 92), 12);
    if (S.note) { UI.tag(ctx, 'EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE', RX + 300, LY + 380, 14, C.red, C.cream, -0.02, 8); UI.zh(ctx, '示例条款，样例租约里没有', RX + 304, LY + 418, 13, C.red, 'left', 700); }
    UI.letter(ctx, 'At rest: its 116 × 94 margin box, as on lit.html. Type, column and margin are real size.', RX + 2, LY + 462, 14, C.ink);
    UI.zh(ctx, '平时：页边 116×94 的小框（和现在开灯页一样）。字号、栏宽、页边都是真实尺寸。', RX + 2, LY + 482, 14, '#5a2f8c');
    // the three box states at 1:1
    const states = [['rest', 'AT REST', '平时'], ['awake', 'AFTER ITS REVEAL', '现形之后'], ['caught', 'EXORCISED', '驱走之后']];
    states.forEach(([st, en, zh], i) => {
      const bx = RX + i * 256, by = LY + 500;
      panel(ctx, bx, by, 240, 112, (c, w, h) => {
        c.fillStyle = PR.DOC.paper; c.fillRect(0, 0, w, h);
        const box = { x: 12, y: 9, w: 116, h: 94 }; PR.boxOutline(c, box);
        S.mini(c, box.x + 58, box.y + 47, st); PR.boxTag(c, box, st === 'caught' ? 'EXORCISED' : S.strength, st === 'caught' ? '#4c8a2b' : '#b5361c');
        const ls = wrap(c, en, `700 14px ${F.letter}`, 96); ls.forEach((l, j) => UI.letter(c, l, 140, 36 + j * 17, 14, C.ink));
        UI.zh(c, zh, 140, 40 + ls.length * 17 + 4, 14, '#5a2f8c');
      }, 20 + i);
    });
    UI.letter(ctx, 'Dashed line = the 116 × 94 box (not drawn in the product).', RX + 2, LY + 636, 13, '#7b5a2c');
    // story: 2 x 2 panels on the lights-on page at 1:1 (same column and margin as lit.html)
    const SY = 876, SW = 760, SH2 = 340, PITCH = SH2 + 34 + 112;
    UI.letter(ctx, 'Panels 1-4 below are the real lights-on page at 1:1. The reveal plays once, when the user opens the clause; then the ghost goes back to its box.', 32, 798, 14, C.ink);
    UI.zh(ctx, '下面 1-4 格都是开灯页的真实尺寸。用户打开这条条款时，现形动作播一次，然后鬼回到自己的小框里。', 32, 818, 14, '#5a2f8c');
    const titles = [['1 · REVEAL: IT ENTERS', '现形：出场'], ['2 · REVEAL: IT ACTS OUT THE CLAUSE', '现形：演出条款的意思'], ['3 · AFTER THE REVEAL: WHERE IT STAYS', '现形之后：停在哪里'], ['4 · HOLD TO EXORCISE', '按住驱鬼']];
    for (let i = 0; i < 4; i++) {
      const x = 32 + (i % 2) * (SW + 16), y = SY + Math.floor(i / 2) * PITCH;
      panel(ctx, x, y, SW, SH2, (c, w, h) => storyPanel(c, w, h, S, i), 30 + i);
      label(ctx, x, y - 34, titles[i][0], titles[i][1], { size: 17 });
      const [en, zh] = S.caps[i];
      const hh = para(ctx, en, x + 2, y + SH2 + 24, SW - 4, `700 15px ${F.letter}`, C.ink, 19);
      para(ctx, zh, x + 2, y + SH2 + 28 + hh, SW - 4, zhFont(14), '#5a2f8c', 19);
    }
    UI.letter(ctx, 'Not legal advice · sample lease written for this demo · art made in code (canvas)', 32, H - 12, 12, '#7b5a2c');
    if (S.note) UI.letter(ctx, S.note, W - 32, H - 12, 12, '#7b5a2c', 'right');
  }
  return { ORDER, card, mkCanvas, panel, frame, label, para, wrap, zhFont, near, clauseList, litCrop, EXTRA };
})();

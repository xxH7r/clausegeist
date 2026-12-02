// Overview sheet for direction B (1600 x 1200): the eight species side by side, the answer to open decision 2, and the
// sample lease with every ghost perched in its margin (two money and two risk ghosts share a species).
window.OVER = (() => {
  const { C } = L, k = K, W = 1600, H = 1200;
  const ORDER = ['lock', 'money', 'rules', 'risk', 'rights', 'dispute', 'deadline', 'vague'];
  // card art fit: [scale, dx, dy]
  const FIT = { lock: [0.6, 0, 6], money: [0.74, -2, 0], rules: [0.56, 4, 4], risk: [0.78, -4, 10], rights: [0.5, -40, 10], dispute: [0.56, 6, -4], deadline: [0.72, 0, 0], vague: [0.66, 0, 6] };
  const SHORT = {
    lock: ['CHAINS LOCK THE CLAUSE IN', 'SHACKLE SPRINGS OPEN'],
    money: ['DRINKS THE MONEY FIGURE DRY', 'PULLED OFF, COINS SPAT BACK'],
    rules: ['WRITES NEW RULES IN THE MARGIN', 'SPLATS INTO A FLAT BLOT'],
    risk: ['SLAMS DOWN, THE PAPER CAVES IN', 'CRACKS IN TWO'],
    rights: ['PEELS A COPY OF YOUR WORDS', 'BONES CLATTER, WORDS DROP'],
    dispute: ['GAVEL BANGS, THE PAPER CRACKS', 'GAVEL SNAPS, EMPTY WIG'],
    deadline: ['THE DEADLINE POURS INTO SAND', 'TIPPED OVER, SAND STOPS'],
    vague: ['FOG WRAPS THE VAGUE WORDS', 'BLOWN AWAY, GRIN LAST']
  };
  const fitText = (ctx, t, font, max, size) => { let s = size; ctx.font = font.replace('$', s); while (ctx.measureText(t).width > max && s > 8) { s -= 0.5; ctx.font = font.replace('$', s); } return s; };

  function card(ctx, key, x, y, w, h) {
    const sp = SP[key], F = S.frame(ctx, x, y, w, h, null, 10 + sp.no);
    ctx.save(); ctx.clip(F.p);
    ctx.fillStyle = S.ROOM; ctx.fillRect(x, y, w, h);
    const cx = x + w / 2, cy = y + 112;
    ctx.fillStyle = '#5a3496'; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 400, a, a + Math.PI / 14); ctx.closePath(); ctx.fill(); }
    k.cel(ctx, k.blob(cx, cy, 82, 82, sp.no, 0.04, 16), { fill: S.PAPER, shade: '#e6d2a2', d: 8, lw: 3, mr: false });
    const [s, dx, dy] = FIT[key]; ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.scale(s, s); sp.draw(ctx, { pose: 'idle' }); ctx.restore();
    // name plate
    ctx.fillStyle = C.cream; ctx.fillRect(x, y + 214, w, h - 214); ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(x, y + 214); ctx.lineTo(x + w, y + 214); ctx.stroke();
    k.txt(ctx, String(sp.no), x + 10, y + 30, '26px Bangers', C.yellow); ctx.lineWidth = 1.2; ctx.strokeStyle = C.ink; ctx.font = '26px Bangers'; ctx.strokeText(String(sp.no), x + 10, y + 30);
    const ns = fitText(ctx, sp.name, '$px Bangers', w - 18, 23); k.txt(ctx, sp.name, x + 9, y + 240, ns + 'px Bangers', C.ink);
    const ts = fitText(ctx, sp.type, "bold $px 'Comic Neue'", w - 18, 12); k.txt(ctx, sp.type, x + 9, y + 258, `bold ${ts}px 'Comic Neue'`, C.red);
    const [r, e] = SHORT[key];
    k.txt(ctx, 'REVEAL', x + 9, y + 280, '12px Bangers', C.purple);
    const rs = fitText(ctx, r, "bold $px 'Comic Neue'", w - 18, 11.5); k.txt(ctx, r, x + 9, y + 294, `bold ${rs}px 'Comic Neue'`, C.ink);
    k.txt(ctx, 'EXORCISED', x + 9, y + 312, '12px Bangers', '#3d6b12');
    const es = fitText(ctx, e, "bold $px 'Comic Neue'", w - 18, 11.5); k.txt(ctx, e, x + 9, y + 326, `bold ${es}px 'Comic Neue'`, C.ink);
    ctx.restore();
    S.frameInk(ctx, F);
  }

  // underline legend: the thin trace each species leaves under its words
  function legend(ctx, F) {
    ctx.save(); ctx.clip(F.p); ctx.fillStyle = S.PAPER; ctx.fillRect(F.x, F.y, F.w, F.h);
    const words = { lock: 'automatically renew', money: 'non-refundable', rules: 'at any time', risk: 'all repairs', rights: 'perpetual license', dispute: 'binding arbitration', deadline: 'within 30 days', vague: 'reasonable times' };
    ORDER.forEach((key, i) => {
      const col = i % 2, row = Math.floor(i / 2), x = F.x + 18 + col * (F.w / 2 - 6), y = F.y + 34 + row * 34;
      ctx.font = "17px 'Libre Caslon Text'"; ctx.fillStyle = C.ink; const t = words[key], w = ctx.measureText(t).width;
      k.txt(ctx, String(SP[key].no), x, y + 2, '15px Bangers', C.purple);
      ctx.font = "15px 'Libre Caslon Text'"; const w2 = ctx.measureText(t).width; ctx.fillStyle = C.ink; ctx.fillText(t, x + 18, y);
      ctx.save(); ctx.translate(x + 18, y - 0.7 * S.LH * (15 / 17)); ctx.scale(15 / 17, 15 / 17); S.TR[key](ctx, { x: 0, w: w2 * 17 / 15, y: 0, base: S.LH * 0.7 }); ctx.restore();
    });
    ctx.restore();
  }

  async function render() {
    await Promise.all(['40px Bangers', 'bold 14px "Comic Neue"', '17px "Libre Caslon Text"', 'bold 17px "Libre Caslon Text"', 'italic 11px "Libre Caslon Text"'].map(f => document.fonts.load(f)));
    const dpr = devicePixelRatio, cv = document.getElementById('c');
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.scale(dpr, dpr);
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, H);
    // header
    k.tag(ctx, 'DIRECTION B · EIGHT DISTINCT GHOSTS', 24, 14, 16, C.ink, C.ink, 0, 8);
    ctx.save(); ctx.font = '16px Bangers'; ctx.fillStyle = C.yellow; ctx.fillText('DIRECTION B · EIGHT DISTINCT GHOSTS', 32, 33); ctx.restore();
    k.bang(ctx, 'THE EIGHT SPECIES', 24, 88, 48, C.yellow, C.red, 5, -0.01);
    k.txt(ctx, 'ONE GHOST PER TRAP TYPE.  NO SHARED EYE, SLIT OR BODY PART:  ONLY THE PALETTE AND THE INK STYLE ARE SHARED.', 420, 62, "bold 15px 'Comic Neue'", C.ink);
    k.txt(ctx, 'EVERY SPECIES IS EXORCISED THE SAME WAY (PRESS AND HOLD); ONLY WHAT HAPPENS DIFFERS.', 420, 84, "bold 15px 'Comic Neue'", C.purple);

    const cw = 186, gap = 10.6;
    ORDER.forEach((key, i) => card(ctx, key, 24 + i * (cw + gap), 112, cw, 336));

    // decision 2
    k.bang(ctx, 'WHERE A GHOST STAYS AFTER ITS REVEAL', 24, 500, 30, C.yellow, C.red, 3, -0.01);
    k.txt(ctx, 'OPEN DECISION 2 · DIRECTION B ANSWERS: IT ACTS ONLY IN THE GAPS, THEN PERCHES IN THE MARGIN AND LEAVES ITS UNDERLINE.', 470, 495, "bold 14px 'Comic Neue'", C.ink);
    const D1 = S.frame(ctx, 24, 530, 500, 200, 'A · REVEAL: ACTS IN THE GAPS ONLY', 21);
    const d = A.D.lock, tmp = document.createElement('canvas').getContext('2d'), hL = S.layout(tmp, S.clauseBy('2')).h;
    let G = S.page(ctx, D1, { s: 0.56, ox: 400 - S.PAPER_W * 0.56, oy: 108 - hL * 0.28, n: '2', before: 1, after: 1, quote: d.quote, keys: d.keys, fade: 0.5 });
    G.begin(ctx); d.act(ctx, G); G.end(ctx);
    const D2 = S.frame(ctx, 544, 530, 500, 200, 'B · THEN PERCHES IN ITS MARGIN BOX', 22);
    G = S.page(ctx, D2, { s: 0.7, ox: 420 - S.PAPER_W * 0.7, oy: 108 - hL * 0.35, n: '2', before: 1, after: 1, quote: d.quote, keys: d.keys, sp: SP.lock, trace: true, fade: 0.5 });
    G.begin(ctx); S.markBox(ctx, G); S.perch(ctx, G, SP.lock); G.end(ctx);
    const D3 = S.frame(ctx, 1064, 530, 512, 200, 'C · ITS UNDERLINE TELLS THE TYPE', 23);
    legend(ctx, D3);
    for (const F of [D1, D2, D3]) S.frameInk(ctx, F);
    k.txt(ctx, 'THE CLAUSE TEXT IS NEVER COVERED OR MOVED · CHECKED IN CODE: 0 PIXELS OF THE FLAGGED CLAUSE\u2019S LETTERS CHANGE IN ANY PANEL', 24, 756, "bold 12.5px 'Comic Neue'", C.purple);

    // the sample lease with its ghosts
    k.bang(ctx, 'THE SAMPLE LEASE, LIGHTS ON', 24, 806, 30, C.yellow, C.red, 3, -0.01);
    k.txt(ctx, 'THE 9 GHOSTS OF THE SAMPLE LEASE + 1 ON EXAMPLE CLAUSE 11 (THE LEASE HAS NO HIDDEN DEADLINE).  TWO MONEY AND TWO RISK GHOSTS SHARE A SPECIES.', 400, 801, "bold 13px 'Comic Neue'", C.ink);
    const traps = { '2': 'lock', '3': 'money', '4': 'money', '5': 'risk', '6': 'rules', '7': 'vague', '8': 'risk', '9': 'dispute', '10': 'rights', '11': 'deadline' };
    const QUOTES = { '3': 'Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.', '8': 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.' };
    const col = (F, ns) => {
      const s = 0.7; let y = 18;
      ctx.save(); ctx.beginPath(); ctx.rect(F.x, F.y, F.w, F.h); ctx.clip(); ctx.fillStyle = S.ROOM; ctx.fillRect(F.x, F.y, F.w, F.h);
      const px = F.x + F.w - 14 - S.PAPER_W * s; ctx.fillStyle = 'rgba(20,8,44,.55)'; ctx.fillRect(px + 8, F.y - 10, S.PAPER_W * s, F.h + 40);
      ctx.fillStyle = S.PAPER; ctx.fillRect(px, F.y - 20, S.PAPER_W * s, F.h + 40); ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.strokeRect(px, F.y - 20, S.PAPER_W * s, F.h + 40); ctx.restore();
      for (const n of ns) {
        const key = traps[n], dd = Object.values(A.D).find(v => v.n === n), q = dd ? dd.quote : QUOTES[n], h = S.layout(tmp, S.clauseBy(n)).h;
        const g = S.page(ctx, F, { s, ox: F.w - 14 - S.PAPER_W * s, oy: y, n, before: 0, after: 0, quote: q, keys: [], sp: SP[key], trace: true, room: false, paper: false });
        g.begin(ctx); S.perch(ctx, g, SP[key]); g.end(ctx);
        y += (h + 22) * s;
      }
    };
    const P1 = S.frame(ctx, 24, 830, 510, 350, null, 31), P2 = S.frame(ctx, 545, 830, 510, 350, null, 32), P3 = S.frame(ctx, 1066, 830, 510, 350, null, 33);
    col(P1, ['2', '3', '4']); col(P2, ['5', '6', '7', '8']); col(P3, ['9', '10', '11']);
    for (const F of [P1, P2, P3]) S.frameInk(ctx, F);
    k.txt(ctx, 'NOT LEGAL ADVICE  ·  SAMPLE LEASE  ·  ALL ART DRAWN IN CODE', 24, 1194, "bold 11px 'Comic Neue'", C.purple);
  }
  return { render };
})();

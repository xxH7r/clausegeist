// One setting sheet per species (1600 x 1000 css px): portrait, 4 story panels on the readable lights-on page, and the
// marker at actual size. sheet.html?s=<key>.
window.SHEET = (() => {
  const { C } = L, k = K;
  const ORDER = ['lock', 'money', 'rules', 'risk', 'rights', 'dispute', 'deadline', 'vague'];
  const W = 1600, H = 1000;

  function header(ctx, sp, d) {
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, 96);
    k.tag(ctx, 'DIRECTION B · EIGHT DISTINCT GHOSTS', 24, 14, 16, C.ink, C.ink, 0, 8);
    ctx.save(); ctx.font = '16px Bangers'; ctx.fillStyle = C.yellow; ctx.fillText('DIRECTION B · EIGHT DISTINCT GHOSTS', 32, 33); ctx.restore();
    k.txt(ctx, `SPECIES ${sp.no} OF 8`, 26, 80, '22px Bangers', C.purple);
    k.bang(ctx, sp.name, 160, 82, 50, C.yellow, C.red, 5, -0.01);
    ctx.font = '50px Bangers'; const nw = ctx.measureText(sp.name).width;
    k.tag(ctx, 'TRAP TYPE: ' + sp.type, 160 + nw + 26, 46, 20, C.yellow, C.ink, -0.02, 10);
    // the whole set, this one ringed
    const x0 = 1070, gap = 64;
    ORDER.forEach((key, i) => {
      const s = SP[key], x = x0 + i * gap, y = 50, on = key === sp.key;
      if (on) { ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(); }
      const sc = MINI[key];
      ctx.save(); ctx.translate(x + sc[1], y + sc[2]); ctx.scale(sc[0], sc[0]); s.draw(ctx, { pose: 'perch' }); ctx.restore();
      k.txt(ctx, String(s.no), x, 92, '12px Bangers', on ? C.red : C.purple, 'center');
    });
  }
  const MINI = { lock: [0.19, 0, 3], money: [0.22, 2, 2], rules: [0.17, 0, 6], risk: [0.25, -2, 2], rights: [0.18, -8, 6], dispute: [0.17, 4, 2], deadline: [0.2, 0, 1], vague: [0.22, 0, 3] };

  function portrait(ctx, sp, d, F) {
    ctx.save(); ctx.clip(F.p);
    ctx.fillStyle = S.ROOM; ctx.fillRect(F.x, F.y, F.w, F.h);
    // comic burst behind the ghost
    const [px, py, ps] = d.portrait, cx = F.x + (d.spot || [px, py])[0], cy = F.y + (d.spot || [px, py])[1]; ctx.fillStyle = '#5a3496';
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 1200, a, a + Math.PI / 18); ctx.closePath(); ctx.fill(); }
    k.cel(ctx, k.blob(cx, cy, 228, 228, 3, 0.025, 22), { fill: S.PAPER, shade: '#e6d2a2', d: 14, lw: 4, mr: false });
    ctx.save(); ctx.translate(F.x + px, F.y + py); ctx.scale(ps, ps); sp.draw(ctx, { pose: 'idle' }); ctx.restore();
    // callouts
    for (const [t, a, p] of d.notes) {
      const ax = F.x + px + a[0] * ps, ay = F.y + py + a[1] * ps, tx = F.x + p[0], ty = F.y + p[1];
      ctx.font = "bold 14px 'Comic Neue'"; const w = ctx.measureText(t).width + 16;
      const bx = Math.min(tx, F.x + F.w - w - 14);
      ctx.lineWidth = 2; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx + w / 2, ty - 8); ctx.stroke();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ax, ay, 3.5, 0, 7); ctx.fill();
      ctx.fillStyle = C.ink; ctx.fillRect(bx + 3, ty - 17, w, 24); ctx.fillStyle = C.cream; ctx.fillRect(bx, ty - 20, w, 24); ctx.strokeRect(bx, ty - 20, w, 24);
      ctx.fillStyle = C.ink; ctx.fillText(t, bx + 8, ty - 3);
    }
    ctx.restore();
  }

  // a story panel: the page at scale s with the paper's right edge `edge` px from the panel's left, clause centred
  function story(ctx, sp, d, F, s, edge, fn, opt = {}) {
    const tmp = document.createElement('canvas').getContext('2d');
    const h = S.layout(tmp, S.clauseBy(d.n)).h;
    const G = S.page(ctx, F, { s, ox: edge - S.PAPER_W * s, oy: (opt.cy ?? F.h / 2) - (h / 2) * s, n: d.n, before: 2, after: 2, quote: d.quote, keys: d.keys, sp, trace: opt.trace !== false, fade: opt.fade ?? 0.5 });
    const probe = readability(ctx, G, F);
    G.begin(ctx); fn(ctx, G); G.end(ctx);
    probe(F.label);
    return G;
  }
  // Readability check (the rule "a reveal never covers the clause's own text"): snapshot the letter boxes of every word of
  // the flagged clause before the ghost layer is drawn, and count the device pixels the ghost layer changed inside them.
  window.READ = window.READ || [];
  function readability(ctx, G, F) {
    const T = G.T, dev = ctx.canvas, boxes = [];
    for (const w of G.lay.words) {
      const y0 = w.line * G.LH + G.LH * 0.27, y1 = w.line * G.LH + G.LH * 0.72;
      const a = new DOMPoint(w.x, y0).matrixTransform(T), b = new DOMPoint(w.x + w.w, y1).matrixTransform(T);
      const x0 = Math.max(Math.floor(a.x), Math.ceil(F.x * devicePixelRatio)), x1 = Math.min(Math.ceil(b.x), Math.floor((F.x + F.w) * devicePixelRatio));
      const yy0 = Math.max(Math.floor(a.y), Math.ceil(F.y * devicePixelRatio)), yy1 = Math.min(Math.ceil(b.y), Math.floor((F.y + F.h) * devicePixelRatio));
      if (x1 > x0 && yy1 > yy0) boxes.push({ t: w.t, x0, y0: yy0, x1, y1: yy1 });
    }
    const raw = dev.getContext('2d');
    const snap = boxes.map(bx => raw.getImageData(bx.x0, bx.y0, bx.x1 - bx.x0, bx.y1 - bx.y0).data);
    return label => {
      let changed = 0, total = 0; const hit = [];
      boxes.forEach((bx, i) => {
        const now = raw.getImageData(bx.x0, bx.y0, bx.x1 - bx.x0, bx.y1 - bx.y0).data, was = snap[i]; let c = 0;
        for (let j = 0; j < now.length; j += 4) if (Math.abs(now[j] - was[j]) + Math.abs(now[j + 1] - was[j + 1]) + Math.abs(now[j + 2] - was[j + 2]) > 24) c++;
        changed += c; total += now.length / 4; if (c) hit.push(bx.t + ':' + c);
      });
      window.READ.push({ panel: label, changed, total, hit });
    };
  }
  function caption(ctx, F, text) {
    ctx.save(); let fs = 13; ctx.font = `bold ${fs}px 'Comic Neue'`;
    while (ctx.measureText(text).width > F.w - 34 && fs > 9) { fs -= 0.5; ctx.font = `bold ${fs}px 'Comic Neue'`; }
    const w = ctx.measureText(text).width + 16;
    const x = F.x + F.w - w - 8, y = F.y + F.h - 30;
    ctx.fillStyle = C.ink; ctx.fillRect(x, y, w, 22); ctx.fillStyle = C.cream; ctx.fillText(text, x + 8, y + 15.5); ctx.restore();
  }

  async function render(key) {
    await Promise.all(['40px Bangers', 'bold 14px "Comic Neue"', '17px "Libre Caslon Text"', 'bold 17px "Libre Caslon Text"', 'italic 11px "Libre Caslon Text"'].map(f => document.fonts.load(f)));
    const sp = SP[key], d = A.D[key], dpr = devicePixelRatio, cv = document.getElementById('c');
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.scale(dpr, dpr);
    ctx.fillStyle = C.cream; ctx.fillRect(0, 0, W, H);
    header(ctx, sp, d);

    const P0 = S.frame(ctx, 24, 116, 560, 856, 'LOOK', 2);
    portrait(ctx, sp, d, P0);

    const P1 = S.frame(ctx, 604, 116, 300, 400, '1 · ENTERS', 3);
    story(ctx, sp, d, P1, 0.62, 150, (c, G) => d.enter(c, G), { trace: false, cy: 200 });
    caption(ctx, P1, d.enters);
    const P2 = S.frame(ctx, 920, 116, 656, 400, '2 · REVEAL: ACTS OUT THE CLAUSE', 4);
    story(ctx, sp, d, P2, 0.78, 520, (c, G) => d.act(c, G), { trace: false, cy: 190 });
    caption(ctx, P2, d.acts);

    const P3 = S.frame(ctx, 604, 552, 480, 252, '3 · THEN PERCHES IN THE MARGIN', 5);
    story(ctx, sp, d, P3, 0.6, 405, (c, G) => { S.perch(c, G, sp); }, { cy: 116 });
    caption(ctx, P3, 'CLAUSE STAYS READABLE · ITS UNDERLINE SHOWS THE TYPE');
    const P4 = S.frame(ctx, 1100, 552, 476, 252, '4 · HOLD TO EXORCISE', 6);
    story(ctx, sp, d, P4, 0.6, 400, (c, G) => {
      // the hold ring sits on the ghost in the margin, never on the clause's words
      const p = new DOMPoint(G.mark.cx, G.mark.cy).matrixTransform(G.T); c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); S.ring(c, p.x / dpr, p.y / dpr, 34, 1); c.restore();
      d.exo(c, G);
    }, { cy: 116 });
    caption(ctx, P4, d.exoT);

    const P5 = S.frame(ctx, 604, 840, 480, 132, 'ON THE PAGE · ACTUAL SIZE', 7);
    story(ctx, sp, d, P5, 1, 455, (c, G) => { S.markBox(c, G, '116 × 94'); S.perch(c, G, sp); }, { cy: 66, fade: 0 });
    const P6 = S.frame(ctx, 1100, 840, 476, 132, 'AFTER EXORCISE · ACTUAL SIZE', 8);
    story(ctx, sp, d, P6, 1, 451, (c, G) => { S.markBox(c, G); S.ghost(c, sp, G.mark.cx, G.mark.cy - 10, S.PERCH[sp.key][2] * 0.9, { pose: 'remnant' });
      c.font = '13px Bangers'; c.fillStyle = '#3d6b12'; c.textAlign = 'center'; c.fillText('EXORCISED', G.mark.cx, G.mark.cy + 38); c.textAlign = 'left'; }, { cy: 66, fade: 0 });

    for (const F of [P0, P1, P2, P3, P4, P5, P6]) S.frameInk(ctx, F);
    k.txt(ctx, 'NOT LEGAL ADVICE  ·  SAMPLE LEASE' + (d.example ? '  ·  CLAUSE 11 IS AN EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE' : ''), 24, 992, "bold 11px 'Comic Neue'", C.purple);
    k.txt(ctx, 'ALL ART DRAWN IN CODE', W - 24, 992, "bold 11px 'Comic Neue'", C.purple, 'right');
  }
  return { render, ORDER };
})();

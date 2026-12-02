// Lights-on page pieces for the setting sheets: the cream lease sheet on the violet room, real clause text laid out at
// the lit page's geometry (17px Libre Caslon, line height 1.64, 490px column, 116x94 marker box in the right margin),
// the species-style underline ("trace"), comic panel frames, the hold ring and SFX words.
window.S = (() => {
  const { C } = L, k = K;
  const PAPER = '#f6e8c4', ROOM = '#4b2a85';
  const COL = { x: 58, w: 490 }, MARK = { cx: 615, w: 116, h: 94 }, PAPER_W = 675, FS = 17, LH = 17 * 1.64, GAP = 15;
  // The sample lease has no hidden-deadline clause, so species 7 is shown on an example clause written for this sheet.
  const EXTRA = { n: '11', h: 'Billing Errors', t: 'Tenant must report any billing error in writing within thirty (30) days of the charge; after that, the charge is final and Tenant waives any right to dispute it.' };
  const ALL = () => [...LEASE.clauses, EXTRA];
  const clauseBy = n => ALL().find(c => c.n === n);

  function layout(ctx, c) {
    const head = c.n + '. ' + c.h.toUpperCase() + '.', text = head + ' ' + c.t, words = [];
    let x = 0, line = 0, i = 0;
    for (const t of text.split(' ')) {
      const a = i, b = i + t.length; i = b + 1;
      const bold = a < head.length; ctx.font = (bold ? 'bold ' : '') + FS + "px 'Libre Caslon Text'";
      const w = ctx.measureText(t).width, sp = ctx.measureText(' ').width;
      if (x > 0 && x + w > COL.w) { x = 0; line++; }
      words.push({ t, a, b, bold, x: COL.x + x, line, w, font: ctx.font }); x += w + sp;
    }
    return { c, text, words, lines: line + 1, h: (line + 1) * LH };
  }
  // rectangles (one per line) covering text[from, to) of a laid-out clause whose top is at `top`
  function rects(ctx, lay, top, from, to) {
    const by = new Map();
    for (const w of lay.words) {
      if (w.b <= from || w.a >= to) continue;
      ctx.font = w.font; const s0 = Math.max(from, w.a) - w.a, s1 = Math.min(to, w.b) - w.a;
      const x0 = w.x + ctx.measureText(w.t.slice(0, s0)).width, x1 = w.x + ctx.measureText(w.t.slice(0, s1)).width;
      const r = by.get(w.line); if (r) { r.x1 = Math.max(r.x1, x1); r.x0 = Math.min(r.x0, x0); } else by.set(w.line, { x0, x1, line: w.line });
    }
    return [...by.values()].map(r => ({ x: r.x0, w: r.x1 - r.x0, y: top + r.line * LH, base: top + r.line * LH + LH * 0.7, line: r.line }));
  }
  const phrase = (ctx, lay, top, p) => { const i = lay.text.indexOf(p); if (i < 0) throw new Error('phrase not found: ' + p); return rects(ctx, lay, top, i, i + p.length); };

  // Draw a window of the lit page into panel P. o: { s, ox, oy (where paper (0,0) lands in the panel), n (focus clause, top at y=0),
  // before, after (clauses around it), quote, keys, sp (species, for the trace), trace, fade (0..1: dim everything but the focus) }
  function page(ctx, P, o) {
    const s = o.s, list = ALL(), fi = list.findIndex(c => c.n === o.n), G = { P, s, o };
    ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
    if (o.room !== false) { ctx.fillStyle = ROOM; ctx.fillRect(P.x, P.y, P.w, P.h); }
    ctx.translate(P.x + o.ox, P.y + o.oy); ctx.scale(s, s);
    G.T = ctx.getTransform();
    const lays = []; let y = 0;
    const lay = layout(ctx, list[fi]); lays.push({ lay, top: 0 });
    let yb = lay.h + GAP; for (let i = fi + 1; i <= Math.min(list.length - 1, fi + (o.after ?? 1)); i++) { const l = layout(ctx, list[i]); lays.push({ lay: l, top: yb }); yb += l.h + GAP; }
    let ya = 0; for (let i = fi - 1; i >= Math.max(0, fi - (o.before ?? 1)); i--) { const l = layout(ctx, list[i]); ya -= l.h + GAP; lays.push({ lay: l, top: ya }); }
    // the sheet with the lit page's hard comic shadow
    const top = o.paperTop ?? -2000, bot = o.paperBot ?? 3000;
    if (o.paper !== false) {
      ctx.fillStyle = 'rgba(20,8,44,.55)'; ctx.fillRect(10, top + 14, PAPER_W, bot - top);
      ctx.fillStyle = PAPER; ctx.fillRect(0, top, PAPER_W, bot - top);
      ctx.lineWidth = 3 / Math.min(1, s); ctx.strokeStyle = C.ink; ctx.strokeRect(0, top, PAPER_W, bot - top);
    }
    for (const { lay: l, top: t } of lays) {
      ctx.globalAlpha = l === lay ? 1 : 1 - (o.fade ?? 0);
      for (const w of l.words) { ctx.font = w.font; ctx.fillStyle = C.ink; ctx.fillText(w.t, w.x, t + w.line * LH + LH * 0.7); }
    }
    ctx.globalAlpha = 1;
    G.lay = lay; G.top = 0; G.bot = lay.h; G.LH = LH; G.COL = COL; G.MARK = MARK; G.PAPER_W = PAPER_W;
    G.quote = o.quote ? phrase(ctx, lay, 0, o.quote) : [];
    G.keys = (o.keys || []).map(p => phrase(ctx, lay, 0, p));
    const q = G.quote.length ? G.quote : [{ y: 0 }, { y: lay.h - LH }];
    G.mark = { cx: MARK.cx, cy: (q[0].y + q[q.length - 1].y + LH) / 2 };
    G.find = p => phrase(ctx, lay, 0, p);
    if (o.trace && o.sp) trace(ctx, o.sp, G.quote);
    ctx.restore();
    G.begin = c => { c.save(); c.beginPath(); c.rect(P.x, P.y, P.w, P.h); c.clip(); c.setTransform(G.T); };
    G.end = c => c.restore();
    return G;
  }

  // The species-style thin underline under the flagged words. It replaces the lit page's single green line.
  const TR = {
    lock(ctx, r) { const col = '#1b7d76'; ctx.lineWidth = 1.1; ctx.strokeStyle = col; for (let x = r.x + 3; x < r.x + r.w - 2; x += 6.4) { const odd = Math.round((x - r.x) / 6.4) % 2; ctx.beginPath(); odd ? ctx.moveTo(x - 3, r.base + 4.4) || ctx.lineTo(x + 3, r.base + 4.4) : ctx.ellipse(x, r.base + 4.4, 3.6, 1.9, 0, 0, 7); ctx.stroke(); } },
    money(ctx, r) { ctx.lineWidth = 1.5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(r.x, r.base + 4); ctx.lineTo(r.x + r.w, r.base + 4); ctx.stroke();
      ctx.fillStyle = C.red; for (let x = r.x + 14; x < r.x + r.w - 4; x += 37) { const l = 4 + ((x * 7) % 5); ctx.fill(k.tube([[x, r.base + 4], [x, r.base + 4 + l * 0.6], [x, r.base + 4 + l]], t => 1 + 2.4 * t)); } },
    rules(ctx, r) { ctx.lineWidth = 1.4; ctx.strokeStyle = C.red; ctx.beginPath(); for (let x = r.x; x <= r.x + r.w; x += 1) { const y = r.base + 4.5 + Math.sin((x - r.x) / 2.2) * 1.7; x === r.x ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); },
    risk(ctx, r) { ctx.fillStyle = '#3a3259'; ctx.fillRect(r.x, r.base + 3, r.w, 2.6); ctx.fillRect(r.x, r.base + 7, r.w, 0.9); },
    rights(ctx, r) { ctx.lineWidth = 1.2; ctx.strokeStyle = '#7d62a8'; ctx.lineCap = 'round'; for (let x = r.x + 2; x < r.x + r.w - 2; x += 5.2) { ctx.beginPath(); ctx.moveTo(x, r.base + 6.5); ctx.lineTo(x + 2.6, r.base + 2.6); ctx.stroke(); } },
    dispute(ctx, r) { ctx.lineWidth = 1.3; ctx.strokeStyle = C.ink; ctx.lineJoin = 'miter'; ctx.beginPath(); let up = 0; for (let x = r.x; x <= r.x + r.w; x += 4.2) { const y = r.base + 4.5 + (up ^= 1 ? -1.8 : 1.8); x === r.x ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); },
    deadline(ctx, r) { ctx.fillStyle = '#e0901c'; for (let x = r.x + 1.5; x < r.x + r.w; x += 4.4) { ctx.beginPath(); ctx.arc(x, r.base + 4.5, 1.25, 0, 7); ctx.fill(); } },
    vague(ctx, r) { ctx.save(); ctx.globalAlpha = 0.85; ctx.lineWidth = 2.2; ctx.strokeStyle = '#74aa42'; ctx.setLineDash([9, 4]); ctx.beginPath(); for (let x = r.x; x <= r.x + r.w; x += 1.5) { const y = r.base + 4.6 + Math.sin((x - r.x) / 7) * 1.6; x === r.x ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore(); }
  };
  function trace(ctx, sp, rs) { ctx.save(); for (const r of rs) TR[sp.key](ctx, r); ctx.restore(); }

  // a species drawn at paper coordinates (x, y) and scale sc
  function ghost(ctx, sp, x, y, sc, st = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); sp.draw(ctx, st); ctx.restore(); }
  // where the ghost perches: the marker box beside the clause (paper coords), and the per-species fit inside it
  const PERCH = { lock: [0, 6, 0.27, 'perch'], money: [4, 4, 0.33, 'perch'], rules: [0, 6, 0.26, 'perch'], risk: [-2, 2, 0.36, 'perch'],
    rights: [-14, 10, 0.29, 'perch'], dispute: [10, 2, 0.26, 'perch'], deadline: [0, 2, 0.31, 'perch'], vague: [0, 4, 0.37, 'perch'] };
  function perch(ctx, G, sp, st = {}) { const [dx, dy, sc, pose] = PERCH[sp.key]; ghost(ctx, sp, G.mark.cx + dx, G.mark.cy + dy, sc * (st.k || 1), { pose, ...st }); }
  function markBox(ctx, G, label) {
    ctx.save(); ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(75,42,133,.55)';
    ctx.strokeRect(G.mark.cx - MARK.w / 2, G.mark.cy - MARK.h / 2, MARK.w, MARK.h); ctx.setLineDash([]);
    if (label) { ctx.font = "bold 9px 'Comic Neue'"; ctx.fillStyle = 'rgba(75,42,133,.8)'; ctx.textAlign = 'right'; ctx.fillText(label, G.mark.cx + MARK.w / 2, G.mark.cy - MARK.h / 2 - 3); ctx.textAlign = 'left'; }
    ctx.restore();
  }

  // ---- sheet furniture ----
  function frame(ctx, x, y, w, h, label, seed = 1, fill = null) {
    const p = L.rect(x, y, w, h, 2.5, seed);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    return { p, x, y, w, h, label, seed };
  }
  function frameInk(ctx, F) {
    ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(F.p);
    if (F.label) k.tag(ctx, F.label, F.x - 6, F.y - 12, 19, C.yellow, C.ink, -0.012, 9);
  }
  // the hold cursor: a thin ring with a clear centre, filled red when the hold is complete
  function ring(ctx, x, y, r, frac = 1) {
    ctx.save(); ctx.lineCap = 'round';
    ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.strokeStyle = C.cream; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.lineWidth = 3.4; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); ctx.stroke();
    ctx.restore();
  }
  function sfx(ctx, text, x, y, size, rot, fill = C.orange, drop = C.purple) { k.bang(ctx, text, x, y, size, fill, drop, Math.max(2, size * 0.07), rot); }
  function note(ctx, text, x, y, size = 13, col = C.cream, align = 'left') { ctx.font = `bold ${size}px 'Comic Neue'`; ctx.fillStyle = col; ctx.textAlign = align; ctx.fillText(text, x, y); ctx.textAlign = 'left'; }
  // speed lines
  function speed(ctx, pts, n, sp, w = 2.4) { for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * sp; k.brush(ctx, pts.map(([x, y]) => [x, y + o]), 0.3, w); } }

  return { PAPER, ROOM, COL, MARK, PAPER_W, LH, FS, EXTRA, clauseBy, layout, page, trace, TR, ghost, perch, PERCH, markBox, frame, frameInk, ring, sfx, note, speed };
})();

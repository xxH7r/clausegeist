// Direction C: per-species storyboard scenes on the lights-on page (the only page now, owner 2026-11-16).
// The clause is always fully readable: every reveal action plays beside the clause, around the block, or in the
// gaps between lines; the ghost acts on an "echo" of the key words (a small coloured copy), never on the words.
// After the action the ghost settles into its margin box (decision 2) and the text is left with a thin underline.
window.ACTS = (() => {
  const { C, F, rng, clamp } = L, I = INK;
  const G = { X0: 26, CW: 318, FS: 16, LH: 26, MKX: 352, MKW: 116, MKH: 94, EDGE: 474, GAP: 15 };
  const CL = n => LEASE.clauses.find(c => c.n === n);
  const hd = c => ({ h: `${c.n}. ${c.h.toUpperCase()}.`, t: c.t });
  // the sample lease has no deadline clause, so the hourglass gets a short example clause (labelled as such)
  const EX = { prev: { n: '5', h: 'Payment', t: 'You authorize us to charge your payment method at the start of each billing period.' },
    cl: { n: '6', h: 'Billing Errors', t: 'Any billing error must be reported to us in writing within 30 days of the charge. After that, the charge is final and you may not dispute it.' },
    next: { n: '7', h: 'Cancellation', t: 'You may cancel at any time in your account settings.' } };
  // quotes and key words copied verbatim from mockups/v1b/ghosts.js
  const DATA = {
    leech: { n: '4', quote: 'Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.', keys: ['non-refundable', 'regardless of the condition of the Premises'] },
    wraith: { n: '2', quote: 'This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term.', keys: ['automatically renew', 'no less than ninety (90) days prior'] },
    squid: { n: '6', quote: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.', keys: ['at any time', 'continued occupancy constitutes acceptance'] },
    gargoyle: { n: '5', quote: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.', keys: ['all repairs', 'regardless of the cause of the damage'] },
    hand: { n: '10', quote: 'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.', keys: ['perpetual, royalty-free license', 'including Tenant\u2019s furnishings and belongings'] },
    judge: { n: '9', quote: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.', keys: ['binding arbitration', 'waives any right to a jury trial or to participate in a class action'] },
    hourglass: { ex: true, quote: 'Any billing error must be reported to us in writing within 30 days of the charge. After that, the charge is final and you may not dispute it.', keys: ['within 30 days of the charge', 'the charge is final'] },
    fog: { n: '7', quote: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.', keys: ['reasonable times', 'any purpose Landlord deems appropriate'] }
  };

  // ---- the page around one clause: two lines of the clause before, the clause, the start of the next one
  function scene(c, W, H, key, o = {}) {
    const D = DATA[key], fs = o.fs || G.FS, lh = o.lh || G.LH, cw = o.cw || G.CW, x0 = o.x0 ?? G.X0;
    const cl = D.ex ? EX.cl : CL(D.n), pv = D.ex ? EX.prev : CL(String(+D.n - 1)), nx = D.ex ? EX.next : CL(String(+D.n + 1));
    const probe = I.layout(c, hd(cl), x0, 0, cw, fs, lh), y1 = Math.round((o.cy ?? H * 0.56) - (probe.lines - 1) * lh / 2);
    const lay = I.layout(c, hd(cl), x0, y1, cw, fs, lh), lays = [lay];
    if (pv) { const lp = I.layout(c, hd(pv), x0, 0, cw, fs, lh), n = o.prevLines ?? 3, dy = y1 - lh - G.GAP - lp.lastY; lays.push({ words: lp.words.filter(w => w.line >= lp.lines - n).map(w => ({ ...w, y: w.y + dy })) }); }
    if (nx) { const ln = I.layout(c, hd(nx), x0, lay.lastY + lh + G.GAP, cw, fs, lh), n = o.nextLines ?? 3; lays.push({ words: ln.words.filter(w => w.line < n) }); }
    const quote = I.phrase(lay, D.quote), keys = D.keys.map(k => I.phrase(lay, k));
    const midY = (lay.top + lay.bottom) / 2, mk = { x: G.MKX, y: Math.round(midY - G.MKH / 2), w: G.MKW, h: G.MKH };
    return { key, D, lay, lays, quote, keys, mk, W, H, edge: G.EDGE, fs, lh, x0, cw, midY, colEnd: x0 + cw };
  }
  function base(c, S, o = {}) {
    const lines = [[S.quote, I.LT.slime, 2]]; if (o.keys) S.keys.forEach(k => lines.push([k, C.red, 2.3]));
    I.litPage(c, S.W, S.H, { sheet: [-40, -40, S.edge, S.H + 40], lays: S.lays, lines, under: o.under });
    if (S.D.ex) I.note(c, 'EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE', S.x0, S.H - 14, { size: 11, color: '#7b5a2c', ls: 1.5 });
  }
  const sp = k => SP.byKey(k);
  function at(c, key, x, y, k, o = {}) { c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); c.scale(k, k); sp(key).draw(c, Object.assign({ lw: o.lw || clamp(1.1 + k * 1.3, 1.3, 3) }, o)); c.restore(); }
  // decision 2: after its action the ghost sits in its own margin box (the lights-on marker, 116 x 94) beside the clause
  const PERCH = { leech: { flip: true, look: [0.7, 0.1] }, wraith: { look: [-0.6, 0.2] }, squid: { flip: true, look: [0.6, 0] }, gargoyle: { look: [-0.6, 0.4] },
    hand: { look: [-0.6, 0.1] }, judge: { flip: true, look: [0.6, 0.3] }, hourglass: { look: [-0.6, 0.2], capLabel: '' }, fog: { look: [-0.7, 0.2] } };
  function perch(c, S, o = {}) {
    const m = S.mk, s = sp(S.key);
    I.castShadow(c, m.x + m.w / 2 + 8, m.y + m.h - 2, m.w * 0.36, 6, 'rgba(60,30,110,.30)', 4);
    SP.fit(c, s, m.x - 4, m.y - 6, m.w + 8, m.h + 10, Object.assign({ eyeMin: 0.62 }, PERCH[S.key], o));
  }
  function markBox(c, S, label = true) {
    const m = S.mk; c.save(); c.strokeStyle = 'rgba(90,47,140,.7)'; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.strokeRect(m.x + 0.5, m.y + 0.5, m.w, m.h); c.restore();
    if (label) I.note(c, '116 \u00d7 94', m.x + m.w - 2, m.y - 5, { size: 10, color: C.purple, align: 'right' });
  }
  // the hold cursor (thin ring, clear centre) on the clause, and the words beside the ghost in the margin
  function holdHint(c, S, prog = 0.45) {
    const r = S.quote[Math.min(1, S.quote.length - 1)], w = r.words[Math.floor(r.words.length / 2)];
    I.holdRing(c, w.x + w.w / 2, w.y - 5, prog, 15);
    const m = S.mk; c.save(); c.font = `13px ${F.display}`; c.textAlign = 'center'; c.fillStyle = C.ink; c.letterSpacing = '1px';
    c.fillText('HOLD TO EXORCISE', m.x + m.w / 2, m.y + m.h + 24); c.restore();
  }
  function cap(c, n, text) { I.tag(c, `${n}  ${text}`, 10, 10, { size: 16, h: 28, seed: n * 3 }); }
  function sfx(c, t, x, y, size, rot, fill) { I.sfx(c, t, x, y, size, rot, fill || C.orange, C.purple, 4); }
  const GOLD = { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' };
  function coin(c, x, y, r, tilt = 0) { const p = I.ell(x, y, r, r * (0.6 + 0.4 * Math.abs(Math.cos(tilt))), tilt * 0.4); I.part(c, p, GOLD, 1.3, { d1: r * 0.14, d2: r * 0.34, h: r * 0.16 }); I.line(c, I.ell(x, y, r * 0.55, r * 0.33 * (0.6 + 0.4 * Math.abs(Math.cos(tilt))), tilt * 0.4), 0.8, '#8c4a10'); }
  function dashArc(c, x0, y0, x1, y1, bend, color = C.purple) { c.save(); c.strokeStyle = color; c.lineWidth = 1.6; c.setLineDash([3, 4]); c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - bend, x1, y1); c.stroke(); c.restore();
    const a = Math.atan2(y1 - (Math.min(y0, y1) - bend), x1 - (x0 + x1) / 2); c.save(); c.fillStyle = color; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - Math.cos(a - 0.5) * 7, y1 - Math.sin(a - 0.5) * 7); c.lineTo(x1 - Math.cos(a + 0.5) * 7, y1 - Math.sin(a + 0.5) * 7); c.fill(); c.restore(); }
  // a jagged crack running along a gap between lines (never through letters)
  function crack(c, pts, seed, w = 2) {
    const r = rng(seed), q = new Path2D(); pts.forEach(([x, y], i) => i ? q.lineTo(x + (r() - 0.5) * 3, y + (r() - 0.5) * 3) : q.moveTo(x, y));
    c.save(); c.translate(1.2, 1.4); I.line(c, q, w + 1, 'rgba(90,47,140,.45)'); c.restore(); I.line(c, q, w, C.ink);
  }
  function jag(x0, y, x1, n, amp, seed) { const r = rng(seed), out = []; for (let i = 0; i <= n; i++) out.push([x0 + (x1 - x0) * i / n, y + (i % 2 ? -amp : amp) * (0.4 + r() * 0.6)]); return out; }
  function puff(c, x, y, r, pal = SP.PAL.FOG, lw = 1.4) { const p = I.circ(x, y, r); I.part(c, p, pal, lw, { d1: r * 0.14, d2: r * 0.36, h: r * 0.12 }); }
  function wisp(c, pts, w0, pal = SP.PAL.FOG, lw = 1.3, alpha = 1) { const T = I.tube(I.bez(pts, 20), I.prof([[0, w0], [0.6, w0 * 0.6], [1, 0.4]])); c.save(); c.globalAlpha *= alpha; I.part(c, T.path, pal, lw, { d1: w0 * 0.2, d2: w0 * 0.55, h: w0 * 0.2 }); c.restore(); return T; }
  function blot(c, x, y, R, seed, col = '#2a1650') { // ink splat
    const r = rng(seed), p = new Path2D(), n = 70, sp_ = [...Array(9)].map(() => [r() * 6.28, 0.12 + r() * 0.12, 0.2 + r() * 0.5]);
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; let rr = 1 + Math.sin(a * 3 + seed) * 0.06; for (const [sa, sw, sl] of sp_) { const d = Math.abs(((a - sa + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (d < sw) rr += sl * Math.pow(1 - d / sw, 2); } const px = x + Math.cos(a) * R * rr, py = y + Math.sin(a) * R * rr * 0.55; i ? p.lineTo(px, py) : p.moveTo(px, py); }
    p.closePath(); I.part(c, p, { base: '#3a2266', shade: col, deep: '#140a28', hi: '#7a52c0' }, 1.6, { d1: 2, d2: 5, h: 2 });
    for (let k = 0; k < 6; k++) { const a = r() * 6.28, d = R * (1.5 + r() * 0.6); I.part(c, I.circ(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.5, 1.5 + r() * 2.5), { base: '#3a2266', shade: col, deep: '#140a28' }, 1.1, { d1: 0.5, d2: 1.2, h: 0 }); }
  }

  // =============================================================== the eight storyboards
  const SC = {};

  // ---------------------------------------------------------------- 1. THE LEECH
  const SHRIVEL = { base: '#c98f98', shade: '#8f5a6e', deep: '#4b2a40', hi: '#f2d2d0' };
  SC.leech = {
    caps: ['ENTERS: CRAWLS OUT OF ITS PATCH OF SHADOW', 'REVEAL: DRINKS THE MONEY OUT OF THE FIGURE', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: PULLED OFF, THE MONEY POURS BACK'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'leech'); base(c, S); const m = S.mk, hx = m.x + 60, hy = m.y + m.h + 2;
      c.save(); c.fillStyle = 'rgba(75,42,133,.32)'; c.fill(I.ell(hx, hy, 46, 14)); c.fillStyle = '#2a1650'; c.fill(I.ell(hx, hy, 38, 10)); c.restore();
      c.save(); const cl = new Path2D(); cl.rect(-10, -10, W + 20, hy + 10); cl.addPath(I.ell(hx, hy, 38, 10)); c.clip(cl);
      at(c, 'leech', hx, hy, 0.5, { spine: [[0, 70], [0, 40], [-16, 12], [-10, -18], [-4, -46], [14, -72], [8, -104]], noTail: true, look: [-0.7, 0.1] });
      c.restore();
      c.save(); c.beginPath(); c.ellipse(hx, hy, 38, 10, 0, 0, Math.PI); c.closePath(); c.fillStyle = 'rgba(42,22,80,.9)'; c.fill(); c.restore();
      for (const [x, y, s] of [[hx - 30, hy - 40, -1], [hx + 30, hy - 56, 1], [hx - 26, hy - 70, -1]]) I.line(c, `M${x} ${y} q${s * 6} 4 0 8 q${-s * 6} 4 0 8`, 1.6, C.ink);
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'leech'); base(c, S, { keys: true });
      const r = I.phrase(S.lay, '$4,300.')[0], k = 0.5, ox = 352 + 104 * k, gy = r.y + 10, mx = ox - 20 * k, my = r.y + 30, oy = my + 90 * k;
      // the figure's underline is drained: a thin red stream runs from under "$4,300" along the gap below it into the mouth
      const bx0 = r.x0, bx1 = r.x1 - 4, by = r.y + 3.5;
      c.save(); c.fillStyle = C.red; c.fillRect(bx0 + (bx1 - bx0) * 0.55, by, (bx1 - bx0) * 0.45, 3.2); c.strokeStyle = C.red; c.lineWidth = 1; c.strokeRect(bx0 + 0.5, by + 0.5, bx1 - bx0, 2.4); c.restore();
      const st = I.tube(I.bez([[r.x1 - 6, r.y + 6], [r.x1 + 8, gy], [S.colEnd - 10, gy], [S.colEnd + 4, gy]], 16).concat(I.bez([[S.colEnd + 4, gy], [S.colEnd + 22, gy], [mx - 10, my], [mx - 4, my - 2]], 16).slice(1)), I.prof([[0, 1.4], [0.5, 1.9], [1, 3.6]]));
      I.part(c, st.path, { base: C.red, shade: '#8f1535', deep: '#4b0b31', hi: '#ff9a92' }, 1.1, { d1: 0.5, d2: 1.2, h: 0.6, mis: false });
      at(c, 'leech', ox, oy, k, { flip: true, fat: 1.32, coinK: 1.45, look: [0.8, 0.3] });
      sfx(c, 'SHLURRP!', m2(S).x + 58, Math.max(70, r.y - 50), 30, -0.12);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'leech'); base(c, S, { keys: true }); markBox(c, S); perch(c, S, { fat: 1.15 }); holdHint(c, S); },
    mark(c, m) {
      c.save(); c.translate(m.x + 58, m.y + m.h - 14);
      const T = SP.leechBody(c, { spine: [[-44, 2], [-30, -10], [-16, 10], [0, 2], [16, -6], [28, 12], [46, 4]], wk: 0.36, fat: 0.55, pal: SHRIVEL, noTail: true, lw: 1.5, coinK: 0.55, sm: true });
      const h = T.at(1); I.eyes(c, h.x - 2, h.y - 2, 0.5, { shut: true }); c.restore();
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'leech'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      const r = I.phrase(S.lay, '$4,300.')[0], gyc = r.y - 16.5, x0 = m.x + 34, y0 = m.y + m.h - 30, xe = S.colEnd + 4, xt = (r.x0 + r.x1) / 2;
      // the money goes home: up out of the margin, then along the gap above the line, back into the figure
      c.save(); c.strokeStyle = C.purple; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(xe + 20, gyc, xe, gyc); c.lineTo(xt + 8, gyc); c.stroke(); c.restore();
      c.save(); c.fillStyle = C.purple; c.beginPath(); c.moveTo(xt + 2, gyc); c.lineTo(xt + 9, gyc - 3.5); c.lineTo(xt + 9, gyc + 3.5); c.fill(); c.restore();
      [[xt + 30, 0.4], [xt + 66, 1.2], [xe - 14, 2]].forEach(([x, t]) => coin(c, x, gyc, 4, t));
      coin(c, xe + 14, gyc + 18, 5.5, 0.6); coin(c, x0 + 4, y0 - 22, 6, 1.4);
      sfx(c, 'POP!', m.x + 78, m.y - 4, 34, -0.1, C.yellow);
    }
  };
  const m2 = S => S.mk;

  // ---------------------------------------------------------------- 2. THE CHAIN WRAITH
  SC.wraith = {
    caps: ['ENTERS: RISES THROUGH THE PAPER FROM BEHIND', 'REVEAL: CHAINS THE CLAUSE SHUT, +12 MONTHS', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: THE CHAIN SNAPS, THE LOCK FALLS OPEN'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'wraith'); base(c, S); const m = S.mk, cx = m.x + 58, cy = m.y + m.h + 4;
      for (let i = 3; i >= 1; i--) { c.save(); c.strokeStyle = `rgba(90,47,140,${0.18 + 0.12 * (3 - i)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(cx, cy, 20 + i * 15, 5 + i * 4, 0, 0, 7); c.stroke(); c.restore(); }
      c.save(); const cl = new Path2D(); cl.rect(-10, -10, W + 20, cy); c.clip(cl); at(c, 'wraith', cx, cy - 26, 0.42, { look: [-0.5, 0.3] }); c.restore();
      c.save(); const cl2 = new Path2D(); cl2.rect(-10, cy, W + 20, 60); c.clip(cl2); c.globalAlpha = 0.25; at(c, 'wraith', cx, cy - 26, 0.42, { noChain: true }); c.restore();
      c.save(); c.fillStyle = 'rgba(42,22,80,.75)'; c.beginPath(); c.ellipse(cx, cy, 30, 6, 0, 0, 7); c.fill(); c.restore();
      sfx(c, 'RATTLE...', cx - 6, m.y - 40, 20, -0.08, '#cdbfe9');
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'wraith'); base(c, S, { keys: true }); const m = S.mk, L0 = S.lay;
      const top = L0.top - 8.5, bot = L0.lastY + 15, lx = 12, rx = S.colEnd + 10, ly = (top + bot) / 2 + 4;
      at(c, 'wraith', m.x + 66, ly - 18, 0.44, { noChain: true, look: [-0.7, 0.3] });
      const rr = 8, path = [[rx + 14, ly - 16], [rx, top + rr], ...arc(rx - rr, top + rr, rr, 0, -Math.PI / 2), [lx + rr, top], ...arc(lx + rr, top + rr, rr, -Math.PI / 2, -Math.PI), [lx, bot - rr], ...arc(lx + rr, bot - rr, rr, Math.PI, Math.PI / 2), [rx - rr, bot], ...arc(rx - rr, bot - rr, rr, Math.PI / 2, 0), [rx + 14, ly + 4]];
      I.chain(c, densify(path, 4), { len: 11, wid: 4.2, lw: 1.3 });
      SP.padlock(c, rx + 16, ly - 18, 0.85, { lw: 2, label: '+12 MO.', labelSize: 10 });
      sfx(c, 'CLANK!', m.x + 44, top - 22, 30, -0.1);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'wraith'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) {
      c.save(); c.globalAlpha = 0.38; SP.fit(c, sp('wraith'), m.x + 6, m.y - 22, m.w - 12, m.h + 4, { shut: true, noChain: true, eyeMin: 0.62 }); c.restore();
      for (const [x, y] of [[m.x + 30, m.y - 20], [m.x + 70, m.y - 30], [m.x + 92, m.y - 12]]) I.line(c, `M${x} ${y + 14} q-5 -6 0 -12 q5 -6 0 -12`, 1.3, '#9fcfc6');
      I.chain(c, [[m.x + 6, m.y + 46], [m.x + 22, m.y + 58], [m.x + 38, m.y + 62]], { len: 11, wid: 4.2, lw: 1.3 });
      I.chain(c, [[m.x + 112, m.y + 40], [m.x + 98, m.y + 56], [m.x + 84, m.y + 60]], { len: 11, wid: 4.2, lw: 1.3 });
      for (const [x, y, a] of [[m.x + 52, m.y + 44, 0.8], [m.x + 72, m.y + 38, -0.6]]) { c.save(); c.translate(x, y); c.rotate(a); const ring = new Path2D(); ring.ellipse(0, 0, 6.5, 4.2, 0, 0, 7); ring.ellipse(0, 0, 3.4, 1.4, 0, 0, 7, true); I.part(c, ring, I.IRON, 1.2, { d1: 0.6, d2: 1.6, h: 0.6 }); c.restore(); }
      SP.padlock(c, m.x + 60, m.y + m.h - 28, 0.62, { lw: 1.6, open: true, rot: 0.35 });
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'wraith'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      I.speed(c, m.x + 60, m.y + m.h - 60, m.x + 60, m.y + m.h - 36, 3, 18, C.purple, 1.4);
      sfx(c, 'SNAP!', m.x + 20, m.y - 18, 32, -0.12, C.yellow);
    }
  };
  function arc(cx, cy, r, a0, a1, n = 6) { const o = []; for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
  function densify(pts, step) { const o = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / step)); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; }

  // ---------------------------------------------------------------- 3. THE SHAPESHIFTER
  const INKP = { base: '#4a2a86', shade: '#2e1760', deep: '#160a33', hi: '#8a62d0' };
  SC.squid = {
    caps: ['ENTERS: OOZES OUT OF THE WORDS AS INK', 'REVEAL: WRITES A NEW RULE INTO THE CLAUSE', 'SETTLES IN ITS MARGIN BOX \u00b7 THE FAKE WORDS GO', 'EXORCISED: SHRINKS TO A BLOT, THE PEN SNAPS'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'squid'); base(c, S); const m = S.mk, k0 = S.keys[0][0];
      // ink drips hang off the underline of the key words and run along the gap to a pool in the margin
      for (let x = k0.x0 + 6; x < k0.x1; x += 14) { const len = 2.5 + ((x * 7) % 3); I.part(c, I.P(`M${x - 1.6} ${k0.y + 5} L${x + 1.6} ${k0.y + 5} L${x + 1.4} ${k0.y + 5 + len} A1.8 1.8 0 1 1 ${x - 1.4} ${k0.y + 5 + len} Z`), INKP, 0.9, { d1: 0.4, d2: 1, h: 0.4, mis: false }); }
      const gy = k0.y + 10, px = m.x + 58, py = m.y + m.h - 8;
      const riv = I.tube(I.bez([[k0.x1, gy], [k0.x1 + 40, gy], [S.colEnd + 4, gy], [S.colEnd + 30, gy + 10]], 20).concat(I.bez([[S.colEnd + 30, gy + 10], [S.colEnd + 50, gy + 20], [px - 40, py], [px - 20, py]], 20).slice(1)), I.prof([[0, 1.2], [0.7, 2], [1, 4]]));
      I.part(c, riv.path, INKP, 1, { d1: 0.5, d2: 1.2, h: 0.5, mis: false });
      blot(c, px, py, 26, 4);
      c.save(); const cl = new Path2D(); cl.rect(-10, -10, W + 20, py - 2); c.clip(cl); at(c, 'squid', px, py - 16, 0.4, { flip: true, look: [0.7, 0.1], noNib: true }); c.restore();
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'squid'); base(c, S, { keys: true }); const m = S.mk, L0 = S.lay, last = L0.words.filter(w => w.line === L0.lines - 1), le = last[last.length - 1];
      const txt = '+ NEW FEE: $40 A MONTH', font = `bold 14px ${F.letter}`; c.font = font; const tw = c.measureText(txt).width;
      let tx = le.x + le.w + 8, ty = le.y; if (tx + tw > S.colEnd + 4) { tx = S.x0 + 16; ty = le.y + 20; }
      at(c, 'squid', m.x + 64, m.y + 30, 0.42, { flip: true, look: [0.8, 0.4], noNib: true });
      // a long tentacle along the gap under the last line, holding the pen at the end of the new words
      const nx = tx + tw + 6, ny = ty - 2;
      const ten = I.tube(I.bez([[m.x + 46, m.y + 60], [m.x + 10, ty + 14], [nx + 60, ty + 13], [nx + 10, ty + 8]], 30), I.prof([[0, 5.5], [0.7, 3.2], [1, 2.2]]));
      I.part(c, ten.path, SP.PAL.SQUID, 1.4, { d1: 1, d2: 2.4, h: 1 });
      SP.nib(c, nx + 4, ny - 2, 0.42, 0.55, { lw: 1.4 });
      c.save(); c.font = font; c.fillStyle = C.red; c.translate(tx, ty); c.rotate(-0.025); c.fillText(txt, 0, 0); c.restore();
      I.line(c, `M${tx - 4} ${ty + 6} l3 -7 l3 7`, 1.6, C.red);
      sfx(c, 'SKRITCH!', m.x + 46, m.y - 26, 28, -0.1);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'squid'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) {
      blot(c, m.x + 58, m.y + m.h - 26, 30, 9);
      I.eyes(c, m.x + 56, m.y + m.h - 30, 0.62, { shut: true, shutColor: '#cdbfe9' });
      SP.nib(c, m.x + 18, m.y + 34, 0.5, -0.9, { lw: 1.4, broken: true });
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'squid'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      sfx(c, 'SPLAT!', m.x + 60, m.y + 6, 30, -0.1, C.pink);
    }
  };

  // ---------------------------------------------------------------- 4. THE DEADWEIGHT
  SC.gargoyle = {
    caps: ['ENTERS: DROPS IN FROM ABOVE THE PAGE', 'REVEAL: DROPS THE WHOLE LOAD ON YOU', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: THE WEIGHT SPLITS, IT CRUMBLES'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'gargoyle'); base(c, S); const m = S.mk, cx = m.x + 58;
      I.castShadow(c, cx + 4, m.y + m.h - 2, 30, 6, 'rgba(60,30,110,.28)', 4);
      I.speed(c, cx, 30, cx, m.y - 70, 7, 90, C.purple, 2, 5);
      at(c, 'gargoyle', cx, m.y - 18, 0.34, { look: [-0.3, 0.8] });
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'gargoyle'); const m = S.mk, wx = m.x + 58, wy = S.midY + 24, L0 = S.lay;
      // the page sags under the load: flat dent bands, all inside the margin
      base(c, S, { keys: true, under: c2 => { for (const [rx, ry, a] of [[60, 20, 0.16], [50, 15, 0.2], [38, 10, 0.26]]) { c2.fillStyle = `rgba(75,42,133,${a})`; c2.beginPath(); c2.ellipse(wx, wy + 2, rx, ry, 0, 0, 7); c2.fill(); } } });
      // creases: short ones in the margin, and two long ones along the gaps above and below the clause
      for (const [a, l] of [[-2.5, 26], [-1.9, 30], [2.2, 22], [2.7, 26], [-0.6, 20]]) { const x0 = wx + Math.cos(a) * 52, y0 = wy + Math.sin(a) * 16; crack(c, [[x0, y0], [x0 + Math.cos(a) * l * 0.5 + 2, y0 + Math.sin(a) * l * 0.4], [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l * 0.6]], 30 + a * 10, 1.3); }
      const gT = L0.top - 9, gB = L0.lastY + 16;
      crack(c, [[S.colEnd + 8, wy - 30], [S.colEnd - 4, gT + 4], ...jag(S.colEnd - 14, gT, S.colEnd - 160, 12, 1.2, 4)], 41, 1.4);
      crack(c, [[S.colEnd + 8, wy + 16], [S.colEnd - 4, gB - 3], ...jag(S.colEnd - 14, gB, S.colEnd - 120, 9, 1.2, 5)], 42, 1.4);
      SP.weight(c, wx, wy, 0.62, { lw: 2 });
      for (const [x, y, r] of [[wx - 48, wy + 4, 7], [wx + 50, wy + 2, 8], [wx - 36, wy + 12, 5], [wx + 40, wy + 12, 5]]) puff(c, x, y, r, { base: '#f6ecd2', shade: '#cdb68e', deep: '#7a6248', hi: '#ffffff' }, 1.2);
      at(c, 'gargoyle', wx + 2, wy - 70, 0.3, { armsUp: false, noWeight: true, look: [-0.8, 0.6] });
      sfx(c, 'THUD!', m.x + 30, wy - 112, 34, -0.12);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'gargoyle'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) {
      const cx = m.x + 58, by = m.y + m.h - 8;
      SP.weight(c, cx + 16, by - 4, 0.4, { lw: 1.6, cracked: true });
      const R = SP.PAL.STONE;
      for (const [x, y, r, a] of [[cx - 34, by - 6, 10, 0.3], [cx - 18, by - 4, 8, 1.2], [cx - 26, by - 18, 9, 2], [cx + 46, by - 2, 6, 0.8], [cx - 48, by - 2, 5, 1.6]]) { const p = I.tf(I.P('M-10 4 L-6 -8 L6 -9 L11 2 L4 9 L-6 8 Z'), x, y, r / 10, a); I.part(c, p, R, 1.3, { d1: 1, d2: 2.6, h: 1 }); }
      I.part(c, I.tf(I.P('M-6 4 C-8 -4 -14 -8 -18 -6 C-12 -4 -10 0 -10 6 Z'), cx - 30, by - 22, 1, 0.4), { base: '#fbf3dc', shade: '#c9b28a', deep: '#7a6248', hi: '#ffffff' }, 1.2, { d1: 0.6, d2: 1.6, h: 0.6 });
      I.eyes(c, cx - 26, by - 18, 0.36, { shut: true });
      for (const [x, y] of [[cx - 60, by - 30], [cx + 2, by - 36], [cx + 50, by - 28]]) puff(c, x, y, 5, { base: '#f6ecd2', shade: '#cdb68e', deep: '#7a6248', hi: '#ffffff' }, 1);
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'gargoyle'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      sfx(c, 'KRAK!', m.x + 50, m.y - 6, 32, -0.12, C.yellow);
    }
  };

  // ---------------------------------------------------------------- 5. THE SNATCHER
  SC.hand = {
    caps: ['ENTERS: REACHES IN OVER THE PAPER EDGE', 'REVEAL: PULLS YOUR THINGS OFF THE PAGE', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: IT LETS GO, YOUR THINGS GO BACK'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'hand'); base(c, S); const m = S.mk;
      I.castShadow(c, m.x + 70, m.y + m.h * 0.6, 54, 12, 'rgba(60,30,110,.26)', 6);
      at(c, 'hand', m.x + 56, m.y + 46, 0.42, { arm: [[250, 40], [170, 30], [70, 20], [2, 2]], look: [-0.7, 0.2] });
      I.speed(c, W + 10, m.y + 30, m.x + 100, m.y + 50, 4, 40, C.cream, 1.6, 7);
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'hand'); base(c, S, { keys: true }); const m = S.mk;
      const rs = I.phrase(S.lay, 'furnishings and belongings,'), r = rs[rs.length - 1], gy = r.y + 10;
      // a ghost copy of "your things" is pulled off the page into the margin (the words on the page stay where they are)
      const k = 0.4, ox = m.x + 80, oy = m.y + 92, px = ox - 100 * k, py = oy - 72 * k;
      const rib = I.tube(I.bez([[r.x1 - 8, r.y + 6], [r.x1 + 6, gy], [S.colEnd - 6, gy], [S.colEnd + 6, gy]], 14).concat(I.bez([[S.colEnd + 6, gy], [S.colEnd + 16, gy], [px - 12, py + 10], [px, py]], 14).slice(1)), I.prof([[0, 1.2], [0.5, 1.8], [1, 2.4]]));
      I.part(c, rib.path, SP.PAL.HAND, 1, { d1: 0.4, d2: 1, h: 0.5, mis: false });
      c.save(); c.translate(px - 6, py - 12); c.rotate(-0.12); c.font = `italic 13px ${F.body}`; c.textAlign = 'center'; c.lineJoin = 'round';
      for (const [t, dy] of [['your furnishings', 0], ['and belongings', 15]]) { c.lineWidth = 3; c.strokeStyle = 'rgba(251,243,220,.95)'; c.strokeText(t, 26, dy - 20); c.fillStyle = SP.PAL.HAND.deep; c.fillText(t, 26, dy - 20); }
      c.restore();
      I.castShadow(c, ox + 30, oy + 40, 40, 9, 'rgba(60,30,110,.25)', 5);
      at(c, 'hand', ox, oy, k, { grip: 'pinch', arm: [[150, 150], [120, 100], [60, 40], [2, 2]], look: [-0.8, -0.2] });
      sfx(c, 'SNATCH!', m.x + 60, Math.max(64, m.y - 50), 28, -0.1);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'hand'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) { at(c, 'hand', m.x + 64, m.y + 36, 0.36, { grip: 'limp', arm: [[160, 90], [110, 60], [50, 26], [2, 2]], shut: true }); },
    done(c, W, H) {
      const S = scene(c, W, H, 'hand'); base(c, S, { keys: true }); const m = { ...S.mk, y: S.mk.y + 34 }; this.mark(c, m);
      const rs = I.phrase(S.lay, 'furnishings and belongings,'), r = rs[rs.length - 1], gy = r.y + 9.5;
      // the ghost copy of your things drifts back from the margin and slides home along the gap under its line
      c.save(); c.globalAlpha = 0.6; c.font = `italic 13px ${F.body}`; c.fillStyle = SP.PAL.HAND.deep; c.fillText('your furnishings', S.colEnd + 14, S.mk.y + 10); c.fillText('and belongings', S.colEnd + 20, S.mk.y + 25); c.restore();
      c.save(); c.strokeStyle = SP.PAL.HAND.shade; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.lineCap = 'round'; c.beginPath(); c.moveTo(S.colEnd + 30, S.mk.y + 32); c.quadraticCurveTo(S.colEnd + 10, gy, S.colEnd - 4, gy); c.lineTo(r.x1 - 30, gy); c.stroke(); c.restore();
      c.save(); c.fillStyle = SP.PAL.HAND.shade; c.beginPath(); c.moveTo(r.x1 - 36, gy); c.lineTo(r.x1 - 29, gy - 3.5); c.lineTo(r.x1 - 29, gy + 3.5); c.fill(); c.restore();
      sfx(c, 'FWIP!', S.mk.x + 70, S.mk.y - 26, 30, -0.1, C.pink);
    }
  };

  // ---------------------------------------------------------------- 6. THE HANGING JUDGE
  SC.judge = {
    caps: ['ENTERS: RISES UP BEHIND HIS BENCH', 'REVEAL: THE GAVEL CRACKS THE PAGE', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: GAVEL BROKEN, WIG KNOCKED OFF'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'judge'); base(c, S); const m = S.mk, cx = m.x + 58, by = m.y + m.h + 12;
      c.save(); c.fillStyle = 'rgba(75,42,133,.32)'; c.fill(I.ell(cx, by, 62, 12)); c.fillStyle = '#2a1650'; c.fill(I.ell(cx, by, 54, 8)); c.restore();
      c.save(); const cl = new Path2D(); cl.rect(-10, -10, W + 20, by); c.clip(cl); at(c, 'judge', cx, by - 40, 0.42, { flip: true, look: [0.7, 0.3] }); c.restore();
      for (const x of [cx - 62, cx + 62]) I.speed(c, x, by - 10, x, by - 70, 2, 10, C.purple, 1.8, x);
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'judge'); base(c, S, { keys: true }); const m = S.mk, L0 = S.lay, k = 0.45, ox = m.x + 64, oy = m.y + 40;
      const hx = ox - 115 * k, hy = oy + 60 * k; // the sound block, flipped to the side facing the clause
      // a star of cracks in the margin around the blow, and two long cracks along the gaps above and below the clause
      for (const [a, l] of [[-2.6, 34], [-2.0, 26], [2.5, 30], [1.9, 22], [3.1, 30]]) crack(c, [[hx - 6, hy + 4], [hx - 6 + Math.cos(a) * l * 0.45 + 3, hy + 4 + Math.sin(a) * l * 0.45], [hx - 6 + Math.cos(a) * l, hy + 4 + Math.sin(a) * l]], 60 + a * 9, 1.5);
      const gT = L0.top - 9, gB = L0.lastY + 16, x0 = Math.min(hx - 14, S.colEnd + 4);
      crack(c, [[x0, hy - 6], [S.colEnd - 2, gT + 3], ...jag(S.colEnd - 12, gT, 40, 24, 1.3, 8)], 51, 1.6);
      crack(c, [[x0, hy + 12], [S.colEnd - 2, gB - 3], ...jag(S.colEnd - 12, gB, 90, 20, 1.3, 9)], 52, 1.6);
      at(c, 'judge', ox, oy, k, { flip: true, strike: true, look: [0.8, 0.6] });
      I.speed(c, hx + 6, hy - 34, hx + 4, hy - 8, 3, 16, C.purple, 1.6);
      sfx(c, 'BANG!', m.x + 30, Math.max(64, gT - 34), 36, -0.14, C.red);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'judge'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) {
      SP.fit(c, sp('judge'), m.x - 2, m.y + 8, m.w + 4, m.h, { flip: true, wigOff: true, noArm: true, shut: true, eyeMin: 0.5 });
      SP.wig(c, m.x + 92, m.y - 8, 0.3, 0.5, { lw: 1.4 });
      I.speed(c, m.x + 66, m.y + 16, m.x + 88, m.y - 4, 3, 14, C.purple, 1.4);
      SP.gavel(c, m.x + 12, m.y + 18, 0.34, -0.6, { lw: 1.4, broken: true });
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'judge'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      sfx(c, 'CRACK!', m.x + 40, m.y - 16, 30, -0.12, C.yellow);
    }
  };

  // ---------------------------------------------------------------- 7. THE HOURGLASS
  SC.hourglass = {
    caps: ['ENTERS: THE DEADLINE POURS OUT OF THE WORDS', 'REVEAL: FLIPS OVER, THE CLOCK STARTS', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: THE GLASS SHATTERS, TIME SPILLS'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'hourglass'); base(c, S); const m = S.mk, r = S.keys[0].reduce((a, b) => (b.x1 - b.x0 > a.x1 - a.x0 ? b : a)), gy = r.y + 8.6;
      I.underline(c, [r], '#e6901f', 2.6, 4.5);
      const rn = rng(3), ex = r.x0 + 6, tx = m.x + 58, ty = m.y + 18;
      // sand runs out from under the deadline words, along the gap below them, and up into the forming glass
      c.save(); c.fillStyle = '#e6901f'; for (let i = 0; i < 90; i++) { const u = rn(); let x, y; if (u < 0.72) { const v = u / 0.72; x = ex + (S.colEnd + 6 - ex) * v; y = gy + (rn() - 0.5) * 2; } else { const v = (u - 0.72) / 0.28; x = S.colEnd + 6 + (tx - S.colEnd - 6) * v + (rn() - 0.5) * 5; y = gy + (ty + 30 - gy) * v + (rn() - 0.5) * 5; } c.beginPath(); c.arc(x, y, 0.7 + rn() * 0.8, 0, 7); c.fill(); } c.restore();
      c.save(); c.globalAlpha = 0.5; SP.fit(c, sp('hourglass'), m.x + 20, m.y - 4, m.w - 40, m.h + 8, { eyeMin: 0.62, sand: 0.9 }); c.restore();
      c.save(); c.setLineDash([3, 4]); c.strokeStyle = C.purple; c.lineWidth = 1.4; c.strokeRect(m.x + 26, m.y - 2, m.w - 52, m.h + 4); c.restore();
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'hourglass'); base(c, S, { keys: true }); const m = S.mk, cx = m.x + 58, cy = m.y + 44;
      c.save(); c.translate(cx, cy); c.rotate(-0.42); SP.fit(c, sp('hourglass'), -40, -64, 80, 128, { eyeMin: 0.62, sand: 0.8, look: [-0.6, 0.3] }); c.restore();
      c.save(); c.strokeStyle = C.ink; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, 70, -2.4, -1.5); c.stroke(); c.beginPath(); c.arc(cx, cy, 70, 0.7, 1.6); c.stroke(); c.restore();
      for (const [a, s] of [[-1.5, 1], [1.6, 1]]) { const x = cx + Math.cos(a) * 70, y = cy + Math.sin(a) * 70, t = a + Math.PI / 2; c.save(); c.fillStyle = C.ink; c.beginPath(); c.moveTo(x + Math.cos(t) * 8, y + Math.sin(t) * 8); c.lineTo(x + Math.cos(t + 2.4) * 7, y + Math.sin(t + 2.4) * 7); c.lineTo(x + Math.cos(t - 2.4) * 7, y + Math.sin(t - 2.4) * 7); c.fill(); c.restore(); }
      // the hidden deadline, now out in the open: a tag hanging off the glass, read straight from the clause
      const tx = cx - 6, ty = cy + 74; I.line(c, `M${cx - 18} ${cy + 46} Q${cx - 26} ${cy + 60} ${tx + 10} ${ty + 2}`, 1.4, C.ink);
      c.save(); c.translate(tx, ty); c.rotate(0.08); const tg = I.P('M0 0 L58 0 L66 12 L58 24 L0 24 Z'); I.part(c, tg, { base: C.yellow, shade: '#e08a22', deep: '#8c4a10', hi: '#fff3a8' }, 2, { d1: 1, d2: 2.5, h: 1 });
      c.font = `17px ${F.display}`; c.fillStyle = C.ink; c.textBaseline = 'middle'; c.fillText('30 DAYS', 5, 13.5); c.restore();
      sfx(c, 'TICK-TOCK!', m.x + 46, m.y - 40, 26, -0.1);
    },
    settle(c, W, H) { const S = scene(c, W, H, 'hourglass'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m) { SP.fit(c, sp('hourglass'), m.x - 2, m.y + 2, m.w + 4, m.h, { shattered: true, eyeMin: 0.5, box: [-130, -130, 130, 124] }); },
    done(c, W, H) {
      const S = scene(c, W, H, 'hourglass'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      sfx(c, 'SHATTER!', m.x + 56, m.y - 8, 28, -0.1, C.yellow);
    }
  };

  // ---------------------------------------------------------------- 8. THE FOG
  // a fog tendril: anywhere inside the margin, then dead straight along one gap between lines (never across a line)
  function gapWisp(c, fx, fy, xEdge, gy, xEnd, w0, alpha = 1) {
    const turn = I.bez([[fx, fy], [fx - 20, fy], [xEdge + 26, gy], [xEdge, gy]], 16), pts = turn.concat(densify([[xEdge, gy], [xEnd, gy]], 6).slice(1));
    const T = I.tube(pts, I.prof([[0, w0], [0.3, w0 * 0.75], [1, 1]])); c.save(); c.globalAlpha *= alpha * 0.92;
    I.cel(c, T.path, SP.PAL.FOG, { d1: w0 * 0.2, d2: w0 * 0.55, h: w0 * 0.2 }); I.keyline(c, T.path, 1, { color: '#5a4596', heavy: 0 }); c.restore();
  }
  SC.fog = {
    caps: ['ENTERS: SEEPS UP FROM BETWEEN THE LINES', 'REVEAL: WRAPS THE VAGUE WORDS IN FOG', 'SETTLES IN ITS MARGIN BOX \u00b7 TEXT STAYS CLEAR', 'EXORCISED: BLOWN AWAY, THE WORDS STAND BARE'],
    enter(c, W, H) {
      const S = scene(c, W, H, 'fog'); base(c, S); const m = S.mk, L0 = S.lay;
      for (let i = -1; i < L0.lines; i++) { const gy = L0.y0 + i * L0.lh + 9.5, x0 = 50 + ((i + 2) * 83) % 190; gapWisp(c, m.x + 20, m.y + 44 + i * 6, S.colEnd + 6, gy, x0, 3.2, 0.9); }
      c.save(); c.globalAlpha = 0.72; SP.fit(c, sp('fog'), m.x - 2, m.y + 4, m.w + 10, m.h - 6, { eyeMin: 0.62, look: [-0.7, 0.2] }); c.restore();
    },
    act(c, W, H) {
      const S = scene(c, W, H, 'fog'); base(c, S, { keys: true }); const m = S.mk;
      for (const rs of S.keys) for (const r of rs) {
        const up = r.y - 15.5, dn = r.y + 9.5;
        gapWisp(c, m.x + 18, m.y + 36, S.colEnd + 6, up, r.x0 - 2, 3);
        gapWisp(c, m.x + 18, m.y + 52, S.colEnd + 6, dn, r.x0 - 2, 3);
        c.save(); c.strokeStyle = '#9a85cb'; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(r.x0 - 3, up + 2); c.quadraticCurveTo(r.x0 - 6, r.y - 4, r.x0 - 3, dn - 2); c.stroke(); c.restore();
      }
      SP.fit(c, sp('fog'), m.x - 4, m.y - 4, m.w + 14, m.h + 6, { eyeMin: 0.62, look: [-0.8, 0.2] });
      for (const [x, y, s] of [[m.x + 2, m.y - 8, 20], [m.x + 106, m.y + 2, 16]]) { c.save(); c.font = `${s}px ${F.display}`; c.lineWidth = 3; c.strokeStyle = C.ink; c.lineJoin = 'round'; c.strokeText('?', x, y); c.fillStyle = '#cfc1ec'; c.fillText('?', x, y); c.restore(); }
      sfx(c, 'WHOOOO...', m.x + 54, m.y - 30, 24, -0.08, '#cfc1ec');
    },
    settle(c, W, H) { const S = scene(c, W, H, 'fog'); base(c, S, { keys: true }); markBox(c, S); perch(c, S); holdHint(c, S); },
    mark(c, m, W) {
      c.save(); c.strokeStyle = C.cream; c.lineWidth = 2; c.lineCap = 'round'; for (const [y, l] of [[m.y + 20, 90], [m.y + 40, 120], [m.y + 62, 80]]) { c.beginPath(); c.moveTo(m.x + 4, y); c.bezierCurveTo(m.x + 30, y - 10, m.x + l - 40, y + 8, m.x + l, y - 4); c.stroke(); c.strokeStyle = C.purple; c.lineWidth = 1.6; } c.restore();
      for (const [x, y, r] of [[m.x + 78, m.y + 30, 10], [m.x + 100, m.y + 56, 8], [m.x + 112, m.y + 20, 6]]) puff(c, x, y, r, SP.PAL.FOG, 1.2);
      puff(c, m.x + 40, m.y + 50, 13, SP.PAL.FOG, 1.3); I.eyes(c, m.x + 40, m.y + 50, 0.42, { shut: true });
    },
    done(c, W, H) {
      const S = scene(c, W, H, 'fog'); base(c, S, { keys: true }); const m = S.mk; this.mark(c, m);
      for (const [x, y, r] of [[W - 22, m.y + 44, 9], [W - 10, m.y + 10, 6]]) puff(c, x, y, r, SP.PAL.FOG, 1.2);
      sfx(c, 'FWOOSH!', m.x + 40, m.y - 8, 28, -0.1, '#cfc1ec');
    }
  };

  return { SC, DATA, G, scene, base, perch, markBox, holdHint, cap, at, PERCH, EX, hd, CL };
})();

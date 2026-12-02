// Comic UI layer: one 2D canvas over the whole window (no pointer events), redrawn every frame.
// Hint eyes in the dark, the sound-effect word, speech balloon, name caption, hold badge and the ink splash.
// Plate, word, balloon, caption and badge shapes are adapted from mockups/comic/ui2.js.
window.UI = (() => {
  const { C, F, rng, clamp, sstep } = L;
  const ease = { out: u => 1 - Math.pow(1 - clamp(u), 3), back: u => { u = clamp(u); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }, inq: u => clamp(u) * clamp(u) };
  const MIS = [2.5, -1.5];

  function plate(ctx, path, color, lw = 3) {
    ctx.save(); ctx.translate(MIS[0], MIS[1]); ctx.fillStyle = color; ctx.fill(path); ctx.restore();
    if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(path); }
  }
  function wobRect(x, y, w, h, amp, seed) { return L.rect(x, y, w, h, amp, seed); }

  // beam field at a panel point (same ellipse as the shader), 1 = keyline
  function beamQ(S, x, y) {
    const b = S.beamNow; if (!b) return 9; if (b.room > 0.5) return 0.45;
    const c = Math.cos(-b.ang), s = Math.sin(-b.ang), dx = x - b.x, dy = y - b.y, u = c * dx - s * dy, v = s * dx + c * dy, on = Math.max(b.on, 0.001);
    return Math.hypot(u / (b.rx * on), v / (b.ry * on));
  }

  // ---- hint: a pair of glowing eyes in the dark gutter, watching the light; they shut when the light reaches them
  function hintEyes(ctx, x, y, look, open, alpha, seed) {
    if (alpha <= 0.01 || open <= 0.02) return;
    ctx.save(); ctx.globalAlpha = alpha;
    for (const side of [-1, 1]) {
      const ex = x + side * 10, ey = y + (side > 0 ? -0.6 : 0.6), w = 8.4, h = 5 * open;
      const p = new Path2D(); p.moveTo(ex - w, ey); p.quadraticCurveTo(ex, ey - h * 1.5 - (side > 0 ? 1 : 0.4), ex + w, ey - (side > 0 ? 1.4 : -1.4) * 0.3); p.quadraticCurveTo(ex, ey + h * 1.2, ex - w, ey); p.closePath();
      ctx.shadowColor = 'rgba(198,240,74,.9)'; ctx.shadowBlur = 12; ctx.fillStyle = C.acid; ctx.fill(p); ctx.shadowBlur = 0;
      ctx.save(); ctx.clip(p); ctx.fillStyle = '#eaff9a'; ctx.beginPath(); ctx.ellipse(ex - 1.5, ey - 1.2, 3.4, 1.4, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(ex + look[0] * 3.8, ey + look[1] * 1.3, 1.35, 4, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(22,17,15,.8)'; ctx.stroke(p);
    }
    ctx.restore();
  }

  // ---- comic sound-effect word (stepped drop, ink outline, off-register fill)
  function word(ctx, text, x, y, size, rot, fill, drop, depth, align, scale, alpha) {
    if (scale <= 0.01 || alpha <= 0.01) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
    ctx.font = `${size}px ${F.display}`; ctx.textAlign = align || 'left'; ctx.lineJoin = 'round';
    for (let k = depth; k >= 1; k--) { ctx.fillStyle = drop; ctx.fillText(text, k, k); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
    ctx.fillStyle = fill; ctx.fillText(text, MIS[0], MIS[1]); ctx.restore();
  }

  // ---- speech balloon: lay out once (wrap to the smallest ellipse that fits), draw every frame
  const BF = `bold 23px ${F.letter}`, MF = `29px ${F.display}`, BLH = 29;
  function balloonLayout(ctx, text, maxRx) {
    const toks = text.toUpperCase().split(' ').map(w => ({ w, money: /\$[\d,]+/.test(w) }));
    const tw = tk => { ctx.font = tk.money ? MF : BF; return ctx.measureText(tk.w).width; };
    ctx.font = BF; const sp = ctx.measureText(' ').width;
    let best = null;
    for (let W = 180; W <= 380; W += 12) {
      const lines = []; let cur = [], cw = 0;
      for (const tk of toks) { const w = tw(tk); if (cur.length && cw + sp + w > W) { lines.push({ toks: cur, w: cw }); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + w; cur.push(tk); }
      if (cur.length) lines.push({ toks: cur, w: cw });
      const maxW = Math.max(...lines.map(l => l.w)), n = lines.length, rx = Math.min(maxRx, maxW / 2 + 40);
      let ry = 0, ok = true;
      lines.forEach((l, i) => { const yc = (i - (n - 1) / 2) * BLH, ye = Math.abs(yc) + BLH * 0.5, u = l.w / 2 / (rx - 10); if (u >= 0.97) ok = false; else ry = Math.max(ry, ye / Math.sqrt(1 - u * u)); });
      if (!ok) continue; ry += 12;
      const score = rx * ry * (1 + Math.max(0, rx / ry - 2.3) * 0.4);
      if (!best || score < best.score) best = { lines, rx, ry: Math.max(ry, 56), score, sp };
    }
    return best;
  }
  function balloon(ctx, B, cx, cy, tail, scale, seed) {
    if (scale <= 0.01) return;
    const { rx, ry } = B; ctx.save(); ctx.translate(tail[0], tail[1]); ctx.scale(scale, scale); ctx.translate(-tail[0], -tail[1]);
    const p = new Path2D(), n = 96;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, w = 1 + Math.sin(a * 11 + seed) * 0.03 + Math.sin(a * 5 + seed * 2) * 0.015; const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; i ? p.lineTo(x, y) : p.moveTo(x, y); }
    p.closePath();
    // tail: from the lower-left of the balloon to the ghost, curved
    const [tx, ty] = tail, ax = cx - rx * 0.42, ay = cy + ry * 0.55, bx = cx - rx * 0.12, by = cy + ry * 0.82;
    const mx = (ax + tx) / 2 + 30, my = (ay + ty) / 2 - 10;
    const t = new Path2D(); t.moveTo(ax, ay); t.quadraticCurveTo(mx - 10, my, tx, ty); t.quadraticCurveTo(mx + 22, my + 10, bx, by); t.closePath();
    plate(ctx, t, C.balloon, 4); plate(ctx, p, C.balloon, 4);
    ctx.save(); ctx.clip(p); ctx.fillStyle = C.balloon; ctx.beginPath(); ctx.moveTo(ax + 4, ay - 6); ctx.lineTo(bx, by - 5); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.textBaseline = 'middle';
    B.lines.forEach((l, i) => {
      let x = cx - l.w / 2; const y = cy + (i - (B.lines.length - 1) / 2) * BLH + 1;
      l.toks.forEach((tk, j) => { ctx.font = tk.money ? MF : BF; ctx.fillStyle = tk.money ? C.red : C.ink; ctx.fillText(tk.w, x, y + (tk.money ? 1 : 0)); x += ctx.measureText(tk.w).width + B.sp; });
    });
    ctx.textBaseline = 'alphabetic'; ctx.restore();
  }

  // ---- name caption box (yellow, corner style)
  function captionSize(ctx, g) {
    ctx.font = `34px ${F.display}`; const a = ctx.measureText(g.name).width;
    ctx.font = `bold 15px ${F.letter}`; const b = ctx.measureText(`\u00a7${g.n}  \u00b7  ${g.type}  \u00b7  ${g.strength}`).width, c = ctx.measureText('FOUND WORD FOR WORD IN THE CONTRACT').width + 22;
    return [Math.ceil(Math.max(a, b, c) + 40), 100];
  }
  function caption(ctx, g, x, y, w, h, k) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x + (1 - k) * 40, y); ctx.rotate(-0.018); ctx.globalAlpha = clamp(k * 1.5);
    plate(ctx, wobRect(0, 0, w, h, 3, 4 + +g.n), C.yellow, 4);
    ctx.fillStyle = C.ink; ctx.font = `34px ${F.display}`; ctx.fillText(g.name, 20, 42);
    ctx.font = `bold 15px ${F.letter}`; ctx.fillText(`\u00a7${g.n}  \u00b7  ${g.type}  \u00b7  ${g.strength}`, 20, 66);
    // tick drawn as a path (no symbol-font fallback)
    ctx.lineWidth = 2.6; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(21, 82); ctx.lineTo(25, 86.5); ctx.lineTo(33, 77); ctx.stroke();
    ctx.fillText('FOUND WORD FOR WORD IN THE CONTRACT', 41, 87);
    ctx.restore();
  }

  // ---- hold-to-exorcise badge (it is the cursor while over a ghost)
  function badge(ctx, x, y, prog, k, shake, T) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x + (shake ? Math.sin(T * 90) * shake : 0), y + (shake ? Math.cos(T * 77) * shake : 0)); ctx.scale(k, k); ctx.rotate(-0.06);
    const c = new Path2D(); c.arc(0, 0, 41, 0, 7); plate(ctx, c, C.yellow, 4);
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(22,17,15,.55)'; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(0, 0, 51, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    if (prog > 0.002) {
      ctx.lineCap = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 51, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog); ctx.stroke();
      ctx.strokeStyle = C.red; ctx.lineWidth = 6.5; ctx.stroke();
    }
    ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.font = `19px ${F.display}`; ctx.fillText('HOLD TO', 0, -2); ctx.font = `20px ${F.display}`; ctx.fillText('EXORCISE', 0, 18);
    ctx.textAlign = 'left'; ctx.restore();
  }

  // ---- hold ring: the cursor while over a ghost's clause. Thin, clear centre; a red arc fills while you hold.
  function ring(ctx, x, y, prog, k, shake, T) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x + (shake ? Math.sin(T * 90) * shake : 0), y + (shake ? Math.cos(T * 77) * shake : 0)); ctx.scale(k, k);
    ctx.lineWidth = 5.5; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 19, 0, 7); ctx.stroke();
    ctx.lineWidth = 2.6; ctx.strokeStyle = C.yellow; ctx.stroke();
    if (prog > 0.002) {
      ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 4.6; ctx.stroke();
    }
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, 7); ctx.fill();
    ctx.restore();
  }
  // ---- HOLD TO EXORCISE plate beside the ghost (in the gutter); its bottom edge fills red while you hold
  function holdLabel(ctx, x, y, k, prog, seed) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.globalAlpha = clamp(k * 1.6);
    ctx.font = `17px ${F.display}`; const tw = ctx.measureText('HOLD TO EXORCISE').width, w = tw + 22, h = 28;
    const pth = wobRect(-w / 2, -h / 2, w, h, 2.2, seed); plate(ctx, pth, C.yellow, 3);
    if (prog > 0.002) { ctx.save(); ctx.clip(pth); ctx.fillStyle = C.red; ctx.fillRect(-w / 2, h / 2 - 6, w * prog, 6); ctx.restore(); ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(pth); }
    ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText('HOLD TO EXORCISE', 0, 5); ctx.textAlign = 'left';
    ctx.restore();
  }
  // ---- the flashlight pointer ("new" flashlight test switch): a comic torch whose lens sits at (x, y), body going
  // away from the pool along angle a. Two-tone cel shading and an ink keyline.
  function torch(ctx, t, T) {
    if (!t || t.a <= 0.01) return;
    ctx.save(); ctx.globalAlpha = t.a; ctx.translate(t.x, t.y); ctx.rotate(t.ang); ctx.lineJoin = 'round';
    const ink = (p, fill, lw = 3) => { ctx.fillStyle = fill; ctx.fill(p); ctx.lineWidth = lw; ctx.strokeStyle = C.ink; ctx.stroke(p); };
    // body (handle)
    const body = new Path2D(); body.moveTo(30, -12); body.lineTo(118, -12); body.quadraticCurveTo(126, -12, 126, -4); body.lineTo(126, 4); body.quadraticCurveTo(126, 12, 118, 12); body.lineTo(30, 12); body.closePath();
    ink(body, C.red);
    ctx.save(); ctx.clip(body); ctx.fillStyle = '#8f1520'; ctx.fillRect(28, 4, 100, 10); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(34, -9, 84, 3.5); ctx.restore();
    ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(body);
    for (const gx of [92, 100, 108]) { ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, -11); ctx.lineTo(gx, 11); ctx.stroke(); }
    const sw = new Path2D(); sw.rect(54, -17, 14, 6); ink(sw, C.yellow, 2.4);
    // head: a cone flaring toward the lens
    const head = new Path2D(); head.moveTo(0, -22); head.lineTo(32, -13); head.lineTo(32, 13); head.lineTo(0, 22); head.closePath();
    ink(head, C.yellow);
    ctx.save(); ctx.clip(head); ctx.fillStyle = '#c99a1c'; ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(34, 5); ctx.lineTo(34, 16); ctx.lineTo(0, 24); ctx.fill(); ctx.restore();
    ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke(head);
    // lens rim, seen at an angle, glowing
    const lens = new Path2D(); lens.ellipse(0, 0, 6.5, 22.5, 0, 0, 7);
    ctx.shadowColor = 'rgba(255,240,190,.9)'; ctx.shadowBlur = 14; ink(lens, '#fff6d6', 3); ctx.shadowBlur = 0;
    ctx.restore();
  }

  // ---- ink splash: blob with spikes, flying drops and drips; grows, holds, then pulls back to a point
  function makeSplat(seed, big, calm) {
    const r = rng(seed), spikes = [...Array(calm ? 10 : big ? 16 : 12)].map(() => [r() * Math.PI * 2, 0.04 + r() * 0.05, calm ? 0.04 + r() * 0.12 : 0.14 + r() * 0.42]);
    const drops = [...Array(big ? 26 : 14)].map(() => [r() * Math.PI * 2, 1.08 + r() * 0.55, 3 + r() * (big ? 13 : 8)]);
    const drips = [...Array(big ? 7 : 4)].map(() => [0.25 + r() * 0.5, 0.05 + r() * 0.06, 0.25 + r() * 0.5]);
    const ph = [r() * 9, r() * 9, r() * 9];
    return { spikes, drops, drips, ph };
  }
  function blobPath(cx, cy, R, sp, wob, ax = 1, ay = 1) {
    const p = new Path2D(), n = 120;
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2; let rr = 1 + Math.sin(a * 3 + sp.ph[0]) * 0.07 + Math.sin(a * 7 + sp.ph[1] + wob) * 0.04 + Math.sin(a * 13 + sp.ph[2]) * 0.02;
      for (const [sa, sw, sl] of sp.spikes) { let d = Math.abs(((a - sa + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (d < sw) rr += sl * Math.pow(1 - d / sw, 2.2); }
      const x = cx + Math.cos(a) * R * rr * ax, y = cy + Math.sin(a) * R * rr * ay; i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    p.closePath(); return p;
  }
  function splat(ctx, cx, cy, R, sp, dripK, dropK, wob, ax = 1, ay = 1, gloss = true) {
    if (R < 0.5) return;
    const body = blobPath(cx, cy, R, sp, wob, ax, ay), all = new Path2D(); all.addPath(body);
    const dr = Math.min(R * Math.min(ax, ay), 160);
    for (const [u, w, l] of sp.drips) { const x = cx + (u - 0.5) * R * ax * 1.3, y0 = cy + R * ay * 0.62, len = dr * l * dripK, ww = dr * w; all.rect(x - ww / 2, y0, ww, len); all.moveTo(x + ww / 2, y0 + len); all.arc(x, y0 + len, ww / 2, 0, Math.PI); }
    for (const [a, d, s] of sp.drops) { const dd = 1 + (d - 1) * dropK, px = cx + Math.cos(a) * R * ax * dd, py = cy + Math.sin(a) * R * ay * dd, rr = s * Math.min(1, R / 90); all.moveTo(px + rr, py); all.arc(px, py, rr, 0, 7); }
    ctx.save(); ctx.translate(7, 6); ctx.fillStyle = C.purple; ctx.fill(all); ctx.restore();
    ctx.fillStyle = C.ink; ctx.fill(all);
    // a glossy wet highlight on the big body
    if (!gloss) return;
    ctx.save(); ctx.clip(body); ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = Math.max(2, R * 0.03); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - R * 0.08, cy - R * 0.06, R * 0.62, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke(); ctx.restore();
  }

  // ink curtain over the fix card: pours down, then pulls back up to reveal the card
  function curtain(ctx, x, y, w, h, k, seed, T) {
    if (k <= 0.002) return;
    const r = rng(seed), drips = [...Array(9)].map(() => [r(), 8 + r() * 16, 10 + r() * 46]), p = new Path2D();
    const top = y - 14, bot = y + (h + 28) * k - 14, x0 = x - 14, x1 = x + w + 14;
    const wv = (u, a) => Math.sin(u * 13 + seed + a) * 3.2 + Math.sin(u * 37 + seed * 2 + a) * 1.6;
    for (let i = 0; i <= 30; i++) { const u = i / 30; i ? p.lineTo(x0 + (x1 - x0) * u, top + wv(u, 1)) : p.moveTo(x0 + wv(0.3, 2), top); }
    for (let i = 1; i <= 12; i++) { const u = i / 12; p.lineTo(x1 + wv(u, 3), top + (bot - top) * u); }
    const n = 60; for (let i = n; i >= 0; i--) {
      const u = i / n, xx = x0 + (x1 - x0) * u; let yy = bot + Math.sin(u * 17 + seed + T * 2) * 4 + Math.sin(u * 41 + seed) * 2;
      for (const [c, ww, l] of drips) { const d = Math.abs(xx - (x0 + (x1 - x0) * c)); if (d < ww) yy += l * Math.min(1, k * 2) * Math.sqrt(1 - (d / ww) ** 2); }
      p.lineTo(xx, yy);
    }
    for (let i = 11; i >= 1; i--) { const u = i / 12; p.lineTo(x0 + wv(u, 5), top + (bot - top) * u); }
    p.closePath();
    ctx.save(); ctx.translate(7, 6); ctx.fillStyle = C.purple; ctx.fill(p); ctx.restore(); ctx.fillStyle = C.ink; ctx.fill(p);
    // wet-ink sheen: a few thin highlights running down
    ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(255,255,255,.13)'; ctx.lineCap = 'round';
    for (const [c, lw, a] of [[0.18, 3, 0.55], [0.24, 1.5, 0.35], [0.71, 2.5, 0.7], [0.77, 1.2, 0.4]]) { const xx = x0 + (x1 - x0) * c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(xx, top + 20); ctx.bezierCurveTo(xx + 6, top + (bot - top) * 0.3, xx - 5, top + (bot - top) * 0.6, xx + 2, top + 20 + (bot - top - 40) * a); ctx.stroke(); }
    ctx.restore();
  }

  function draw(S, cv, dt) {
    const ctx = cv.getContext('2d'), k = S.k; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    if (!S.ready) return;
    ctx.setTransform(k, 0, 0, k, S.SX * k, S.SY * k); // panel CSS px
    const T = (S.now - S.t0) / 1000, b = S.beamNow;
    // clip hint eyes and ghost art to the panel; balloons may break the frame like comics do
    ctx.save(); ctx.beginPath(); ctx.rect(4, 4, S.PW - 8, S.PH - 8); ctx.clip();
    HC.ghosts.forEach((g, i) => {
      if (S.caught.has(g.n) || (S.active && S.active.n === g.n)) return;
      const [x, y] = S.toPanel(...S.lay.ghosts[g.n].hint); if (y < -20 || y > S.PH + 20) return;
      // make room around a ghost that is showing itself (its label sits just under its eye)
      let near = 1; if (S.active && S.active.ui) { const ly = S.active.ui.lab[1], d = y < ly - 80 ? ly - 80 - y : y > ly + 22 ? y - ly - 22 : 0; near = sstep(4, 30, d); }
      const q = beamQ(S, x, y), vis = sstep(1.0, 1.22, q) * sstep(1.25 + i * 0.12, 1.65 + i * 0.12, T) * near;
      const ph = (T + i * 1.37) % (3.2 + (i % 3) * 0.9), blink = ph < 0.16 ? Math.abs(ph - 0.08) / 0.08 : 1;
      const dx = b.x - x, dy = b.y - y, dl = Math.hypot(dx, dy) || 1;
      hintEyes(ctx, x, y, [dx / dl, dy / dl], blink, vis * 0.95, i);
    });
    torch(ctx, S.torchNow, T);
    ctx.restore();
    const A = S.active;
    if (A && A.ui) {
      const g = A.g, u = A.ui;
      word(ctx, g.sfx, u.sfx[0], u.sfx[1], u.sfxSize, u.sfxRot, C.orange, C.purple, 6, u.sfxAlign, u.sfxK, u.sfxA);
      holdLabel(ctx, u.lab[0], u.lab[1], u.labK, A.holdP, 30 + +g.n);
      balloon(ctx, A.bl, u.bx, u.by, u.tail, u.bK, +g.n);
      caption(ctx, g, u.cx, u.cy, A.cap[0], A.cap[1], u.cK);
    }
    if (S.ink) {
      const I = S.ink; ctx.save(); ctx.beginPath(); ctx.rect(4, 4, S.PW - 8, S.PH - 8); ctx.clip();
      for (const bl of I.blobs) splat(ctx, bl.x, bl.y, bl.R, bl.sp, I.drip, I.drop, T * 3, bl.ax, bl.ay, !bl.calm);
      if (I.cur) curtain(ctx, I.cur.x, I.cur.y, I.cur.w, I.cur.h, I.cur.k, 7, T);
      ctx.restore();
    }
    if (S.badge) ring(ctx, S.badge.x, S.badge.y, S.badge.p, S.badge.k, S.badge.shake, T);
  }
  return { draw, balloonLayout, captionSize, makeSplat, beamQ, ease };
})();

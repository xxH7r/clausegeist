// Lights-off page: state, input and the render loop.
(() => {
  const { C, rng, rect, wobblePoly } = L;
  const stage = document.getElementById('stage'), glc = document.getElementById('gl'), uic = document.getElementById('ui');
  const $ = id => document.getElementById(id);
  const S = { // everything the loop needs
    k: 1, PW: 0, PH: 0, SX: 0, SY: 0, lay: null, G: null, origin: [0, 0], P0: [0, 0], scroll: 0, scrollT: 0, scrollMax: 0,
    mouse: null, beam: { x: 0, y: 0, vx: 0, vy: 0 }, t0: performance.now(), now: 0, caught: new Set(), active: null, card: null, hold: null, ink: null
  };
  window.__dark = S; // for CDP checks

  if (/[?&]reset\b/.test(location.search)) HC.caught.clear();
  HC.caught.list().forEach(n => S.caught.add(n));

  // ---------- header ----------
  function ghostSvg(filled) {
    const s = 20, x = 0, y = 0;
    return `<svg viewBox="-1 -1 ${s * 0.8 + 2} ${s + 2}"><path d="M${x} ${y + s}V${y + s * 0.45}a${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.8} 0V${y + s}l-${s * 0.13}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.14}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.13}-${s * 0.1}z" fill="${filled ? C.ink : 'none'}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }
  function header(popIndex) {
    $('cnt').innerHTML = HC.counterHTML(S.caught.size);
    $('icons').innerHTML = HC.ghosts.map(g => ghostSvg(S.caught.has(g.n))).join('');
    if (popIndex != null) { const el = $('icons').children[popIndex]; el && el.classList.add('pop'); const bs = $('cnt').querySelectorAll('b'), b = bs[bs.length - 1]; b && b.classList.add('bump'); }
    $('found').textContent = HC.total ? 'MORE MAY HIDE' : 'GHOSTS MAY STILL HIDE';
    $('none').hidden = HC.total > 0;
  }
  function masthead() {
    const fs = Math.min(64, Math.max(44, innerWidth * 0.044)), w = Math.ceil(fs * 7.4), h = Math.ceil(fs * 1.2), x = 8, y = fs * 0.98;
    let t = ''; const attrs = `x="${x}" font-family="Bangers" font-size="${fs}" letter-spacing="1"`;
    for (let k = 6; k >= 1; k--) t += `<text ${attrs} y="${y + k}" dx="${k}" fill="${C.red}">HAUNTED CONTRACT</text>`;
    t += `<text ${attrs} y="${y}" fill="none" stroke="${C.ink}" stroke-width="${fs * 0.1}" stroke-linejoin="round">HAUNTED CONTRACT</text>`;
    t += `<text ${attrs} y="${y - 1.5}" dx="2.5" fill="${C.yellow}">HAUNTED CONTRACT</text>`;
    $('mast').innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="transform:rotate(-0.6deg)">${t}</svg>`;
    // fit: measure real text width once the font is ready
    const svg = $('mast').firstChild, bb = svg.querySelector('text').getBBox(); svg.setAttribute('width', Math.ceil(bb.width + 22)); svg.setAttribute('viewBox', `0 0 ${Math.ceil(bb.width + 22)} ${h}`);
  }
  function plateSvg(w, h, fill, seed, lw = 3) {
    const pts = []; const r = rng(seed);
    const P = [[2, 2], [w - 2, 2], [w - 2, h - 2], [2, h - 2]];
    for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 30)); for (let j = 0; j < n; j++) { const u = j / n; pts.push([x1 + (x2 - x1) * u + (r() - 0.5) * 3, y1 + (y2 - y1) * u + (r() - 0.5) * 3]); } }
    const d = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${d}" fill="${fill}" transform="translate(2.5 -1.5)"/><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${lw}" stroke-linejoin="round"/></svg>`;
  }
  window.__plateSvg = plateSvg;
  $('lights').insertAdjacentHTML('afterbegin', plateSvg(190, 52, C.yellow, 9));
  $('lights').addEventListener('click', e => { e.preventDefault(); location.href = 'lit.html'; });

  // ---------- geometry ----------
  function resize() {
    const r = stage.getBoundingClientRect(); S.k = Math.min(devicePixelRatio || 1, 2.5);
    S.SX = r.left; S.SY = r.top; S.PW = r.width; S.PH = r.height;
    glc.width = Math.round(S.PW * S.k); glc.height = Math.round(S.PH * S.k);
    uic.width = Math.round(innerWidth * S.k); uic.height = Math.round(innerHeight * S.k); uic.style.width = innerWidth + 'px'; uic.style.height = innerHeight + 'px';
    const fr = $('frame'), w = S.PW, h = S.PH; fr.setAttribute('width', w); fr.setAttribute('height', h); fr.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const pts = []; const rr = rng(1), P = [[0, 0], [w, 0], [w, h], [0, h]];
    for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 34)); for (let j = 0; j < n; j++) { const u = j / n; pts.push([x1 + (x2 - x1) * u + (rr() - 0.5) * 4, y1 + (y2 - y1) * u + (rr() - 0.5) * 4]); } }
    fr.innerHTML = `<path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;
    masthead();
    if (!S.lay || S.G.k !== S.k) build();
    S.scrollMax = Math.max(0, S.lay.SH + 70 - S.PH);
    S.scroll = S.scrollT = Math.min(S.scrollT, S.scrollMax);
  }
  function build() {
    S.lay = Paper.layout(); S.G = Paper.geometry(S.lay.SH, S.k);
    S.paperCv = document.createElement('canvas'); Paper.drawPaper(S.paperCv, S.lay, S.G, S.caught); Scene.upload('uPaper', S.paperCv);
    const sc = document.createElement('canvas'); Paper.drawShadow(sc, S.lay, S.G); Scene.upload('uShadow', sc);
    S.maskCv = document.createElement('canvas'); Paper.drawMask(S.maskCv, S.lay, S.G, null); Scene.upload('uMask', S.maskCv);
    S.eyeOv = {};
  }
  function eyeOv(R) { const key = R + ':' + S.k; if (!S.eyeOv[key]) S.eyeOv[key] = eyeOverlay(R, S.k, 4 + R); return S.eyeOv[key]; }
  // sheet-local CSS px -> panel CSS px
  function toPanel(x, y) { const [tx, ty] = Paper.toTex(S.G, x, y); return [(S.origin[0] + tx) / S.k, (S.origin[1] + ty) / S.k]; }
  function toLocal(px, py) { return Paper.fromTex(S.G, px * S.k - S.origin[0], py * S.k - S.origin[1]); }
  S.toPanel = toPanel; S.toLocal = toLocal;
  function place() {
    const cx = Math.max(S.lay.SW / 2 + 30, Math.min(S.PW / 2, S.PW - 470 - S.lay.SW / 2 + 40)), cy = 30 + S.lay.SH / 2 - S.scroll;
    S.origin = [Math.round(cx * S.k - S.G.texC[0]), Math.round(cy * S.k - S.G.texC[1])];
  }

  // ---------- input ----------
  stage.addEventListener('mousemove', e => { S.mouse = [e.clientX - S.SX, e.clientY - S.SY]; });
  stage.addEventListener('mouseleave', () => { S.mouseOut = true; });
  stage.addEventListener('mouseenter', () => { S.mouseOut = false; });
  addEventListener('wheel', e => { if (e.target.closest && e.target.closest('#fix')) return; S.scrollT = Math.max(0, Math.min(S.scrollMax, S.scrollT + e.deltaY)); }, { passive: true });

  stage.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    if (S.card) { Fix.close(); return; }
    if (S.badge && S.badge.k > 0.3 && S.active && !S.active.closing) { S.hold = true; e.preventDefault(); }
  });
  addEventListener('mouseup', () => { S.hold = false; });
  addEventListener('blur', () => { S.hold = false; });
  addEventListener('keydown', e => { if (e.key === 'Escape') Fix.close(); });

  // critically damped spring, sub-stepped so it stays stable on slow frames
  function spring(x, v, t, om, dt) { const n = Math.ceil(dt / (1 / 240)), h = dt / n; for (let i = 0; i < n; i++) { v += (om * om * (t - x) - 2 * om * v) * h; x += v * h; } return [x, v]; }

  // ---------- ghosts ----------
  // Hold time comes from the owner's test slider (TUNE.hold, 1.1 s in the previous mockup).
  const LEAVE = 0.6, DWELL = 0.1;
  const { ease, clamp } = { ease: UI.ease, clamp: L.clamp };
  const eyeR = A => A.L.tear.eyeR;
  function hitBox(n, pad = 0) { const b = S.lay.ghosts[n].box, A = S.active, h = A && A.n === n && A.L.tear.kind === 'lid' ? A.h : 0; return { x0: b.x0 - 30, x1: b.x1 + 24, y0: b.y0 - h - pad, y1: b.y1 + h + pad }; }
  function inBox(n, p, pad) { if (!p) return false; const [x, y] = toLocal(p[0], p[1]), b = hitBox(n, pad); return x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1; }
  function column(yLocal) { const colL = S.toPanel(S.lay.SW, yLocal)[0] - 24; return [colL, S.PW - 22]; }
  function activate(g) {
    const t0 = performance.now();
    const Lg = S.lay.ghosts[g.n], ctx = uic.getContext('2d'), [cl, cr] = column(Lg.tear.y);
    S.active = { n: g.n, g, L: Lg, t0: S.now, k: 1, closing: false, look: [0, 0], lookV: [0, 0], out: 0, holdP: 0, h: 0, badgeK: 0,
      bl: UI.balloonLayout(ctx, g.says, Math.max(150, (cr - cl) / 2 - 8)), cap: UI.captionSize(ctx, g),
      sfxW: (ctx.font = (Lg.tear.big ? 54 : 44) + 'px Bangers', ctx.measureText(g.sfx).width) };
    Paper.drawMask(S.maskCv, S.lay, S.G, g.n); Scene.upload('uMask', S.maskCv);
    Scene.upload('uEyeOv', eyeOv(Lg.tear.eyeR));
    (S.prof = S.prof || []).push(['activate', g.n, +(performance.now() - t0).toFixed(1)]);
  }
  function clearActive() { S.active = null; S.tearU = S.eyeU = null; S.hiU = 0; S.shiverU = 0; S.badge = null; }
  function setMask(n) { Paper.drawMask(S.maskCv, S.lay, S.G, n); Scene.upload('uMask', S.maskCv); }
  // when a ghost is found the beam gives one small flinch (the old double blackout was too strong)
  function flick(age) { return 1 - 0.06 * Math.sin(Math.PI * clamp(age / 0.18)); }

  function updateGhosts(dt, T) {
    const m = S.mouseOut || S.card || S.ink ? null : S.mouse;
    let A = S.active;
    if (!A && m && T > 1.3) {
      const g = HC.ghosts.find(g => !S.caught.has(g.n) && inBox(g.n, m, 0));
      if (g) { S.dwell = (S.dwell && S.dwell.n === g.n) ? S.dwell : { n: g.n, t: 0 }; S.dwell.t += dt; if (S.dwell.t >= DWELL) { activate(g); S.dwell = null; } } else S.dwell = null;
      A = S.active;
    }
    S.flickK = 1;
    if (!A) { S.badge = null; return; }
    const age = (S.now - A.t0) / 1000, tr = A.L.tear;
    if (!A.closing) {
      const inside = inBox(A.n, m || S.mouse, 10);
      A.out = inside || S.hold ? 0 : A.out + dt;
      if (A.out > LEAVE || (!inside && !S.hold && m && HC.ghosts.some(g => g.n !== A.n && !S.caught.has(g.n) && inBox(g.n, m, 0)) && age > 0.3)) A.closing = true;
    }
    if (A.closing) { A.k -= dt / 0.3; if (A.k <= 0) { clearActive(); setMask(null); return; } }
    S.flickK = flick(age);
    const open = ease.back((age - 0.12) / 0.4) * A.k; A.h = tr.hmax * open;
    S.tearU = [tr.x, tr.y, tr.hw, A.h]; S.tear2U = [tr.z, tr.lip, +A.n * 3.7, tr.hmax];
    const [ex, ey] = S.toPanel(tr.x, tr.y), R = eyeR(A) * (0.9 + 0.1 * clamp(open));
    // the eye: darts around while waking, then locks on the cursor; pupil widens while you hold
    const mp = S.mouse || [ex, ey - 100];
    let tx = (mp[0] - ex) / (R * 2.4), ty = (mp[1] - ey) / (R * 2.4); const tl = Math.hypot(tx, ty); if (tl > 0.72) { tx *= 0.72 / tl; ty *= 0.72 / tl; }
    if (age < 0.45) { tx = Math.sin(age * 31) * 0.5; ty = Math.cos(age * 23) * 0.25; }
    if (A.holdP > 0) { tx += Math.sin(T * 47) * 0.06 * A.holdP; ty += Math.cos(T * 39) * 0.05 * A.holdP; }
    for (const i of [0, 1]) { const r = spring(A.look[i], A.lookV[i], i ? ty : tx, 22, dt); A.look[i] = r[0]; A.lookV[i] = r[1]; }
    S.eyeU = [ex * S.k, ey * S.k, R * S.k, 0.2 + 0.09 * A.holdP]; S.lookU = A.look;
    S.hiU = clamp((age - 0.3) / 0.75) * A.k;
    S.shiverU = (age < 0.5 ? 0.5 * (1 - age / 0.5) : 0) + (S.hold ? 0.7 * A.holdP : 0);
    // hold to exorcise
    if (S.hold && !A.closing) A.holdP = Math.min(1, A.holdP + S.rawDt / TUNE.hold); else A.holdP = Math.max(0, A.holdP - S.rawDt * 2.2);
    const overGhost = !A.closing && age > 0.55 && m && inBox(A.n, m, 10);
    A.badgeK = clamp(A.badgeK + (overGhost || S.hold ? dt : -dt) / 0.18);
    // the hold ring sits exactly on the cursor; it is thin with a clear centre, so the words under it stay readable
    if (S.mouse) A.bp = [S.mouse[0], S.mouse[1]];
    S.badge = A.badgeK > 0 && A.bp ? { x: A.bp[0], y: A.bp[1], p: A.holdP, k: ease.back(A.badgeK), shake: A.holdP * 1.2 } : null;
    // where the comic UI sits: the SFX word just under the eye in the gutter (never over the clause text),
    // then the name caption and the balloon in the right-hand column
    const [cl, cr] = column(tr.y), bl = A.bl, sfxSize = tr.big ? 54 : 44;
    const sfx = S.toPanel(tr.x - tr.hw + 4, tr.y + tr.hmax + sfxSize * 0.95); sfx[0] = Math.min(sfx[0], S.PW - A.sfxW - 16);
    const tail = S.toPanel(tr.x + tr.hw * 0.45, tr.y - A.h * 0.55 - 2);
    const capH = A.cap[1];
    const bx = (cr - cl) >= bl.rx * 2 + 30 ? Math.min((cl + cr) / 2 + 10, cr - bl.rx - 6) : cr - bl.rx - 6;
    const by = clamp(tail[1] - 50 - bl.ry * 0.5, 18 + capH + 22 + bl.ry, S.PH - bl.ry - 64);
    const capX = clamp(bx - A.cap[0] / 2 + 20, cl + 6, cr - A.cap[0]);
    // HOLD TO EXORCISE: a small plate in the gutter just under the eye, never over the clause. It takes the SFX
    // word's place once that fades (or at once if the user is already holding).
    const lab = S.toPanel(tr.x, tr.y + tr.hmax + 26); lab[1] = Math.min(lab[1], S.PH - 24);
    A.ui = {
      lab, labK: A.badgeK * (S.hold || A.holdP > 0 ? 1 : clamp((age - 1.85) / 0.25)),
      sfx, sfxSize, sfxRot: -0.13, sfxAlign: 'left',
      sfxK: ease.back((age - 0.14) / 0.28) * A.k, sfxA: (1 - clamp((age - 1.7) / 0.45)) * clamp(A.k * 2),
      bx, by, tail, bK: ease.back((age - 0.42) / 0.3) * A.k,
      cx: capX, cy: by - bl.ry - capH - 22, cK: ease.out((age - 0.6) / 0.3) * A.k
    };
    if (A.holdP >= 1) exorcise(A);
  }

  function exorcise(A) {
    // the full ink curtain plays only for the first ghost caught (the opening); later ghosts get a short splat
    S.hold = false; const g = A.g, big = S.caught.size === 0, tr = A.L.tear;
    const [ex, ey] = S.toPanel(tr.x, tr.y), [cl, cr] = column(tr.y);
    const w = Math.min(470, cr - cl), maxH = S.PH - 86; Fix.el.classList.toggle('compact', S.PH < 720);
    const sz = Fix.open(g, cl, 0, w, maxH, () => { S.card = null; stage.classList.remove('pointer'); setMask(null); S.hiU = 0; });
    const h = sz.h, y = clamp(ey - h * 0.45, 16, S.PH - h - 64); Fix.el.style.top = y + 'px';
    const card = { x: cl + w / 2, y: y + h / 2 };
    const stampAt = S.toPanel(...(tr.kind === 'lid' ? [Paper.GUT, (A.L.qTop + A.L.qBot) / 2] : [tr.x, tr.y]));
    S.ink = { t0: S.now, big, g, A, card, stampAt, done: false, shown: false, cur: big ? { x: cl, y, w, h, k: 0 } : null, blobs: big
      ? [{ x0: ex, y0: ey, x: ex, y: ey, R: 0, Rm: 225, sp: UI.makeSplat(11, true) }]
      : [{ x0: ex, y0: ey, x: ex, y: ey, R: 0, Rm: 120, sp: UI.makeSplat(20 + +g.n, false) }],
      drip: 0, drop: 0 };
  }
  function updateInk() {
    const I = S.ink; if (!I) return;
    const t = (S.now - I.t0) / 1000, G1 = I.big ? 0.22 : 0.16, H1 = I.big ? 0.72 : 0.36, R1 = I.big ? 1.25 : 0.72;
    for (const b of I.blobs) {
      const tt = t - (b.lag || 0);
      if (tt < G1) b.R = b.Rm * ease.back(tt / G1);
      else if (tt < H1) b.R = b.Rm * (1 + 0.015 * Math.sin(tt * 9));
      else { const u = clamp((tt - H1) / (R1 - H1)), e = u * u * (3 - 2 * u); b.R = b.Rm * (1 - e) * (1 - e * 0.2); b.x = b.x0 + (I.stampAt[0] - b.x0) * e; b.y = b.y0 + (I.stampAt[1] - b.y0) * e; }
    }
    if (I.cur) { const u = t < H1 ? ease.out((t - 0.06) / 0.26) : 1 - (() => { const v = clamp((t - H1 - 0.05) / (R1 - H1 - 0.05)); return v * v * (3 - 2 * v); })(); I.cur.k = clamp(u); }
    I.drip = clamp((t - G1) / (H1 - G1)) * (t > H1 ? 1 - clamp((t - H1) / (R1 - H1)) : 1); I.drop = ease.out(t / (G1 * 1.6));
    if (!I.done && t >= G1 * 0.9) { // under the ink: the ghost is gone, the clause is marked, the counter goes up
      I.done = true; clearActive(); S.hiU = 1; S.tearU = null;
      S.caught.add(I.g.n); HC.caught.add(I.g.n);
      Paper.drawPaper(S.paperCv, S.lay, S.G, S.caught); Scene.upload('uPaper', S.paperCv); setMask(I.g.n);
      header(HC.ghosts.indexOf(I.g));
      S.card = { n: I.g.n }; stage.classList.add('pointer');

    }
    if (!I.shown && I.big && I.done && I.cur.k > 0.97) { Fix.show(); I.shown = true; }
    if (!I.shown && !I.big && t >= H1) { Fix.el.classList.add('popin'); Fix.show(); I.shown = true; }
    if (t >= R1 + 0.02) { S.ink = null; Fix.el.classList.remove('popin'); }
  }

  // ---------- loop ----------
  let last = performance.now();
  function frame(now) {
    const raw = Math.min(0.25, (now - last) / 1000), dt = Math.min(0.05, raw); S.rawDt = raw; last = now; S.now = now; const T = (now - S.t0) / 1000;
    S.scroll += (S.scrollT - S.scroll) * (1 - Math.exp(-dt * 12)); if (Math.abs(S.scrollT - S.scroll) < 0.05) S.scroll = S.scrollT;
    place();
    updateGhosts(dt, T); updateInk();
    // beam: critically damped spring toward the cursor (or parked on the clause while its fix is open), small hand sway
    const B = S.beam; let tgt = S.mouse || [S.PW * 0.42, S.PH * 0.24];
    if (S.card) { const Lg = S.lay.ghosts[S.card.n], mid = Lg.quote[Math.floor((Lg.quote.length - 1) / 2)]; tgt = S.toPanel((mid.x0 + mid.x1) / 2, (Lg.qTop + Lg.qBot) / 2); }
    const A = S.active; let pull = 0, grow = 1;
    if (A) { const e = clamp(A.h / A.L.tear.hmax); pull = 0.12 * e; grow = 1 + 0.05 * e; } // a slight tug toward the eye; the eye glows on its own
    if (pull) { const [ex, ey] = S.toPanel(A.L.tear.x, A.L.tear.y); tgt = [tgt[0] + (ex - tgt[0]) * pull, tgt[1] + (ey - tgt[1]) * pull]; }
    [B.x, B.vx] = spring(B.x, B.vx, tgt[0], 15, dt); [B.y, B.vy] = spring(B.y, B.vy, tgt[1], 15, dt);
    const bx = B.x + Math.sin(T * 1.3) * 1.6 + Math.sin(T * 3.1) * 0.6, by = B.y + Math.cos(T * 1.7) * 1.3;
    const bs = TUNE.beam, torch = TUNE.torch === 1;
    // "new" flashlight (test switch): the pointer is a flashlight held below-right of the pool, aimed at it,
    // with a cone of light from its lens. The point you aim at stays the centre of the pool.
    const tdist = 200 * bs + 120;
    // held below-right of the pool; near the bottom of the panel the torch swings toward the right so it stays visible
    const tth = Math.asin(clamp((S.PH - 20 - by) / (tdist + 125), -0.34, 0.925)), TD = [Math.cos(tth), Math.sin(tth)];
    const lamp = torch ? [bx + TD[0] * tdist, by + TD[1] * tdist] : [S.PW * 0.5, S.PH + 520];
    const dx = bx - lamp[0], dy = by - lamp[1], dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) + Math.PI / 2;
    const sp = Math.min(1, Math.hypot(B.vx, B.vy) / 2500);
    // beam size from the owner's test slider (TUNE.beam: 1 = the first mockup's 262 x 200 px)
    const rx = 262 * bs * grow * (1 + sp * 0.05), ry = 200 * bs * grow * (1 + 0.1 * dist / S.PH) * (1 + sp * 0.12);
    // intro: the room light flickers off, then the flashlight clicks on
    let room = 0, on = 1;
    if (T < 0.45) room = 1; else if (T < 0.52) room = 0; else if (T < 0.6) room = 1; else if (T < 0.7) room = 0; else if (T < 0.74) room = 1;
    if (T < 0.95) on = 0; else if (T < 1.25) { const u = (T - 0.95) / 0.3; on = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); }
    S.beamNow = { x: bx, y: by, rx, ry, ang, on: on * S.flickK, room };
    const k = S.k;
    // cone: from the lens to the two tangent points of the pool's ellipse (same frame as the shader)
    let coneA = [0, 0, 0, 0], coneB = [0, 0, 0, 0]; S.torchNow = null;
    if (torch) {
      S.torchNow = { x: lamp[0], y: lamp[1], ang: Math.atan2(TD[1], TD[0]), a: clamp((T - 0.75) / 0.2) };
      const ex = rx * S.beamNow.on, ey = ry * S.beamNow.on;
      if (ex > 4 && !room) {
        const c = Math.cos(-ang), s = Math.sin(-ang), lx = lamp[0] - bx, ly = lamp[1] - by;
        const ux = (c * lx - s * ly) / ex, uy = (s * lx + c * ly) / ey, ul = Math.hypot(ux, uy);
        if (ul > 1.02) {
          const phi = Math.atan2(uy, ux), del = Math.acos(1 / ul), c2 = Math.cos(ang), s2 = Math.sin(ang);
          const tp = a => { const x = Math.cos(a) * ex, y = Math.sin(a) * ey; return [bx + c2 * x - s2 * y, by + s2 * x + c2 * y]; };
          const t1 = tp(phi + del), t2 = tp(phi - del);
          coneA = [lamp[0] * k, lamp[1] * k, t1[0] * k, t1[1] * k]; coneB = [t2[0] * k, t2[1] * k, 1, 0];
        }
      }
    }
    Scene.render({
      uRes: [glc.width, glc.height], uDpr: k, uTime: T,
      uTexSize: [S.G.texW, S.G.texH], uOrigin: S.origin, uTexC: S.G.texC, uSheetC: S.G.sheetC, uAng: Paper.A,
      uBeamC: [bx * k, by * k], uBeamAx: [rx * k, ry * k], uHot: [0, 0.2 * ry * k], uBeamRot: ang, uBeamOn: S.beamNow.on, uRoom: room,
      uTear: S.tearU || [0, 0, 1, 0], uTear2: S.tear2U || [0, 0, 0, 0], uEye: S.eyeU || [0, 0, 1, 0.2], uLook: S.lookU || [0, 0], uEyeOn: S.eyeU ? 1 : 0,
      uHi: S.hiU || 0, uShiver: S.shiverU || 0, uLH: Paper.LH, uDark: TUNE.dark, uDMode: TUNE.dmode, uConeA: coneA, uConeB: coneB
    });
    UI.draw(S, uic, dt);
    requestAnimationFrame(frame);
  }

  const fonts = ["17px 'Libre Caslon Text'", "bold 17px 'Libre Caslon Text'", "italic 15px 'Libre Caslon Text'", "bold 25px 'Libre Caslon Text'", '27px Bangers', "bold 16px 'Comic Neue'", "16px 'Comic Neue'"];
  Promise.all(fonts.map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    try { Scene.init(glc); } catch (e) { const el = $('err'); el.hidden = false; el.textContent = 'This mockup needs WebGL2 (Chrome). ' + e.message; console.error(e); return; }
    resize(); header(); S.beam.x = S.PW * 0.42; S.beam.y = S.PH * 0.2;
    addEventListener('resize', resize);
    S.ready = true; requestAnimationFrame(frame);
  });
  S.header = header;
  // test helper: screen positions for a ghost (tear centre, quote centre, hint eyes)
  S.where = n => { const g = S.lay.ghosts[n], f = p => [Math.round(p[0] + S.SX), Math.round(p[1] + S.SY)], mid = g.quote[Math.floor((g.quote.length - 1) / 2)];
    return { tear: f(S.toPanel(g.tear.x, g.tear.y)), quote: f(S.toPanel((mid.x0 + mid.x1) / 2, (g.qTop + g.qBot) / 2)), hint: f(S.toPanel(...g.hint)) }; };
})();

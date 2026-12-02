// Haunted Contract, v1b lights-on page: the whole sample lease lit and readable, every flagged clause marked.
// Real HTML text for the contract; slime highlight bands (SVG) behind the exact quoted words; the wronged-soul portrait of
// the clause's trap type in the right margin of each flagged clause (souls.js; it replaced the torn slit with an eye on
// 2026-11-27); the ghost card (name, line, fix) in the right column with a speech-balloon tail that reaches the portrait.
// Classic script, opens from file://.
(() => {
  'use strict';
  const { C, rng, clamp, lerp, svg, esc, rectPts, polyD, smoothD, balloonPts, word, MISREG } = L;
  const $ = (s, r = document) => r.querySelector(s);
  const panel = $('#panel'), scroller = $('#scroller'), sheet = $('#sheet'), col = $('#col'), colIn = $('#col .in');
  const room = $('#room'), frameSvg = $('#frame'), intro = $('#intro'), card = $('#card'), blackout = $('#blackout');
  const cap = $('.cap', card), bal = $('.bal', card), fix = $('.fix', card), says = $('.says', card), copyBtn = $('.copy', card), endpad = $('.endpad');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = HC.ghosts, byN = {}, SHEET_TOP = 34;
  let dpr = devicePixelRatio || 1, P = { x: 22, y: 100, w: 0, h: 0 }, paperX = 0, paperW = 0, colX = 0, colW = 0, K = 1;
  let cur = null, hot = null, mx = null, my = null, lastMove = -1e9, tween = null, leaving = false;
  let balGeom = null, tail = null, tailT0 = 0, tailVis = 0, marksG = {}, docEl = null, markers = [];

  const ghostPath = (x, y, s) => `M${x} ${y + s}V${y + s * 0.45}a${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.8} 0V${y + s}l-${s * 0.13}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.14}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.13}-${s * 0.1}z`;
  const r1 = v => Math.round(v * 10) / 10;

  // ---------- hand-inked plates (wobbly SVG behind an element) ----------
  let clipId = 0;
  function plate(host, o) {
    const w = host.offsetWidth, h = host.offsetHeight; if (!w || !h) return;
    let s = host.querySelector(':scope > svg.plate');
    const key = `${w}x${h}:${o.band ? o.band.h : 0}`;
    if (s && s._key === key) return;
    if (!s) { s = svg('svg', { class: 'plate', 'aria-hidden': 'true' }); host.prepend(s); }
    s._key = key;
    const pad = 16;
    s.setAttribute('width', w + pad * 2); s.setAttribute('height', h + pad * 2); s.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    s.style.left = -pad + 'px'; s.style.top = -pad + 'px';
    const d = polyD(rectPts(0, 0, w, h, o.amp ?? 3, o.seed ?? 1, o.step ?? 34));
    let html = '';
    if (o.drop) html += `<path d="${d}" fill="${o.drop}" transform="translate(${o.dropOff[0]} ${o.dropOff[1]})"/>`;
    html += `<path d="${d}" fill="${o.fill}" transform="translate(${MISREG[0]} ${MISREG[1]})"/>`;
    if (o.band) {
      const id = 'pc' + (++clipId), r = rng(o.seed + 70), bh = o.band.h; let line = `M-2 ${bh}`;
      for (let x = 22; x <= w + 22; x += 24) line += `L${Math.min(x, w + 2)} ${r1(bh + (r() - 0.5) * 2.2)}`;
      html += `<clipPath id="${id}"><path d="${d}" transform="translate(${MISREG[0]} ${MISREG[1]})"/></clipPath>` +
        `<g clip-path="url(#${id})"><rect x="-10" y="-10" width="${w + 20}" height="${bh + 10}" fill="${o.band.fill}"/>` +
        `<path d="${line}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g>`;
    }
    html += `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${o.lw ?? 4}" stroke-linejoin="round"/>`;
    s.innerHTML = html;
  }

  // ---------- header ----------
  function buildHeader() {
    const icons = $('#icons');
    icons.innerHTML = G.map(g => `<button type="button" data-n="${g.n}" title="\u00a7${g.n} ${esc(Souls.name(g))}" aria-label="Open \u00a7${g.n}, ${esc(Souls.name(g))}">` +
      `<svg viewBox="0 0 22 24" aria-hidden="true"><path class="body" d="${ghostPath(3, 2.5, 19)}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>` +
      `<circle class="e" cx="9.2" cy="10.6" r="1.6"/><circle class="e" cx="13.6" cy="10.6" r="1.6"/></svg></button>`).join('');
    icons.addEventListener('click', e => { const b = e.target.closest('button'); if (b) toggle(b.dataset.n); });
    icons.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) setHot(b.dataset.n); });
    icons.addEventListener('pointerleave', () => setHot(null));
    plate($('#off'), { fill: C.ink, lw: 3, drop: C.purple, dropOff: [4, 4], seed: 9 });
    $('#off').addEventListener('click', lightsOff);
  }

  // ---------- the contract ----------
  function keyed(q, keys) {
    const spans = [];
    for (const k of keys || []) { const i = q.indexOf(k); if (i >= 0) spans.push([i, i + k.length]); }
    spans.sort((a, b) => a[0] - b[0]); let out = '', at = 0;
    for (const [a, b] of spans) { if (a < at) continue; out += esc(q.slice(at, a)) + `<span class="k">${esc(q.slice(a, b))}</span>`; at = b; }
    return out + esc(q.slice(at));
  }
  function buildDoc() {
    let h = `<article class="doc"><h1>${esc(LEASE.title)}</h1><p class="sub">${esc(LEASE.sub)}</p><p class="sample"><span>Sample lease, written for this demo</span></p>`;
    for (const c of LEASE.clauses) {
      const g = HC.byN(c.n);
      const body = g ? esc(c.t.slice(0, g.start)) + `<mark class="q" data-n="${g.n}">${keyed(g.quote, g.keys)}</mark>` + esc(c.t.slice(g.end)) : esc(c.t);
      h += `<p class="cl" data-n="${esc(c.n)}"><b class="h">${esc(c.n)}. ${esc(c.h.toUpperCase())}.</b> ${body}</p>`;
    }
    sheet.innerHTML = '<svg class="bg" aria-hidden="true"></svg><svg class="marks" aria-hidden="true"></svg>' + h + '</article>';
    docEl = $('.doc', sheet);
    docEl.addEventListener('click', e => { const q = e.target.closest('mark.q'); if (q && !String(getSelection())) toggle(q.dataset.n); });
    docEl.addEventListener('pointerover', e => { const q = e.target.closest('mark.q'); setHot(q ? q.dataset.n : null); });
    docEl.addEventListener('pointerleave', () => setHot(null));
    // each flagged clause gets the wronged-soul portrait of its trap type (souls.js)
    markers = G.map(g => {
      const m = Souls.create(g), el = document.createElement('button');
      el.type = 'button'; el.className = 'mk'; el.dataset.n = g.n; el.style.height = m.h + 'px';
      el.setAttribute('aria-label', `\u00a7${g.n}, ${Souls.name(g)}, ${g.strength.toLowerCase()}: open the ghost`);
      m.soul.style.transformOrigin = `${m.cx}px ${m.cy}px`;
      el.appendChild(m.soul);
      el.insertAdjacentHTML('beforeend', `<span class="tag s${g.level}" style="top:${m.tag}px">${g.strength}</span><span class="nm" style="top:${m.tag - 4}px">${esc(Souls.name(g))}</span>`);
      el.addEventListener('click', () => toggle(g.n));
      el.addEventListener('pointerenter', () => setHot(g.n));
      el.addEventListener('pointerleave', () => setHot(null));
      m.el = el; byN[g.n] = m; sheet.appendChild(el); return m;
    });
  }

  // slime highlight band for one line of quoted text
  function bandPath(x0, y0, x1, y1, r) {
    const top = [], bot = [], n = Math.max(2, Math.round((x1 - x0) / 26));
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; top.push([x, y0 + (r() - 0.5) * 1.8]); bot.push([x, y1 + (r() - 0.5) * 1.8]); }
    const ym = (y0 + y1) / 2;
    return smoothD([...top, [x1 + 3, ym + (r() - 0.5) * 3], ...bot.reverse(), [x0 - 3, ym + (r() - 0.5) * 3]]);
  }
  function dripPath(x, y, w, len) {
    const rr = w * 0.62, yb = y + len - rr;
    return `M${r1(x - w / 2)} ${r1(y - 3)}C${r1(x - w / 2)} ${r1(y + len * 0.3)} ${r1(x - w * 0.3)} ${r1(yb - rr * 0.7)} ${r1(x - rr)} ${r1(yb)}` +
      `A${r1(rr)} ${r1(rr)} 0 1 0 ${r1(x + rr)} ${r1(yb)}C${r1(x + w * 0.3)} ${r1(yb - rr * 0.7)} ${r1(x + w / 2)} ${r1(y + len * 0.3)} ${r1(x + w / 2)} ${r1(y - 3)}Z`;
  }
  function strokeLine(parent, cls, x0, x1, y, width, r) {
    const hh = width / 2, a = x0 + hh, b = Math.max(a + 0.5, x1 - hh), len = b - a, mid = (a + b) / 2;
    const p = svg('path', { class: cls, d: `M${r1(a)} ${r1(y)}Q${r1(mid)} ${r1(y + (r() - 0.5) * 1.6)} ${r1(b)} ${r1(y + (r() - 0.5) * 0.8)}`, 'stroke-width': r1(width) }, parent);
    p._len = len; p._off = len + hh + 8;
    p.setAttribute('stroke-dasharray', `${r1(len + 1)} ${r1(len + width + 30)}`); p.style.strokeDashoffset = p._off;
    return p;
  }
  function buildMarks() {
    const ms = $('svg.marks', sheet), sr = sheet.getBoundingClientRect();
    ms.setAttribute('width', paperW); ms.setAttribute('height', sheet.offsetHeight); ms.innerHTML = ''; marksG = {};
    const local = r => ({ x0: r.left - sr.left, x1: r.right - sr.left, y0: r.top - sr.top, y1: r.bottom - sr.top });
    for (const g of G) {
      const mk = $(`mark.q[data-n="${g.n}"]`, docEl); if (!mk) continue;
      const rects = [...mk.getClientRects()].filter(q => q.width > 2).map(local); if (!rects.length) continue;
      const r = rng(900 + +g.n * 31), gEl = svg('g', { class: 'gm', 'data-n': g.n }, ms), last = rects[rects.length - 1];
      const by0 = q => q.y0 + 2.5, by1 = q => q.y1 - 1.5;
      // at rest and on hover: only a thin hand-drawn underline (plus the eye in the margin); the clause the user
      // opens is the only one that gets a filled highlight (the acid pen, below)
      svg('path', { class: 'stripe', d: rects.map(q => { const y = q.y1 - 1.2; let d = `M${r1(q.x0)} ${r1(y + (r() - 0.5) * 0.8)}`; for (let x = q.x0 + 24; x < q.x1 + 24; x += 24) d += `L${r1(Math.min(x, q.x1))} ${r1(y + (r() - 0.5) * 1.1)}`; return d; }).join('') }, gEl);
      const lw = last.x1 - last.x0, dx = [0.24 + r() * 0.16, 0.62 + r() * 0.2, 0.44 + r() * 0.1].map(f => last.x0 + lw * f);
      const act = svg('g', { class: 'act', style: 'display:none' }, gEl);
      const pens = rects.map(q => strokeLine(act, 'pen', q.x0 - 3, q.x1 + 3, (by0(q) + by1(q)) / 2, by1(q) - by0(q) + 0.6, r));
      const keys = [];
      for (const k of mk.querySelectorAll('.k')) for (const q of [...k.getClientRects()].filter(q => q.width > 2).map(local)) keys.push(strokeLine(act, 'key', q.x0, q.x1, q.y1 - 2.6, 2.3, r));
      const dripG = svg('g', { class: 'dripA', style: 'transform-box:fill-box;transform-origin:50% 0' }, act);
      svg('path', { d: dripPath(dx[0], by1(last), 6, 12 + r() * 3) + dripPath(dx[1], by1(last), 5.4, 9 + r() * 3) + dripPath(dx[2], by1(last), 4.4, 6 + r() * 2) }, dripG);
      marksG[g.n] = { g: gEl, act, pens, keys, dripG, top: rects[0].y0, bottom: last.y1 };
    }
    if (cur) showMarks(cur, false);
  }
  // each portrait sits level with its clause; if two would overlap, the lower one moves down just enough
  function placeMarkers() {
    let floor = -1e9;
    for (const m of markers) {
      const mg = marksG[m.g.n]; if (!mg) { m.el.style.display = 'none'; continue; }
      let cy = (mg.top + mg.bottom) / 2; cy = Math.max(cy, floor + m.up); floor = cy + m.down + 4;
      m.left = paperW - 118; m.top = Math.round(cy - m.cy);
      m.el.style.left = m.left + 'px'; m.el.style.top = m.top + 'px';
    }
  }
  function layoutSheet() {
    const w = paperW, h = docEl.offsetHeight;
    sheet.style.height = h + 'px';
    const bg = $('svg.bg', sheet);
    bg.setAttribute('width', w); bg.setAttribute('height', h); bg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const under = polyD(rectPts(0, 0, w, h, 2.6, 12, 28)), top = polyD(rectPts(0, 0, w, h, 2.4, 11, 28)), inner = smoothD(rectPts(7, 7, w - 14, h - 14, 3, 13, 60));
    bg.innerHTML = `<path d="${under}" transform="translate(6 7) rotate(0.42 ${w / 2} 0)" fill="#e2cc98" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="${top}" fill="#efdeb3"/><path d="${inner}" fill="${C.paper}"/>` +
      `<path d="${top}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
    buildMarks(); placeMarkers();
  }

  // ---------- the room: flat cel bands of light from above, one thin halftone ring ----------
  function drawRoom() {
    const Pw = P.w, Ph = P.h;
    room.width = Math.round(Pw * dpr); room.height = Math.round(Ph * dpr); room.style.width = Pw + 'px'; room.style.height = Ph + 'px';
    const cx = Pw * 0.5, cy = Ph * 0.06, a = Pw * 0.6, b = Ph * 0.98, n = 2.4, k1 = 1.13;
    const contour = k => { const p = new Path2D(); for (let i = 0; i < 360; i++) { const t = i / 360 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      const x = cx + Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * a * k, y = cy + Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * b * k; i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); return p; };
    const kk = (x, y) => Math.pow(Math.pow(Math.abs(x - cx) / a, n) + Math.pow(Math.abs(y - cy) / b, n), 1 / n);
    let g = room.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#22134a'; g.fillRect(0, 0, Pw, Ph);
    g.fillStyle = '#331c66'; g.fill(contour(k1));
    g.fillStyle = '#4b2a85'; g.fill(contour(1));
    // halftone dot ring just inside the pool edge (Ben-Day dots in the band colour)
    const sp = 7, ang = 0.3, ca = Math.cos(ang), sa = Math.sin(ang), R = Math.hypot(Pw, Ph);
    g.fillStyle = '#331c66'; g.beginPath();
    for (let u = -R; u < R; u += sp) for (let v = -R; v < R; v += sp) {
      const x = Pw / 2 + u * ca - v * sa, y = Ph / 2 + u * sa + v * ca; if (x < -sp || y < -sp || x > Pw + sp || y > Ph + sp) continue;
      const q = kk(x, y), cov = q < 1 ? Math.max(0, 1 - (1 - q) / 0.05) * 0.62 : 0; if (cov < 0.03) continue;
      const rr = Math.sqrt(cov) * sp * 0.6; g.moveTo(x + rr, y); g.arc(x, y, rr, 0, Math.PI * 2);
    }
    g.fill();
  }

  // ---------- the intro caption (rest state of the right column) ----------
  function buildIntro() {
    $('.lead', intro).textContent = HC.total ? 'Click a ghost in the margin to see what its clause really means and what to ask for.' : 'This scan found no ghosts.';
    $('.small', intro).textContent = HC.total ? 'No ghost on a clause doesn\u2019t mean it\u2019s safe. Read every line.' : 'That doesn\u2019t mean this contract is safe. Read every line.';
  }

  // ---------- layout ----------
  function layout() {
    dpr = devicePixelRatio || 1;
    const W = innerWidth, H = innerHeight;
    P = { x: 22, y: 100, w: W - 44, h: H - 122 };
    paperW = clamp(Math.round(W * 0.47), 620, 740); colW = clamp(Math.round(W * 0.35), 460, 540);
    const gap = 44; paperX = Math.max(30, Math.round((P.w - paperW - gap - colW) / 2)); colX = paperX + paperW + gap;
    K = clamp((P.h - 6) / 772, 0.8, 1.06);
    document.documentElement.style.setProperty('--k', K.toFixed(3));
    const fd = polyD(rectPts(0, 0, P.w, P.h, 5, 1, 40));
    panel.style.clipPath = `path('${fd}')`;
    frameSvg.setAttribute('width', P.w); frameSvg.setAttribute('height', P.h); frameSvg.setAttribute('viewBox', `0 0 ${P.w} ${P.h}`);
    frameSvg.innerHTML = `<path d="${fd}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;
    sheet.style.marginLeft = paperX + 'px'; sheet.style.width = paperW + 'px';
    col.style.left = colX + 'px'; col.style.width = colW + 'px';
    drawRoom(); layoutSheet();
    plate($('.cap', intro), { fill: C.yellow, seed: 4 });
    if (cur) { layoutCard(); }
  }

  // ---------- the ghost card ----------
  const saysHTML = s => { let out = '', at = 0; s.replace(/\$[\d,]+|\b\d+\b/g, (m, i) => { out += esc(s.slice(at, i)) + `<b>${esc(m)}</b>`; at = i + m.length; }); return out + esc(s.slice(at)); };
  function fillCard(g) {
    $('.nm', cap).textContent = Souls.name(g);
    $('.meta', cap).textContent = `\u00a7${g.n}  \u00b7  ${g.type}  \u00b7  ${g.strength}`;
    const st = $('.stamp', cap);
    if (HC.caught.has(g.n)) { if (!st) cap.insertAdjacentHTML('beforeend', '<span class="stamp">EXORCISED</span>'); } else if (st) st.remove();
    says.innerHTML = saysHTML(g.says);
    $('.l-ask', fix).textContent = HC.LABELS.ask; $('.l-clause', fix).textContent = HC.LABELS.clause; $('.l-msg', fix).textContent = HC.LABELS.message;
    $('.draft', fix).textContent = g.fix.draft ? HC.LABELS.draft : '';
    $('.ask', fix).textContent = g.fix.ask; $('.clause', fix).textContent = g.fix.clause; $('.msg p', fix).textContent = g.fix.message;
    copyBtn.textContent = 'COPY MESSAGE'; copyBtn.classList.remove('done');
  }
  function buildBalloon() {
    const W = bal.offsetWidth;
    says.style.maxWidth = Math.round(W * 0.78) + 'px'; says.style.paddingTop = '0px';
    const rg = document.createRange(); rg.selectNodeContents(says); const rr = rg.getBoundingClientRect();
    const tw = Math.min(rr.width, W * 0.78), th = rr.height;
    const rx = Math.min(W / 2 - 6, tw / 2 + 36 * K), ry = th / 2 + 19 * K, cx = W / 2 + 4, cy = ry + 6;
    bal.style.height = Math.round(ry * 2 + 14) + 'px'; says.style.paddingTop = Math.round(cy - th / 2) + 'px';
    let s = bal.querySelector(':scope > svg.plate');
    if (!s) { s = svg('svg', { class: 'plate', 'aria-hidden': 'true' }); bal.prepend(s); }
    const H = Math.round(ry * 2 + 14);
    s.setAttribute('width', W); s.setAttribute('height', H); s.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const bd = smoothD(balloonPts(cx, cy, rx, ry, 2.5, 96));
    s.innerHTML = '';
    svg('path', { d: bd, fill: 'none', stroke: C.ink, 'stroke-width': 8, 'stroke-linejoin': 'round' }, s);
    const ts = svg('path', { fill: 'none', stroke: C.ink, 'stroke-width': 8, 'stroke-linejoin': 'round' }, s);
    svg('path', { d: bd, fill: C.balloon }, s);
    const tf = svg('path', { fill: C.balloon }, s);
    tail = [ts, tf];
    balGeom = { cx, cy, rx, ry, base: [cx - rx * 0.64, cy + ry * 0.26] };
  }
  function layoutCard() {
    plate(cap, { fill: C.yellow, seed: 3 });
    buildBalloon();
    plate(fix, { fill: C.cream, seed: 5, band: { h: $('.fh', fix).offsetHeight, fill: C.red } });
  }
  function tailD(B, T, bw) {
    const dx = T[0] - B[0], dy = T[1] - B[1], len = Math.hypot(dx, dy) || 1, px = -dy / len, py = dx / len, bend = Math.min(22, len * 0.2);
    const c1 = [B[0] + dx * 0.55 + px * (bw * 0.4 + bend), B[1] + dy * 0.55 + py * (bw * 0.4 + bend)];
    const c2 = [B[0] + dx * 0.5 + px * (bend - bw * 0.25), B[1] + dy * 0.5 + py * (bend - bw * 0.25)];
    const f = p => r1(p[0]) + ' ' + r1(p[1]);
    return `M${f([B[0] + px * bw, B[1] + py * bw])}Q${f(c1)} ${f(T)}Q${f(c2)} ${f([B[0] - px * bw, B[1] - py * bw])}Z`;
  }

  function showMarks(n, animate) {
    for (const k in marksG) {
      const mg = marksG[k], on = k === n;
      mg.act.style.display = on ? '' : 'none';
      if (!on) continue;
      for (const el of [...mg.pens, ...mg.keys, mg.dripG]) el.getAnimations().forEach(a => a.cancel());
      const total = mg.pens.reduce((s, p) => s + p._len, 0) || 1;
      let delay = 140;
      for (const p of mg.pens) {
        const dur = animate && !reduce ? 150 + 460 * p._len / total : 1;
        p.animate([{ strokeDashoffset: p._off }, { strokeDashoffset: 0 }], { duration: dur, delay: animate ? delay : 0, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'both' });
        delay += dur * 0.82;
      }
      for (const q of mg.keys) { q.animate([{ strokeDashoffset: q._off }, { strokeDashoffset: 0 }], { duration: animate ? 260 : 1, delay: animate ? delay : 0, easing: 'ease-out', fill: 'both' }); if (animate) delay += 80; }
      mg.dripG.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: animate && !reduce ? 1400 : 1, delay: animate ? delay - 260 : 0, easing: 'cubic-bezier(.3,.8,.25,1)', fill: 'both' });
    }
  }
  function cardIn(first) {
    if (reduce) return;
    const ease = 'cubic-bezier(.2,1.45,.4,1)';
    cap.animate([{ opacity: 0, transform: 'translate(30px,-10px) rotate(-7deg) scale(1.12)' }, { opacity: 1, transform: 'rotate(-1.4deg)' }], { duration: first ? 320 : 260, easing: ease, fill: 'backwards' });
    bal.style.transformOrigin = `${balGeom.base[0]}px ${balGeom.base[1]}px`;
    bal.animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.05)', offset: 0.7 }, { transform: 'scale(1)' }], { duration: 340, delay: 70, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'backwards' });
    fix.animate([{ opacity: 0, transform: 'translateY(40px) rotate(2deg)' }, { opacity: 1, transform: 'rotate(.35deg)' }], { duration: first ? 420 : 300, delay: first ? 150 : 90, easing: 'cubic-bezier(.2,1.15,.3,1)', fill: 'backwards' });
    $('.x', card).animate([{ opacity: 0, transform: 'scale(.4) rotate(-40deg)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 220, easing: ease, fill: 'backwards' });
  }
  function open(n) {
    n = String(n); const g = HC.byN(n); if (!g || cur === n) return;
    const first = !cur; cur = n;
    intro.hidden = true; card.hidden = false;
    fillCard(g); layoutCard(); col.scrollTop = 0;
    cardIn(first); tailT0 = performance.now() + (reduce ? -1e4 : 120);
    showMarks(n, true); markStates(); scrollToGhost(n);
    try { history.replaceState(null, '', '#' + n); } catch (e) {}
  }
  function close() {
    if (!cur) return; cur = null; markStates(); showMarks(null, false);
    card.hidden = true; intro.hidden = false; tail = null; balGeom = null;
    plate($('.cap', intro), { fill: C.yellow, seed: 4 });
    if (!reduce) intro.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }
  const toggle = n => (cur === String(n) ? close() : open(n));
  const step = d => { const i = G.findIndex(g => g.n === cur); open(G[(i + d + G.length) % G.length].n); };

  function scrollToGhost(n) {
    const m = byN[n]; if (!m || !balGeom) return;
    const balY = colIn.offsetTop + bal.offsetTop + balGeom.cy, want = SHEET_TOP + m.top + m.cy - (balY + 30 * K);
    // late clauses: lengthen the room below the paper so the clause can come up near the balloon
    // (the tail may bend down a little, so the paper does not float in a big empty room; more would cross the fix panel)
    const need = want - 70 * K + scroller.clientHeight - (scroller.scrollHeight - endpad.offsetHeight);
    if (need > endpad.offsetHeight) endpad.style.height = Math.ceil(need) + 'px';
    scrollToY(want);
  }
  // when no card is open, trim the extra room again as soon as it is out of view
  scroller.addEventListener('scroll', () => {
    if (cur || endpad.offsetHeight <= 90) return;
    const keep = scroller.scrollTop + scroller.clientHeight - (scroller.scrollHeight - endpad.offsetHeight);
    endpad.style.height = Math.max(90, Math.ceil(keep)) + 'px';
  }, { passive: true });
  function scrollToY(y) {
    const to = clamp(y, 0, scroller.scrollHeight - scroller.clientHeight), from = scroller.scrollTop;
    if (Math.abs(to - from) < 2) return;
    if (reduce) { scroller.scrollTop = to; return; }
    tween = { from, to, t0: performance.now(), ms: clamp(380 + Math.abs(to - from) * 0.35, 420, 760) };
  }

  // ---------- states ----------
  function setHot(n) {
    n = n == null ? null : String(n); if (hot === n) return; hot = n;
    for (const m of markers) m.el.classList.toggle('hot', m.g.n === n);
    for (const k in marksG) marksG[k].g.classList.toggle('hot', k === n);
  }
  function markStates() {
    for (const m of markers) m.el.classList.toggle('cur', m.g.n === cur);
    for (const b of document.querySelectorAll('#icons button')) b.classList.toggle('on', b.dataset.n === cur);
  }
  function refreshCaught() {
    const list = HC.caught.list(); let moved = false;
    for (const m of markers) {
      const c = list.includes(m.g.n); if (Souls.setCaught(m, c)) moved = true;
      const tag = $('.tag', m.el); tag.textContent = c ? 'EXORCISED' : m.g.strength; tag.className = 'tag ' + (c ? 'done' : 's' + m.g.level);
    }
    for (const b of document.querySelectorAll('#icons button')) {
      const c = list.includes(b.dataset.n);
      $('path', b).setAttribute('fill', c ? C.ink : 'none');
      for (const e of b.querySelectorAll('.e')) e.setAttribute('fill', c ? C.cream : C.ink);
    }
    if (moved && docEl) placeMarkers();
    $('#found').innerHTML = HC.counterHTML(list.length);
    if (cur) fillCard(HC.byN(cur));
  }

  // ---------- copy ----------
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
    try {
      const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  copyBtn.addEventListener('click', async () => {
    const g = HC.byN(cur); if (!g) return;
    const ok = await copyText(g.fix.message);
    if (ok) {
      copyBtn.textContent = 'COPIED!'; copyBtn.classList.add('done');
      if (!reduce) copyBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16) rotate(-3deg)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    } else { // could not reach the clipboard: select the text so Ctrl+C works
      const rg = document.createRange(); rg.selectNodeContents($('.msg p', fix)); const s = getSelection(); s.removeAllRanges(); s.addRange(rg);
      copyBtn.textContent = 'PRESS CTRL+C';
    }
    clearTimeout(copyBtn._t); copyBtn._t = setTimeout(() => { copyBtn.textContent = 'COPY MESSAGE'; copyBtn.classList.remove('done'); }, 2200);
  });

  // ---------- lights on (arrival) / lights off (leave) ----------
  function wake(delay) { const t = performance.now(); markers.forEach((m, i) => { m.wakeAt = t + delay + i * 85; m.blinkAt = m.wakeAt + 1500 + Math.random() * 4000; }); }
  function arrive() {
    blackout.getAnimations().forEach(a => a.cancel());
    if (reduce) { blackout.style.opacity = '0'; wake(0); return; }
    blackout.animate([{ opacity: 1 }, { opacity: 1, offset: 0.2 }, { opacity: 0.1, offset: 0.28 }, { opacity: 0.85, offset: 0.36 }, { opacity: 0.04, offset: 0.5 },
      { opacity: 0.42, offset: 0.57 }, { opacity: 0 }], { duration: 760, easing: 'linear', fill: 'forwards' });
    wake(420);
  }
  function lightsOff() {
    if (leaving) return; leaving = true;
    const go = () => { location.href = 'dark.html'; };
    if (reduce) { go(); return; }
    const w = word('CLICK!', 66, C.yellow, C.purple, 5), b = $('#off').getBoundingClientRect();
    w.style.cssText = `position:fixed;z-index:60;left:${b.left - 70}px;top:${b.bottom - 6}px`; document.body.appendChild(w);
    w.animate([{ opacity: 0, transform: 'scale(.4) rotate(-14deg)' }, { opacity: 1, transform: 'scale(1.08) rotate(-8deg)', offset: 0.5 }, { opacity: 1, transform: 'scale(1) rotate(-8deg)' }], { duration: 260, easing: 'ease-out', fill: 'forwards' });
    blackout.getAnimations().forEach(a => a.cancel());
    blackout.animate([{ opacity: 0 }, { opacity: 0.92, offset: 0.4 }, { opacity: 0.5, offset: 0.62 }, { opacity: 1 }], { duration: 300, delay: 40, easing: 'linear', fill: 'forwards' });
    setTimeout(go, 860);
  }
  addEventListener('pageshow', e => { if (e.persisted) { leaving = false; document.querySelectorAll('body > svg.word, body > canvas.ghost-eye').forEach(w => w.remove()); refreshCaught(); arrive(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshCaught(); });

  // ---------- input ----------
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); }, { passive: true });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    else if (cur && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
  });
  addEventListener('wheel', e => {
    tween = null;
    if (scroller.contains(e.target)) return;
    if (col.contains(e.target) && col.scrollHeight > col.clientHeight + 1) {
      const up = e.deltaY < 0, atTop = col.scrollTop <= 0, atBot = col.scrollTop + col.clientHeight >= col.scrollHeight - 1;
      if ((up && !atTop) || (!up && !atBot)) return;
    }
    e.preventDefault(); scroller.scrollBy({ top: e.deltaY * (e.deltaMode === 1 ? 32 : 1), behavior: 'smooth' });
  }, { passive: false });
  scroller.addEventListener('pointerdown', () => { tween = null; });
  scroller.addEventListener('click', e => { if (e.target === scroller || e.target.classList.contains('endpad')) close(); });
  $('.x', card).addEventListener('click', close);
  $('.prev', card).addEventListener('click', () => step(-1));
  $('.next', card).addEventListener('click', () => step(1));
  let rz = 0, rzT = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); clearTimeout(rzT); rzT = setTimeout(layout, 200); });
  // if the contract text reflows for any other reason (late font, zoom), re-measure the marks and the eyes
  let roW = 0, roH = 0;
  const ro = new ResizeObserver(([e]) => { const { width, height } = e.contentRect; if (width === roW && height === roH) return; roW = width; roH = height; requestAnimationFrame(layoutSheet); });

  // ---------- frame loop: eyes follow the cursor, blink, open wider when hovered; the balloon tail follows the eye ----------
  let lastT = performance.now(), perfMs = 0, perfN = 0, perfMax = 0;
  function frame(t) {
    const w0 = performance.now();
    const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
    if (tween) {
      const k = clamp((t - tween.t0) / tween.ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scroller.scrollTop = lerp(tween.from, tween.to, e); if (k >= 1) tween = null;
    }
    const st = scroller.scrollTop;
    // (the margin portraits are static drawings; the old slit eyes that followed the cursor are gone)
    if (cur && tail && balGeom) {
      const m = byN[cur], bx = colX + bal.offsetLeft, by = colIn.offsetTop + bal.offsetTop - col.scrollTop;
      const eyY = SHEET_TOP + m.top + m.cy - st, tip = [paperX + m.left + m.tipX - bx, eyY - by];
      // the tail only reaches eyes near the balloon; further away it would cross the fix panel, so it fades out
      const vis = eyY > Math.max(18, by - 150) && eyY < Math.min(P.h - 18, by + bal.offsetHeight + 80);
      tailVis += ((vis ? 1 : 0) - tailVis) * (1 - Math.exp(-dt * 14));
      const gk = clamp((t - tailT0) / 230), e = 1 - Math.pow(1 - gk, 3), B = balGeom.base;
      const d = tailD(B, [lerp(B[0], tip[0], e), lerp(B[1], tip[1], e)], 15 * K);
      for (const p of tail) { p.setAttribute('d', d); p.style.opacity = tailVis.toFixed(3); }
    }
    const w = performance.now() - w0; perfMs += w; perfN++; perfMax = Math.max(perfMax, w);
    requestAnimationFrame(frame);
  }

  // ---------- start ----------
  buildHeader(); buildDoc(); buildIntro();
  const FONTS = ['25px Bangers', "700 16px 'Comic Neue'", "400 16px 'Comic Neue'", "400 17px 'Libre Caslon Text'", "700 17px 'Libre Caslon Text'", "italic 400 15px 'Libre Caslon Text'"];
  Promise.race([Promise.all(FONTS.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3500))]).catch(() => {}).then(() => {
    $('#mast').prepend(word('HAUNTED CONTRACT', 60, C.yellow, C.red, 6)); // measured with the real font
    layout(); refreshCaught(); arrive(); requestAnimationFrame(frame); ro.observe(docEl);
    scroller.focus({ preventScroll: true }); // arrow keys and Page Down scroll the contract right away
    const h = /^#(\d+)$/.exec(location.hash); if (h && HC.byN(h[1])) setTimeout(() => open(h[1]), reduce ? 0 : 650);
    document.title = 'Haunted Contract \u00b7 Lights on';
    window.LIT = { open, close, step, layout, refresh: refreshCaught,
      perf: () => { const r = { frames: perfN, avgMs: +(perfMs / Math.max(1, perfN)).toFixed(2), maxMs: +perfMax.toFixed(2) }; perfMs = perfN = perfMax = 0; return r; },
      state: () => ({ cur, hot, scrollTop: Math.round(scroller.scrollTop), caught: HC.caught.list(), k: K,
      markers: markers.map(m => ({ n: m.g.n, top: m.top, caught: m.caught })) }) };
  });
})();

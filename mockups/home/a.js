// Clausegeist home page, layout A: a 1950s horror-comic cover.
// The masthead, a corner box and a seal sit on top; the cover art is the sample lease lying on a desk with the
// eight wronged souls rising out of it; the two ways in sit on the paper at the bottom.
// Throwaway mockup: designed at 1440x900 and scaled to fit the window.
(() => {
  const { C, MISREG, rectPts, polyD, smoothD, balloonPts, word, measure } = window.L;
  const $ = s => document.querySelector(s);
  const INK = C.ink;
  const stage = $('#stage'), body = document.body;
  const PW = 1396, PH = 758; // the panel, in stage px (panel origin = stage 22,120)

  // ---------- fit the 1440x900 design into the window ----------
  function fit() {
    const s = Math.min(innerWidth / 1440, innerHeight / 900);
    stage.style.transform = `translate(${((innerWidth - 1440 * s) / 2).toFixed(1)}px, ${((innerHeight - 900 * s) / 2).toFixed(1)}px) scale(${s.toFixed(4)})`;
  }
  addEventListener('resize', fit); fit();

  // ---------- hand-inked plates (as on the contract page) ----------
  function plate(host, o) {
    const w = o.w || host.offsetWidth, h = o.h || host.offsetHeight, pad = 16;
    let s = host.querySelector(':scope > svg.plate');
    if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'plate'); s.setAttribute('aria-hidden', 'true'); host.prepend(s); }
    s.setAttribute('width', w + pad * 2); s.setAttribute('height', h + pad * 2); s.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    s.style.left = -pad + 'px'; s.style.top = -pad + 'px';
    const d = polyD(rectPts(0, 0, w, h, o.amp ?? 3, o.seed ?? 1, o.step ?? 34));
    let html = '';
    if (o.drop) html += `<path d="${d}" fill="${o.drop}" transform="translate(${o.dropOff[0]} ${o.dropOff[1]})"/>`;
    html += `<path d="${d}" fill="${o.fill}" transform="translate(${MISREG[0]} ${MISREG[1]})"/>`;
    html += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${o.lw ?? 4}" stroke-linejoin="round"/>`;
    s.innerHTML = html;
  }

  // ---------- the panel frame ----------
  const fd = polyD(rectPts(0, 0, PW, PH, 5, 3, 40));
  $('#panel').style.clipPath = `path('${fd}')`;
  const frame = $('#frame');
  frame.setAttribute('width', PW); frame.setAttribute('height', PH); frame.setAttribute('viewBox', `0 0 ${PW} ${PH}`);
  frame.innerHTML = `<path d="${fd}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;

  // ---------- the contract on the desk ----------
  const paper = $('#paper'), PAPER = { w: 1240, h: 820, bottom: 812 };
  paper.style.left = (PW / 2 - PAPER.w / 2) + 'px'; paper.style.top = (PAPER.bottom - PAPER.h) + 'px';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('#paper .pg').innerHTML = `<h1>${esc(LEASE.title)}</h1><div class="sb">${esc(LEASE.sub)}</div>` +
    LEASE.clauses.map(c => `<p><b>${c.n}. ${esc(c.h.toUpperCase())}.</b> ${c.trap ? `<mark>${esc(c.t)}</mark>` : esc(c.t)}</p>`).join('');

  // ---------- the wronged souls on the cover ----------
  // Three casts to compare (test panel): 8, 3 or 1 ghost. x = centre, y = bottom of the drawing (where the body has
  // faded out), w = width; all in panel px. Front row: rising out of the paper. Back row: already risen, smaller,
  // dimmer, floating. bal = where the speech balloon sits and the point its tail aims at (the speaker's face).
  const S = {
    rewritten: { key: 'rewritten', mod: () => Rewritten, k: 1.5 }, crushed: { key: 'crushed', mod: () => Crushed, k: 1.6, opt: { weight: true } },
    runout: { key: 'runout', mod: () => RunOut, k: 1.6 }, taken: { key: 'taken', mod: () => Taken, k: 1.6 }, fogged: { key: 'fogged', mod: () => Fogged, k: 1.5 },
    silenced: { key: 'silenced', mod: () => Silenced, k: 1.15 }, drained: { key: 'drained', mod: () => Drained, k: 1.15 }, chained: { key: 'chained', mod: () => Chained, k: 1.1 }
  };
  const CASTS = {
    8: { bal: { left: 1092, top: 296, tip: [1024, 398] }, souls: [
      ['rewritten', { x: 318, y: 506, w: 190, back: true, dl: .55, bd: 5.2, bdl: -1.1 }],
      ['crushed', { x: 572, y: 408, w: 172, back: true, dl: .75, bd: 4.4, bdl: -2.6 }],
      ['runout', { x: 698, y: 356, w: 158, back: true, dl: .95, bd: 5.6, bdl: -.4 }],
      ['taken', { x: 824, y: 408, w: 172, back: true, dl: .7, bd: 4.9, bdl: -3.3 }],
      ['fogged', { x: 1052, y: 496, w: 190, back: true, dl: .6, bd: 5.4, bdl: -1.9 }],
      ['silenced', { x: 448, y: 632, w: 290, dl: .3, bd: 4.2, bdl: -.8 }],
      ['drained', { x: 950, y: 632, w: 290, dl: .4, bd: 4.7, bdl: -2.2 }],
      ['chained', { x: 698, y: 652, w: 330, dl: .1 }]] },
    3: { bal: { left: 1100, top: 236, tip: [1070, 372] }, souls: [
      ['silenced', { x: 402, y: 642, w: 300, dl: .35, bd: 4.2, bdl: -.8 }],
      ['drained', { x: 994, y: 642, w: 300, dl: .5, bd: 4.7, bdl: -2.2 }],
      ['chained', { x: 698, y: 658, w: 352, dl: .1 }]] },
    1: { bal: { left: 880, top: 160, tip: [806, 318] }, souls: [
      ['chained', { x: 698, y: 664, w: 420, dl: .1 }]] }
  };
  const geo = s => { const k = s.w / 400; return { k, left: s.x - s.w / 2, top: s.y - 520 * k, h: 520 * k }; };
  const GLOW = id => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="9" flood-color="#c6f04a" flood-opacity=".3"/></filter>`;
  let SOULS = [], BAL = CASTS[3].bal, built = 0;

  function buildCast(n) {
    const cast = CASTS[n]; built++;
    SOULS = cast.souls.map(([key, o]) => Object.assign({}, S[key], o)); BAL = cast.bal;
    $('#ghosts').innerHTML = SOULS.map((s, i) => {
      const g = geo(s), id = 'cv' + built + '-' + i;
      const art = s.mod().ghost(Object.assign({ id, k: s.k, p: 1 }, s.opt || {}));
      return `<div class="gh ${s.key}${s.back ? ' back' : ''}" style="left:${g.left.toFixed(1)}px;top:${g.top.toFixed(1)}px;width:${s.w}px;height:${g.h.toFixed(1)}px;--dl:${s.dl}s;--bd:${s.bd || 4.6}s;--bdl:${s.bdl || 0}s;--rise:${s.back ? 120 : 90}px">` +
        `<div class="rise"><div class="bob"><svg viewBox="0 0 400 520" width="${s.w}" height="${g.h.toFixed(1)}"><defs>${GLOW(id + '-gl')}</defs><g filter="url(#${id}-gl)">${art}</g></svg></div></div></div>`;
    }).join('');
    shadow(); under(); over();
    if (document.fonts.check('29px Bangers')) balloon();
  }

  // the chained one's huge shadow, thrown up the wall by the glow from the paper
  function shadow() {
    const s = SOULS.find(q => q.key === 'chained'), w = s.w * 2.09, h = 520 * w / 400, sh = $('#shadow');
    sh.style.left = (s.x + 40 - w / 2) + 'px'; sh.style.top = (PH + 30 - h) + 'px';
    sh.innerHTML = `<svg viewBox="0 0 400 520" width="${w.toFixed(1)}" height="${h.toFixed(1)}"><defs><filter id="flat${built}"><feFlood flood-color="#07020e" result="f"/><feComposite in="f" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<g filter="url(#flat${built})">${Chained.ghost({ id: 'shd' + built, k: 1.1, p: 1 })}</g></svg>`;
  }

  // ---------- under the ghosts: where each front ghost comes out of the paper ----------
  function under() {
    const spots = SOULS.filter(s => !s.back).map(s => `<ellipse cx="${s.x}" cy="${s.y - 34}" rx="${s.w * .5}" ry="${s.w * .1}" fill="url(#spot)" opacity="${s.key === 'chained' ? 1 : .85}"/>`).join('');
    $('#under').innerHTML = `<defs><radialGradient id="spot"><stop offset="0" stop-color="#e2f39b" stop-opacity=".95"/><stop offset=".5" stop-color="#c6f04a" stop-opacity=".45"/><stop offset="1" stop-color="#c6f04a" stop-opacity="0"/></radialGradient></defs>${spots}`;
  }

  // ---------- over the ghosts: her chain, bolted through her own signature; wisps rising off the paper ----------
  function over() {
    const s = SOULS.find(q => q.key === 'chained'), g = geo(s);
    const collar = [s.x, g.top + 384.4 * g.k], bolt = [604, 612];
    const sig = `<g transform="translate(${bolt[0] - 70} ${bolt[1] + 2}) rotate(-2)">
      <path d="M-14,-6 L-4,4 M-4,-6 L-14,4" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M2,10 L150,8" stroke="${INK}" stroke-width="1.8"/>
      <path d="M6,6 C12,-10 19,-8 17,3 C15,12 26,-9 33,-4 C38,0 31,9 40,2 C49,-7 54,3 65,-2 C74,-6 80,3 93,-4 C102,-8 108,1 122,-5" fill="none" stroke="#2a3a8c" stroke-width="2.4" stroke-linecap="round"/></g>`;
    const IRON = { col: '#4a4c60', dark: '#2c2d3c', hi: '#c9d8a4' };
    const boltArt = `<g stroke="${INK}" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M${bolt[0] - 15},${bolt[1]} L${bolt[0] - 30},${bolt[1] - 4}"/><path d="M${bolt[0] + 15},${bolt[1]} L${bolt[0] + 31},${bolt[1] - 6}"/><path d="M${bolt[0] - 8},${bolt[1] + 5} L${bolt[0] - 16},${bolt[1] + 14}"/><path d="M${bolt[0] + 9},${bolt[1] + 5} L${bolt[0] + 17},${bolt[1] + 15}"/></g>` +
      `<ellipse cx="${bolt[0]}" cy="${bolt[1]}" rx="17" ry="6.5" fill="${IRON.dark}" stroke="${INK}" stroke-width="2.4"/>` +
      `<path d="M${bolt[0] - 14},${bolt[1] + 1} C${bolt[0] - 8},${bolt[1] + 5} ${bolt[0] + 8},${bolt[1] + 5} ${bolt[0] + 14},${bolt[1] + 1}" fill="none" stroke="${IRON.hi}" stroke-width="1.4" stroke-linecap="round"/>` +
      `<ellipse cx="${bolt[0]}" cy="${bolt[1] - 12}" rx="8.5" ry="11.5" fill="none" stroke="${INK}" stroke-width="6.6"/><ellipse cx="${bolt[0]}" cy="${bolt[1] - 12}" rx="8.5" ry="11.5" fill="none" stroke="${IRON.col}" stroke-width="3.5"/>`;
    const mid = [(collar[0] + bolt[0]) / 2 - 6, (collar[1] + bolt[1] - 22) / 2 + 14];
    const chain = Chained.chain([collar, mid, [bolt[0] + 2, bolt[1] - 22]], { L: 13, len: 19, W: 11 });
    const wisps = [[300, 640, 'M0,0 C-8,-20 6,-38 -4,-60', 5, 3.4, 0], [560, 660, 'M0,0 C6,-18 -6,-34 4,-54', 4, 4.1, -1.5], [835, 660, 'M0,0 C-6,-20 8,-36 -2,-58', 4.5, 3.8, -2.6], [1100, 640, 'M0,0 C8,-18 -4,-36 6,-56', 5, 4.4, -.7], [200, 700, 'M0,0 C-6,-16 6,-30 -2,-48', 3.5, 3.2, -2], [1190, 700, 'M0,0 C6,-16 -6,-30 2,-48', 3.5, 3.6, -1.2]];
    // a soft glow where each front ghost leaves the paper, laid over the faded ends of their bodies
    const base = SOULS.filter(q => !q.back).map(q => `<ellipse cx="${q.x}" cy="${q.y - 22}" rx="${q.w * .42}" ry="${q.w * .085}" fill="url(#spot2)"/>`).join('');
    const baseGlow = `<defs><radialGradient id="spot2"><stop offset="0" stop-color="#e9f7a8" stop-opacity=".55"/><stop offset=".6" stop-color="#c6f04a" stop-opacity=".18"/><stop offset="1" stop-color="#c6f04a" stop-opacity="0"/></radialGradient></defs><g style="mix-blend-mode:screen">${base}</g>`;
    $('#over').innerHTML = `${baseGlow}${sig}<g class="chain">${chain}${boltArt}</g>` +
      `<g fill="none" stroke="#e4f6b4" stroke-linecap="round">${wisps.map(([x, y, d, sw, wd, wdl]) => `<path class="wisp" d="${d}" transform="translate(${x} ${y})" stroke-width="${sw}" style="--wd:${wd}s;--wdl:${wdl}s"/>`).join('')}</g>`;
  }

  // ---------- the speech balloon: one of them speaks for them all ----------
  function balloon() {
    const host = $('#bal'), w = 292, h = 158, pad = 120;
    host.style.left = BAL.left + 'px'; host.style.top = BAL.top + 'px';
    const sv = host.querySelector('svg.shape');
    sv.setAttribute('width', w + pad * 2); sv.setAttribute('height', h + pad * 2); sv.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    sv.style.left = -pad + 'px'; sv.style.top = -pad + 'px';
    const b = smoothD(balloonPts(w / 2, h / 2, w / 2, h / 2, 2.4));
    // the tail reaches down-left towards the speaker's face (panel px -> balloon-local)
    const tip = [BAL.tip[0] - BAL.left, BAL.tip[1] - BAL.top], b1 = [16, h * .62], b2 = [44, h * .86];
    const t = `M${b1[0]},${b1[1]} Q${(b1[0] + tip[0]) / 2},${(b1[1] + tip[1]) / 2 - 18} ${tip[0]},${tip[1]} Q${(b2[0] + tip[0]) / 2 + 6},${(b2[1] + tip[1]) / 2 + 4} ${b2[0]},${b2[1]} Z`;
    sv.innerHTML = `<g transform="translate(5 6)" fill="${INK}" opacity=".9"><path d="${b}"/><path d="${t}"/></g>` +
      `<g fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="${b}"/><path d="${t}"/></g>` +
      `<g fill="${C.balloon}"><path d="${b}"/><path d="${t}"/></g>`;
  }

  // ---------- the corner box: the eight species, one at a time ----------
  const CAST = [
    ['Chained', 'THE CHAINED', '被锁住的人（自动续约）'], ['Drained', 'THE DRAINED', '被榨干的人（钱往外流）'], ['Rewritten', 'THE REWRITTEN', '被改写的人（随时改规则）'],
    ['Fogged', 'THE FOGGED', '被糊掉的人（故意含糊）'], ['Crushed', 'THE CRUSHED', '被压扁的人（风险压给你）'], ['Silenced', 'THE SILENCED', '被封口的人（争议对你不利）'],
    ['Taken', 'THE TAKEN', '被拿走的人（拿走你的权利）'], ['RunOut', 'THE EXPIRED', '时间漏光的人（暗藏期限）']
  ];
  let castI = 0, castT = null;
  function showCast(i) {
    const [m, nm, zh] = CAST[i], pic = $('#corner .pic');
    const div = document.createElement('div');
    div.innerHTML = window[m].portrait({ id: 'cb' + i + '-' + Date.now(), w: 112 });
    const svg = div.querySelector('svg'); svg.removeAttribute('height'); svg.style.width = '112px'; svg.style.height = 'auto';
    const old = pic.firstElementChild;
    if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 240); div.classList.add('out'); }
    pic.append(div);
    requestAnimationFrame(() => requestAnimationFrame(() => div.classList.remove('out')));
    $('#corner .nm').textContent = nm; $('#corner .zh em').textContent = zh;
  }
  function cycle(on) {
    clearInterval(castT); castT = null;
    if (on) castT = setInterval(() => { castI = (castI + 1) % CAST.length; showCast(castI); }, 2400);
  }

  // ---------- the masthead, with slime dripping off it ----------
  function masthead() {
    const text = 'CLAUSEGEIST', size = 146, depth = 8, m = $('#mast');
    const w = word(text, size, C.yellow, C.red, depth);
    m.prepend(w);
    const W = +w.getAttribute('width');
    m.style.left = (720 - W / 2) + 'px'; m.style.width = W + 'px';
    const pad = Math.ceil(size * 0.12) + depth + 4, base = pad + size * 0.86, font = `${size}px Bangers`;
    const drips = [[0, 1.0, 5.4, 0, -8], [3, .3, 6.6, -2.4, -6, true], [7, .3, 5.9, -4.1, -7, true], [10, .95, 7.2, -1.2, -9]];
    for (const [i, len, dd, ddl, dx, bead] of drips) {
      const x = pad + MISREG[0] + measure(text.slice(0, i), font) + measure(text[i], font) / 2 + dx, hgt = 46 * len;
      const d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      d.setAttribute('class', 'drip'); d.setAttribute('width', 26); d.setAttribute('height', hgt + 10); d.setAttribute('viewBox', `0 0 26 ${hgt + 10}`);
      d.style.left = (x - 13) + 'px'; d.style.top = (base - 6) + 'px'; d.style.setProperty('--dd', dd + 's'); d.style.setProperty('--ddl', ddl + 's');
      const n = hgt - 16;
      d.innerHTML = `<path d="M3,0 L23,0 C20,6 16.5,10 16,${n * .5} C15.6,${n * .8} 19.5,${n} 19.5,${n + 6} C19.5,${n + 11} 16.5,${n + 14} 13,${n + 14} C9.5,${n + 14} 6.5,${n + 11} 6.5,${n + 6} C6.5,${n} 10.4,${n * .8} 10,${n * .5} C9.5,10 6,6 3,0 Z" fill="${C.acid}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
        `<path d="M9.6,${n + 3} C9.4,${n + 6} 10.6,${n + 9} 12,${n + 10}" fill="none" stroke="#f6ffd0" stroke-width="2" stroke-linecap="round"/>`;
      m.append(d);
      if (bead) continue;
      const drop = document.createElement('div');
      drop.className = 'drop';
      drop.style.cssText = `position:absolute;left:${x - 4}px;top:${base - 6 + hgt + 2}px;width:8px;height:10px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:${C.acid};border:2px solid ${INK};--dd:${dd}s;--ddl:${ddl}s`;
      m.append(drop);
    }
  }

  // ---------- motion switch, replay, test panel ----------
  function replay() {
    body.classList.remove('mo'); void body.offsetWidth; body.classList.add('mo');
  }
  function setMotion(on) { body.classList.toggle('mo', on); cycle(on); }
  $('#tune').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.zh) { body.classList.toggle('zh-on', b.dataset.zh === '1'); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.mo) { setMotion(b.dataset.mo === '1'); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.replay) { if (!body.classList.contains('mo')) { setMotion(true); $('#tune [data-mo="1"]').classList.add('on'); $('#tune [data-mo="0"]').classList.remove('on'); } replay(); }
    if (b.dataset.cast) { buildCast(+b.dataset.cast); balloon(); if (body.classList.contains('mo')) replay(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.cap) { body.classList.toggle('nocap', b.dataset.cap === '0'); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
  });
  let toastT = 0;
  $('.btn.own').addEventListener('click', () => {
    const t = $('#toast'); t.textContent = '小样：上传 / 粘贴页还没做，后面讨论到再画'; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
  });

  // ---------- start ----------
  const FONTS = ['146px Bangers', '29px Bangers', "700 16px 'Comic Neue'", "400 23px 'Libre Caslon Text'", "700 23px 'Libre Caslon Text'", "italic 400 22px 'Libre Caslon Text'"];
  Promise.race([Promise.all(FONTS.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3500))]).catch(() => {}).then(() => {
    masthead();
    plate($('#cap'), { fill: C.yellow, seed: 4, drop: INK, dropOff: [5, 5] });
    plate($('.btn.main'), { fill: C.yellow, seed: 7, drop: INK, dropOff: [5, 6], lw: 4 });
    plate($('.btn.own'), { fill: INK, seed: 11, drop: C.purple, dropOff: [5, 6], lw: 3.4 });
    plate($('#sub'), { fill: C.red, seed: 5, drop: INK, dropOff: [4, 5], lw: 3.6 });
    plate($('#corner'), { fill: C.cream, seed: 2, drop: INK, dropOff: [4, 5], lw: 4, step: 30 });
    const q = new URLSearchParams(location.search), n0 = CASTS[q.get('n')] ? +q.get('n') : 3;
    buildCast(n0);
    $('#tune').querySelectorAll('[data-cast]').forEach(x => x.classList.toggle('on', +x.dataset.cast === n0));
    if (q.get('cap') === '0') { body.classList.add('nocap'); $('#tune [data-cap="0"]').classList.add('on'); $('#tune [data-cap="1"]').classList.remove('on'); }
    balloon();
    showCast(0);
    const mo = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMotion(mo);
    if (!mo) { $('#tune [data-mo="0"]').classList.add('on'); $('#tune [data-mo="1"]').classList.remove('on'); }
    document.title = document.title.replace(/ · mockup$/, ' · mockup ');
    window.HOME_READY = true;
  });
})();

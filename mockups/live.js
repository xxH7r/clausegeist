window.Live = (() => {
  const TYPE = { money: 'Money flowing out', lock: 'Locks you in', rules: 'Changes the rules', risk: 'Dumps risk on you',
    rights: 'Takes your rights', dispute: 'Rigs the dispute', deadline: 'Hidden deadline', vague: 'Vague on purpose' };
  const GH = {
    '2': ['The Chain Wraith', 2, 'Forget to warn them 90 days early, and you\u2019re stuck for another full year.'],
    '3': ['The Leech', 2, 'Pay one day late and the fees pile up: $95, then $25 more every day.'],
    '4': ['The Leech', 3, 'Move out, and you\u2019ll never see your $4,300 deposit again.'],
    '5': ['The Night Hag', 2, 'The heater dies of old age? You still pay to fix it.'],
    '6': ['The Shapeshifter', 2, 'They can rewrite the rules any day, and staying means you agreed.'],
    '7': ['The Fog', 1, '\u201cReasonable times\u201d and \u201cany purpose\u201d are theirs to decide.'],
    '8': ['The Night Hag', 3, 'Even if the landlord\u2019s carelessness hurts you, you can\u2019t sue.'],
    '9': ['The Hanging Judge', 3, 'No judge, no jury, no teaming up with other tenants.'],
    '10': ['The Soul Collector', 1, 'Photos of your home and your things can sell their apartments, forever.']
  };
  const css = `
  #stage.lights { cursor: default; background: radial-gradient(ellipse at 45% 35%, #2b2219, #110d0a 75%); }
  #stage.lights .hud { top: 0; padding-top: 22px; padding-bottom: 26px; background: linear-gradient(#0d0a08 65%, rgba(13,10,8,0)); }
  .layer { transition: opacity .7s; } #stage.lights .layer { opacity: 0; }
  .btn, .row, .exo, .next, .goto { cursor: pointer; } .panel, .list { cursor: default; }
  .panel { left: auto; right: 60px; top: 110px; }
  .mark { display: none; position: absolute; left: -48px; top: 3px; width: 16px; height: 18px; }
  #stage.lights .mark, .clause.caught .mark { display: block; }
  #stage.lights .clause[data-trap] .body { background: rgba(150,25,15,.08); box-shadow: 0 0 0 6px rgba(150,25,15,.08); }
  .clause.flash .body { animation: flash 1.4s; } @keyframes flash { 30% { background: rgba(255,190,110,.55); } }
  .list { position: absolute; right: 60px; top: 110px; width: 400px; max-height: calc(100vh - 180px); overflow: auto; z-index: 15; box-sizing: border-box;
    padding: 20px 24px; background: rgba(14,12,10,.92); border: 1px solid rgba(205,187,146,.25); border-radius: 4px; color: #e6d9b8; font-family: 'IM Fell English', serif; }
  .list h3 { margin: 0 0 6px; font: 700 13px 'Cinzel', serif; letter-spacing: .26em; color: #cdbb92; }
  .list .tip { font-style: italic; font-size: 13px; color: rgba(205,187,146,.6); margin-bottom: 8px; }
  .row { display: flex; gap: 12px; padding: 11px 6px; border-top: 1px solid rgba(205,187,146,.13); }
  .row:hover { background: rgba(255,220,160,.06); } .row svg { width: 16px; height: 18px; flex: none; margin-top: 2px; }
  .row .n { font: 12px 'Cinzel', serif; letter-spacing: .14em; text-transform: uppercase; color: #eef3ee; }
  .row .n span { color: rgba(205,187,146,.6); margin-left: 6px; } .row .n i { display: inline-block; width: 5px; height: 5px; border-radius: 50%; margin-left: 3px; border: 1px solid #c9503c; }
  .row .n i.on { background: #d4523e; } .row .say { font-style: italic; font-size: 15px; line-height: 1.35; margin-top: 3px; }
  .goto { position: absolute; bottom: 48px; left: 510px; transform: translateX(-50%); z-index: 25; text-decoration: none; font: 700 13px 'Cinzel', serif;
    letter-spacing: .2em; color: #120d08; padding: 13px 26px; border-radius: 999px; background: radial-gradient(ellipse at 50% 30%, #fff1c9, #e7c070 70%);
    box-shadow: 0 0 26px rgba(255,210,120,.6); }`;
  const dots = n => [1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('');

  function start(s) {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const { stage, parch } = s, ctx = s.fx.ctx, W = () => innerWidth, H = () => innerHeight;
    const traps = [...parch.querySelectorAll('.clause[data-trap]')], caught = new Set(['2', '3']);
    const byN = n => LEASE.clauses.find(k => k.n === n);
    let lx = W() * 0.4, ly = H() * 0.56, lights = false, reveal = null, top = parseFloat(parch.style.top);
    stage.querySelectorAll('.spot.near').forEach(x => x.classList.remove('near'));
    traps.forEach(c => c.insertAdjacentHTML('beforeend', `<div class="mark">${Ghost.icon(true, '#8a2a1c')}</div>`));

    function hud() {
      let row = ''; for (let i = 0; i < 9; i++) row += Ghost.icon(i < caught.size);
      stage.querySelector('.ghostrow').innerHTML = row + `<span>&nbsp;${caught.size} / 9 CAUGHT</span>`;
      const spots = stage.querySelectorAll('.spot');
      traps.forEach((c, i) => { const k = caught.has(c.dataset.n); c.classList.toggle('caught', k); spots[i].classList.toggle('caught', k); spots[i].innerHTML = k ? Ghost.icon(true) : ''; });
      if (caught.size === 9 && !stage.querySelector('.goto')) stage.insertAdjacentHTML('beforeend', '<a class="goto" href="mock.html?f=4">All 9 caught \u00b7 See your Haunting Index \u2192</a>');
    }
    hud();

    const setTop = v => { top = Math.max(H() - parch.offsetHeight - 60, Math.min(90, v)); parch.style.top = top + 'px'; };
    addEventListener('wheel', e => { if (!e.target.closest('.list, .panel')) setTop(top - e.deltaY); }, { passive: true });
    addEventListener('mousemove', e => { lx = e.clientX; ly = e.clientY; });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    const list = document.createElement('div'); list.className = 'list'; list.style.display = 'none';
    list.innerHTML = '<h3>9 GHOSTS IN THIS LEASE</h3><div class="tip">Click one to jump to its clause.</div>' + traps.map(c => {
      const [n, sv, say] = GH[c.dataset.n];
      return `<div class="row" data-n="${c.dataset.n}">${Ghost.icon(true)}<div><div class="n">${n}<span>\u00a7${c.dataset.n}</span> ${dots(sv)}</div><div class="say">${say}</div></div></div>`;
    }).join('');
    stage.appendChild(list);
    list.addEventListener('click', e => {
      e.stopPropagation(); const r = e.target.closest('.row'); if (!r) return;
      const c = parch.querySelector(`.clause[data-n="${r.dataset.n}"]`);
      setTop(H() / 2 - c.offsetTop - c.offsetHeight / 2); c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
    });

    const btn = stage.querySelector('.btn');
    btn.addEventListener('click', e => {
      e.stopPropagation(); close(); lights = !lights; stage.classList.toggle('lights', lights);
      btn.lastChild.textContent = lights ? 'LIGHTS OFF' : 'LIGHTS ON'; list.style.display = lights ? 'block' : 'none';
      traps.forEach(c => c.classList.remove('lit')); ctx.clearRect(0, 0, W(), H());
    });

    function ghostImg(c) {
      const d = devicePixelRatio || 1, cv = document.createElement('canvas'); cv.width = 700 * d; cv.height = 660 * d;
      const x = cv.getContext('2d'); x.scale(d, d);
      Ghost.draw(x, { x: 200, y: 160, w: 300, h: 370, shape: c.dataset.trap === 'money' ? 'leech' : 'sheet', lean: -0.06, text: byN(c.dataset.n).t, size: 11, seed: 20 + +c.dataset.n });
      return cv;
    }
    function open(c) {
      const src = [...c.querySelectorAll('.ch')].filter(ch => ch.textContent.trim() && Math.random() < 0.4);
      src.forEach(ch => ch.classList.add('gone'));
      reveal = { c, img: ghostImg(c), src, t0: performance.now() }; caught.add(c.dataset.n); hud();
      const [n, sv, say] = GH[c.dataset.n], lc = byN(c.dataset.n), p = document.createElement('div'); p.className = 'panel';
      p.innerHTML = `<div class="ptag"><span class="gname">${n}</span><span class="gtype">${TYPE[c.dataset.trap]}</span></div>
        <div class="sev">Strength ${dots(sv)} <b>${['', 'Weak', 'Medium', 'Strong'][sv]}</b></div>
        <div class="says">\u201c${say}\u201d</div><div class="lbl">The clause, word for word</div>
        <div class="quote">\u201c${lc.t}\u201d</div><div class="verified">\u2713 Found verbatim in \u00a7${lc.n}</div>
        <div class="actions"><div class="exo">Exorcise</div><div class="next">Keep hunting \u2192</div></div>`;
      stage.appendChild(p); p.addEventListener('click', e => e.stopPropagation());
      p.querySelector('.next').onclick = close;
      p.querySelector('.exo').onclick = () => { if (!p.querySelector('.todo-note')) p.insertAdjacentHTML('beforeend', '<div class="verified todo-note" style="color:#cdbb92">(The Exorcise view is not in this mock yet.)</div>'); };
    }
    function close() {
      if (!reveal) return; reveal.src.forEach(ch => ch.classList.remove('gone'));
      reveal.c.classList.remove('lit'); reveal = null; stage.querySelector('.panel')?.remove(); hud();
    }
    const dist = c => { const b = c.querySelector('.body').getBoundingClientRect();
      return Math.hypot(Math.max(b.left - lx, 0, lx - b.right), Math.max(b.top - ly, 0, ly - b.bottom)); };
    stage.addEventListener('click', () => {
      if (lights) return; if (reveal) return close();
      const c = traps.filter(c => !caught.has(c.dataset.n) && dist(c) < 70).sort((a, b) => dist(a) - dist(b))[0]; if (c) open(c);
    });

    function frame(t) {
      ctx.clearRect(0, 0, W(), H());
      if (!lights) {
        s.setLight(lx, ly);
        traps.forEach(c => {
          if (reveal) { c.classList.toggle('lit', reveal.c === c); return; }
          if (caught.has(c.dataset.n)) { c.classList.remove('lit'); return; }
          const b = c.querySelector('.body').getBoundingClientRect();
          const dx = Math.max(b.left - lx, 0, lx - b.right), dy = Math.max(b.top - ly, 0, ly - b.bottom);
          c.classList.toggle('lit', Math.hypot(dx, dy) < 70);
        });
        traps.filter(c => c.classList.contains('lit')).forEach((c, i) => {
          const r = c.querySelector('.body').getBoundingClientRect();
          Ghost.mist(ctx, { x: r.left - 30, y: r.top - 20, w: r.width + 60, h: r.height }, 110, 3 + Math.floor(t / 140) + i * 7, 170);
        });
      }
      if (reveal) {
        const b = reveal.c.querySelector('.body').getBoundingClientRect(), k = Math.min(1, (t - reveal.t0) / 900);
        const cx = b.left + b.width * 0.55, gy = b.top - 420 + (1 - k) * 120 + Math.sin(t / 600) * 6;
        ctx.save(); ctx.globalAlpha = k; ctx.drawImage(reveal.img, cx - 350, gy - 120, 700, 660); ctx.restore();
        const srcs = reveal.src.map(ch => { const r = ch.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, ch: ch.textContent }; });
        Ghost.stream(ctx, srcs, cx, gy + 400, 220, Math.floor(t / 90));
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  return { start };
})();

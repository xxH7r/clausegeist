window.Desk = (() => {
  const W = () => innerWidth, H = () => innerHeight;
  const R = Ghost.rng(42);

  function canvas(host) {
    const c = document.createElement('canvas'), d = devicePixelRatio || 1;
    c.className = 'fx'; c.width = W() * d; c.height = H() * d; host.appendChild(c);
    const ctx = c.getContext('2d'); ctx.scale(d, d); return { c, ctx };
  }

  function lightCss(x, y, r) {
    return `radial-gradient(circle at ${x}px ${y}px, rgba(10,7,9,0) 0, rgba(10,7,9,.1) ${r * .42}px, rgba(6,4,7,.8) ${r * .9}px, rgba(3,2,4,.958) ${r * 1.4}px)`;
  }
  function warmCss(x, y, r) {
    return `radial-gradient(circle at ${x}px ${y}px, rgba(255,198,120,.42) 0, rgba(255,198,120,.12) ${r * .6}px, rgba(255,198,120,0) ${r}px)`;
  }

  function jitter(cl) {
    cl.querySelectorAll('.ch').forEach(s => {
      const j = () => ((R() - 0.5) * 2.6).toFixed(2) + 'px';
      s.style.cssText = `--x1:${j()};--y1:${j()};--x2:${j()};--y2:${j()};--d:-${(R() * .3).toFixed(2)}s`;
    });
  }

  function hud(stage, caught, total) {
    const h = document.createElement('div'); h.className = 'hud';
    let row = ''; for (let i = 0; i < total; i++) row += Ghost.icon(i < caught);
    h.innerHTML = `<div class="logo">HAUNTED CONTRACT</div>
      <div class="count"><div class="pill">${total} ghosts hide in this lease</div><div class="ghostrow">${row}<span>&nbsp;${caught} / ${total} CAUGHT</span></div></div>
      <div class="btn"><svg width="14" height="16" viewBox="0 0 14 16"><path d="M7 1a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9zM5 14h4" fill="none" stroke="#cdbb92" stroke-width="1.3"/></svg>LIGHTS ON</div>`;
    stage.appendChild(h);
    const f = document.createElement('div'); f.className = 'foot';
    f.textContent = 'Not legal advice \u00b7 A flashlight for the fine print'; stage.appendChild(f);
  }

  function track(stage, parch, caughtNs, nearN) {
    const t = document.createElement('div'); t.className = 'track'; stage.appendChild(t);
    const ph = parch.offsetHeight, th = t.offsetHeight;
    parch.querySelectorAll('.clause[data-trap]').forEach(cl => {
      const s = document.createElement('div'); s.className = 'spot';
      s.style.top = (cl.offsetTop / ph * th - 10) + 'px';
      if (caughtNs.includes(cl.dataset.n)) { s.classList.add('caught'); s.innerHTML = Ghost.icon(true); }
      if (cl.dataset.n === nearN) s.classList.add('near');
      t.appendChild(s);
    });
  }

  // Shared scene: parchment + darkness + flashlight + HUD.
  function scene(o) {
    const stage = document.getElementById('stage');
    const parch = renderParchment(stage, { size: 17, width: 720, pad: 68 });
    parch.style.left = (o.left != null ? o.left : (W() - 720) / 2) + 'px';
    const cl = parch.querySelector(`.clause[data-n="${o.focus}"]`);
    parch.style.top = (o.focusY - cl.offsetTop - cl.offsetHeight / 2) + 'px';
    parch.querySelectorAll('.clause[data-trap]').forEach(jitter);
    const dark = document.createElement('div'), warm = document.createElement('div');
    dark.className = warm.className = 'layer'; warm.style.mixBlendMode = 'overlay';
    stage.append(warm, dark);
    const fx = canvas(stage);
    hud(stage, o.caught, 9); track(stage, parch, o.caughtNs, o.focus);
    const setLight = (x, y) => { dark.style.background = lightCss(x, y, o.r); warm.style.background = warmCss(x, y, o.r); };
    return { stage, parch, cl, fx, setLight, dark, warm };
  }

  function litCheck(parch, x, y, r) {
    parch.querySelectorAll('.clause[data-trap]').forEach(c => {
      const b = c.querySelector('.body').getBoundingClientRect();
      const dx = Math.max(b.left - x, 0, x - b.right), dy = Math.max(b.top - y, 0, y - b.bottom);
      c.classList.toggle('lit', Math.hypot(dx, dy) < r * 0.25);
    });
  }

  function frame1() {
    const isStatic = new URLSearchParams(location.search).has('static');
    const s = scene({ left: isStatic ? null : 150, focus: '4', focusY: H() * 0.56, r: 300, caught: 2, caughtNs: ['2', '3'] });
    if (!isStatic) return Live.start(s);
    const b = s.cl.querySelector('.body').getBoundingClientRect();
    let lx = b.left + b.width * 0.55, ly = b.top + b.height * 0.5;
    const draw = (t) => {
      s.setLight(lx, ly); litCheck(s.parch, lx, ly, 300);
      s.fx.ctx.clearRect(0, 0, W(), H());
      s.parch.querySelectorAll('.clause.lit .body').forEach((el, i) => {
        const r = el.getBoundingClientRect();
        Ghost.mist(s.fx.ctx, { x: r.left - 30, y: r.top - 20, w: r.width + 60, h: r.height }, 130, 3 + Math.floor(t / 140) + i, 170);
      });
    };
    draw(0);
    if (!new URLSearchParams(location.search).has('static')) {
      addEventListener('mousemove', e => { lx = e.clientX; ly = e.clientY; });
      const loop = t => { draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    }
  }

  function frame2() {
    const s = scene({ left: 120, focus: '4', focusY: H() * 0.7, r: 330, caught: 2, caughtNs: ['2', '3'] });
    s.cl.classList.add('lit');
    const ctx = s.fx.ctx, sources = [];
    s.cl.querySelectorAll('.ch').forEach(ch => {
      if (ch.textContent.trim() && R() < 0.42) {
        ch.classList.add('gone'); const r = ch.getBoundingClientRect();
        sources.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, ch: ch.textContent });
      }
    });
    const b = s.cl.querySelector('.body').getBoundingClientRect();
    s.setLight(b.left + b.width * 0.62, b.top + b.height * 0.2);
    Ghost.mist(ctx, { x: b.left - 20, y: b.top - 30, w: b.width + 40, h: b.height }, 60, 8, 140);
    const g = { x: b.left + b.width * 0.47, y: b.top - 420, w: 300, h: 370, shape: 'leech', lean: -0.08, text: LEASE.clauses[3].t, size: 11, seed: 21 };
    Ghost.stream(ctx, sources, g.x + g.w * 0.5, g.y + g.h * 0.93, g.w * 0.75, 4);
    const { M } = Ghost.draw(ctx, g);
    const [mx, my] = M(0.62, 0.48), px = 1012, py = 330;
    const wisp = ctx.createLinearGradient(mx, my, px, py);
    wisp.addColorStop(0, 'rgba(200,240,225,0)'); wisp.addColorStop(1, 'rgba(200,240,225,.35)');
    ctx.strokeStyle = wisp; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(mx + 20, my);
    ctx.quadraticCurveTo(mx + 120, my - 90, px, py); ctx.stroke();
    panel(s.stage);
  }

  function panel(stage) {
    const p = document.createElement('div'); p.className = 'panel';
    p.innerHTML = `<div class="ptag"><span class="gname">The Leech</span><span class="gtype">Money flowing out</span></div>
      <div class="sev">Strength <i class="on"></i><i class="on"></i><i class="on"></i> <b>Strong</b></div>
      <div class="says">\u201cMove out, and you\u2019ll never see your $4,300 deposit again.\u201d</div>
      <div class="lbl">The clause, word for word</div>
      <div class="quote">\u201c\u2026the Security Deposit is <u>non-refundable</u> and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, <u>regardless of the condition of the Premises</u>.\u201d</div>
      <div class="verified">\u2713 Found verbatim in \u00a74</div>
      <div class="actions"><div class="exo">Exorcise</div><div class="next">Keep hunting \u2192</div></div>`;
    stage.appendChild(p);
  }
  return { frame1, frame2, scene, canvas, lightCss, warmCss, jitter };
})();

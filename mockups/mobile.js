window.Mobile = (() => {
  const PW = 390, PH = 844, BEAM = 330;
  const css = `
  .phone { position: absolute; top: 96px; width: ${PW}px; height: ${PH}px; border-radius: 52px; overflow: hidden; transform: scale(.92); transform-origin: top center;
    box-shadow: 0 0 0 11px #121113, 0 0 0 12px #2a2729, 0 40px 90px rgba(0,0,0,.8); background: #050407; }
  .cap { position: absolute; top: 26px; width: 520px; text-align: center; color: #cdbb92; font: 15px/1.6 'Microsoft YaHei', sans-serif; }
  .cap b { font-family: 'Cinzel', serif; color: #e6d9b8; margin-right: 6px; }
  .sbar { position: absolute; top: 14px; left: 34px; right: 30px; display: flex; justify-content: space-between; color: #d8ccb0; font: 600 15px -apple-system, 'Segoe UI', sans-serif; z-index: 30; }
  .mhud { position: absolute; top: 52px; left: 18px; right: 18px; display: flex; justify-content: space-between; align-items: center; z-index: 30; color: #cdbb92; font-family: 'Cinzel', serif; }
  .mhud .pill { font-size: 15px; } .mhud .row { display: flex; gap: 4px; margin-top: 4px; } .mhud .row svg { width: 11px; height: 13px; }
  .mhud .bulb { width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(205,187,146,.42); display: grid; place-items: center; background: rgba(18,14,10,.7); }
  .hint { position: absolute; z-index: 30; left: 50%; transform: translateX(-50%); padding: 7px 14px; border-radius: 999px; white-space: nowrap;
    background: rgba(12,10,8,.75); border: 1px solid rgba(205,187,146,.35); color: #e6d9b8; font: italic 14px 'IM Fell English', serif; }
  .tap { position: absolute; z-index: 30; width: 44px; height: 44px; border-radius: 50%; border: 2px solid rgba(255,240,210,.7);
    box-shadow: 0 0 0 10px rgba(255,240,210,.12), 0 0 0 22px rgba(255,240,210,.06); }
  .sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 30; padding: 14px 22px 34px; border-radius: 26px 26px 0 0;
    background: linear-gradient(180deg, rgba(18,22,20,.97), rgba(9,10,10,.98)); border-top: 1px solid rgba(200,235,220,.2);
    box-shadow: 0 -20px 60px rgba(0,0,0,.6), 0 -1px 30px rgba(150,220,200,.08); color: #dfe9e2; font-family: 'IM Fell English', serif; }
  .grab { width: 38px; height: 4px; border-radius: 2px; background: rgba(223,233,226,.3); margin: 0 auto 14px; }
  .sheet .says { font-size: 22px; margin: 12px 0 14px; } .sheet .quote { font-size: 13px; padding: 10px 12px; }
  .sheet .exo { padding: 11px 22px; font-size: 12px; } .sheet .actions { margin-top: 16px; }`;

  function phone(stage, left, opts) {
    const ph = document.createElement('div'); ph.className = 'phone'; ph.style.left = left + 'px'; stage.appendChild(ph);
    const parch = renderParchment(ph, { size: 14.5, width: PW, pad: 26 });
    parch.style.left = '0px';
    const cl = parch.querySelector(`.clause[data-n="${opts.focus}"]`);
    parch.style.top = (opts.clauseY - cl.offsetTop - cl.offsetHeight / 2) + 'px';
    Desk.jitter(cl); cl.classList.add('lit');
    const warm = document.createElement('div'), dark = document.createElement('div');
    warm.className = dark.className = 'layer'; warm.style.mixBlendMode = 'overlay';
    dark.style.background = `radial-gradient(ellipse 330px 210px at 195px ${opts.beam}px, rgba(10,7,9,0) 0, rgba(10,7,9,.12) 38%, rgba(6,4,7,.82) 78%, rgba(3,2,4,.96) 118%)`;
    warm.style.background = `radial-gradient(ellipse 260px 160px at 195px ${opts.beam}px, rgba(255,198,120,.42) 0, rgba(255,198,120,0) 100%)`;
    ph.append(warm, dark);
    const c = document.createElement('canvas'), d = devicePixelRatio || 1; c.className = 'fx'; c.width = PW * d; c.height = PH * d; ph.appendChild(c);
    const ctx = c.getContext('2d'); ctx.scale(d, d);
    let row = ''; for (let i = 0; i < 9; i++) row += Ghost.icon(i < 2);
    ph.insertAdjacentHTML('beforeend', `<div class="sbar"><span>9:41</span><span>\u2022\u2022\u2022 \u25ae</span></div>
      <div class="mhud"><div><div class="pill">9 ghosts \u00b7 2 caught</div><div class="row">${row}</div></div>
      <div class="bulb"><svg width="14" height="16" viewBox="0 0 14 16"><path d="M7 1a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9zM5 14h4" fill="none" stroke="#cdbb92" stroke-width="1.3"/></svg></div></div>`);
    const pr = ph.getBoundingClientRect(), k = pr.width / PW;
    const b = cl.querySelector('.body').getBoundingClientRect();
    const box = { x: (b.left - pr.left) / k, y: (b.top - pr.top) / k, w: b.width / k, h: b.height / k };
    return { ph, cl, ctx, box, pr, k };
  }

  function frame() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const stage = document.getElementById('stage'), gap = 120, L1 = innerWidth / 2 - PW - gap / 2, L2 = innerWidth / 2 + gap / 2;
    stage.insertAdjacentHTML('beforeend', `<div class="cap" style="left:${L1 + PW / 2 - 260}px"><b>1</b>\u4e0a\u4e0b\u6ed1\u52a8\u5408\u540c\uff0c\u5149\u675f\u56fa\u5b9a\u5728\u5c4f\u5e55\u4e2d\u4e0a\u90e8\u3002<br>\u7167\u5230\u7684\u5751\u4f1a\u53d1\u6296\u3001\u5192\u9ed1\u96fe\u3002</div>
      <div class="cap" style="left:${L2 + PW / 2 - 260}px"><b>2</b>\u70b9\u4e00\u4e0b\u53d1\u6296\u7684\u6bb5\u843d\uff0c\u9b3c\u73b0\u5f62\u3002<br>\u8bf4\u660e\u4ece\u5e95\u90e8\u5f39\u51fa\uff0c\u5355\u624b\u5c31\u80fd\u70b9\u300c\u9a71\u9b54\u300d\u3002</div>`);

    const a = phone(stage, L1, { focus: '2', clauseY: BEAM, beam: BEAM });
    Ghost.mist(a.ctx, { x: a.box.x - 10, y: a.box.y - 10, w: a.box.w + 20, h: a.box.h }, 90, 12, 120);
    a.ph.insertAdjacentHTML('beforeend', `<div class="tap" style="left:${a.box.x + a.box.w * 0.62 - 22}px;top:${a.box.y + a.box.h * 0.55 - 22}px"></div>
      <div class="hint" style="top:${a.box.y + a.box.h + 34}px">Tap the trembling clause</div>
      <div class="hint" style="bottom:40px">\u2195 Swipe to sweep the light</div>`);

    const b = phone(stage, L2, { focus: '2', clauseY: 400, beam: 330 });
    const R = Ghost.rng(77);
    b.cl.querySelectorAll('.ch').forEach(ch => { if (ch.textContent.trim() && R() < 0.3) ch.classList.add('gone'); });
    Ghost.mist(b.ctx, { x: b.box.x - 10, y: b.box.y - 10, w: b.box.w + 20, h: b.box.h }, 70, 15, 120);
    const g = { x: 110, y: 112, w: 170, h: 215, shape: 'sheet', lean: 0.04, text: LEASE.clauses[1].t, size: 8.5, seed: 31 };
    Ghost.draw(b.ctx, g);
    Ghost.chain(b.ctx, b.box.x - 18, b.box.y + 4, b.box.x + b.box.w + 18, b.box.y + b.box.h - 4, 3);
    Ghost.chain(b.ctx, b.box.x - 18, b.box.y + b.box.h - 4, b.box.x + b.box.w + 18, b.box.y + 4, 4);
    b.ph.insertAdjacentHTML('beforeend', `<div class="sheet"><div class="grab"></div>
      <div class="ptag"><span class="gname">The Chain Wraith</span><span class="gtype">Locks you in</span></div>
      <div class="sev">Strength <i class="on"></i><i class="on"></i><i></i> <b>Medium</b></div>
      <div class="says">\u201cForget to warn them 90 days early, and you\u2019re stuck for another full year.\u201d</div>
      <div class="quote">\u201c\u2026shall <u>automatically renew</u> for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal <u>no less than ninety (90) days</u> prior\u2026\u201d</div>
      <div class="verified">\u2713 Found verbatim in \u00a72</div>
      <div class="actions"><div class="exo">Exorcise</div><div class="next">Next ghost \u2192</div></div></div>`);
  }
  return { frame };
})();

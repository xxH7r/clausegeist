window.Report = (() => {
  const css = `
  #stage { cursor: default; background: radial-gradient(ellipse at 50% 28%, #15110f 0%, #070608 55%, #030304 100%); }
  .rep { position: absolute; inset: 46px; border: 1px solid rgba(205,187,146,.25); border-radius: 6px; text-align: center; color: #e6d9b8;
    font-family: 'IM Fell English', serif; box-shadow: inset 0 0 120px rgba(0,0,0,.6); }
  .rep .brand { margin-top: 44px; font-family: 'Cinzel', serif; letter-spacing: .4em; font-size: 15px; color: rgba(205,187,146,.75); }
  .rep .ttl { margin-top: 26px; font-family: 'Cinzel', serif; font-weight: 700; letter-spacing: .3em; font-size: 22px; color: #cdbb92; }
  .score { margin-top: -6px; font-size: 250px; line-height: 1; color: #eef6f0; text-shadow: 0 0 40px rgba(170,235,210,.45), 0 0 120px rgba(170,235,210,.18); }
  .score small { font-size: 48px; color: rgba(223,233,226,.5); text-shadow: none; margin-left: 6px; }
  .verdict { margin-top: -8px; font-style: italic; font-size: 40px; color: #e0664e; text-shadow: 0 0 24px rgba(224,102,78,.45); }
  .of { margin-top: 10px; font-size: 19px; font-style: italic; color: rgba(230,217,184,.6); }
  .div { width: 70%; height: 1px; margin: 34px auto 26px; background: linear-gradient(90deg, transparent, rgba(205,187,146,.4), transparent); }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px 0; padding: 0 40px; }
  .cell canvas { width: 180px; height: 128px; display: block; margin: 0 auto; }
  .cell .nm { font-family: 'Cinzel', serif; font-size: 13px; letter-spacing: .14em; color: #e6efe6; text-transform: uppercase; }
  .cell .nm em { font-style: normal; color: #e0664e; margin-left: 4px; }
  .cell .ty { font-size: 14px; font-style: italic; color: rgba(205,187,146,.7); margin-top: 2px; }
  .cell.none { opacity: .32; }
  .math { margin-top: 22px; font-size: 16px; color: rgba(223,233,226,.55); font-style: italic; letter-spacing: .02em; }
  .todo { text-align: left; width: 78%; margin: 18px auto 0; }
  .todo h4 { font-family: 'Cinzel', serif; letter-spacing: .3em; font-size: 14px; color: #cdbb92; margin: 0 0 12px; text-align: center; }
  .todo div { font-size: 22px; line-height: 1.35; margin: 10px 0; color: #efe5cc; display: flex; gap: 16px; }
  .todo div b { font-family: 'Cinzel', serif; color: #e7c070; min-width: 34px; font-size: 18px; padding-top: 3px; }
  .todo div span.s { color: rgba(205,187,146,.55); font-size: 16px; font-style: italic; margin-left: 6px; }
  .rfoot { position: absolute; bottom: 30px; left: 0; right: 0; font-size: 17px; color: rgba(230,217,184,.6); font-style: italic; }
  .rfoot b { font-family: 'Cinzel', serif; font-style: normal; letter-spacing: .12em; color: #e7c070; font-size: 15px; }`;

  const G = [
    ['The Leech', 2, 'Money flowing out', 'leech', 3], ['Chain Wraith', 1, 'Locks you in', 'sheet', 1],
    ['Shapeshifter', 1, 'Changes the rules', 'sheet', 5], ['Night Hag', 2, 'Dumps risk on you', 'sheet', 4],
    ['Soul Collector', 1, 'Takes your rights', 'sheet', 9], ['Hanging Judge', 1, 'Rigs the dispute', 'sheet', 8],
    ['Midnight Clock', 0, 'Hidden deadline', 'sheet', 1], ['The Fog', 1, 'Vague on purpose', 'sheet', 6]
  ];

  function frame() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const stage = document.getElementById('stage');
    const cells = G.map(([n, c, t], i) => `<div class="cell${c ? '' : ' none'}"><canvas data-i="${i}"></canvas><div class="nm">${n}${c ? `<em>\u00d7${c}</em>` : ''}</div><div class="ty">${c ? t : 'not found'}</div></div>`).join('');
    stage.insertAdjacentHTML('beforeend', `<div class="rep">
      <div class="brand">HAUNTED CONTRACT</div><div class="ttl">HAUNTING INDEX</div>
      <div class="score">79<small>/100</small></div><div class="verdict">Severely haunted</div>
      <div class="of">Residential Lease \u00b7 Maple Court Apartments \u00b7 9 ghosts caught</div>
      <div class="div"></div><div class="grid">${cells}</div>
      <div class="math">3 strong \u00d7 15 &nbsp;+&nbsp; 4 medium \u00d7 7 &nbsp;+&nbsp; 2 weak \u00d7 3 &nbsp;=&nbsp; 79</div>
      <div class="div" style="margin:26px auto 22px"></div>
      <div class="todo"><h4>BEFORE YOU SIGN</h4>
        <div><b>I</b><span>Ask for the deposit back, minus documented damage.<span class="s">\u00a74</span></span></div>
        <div><b>II</b><span>Strike the waiver of the landlord\u2019s own negligence.<span class="s">\u00a78</span></span></div>
        <div><b>III</b><span>Cut the 90-day renewal notice to 30, or set a reminder today.<span class="s">\u00a72</span></span></div></div>
      <div class="rfoot">Hunt the ghosts in your own contract \u00b7 <b>haunted-contract.vercel.app</b> \u00b7 Not legal advice</div></div>`);
    stage.querySelectorAll('canvas[data-i]').forEach(c => {
      const [, cnt, , shape, ci] = G[+c.dataset.i], d = devicePixelRatio || 1;
      c.width = 180 * d; c.height = 128 * d; const ctx = c.getContext('2d'); ctx.scale(d, d);
      if (!cnt) ctx.filter = 'grayscale(1)';
      Ghost.draw(ctx, { x: 48, y: 8, w: 84, h: 110, shape, lean: 0, text: LEASE.clauses[ci].t, size: 6, lh: 6.2, seed: 50 + ci });
    });
  }
  return { frame };
})();

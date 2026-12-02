document.fonts.ready.then(() => {
  const s = document.getElementById('s'), R = Fig.rng(13), d = devicePixelRatio || 1;
  const doc = document.createElement('div'); doc.className = 'doc';
  doc.innerHTML = `<div class="h1">RESIDENTIAL LEASE AGREEMENT</div><div class="h2">${LEASE.sub}</div>` + LEASE.clauses.map(c =>
    `<div class="cl" data-n="${c.n}"><b>${c.n}. ${c.h.toUpperCase()}.</b>${c.t}</div>`).join('');
  s.appendChild(doc);
  const cl = doc.querySelector('[data-n="4"]'), FY = 420;
  doc.style.top = (FY - cl.offsetTop - cl.offsetHeight / 2) + 'px';

  // tape glitch on the trap clause: colour split + torn horizontal strips
  cl.classList.add('glitch');
  [[18, 58, 16], [57, 22, -11], [80, 4, 7]].forEach(([t, b, dx]) => {
    const c = cl.cloneNode(true); c.className = 'cl copy';
    c.style.cssText = `top:${cl.offsetTop}px;clip-path:inset(${t}% 0 ${b}% 0);transform:translateX(${dx}px);background:#ebe8df`;
    doc.appendChild(c);
  });

  const r4 = cl.getBoundingClientRect(), LX = r4.left + r4.width * 0.5, LY = FY + 10;
  const dark = document.createElement('div'); dark.className = 'dark';
  dark.style.background = `radial-gradient(ellipse 420px 360px at ${LX}px ${LY}px, rgba(0,0,0,0) 0, rgba(0,0,0,.2) 45%, rgba(0,0,0,.9) 82%, rgba(0,0,0,.975) 130%)`;
  const bloom = document.createElement('div'); bloom.className = 'bloom';
  bloom.style.background = `radial-gradient(ellipse 300px 230px at ${LX}px ${LY}px, rgba(255,250,232,.5) 0, rgba(255,250,232,.14) 50%, rgba(255,250,232,0) 100%)`;
  s.append(dark, bloom);

  // the figure, standing at the edge of the light, made of the clause's letters
  const off = document.createElement('canvas'); off.width = 1440 * d; off.height = 900 * d;
  const o = off.getContext('2d'); o.scale(d, d);
  const F = { x: 985, y: 110, w: 225, h: 540 }, { p, eyes } = Fig.human(F.x, F.y, F.w, F.h);
  eyes.forEach(e => { e.rx *= 1.3; e.ry *= 1.5; });
  o.shadowColor = 'rgba(255,255,255,.7)'; o.shadowBlur = 7;
  Fig.fill(o, p, eyes, { text: LEASE.clauses[3].t, size: 8.4, font: "'Tinos', serif", color: '238,242,236', seed: 9,
    box: { x: F.x, y: F.y, w: F.w, h: F.h },
    alpha: (v, inside, r) => (0.5 + inside * 0.12) * (0.6 + r * 0.4) * (v < 0.17 ? 1.4 : 1) * (v > 0.55 ? Math.max(0, 1 - (v - 0.55) / 0.42) : 1) });
  const tint = col => { const t = document.createElement('canvas'); t.width = off.width; t.height = off.height; const x = t.getContext('2d');
    x.drawImage(off, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, t.width, t.height); return t; };

  const fx = Fig.layer(s, 6);
  fx.globalCompositeOperation = 'lighter';
  fx.globalAlpha = 0.55; fx.drawImage(tint('#ff0040'), -5, 0, 1440, 900); fx.drawImage(tint('#00e5ff'), 5, 0, 1440, 900);
  fx.globalAlpha = 1; fx.globalCompositeOperation = 'source-over';
  for (let y = 0; y < 900;) {
    const h = 4 + Math.floor(R() * 26), dx = R() < 0.28 ? (R() - 0.5) * 60 : 0;
    fx.drawImage(off, 0, y * d, 1440 * d, h * d, dx, y, 1440, h); y += h;
  }
  // tracking band + stray streaks
  for (let i = 0; i < 70; i++) {
    const band = i < 50, y = band ? 612 + R() * 22 : R() * 900, x = R() * 1440, w = 20 + R() * (band ? 380 : 160);
    fx.fillStyle = `rgba(255,255,255,${(band ? 0.15 : 0.05) + R() * 0.35})`; fx.fillRect(x, y, w, 1 + R() * 1.5);
  }

  const nz = Fig.layer(s, 7), img = nz.createImageData(1440 * d, 900 * d);
  for (let i = 0; i < img.data.length; i += 4) { const g = R() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = g; img.data[i + 3] = 26; }
  nz.putImageData(img, 0, 0);

  s.insertAdjacentHTML('beforeend', `<div class="scan"></div><div class="vig"></div>
    <div class="osd" style="left:64px;top:52px"><span class="rec">\u25cf</span> REC<div class="small" style="margin-top:6px">SP</div></div>
    <div class="osd" style="right:70px;top:52px;text-align:right">GHOSTS 3/9<span class="bat"><i></i></span><div class="small" style="margin-top:6px">[L] LIGHTS</div></div>
    <div class="osd small" style="left:64px;bottom:80px">NOT LEGAL ADVICE</div>
    <div class="osd" style="left:64px;bottom:44px">00:03:14:22</div>
    <div class="osd" style="right:70px;bottom:44px;text-align:right"><span class="small">11:47 PM</span><br>NOV.15 2026</div>
    <div class="cap"><div class="lab">\u25b6 THE LEECH \u00b7 \u00a74 \u00b7 FOUND WORD FOR WORD</div>
      <div class="line">MOVE OUT, AND YOU\u2019LL NEVER SEE YOUR $4,300 DEPOSIT AGAIN.</div></div>
    <div class="menu"><span class="sel">\u25b6 EXORCISE</span><span>KEEP HUNTING</span></div>`);
});

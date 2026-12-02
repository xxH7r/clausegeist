document.fonts.ready.then(() => {
  const s = document.getElementById('s'), R = Fig.rng(7);
  const c4 = LEASE.clauses[3], U = ['non-refundable', 'regardless of the condition of the Premises'];
  const spans = c4.t.split('').map(ch => `<span class="ch">${ch}</span>`);
  for (const w of U) { const i = c4.t.indexOf(w); for (let j = i; j < i + w.length; j++) spans[j] = spans[j].replace('class="ch"', 'class="ch u"'); }
  const doc = document.createElement('div'); doc.className = 'doc';
  doc.innerHTML = `<div class="h1">RESIDENTIAL LEASE AGREEMENT</div><div class="h2">${LEASE.sub}</div>` + LEASE.clauses.map(c =>
    `<div class="cl" data-n="${c.n}"><div class="t"><span>${c.n.padStart(2, '0')}</span>${c.h}</div><div class="b">${c.n === '4' ? spans.join('') : c.t}</div></div>`).join('');
  s.appendChild(doc);
  const cl = doc.querySelector('[data-n="4"]'), FY = 590;
  doc.style.top = (FY - cl.offsetTop - cl.offsetHeight / 2) + 'px';

  // the trap clause: letters slip off their baseline, some leave an afterimage
  const chs = [...cl.querySelectorAll('.b .ch')];
  chs.forEach(ch => {
    if (!ch.textContent.trim()) return;
    const v = R();
    if (v < 0.35) ch.style.top = ((R() - 0.5) * 3.2).toFixed(1) + 'px';
    if (v > 0.93) ch.style.textShadow = `${(2 + R() * 3).toFixed(1)}px ${(-1 - R() * 3).toFixed(1)}px 0 rgba(28,28,30,.22)`;
  });

  const under = Fig.layer(s, 2), over = Fig.layer(s, 5);
  // ink leaking down from letters
  chs.filter(ch => ch.textContent.trim() && R() < 0.05).forEach(ch => {
    const r = ch.getBoundingClientRect(), x = r.left + r.width / 2 + (R() - 0.5) * 3, y0 = r.bottom - 6, L = 10 + R() ** 1.6 * 46, w = 2 + R() * 1.6;
    under.fillStyle = 'rgba(14,11,11,.92)';
    under.beginPath(); under.moveTo(x - w, y0);
    under.quadraticCurveTo(x - w * 0.25, y0 + L * 0.3, x - w * 0.3, y0 + L);
    under.lineTo(x + w * 0.3, y0 + L); under.quadraticCurveTo(x + w * 0.25, y0 + L * 0.3, x + w, y0); under.fill();
    under.beginPath(); under.ellipse(x, y0 + L + w * 0.4, w * 0.75, w * 1.05, 0, 0, 7); under.fill();
  });

  // the figure: stands inside the light, made of the clause's own letters, feet dissolving into the clause
  const b = cl.querySelector('.b').getBoundingClientRect();
  const F = { x: 575, y: FY - 405, w: 235, h: 410 }, { p, eyes } = Fig.human(F.x, F.y, F.w, F.h);
  under.save(); under.filter = 'blur(6px)'; under.fillStyle = 'rgba(241,239,234,1)'; under.fill(p); under.restore();
  Fig.fill(under, p, eyes, { text: c4.t, size: 7.6, font: "'Source Serif 4', serif", color: '12,12,14', seed: 3,
    box: { x: F.x, y: F.y, w: F.w, h: F.h },
    alpha: (v, inside, r) => (0.55 + inside * 0.12) * (0.65 + r * 0.35) * (v < 0.17 ? 1.6 : 1) * (v > 0.62 ? Math.max(0, 1 - (v - 0.62) / 0.36) : 1) });
  for (const e of eyes) { under.fillStyle = '#0c0c0e'; under.beginPath(); under.ellipse(e.cx, e.cy, e.rx * 0.9, e.ry * 0.75, 0, 0, 7); under.fill(); }

  // cold, hard-edged flashlight
  const LX = b.left + b.width * 0.6, LY = FY - 150;
  const dark = document.createElement('div'); dark.className = 'dark';
  dark.style.background = `radial-gradient(circle at ${LX}px ${LY}px, rgba(7,7,9,0) 0, rgba(7,7,9,0) 235px, rgba(7,7,9,.94) 300px, rgba(7,7,9,.975) 520px)`;
  s.appendChild(dark);

  // thin red line from the underlined words to the note
  const u0 = cl.querySelector('.u').getBoundingClientRect(), NY = 302;
  over.strokeStyle = '#ff2d3c'; over.lineWidth = 1; over.beginPath(); over.moveTo(u0.left, u0.bottom + 1);
  over.lineTo(960, u0.bottom + 1); over.lineTo(990, NY); over.lineTo(1000, NY); over.stroke();
  over.fillStyle = '#ff2d3c'; over.beginPath(); over.arc(u0.left, u0.bottom + 1, 2.5, 0, 7); over.fill();

  s.insertAdjacentHTML('beforeend', `
    <div class="top"><div>HAUNTED CONTRACT</div>
      <div class="cnt">GHOSTS 3 / 9<div class="ticks">${[...Array(9)].map((_, i) => `<i class="${i < 3 ? 'on' : ''}"></i>`).join('')}</div></div>
      <div>LIGHTS &nbsp;\u25cb</div></div>
    <div class="note"><div class="k">04 \u2014 THE LEECH</div>
      <div class="say">Move out, and you won\u2019t get a cent of your $4,300 deposit back.</div>
      <div class="meta">MONEY FLOWING OUT &nbsp;\u00b7&nbsp; STRONG &nbsp;\u00b7&nbsp; FOUND WORD FOR WORD IN \u00a74</div>
      <div class="q">\u201c\u2026the Security Deposit is non-refundable and shall be retained by Landlord \u2026 regardless of the condition of the Premises.\u201d</div>
      <div class="act"><div class="pill">EXORCISE</div><div class="nx">Keep hunting \u2192</div></div></div>
    <div class="foot">NOT LEGAL ADVICE</div>`);
});

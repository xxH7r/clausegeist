window.T = (() => {
  const TW = 780, TH = 480;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const C = n => LEASE.clauses.find(c => c.n === n);
  const PARAS = [
    { id: '3', head: '', text: 'after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.' },
    { id: '4', head: '4. SECURITY DEPOSIT.', text: C('4').t },
    { id: '5', head: '5. REPAIRS.', text: C('5').t },
    { id: '6', head: '6. COMMUNITY RULES.', text: C('6').t },
    { id: '7', head: '7. ENTRY.', text: C('7').t }
  ];

  function tile(cell) {
    const c = cell.querySelector('canvas'), d = devicePixelRatio || 1;
    c.width = TW * d; c.height = TH * d; c.style.width = TW + 'px'; c.style.height = TH + 'px';
    const ctx = c.getContext('2d'); ctx.scale(d, d); return { ctx, d, c };
  }

  // Lay out paragraphs as individual characters so ghosts can move them.
  function layout(ctx, x0 = 92, y0 = 58, w = 596, lh = 23, size = 16) {
    const out = []; let y = y0;
    for (const p of PARAS) {
      let x = x0;
      const words = [];
      if (p.head) p.head.split(' ').forEach(t => words.push({ t: t + ' ', bold: true }));
      p.text.split(' ').forEach(t => words.push({ t: t + ' ', bold: false }));
      for (const wd of words) {
        ctx.font = `${wd.bold ? 'bold ' : ''}${size}px Tinos`;
        const ww = ctx.measureText(wd.t.trimEnd()).width;
        if (x + ww > x0 + w) { x = x0; y += lh; }
        for (const ch of wd.t) { const cw = ctx.measureText(ch).width; out.push({ ch, x, y, bold: wd.bold, pid: p.id, size, a: 1, rot: 0 }); x += cw; }
      }
      y += lh + 11;
    }
    return out;
  }
  function draw(ctx, chars, color = '30,30,30') {
    for (const k of chars) {
      if (k.skip || !k.ch.trim()) continue;
      ctx.save(); ctx.globalAlpha = k.a; ctx.fillStyle = `rgb(${color})`; ctx.font = `${k.bold ? 'bold ' : ''}${k.s || k.size}px Tinos`;
      ctx.translate(k.x, k.y); if (k.rot) ctx.rotate(k.rot); ctx.fillText(k.ch, 0, 0); ctx.restore();
    }
  }
  const bbox = (chars, pid) => {
    const cs = chars.filter(k => k.pid === pid); const xs = cs.map(k => k.x), ys = cs.map(k => k.y);
    return { x: Math.min(...xs), y: Math.min(...ys) - 14, w: Math.max(...xs) - Math.min(...xs) + 8, h: Math.max(...ys) - Math.min(...ys) + 20 };
  };

  function paper(ctx, seed) {
    const r = rng(seed); ctx.fillStyle = '#ebe8df'; ctx.fillRect(0, 0, TW, TH);
    for (let i = 0; i < 1800; i++) { ctx.fillStyle = `rgba(90,80,60,${r() * 0.06})`; ctx.fillRect(r() * TW, r() * TH, 1 + r() * 2, 1 + r() * 2); }
  }
  function light(ctx, cx, cy) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 470);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.42, 'rgba(0,0,0,.08)'); g.addColorStop(0.72, 'rgba(0,0,0,.72)'); g.addColorStop(1, 'rgba(0,0,0,.96)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
  }

  // Camcorder pass: channel split, torn strips, scanlines, noise, on-screen text.
  function vhs(t, seed, caption) {
    const { ctx, d, c } = t, r = rng(seed), W = c.width, H = c.height;
    const img = ctx.getImageData(0, 0, W, H), src = new Uint8ClampedArray(img.data), sh = Math.round(3 * d);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; img.data[i] = src[(y * W + Math.min(W - 1, x + sh)) * 4]; img.data[i + 2] = src[(y * W + Math.max(0, x - sh)) * 4 + 2];
    }
    ctx.putImageData(img, 0, 0);
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; tmp.getContext('2d').drawImage(c, 0, 0);
    for (let k = 0; k < 7; k++) { const y = r() * TH, h = 2 + r() * 12, dx = (r() - 0.5) * 36; ctx.drawImage(tmp, 0, y * d, W, h * d, dx, y, TW, h); }
    ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 0; y < TH; y += 3) ctx.fillRect(0, y, TW, 1);
    for (let i = 0; i < 9000; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * 0.1})`; ctx.fillRect(r() * TW, r() * TH, 1, 1); }
    const by = TH * (0.68 + r() * 0.1);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.35})`; ctx.fillRect(r() * TW, by + r() * 14, 20 + r() * 260, 1 + r()); }
    const g = ctx.createRadialGradient(TW / 2, TH / 2, TH * 0.45, TW / 2, TH / 2, TW * 0.62);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
    ctx.font = '26px VT323'; ctx.textBaseline = 'alphabetic'; ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowOffsetX = ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#ff2a2a'; ctx.fillText('\u25cf', 26, 42); ctx.fillStyle = '#f4f4f0'; ctx.fillText('REC', 48, 42);
    ctx.fillText('00:03:14:22', 26, TH - 24);
    ctx.textAlign = 'right'; ctx.fillText('GHOSTS 3/9', TW - 26, 42); ctx.textAlign = 'center';
    ctx.font = '22px VT323'; const cw = ctx.measureText(caption).width;
    ctx.shadowColor = 'transparent'; ctx.fillStyle = 'rgba(0,0,0,.78)'; ctx.fillRect(TW / 2 - cw / 2 - 10, TH - 76, cw + 20, 28);
    ctx.fillStyle = '#fff'; ctx.fillText(caption, TW / 2, TH - 55); ctx.textAlign = 'left';
  }
  return { TW, TH, rng, tile, layout, draw, bbox, paper, light, vhs };
})();

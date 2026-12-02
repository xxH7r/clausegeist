// The lease sheet: text layout in sheet-local CSS px, plus the canvases the shader samples.
// All canvases share one geometry: the sheet rotated by A around its centre, padded, at scale k (device px per CSS px).
// paper  : premultiplied RGBA, the sheet and its ink (crisp: drawn at device resolution, sampled 1:1).
// mask   : opaque, R = active quote coverage, G = reading-order sweep 0..1, B = key-phrase underline (active ghost).
// shadow : opaque, R = soft drop shadow of the sheet on the desk.
window.Paper = (() => {
  const { C, rng } = L;
  // SW leaves a wide right margin (the haunted gutter) so every ghost's eye opens beside its clause, never in the text.
  const SW = 810, ML = 58, TW = 600, GUT = ML + TW + (SW - ML - TW) / 2; // gutter centre x (the haunted right margin)
  const FS = 17, LH = 27, PG = 13, A = -0.03, PAD = 46;
  const F_BODY = `${FS}px 'Libre Caslon Text'`, F_BOLD = `bold ${FS}px 'Libre Caslon Text'`;

  function layout() {
    const m = document.createElement('canvas').getContext('2d');
    const lines = [], clauses = {}; let y = 70;
    const title = { t: LEASE.title.toUpperCase(), y }; y += 30;
    const sub = { t: LEASE.sub, y }; y += 52;
    for (const c of LEASE.clauses) {
      const toks = [];
      (c.n + '. ' + c.h.toUpperCase() + '.').split(' ').forEach(w => toks.push({ w, b: true, s: -1 }));
      let pos = 0; for (const w of c.t.split(' ')) { toks.push({ w, b: false, s: pos }); pos += w.length + 1; }
      let x = ML; const words = [], first = y;
      for (const tk of toks) {
        m.font = tk.b ? F_BOLD : F_BODY;
        const ww = m.measureText(tk.w).width, sp = m.measureText(' ').width;
        if (x > ML && x + ww > ML + TW + 0.5) { x = ML; y += LH; }
        const wd = { w: tk.w, b: tk.b, s: tk.s, x, y, wpx: ww, font: m.font };
        words.push(wd); lines.push(wd); x += ww + sp;
      }
      clauses[c.n] = { n: c.n, words, top: first - FS, bottom: y + 6, first, last: y };
      y += LH + PG;
    }
    y += 22; const sign = { y }; y += 70;
    const SH = Math.ceil(y);
    // ranges of clause text -> per-line boxes (x0, x1, baseline)
    const boxes = (n, a, b) => {
      const out = [];
      for (const wd of clauses[n].words) {
        if (wd.s < 0) continue; const s = wd.s, e = s + wd.w.length; if (e <= a || s >= b) continue;
        m.font = wd.font;
        const x0 = wd.x + (a > s ? m.measureText(wd.w.slice(0, a - s)).width : 0);
        const x1 = wd.x + m.measureText(wd.w.slice(0, Math.min(b, e) - s)).width;
        const ln = out.find(o => o.y === wd.y);
        if (ln) { ln.x0 = Math.min(ln.x0, x0); ln.x1 = Math.max(ln.x1, x1); } else out.push({ x0, x1, y: wd.y });
      }
      return out.sort((p, q) => p.y - q.y);
    };
    const ghosts = {};
    for (const g of HC.ghosts) {
      const cl = clauses[g.n], t = LEASE.clauses.find(c => c.n === g.n).t;
      const quote = boxes(g.n, g.start, g.end);
      const keys = g.keys.map(k => { const i = t.indexOf(k, g.start); return i < 0 ? [] : boxes(g.n, i, i + k.length); }).flat();
      const qTop = quote[0].y - FS + 2, qBot = quote[quote.length - 1].y + 6;
      // Every eye opens in the gutter beside its clause; the clause text itself never moves (z = 0: no push).
      // §4 (THE LEECH) keeps a bigger eye than the others.
      const big = g.n === '4';
      const tear = { kind: 'margin', big, x: GUT, y: (qTop + qBot) / 2, hw: big ? 64 : 46, hmax: big ? 40 : 25, z: 0, lip: big ? 5 : 4, eyeR: big ? 48 : 31 };
      ghosts[g.n] = { quote, keys, qTop, qBot, hint: [GUT, cl.first - 6], tear, box: { x0: 0, x1: SW, y0: cl.top - 8, y1: cl.bottom + 8 } };
    }
    return { SW, SH, title, sub, sign, lines, clauses, ghosts };
  }

  function sheetPath(SH) { return L.wobblePoly([[0, 0], [SW, 0], [SW, SH], [0, SH]], 3.2, 3); }

  // Geometry shared by all canvases: texture px <-> sheet-local CSS px.
  function geometry(SH, k) {
    const c = Math.cos(A), s = Math.sin(A), hw = (Math.abs(c) * SW + Math.abs(s) * SH) / 2 + PAD, hh = (Math.abs(s) * SW + Math.abs(c) * SH) / 2 + PAD;
    const texW = Math.ceil(hw * 2 * k), texH = Math.ceil(hh * 2 * k);
    return { k, A, texW, texH, texC: [texW / 2, texH / 2], sheetC: [SW / 2, SH / 2] };
  }
  function prep(ctx, G, scale) { // draw in sheet-local CSS px on a canvas of scale `scale` relative to the texture
    const k = G.k * scale; ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.translate(G.texC[0] * scale, G.texC[1] * scale); ctx.scale(k, k); ctx.rotate(A); ctx.translate(-G.sheetC[0], -G.sheetC[1]);
  }

  function drawPaper(cv, Lay, G, caught) {
    cv.width = G.texW; cv.height = G.texH;
    const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, cv.width, cv.height); prep(ctx, G, 1);
    const sheet = sheetPath(Lay.SH);
    ctx.fillStyle = C.paper; ctx.fill(sheet);
    // faint ruled margin line for the gutter (a real legal-pad cue, very light)
    ctx.strokeStyle = 'rgba(207,36,48,.22)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ML + TW + 18, 12); ctx.lineTo(ML + TW + 18, Lay.SH - 12); ctx.stroke();
    ctx.lineWidth = 3.4; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(sheet);
    ctx.fillStyle = C.ink; ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    ctx.font = "bold 25px 'Libre Caslon Text'"; ctx.fillText(Lay.title.t, ML + TW / 2, Lay.title.y);
    ctx.font = "italic 15px 'Libre Caslon Text'"; ctx.fillText(LEASE.sub, ML + TW / 2, Lay.sub.y);
    ctx.textAlign = 'left';
    for (const w of Lay.lines) { ctx.font = w.font; ctx.fillText(w.w, w.x, w.y); }
    // signature block
    ctx.font = "15px 'Libre Caslon Text'"; const sy = Lay.sign.y + 30;
    ctx.fillText('Tenant', ML, sy); ctx.fillText('Date', ML + 400, sy);
    ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ML + 56, sy + 2); ctx.lineTo(ML + 360, sy + 2); ctx.moveTo(ML + 440, sy + 2); ctx.lineTo(ML + TW, sy + 2); ctx.stroke();
    stampSample(ctx);
    for (const n of caught) stampCaught(ctx, Lay, n);
  }

  // Rubber stamp: this lease is our own sample.
  function stampSample(ctx) {
    ctx.save(); ctx.translate(SW - 92, 44); ctx.rotate(0.16);
    ctx.strokeStyle = C.red; ctx.fillStyle = C.red; ctx.globalAlpha = 0.85;
    ctx.lineWidth = 3; ctx.stroke(L.rect(-62, -24, 124, 48, 1.6, 12)); ctx.lineWidth = 1.2; ctx.stroke(L.rect(-57, -19, 114, 38, 1.2, 13));
    ctx.textAlign = 'center'; ctx.font = "27px Bangers"; ctx.fillText('SAMPLE', 0, 4);
    ctx.font = "bold 8.5px 'Comic Neue'"; ctx.fillText('WRITTEN FOR THIS DEMO', 0, 15);
    // worn stamp: knock a few specks out of the ink
    ctx.globalCompositeOperation = 'destination-out'; const r = rng(5);
    for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.5 + r() * 0.5; ctx.beginPath(); ctx.arc((r() - 0.5) * 124, (r() - 0.5) * 48, 0.5 + r() * 1.3, 0, 7); ctx.fill(); }
    ctx.restore();
  }

  // Caught mark in the gutter: a small red ghost stamped with a tick.
  function stampCaught(ctx, Lay, n) {
    const g = Lay.ghosts[n]; if (!g) return;
    ctx.save(); ctx.translate(g.tear.kind === 'lid' ? GUT : g.tear.x, g.tear.kind === 'lid' ? (g.qTop + g.qBot) / 2 : g.tear.y); ctx.rotate(-0.14 + (+n % 3) * 0.07);
    ctx.globalAlpha = 0.88; ctx.fillStyle = C.red; ctx.strokeStyle = C.red; ctx.lineWidth = 2;
    const s = 26, x = -s * 0.4, y = -s * 0.62;
    const p = new Path2D(`M${x} ${y + s}V${y + s * 0.45}a${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.8} 0V${y + s}l-${s * 0.13}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.14}-${s * 0.1}-${s * 0.13} ${s * 0.1}-${s * 0.13}-${s * 0.1}z`);
    ctx.fill(p);
    ctx.strokeStyle = C.paper; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-1.5, 3); ctx.lineTo(6, -6); ctx.stroke();
    ctx.fillStyle = C.red; ctx.textAlign = 'center'; ctx.font = "13px Bangers"; ctx.fillText('CAUGHT', 0, s * 0.38 + 13);
    ctx.restore();
  }

  function drawShadow(cv, Lay, G) {
    const sc = 0.25; cv.width = Math.ceil(G.texW * sc); cv.height = Math.ceil(G.texH * sc);
    const ctx = cv.getContext('2d'); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
    prep(ctx, G, sc); ctx.filter = `blur(${Math.max(1, 14 * G.k * sc)}px)`;
    ctx.translate(12, 20); ctx.fillStyle = '#fff'; ctx.fill(sheetPath(Lay.SH)); ctx.filter = 'none';
  }

  function drawMask(cv, Lay, G, n) {
    const sc = 0.5; cv.width = Math.ceil(G.texW * sc); cv.height = Math.ceil(G.texH * sc);
    const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
    const g = n && Lay.ghosts[n]; if (!g) return;
    prep(ctx, G, sc); ctx.globalCompositeOperation = 'lighter';
    const total = g.quote.reduce((s, b) => s + b.x1 - b.x0, 0); let acc = 0;
    for (const b of g.quote) {
      const gr = ctx.createLinearGradient(b.x0, 0, b.x1, 0), g0 = acc / total, g1 = (acc + b.x1 - b.x0) / total;
      gr.addColorStop(0, `rgb(255,${Math.round(g0 * 255)},0)`); gr.addColorStop(1, `rgb(255,${Math.round(g1 * 255)},0)`);
      ctx.fillStyle = gr; ctx.fillRect(b.x0 - 3, b.y - FS + 3, b.x1 - b.x0 + 6, FS + 4); acc += b.x1 - b.x0;
    }
    ctx.fillStyle = 'rgb(0,0,255)'; const r = rng(+n * 7);
    for (const b of g.keys) { // hand-drawn underline: a slightly wavy band under the baseline
      ctx.beginPath(); const y0 = b.y + 3.2;
      for (let x = b.x0; x <= b.x1 + 0.1; x += 6) ctx.lineTo(x, y0 + Math.sin(x * 0.09 + +n) * 0.9 + (r() - 0.5) * 0.4);
      for (let x = b.x1; x >= b.x0 - 0.1; x -= 6) ctx.lineTo(x, y0 + 2.4 + Math.sin(x * 0.09 + +n) * 0.9);
      ctx.closePath(); ctx.fill();
    }
  }

  // sheet-local CSS px -> texture px (and back), used for placing UI over the sheet
  const toTex = (G, x, y) => { const c = Math.cos(A), s = Math.sin(A), dx = x - G.sheetC[0], dy = y - G.sheetC[1]; return [G.texC[0] + G.k * (c * dx - s * dy), G.texC[1] + G.k * (s * dx + c * dy)]; };
  const fromTex = (G, tx, ty) => { const c = Math.cos(A), s = Math.sin(A), dx = (tx - G.texC[0]) / G.k, dy = (ty - G.texC[1]) / G.k; return [G.sheetC[0] + c * dx + s * dy, G.sheetC[1] - s * dx + c * dy]; };

  return { layout, geometry, drawPaper, drawShadow, drawMask, toTex, fromTex, A, SW, ML, TW, GUT, FS, LH };
})();

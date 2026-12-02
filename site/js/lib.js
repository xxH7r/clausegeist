// Helpers for the lights-on page. Adapted from mockups/comic/lib.js (rng, palette, wobbly hand-inked shapes),
// plus SVG path versions of the wobbly shapes so plates, balloons and the paper stay crisp at any size.
window.L = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  // 1950s horror-comic inks (v1b)
  const C = { ink: '#16110f', paper: '#f6e8c4', cream: '#fbf3dc', purple: '#5a2f8c', violet: '#3b1d63', green: '#8fd14f',
    acid: '#c6f04a', slime: '#e2f39b', orange: '#f28b22', yellow: '#f8d33a', red: '#cf2430', pink: '#f08aa0', teal: '#2fb3a8',
    sclera: '#f7efd9', iris2: '#4c8a2b', lip: '#e3cd9b', balloon: '#effbdc' };
  const MISREG = [2.5, -1.5]; // colour plate printed slightly off the black keyline

  // Points of a hand-inked polygon: each edge cut into ~step px pieces, jittered by amp.
  function wobblePts(pts, amp, seed, step = 30) {
    const r = rng(seed), out = [];
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
      for (let k = 0; k < n; k++) { const t = k / n; out.push([x1 + (x2 - x1) * t + (r() - 0.5) * amp, y1 + (y2 - y1) * t + (r() - 0.5) * amp]); }
    }
    return out;
  }
  const f1 = v => Math.round(v * 10) / 10;
  const polyD = pts => 'M' + pts.map(([x, y]) => f1(x) + ' ' + f1(y)).join('L') + 'Z';
  // Smooth closed curve through points (quadratic segments through the midpoints): brush edge, not a zigzag.
  function smoothD(pts) {
    const n = pts.length, m = i => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
    let d = 'M' + m(0).map(f1).join(' ');
    for (let i = 1; i <= n; i++) { const p = pts[i % n], q = m(i); d += 'Q' + f1(p[0]) + ' ' + f1(p[1]) + ' ' + f1(q[0]) + ' ' + f1(q[1]); }
    return d + 'Z';
  }
  const rectPts = (x, y, w, h, amp, seed, step) => wobblePts([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], amp, seed, step);
  const toPath2D = pts => { const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; };

  // Comic speech-balloon outline: a superellipse with the v1b ripple (11 bumps), points around (cx, cy).
  function balloonPts(cx, cy, rx, ry, n = 2.5, k = 96) {
    const out = [];
    for (let i = 0; i < k; i++) {
      const a = i / k * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), w = 1 + Math.sin(a * 11) * 0.03;
      out.push([cx + Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * rx * w, cy + Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * ry * w]);
    }
    return out;
  }

  const SVGNS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e); return e;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mctx = document.createElement('canvas').getContext('2d');
  const measure = (text, font) => { mctx.font = font; return mctx.measureText(text).width; };

  // Comic sound-effect / masthead lettering as SVG: extruded drop, black keyline, off-register fill (as UI2.word in v1b).
  function word(text, size, fill, drop, depth = 6, sw) {
    const font = `${size}px Bangers`, w = Math.ceil(measure(text, font)), pad = Math.ceil(size * 0.12) + depth + 4, h = Math.ceil(size * 1.05);
    const W = w + pad * 2, H = h + pad * 2, base = pad + size * 0.86;
    const s = svg('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, class: 'word', 'aria-hidden': 'true' });
    const attrs = { x: pad, y: base, 'font-family': 'Bangers', 'font-size': size };
    for (let k = depth; k >= 1; k--) svg('text', { ...attrs, x: pad + k, y: base + k, fill: drop }, s).textContent = text;
    svg('text', { ...attrs, fill: 'none', stroke: C.ink, 'stroke-width': sw || size * 0.1, 'stroke-linejoin': 'round' }, s).textContent = text;
    svg('text', { ...attrs, x: pad + MISREG[0], y: base + MISREG[1], fill }, s).textContent = text;
    return s;
  }

  return { rng, clamp, lerp, C, MISREG, wobblePts, polyD, smoothD, rectPts, toPath2D, balloonPts, svg, esc, measure, word };
})();

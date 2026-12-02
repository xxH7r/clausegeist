// Margin marker for one ghost: a small slit torn in the paper's right margin with the ghost's engraved eye inside.
// Adapted from the §4 tear in mockups/comic/scene.js (black hole, upper-lid shadow, curled paper lips with fibres).
// Strength sets the size of the slit and the eye. An exorcised ghost's slit is sewn shut with cross-stitches.
window.Marker = (() => {
  const { C, rng } = L;
  // iris [main, stripe] per clause, so every ghost has its own eye
  const IRIS = { '2': ['#33b8ad', '#145f58'], '3': ['#f8d33a', '#a2760a'], '4': ['#8fd14f', '#4c8a2b'], '5': ['#f28b22', '#94450a'],
    '6': ['#a77ae0', '#4f2780'], '7': ['#c6f04a', '#67861a'], '8': ['#ec4752', '#7a1018'], '9': ['#4aa8e0', '#1b5686'], '10': ['#f08aa0', '#a03c55'] };
  const SIZE = { 1: { HW: 34, TH: 15.5, BH: 12, R: 20 }, 2: { HW: 41, TH: 18, BH: 14.5, R: 23.5 }, 3: { HW: 48, TH: 21, BH: 16.5, R: 26.5 } };
  const CW = 116, CH = 80, CX = 58, CY = 40; // canvas css size and the slit centre inside it (room for the wide-open lips)

  function create(g) {
    const sz = SIZE[g.level] || SIZE[2], r = rng(300 + +g.n * 17), N = 30, jt = [], jb = [], lt = [], lb = [];
    for (let i = 0; i <= N; i++) { jt.push((r() - 0.5) * 3.2); jb.push((r() - 0.5) * 3.2); lt.push(r()); lb.push(r()); }
    const cv = document.createElement('canvas'); cv.className = 'eye'; cv.setAttribute('aria-hidden', 'true');
    return { g, ...sz, N, jt, jb, lt, lb, cv, buf: document.createElement('canvas'), iris: IRIS[g.n] || IRIS['4'], seed: 40 + +g.n,
      o: 0, shown: -1, look: [0, 0], lookT: [0, 0], ballLook: null, ballD: 0, caught: false, wakeAt: 0, blinkAt: 0, blinkT0: -1e9 };
  }

  // How far the gaze has moved since the ball was last rendered (Infinity = never rendered / new resolution).
  function ballDelta(m, dpr) {
    const d = Math.max(2, dpr), L0 = m.ballLook;
    if (!L0 || m.ballD !== d) return Infinity;
    return Math.max(Math.abs(L0[0] - m.look[0]), Math.abs(L0[1] - m.look[1]));
  }
  function renderBall(m, dpr) { const d = Math.max(2, dpr); Eye.ball(m.buf, m.R, m.look, m.iris, d); m.ballLook = m.look.slice(); m.ballD = d; }

  // opts.cv: draw into another canvas; opts.dark: only the eye and a faint glow (used when the lights go off)
  function draw(m, o, dpr, opts = {}) {
    const cv = opts.cv || m.cv, dark = !!opts.dark;
    if (cv.width !== Math.round(CW * dpr)) { cv.width = Math.round(CW * dpr); cv.height = Math.round(CH * dpr); cv.style.width = CW + 'px'; cv.style.height = CH + 'px'; }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, CW, CH); ctx.translate(CX, CY);
    const { HW, TH, BH, N } = m, oc = Math.min(o, 1), top = [], bot = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, x = -HW + u * 2 * HW, s = Math.pow(Math.sin(Math.PI * u), 0.75);
      top.push([x, s * o * (-TH + m.jt[i])]); bot.push([x, s * o * (BH + m.jb[i])]);
    }
    const tear = new Path2D(); top.forEach(([x, y], i) => i ? tear.lineTo(x, y) : tear.moveTo(x, y));
    for (let i = N; i >= 0; i--) tear.lineTo(bot[i][0], bot[i][1]); tear.closePath();
    // the hole, with a soft violet shade on the paper around it (depth); in the dark, a faint ectoplasm glow instead
    ctx.save(); ctx.shadowColor = dark ? 'rgba(198,240,74,.55)' : 'rgba(48,18,84,.42)'; ctx.shadowBlur = dark ? 14 : 7; ctx.shadowOffsetY = dark ? 0 : 2.5;
    ctx.fillStyle = C.ink; ctx.fill(tear); ctx.restore();
    if (o > 0.05 && m.ballLook) {
      ctx.save(); ctx.clip(tear);
      Eye.draw(ctx, m.look[0] * 3.5, 1.5 + m.look[1] * 2.5, m.R, m.buf, m.seed);
      ctx.fillStyle = C.ink; ctx.beginPath(); // upper lid shadow on the ball
      top.forEach(([x, y], i) => i ? ctx.lineTo(x, y + (3.2 + m.lt[i] * 2.6) * oc) : ctx.moveTo(x, y)); ctx.lineTo(HW, -60); ctx.lineTo(-HW, -60); ctx.fill();
      ctx.restore();
    }
    if (dark) return;
    // curled paper lips along both edges
    const lipK = Math.min(1.15, 0.4 + o * 0.75);
    for (const [edge, dir, lr] of [[top, -1, m.lt], [bot, 1, m.lb]]) {
      const lip = new Path2D(); edge.forEach(([x, y], i) => i ? lip.lineTo(x, y) : lip.moveTo(x, y));
      for (let i = N; i >= 0; i--) { const [x, y] = edge[i], s = Math.sin(Math.PI * i / N); lip.lineTo(x, y + dir * (1.1 + s * (3.8 + lr[i] * 1.7) * lipK)); }
      lip.closePath(); ctx.fillStyle = C.lip; ctx.fill(lip);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 0.8; ctx.lineCap = 'round';
      edge.forEach(([x, y], i) => { if (i % 3 || !i || i === N) return; const s = Math.sin(Math.PI * i / N); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.8, y + dir * (1.4 + s * 3.2 * lipK)); ctx.stroke(); });
      ctx.lineWidth = 1.7; ctx.lineJoin = 'round'; ctx.stroke(lip);
    }
    if (m.caught) { // sewn shut
      ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
      const k = 6, span = HW * 1.5;
      for (let i = 0; i < k; i++) {
        const x = -span / 2 + span * i / (k - 1), h = 6.5 - Math.abs(i - (k - 1) / 2) * 0.7;
        ctx.lineWidth = 2.6; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(x - 3.6, -h); ctx.lineTo(x + 3.6, h); ctx.moveTo(x + 3.6, -h); ctx.lineTo(x - 3.6, h); ctx.stroke();
        ctx.lineWidth = 1.1; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(x - 3.1, -h + 0.6); ctx.lineTo(x + 3.1, h - 0.6); ctx.stroke();
      }
    }
  }
  return { create, ballDelta, renderBall, draw, CW, CH, CX, CY };
})();

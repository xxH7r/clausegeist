window.Fig = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // Tall hooded human figure. Returns path (CSS px) and eye ellipses.
  function human(x, y, w, h) {
    const M = (u, v) => [x + u * w, y + v * h], p = new Path2D();
    const [hx, hy] = M(0.5, 0.085); p.ellipse(hx, hy, 0.15 * w, 0.078 * h, 0, 0, Math.PI * 2);
    p.moveTo(...M(0.41, 0.15));
    p.bezierCurveTo(...M(0.26, 0.17), ...M(0.07, 0.19), ...M(0.05, 0.3));
    p.bezierCurveTo(...M(0.02, 0.5), ...M(0.12, 0.78), ...M(0.2, 1.0));
    p.lineTo(...M(0.8, 1.0));
    p.bezierCurveTo(...M(0.88, 0.78), ...M(0.98, 0.5), ...M(0.95, 0.3));
    p.bezierCurveTo(...M(0.93, 0.19), ...M(0.74, 0.17), ...M(0.59, 0.15));
    p.closePath();
    const eyes = [[0.42, 0.088], [0.58, 0.088]].map(([u, v]) => { const [cx, cy] = M(u, v); return { cx, cy, rx: 0.045 * w, ry: 0.016 * h }; });
    return { p, eyes };
  }

  // Fill a path with letters. Hit-tests in device pixels so it works at any screen scale.
  function fill(ctx, p, holes, o) {
    const r = rng(o.seed || 1), text = o.text.replace(/\s+/g, ''), m = ctx.getTransform(); let k = 0;
    const inP = (x, y) => ctx.isPointInPath(p, x * m.a + m.e, y * m.d + m.f);
    ctx.save(); ctx.textBaseline = 'middle';
    for (let y = o.box.y; y < o.box.y + o.box.h; y += o.size * 1.02) {
      let x = o.box.x;
      while (x < o.box.x + o.box.w) {
        const ch = text[k % text.length]; ctx.font = `${o.size}px ${o.font}`;
        const cw = ctx.measureText(ch).width, cx = x + cw / 2;
        if (inP(cx, y) && !holes.some(h => ((cx - h.cx) / h.rx) ** 2 + ((y - h.cy) / h.ry) ** 2 < 1)) {
          let inside = 0; const d = o.size * 1.5;
          for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) inside += inP(cx + a, y + b) ? 1 : 0;
          ctx.globalAlpha = Math.max(0, Math.min(1, o.alpha((y - o.box.y) / o.box.h, inside, r())));
          ctx.fillStyle = `rgb(${o.color})`; ctx.fillText(ch, x, y + (r() - 0.5) * 1.4); k++;
        }
        x += cw + o.size * 0.04;
      }
    }
    ctx.restore();
  }

  function layer(host, z) {
    const c = document.createElement('canvas'), d = devicePixelRatio || 1;
    c.width = 1440 * d; c.height = 900 * d; c.style.cssText = `position:absolute;left:0;top:0;width:1440px;height:900px;pointer-events:none;z-index:${z}`;
    host.appendChild(c); const ctx = c.getContext('2d'); ctx.scale(d, d); return ctx;
  }
  return { rng, human, fill, layer };
})();

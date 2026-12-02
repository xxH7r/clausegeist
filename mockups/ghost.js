window.Ghost = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const PALE = '228,240,230';

  // Body outline in pixel space. lean shifts the head sideways (u += lean*(1-v)).
  function body(o) {
    const M = (u, v) => [o.x + (u + (o.lean || 0) * (1 - v)) * o.w, o.y + v * o.h];
    const p = new Path2D();
    const mv = (u, v) => p.moveTo(...M(u, v)), ln = (u, v) => p.lineTo(...M(u, v));
    const bz = (a, b, c, d, e, f) => p.bezierCurveTo(...M(a, b), ...M(c, d), ...M(e, f));
    const qd = (a, b, c, d) => p.quadraticCurveTo(...M(a, b), ...M(c, d));
    mv(0.07, 0.66); bz(0.02, 0.16, 0.28, 0.0, 0.5, 0.0); bz(0.73, 0.0, 0.98, 0.17, 0.93, 0.66);
    if (o.shape === 'leech') {
      const drips = [[0.84, 0.96], [0.66, 0.83], [0.49, 1.0], [0.31, 0.88], [0.15, 0.95]];
      ln(0.93, 0.72);
      for (const [cx, len] of drips) { qd(cx + 0.06, 0.72, cx + 0.025, len - 0.04); qd(cx, len + 0.02, cx - 0.025, len - 0.04); qd(cx - 0.06, 0.73, cx - 0.09, 0.75); }
      ln(0.07, 0.72);
    } else {
      ln(0.93, 0.86);
      for (let i = 0; i < 4; i++) { const a = 0.93 - i * 0.215; qd(a - 0.05, 0.99, a - 0.107, 0.88); qd(a - 0.16, 0.8, a - 0.215, 0.9); }
    }
    p.closePath();
    const holes = [[0.37, 0.3, 0.085, 0.1], [0.63, 0.29, 0.085, 0.1], [0.5, 0.48, 0.055, 0.07]].map(([u, v, rx, ry]) => {
      const [cx, cy] = M(u, v); return { cx, cy, rx: rx * o.w, ry: ry * o.h };
    });
    if (o.shape === 'chain') holes.pop();
    return { p, holes, M };
  }

  // Ghost made of the clause's own letters.
  function draw(ctx, o) {
    const r = rng(o.seed || 11), size = o.size || 11, lh = o.lh || size * 1.05;
    const { p, holes, M } = body(o);
    const inHole = (x, y, pad = 0) => holes.some(h => ((x - h.cx) / (h.rx + pad)) ** 2 + ((y - h.cy) / (h.ry + pad)) ** 2 < 1);
    ctx.save();
    // haze
    const [hx, hy] = M(0.5, 0.42); const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, o.w * 0.9);
    g.addColorStop(0, `rgba(${PALE},.16)`); g.addColorStop(1, `rgba(${PALE},0)`);
    ctx.fillStyle = g; ctx.fillRect(o.x - o.w, o.y - o.h * 0.4, o.w * 3, o.h * 1.9);
    const text = o.text.replace(/\s+/g, ''); let k = 0;
    ctx.textBaseline = 'middle'; ctx.shadowColor = `rgba(170,235,210,.75)`; ctx.shadowBlur = size * 0.7;
    for (let y = o.y; y < o.y + o.h * 1.05; y += lh) {
      let x = o.x - o.w * 0.2;
      while (x < o.x + o.w * 1.3) {
        const ch = text[k % text.length], s = size * (0.85 + r() * 0.3);
        ctx.font = `${s}px 'IM Fell English', Georgia, serif`;
        const cw = ctx.measureText(ch).width;
        const cx = x + cw / 2;
        if (ctx.isPointInPath(p, cx, y) && !inHole(cx, y, size * 0.25)) {
          let inside = 0; const d = size * 1.6;
          for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) inside += ctx.isPointInPath(p, cx + a, y + b) ? 1 : 0;
          const v = (y - o.y) / o.h;
          let a = (0.5 + r() * 0.5) * (0.45 + inside * 0.14) * (1 - Math.max(0, v - 0.7) * 1.6);
          ctx.globalAlpha = Math.max(0.08, a); ctx.fillStyle = `rgb(${PALE})`;
          ctx.save(); ctx.translate(cx, y + (r() - 0.5) * 2); ctx.rotate((r() - 0.5) * (inside < 4 ? 0.5 : 0.12));
          ctx.fillText(ch, -cw / 2, 0); ctx.restore(); k++;
        }
        x += cw + size * 0.08;
      }
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    // hollow eyes + mouth, then cold pupils
    for (const h of holes) {
      const hg = ctx.createRadialGradient(h.cx, h.cy, 0, h.cx, h.cy, Math.max(h.rx, h.ry) * 1.15);
      hg.addColorStop(0, 'rgba(0,0,0,.92)'); hg.addColorStop(0.8, 'rgba(0,0,0,.6)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(h.cx, h.cy, h.rx * 1.15, h.ry * 1.15, 0, 0, 7); ctx.fill();
    }
    for (const h of holes.slice(0, 2)) {
      ctx.shadowColor = 'rgba(200,255,240,1)'; ctx.shadowBlur = 14; ctx.fillStyle = 'rgba(235,255,248,.95)';
      ctx.beginPath(); ctx.ellipse(h.cx + h.rx * 0.12, h.cy + h.ry * 0.1, h.rx * 0.2, h.ry * 0.2, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
    return { M };
  }

  // Letters flying from the paragraph (ink) up into the ghost (pale).
  function stream(ctx, sources, tx, ty, spread, seed) {
    const r = rng(seed || 5); ctx.save(); ctx.textBaseline = 'middle';
    for (const s of sources) {
      const t = Math.pow(r(), 0.8), ex = tx + (r() - 0.5) * spread, ey = ty + (r() - 0.5) * 20;
      const cx = (s.x + ex) / 2 + (r() - 0.5) * 120, cy = Math.min(s.y, ey) - 40 - r() * 60;
      const x = (1 - t) ** 2 * s.x + 2 * (1 - t) * t * cx + t * t * ex, y = (1 - t) ** 2 * s.y + 2 * (1 - t) * t * cy + t * t * ey;
      const c = [40 + t * 188, 25 + t * 215, 12 + t * 218].map(Math.round).join(',');
      ctx.font = `${17 - t * 5}px 'IM Fell English', Georgia, serif`;
      ctx.shadowColor = `rgba(170,235,210,${t * 0.8})`; ctx.shadowBlur = 8 * t;
      ctx.globalAlpha = 0.35 + 0.6 * Math.sin(Math.PI * Math.min(1, t * 1.15)); ctx.fillStyle = `rgb(${c})`;
      ctx.save(); ctx.translate(x, y); ctx.rotate((r() - 0.5) * 2.4 * t); ctx.fillText(s.ch, 0, 0); ctx.restore();
    }
    ctx.restore();
  }

  function mist(ctx, rc, n, seed, rise) {
    const r = rng(seed || 3); ctx.save();
    for (let i = 0; i < n; i++) {
      const x = rc.x + r() * rc.w, y = rc.y + rc.h * (0.2 + r() * 0.9) - r() * r() * (rise || 90), rad = 18 + r() * 46;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad); const a = 0.05 + r() * 0.16;
      g.addColorStop(0, `rgba(4,2,3,${a})`); g.addColorStop(1, 'rgba(4,2,3,0)');
      ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    ctx.restore();
  }

  // Chain made of small letters along link outlines.
  function chain(ctx, x1, y1, x2, y2, seed) {
    const r = rng(seed || 9), L = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1), step = 19, letters = 'chainlockrenew';
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(ang); ctx.font = `7px 'IM Fell English', Georgia, serif`;
    ctx.fillStyle = `rgb(${PALE})`; ctx.shadowColor = 'rgba(170,235,210,.8)'; ctx.shadowBlur = 5; ctx.textBaseline = 'middle';
    for (let i = 0, d = 0; d < L; i++, d += step) {
      const rx = 13, ry = i % 2 ? 3.2 : 7.5; ctx.globalAlpha = 0.55 + r() * 0.4;
      for (let a = 0; a < Math.PI * 2; a += 0.42) { const px = d + Math.cos(a) * rx, py = Math.sin(a) * ry;
        ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2); ctx.fillText(letters[(i * 7 + Math.round(a * 3)) % letters.length], 0, 0); ctx.restore(); }
    }
    ctx.restore();
  }

  const icon = (filled, color) => `<svg viewBox="0 0 16 18"><path d="M2 17V8a6 6 0 0 1 12 0v9l-2-1.7-2 1.7-2-1.7-2 1.7-2-1.7z" fill="${filled ? (color || '#e6efe6') : 'none'}" stroke="${color || '#cdbb92'}" stroke-width="1.2" opacity="${filled ? 1 : .55}"/>${filled ? '<circle cx="6" cy="8" r="1.1" fill="#0b0a0a"/><circle cx="10" cy="8" r="1.1" fill="#0b0a0a"/>' : ''}</svg>`;
  return { draw, stream, mist, chain, icon, rng };
})();

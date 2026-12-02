window.L = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  // 1950s horror-comic inks
  const C = { ink: '#16110f', paper: '#f3e7c9', cream: '#fbf3dc', purple: '#5a2f8c', violet: '#3b1d63', green: '#8fd14f',
    acid: '#c6f04a', orange: '#f28b22', yellow: '#f8d33a', red: '#cf2430', pink: '#f08aa0', teal: '#2fb3a8',
    sclera: '#f7efd9', iris2: '#4c8a2b', lip: '#e6d2a2', text: '#16110f', balloon: '#effbdc', page: '#fbf3dc', pageDots: '#eadab4' };
  const F = { display: 'Bangers', letter: "'Comic Neue'", body: "'Libre Caslon Text'" };
  const G = { glow: null, misreg: [2.5, -1.5] };

  // Hand-inked rectangle/polygon: points jittered so edges wobble like a brush.
  function wobblePoly(pts, amp, seed) {
    const r = rng(seed), out = [];
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 30));
      for (let k = 0; k < n; k++) { const t = k / n; out.push([x1 + (x2 - x1) * t + (r() - 0.5) * amp, y1 + (y2 - y1) * t + (r() - 0.5) * amp]); }
    }
    const p = new Path2D(); out.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p;
  }
  const rect = (x, y, w, h, amp, seed) => wobblePoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], amp, seed);

  // Flat colour plate printed slightly off-register, then black keyline on top.
  function plate(ctx, path, color, lw = 3, off = G.misreg) {
    ctx.save(); ctx.translate(off[0], off[1]); ctx.fillStyle = color; ctx.fill(path); ctx.restore();
    if (lw) { ctx.save(); if (G.glow) { ctx.shadowColor = G.glow; ctx.shadowBlur = 14; } ctx.lineWidth = lw; ctx.strokeStyle = G.stroke || C.ink; ctx.lineJoin = 'round'; ctx.stroke(path); ctx.restore(); }
  }

  // Ben-Day halftone: dot radius follows coverage f(x,y) in 0..1 (1 = dots merge into solid).
  function halftone(ctx, f, color, sp, ang, box) {
    const ca = Math.cos(ang), sa = Math.sin(ang), R = Math.hypot(box.w, box.h);
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2; ctx.fillStyle = color; ctx.beginPath();
    for (let u = -R / 2; u < R / 2; u += sp) for (let v = -R / 2; v < R / 2; v += sp) {
      const x = cx + u * ca - v * sa, y = cy + u * sa + v * ca;
      if (x < box.x - sp || y < box.y - sp || x > box.x + box.w + sp || y > box.y + box.h + sp) continue;
      const c = f(x, y); if (c <= 0.02) continue;
      const r = Math.sqrt(c) * sp * 0.72; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  // Ink hatching: parallel wobbly strokes whose width follows darkness f(x,y); thin to nothing in light.
  function hatch(ctx, f, ang, sp, maxW, box, seed, from = 0.35) {
    const r = rng(seed), ca = Math.cos(ang), sa = Math.sin(ang), R = Math.hypot(box.w, box.h) / 2 + 20;
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, buckets = [...Array(7)].map(() => new Path2D());
    for (let v = -R; v < R; v += sp) {
      const wob = (r() - 0.5) * sp * 0.5, ph = r() * 9;
      let prev = null;
      for (let u = -R; u < R; u += 5) {
        const vv = v + wob + Math.sin(u * 0.012 + ph) * 1.6, x = cx + u * ca - vv * sa, y = cy + u * sa + vv * ca;
        const d = f(x, y), w = d < from ? 0 : Math.pow((d - from) / (1 - from), 0.9) * maxW;
        const b = Math.min(6, Math.round(w / maxW * 6));
        if (prev && b > 0) { buckets[b].moveTo(prev[0], prev[1]); buckets[b].lineTo(x, y); }
        prev = [x, y];
      }
    }
    ctx.save(); ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    buckets.forEach((p, i) => { if (!i) return; ctx.lineWidth = maxW * i / 6; ctx.stroke(p); }); ctx.restore();
  }

  function grain(ctx, W, H, seed) {
    const r = rng(seed);
    for (let i = 0; i < 14000; i++) { ctx.fillStyle = r() < 0.5 ? 'rgba(90,60,30,.07)' : 'rgba(255,255,240,.06)'; ctx.fillRect(r() * W, r() * H, 1 + r() * 1.5, 1 + r() * 1.5); }
  }
  return { rng, clamp, sstep, C, F, G, wobblePoly, rect, plate, halftone, hatch, grain };
})();

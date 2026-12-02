// Species 2, MONEY FLOWING OUT: THE LEECH. A fat segmented leech with a lamprey mouth (rings of teeth) and the
// coins it has drunk showing through its belly. No eyes. Local units: about 220 tall.
window.SP = window.SP || {};
(() => {
  const { C } = L, k = K;
  const T = { base: '#f08aa0', shade: '#c23c5c', deep: '#7c1838', hl: '#ffd0da', gum: '#8a1430', throat: '#3a0716', tooth: '#fbf3dc',
    slime: '#ffe3ea', dry: '#d9a4b1', dryS: '#a5687a', spot: '#7c1838' };
  // piecewise-linear width profile, smoothed
  const prof = keys => t => { for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b] = keys[i], u = (t - t0) / (t1 - t0 || 1), e = u * u * (3 - 2 * u); return a + (b - a) * e; } return keys[keys.length - 1][1]; };
  const litSide = f => (f.n[0] * k.LIGHT[0] + f.n[1] * k.LIGHT[1]) > 0 ? f.n : [-f.n[0], -f.n[1]];

  function coin(ctx, x, y, r, rot, tilt = 0.62) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const p = k.ell(0, 0, r, r * tilt);
    k.cel(ctx, p, { fill: C.yellow, shade: '#c77a12', hl: '#fff5b0', d: r * 0.35, lw: Math.max(1.2, r * 0.16), lwMin: 0.5, mr: false });
    ctx.lineWidth = k.lw(ctx, Math.max(0.8, r * 0.09), 0.4); ctx.strokeStyle = '#a55d0c'; ctx.stroke(k.ell(0, 0, r * 0.72, r * tilt * 0.72));
    if (r > 6 && k.pxs(ctx) * r > 5) { ctx.scale(1, tilt); ctx.font = `${r * 1.15}px Bangers`; ctx.textAlign = 'center'; ctx.fillStyle = '#a55d0c'; ctx.fillText('$', 0, r * 0.42); ctx.textAlign = 'left'; }
    ctx.restore();
  }

  // the lamprey mouth: an oval disc of gums with two rings of teeth around a dark throat
  function mouth(ctx, c, ang, rx, ry, open = 1) {
    const a = [Math.cos(ang), Math.sin(ang)], b = [-a[1], a[0]];
    const E = (u, v) => [c[0] + u * rx * a[0] + v * ry * b[0], c[1] + u * rx * a[1] + v * ry * b[1]];
    const ring = (s, n = 28) => k.poly([...Array(n)].map((_, i) => { const t = i / n * Math.PI * 2; return E(Math.cos(t) * s, Math.sin(t) * s); }));
    k.cel(ctx, ring(1), { fill: T.base, shade: T.shade, hl: T.hl, d: 5, lw: 3 });
    ctx.fillStyle = T.gum; ctx.fill(ring(0.8)); ctx.lineWidth = k.lw(ctx, 1.6, 0.6); ctx.strokeStyle = C.ink; ctx.stroke(ring(0.8));
    const teeth = (s, n, len, off) => {
      if (k.pxs(ctx) * rx < 9) return;
      ctx.fillStyle = T.tooth; ctx.strokeStyle = C.ink; ctx.lineWidth = k.lw(ctx, 1, 0.4);
      for (let i = 0; i < n; i++) { const t = (i + off) / n * Math.PI * 2, w = Math.PI / n * 0.8, p = new Path2D();
        const A = E(Math.cos(t - w) * s, Math.sin(t - w) * s), B = E(Math.cos(t + w) * s, Math.sin(t + w) * s), P = E(Math.cos(t) * (s - len), Math.sin(t) * (s - len));
        p.moveTo(...A); p.lineTo(...B); p.lineTo(...P); p.closePath(); ctx.fill(p); ctx.stroke(p); }
    };
    teeth(0.8, 16, 0.24, 0);
    ctx.fillStyle = '#5a0f24'; ctx.fill(ring(0.52 * open + 0.1));
    teeth(0.52 * open + 0.1, 10, 0.17, 0.5);
    ctx.fillStyle = T.throat; ctx.fill(ring(0.3 * open + 0.04));
    if (open > 0.5 && k.pxs(ctx) * rx > 9) { ctx.save(); ctx.clip(ring(0.3 * open + 0.04)); const g = E(0.05, 0.1); coin(ctx, g[0], g[1], rx * 0.16, ang, 0.5); ctx.restore(); }
  }

  function body(ctx, spine, w, o = {}) {
    const F = k.tubeFrame(spine, w, 10), path = k.tube(spine, w, 10), big = k.pxs(ctx) > 0.5, col = o.dry ? { base: T.dry, shade: T.dryS, deep: '#7a4656', hl: '#f4d2da' } : T;
    if (o.cast !== false) k.cast(ctx, path, 7, 9, 0.28, 5);
    k.cel(ctx, path, { fill: col.base, shade: col.shade, deep: col.deep, hl: col.hl, d: 15, d2: 6, h: 5, lw: 3.4, hatch: big, hatchSp: 4,
      inner: c => {
        if (o.coins) { // coins it has drunk, seen through the skin
          for (const [t, off, r, rot] of o.coins) { const f = F[Math.round(t * (F.length - 1))]; coin(c, f.p[0] + f.n[0] * f.r * off, f.p[1] + f.n[1] * f.r * off, r, rot); }
          c.save(); c.globalAlpha = 0.42; c.fillStyle = col.base; c.fill(path); c.restore();
        }
        if (!o.dry) for (let i = 2; i < F.length - 4; i += 4) { const f = F[i], nL = litSide(f); c.fillStyle = col.deep; c.fill(k.ell(f.p[0] + nL[0] * f.r * 0.45, f.p[1] + nL[1] * f.r * 0.45, f.r * 0.13, f.r * 0.07, Math.atan2(f.d[1], f.d[0]))); }
      } });
    // rings of the segments
    if (k.pxs(ctx) > 0.32) {
      ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
      const step = o.dry ? 2 : 3;
      for (let i = 3; i < F.length - 3; i += step) {
        const f = F[i], A = [f.p[0] + f.n[0] * f.r * 0.96, f.p[1] + f.n[1] * f.r * 0.96], B = [f.p[0] - f.n[0] * f.r * 0.96, f.p[1] - f.n[1] * f.r * 0.96];
        ctx.lineWidth = k.lw(ctx, o.dry ? 1.6 : 1.3, 0.5); ctx.beginPath(); ctx.moveTo(...A); ctx.quadraticCurveTo(f.p[0] + f.d[0] * f.r * 0.32, f.p[1] + f.d[1] * f.r * 0.32, ...B); ctx.stroke();
      }
    }
    if (!o.dry && big) {
      for (const t of [0.28, 0.47, 0.66]) { const f = F[Math.round(t * (F.length - 1))], nL = litSide(f); k.spec(ctx, f.p[0] + nL[0] * f.r * 0.55, f.p[1] + nL[1] * f.r * 0.55, f.r * 0.24, f.r * 0.08, Math.atan2(f.d[1], f.d[0])); }
      for (const t of o.drips || [0.42, 0.56]) { const f = F[Math.round(t * (F.length - 1))], nL = litSide(f), x = f.p[0] - nL[0] * f.r * 0.9, y = f.p[1] - nL[1] * f.r * 0.9;
        k.cel(ctx, k.tube([[x, y - 2], [x + 1, y + 9], [x, y + 17]], t2 => 2.5 + 6 * Math.pow(t2, 0.7)), { fill: T.slime, shade: '#f2a9b9', d: 2.4, lw: 1.6, lwMin: 0.5, mr: false }); }
    }
    return F;
  }

  // st.pose: idle | perch (rearing, mouth out) | latch (lying, sucking leftward; st.swell 0..1) | snap (pulled off) | remnant (shrivelled)
  function draw(ctx, st = {}) {
    const pose = st.pose || 'idle', sw = st.swell ?? 0.6;
    if (pose === 'idle' || pose === 'perch') {
      const sp = [[62, 128], [86, 84], [74, 30], [34, -6], [-14, -26], [-44, -50]];
      const F = body(ctx, sp, prof([[0, 24], [0.2, 52], [0.45, 84], [0.7, 64], [0.9, 42], [1, 48]]), { coins: [[0.4, -0.25, 13, 0.4], [0.5, 0.3, 11, -0.6], [0.58, -0.1, 12, 1.1], [0.33, 0.35, 9, 2]] });
      const f = F[F.length - 1]; mouth(ctx, [f.p[0] + f.d[0] * 4, f.p[1] + f.d[1] * 4], Math.atan2(f.d[1], f.d[0]) + Math.PI / 2, 32, 21);
      const t = F[0]; ctx.fillStyle = T.shade; ctx.fill(k.ell(t.p[0] - t.d[0] * 6, t.p[1] - t.d[1] * 6, 12, 6, Math.atan2(t.d[1], t.d[0]) + 1.57)); ctx.lineWidth = k.lw(ctx, 2, 0.6); ctx.strokeStyle = C.ink; ctx.stroke(k.ell(t.p[0] - t.d[0] * 6, t.p[1] - t.d[1] * 6, 12, 6, Math.atan2(t.d[1], t.d[0]) + 1.57));
    } else if (pose === 'latch') {
      const s = 1 + sw * 0.32, sp = [[118, 18], [90, -12], [52, -20], [14, -8], [-22, -2], [-50, 0]];
      const F = body(ctx, sp, prof([[0, 22], [0.2, 46 * s], [0.45, 74 * s], [0.68, 60 * s], [0.88, 34], [1, 40]]), { coins: [[0.38, -0.2, 12, 0.3], [0.48, 0.32, 11, -0.4], [0.55, -0.15, 12, 1.2], [0.3, 0.3, 10, 2.1], [0.43, 0.05, 9, -1]].slice(0, 2 + Math.round(sw * 3)), drips: [0.36, 0.52] });
      const f = F[F.length - 1], c = [f.p[0] + f.d[0] * 3, f.p[1] + f.d[1] * 3];
      const disc = k.ell(c[0], c[1], 9, 23, Math.atan2(f.d[1], f.d[0]));
      k.cel(ctx, disc, { fill: T.shade, shade: T.deep, d: 3, lw: 3 });
      ctx.lineWidth = k.lw(ctx, 1.5, 0.5); ctx.strokeStyle = C.ink; ctx.stroke(k.ell(c[0] + 2, c[1], 4.5, 16, Math.atan2(f.d[1], f.d[0])));
    } else if (pose === 'snap') {
      const sp = [[150, -40], [110, -30], [70, -12], [30, 0], [-6, 0]];
      const F = body(ctx, sp, prof([[0, 18], [0.3, 40], [0.55, 46], [0.85, 34], [1, 40]]), { drips: [] });
      const f = F[F.length - 1]; mouth(ctx, [f.p[0] + f.d[0] * 4, f.p[1] + f.d[1] * 4], Math.atan2(f.d[1], f.d[0]) + Math.PI / 2, 27, 18, 1.25);
    } else if (pose === 'remnant') {
      const sp = [[46, 8], [24, -4], [2, 6], [-20, -4], [-40, 4]];
      body(ctx, sp, prof([[0, 10], [0.4, 20], [0.7, 17], [1, 12]]), { dry: true, cast: true });
    }
  }

  SP.money = { key: 'money', no: 2, name: 'THE LEECH', type: 'MONEY FLOWING OUT', hue: T.base, colors: T, draw, coin, mouth,
    poses: ['idle', 'latch', 'snap', 'remnant'], box: [-90, -90, 200, 240], markS: 0.33 };
})();

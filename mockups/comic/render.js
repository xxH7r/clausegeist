// Flat cel-shaded darkness (comic, no texture): a light colour inside the beam, then hard-edged
// flat bands as darkness rises, optional ink keyline on the beam edge. Applied with multiply.
function flatShade(ctx, dark, P, F) {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const base = hex(F.light || '#ffffff'), bands = F.bands.map(([t, c]) => [t, hex(c)]), edge = F.edge ? hex(F.edge) : null, w = 0.012;
  const oc = document.createElement('canvas'); oc.width = P.w; oc.height = P.h;
  const og = oc.getContext('2d'), im = og.createImageData(P.w, P.h), a = im.data;
  for (let j = 0; j < P.h; j++) for (let i = 0; i < P.w; i++) {
    const d = dark(P.x + i + 0.5, P.y + j + 0.5); let r = base[0], g = base[1], b = base[2];
    for (const [t, c] of bands) { const k = Math.min(1, Math.max(0, (d - t) / w + 0.5)); if (k > 0) { r += (c[0] - r) * k; g += (c[1] - g) * k; b += (c[2] - b) * k; } }
    if (edge) { const k = Math.max(0, 1 - Math.abs(d - bands[0][0]) / 0.009); if (k > 0) { r += (edge[0] - r) * k; g += (edge[1] - g) * k; b += (edge[2] - b) * k; } }
    const o = (j * P.w + i) * 4; a[o] = r; a[o + 1] = g; a[o + 2] = b; a[o + 3] = 255;
  }
  og.putImageData(im, 0, 0); ctx.drawImage(oc, P.x, P.y);
}

// One composition, three print looks. S = style sheet (palette, fonts, layer rules).
window.renderStyle = function (S) {
  Object.assign(L.C, S.C || {}); Object.assign(L.F, S.F || {}); Object.assign(L.G, S.G || {});
  const fonts = [`72px ${L.F.display}`, `bold 25px ${L.F.letter}`, "17px 'Libre Caslon Text'", "bold 17px 'Libre Caslon Text'", "italic 15px 'Libre Caslon Text'"];
  return Promise.all(fonts.map(f => document.fonts.load(f))).then(() => {
    const W = 1440, H = 900, d = devicePixelRatio || 1, cv = document.getElementById('c');
    cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(d, d);
    const { C, rect, sstep, halftone, hatch, grain, rng } = L;
    ctx.fillStyle = C.page; ctx.fillRect(0, 0, W, H);
    if (!S.flat) halftone(ctx, () => 0.12, C.pageDots, 7, 0.3, { x: 0, y: 0, w: W, h: H });
    UI2.header(ctx, W, S);

    const P = { x: 22, y: 100, w: W - 44, h: H - 122 }, panel = rect(P.x, P.y, P.w, P.h, 5, 1);
    ctx.save(); ctx.clip(panel);
    if (S.roomFill) { ctx.fillStyle = S.roomFill; ctx.fillRect(P.x, P.y, P.w, P.h); }
    const pg = drawPaper(ctx, 640, 508, -0.055);
    const [ex, ey] = pg.eye, LX = ex - 20, LY = ey - 30, nz = rng(77);
    const bumps = [...Array(9)].map(() => [nz() * 6.28, 0.03 + nz() * 0.05, 2 + Math.floor(nz() * 5)]);
    const dark = (x, y) => {
      const a = Math.atan2(y - LY, x - LX); let q = Math.hypot((x - LX) / 440, (y - LY) / 330);
      for (const [ph, amp, k] of bumps) q += Math.sin(a * k + ph) * amp * 0.35;
      return sstep(0.66, 1.15, q);
    };
    ctx.globalCompositeOperation = 'multiply';
    if (S.flat) {
      flatShade(ctx, dark, P, S.flat);
      if (S.flat.ring) { const [col, sp, ang, k] = S.flat.ring, t0 = S.flat.bands[0][0];
        halftone(ctx, (x, y) => Math.max(0, 1 - Math.abs(dark(x, y) - (t0 + 0.07)) / 0.06) * k, col, sp, ang, P); }
      ctx.globalCompositeOperation = 'source-over';
    } else {
    if (S.lightTint && S.lightSoft) {
      // soft-edged pool of light: radial falloff stretched into the same ellipse
      ctx.save(); ctx.translate(LX, LY); ctx.scale(1, 365 / 480);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 520);
      g.addColorStop(0, S.lightTint); g.addColorStop(0.55, S.lightTint); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(-600, -600, 1200, 1200); ctx.restore();
    } else if (S.lightTint) { ctx.fillStyle = S.lightTint; ctx.beginPath(); ctx.ellipse(LX, LY, 480, 365, 0, 0, 7); ctx.fill(); }
    for (const [col, sp, ang, k] of S.darkDots) halftone(ctx, (x, y) => dark(x, y) * k, col, sp, ang, P);
    ctx.globalCompositeOperation = S.hatchMode || 'source-over';
    const ink = C.ink; C.ink = S.hatchInk || ink; ctx.globalAlpha = S.hatchAlpha || 1;
    hatch(ctx, dark, 0.785, 8, 3.3, P, 5, 0.4);
    hatch(ctx, (x, y) => Math.max(0, (dark(x, y) - 0.55) / 0.45), -0.785, 9, 2.6, P, 6, 0.25);
    C.ink = ink; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    if (S.after) S.after(ctx, { pg, LX, LY, ex, ey, dark, P });

    ctx.globalCompositeOperation = S.uiMode || 'source-over';
    if (S.sfx) UI2.word(ctx, 'RRRIIIP!', pg.tearL[0] - 175, pg.tearL[1] - 60, S.sfx.size, -0.2, S.sfx.fill, S.sfx.drop, 6);
    UI2.balloon(ctx, 1080, 262, 245, 108, [ex + 70, ey - 70], [
      [["MOVE OUT, AND YOU'LL", C.text, `bold 30px ${L.F.letter}`]],
      [['NEVER SEE YOUR ', C.text, `bold 30px ${L.F.letter}`], ['$4,300', S.money, `38px ${L.F.display}`]],
      [['DEPOSIT AGAIN!', C.text, `bold 30px ${L.F.letter}`]]]);
    UI2.caption(ctx, 52, 128, S);
    UI2.holdBadge(ctx, ex - 210, ey + 165, S);
    UI2.disclaimer(ctx, 46, 856, S.discInk || C.cream);
    ctx.restore(); ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = 7; ctx.strokeStyle = S.frame || C.ink; ctx.stroke(panel);
    if (S.grain !== false) grain(ctx, W, H, 3);
    if (S.finish) S.finish(ctx, W, H);
    document.title = 'done';
  });
};

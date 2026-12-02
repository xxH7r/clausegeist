// The lease page, rotated on the desk, with the deposit clause torn open and an eye behind it.
window.drawPaper = function (ctx, ox, oy, rot) {
  const { C, rng, wobblePoly } = L, r = rng(31);
  ctx.save(); ctx.translate(ox, oy); ctx.rotate(rot);
  const T = ctx.getTransform(), d = devicePixelRatio || 1;
  const toScreen = (x, y) => { const p = T.transformPoint(new DOMPoint(x, y)); return [p.x / d, p.y / d]; };

  // layout text first so the deposit clause can sit at local y = 0
  const X0 = -330, W = 660, LH = 26, lines = []; let y = 0;
  lines.push({ t: 'RESIDENTIAL LEASE AGREEMENT', x: 0, y, font: "bold 25px 'Libre Caslon Text'", align: 'center' }); y += 30;
  lines.push({ t: LEASE.sub, x: 0, y, font: "italic 15px 'Libre Caslon Text'", align: 'center' }); y += 50;
  let c4 = [0, 0];
  for (const c of LEASE.clauses.filter(c => +c.n >= 1 && +c.n <= 8)) {
    const words = [{ w: c.n + '. ' + c.h.toUpperCase() + '.', b: true }, ...c.t.split(' ').map(w => ({ w, b: false }))];
    let x = X0, first = y;
    for (const wd of words) {
      ctx.font = `${wd.b ? 'bold ' : ''}17px 'Libre Caslon Text'`;
      const ww = ctx.measureText(wd.w).width, sp = ctx.measureText(' ').width;
      if (x + ww > X0 + W) { x = X0; y += LH; }
      lines.push({ t: wd.w, x, y, font: ctx.font, align: 'left' }); x += ww + sp;
    }
    if (c.n === '4') c4 = [first, y];
    y += LH + 14;
  }
  const shift = -(c4[0] + c4[1]) / 2 + 6;

  const sheet = wobblePoly([[-395, -620], [395, -620], [395, 760], [-395, 760]], 5, 3);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 18; ctx.fillStyle = C.paper; ctx.fill(sheet); ctx.restore();
  ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(sheet);
  ctx.fillStyle = C.ink; ctx.textBaseline = 'alphabetic';
  for (const l of lines) { ctx.font = l.font; ctx.textAlign = l.align; ctx.fillText(l.t, l.x, l.y + shift); }
  ctx.textAlign = 'left';

  // the tear across §4
  const HW = 222, top = [], bot = [];
  for (let i = 0; i <= 64; i++) {
    const u = i / 64, x = -HW + u * HW * 2, s = Math.pow(Math.sin(Math.PI * u), 0.75);
    top.push([x, -66 * s + (r() - 0.5) * 9 * s]); bot.push([x, 52 * s + (r() - 0.5) * 9 * s]);
  }
  const tear = new Path2D(); top.forEach(([x, y], i) => i ? tear.lineTo(x, y) : tear.moveTo(x, y)); [...bot].reverse().forEach(([x, y]) => tear.lineTo(x, y)); tear.closePath();
  ctx.fillStyle = C.ink; ctx.fill(tear);
  ctx.save(); ctx.clip(tear);
  drawEye(ctx, 14, 4, 112, [-0.32, 0.22], 7);
  ctx.fillStyle = C.ink; ctx.beginPath(); top.forEach(([x, y], i) => i ? ctx.lineTo(x, y + 18 + r() * 8) : ctx.moveTo(x, y)); ctx.lineTo(HW, -200); ctx.lineTo(-HW, -200); ctx.fill();
  ctx.restore();

  // curled paper lips along both edges
  for (const [edge, dir] of [[top, -1], [bot, 1]]) {
    const lip = new Path2D(); edge.forEach(([x, y], i) => i ? lip.lineTo(x, y) : lip.moveTo(x, y));
    for (let i = edge.length - 1; i >= 0; i--) { const [x, y] = edge[i], s = Math.sin(Math.PI * i / (edge.length - 1)); lip.lineTo(x, y + dir * (4 + s * 13 + r() * 3)); }
    lip.closePath(); ctx.fillStyle = C.lip; ctx.fill(lip);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.3;
    edge.forEach(([x, y], i) => { if (i % 2) return; const s = Math.sin(Math.PI * i / (edge.length - 1)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y + dir * (3 + s * 9)); ctx.stroke(); });
    ctx.lineWidth = 3; ctx.stroke(lip);
  }
  ctx.restore();
  return { toScreen, eye: toScreen(14, 4), tearL: toScreen(-HW, 0), tearR: toScreen(HW, 0), tear: [...top, ...[...bot].reverse()].map(([x, y]) => toScreen(x, y)) };
};

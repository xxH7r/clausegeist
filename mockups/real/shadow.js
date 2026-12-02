// Haunted Contract, direction B "shadow theatre": static mockup.
// Layers (back to front): purple night in the window -> amber-lit wall with the monster's shadow -> the contract -> paper-cut cobweb/branch -> UI.
(() => {
  const W = 1440, H = 900;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const INK = '#0a0510';

  // contract placement (screen): translate + slight tilt
  const PX = 92, PY = 96, ANG = -1.4 * Math.PI / 180, ca = Math.cos(ANG), sa = Math.sin(ANG);
  const toS = (x, y) => [PX + x * ca - y * sa, PY + x * sa + y * ca];

  // ---------------- contract ----------------
  function buildPaper() {
    const p = document.getElementById('paper');
    let h = `<div class="pt">${LEASE.title}</div><div class="ps">${LEASE.sub}</div><div class="rule"></div>`;
    for (const c of LEASE.clauses) {
      let t = c.t;
      if (c.n === '4') t = t.replace('$4,300.', '<span id="dollar">$4,300.</span>')
        .replace('Tenant agrees', '<span id="after">Tenant</span> agrees')
        .replace('non-refundable', '<span class="trap" id="nonref" style="white-space:nowrap">non-refundable</span>')
        .replace('regardless of the condition of the Premises', '<span class="trap">regardless of the condition of the <span id="prem">Premises</span></span>');
      h += `<p class="c${c.n}"><span class="hd">§${c.n} ${c.h}.</span> ${t}${c.n === '3' ? '<span id="end3"></span>' : ''}</p>`;
    }
    p.innerHTML = h + '<canvas id="pshade"></canvas><div id="plight"></div>';
    p.style.transform = `translate(${PX}px, ${PY}px) rotate(${ANG}rad)`;
    // paper width chosen so "$4,300." ends the first line of §4 (the claws reach it from the margin)
    const d = document.getElementById('dollar'), a = document.getElementById('after'), hd = p.querySelector('.c4 .hd');
    let w = 600;
    for (let v = 560; v <= 690; v += 2) {
      p.style.width = v + 'px';
      if (Math.abs(d.offsetTop - hd.offsetTop) < 4 && a.offsetTop > d.offsetTop + 8) { w = v; break; }
    }
    p.style.width = w + 'px';
    const ph = p.offsetHeight, n = document.getElementById('prem'), e3 = document.getElementById('end3');
    return {
      p, w, ph, colR: w - 52, end3: { x: e3.offsetLeft, y: e3.offsetTop },
      dollar: { x: d.offsetLeft, y: d.offsetTop, w: d.offsetWidth, h: d.offsetHeight },
      cur: [n.offsetLeft + n.offsetWidth + 30, n.offsetTop + n.offsetHeight * 0.55]
    };
  }

  // ---------------- shape helpers ----------------
  function cr(pts, n) { // Catmull-Rom through [x, y, width]
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]), p1[2] + (p2[2] - p1[2]) * t]);
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }
  // tapered stroke along a smooth centreline; returns the two edges
  function limb(ctx, pts, n = 14) {
    const d = cr(pts, n), Lf = [], Rt = [];
    for (let i = 0; i < d.length; i++) {
      const a = d[Math.max(i - 1, 0)], b = d[Math.min(i + 1, d.length - 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = d[i][2] / 2;
      Lf.push([d[i][0] - ty * w, d[i][1] + tx * w, -ty, tx]); Rt.push([d[i][0] + ty * w, d[i][1] - tx * w, ty, -tx]);
    }
    ctx.beginPath();
    Lf.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
    for (let i = Rt.length - 1; i >= 0; i--) ctx.lineTo(Rt[i][0], Rt[i][1]);
    ctx.closePath(); ctx.fill();
    for (const i of [0, d.length - 1]) if (d[i][2] > 1.5) { ctx.beginPath(); ctx.arc(d[i][0], d[i][1], d[i][2] / 2, 0, 7); ctx.fill(); }
    return { d, L: Lf, R: Rt };
  }
  // little cut-paper thorns along one edge of a limb
  function spikes(ctx, edge, from, to, step, len, lean) {
    for (let i = Math.floor(edge.length * from); i < edge.length * to; i += step) {
      const a = edge[Math.max(i - 3, 0)], b = edge[Math.min(i + 3, edge.length - 1)], m = edge[i];
      const L = len * (0.7 + 0.3 * Math.sin(i * 1.7));
      const tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]);
      ctx.lineTo(m[0] + m[2] * L + tx / tl * L * lean, m[1] + m[3] * L + ty / tl * L * lean);
      ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill();
    }
  }
  function finger(ctx, base, tip, w, bend) {
    const dx = tip[0] - base[0], dy = tip[1] - base[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
    const at = (t, o) => [base[0] + dx * t + nx * o * l, base[1] + dy * t + ny * o * l];
    // three joints arched up, the last one hooks down into a claw
    limb(ctx, [[...base, w], [...at(0.3, bend * 0.12), w * 0.95], [...at(0.58, bend * 0.15), w * 0.8], [...at(0.8, bend * 0.1), w * 0.62], [...at(0.93, bend * 0.03), w * 0.3], [...at(1, -bend * 0.03), 0]], 10);
  }

  // ---------------- the monster (drawn in black on its own layer) ----------------
  // O: right edge of the paper on the "$4,300." line, T: right end of "$4,300.", Cr: right edge of the text column there
  function monster(ctx, O, T, Cr) {
    const S = 1.0, P = (dx, dy, w = 0) => [O[0] + dx * S, O[1] + dy * S, w * S];
    ctx.fillStyle = '#000';
    // smoke tendrils pour out of the paper edge at the lower lines of the clause and twist up into a body
    limb(ctx, [P(-40, 44, 16), P(40, 52, 22), P(120, 42, 28), P(180, 14, 36), P(212, -24, 50)]);
    limb(ctx, [P(-40, 80, 12), P(50, 98, 16), P(140, 84, 22), P(196, 36, 28), P(216, -10, 30)]);
    limb(ctx, [P(-40, 18, 7), P(30, 24, 10), P(100, 16, 13), P(168, -8, 16), P(206, -32, 18)]);
    limb(ctx, [P(146, 84, 14), P(206, 118, 9), P(246, 110, 5), P(260, 84, 2), P(246, 74, 0)]);
    limb(ctx, [P(84, 96, 9), P(122, 128, 6), P(156, 132, 3), P(170, 116, 0)]);
    // torso, hunched, back covered in thorns
    const torso = limb(ctx, [P(212, -20, 54), P(226, -80, 72), P(232, -140, 90), P(224, -184, 98)]);
    spikes(ctx, torso.L, 0.25, 0.95, 5, 11, 0.5);
    // ribs cut out of the paper puppet, the lamp shows through
    ctx.save(); ctx.globalCompositeOperation = 'destination-out';
    for (const [dy, xr, xl] of [[-56, 240, 200], [-80, 252, 196], [-104, 262, 192], [-128, 270, 192]]) limb(ctx, [P(xr - 8, dy - 10, 1), P(xr - 20, dy + 1, 5.5), P((xr + xl) / 2 - 6, dy + 7, 5), P(xl + 10, dy + 4, 0)], 10);
    ctx.restore();
    const hump = limb(ctx, [P(204, -190, 84), P(236, -214, 72), P(262, -212, 46), P(280, -194, 18)]);
    spikes(ctx, hump.R, 0.05, 0.95, 4, 14, -0.4);

    // head (profile, mirrored to face left, nose tipped down towards the money)
    const Hc = P(150, -226), hs = 1.42 * S, tilt = -0.5;
    const hx = (lx, ly) => { const x = -lx * hs, y = ly * hs; return [Hc[0] + x * Math.cos(tilt) - y * Math.sin(tilt), Hc[1] + x * Math.sin(tilt) + y * Math.cos(tilt)]; };
    limb(ctx, [P(214, -184, 66), P(208, -222, 52), [...hx(-40, 2), 44 * hs]]);
    ctx.save(); ctx.translate(Hc[0], Hc[1]); ctx.rotate(tilt); ctx.scale(-hs, hs);
    ctx.beginPath();
    ctx.moveTo(-50, 18); ctx.bezierCurveTo(-66, -6, -56, -40, -24, -50); ctx.bezierCurveTo(4, -58, 30, -46, 40, -30);
    ctx.bezierCurveTo(44, -24, 48, -22, 54, -22); ctx.bezierCurveTo(62, -22, 66, -16, 74, -10); ctx.lineTo(98, 0);
    ctx.bezierCurveTo(101, 2, 99, 8, 93, 7); ctx.lineTo(78, 6); ctx.lineTo(14, 10); ctx.bezierCurveTo(4, 16, -14, 26, -34, 30); ctx.closePath(); ctx.fill();
    for (const [x, l] of [[72, 16], [61, 10], [51, 12], [41, 9], [31, 18], [22, 8]]) { ctx.beginPath(); ctx.moveTo(x - 4, 5); ctx.lineTo(x, 6 + l); ctx.lineTo(x + 4, 5); ctx.fill(); }
    ctx.save(); ctx.translate(8, 14); ctx.rotate(0.42); ctx.translate(-8, -14);
    ctx.beginPath(); ctx.moveTo(6, 12); ctx.lineTo(78, 16); ctx.bezierCurveTo(84, 17, 84, 23, 78, 25); ctx.lineTo(44, 30); ctx.bezierCurveTo(22, 34, 0, 36, -18, 30); ctx.closePath(); ctx.fill();
    for (const [x, l] of [[68, 12], [57, 8], [46, 10], [35, 7], [26, 9]]) { ctx.beginPath(); ctx.moveTo(x - 4, 15); ctx.lineTo(x, 15 - l); ctx.lineTo(x + 4, 15); ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-20, -34); ctx.bezierCurveTo(-34, -58, -60, -76, -92, -82); ctx.bezierCurveTo(-74, -62, -58, -38, -44, -12); ctx.closePath(); ctx.fill();
    ctx.restore();

    // reaching arm: long and bony, elbow out, hand hovering over "$4,300"
    limb(ctx, [P(200, -166, 34), P(176, -128, 26), P(152, -100, 21), P(100, -70, 16), P(46, -50, 13)]);
    ctx.beginPath(); ctx.moveTo(...P(164, -110).slice(0, 2)); ctx.lineTo(...P(160, -76).slice(0, 2)); ctx.lineTo(...P(142, -94).slice(0, 2)); ctx.fill();
    const palm = P(36, -46);
    const hand = (c) => {
      c.fillStyle = '#000';
      c.beginPath(); c.ellipse(palm[0], palm[1], 13 * S, 16 * S, 0.9, 0, 7); c.fill();
      finger(c, P(32, -56).slice(0, 2), [T[0] + 22, T[1] - 24], 8.5 * S, 0.7);     // thumb, above the line
      finger(c, P(28, -48).slice(0, 2), [T[0] + 5, T[1] - 1], 9 * S, 0.55);        // index, at the money
      finger(c, P(28, -42).slice(0, 2), [Cr + 10, T[1] + 15], 8.5 * S, 0.6);       // middle
      finger(c, P(32, -38).slice(0, 2), [Cr + 22, T[1] + 29], 8 * S, 0.6);         // ring
      finger(c, P(38, -36).slice(0, 2), [Cr + 36, T[1] + 39], 6.5 * S, 0.6);       // little
    };
    hand(ctx);

    // raised arm, claws spread against the wall
    limb(ctx, [P(248, -194, 38), P(300, -222, 28), P(326, -256, 22), P(330, -296, 17), P(324, -322, 14)]);
    const hp = P(322, -330);
    ctx.beginPath(); ctx.ellipse(hp[0], hp[1], 14 * S, 17 * S, -0.2, 0, 7); ctx.fill();
    finger(ctx, P(312, -336).slice(0, 2), P(276, -384).slice(0, 2), 8.5 * S, 0.9);
    finger(ctx, P(318, -340).slice(0, 2), P(304, -404).slice(0, 2), 8.5 * S, 0.6);
    finger(ctx, P(326, -340).slice(0, 2), P(340, -402).slice(0, 2), 8.5 * S, -0.5);
    finger(ctx, P(332, -336).slice(0, 2), P(370, -378).slice(0, 2), 7.5 * S, -0.9);
    finger(ctx, P(312, -322).slice(0, 2), P(272, -330).slice(0, 2), 7.5 * S, 1);

    return { eye: hx(40, -22), hs, tilt, hand };
  }

  // ---------------- window to the purple night ----------------
  function arch(path, x0, x1, yS, ySill) {
    const w = x1 - x0;
    path.moveTo(x0, ySill); path.lineTo(x0, yS);
    path.arc(x1, yS, w, Math.PI, Math.PI + Math.PI / 3);
    path.arc(x0, yS, w, -Math.PI / 3, 0);
    path.lineTo(x1, ySill); path.closePath();
  }
  function tree(ctx, x, y, ang, len, w, depth, r) {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    const mx = (x + x2) / 2 + (r() - 0.5) * len * 0.3, my = (y + y2) / 2 + (r() - 0.5) * len * 0.3;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
    if (depth <= 0 || w < 0.7) return;
    const n = r() < 0.35 ? 3 : 2;
    for (let i = 0; i < n; i++) tree(ctx, x2, y2, ang + (i - (n - 1) / 2) * 0.62 + (r() - 0.5) * 0.5, len * (0.62 + r() * 0.2), w * 0.64, depth - 1, r);
  }
  function bat(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath();
    ctx.moveTo(0, -3); ctx.quadraticCurveTo(-6, -9, -16, -8); ctx.quadraticCurveTo(-13, -4, -14, 1); ctx.quadraticCurveTo(-10, -1, -8, 3);
    ctx.quadraticCurveTo(-4, 0, 0, 4); ctx.quadraticCurveTo(4, 0, 8, 3); ctx.quadraticCurveTo(10, -1, 14, 1); ctx.quadraticCurveTo(13, -4, 16, -8);
    ctx.quadraticCurveTo(6, -9, 0, -3); ctx.fill(); ctx.restore();
  }
  function drawWindow(ctx) {
    const x0 = 1158, x1 = 1384, yS = 316, ySill = 536, w = x1 - x0, cx = (x0 + x1) / 2, apex = yS - w * 0.866;
    const inner = new Path2D(); arch(inner, x0, x1, yS, ySill);
    ctx.save(); ctx.clip(inner);
    let g = ctx.createLinearGradient(0, apex, 0, ySill);
    g.addColorStop(0, '#170b36'); g.addColorStop(0.5, '#33205f'); g.addColorStop(0.82, '#5f3c98'); g.addColorStop(1, '#8460bb');
    ctx.fillStyle = g; ctx.fillRect(x0, apex, w, ySill - apex);
    const mx = cx + 50, my = 262;
    const m = ctx.createRadialGradient(mx, my, 20, mx, my, 170);
    m.addColorStop(0, 'rgba(214,190,255,.5)'); m.addColorStop(1, 'rgba(214,190,255,0)');
    ctx.fillStyle = m; ctx.fillRect(x0, apex, w, ySill - apex);
    ctx.fillStyle = '#efe6ff'; ctx.beginPath(); ctx.arc(mx, my, 31, 0, 7); ctx.fill();
    // far hills and dead trees, three cold purple layers
    const r = rng(7);
    ctx.fillStyle = '#4b2f82'; ctx.beginPath(); ctx.moveTo(x0, ySill);
    for (let x = x0; x <= x1 + 10; x += 10) ctx.lineTo(x, 470 + Math.sin(x * 0.03) * 10 + Math.sin(x * 0.011) * 14);
    ctx.lineTo(x1, ySill); ctx.fill();
    ctx.strokeStyle = '#3a2370'; ctx.fillStyle = '#3a2370'; ctx.lineCap = 'round';
    for (const tx of [1188, 1236, 1350]) tree(ctx, tx, 476, -Math.PI / 2 + (r() - 0.5) * 0.2, 26, 4, 5, r);
    ctx.fillStyle = '#26164e'; ctx.beginPath(); ctx.moveTo(x0, ySill);
    for (let x = x0; x <= x1 + 10; x += 10) ctx.lineTo(x, 500 + Math.sin(x * 0.05 + 2) * 7);
    ctx.lineTo(x1, ySill); ctx.fill();
    ctx.strokeStyle = '#1a0d38'; ctx.fillStyle = '#1a0d38';
    tree(ctx, x1 + 6, 540, -Math.PI / 2 - 0.5, 70, 9, 6, rng(21));
    ctx.fillStyle = '#140a2c';
    bat(ctx, 1206, 214, 1.0, -0.15); bat(ctx, 1232, 190, 0.7, 0.2);
    ctx.restore();
    // frame, mullions, tracery and sill: black cut paper
    const fr = new Path2D(); arch(fr, x0 - 16, x1 + 16, yS, ySill + 2); arch(fr, x0, x1, yS, ySill);
    ctx.fillStyle = INK; ctx.fill(fr, 'evenodd');
    ctx.fillRect(cx - 5, apex, 10, ySill - apex);
    ctx.fillRect(x0, yS + 56, w, 8);
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(cx, yS - 82, 30, 0, 7); ctx.stroke();
    ctx.fillRect(x0 - 34, ySill, w + 68, 15);
    ctx.beginPath(); ctx.moveTo(x0 - 26, ySill + 15); ctx.lineTo(x1 + 26, ySill + 15); ctx.lineTo(x1 + 14, ySill + 24); ctx.lineTo(x0 - 14, ySill + 24); ctx.fill();
  }

  // ---------------- wall ----------------
  function drawWall(ctx, geo) {
    let g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1c1132'); g.addColorStop(0.55, '#24153d'); g.addColorStop(1, '#140b23');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // flashlight pool on the wall
    const LX = 990, LY = 470, RX = 660, RY = 540;
    ctx.save(); ctx.translate(LX, LY); ctx.scale(1, RY / RX);
    g = ctx.createRadialGradient(0, 0, 0, 0, 0, RX);
    g.addColorStop(0, 'rgba(255,212,130,1)'); g.addColorStop(0.3, 'rgba(252,182,92,1)'); g.addColorStop(0.58, 'rgba(232,128,52,.97)');
    g.addColorStop(0.8, 'rgba(160,66,42,.78)'); g.addColorStop(0.92, 'rgba(90,32,52,.45)'); g.addColorStop(1, 'rgba(40,16,52,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, RX, 0, 7); ctx.fill(); ctx.restore();
    // cold moonlight pooling in the lower-left corner, so the near branch reads against it
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    g = ctx.createRadialGradient(10, 860, 0, 10, 860, 430);
    g.addColorStop(0, 'rgba(120,80,210,.5)'); g.addColorStop(0.5, 'rgba(90,56,170,.22)'); g.addColorStop(1, 'rgba(60,30,120,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 400, 500, 500); ctx.restore();
    // very light plaster mottling
    const r = rng(11);
    for (let i = 0; i < 70; i++) {
      const x = r() * W, y = r() * H, rr = 50 + r() * 170, dark = r() < 0.5, m = ctx.createRadialGradient(x, y, 0, x, y, rr);
      m.addColorStop(0, dark ? `rgba(40,10,20,${r() * 0.06})` : `rgba(255,230,190,${r() * 0.04})`); m.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = m; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    drawWindow(ctx);
    // the paper's own soft shadow on the wall
    const q = [[0, 0], [geo.w, 0], [geo.w, geo.ph], [0, geo.ph]].map(([x, y]) => toS(x, y));
    ctx.save(); ctx.filter = 'blur(14px)'; ctx.fillStyle = 'rgba(8,3,12,.62)'; ctx.translate(16, -9);
    ctx.beginPath(); q.forEach((v, i) => i ? ctx.lineTo(...v) : ctx.moveTo(...v)); ctx.fill(); ctx.restore();
  }

  // ---------------- front paper-cut layer ----------------
  function cobweb(ctx, ox, oy, R, seed) {
    const r = rng(seed), n = 7, sp = [];
    for (let i = 0; i < n; i++) sp.push([0.12 + (i / (n - 1)) * 1.32 + (r() - 0.5) * 0.08, R * (0.78 + r() * 0.35)]);
    const draw = () => {
      for (const [a, L] of sp) { ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(a) * L, oy + Math.sin(a) * L); ctx.stroke(); }
      const rr2 = rng(seed + 1);
      for (let k = 1; k <= 6; k++) {
        const rr = k * R / 6.6; ctx.beginPath();
        for (let i = 0; i < n - 1; i++) {
          const a1 = sp[i][0], a2 = sp[i + 1][0], r1 = rr * (0.94 + rr2() * 0.12), r2 = rr * (0.94 + rr2() * 0.12);
          const am = (a1 + a2) / 2, sag = rr * 0.86;
          if (i === 0) ctx.moveTo(ox + Math.cos(a1) * r1, oy + Math.sin(a1) * r1);
          ctx.quadraticCurveTo(ox + Math.cos(am) * sag, oy + Math.sin(am) * sag, ox + Math.cos(a2) * r2, oy + Math.sin(a2) * r2);
        }
        ctx.stroke();
      }
    };
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(205,180,255,.22)'; ctx.translate(0.8, 0.8); draw(); ctx.restore();
    ctx.save(); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(6,3,10,.95)'; draw(); ctx.restore();
  }
  function drawFront(ctx) {
    cobweb(ctx, 0, 0, 236, 3);
    // a dead branch close to the lens, slightly out of focus, kept to the paper's margin
    ctx.save(); ctx.filter = 'blur(1.4px)'; ctx.fillStyle = INK;
    const st = limb(ctx, [[-24, 770, 22], [36, 736, 15], [88, 714, 9], [126, 694, 5], [150, 680, 0]]);
    spikes(ctx, st.L, 0.1, 0.8, 9, 8, 0.6);
    spikes(ctx, st.R, 0.15, 0.75, 12, 7, 0.6);
    limb(ctx, [[34, 738, 7], [50, 700, 5], [46, 668, 3], [58, 644, 0]]);
    limb(ctx, [[88, 716, 5], [102, 742, 3], [116, 758, 0]]);
    limb(ctx, [[14, 752, 8], [12, 796, 5], [28, 834, 3], [24, 866, 0]]);
    const leaf = (x, y, a, s) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(7 * s, 9 * s, 0, 24 * s); ctx.quadraticCurveTo(-7 * s, 9 * s, 0, 0); ctx.fill(); ctx.restore(); };
    leaf(116, 756, -0.3, 1); leaf(24, 864, 0.25, 0.9); leaf(58, 644, 2.6, 0.8);
    ctx.restore();
    // vignette
    const g = ctx.createRadialGradient(860, 470, 380, 860, 470, 1020);
    g.addColorStop(0, 'rgba(10,5,18,0)'); g.addColorStop(1, 'rgba(10,5,18,.6)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // ---------------- UI bits ----------------
  function icons() {
    const ghost = (f) => `<svg width="17" height="20" viewBox="0 0 17 20"><path d="M8.5 1C4.4 1 1.6 4.2 1.6 8.3V19l2.3-1.7 2.3 1.7 2.3-1.7 2.3 1.7 2.3-1.7 2.3 1.7V8.3C15.4 4.2 12.6 1 8.5 1z" ${f ? 'fill="#ffb54f"' : 'fill="none" stroke="#c98a4a" stroke-opacity=".75" stroke-width="1.3"'} stroke-linejoin="round"/>${f ? '<circle cx="6" cy="8" r="1.5" fill="#1b0f2c"/><circle cx="11" cy="8" r="1.5" fill="#1b0f2c"/>' : ''}</svg>`;
    document.getElementById('icons').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ghost(i < 3)).join('');
  }
  function badge(C) {
    const b = document.getElementById('badge'), R = 17, arc = 2 * Math.PI * R;
    b.style.left = (C[0] - 36) + 'px'; b.style.top = (C[1] - 36) + 'px';
    b.innerHTML = `<defs><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g transform="translate(36 36)">
        <circle r="${R}" fill="none" stroke="rgba(120,40,10,.45)" stroke-width="2"/>
        <circle r="${R}" fill="none" stroke="#ff9d2e" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${arc * 0.4} 999" transform="rotate(-90)" filter="url(#gl)"/>
        <circle r="3.4" fill="#ff9d2e" filter="url(#gl)"/>
        <rect x="27" y="-13" width="178" height="26" rx="13" fill="rgba(20,9,24,.9)" stroke="#f2a54a" stroke-width="1.2"/>
        <text x="116" y="4.2" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="11" letter-spacing="2.4" fill="#ffc46e">HOLD TO EXORCISE</text>
      </g>`;
  }

  function run() {
    const geo = buildPaper();
    const { p, w, ph, colR, dollar } = geo;
    const ly = dollar.y + dollar.h * 0.55;
    const O = toS(w, ly), T = toS(dollar.x + dollar.w, ly), Cr = toS(colR, ly)[0];

    // monster silhouette on its own layer
    const mc = document.createElement('canvas'); mc.width = W; mc.height = H;
    const mx = mc.getContext('2d');
    const info = monster(mx, O, T, Cr);

    const wall = document.getElementById('wall').getContext('2d');
    drawWall(wall, geo);
    wall.save(); wall.filter = 'blur(9px)'; wall.globalAlpha = 0.35; wall.drawImage(mc, 0, 0); wall.restore();
    // tint the silhouette to the shadow ink
    const tc = document.createElement('canvas'); tc.width = W; tc.height = H; const tx = tc.getContext('2d');
    tx.drawImage(mc, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = '#0b0611'; tx.fillRect(0, 0, W, H);
    wall.save(); wall.filter = 'blur(0.7px)'; wall.drawImage(tc, 0, 0); wall.restore();
    // its eye: a cold ember, the only light inside the shadow
    const [ex, ey] = info.eye;
    wall.save(); wall.translate(ex, ey); wall.rotate(info.tilt);
    let eg = wall.createRadialGradient(0, 0, 0, 0, 0, 26); eg.addColorStop(0, 'rgba(255,214,140,.55)'); eg.addColorStop(1, 'rgba(255,170,80,0)');
    wall.fillStyle = eg; wall.fillRect(-30, -30, 60, 60);
    wall.fillStyle = '#fff1cf'; wall.beginPath(); wall.ellipse(0, 0, 7.5, 3.4, -0.25, 0, 7); wall.fill();
    wall.restore();

    // the shadow also falls on the paper: right margin + the blank ends of the lines next to "$4,300."
    const ps = document.getElementById('pshade'); ps.width = w; ps.height = ph;
    const pc = ps.getContext('2d'), bx = Math.max(geo.end3.x, dollar.x + dollar.w) + 4, by = geo.end3.y - 2;
    pc.save(); pc.beginPath(); pc.rect(colR + 6, 0, w - colR, ph);
    pc.rect(bx, by, colR + 7 - bx, dollar.y + dollar.h + 2 - by); pc.clip();
    pc.setTransform(ca, -sa, sa, ca, -(PX * ca + PY * sa), PX * sa - PY * ca);
    const hc = document.createElement('canvas'); hc.width = W; hc.height = H; info.hand(hc.getContext('2d'));
    pc.filter = 'blur(0.8px)'; pc.drawImage(hc, 0, 0); pc.restore();
    pc.globalCompositeOperation = 'source-in'; pc.fillStyle = 'rgb(46,26,36)'; pc.fillRect(0, 0, w, ph);

    // light on the paper: warm spot at the cursor, cold moonlight elsewhere
    const [cx, cy] = geo.cur, pl = document.getElementById('plight');
    pl.style.width = w + 'px'; pl.style.height = ph + 'px';
    pl.style.background = `radial-gradient(circle at ${cx}px ${cy}px, rgb(255,239,210) 0, rgb(255,230,192) 150px, rgb(246,214,186) 190px, rgb(200,176,198) 236px, rgb(162,142,182) 400px, rgb(130,114,162) 680px, rgb(120,104,154) 900px)`;

    const front = document.getElementById('front').getContext('2d');
    drawFront(front);

    icons();
    badge(toS(cx, cy));
    const gh = document.getElementById('ghost');
    gh.style.left = '968px'; gh.style.top = '596px';
  }

  document.fonts.ready.then(() => Promise.all(['700 10px Cinzel', '16px "EB Garamond"', '700 16px "EB Garamond"', 'italic 37px "IM Fell English"', '900 40px "Cinzel Decorative"'].map(f => document.fonts.load(f)))).then(run);
})();

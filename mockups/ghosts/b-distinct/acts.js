// Per-species content for the setting sheets: the flagged clause, the reveal action (enters + acts it out), the exorcise
// result, portrait placement and callouts. Paper units: clause column x 58..548, margin 548..675, paper edge x = 675, room beyond.
// During the reveal a ghost may grow big, but only into the margin and past the paper edge; no clause letter is ever covered.
window.A = (() => {
  const { C } = L, k = K;
  const coinsAlong = (ctx, pts, n, r, seed) => { const P = k.spline(pts, 16), S2 = k.resample(P, k.length(P) / n), q = k.rng(seed); S2.forEach(([x, y]) => SP.money.coin(ctx, x, y, r * (0.8 + q() * 0.4), q() * 3, 0.5 + q() * 0.3)); };
  const star = (ctx, x, y, r, col = C.yellow) => { const p = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * 0.45 : r * (0.85 + (i % 4) * 0.08); p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } k.cel(ctx, k.poly(p), { fill: col, shade: C.orange, d: r * 0.2, lw: 2, mr: false }); };
  const puff = (ctx, x, y, r, seed) => k.cel(ctx, k.blob(x, y, r, r * 0.8, seed, 0.12, 9), { fill: '#fbf3dc', shade: '#d9c391', d: r * 0.3, lw: 1.6, mr: false });
  const crackLine = (ctx, x0, x1, y, seed, amp = 2.4) => { const r = k.rng(seed), pts = []; for (let x = x0; x >= x1; x -= 7 + r() * 6) pts.push([x, y + (r() - 0.5) * amp * 2]); k.line(ctx, pts, 1.6, C.ink, 0.6, false); };
  // SFX words live in the margin or past the paper edge, never over clause text
  const sfx = (ctx, t, x, y, ...r) => S.sfx(ctx, t, Math.max(554, x), y, ...r);
  // corner brackets around the key words: ticks sit above and below the letters, never across them
  const box = (ctx, r, col, pad = 3, w = 1.6, dash) => {
    ctx.save(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    const x0 = r.x - pad, x1 = r.x + r.w + pad, t = r.y + 2.5, b = r.y + S.LH - 1.5, L2 = Math.min(8, r.w / 3);
    ctx.beginPath();
    ctx.moveTo(x0, t + 3.5); ctx.lineTo(x0, t); ctx.lineTo(x0 + L2, t); ctx.moveTo(x1 - L2, t); ctx.lineTo(x1, t); ctx.lineTo(x1, t + 3.5);
    ctx.moveTo(x0, b - 3); ctx.lineTo(x0, b); ctx.lineTo(x0 + L2, b); ctx.moveTo(x1 - L2, b); ctx.lineTo(x1, b); ctx.lineTo(x1, b - 3);
    ctx.stroke(); ctx.restore(); };
  const G_ = (ctx, key, x, y, s, st) => S.ghost(ctx, SP[key], x, y, s, st);

  const D = {
    lock: {
      n: '2', quote: 'This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term.',
      keys: ['automatically renew'], enters: 'CHAINS RATTLE IN FROM THE PAPER EDGE', acts: 'CHAINS LOCK THE CLAUSE IN, IN THE GAPS AROUND IT', exoT: 'SHACKLE SPRINGS OPEN, THE CHAIN SNAPS',
      portrait: [292, 440, 1.6], spot: [292, 500],
      notes: [['JACK-O-LANTERN EYES', [-28, 16], [40, 300]], ['KEYHOLE MOUTH', [0, 60], [40, 640]], ['CHAINS FOR ARMS', [100, 40], [380, 760]]],
      enter(ctx, G) {
        const cy = G.mark.cy;
        SP.lock.chain(ctx, [[820, cy - 80], [740, cy - 50], [660, cy - 40], [600, cy - 14]], { s: 0.6, step: 9.5 });
        SP.lock.chain(ctx, [[830, cy + 70], [740, cy + 56], [660, cy + 46], [604, cy + 26]], { s: 0.6, step: 9.5 });
        G_(ctx, 'lock', 776, cy, 0.42, { pose: 'perch', chains: false });
        for (const y of [-40, 0, 40]) k.brush(ctx, [[846, cy + y], [880, cy + y + 4]], 3, 0.3);
        sfx(ctx, 'RATTLE', 690, cy + 120, 28, -0.1, C.yellow, C.purple);
      },
      act(ctx, G) {
        const cy = G.mark.cy, b = G.bot, sx = 650, sy = cy + 2, s = 0.5, hook = [sx + 8 * s, sy - 92 * s];
        SP.lock.chain(ctx, [[hook[0] - 14, hook[1] + 4], [600, -7.5], [480, -7.5], [300, -7.5], [70, -7.5], [44, 14], [44, b - 14], [70, b + 7.5], [300, b + 7.5], [540, b + 7.5], [600, b + 2], [hook[0] + 10, hook[1] + 2]], { s: 0.55, step: 9 });
        G_(ctx, 'lock', sx, sy, s, { pose: 'perch', chains: false });
        sfx(ctx, 'CLANK!', 690, cy + 96, 38, -0.12);
      },
      exo(ctx, G) {
        const cy = G.mark.cy, r = k.rng(3);
        G_(ctx, 'lock', 622, cy + 6, 0.42, { pose: 'snap' });
        for (let i = 0; i < 10; i++) { const a = -1.5 + i * 0.33, d = 62 + r() * 36; SP.lock.link(ctx, 640 + Math.cos(a) * d * 0.9, cy + Math.sin(a) * d * 0.85, r() * 3, i % 2 === 0, 0.7, true); }
        sfx(ctx, 'SNAP!', 670, cy + 96, 34, -0.1);
      }
    },
    money: {
      n: '4', quote: 'Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.',
      keys: ['$4,300'], enters: 'CRAWLS OUT FROM UNDER THE PAPER', acts: 'DRINKS THE MONEY OUT OF THE FIGURE', exoT: 'PULLED OFF; SPITS THE COINS BACK',
      portrait: [290, 470, 1.85],
      notes: [['LAMPREY MOUTH, NO EYES', [-44, -50], [40, 210]], ['THE COINS IT DRANK', [60, 40], [330, 650]], ['SLIME', [-20, -4], [40, 560]]],
      enter(ctx, G) {
        const f = G.keys[0][0], y = f.y + 40;
        // lumps moving under the sheet; the tail still out in the room
        ctx.save(); ctx.beginPath(); ctx.rect(675, -500, 500, 1000); ctx.clip(); G_(ctx, 'money', 740, y, 0.62, { pose: 'latch', swell: 0.3 }); ctx.restore();
        for (const [x, w, a] of [[640, 40, 1], [586, 30, 0.75], [544, 20, 0.45]]) { ctx.save(); ctx.globalAlpha = a; k.cel(ctx, k.blob(x, y, w, w * 0.45, x, 0.05), { fill: '#fbf3dc', shade: '#d6bd86', hl: '#fffaf0', d: w * 0.4, lw: 1.6, mr: false }); ctx.restore(); }
        sfx(ctx, 'SQUISH', 640, y + 90, 26, -0.08, C.pink, C.purple);
      },
      act(ctx, G) {
        const f = G.keys[0][0], y = f.y;
        box(ctx, f, C.red, 3, 2);
        coinsAlong(ctx, [[f.x + f.w + 4, y + 2], [f.x + 140, y - 2], [360, y + 1], [480, y - 1], [552, y + 2]], 13, 4.4, 4);
        G_(ctx, 'money', 564 + 50 * 0.8, y + 10, 0.8, { pose: 'latch', swell: 1 });
        sfx(ctx, 'SLURRP!', 610, y + 100, 36, -0.08);
      },
      exo(ctx, G) {
        const f = G.keys[0][0], y = f.y;
        ctx.save(); ctx.lineWidth = 2.6; ctx.strokeStyle = C.red; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse(566, y + 12, 7, 15, 0, 0, 7); ctx.stroke(); ctx.restore();
        G_(ctx, 'money', 626, y - 30, 0.55, { pose: 'snap' });
        coinsAlong(ctx, [[600, y - 40], [566, y - 12], [548, y + 0.5], [440, y], [330, y + 0.5], [f.x + f.w + 12, y]], 9, 4.4, 9);
        sfx(ctx, 'POP!', 640, y + 80, 38, -0.1);
      }
    },
    rules: {
      n: '6', quote: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.',
      keys: ['at any time', 'constitutes acceptance.'], enters: 'RISES OUT OF THE WORDS AS INK', acts: 'WRITES NEW RULES IN BETWEEN THE LINES', exoT: 'SPLATS INTO A FLAT BLOT; ITS EDITS FADE',
      portrait: [290, 470, 1.42],
      notes: [['TURNING YELLOW: MID-CHANGE', [40, -80], [330, 170]], ['RED PEN + ERASER', [-100, -110], [40, 170]], ['GOAT-BAR PUPILS', [-32, -12], [40, 760]]],
      enter(ctx, G) {
        const r = G.keys[0][0], cy = G.mark.cy;
        for (let i = 0; i < 4; i++) { const x = r.x + 6 + i * (r.w / 4); k.brush(ctx, [[x, r.y + 3], [x + 6, r.y - 4], [x + 14, r.y - 7]], 0.6, 2.6, '#2a1150'); }
        k.brush(ctx, [[r.x + r.w, r.y + 1], [450, r.y - 1], [540, r.y + 1], [600, cy + 30]], 1.5, 6, '#2a1150');
        k.cel(ctx, k.ell(650, cy + 42, 74, 15), { fill: '#3b1d63', shade: '#2a1150', d: 5, lw: 2.2, mr: false });
        ctx.save(); ctx.beginPath(); ctx.rect(560, cy - 300, 200, 342); ctx.clip(); G_(ctx, 'rules', 650, cy + 70, 0.5, { pose: 'idle' }); ctx.restore();
        sfx(ctx, 'BLOOP', 640, cy + 110, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        // proof-reader's marks: a caret under the line, a leader along the gap, the new rule written in the margin
        const [a, b] = G.keys, ra = a[0], rb = b[b.length - 1];
        const note = (r, lines, ny) => {
          const x = r.x + r.w + 2, yb = r.base + 6;
          ctx.save(); ctx.lineWidth = 1.5; ctx.strokeStyle = C.red; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath(); ctx.moveTo(x - 4, yb + 1); ctx.lineTo(x, r.base + 1.5); ctx.lineTo(x + 4, yb + 1); ctx.stroke();
          ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(x + 4, yb); ctx.lineTo(550, yb); ctx.lineTo(556, ny - 4); ctx.stroke(); ctx.restore();
          ctx.save(); ctx.font = "bold 10.5px 'Comic Neue'"; ctx.fillStyle = C.red; lines.forEach((t, i) => ctx.fillText(t, 560, ny + i * 12)); ctx.restore();
          return [560 + 52, ny + lines.length * 12 - 6];
        };
        note(ra, ['+ $50 PET FEE'], ra.y + 4);
        const t = note(rb, ['+ NO GUESTS', '  AFTER 9 PM'], rb.y + 34);
        const g = [758, G.mark.cy + 4], s = 0.5;
        G_(ctx, 'rules', g[0], g[1], s, { pose: 'write', target: [(t[0] + 8 - g[0]) / s, (t[1] + 2 - g[1]) / s] });
        sfx(ctx, 'SKRITCH!', 690, G.mark.cy + 116, 32, -0.08);
      },
      exo(ctx, G) {
        const [a, b] = G.keys, ra = a[0], rb = b[b.length - 1];
        ctx.save(); ctx.globalAlpha = 0.3; ctx.font = "bold 10.5px 'Comic Neue'"; ctx.fillStyle = C.red; ctx.strokeStyle = C.red; ctx.lineWidth = 1.2;
        for (const [t, x, y] of [['+ $50 PET FEE', 560, ra.y + 4], ['+ NO GUESTS', 560, rb.y + 34], ['  AFTER 9 PM', 560, rb.y + 46]]) { ctx.fillText(t, x, y); ctx.beginPath(); ctx.moveTo(x, y - 3.5); ctx.lineTo(x + ctx.measureText(t).width, y - 3.5); ctx.stroke(); }
        ctx.restore();
        G_(ctx, 'rules', 640, G.mark.cy + 8, 0.42, { pose: 'snap' });
        sfx(ctx, 'SPLAT!', 660, G.mark.cy + 86, 34, -0.1);
      }
    },
    risk: {
      n: '5', quote: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.',
      keys: ['all repairs'], enters: 'DROPS FROM ABOVE ON A SNAPPING ROPE', acts: 'SLAMS DOWN BESIDE THE CLAUSE; THE PAPER CAVES IN', exoT: 'CRACKS IN TWO',
      portrait: [290, 560, 1.95], spot: [290, 520],
      notes: [['1-TON IRON BODY', [-30, 70], [40, 820]], ['FURNACE EYES', [22, 15], [360, 360]], ['FRAYING ROPE', [12, -150], [330, 180]]],
      enter(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'risk', 640, cy - 120, 0.55, { pose: 'drop', dust: false });
        k.cel(ctx, k.tube([[650, cy - 196], [649, cy - 320]], 5), { fill: '#d9a35b', shade: '#8f5a1e', d: 1.5, lw: 1.4, mr: false });
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(59,29,99,.3)'; ctx.fill(k.ell(640, cy + 40, 46, 8)); ctx.restore();
        sfx(ctx, 'WHEEE...', 690, cy + 110, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        const cy = G.mark.cy, b = G.bot, x = 640, s = 0.62, foot = cy + 84 * s;
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(90,60,30,.34)'; ctx.fill(k.blob(x + 6, foot, 80, 16, 6, 0.1, 14)); ctx.restore();
        crackLine(ctx, 572, 140, b + 7.5, 4); crackLine(ctx, 572, 240, -7.5, 8, 2);
        k.line(ctx, [[572, b + 7.5], [586, foot - 4]], 1.6, C.ink, 0.6, false); k.line(ctx, [[572, -7.5], [584, cy - 30]], 1.6, C.ink, 0.6, false);
        G_(ctx, 'risk', x, cy, s, { pose: 'perch' });
        for (const [px, py, r] of [[x - 58, foot - 4, 12], [x - 72, foot - 18, 7], [x + 70, foot - 4, 12], [x + 84, foot - 18, 7]]) puff(ctx, px, py, r, px);
        sfx(ctx, 'THUD!', 600, cy - 70, 40, -0.12);
      },
      exo(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'risk', 626, cy, 0.5, { pose: 'snap' });
        sfx(ctx, 'CRUNCH!', 640, cy + 90, 32, -0.1);
      }
    },
    rights: {
      n: '10', quote: 'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.',
      keys: ['furnishings and belongings'], enters: 'REACHES IN OVER THE PAPER EDGE', acts: 'PEELS A COPY OF YOUR WORDS OFF THE LINE', exoT: 'FINGERS FORCED OPEN; BONES CLATTER DOWN',
      portrait: [330, 470, 1.6],
      notes: [['BLACK TALONS', [-80, -18], [40, 260]], ['SIGNET RING', [-16, -20], [40, 150]], ['SHROUD SLEEVE', [150, 90], [300, 740]]],
      enter(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'rights', 690, cy - 6, 0.7, { pose: 'idle' });
        sfx(ctx, 'CREEP...', 690, cy + 130, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        const rs = G.keys[0], cy = G.mark.cy, s = 0.72, px = 592, py = cy + 10;
        for (const r of rs) box(ctx, r, '#7d62a8', 2, 1.2, [3, 3]);
        const r = rs[rs.length - 1], gy = r.y + 1.5; // the dotted trail runs in the gap above the line, never across words
        ctx.save(); ctx.setLineDash([3, 4]); ctx.lineWidth = 1.2; ctx.strokeStyle = '#7d62a8';
        ctx.beginPath(); ctx.moveTo(r.x + r.w - 2, r.y + 5); ctx.lineTo(r.x + r.w + 2, gy); ctx.lineTo(550, gy); ctx.quadraticCurveTo(566, gy, px - 30, py - 8); ctx.stroke(); ctx.restore();
        G_(ctx, 'rights', px + 74 * s, py - 10 * s, s, { pose: 'grab', scrap: false });
        SP.rights.scrap(ctx, px, py, -0.22, ['furnishings', 'and belongings'], 80);
        sfx(ctx, 'SNATCH!', 640, cy + 110, 34, -0.08);
      },
      exo(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'rights', 690, cy + 4, 0.55, { pose: 'snap' });
        // the copy flutters free in the margin; the words on the line were never touched
        SP.rights.scrap(ctx, 590, cy + 44, 0.35, ['furnishings', 'and belongings'], 80);
        for (const d of [0, 9]) k.brush(ctx, [[560 + d, cy + 6 + d], [572 + d, cy + 18 + d]], 0.4, 2.2);
        sfx(ctx, 'CLATTER!', 640, cy + 100, 30, -0.08);
      }
    },
    dispute: {
      n: '9', quote: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.',
      keys: ['binding arbitration'], enters: 'A SHADOW BEHIND THE SHEET LEANS OUT', acts: 'GAVEL BANGS; A CRACK RUNS ALONG THE GAP', exoT: 'GAVEL SNAPS; NOBODY UNDER THE WIG',
      portrait: [300, 480, 1.62], spot: [290, 520],
      notes: [['NO FACE: ONLY RED EYES', [0, -48], [350, 150]], ['EMPTY SLEEVE HOLDS THE GAVEL', [-92, -54], [40, 330]], ['RED ROBE, GHOST HEM', [60, 120], [330, 800]]],
      enter(ctx, G) {
        const cy = G.mark.cy;
        ctx.save(); ctx.beginPath(); ctx.rect(540, -400, 135, 900); ctx.clip(); ctx.globalAlpha = 0.17; ctx.filter = 'brightness(0)'; G_(ctx, 'dispute', 640, cy + 20, 0.62, { pose: 'idle' }); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(675, -400, 400, 900); ctx.clip(); G_(ctx, 'dispute', 720, cy + 20, 0.62, { pose: 'idle' }); ctx.restore();
        sfx(ctx, 'AHEM.', 700, cy + 150, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        const cy = G.mark.cy, b = G.bot, s = 0.6, gx = 700, gy = cy - 30;
        const hit = [gx - 150 * s, gy + 92 * s];
        crackLine(ctx, hit[0] - 6, 90, b + 7.5, 11, 3);
        k.line(ctx, [[hit[0] - 6, b + 7.5], [hit[0], hit[1] + 8]], 1.8, C.ink, 0.6, false);
        star(ctx, hit[0] + 4, hit[1] + 4, 22);
        G_(ctx, 'dispute', gx, gy, s, { pose: 'bang' });
        sfx(ctx, 'BANG!', 590, cy - 76, 40, -0.12);
      },
      exo(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'dispute', 660, cy - 4, 0.48, { pose: 'snap' });
        sfx(ctx, 'CRACK!', 650, cy + 100, 32, -0.08);
      }
    },
    deadline: {
      n: '11', quote: 'Tenant must report any billing error in writing within thirty (30) days of the charge; after that, the charge is final',
      keys: ['within thirty (30) days'], enters: 'THE NUMBER CRUMBLES INTO SAND', acts: 'SAND POURS FROM THE DEADLINE INTO AN HOURGLASS', exoT: 'TIPPED ON ITS SIDE: THE SAND STOPS',
      example: true, portrait: [290, 470, 1.95],
      notes: [['SAND FACE, DRAINING AWAY', [0, -60], [330, 190]], ['PLATE SHOWS THE DEADLINE FOUND', [0, 112], [40, 840]], ['COBWEB', [-60, -92], [40, 150]]],
      enter(ctx, G) {
        const r = G.keys[0][0], q = k.rng(5), cy = G.mark.cy;
        box(ctx, r, '#e0901c', 2, 2);
        // the sand runs along the gap above the line to the margin, then falls in the margin only
        ctx.fillStyle = '#e0901c';
        for (let i = 0; i < 90; i++) { const t = i / 90; let x, y;
          if (t < 0.6) { x = r.x + r.w + (t / 0.6) * (590 - r.x - r.w); y = r.y + 1.5 + (q() - 0.5) * 3; } else { x = 590 + (q() - 0.5) * 6; y = r.y + 2 + ((t - 0.6) / 0.4) * (cy + 26 - r.y); }
          ctx.beginPath(); ctx.arc(x, y, 0.9 + q() * 0.8, 0, 7); ctx.fill(); }
        k.cel(ctx, k.smooth([[566, cy + 44], [596, cy + 18], [626, cy + 12], [656, cy + 20], [682, cy + 44]], true, 5), { fill: C.yellow, shade: '#e0901c', d: 5, lw: 1.8, mr: false });
        sfx(ctx, 'CRUMBLE', 640, cy + 100, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        const r = G.keys[0][0], cy = G.mark.cy, q = k.rng(7), s = 0.55, hx = 646;
        box(ctx, r, '#e0901c', 2, 2);
        const pts = [...k.resample([[r.x + r.w + 2, r.y + 1.5], [552, r.y + 1.5]], 2.2).map(p => [p[0], p[1]]), ...k.spline([[552, r.y + 1.5], [580, r.y - 4], [hx - 10, cy - 128 * s], [hx, cy - 112 * s]], 20)];
        ctx.fillStyle = '#e0901c'; for (const [x, y] of pts) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(x + (q() - 0.5) * 3, y + (q() - 0.5) * 3, 0.9 + q(), 0, 7); ctx.fill(); }
        G_(ctx, 'deadline', hx, cy + 10, s, { pose: 'idle', fill: 0.85 });
        sfx(ctx, 'SSSSS...', 560, cy + 112, 28, -0.06, C.yellow, C.purple);
      },
      exo(ctx, G) {
        const cy = G.mark.cy;
        G_(ctx, 'deadline', 628, cy + 6, 0.44, { pose: 'snap' });
        sfx(ctx, 'THUNK!', 650, cy + 90, 32, -0.08);
      }
    },
    vague: {
      n: '7', quote: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.',
      keys: ['reasonable times', 'any purpose Landlord deems appropriate'], enters: 'FOG ROLLS IN ALONG THE BOTTOM', acts: 'FOG WRAPS THE VAGUE WORDS; THEY STAY SHARP', exoT: 'BLOWN AWAY; THE GRIN GOES LAST',
      portrait: [290, 470, 1.85],
      notes: [['BROKEN OUTLINE: NO CLEAR SHAPE', [-110, 0], [40, 240]], ['GRIN', [0, 20], [40, 730]], ['QUESTION-MARK WISP', [100, -70], [300, 190]]],
      enter(ctx, G) {
        const b = G.bot;
        for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.9 - i * 0.2; k.cel(ctx, k.tube([[960, b + 9 + i * 10], [800, b + 7 + i * 10], [660, b + 10 + i * 10], [500 + i * 40, b + 8 + i * 10]], t => (10 - i * 2) * Math.sin(Math.PI * t) + 1.5), { fill: '#b5e07a', shade: '#74aa42', d: 3, lw: 1.6, dash: [10, 4], mr: false }); ctx.restore(); }
        G_(ctx, 'vague', 760, b + 10, 0.5, { pose: 'idle' });
        sfx(ctx, 'WHOOO...', 640, b + 100, 26, -0.08, C.yellow, C.purple);
      },
      act(ctx, G) {
        ctx.save(); ctx.globalAlpha = 0.92;
        for (const rs of G.keys) for (const r of rs) { // wisps hug the words above and below, never across them
          for (const y of [r.y + 2, r.y + S.LH + 1]) k.cel(ctx, k.tube([[r.x - 4, y + 2], [r.x + r.w * 0.3, y - 1], [r.x + r.w * 0.7, y + 1], [r.x + r.w + 4, y - 1]], t => 4.4 * Math.sin(Math.PI * t) + 0.6), { fill: '#b5e07a', shade: '#74aa42', d: 1.4, lw: 1.2, dash: [7, 3], mr: false });
        }
        ctx.restore();
        const r0 = G.keys[0][0]; SP.vague.qwisp(ctx, r0.x + r0.w * 0.5, r0.y - 12, 0.16); // in the paragraph gap above the clause
        G_(ctx, 'vague', 660, G.mark.cy + 4, 0.6, { pose: 'idle' });
        sfx(ctx, 'HMMM?', 600, G.mark.cy + 100, 32, -0.06);
      },
      exo(ctx, G) {
        G_(ctx, 'vague', 640, G.mark.cy, 0.5, { pose: 'snap' });
        sfx(ctx, 'WHOOSH!', 640, G.mark.cy + 90, 32, -0.08);
      }
    }
  };
  return { D };
})();

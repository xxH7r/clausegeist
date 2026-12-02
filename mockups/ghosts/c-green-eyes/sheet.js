// Direction C sheets: layout and composition. ?s=<species key> | family | lineup | test
// The page sets document.title = 'done' when the canvas is final (the CDP driver waits for it).
(() => {
  const { C, F, clamp } = L, I = INK, A = ACTS;
  const q = new URLSearchParams(location.search), which = q.get('s') || 'family';
  const [W, H] = [1600, 1000];
  const cv = document.getElementById('c'), d = window.devicePixelRatio || 1;
  cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const ctx = cv.getContext('2d'); ctx.scale(d, d);

  // where a local point of a species lands when drawn with SP.fit
  function fitPt(s, x, y, w, h, o, lx, ly) {
    const b = o.box || s.box, sc = Math.min(w / (b[2] - b[0]), h / (b[3] - b[1])) * (o.k || 1);
    const tx = x + w / 2 - (b[0] + b[2]) / 2 * sc, ty = y + h / 2 - (b[1] + b[3]) / 2 * sc;
    return [tx + lx * sc * (o.flip ? -1 : 1), ty + ly * sc];
  }
  // what each hero callout points at (local units) and where its label sits (panel units)
  const HERO = {
    leech: { eye: [19, -116], feat: [-62, 74], txt: ['GOLD SPOTS:', 'THE MONEY IT HAS DRUNK'], lab: [24, 410] },
    wraith: { eye: [0, -70], feat: [-14, 46], txt: ['THE PADLOCK:', 'IT KEEPS YOU LOCKED IN'], lab: [24, 410] },
    squid: { eye: [0, -12], feat: [-40, -86], txt: ['ITS SKIN KEEPS CHANGING,', 'LIKE THE RULES'], lab: [24, 410] },
    gargoyle: { eye: [0, -40], feat: [-56, -110], txt: ['THE LOAD IT', 'DUMPS ON YOU'], lab: [24, 410] },
    hand: { eye: [-6, -34], feat: [-40, -146], txt: ['LONG FINGERS FOR', 'TAKING WHAT IS YOURS'], lab: [24, 410] },
    judge: { eye: [0, -40], feat: [112, 60], txt: ['HIS BENCH, HIS GAVEL:', 'THE FIGHT IS ON HIS GROUND'], lab: [24, 410] },
    hourglass: { eye: [0, -59], feat: [40, 80], txt: ['THE SAND IS THE GHOST:', 'YOUR TIME RUNNING OUT'], lab: [24, 410] },
    fog: { eye: [-6, -4], feat: [96, 50], txt: ['NO EDGES:', 'NOTHING IS PINNED DOWN'], lab: [24, 410] }
  };

  // ---- the room behind a hero: violet with flat cel bands, and a corner of the contract page as the floor
  function heroRoom(c, w, h) {
    c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
    c.fillStyle = I.LT.roomDeep; c.beginPath(); c.rect(0, 0, w, h); c.ellipse(w / 2, h * 0.46, w * 0.62, h * 0.56, 0, 0, 7); c.fill('evenodd');
    c.fillStyle = '#5a3598'; c.beginPath(); c.ellipse(w / 2, h * 0.46, w * 0.4, h * 0.38, 0, 0, 7); c.fill();
    const pg = new Path2D(); pg.moveTo(-20, h - 64); pg.lineTo(w + 20, h - 84); pg.lineTo(w + 20, h + 20); pg.lineTo(-20, h + 20); pg.closePath();
    c.fillStyle = I.LT.paper; c.fill(pg); c.lineWidth = 3; c.strokeStyle = C.ink; c.stroke(pg);
    c.save(); c.clip(pg); c.strokeStyle = 'rgba(22,17,15,.12)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40, h - 40 + i * 14 - i * 0); c.lineTo(w - 120 + i * 30, h - 46 + i * 14); c.stroke(); } c.restore();
  }
  function hero(c, s, w, h) {
    heroRoom(c, w, h);
    const o = { lw: 3.4 }, bx = [44, 46, w - 88, h - 128];
    const [sx] = fitPt(s, ...bx, o, 0, s.box[3]);
    I.castShadow(c, sx + 10, h - 56, (s.box[2] - s.box[0]) * 0.55, 12, 'rgba(40,16,80,.45)', 7);
    SP.fit(c, s, ...bx, o);
    const H_ = HERO[s.key], [ex, ey] = fitPt(s, ...bx, o, ...H_.eye), [fx, fy] = fitPt(s, ...bx, o, ...H_.feat);
    I.tag(c, 'LOOK', 10, 10, { size: 16, h: 28 });
    // family-trait callout (always the same words, top right); the species' own feature is labelled on the floor page
    I.callout(c, '', w - 40, 64, ex + 26, ey - 8, { color: C.acid, bend: -30 });
    I.note(c, ['THE FAMILY EYES:', 'THE SAME ON ALL 8'], w - 14, 34, { color: C.acid, size: 13, align: 'right' });
    c.save(); c.strokeStyle = C.ink; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, h - 52); c.quadraticCurveTo(fx - 30, (h - 52 + fy) / 2 + 20, fx, fy); c.stroke();
    c.strokeStyle = C.cream; c.lineWidth = 2; c.stroke(); c.restore();
    c.save(); c.fillStyle = C.ink; c.beginPath(); c.arc(fx, fy, 4.5, 0, 7); c.fill(); c.fillStyle = C.cream; c.beginPath(); c.arc(fx, fy, 2.6, 0, 7); c.fill(); c.restore();
    I.note(c, H_.txt.join(' '), 20, h - 22, { color: C.ink, size: 13 });
  }

  // ---- the actual-size block: the lights-on page at 17 px / 27 px with the 116 x 94 margin box, and its three states
  function actual(c, s, w, h) {
    c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
    const edge = w - 12, colEnd = edge - 124;
    const S = A.scene(c, w, 300, s.key, { fs: 17, lh: 27, cw: 494, x0: colEnd - 494, cy: 160, prevLines: 2, nextLines: 2 });
    // true lit-page geometry (mockups/v1b/lit): 494 px column, the 116 x 94 box right after it, paper edge after that
    S.mk.x = colEnd + 4; S.edge = edge;
    c.save(); c.beginPath(); c.rect(0, 0, w, 296); c.clip();
    I.litPage(c, w, 300, { sheet: [-40, -40, S.edge, 340], lays: S.lays, lines: [[S.quote, I.LT.slime, 2], ...S.keys.map(k => [k, C.red, 2.3])] });
    A.perch(c, S);
    // this is a crop of the right part of the real 494 px column: a torn edge shows where it is cut
    const tear = new Path2D(); tear.moveTo(-2, 0); for (let y = 0, k = 0; y <= 300; y += 9, k++) tear.lineTo(8 + (k % 2 ? 7 : 0) + ((k * 37) % 5), y); tear.lineTo(-2, 300); tear.closePath();
    c.fillStyle = I.LT.room; c.fill(tear); c.lineWidth = 2; c.strokeStyle = C.ink; c.stroke(tear);
    c.restore();
    c.save(); c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 296); c.lineTo(w, 296); c.stroke(); c.restore();
    I.tag(c, 'ACTUAL SIZE \u00b7 LIGHTS-ON PAGE', 10, 10, { size: 16, h: 28 });
    // three states of the margin box, at true size
    const y0 = 312, bw = 116, bh = 94, gap = (w - 3 * bw) / 4;
    const labels = ['WAITING', 'SHOWN', 'EXORCISED'];
    for (let i = 0; i < 3; i++) {
      const x = gap + i * (bw + gap), m = { x, y: y0, w: bw, h: bh };
      c.save(); c.fillStyle = I.LT.paper; const r = L.rect(x - 8, y0 - 6, bw + 16, bh + 12, 1.5, 30 + i); c.fill(r); c.lineWidth = 2.5; c.strokeStyle = C.ink; c.stroke(r); c.restore();
      c.save(); c.beginPath(); c.rect(x - 8, y0 - 6, bw + 16, bh + 12); c.clip();
      if (i === 0) I.peek(c, x + bw / 2, y0 + bh / 2, 0.8, { seed: s.n, look: [-0.6, 0.1] });
      if (i === 1) { I.castShadow(c, x + bw / 2 + 8, y0 + bh - 2, bw * 0.36, 6, 'rgba(60,30,110,.30)', 4); SP.fit(c, s, x - 4, y0 - 6, bw + 8, bh + 10, Object.assign({ eyeMin: 0.62 }, A.PERCH[s.key])); }
      if (i === 2) A.SC[s.key].mark(c, m);
      c.restore();
      c.save(); c.font = `15px ${F.display}`; c.textAlign = 'center'; c.fillStyle = C.cream; c.letterSpacing = '1.5px'; c.fillText(labels[i], x + bw / 2, y0 + bh + 28); c.restore();
    }
  }

  function header(c, s) {
    c.fillStyle = C.page; c.fillRect(0, 0, W, 84);
    const b = new Path2D(); b.arc(52, 42, 27, 0, 7); c.save(); c.translate(2.2, -1.4); c.fillStyle = C.yellow; c.fill(b); c.restore(); c.lineWidth = 3.5; c.strokeStyle = C.ink; c.stroke(b);
    c.save(); c.font = `30px ${F.display}`; c.textAlign = 'center'; c.fillStyle = C.ink; c.fillText(String(s.n), 52, 53); c.restore();
    I.sfx(c, s.name, 96, 62, 52, -0.01, C.yellow, C.red, 4, 'left');
    c.font = `52px ${F.display}`; const nw = c.measureText(s.name).width;
    I.tag(c, s.type, 96 + nw + 26, 24, { size: 20, h: 34, fill: C.red, ink: C.cream, rot: -0.02 });
    I.note(c, `TRAP TYPE ${s.n} OF 8 \u00b7 ${s.trap.toUpperCase()}`, 96 + nw + 28, 76, { size: 12, color: '#7b5a2c' });
    const tw = I.tag(c, 'DIRECTION C \u00b7 GREEN-EYE FAMILY', 0, -100, { size: 16 });
    I.tag(c, 'DIRECTION C \u00b7 GREEN-EYE FAMILY', W - 20 - tw, 14, { size: 16, h: 28, fill: C.purple, ink: C.cream });
    c.font = `bold 12px ${F.letter}`; const nt = 'ONLY SHARED TRAIT: THESE EYES', nw2 = c.measureText(nt).width;
    c.save(); c.fillStyle = '#2a1650'; c.beginPath(); c.ellipse(W - 20 - nw2 - 34, 62, 21, 9, 0, 0, 7); c.fill(); c.restore();
    I.eyes(c, W - 20 - nw2 - 34, 62, 0.75, { dark: true, look: [0.4, 0] });
    I.note(c, nt, W - 20, 67, { size: 12, color: C.ink, align: 'right' });
  }

  function species(key) {
    const s = SP.byKey(key), sc = A.SC[key];
    ctx.fillStyle = C.page; ctx.fillRect(0, 0, W, H);
    header(ctx, s);
    const rA = [92, 444], rB = [548, 440];
    I.panel(ctx, 20, rA[0], 480, rA[1], (c, w, h) => hero(c, s, w, h), { seed: 11 });
    I.panel(ctx, 512, rA[0], 528, rA[1], (c, w, h) => { sc.enter(c, w, h); A.cap(c, 1, sc.caps[0]); }, { seed: 12 });
    I.panel(ctx, 1052, rA[0], 528, rA[1], (c, w, h) => { sc.act(c, w, h); A.cap(c, 2, sc.caps[1]); }, { seed: 13 });
    I.panel(ctx, 20, rB[0], 528, rB[1], (c, w, h) => { sc.settle(c, w, h); A.cap(c, 3, sc.caps[2]); }, { seed: 14 });
    I.panel(ctx, 560, rB[0], 528, rB[1], (c, w, h) => { sc.done(c, w, h); A.cap(c, 4, sc.caps[3]); }, { seed: 15 });
    I.panel(ctx, 1100, rB[0], 480, rB[1], (c, w, h) => actual(c, s, w, h), { seed: 16 });
    // tiny arrows between storyboard panels so the order reads at a glance
    for (const [x, y] of [[506, rA[0] + 222], [1046, rA[0] + 222], [554, rB[0] + 220]]) { ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(x - 5, y - 9); ctx.lineTo(x + 6, y); ctx.lineTo(x - 5, y + 9); ctx.fill(); ctx.restore(); }
  }

  function test() {
    ctx.fillStyle = C.page; ctx.fillRect(0, 0, W, H);
    SP.LIST.forEach((s, i) => {
      const x = 16 + (i % 4) * 396, y = 16 + Math.floor(i / 4) * 490;
      I.panel(ctx, x, y, 380, 330, (c, w, h) => { c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h); SP.fit(c, s, 20, 20, w - 40, h - 40); });
      I.panel(ctx, x, y + 340, 380, 130, (c, w, h) => {
        c.fillStyle = I.LT.paper; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(0,0,0,.25)'; c.setLineDash([3, 3]); c.strokeRect(10, 18, 116, 94); c.strokeRect(140, 18, 116, 94); c.setLineDash([]);
        SP.fit(c, s, 10, 18, 116, 94, { eyeMin: 0.62 });
        I.peek(c, 140 + 58, 18 + 47, 0.8, { seed: i });
        A.SC[s.key].mark(c, { x: 262, y: 18, w: 116, h: 94 });
        I.note(c, s.name, 10, 13, { size: 11 });
      });
    });
  }

  // ======================================================================= the family overview sheet
  const EYE_AT = { leech: [[19, -116], 1.15], wraith: [[0, -70], 1.25], squid: [[0, -12], 1.2], gargoyle: [[0, -40], 1.12], hand: [[-6, -34], 1.2], judge: [[0, -40], 1.12], hourglass: [[0, -59], 1.0], fog: [[-6, -4], 1.2] };
  function family() {
    ctx.fillStyle = C.page; ctx.fillRect(0, 0, W, H);
    I.sfx(ctx, 'THE GREEN-EYE FAMILY', 24, 64, 56, -0.01, C.yellow, C.red, 4, 'left');
    ctx.font = `56px ${F.display}`; const tw = ctx.measureText('THE GREEN-EYE FAMILY').width;
    I.tag(ctx, 'DIRECTION C', 24 + tw + 22, 22, { size: 20, h: 34, fill: C.purple, ink: C.cream });
    I.note(ctx, 'EIGHT DIFFERENT BODIES, ONE PER TRAP TYPE. THE ONLY THING THEY SHARE: THE SAME ACID-GREEN EYES.', 24 + tw + 24, 76, { size: 14 });
    // ---- the line-up
    I.panel(ctx, 20, 92, 1560, 408, (c, w, h) => {
      c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
      c.fillStyle = I.LT.roomDeep; c.beginPath(); c.rect(0, 0, w, h); c.ellipse(w / 2, h * 0.42, w * 0.56, h * 0.62, 0, 0, 7); c.fill('evenodd');
      const pg = new Path2D(); pg.moveTo(-20, h - 92); pg.lineTo(w + 20, h - 104); pg.lineTo(w + 20, h + 20); pg.lineTo(-20, h + 20); pg.closePath();
      c.fillStyle = I.LT.paper; c.fill(pg); c.lineWidth = 3; c.strokeStyle = C.ink; c.stroke(pg);
      const slot = (w - 20) / 8;
      SP.LIST.forEach((s, i) => {
        const x = 10 + i * slot, bw = slot - 14, bh = 262, by = 34, o = { lw: 2.6 };
        const [sx, sy] = fitPt(s, x + 7, by, bw, bh, o, 0, s.box[3]);
        I.castShadow(c, sx + 6, h - 100 + 8, bw * 0.34, 8, 'rgba(40,16,80,.42)', 5);
        SP.fit(c, s, x + 7, by, bw, bh, o);
        c.save(); c.font = `22px ${F.display}`; c.textAlign = 'center'; c.fillStyle = C.ink; c.letterSpacing = '0.5px'; c.fillText(s.name, x + slot / 2, h - 52); c.restore();
        c.save(); c.font = `bold 12px ${F.letter}`; c.textAlign = 'center'; c.fillStyle = C.red; c.fillText(`${s.n} \u00b7 ${s.type}`, x + slot / 2, h - 32); c.restore();
      });
      I.tag(c, 'THE LINE-UP', 10, 10, { size: 16, h: 28 });
    }, { seed: 21 });

    // ---- the trait: eight faces, one pair of eyes (every crop is scaled so the eyes come out the same size)
    I.panel(ctx, 20, 516, 600, 468, (c, w, h) => {
      c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
      I.tag(c, 'THE FAMILY TRAIT', 10, 10, { size: 16, h: 28 });
      I.note(c, ['EIGHT FACES, ONE PAIR OF EYES. SAME SHAPE, SAME ACID GREEN,', 'SAME SLIT PUPIL, DRAWN AT THE SAME SIZE IN EVERY CROP BELOW.'], 14, 62, { size: 13, color: C.cream });
      const cw = 136, ch = 104, gx = 12, gy = 12, x0 = (w - (cw * 4 + gx * 3)) / 2, y0 = 92, E = 2.05;
      SP.LIST.forEach((s, i) => {
        const x = x0 + (i % 4) * (cw + gx), y = y0 + Math.floor(i / 4) * (ch + 30 + gy), [[ex, ey], es] = EYE_AT[s.key], sc = E / es;
        c.save(); const r = L.rect(x, y, cw, ch, 1.5, 40 + i); c.fillStyle = '#5a3598'; c.fill(r); c.clip(r);
        c.translate(x + cw / 2 - ex * sc, y + ch / 2 - ey * sc); c.scale(sc, sc); s.draw(c, { lw: 3, look: [0, 0.1] }); c.restore();
        c.save(); c.lineWidth = 2.5; c.strokeStyle = C.ink; c.stroke(L.rect(x, y, cw, ch, 1.5, 40 + i)); c.restore();
        c.save(); c.font = `14px ${F.display}`; c.textAlign = 'center'; c.fillStyle = C.cream; c.letterSpacing = '0.5px'; c.fillText(s.name, x + cw / 2, y + ch + 18); c.restore();
      });
      // the eyes alone, as they peek out of the margin before the ghost shows itself
      const yy = h - 52; c.save(); c.fillStyle = I.LT.paper; const r = L.rect(14, yy - 30, w - 28, 60, 1.5, 9); c.fill(r); c.lineWidth = 2.5; c.strokeStyle = C.ink; c.stroke(r); c.restore();
      I.peek(c, 70, yy, 1.1, { seed: 3, look: [-0.5, 0.1] });
      I.note(c, ['BEFORE A GHOST SHOWS ITSELF, ONLY THE EYES PEEK OUT OF ITS', 'MARGIN BOX. AFTER THE EXORCISM THE SAME EYES ARE SHUT.'], 120, yy - 6, { size: 12.5 });
      I.eyes(c, w - 60, yy, 1.2, { shut: true });
    }, { seed: 22 });

    // ---- decision 2: where the ghost stays (true lit-page geometry, three clauses, three states)
    I.panel(ctx, 636, 516, 944, 468, (c, w, h) => {
      c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
      const x0 = 34, cw = 494, colEnd = x0 + cw, edge = colEnd + 128;
      const items = [['5', 'gargoyle', 'wait'], ['6', 'squid', 'shown'], ['7', 'fog', 'done']];
      let y = 124; const lays = [], boxes = [], lines = [];
      for (const [n, key, st] of items) {
        const lay = I.layout(c, A.hd(A.CL(n)), x0, y, cw, 17, 27), D = A.DATA[key];
        lays.push(lay); lines.push([I.phrase(lay, D.quote), I.LT.slime, 2]); if (st === 'shown') D.keys.forEach(k => lines.push([I.phrase(lay, k), C.red, 2.3]));
        const mid = (lay.top + lay.bottom) / 2; boxes.push({ key, st, m: { x: colEnd + 6, y: Math.round(mid - 47), w: 116, h: 94 }, mid });
        y = lay.lastY + 27 + 15 + 14;
      }
      I.litPage(c, w, h, { sheet: [12, 84, edge, h + 30], lays, lines });
      for (const b of boxes) {
        const m = b.m, s = SP.byKey(b.key);
        c.save(); c.strokeStyle = 'rgba(90,47,140,.7)'; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.strokeRect(m.x + 0.5, m.y + 0.5, m.w, m.h); c.restore();
        if (b.st === 'wait') I.peek(c, m.x + m.w / 2, m.y + m.h / 2, 0.8, { seed: 2, look: [-0.6, 0.1] });
        if (b.st === 'shown') A.perch(c, { key: b.key, mk: m });
        if (b.st === 'done') A.SC[b.key].mark(c, m);
      }
      const lab = [['WAITING', 'ONLY ITS EYES, PEEKING', 'FROM THE MARGIN BOX'], ['SHOWN', 'AFTER ITS ACTION IT SITS', 'IN THE BOX. THE CLAUSE', 'KEEPS A THIN UNDERLINE.'], ['EXORCISED', 'THE RESULT STAYS IN THE', 'BOX, EYES SHUT']];
      boxes.forEach((b, i) => {
        const lx = edge + 18; c.save(); c.font = `20px ${F.display}`; c.fillStyle = C.yellow; c.letterSpacing = '1px'; c.fillText(lab[i][0], lx, b.mid - 14); c.restore();
        I.note(c, lab[i].slice(1), lx, b.mid + 4, { size: 12, color: C.cream, lh: 15 });
        c.save(); c.fillStyle = C.cream; c.beginPath(); c.moveTo(lx - 6, b.mid - 20); c.lineTo(lx - 14, b.mid - 14); c.lineTo(lx - 6, b.mid - 8); c.fill(); c.restore();
      });
      I.tag(c, 'OPEN DECISION 2 \u00b7 WHERE THE GHOST STAYS: BACK IN ITS MARGIN BOX', 10, 10, { size: 16, h: 28 });
      I.note(c, ['EVERY ACTION PLAYS BESIDE THE CLAUSE OR IN THE GAPS BETWEEN LINES, THEN THE GHOST GOES', 'BACK TO ITS BOX AND STAYS THERE. NOTHING STAYS ON THE WORDS.'], 14, 56, { size: 12, color: C.cream, lh: 15 });
    }, { seed: 23 });
  }

  // ======================================================================= the whole page at actual size (lights-on)
  function page() {
    ctx.fillStyle = C.page; ctx.fillRect(0, 0, W, H);
    I.sfx(ctx, 'ACTUAL SIZE: THE LIGHTS-ON PAGE', 24, 60, 44, -0.01, C.yellow, C.red, 4, 'left');
    ctx.font = `44px ${F.display}`; const tw = ctx.measureText('ACTUAL SIZE: THE LIGHTS-ON PAGE').width;
    I.tag(ctx, 'DIRECTION C', 24 + tw + 22, 18, { size: 20, h: 34, fill: C.purple, ink: C.cream });
    I.note(ctx, 'THE SAMPLE LEASE AT TRUE SIZE (17 PX TEXT, 27 PX LINES, 494 PX COLUMN, 116 \u00d7 94 MARGIN BOX). TWO LEECHES AND TWO DEADWEIGHTS: A SPECIES CAN REPEAT.', 24, 82, { size: 12.5 });
    const pages = [[['2', 'wraith', 'shown'], ['3', 'leech', 'shown'], ['4', 'leech', 'done'], ['5', 'gargoyle', 'shown'], ['6', 'squid', 'shown']],
      [['7', 'fog', 'shown'], ['8', 'gargoyle', 'wait'], ['9', 'judge', 'shown'], ['10', 'hand', 'shown'], ['ex', 'hourglass', 'shown']]];
    const STATE = { shown: '', wait: 'WAITING (EYES ONLY)', done: 'EXORCISED' };
    pages.forEach((items, pi) => {
      I.panel(ctx, 20 + pi * 788, 96, 772, 888, (c, w, h) => {
        c.fillStyle = I.LT.room; c.fillRect(0, 0, w, h);
        const x0 = 40, cw = 494, colEnd = x0 + cw, edge = colEnd + 130;
        let y = 52, prevBot = -1e9; const lays = [], boxes = [], lines = [];
        for (const [n, key, st] of items) {
          const cl = n === 'ex' ? { ...A.EX.cl, n: '11' } : A.CL(n), D = A.DATA[key];
          const lay = I.layout(c, A.hd(cl), x0, y, cw, 17, 27);
          // quote and keys: §3 and §8 are the second money / risk ghosts, quotes from mockups/v1b/ghosts.js
          const Q = { '3': ['Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.', ['after 5:00 p.m. on the first', 'plus $25 for each additional day']],
            '8': ['Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.', ['waives all claims', 'including claims arising from Landlord\u2019s own negligence']] }[n] || [D.quote, D.keys];
          lays.push(lay); lines.push([I.phrase(lay, Q[0]), I.LT.slime, 2]);
          // the box sits beside its clause; when a clause is shorter than the box, the box is nudged down so boxes never overlap
          const mid = (lay.top + lay.bottom) / 2, by = Math.max(Math.round(mid - 47), prevBot + 8); prevBot = by + 94;
          boxes.push({ key, st, n, m: { x: colEnd + 8, y: by, w: 116, h: 94 } });
          y = lay.lastY + 27 + 15 + 8;
        }
        I.litPage(c, w, h, { sheet: [16, 16, edge, h - 16], lays, lines });
        if (items.some(i => i[0] === 'ex')) { const b = boxes[boxes.length - 1]; I.note(c, 'EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE (IT HAS NO DEADLINE TRAP)', x0, b.m.y + b.m.h + 34, { size: 11, color: '#7b5a2c', ls: 1 }); }
        for (const b of boxes) {
          const m = b.m, s = SP.byKey(b.key);
          if (b.st === 'wait') I.peek(c, m.x + m.w / 2, m.y + m.h / 2, 0.8, { seed: +b.n || 3, look: [-0.6, 0.1] });
          if (b.st === 'shown') A.perch(c, { key: b.key, mk: m });
          if (b.st === 'done') A.SC[b.key].mark(c, m);
          // names sit outside the paper, in the room, so they never cover a ghost (the real page shows the name on hover)
          const lx = edge + 10, nm = b.st === 'shown' ? s.name.replace(/^THE /, '') : STATE[b.st], words = nm.split(' ');
          c.save(); c.font = `13px ${F.display}`; c.letterSpacing = '0.8px'; c.fillStyle = b.st === 'done' ? C.acid : b.st === 'wait' ? '#cdbfe9' : C.cream;
          words.forEach((t, k) => c.fillText(t, lx, m.y + m.h / 2 + 4 + (k - (words.length - 1) / 2) * 15)); c.restore();
          c.save(); c.fillStyle = 'rgba(251,243,220,.7)'; c.beginPath(); c.moveTo(lx - 4, m.y + m.h / 2 - 4); c.lineTo(lx - 10, m.y + m.h / 2); c.lineTo(lx - 4, m.y + m.h / 2 + 4); c.fill(); c.restore();
        }
      }, { seed: 31 + pi });
    });
  }

  window.SHEETS = { species, test, family, page };
  const fonts = [`40px ${F.display}`, `bold 14px ${F.letter}`, `14px ${F.letter}`, `16px ${F.body}`, `bold 16px ${F.body}`, `17px ${F.body}`, `bold 17px ${F.body}`, `italic 15px ${F.body}`];
  Promise.all(fonts.map(f => document.fonts.load(f))).then(() => {
    try {
      if (SP.byKey(which)) species(which); else if (SHEETS[which]) SHEETS[which](); else test();
      document.title = 'done';
    } catch (e) { console.error(e.stack || e); document.title = 'ERR ' + e.message; }
  });
})();

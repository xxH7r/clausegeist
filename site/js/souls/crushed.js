// THE CRUSHED: wronged-soul direction, sample 4 (risk put on you: the waiver that covers even the landlord's negligence).
// A man who signed to carry every risk. An iron weight sits on his head and squashes his face; the wall cracks round it.
// In the margin the weight sits on top of his frame and has pressed it flat. Exorcised: the weight tips off, the frame springs back.
// Drawn in code (SVG) on wronged-kit.js.
window.Crushed = (() => {
  const K = window.WK, INK = K.INK;
  const IRON = { body: '#3a3c4e', top: '#4e5168', lit: '#93a28a', rust: '#8f4a2c', hi: '#c9d8a4' };
  const PAL = {
    rest: { L1: '#e0ecc6', L2: '#9cb09c', L3: '#546078', bridge: '#262e46', socket: '#1c1a30', white: '#e9efcf', iris: '#3a3150',
      teeth: '#e6e0bc', teethD: '#9c9878', gum: '#3a1a2a', lip: '#5e5470', neckL: '#c4d4b4',
      jacket: '#6e5226', jacketL: '#8c6a30', jacketD: '#4a3716', tee: '#34323e', hair: '#1e1a24' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', lip: '#b08a8a', lipL: '#d8b7a8', neckL: '#efdcbc',
      jacket: '#8c6a30', jacketL: '#a8843e', jacketD: '#6e5226', tee: '#4a4652', hair: '#2a2030' }
  };
  // squashed: the top pressed flat, the face spread sideways, the neck shoved down into hunched shoulders
  const R = {
    // the weight's base sinks into the top of his head; the head bulges up on either side of it
    head: 'M200,148 L292,148 C298,141 309,141 313,152 C321,170 319,200 315,226 C311,254 301,276 285,294 C265,316 235,326 200,326 C165,326 135,316 115,294 C99,276 89,254 85,226 C81,200 79,170 87,152 C91,141 102,141 108,148 Z',
    // hair pressed into a thin band under the weight, tufts squeezed out at the sides
    hair: 'M106,148 L294,148 C294,156 292,162 290,168 C268,160 236,158 200,158 C164,158 132,160 110,168 C108,162 106,156 106,148 Z',
    tufts: 'M108,147 C92,134 70,134 56,146 C70,149 78,155 80,161 C66,163 58,172 56,184 C70,179 80,179 88,185 C86,170 94,155 108,147 Z M292,147 C308,134 330,134 344,146 C330,149 322,155 320,161 C334,163 342,172 344,184 C330,179 320,179 312,185 C314,170 306,155 292,147 Z',
    neck: 'M164,300 C164,322 160,338 154,352 L246,352 C240,338 236,322 236,300 Z',
    neckL: 'M178,312 C178,328 175,342 170,352 L230,352 C225,342 222,328 222,312 Z',
    body: 'M150,348 C110,344 70,360 52,396 C42,420 38,470 36,520 L364,520 C362,470 358,420 348,396 C330,360 290,344 250,348 Z',
    earL: 'M86,202 C68,194 60,212 64,232 C67,246 78,252 88,246 Z', earR: 'M314,202 C332,194 340,212 336,232 C333,246 322,252 312,246 Z',
    y0: 348
  };
  // back to its own shape after the exorcism
  const F = {
    head: 'M200,70 C250,70 282,104 284,152 C286,184 282,210 276,236 C268,266 254,292 236,310 C224,322 212,328 200,328 C188,328 176,322 164,310 C146,292 132,266 124,236 C118,210 114,184 116,152 C118,104 150,70 200,70 Z',
    hair: 'M200,62 C252,62 288,100 286,152 C285,166 283,176 280,184 C276,156 262,124 236,114 C214,106 186,106 164,114 C138,124 124,156 120,184 C117,176 115,166 114,152 C112,100 148,62 200,62 Z',
    neck: 'M176,308 C176,336 172,360 164,388 L236,388 C228,360 224,336 224,308 Z',
    neckL: 'M188,318 C188,346 184,370 178,388 L222,388 C216,370 212,346 212,318 Z',
    body: 'M152,388 C116,394 76,412 58,448 C48,472 44,500 42,520 L358,520 C356,500 352,472 342,448 C324,412 284,394 248,388 Z',
    earL: 'M122,190 C108,184 102,204 106,222 C109,234 118,240 126,236 Z', earR: 'M278,190 C292,184 298,204 294,222 C291,234 282,240 274,236 Z',
    y0: 388
  };
  const MOUTH = 'M152,284 C170,274 230,274 248,284 C246,296 230,304 200,304 C170,304 154,296 152,284 Z';

  // a cast-iron weight with a lifting ring, centred on cx with its bottom at by. sc scales the strokes; label is stamped on its face.
  function weight(cx, by, wB, wT, h, sc, label) {
    const xb0 = cx - wB / 2, xb1 = cx + wB / 2, xt0 = cx - wT / 2, xt1 = cx + wT / 2, yt = by - h, f = v => v.toFixed(2);
    const at = t => [xb0 + (xt0 - xb0) * t, xb1 + (xt1 - xb1) * t, by - h * t];
    const [l1, r1, y1] = at(.9), [l2, r2, y2] = at(.11);
    const rr = h * .2, rcy = yt - rr * .62, body = `M${f(xb0)},${f(by)} L${f(xb1)},${f(by)} L${f(xt1)},${f(yt)} L${f(xt0)},${f(yt)} Z`;
    let s = `<ellipse cx="${f(cx)}" cy="${f(rcy)}" rx="${f(rr)}" ry="${f(rr * .9)}" fill="none" stroke="${INK}" stroke-width="${f(h * .13)}"/>`;
    s += `<ellipse cx="${f(cx)}" cy="${f(rcy)}" rx="${f(rr)}" ry="${f(rr * .9)}" fill="none" stroke="${IRON.top}" stroke-width="${f(h * .07)}"/>`;
    s += `<path d="M${f(cx - rr * .9)},${f(rcy + rr * .3)} A${f(rr)},${f(rr * .9)} 0 0 0 ${f(cx + rr * .9)},${f(rcy + rr * .3)}" fill="none" stroke="${IRON.hi}" stroke-width="${f(h * .025)}" stroke-linecap="round" opacity=".6"/>`;
    s += `<path d="M${f(cx - rr * .7)},${f(yt + 1)} L${f(cx - rr * .5)},${f(yt - rr * .5)} L${f(cx + rr * .5)},${f(yt - rr * .5)} L${f(cx + rr * .7)},${f(yt + 1)} Z" fill="${IRON.body}" stroke="${INK}" stroke-width="${f(2.4 * sc)}" stroke-linejoin="round"/>`;
    s += `<path d="${body}" fill="${IRON.body}"/>`;
    // the left side turned away into shadow, the top edge, the underside lit from below
    s += `<path d="M${f(xb0)},${f(by)} L${f(xb0 + wB * .2)},${f(by)} L${f(xt0 + wT * .14)},${f(yt)} L${f(xt0)},${f(yt)} Z" fill="#252636"/>`;
    s += `<path d="M${f(l1)},${f(y1)} L${f(r1)},${f(y1)} L${f(xt1)},${f(yt)} L${f(xt0)},${f(yt)} Z" fill="${IRON.top}"/>`;
    s += `<path d="M${f(xb0 + 2 * sc)},${f(by - 1.5 * sc)} L${f(xb1 - 2 * sc)},${f(by - 1.5 * sc)} L${f(r2)},${f(y2)} L${f(l2)},${f(y2)} Z" fill="${IRON.lit}"/>`;
    s += `<path d="M${f(xb1 - wB * .07)},${f(by - h * .14)} L${f(xt1 - wT * .06)},${f(yt + h * .12)}" stroke="${IRON.hi}" stroke-width="${f(2.2 * sc)}" stroke-linecap="round" opacity=".45"/>`;
    // rust running down from the top edge
    [-.22, .12, .3].forEach(t => {
      const x = cx + t * wT, y = yt + h * .1;
      s += `<path d="M${f(x)},${f(y)} C${f(x + 1.5 * sc)},${f(y + h * .14)} ${f(x - 1 * sc)},${f(y + h * .24)} ${f(x + .5 * sc)},${f(y + h * .34)}" fill="none" stroke="${IRON.rust}" stroke-width="${f(3.2 * sc)}" stroke-linecap="round" opacity=".8"/>`;
    });
    if (label) {
      const pw = wT * .7, ph = h * .3, py = by - h * .52;
      s += `<rect x="${f(cx - pw / 2)}" y="${f(py - ph / 2)}" width="${f(pw)}" height="${f(ph)}" rx="${f(3 * sc)}" fill="#2a2b3a" stroke="${INK}" stroke-width="${f(2.4 * sc)}"/>`;
      s += `<text x="${f(cx)}" y="${f(py + ph * .3)}" text-anchor="middle" font-family="Bangers" font-size="${f(ph * .84)}" letter-spacing="${f(1.5 * sc)}" fill="#c9d8a4">${label}</text>`;
    }
    s += `<path d="${body}" fill="none" stroke="${INK}" stroke-width="${f(3.4 * sc)}" stroke-linejoin="round"/>`;
    return s;
  }
  const drop = (x, y, sz, sw) => `<path d="M${x},${y - 9 * sz} C${x + 5 * sz},${y - 2 * sz} ${x + 6.5 * sz},${y + 3 * sz} ${x},${y + 6.5 * sz} C${x - 6.5 * sz},${y + 3 * sz} ${x - 5 * sz},${y - 2 * sz} ${x},${y - 9 * sz} Z" fill="#e6f4d4" stroke="${INK}" stroke-width="${sw}"/>` +
    `<path d="M${x - 2 * sz},${y + 1 * sz} C${x - 2.4 * sz},${y + 3 * sz} ${x - 1.4 * sz},${y + 4.4 * sz} ${x},${y + 4.6 * sz}" fill="none" stroke="#ffffff" stroke-width="${sw * .8}" stroke-linecap="round"/>`;

  // o: { id, k, p, state, small, weight (draw the weight on his head) }
  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small, G = free ? F : R, y0 = G.y0;
    const p = o.p || 1, P = K.pen(o.k || 1), { line, shape } = P;
    let s = `<defs><clipPath id="${id}-head"><path d="${G.head}"/></clipPath><clipPath id="${id}-m"><path d="${MOUTH}"/></clipPath>${K.fade(id)}
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter></defs>`;

    s += shape(G.earL, c.L2, 3) + shape(G.earR, c.L2, 3);
    s += shape(G.neck, c.L2, 3) + shape(G.neckL, c.neckL);

    // body: a work jacket over a T-shirt, shoulders hunched up under the load (rest)
    s += `<g mask="url(#${id}-fm)">` + shape(G.body, c.jacket, 3.4) +
      shape('M38,520 C40,496 46,478 54,464 C96,482 138,490 166,490 L234,490 C262,490 304,482 346,464 C354,478 360,496 362,520 Z', c.jacketL) +
      shape(`M160,${y0 + 2} L240,${y0 + 2} L222,${y0 + 150} L178,${y0 + 150} Z`, c.tee) +
      line(`M166,${y0 + 2} C178,${y0 + 22} 222,${y0 + 22} 234,${y0 + 2}`, INK, 2.4) +
      line(`M176,${y0 + 6} L186,520`, INK, 2.4) + line(`M224,${y0 + 6} L214,520`, INK, 2.4) +
      shape(`M148,${y0} L178,${y0 + 4} L170,${y0 + 46} L134,${y0 + 26} Z`, c.jacketD, 2.6) + shape(`M252,${y0} L222,${y0 + 4} L230,${y0 + 46} L266,${y0 + 26} Z`, c.jacketD, 2.6) +
      shape(`M248,${y0 + 64} L288,${y0 + 60} L290,${y0 + 92} L252,${y0 + 96} Z`, c.jacketD, 2) + line(`M248,${y0 + 72} L289,${y0 + 68}`, INK, 1.8) +
      line(`M96,${y0 + 70} C108,${y0 + 100} 112,${y0 + 132} 110,520`, INK, 1.8, 'opacity=".6"') + line(`M304,${y0 + 70} C292,${y0 + 100} 288,${y0 + 132} 290,520`, INK, 1.8, 'opacity=".6"') +
      '</g>';

    s += shape(G.head, c.L3) + `<g clip-path="url(#${id}-head)">`;
    if (!free) {
      s += K.bands(c, [150, 210, 262]);
      // folds where the forehead is pushed together
      s += line('M132,170 C166,162 234,162 268,170', INK, small ? 2.6 : 2, 'opacity=".5"') + line('M142,180 C172,174 228,174 258,180', INK, small ? 2.4 : 1.8, 'opacity=".5"');
      if (!small) s += line('M152,189 C176,185 224,185 248,189', INK, 1.6, 'opacity=".45"');
      s += shape('M128,214 C130,196 148,188 168,190 C184,192 192,204 190,218 C188,232 174,240 158,240 C140,240 128,230 128,214 Z', c.socket, 0, 'opacity=".85"');
      s += shape('M272,214 C270,196 252,188 232,190 C216,192 208,204 210,218 C212,232 226,240 242,240 C260,240 272,230 272,214 Z', c.socket, 0, 'opacity=".85"');
      // cheeks pushed out sideways
      s += shape('M96,246 C108,234 132,236 148,252 C158,264 154,284 140,292 C122,298 104,284 98,266 Z', c.L1) + shape('M304,246 C292,234 268,236 252,252 C242,264 246,284 260,292 C278,298 296,284 302,266 Z', c.L1);
      s += line('M136,246 C150,256 168,258 184,248', c.L3, 2.2) + line('M264,246 C250,256 232,258 216,248', c.L3, 2.2);
      s += line('M146,262 C140,274 140,284 146,292', c.L2, 2.2) + line('M254,262 C260,274 260,284 254,292', c.L2, 2.2);
      // a broad nose, flattened
      s += shape('M192,236 C190,222 190,212 192,204 C195,198 205,198 208,204 C210,212 210,222 208,236 Z', c.bridge);
      s += shape('M178,247 C180,236 191,232 200,232 C209,232 220,236 222,247 C224,257 213,263 200,263 C187,263 176,257 178,247 Z', c.L1);
      s += line('M179,251 C174,259 179,265 187,263', INK, 2.2) + line('M221,251 C226,259 221,265 213,263', INK, 2.2);
      s += `<ellipse cx="191" cy="259" rx="3.6" ry="2.3" fill="${INK}"/><ellipse cx="209" cy="259" rx="3.6" ry="2.3" fill="${INK}"/>`;
      // teeth clenched in a wide grimace
      s += shape(MOUTH, c.gum) + `<g clip-path="url(#${id}-m)">` +
        shape('M140,268 L260,268 L260,292 C232,296 168,296 140,292 Z', c.teeth) + shape('M140,320 L260,320 L260,296 C232,294 168,294 140,296 Z', c.teeth);
      (small ? [176, 200, 224] : [166, 178, 189, 200, 211, 222, 234]).forEach(x => { s += line(`M${x},276 L${x},293`, c.teethD, small ? 2.4 : 1.5); });
      (small ? [188, 212] : [172, 184, 195, 205, 216, 228]).forEach(x => { s += line(`M${x},296 L${x},306`, c.teethD, small ? 2.4 : 1.5); });
      s += line('M144,294 C170,297 230,297 256,294', INK, small ? 3 : 2.2) + '</g>';
      s += `<path d="${MOUTH}" fill="none" stroke="${INK}" stroke-width="${P.w(2.6)}" stroke-linejoin="round"/>`;
      s += line('M150,284 C143,289 141,297 143,305', INK, 2.2) + line('M250,284 C257,289 259,297 257,305', INK, 2.2);
      s += line('M178,313 C190,319 210,319 222,313', c.L2, 2.2);
      // brows shoved down and knotted
      s += line('M126,198 C142,189 164,190 186,203', c.hair, 6.4) + line('M274,198 C258,189 236,190 214,203', c.hair, 6.4);
      if (!small) s += line('M195,190 L193,204', INK, 1.8) + line('M205,190 L207,204', INK, 1.8);
    } else {
      s += K.bands(c, [130, 196, 266]);
      s += shape('M126,224 C140,240 148,262 152,288 C146,284 132,262 126,224 Z', c.L2) + shape('M274,224 C260,240 252,262 248,288 C254,284 268,262 274,224 Z', c.L2);
      s += shape('M132,200 C134,182 152,172 174,174 C188,176 194,188 192,202 C190,216 176,224 160,224 C144,224 132,214 132,200 Z', c.socket, 0, 'opacity=".35"');
      s += shape('M268,200 C266,182 248,172 226,174 C212,176 206,188 208,202 C210,216 224,224 240,224 C256,224 268,214 268,200 Z', c.socket, 0, 'opacity=".35"');
      s += shape('M195,230 C193,210 190,190 188,174 C187,162 192,152 200,148 C208,152 213,162 212,174 C210,190 207,210 205,230 Z', c.bridge);
      s += shape('M184,244 C186,234 194,230 200,230 C206,230 214,234 216,244 C218,252 210,258 200,258 C190,258 182,252 184,244 Z', c.L1);
      s += line('M184,247 C180,254 184,260 190,259', INK, 2) + line('M216,247 C220,254 216,260 210,259', INK, 2);
      s += `<ellipse cx="193" cy="255" rx="3.2" ry="2.1" fill="${INK}"/><ellipse cx="207" cy="255" rx="3.2" ry="2.1" fill="${INK}"/>`;
      s += shape('M172,288 C184,282 194,284 200,285 C206,284 216,282 228,288 C216,290 206,289 200,290 C194,289 184,290 172,288 Z', c.lip);
      s += shape('M174,290 C186,297 194,299 200,299 C206,299 214,297 226,290 C214,292 206,292 200,292 C194,292 186,292 174,290 Z', c.lipL);
      s += line('M172,289 C186,292 214,292 228,289', INK, 2.2);
      s += line('M136,184 C150,178 170,176 186,179', c.hair, 5) + line('M264,184 C250,178 230,176 214,179', c.hair, 5);
    }
    s += '</g>';
    s += `<path d="${G.head}" fill="none" stroke="${INK}" stroke-width="${P.w(3.8)}"/>`;
    if (G.tufts) s += shape(G.tufts, c.hair, 2.4);
    s += shape(G.hair, c.hair, 2.4);

    if (!free) {
      // eyes bulging under the pressure, pinpoint pupils
      [[159, 214], [241, 214]].forEach(([x, y], i) => {
        s += `<ellipse cx="${x}" cy="${y}" rx="24" ry="17" fill="#c6f04a" opacity=".7" filter="url(#${id}-eg)"/>`;
        s += `<ellipse cx="${x}" cy="${y}" rx="${small ? 23 : 21}" ry="${small ? 15 : 13.5}" fill="${c.white}" stroke="${INK}" stroke-width="${P.w(2.8)}"/>`;
        s += `<circle cx="${x + (i ? -2 : 2)}" cy="${y - 1}" r="${(3.8 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="${x + (i ? -2 : 2)}" cy="${y - 1}" r="${(2 * p).toFixed(2)}" fill="${INK}"/>`;
        s += shape(i ? 'M219,219 C228,229 254,229 263,219 C258,228 248,232 241,232 C232,232 224,228 219,219 Z' : 'M137,219 C146,229 172,229 181,219 C176,228 166,232 159,232 C150,232 142,228 137,219 Z', c.L2);
      });
      s += small ? drop(116, 184, 1.7, P.w(1.6)) + drop(286, 176, 1.5, P.w(1.6)) : drop(116, 184, 1.2, 1.6) + drop(286, 174, 1, 1.6) + drop(232, 168, .8, 1.4) + drop(300, 238, .9, 1.4);
    } else {
      [[162, 202, 1], [238, 202, -1]].forEach(([x, y, m]) => {
        s += `<g transform="translate(${x} ${y}) scale(${m} 1)">` + shape('M-21,1 C-13,-10 9,-13 22,-2 C13,9 -10,11 -21,1 Z', c.L2) + line('M-20,-1 C-10,6 10,6 21,-2', INK, 2.4) + '</g>';
      });
    }

    if (o.weight && !free) {
      // the weight sits on his head; strain lines at the edges
      s += weight(200, 151, 198, 150, 114, 1, 'ALL RISK');
      s += line('M86,128 C80,120 82,110 90,104', INK, 2.4) + line('M314,128 C320,120 318,110 310,104', INK, 2.4);
      s += line('M70,132 C62,122 64,108 72,100', INK, 2) + line('M330,132 C338,122 336,108 328,100', INK, 2);
    }
    return s;
  }

  // the margin marker: the weight sits on top of the frame and has pressed it flat
  function portrait(o) {
    const free = o.state === 'free';
    if (!free) {
      const front = weight(58, 27.8, 48, 35, 18, .3) +
        `<g fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round">
          <path d="M21,44 C18,50 18,57 21,63"/><path d="M95,44 C98,50 98,57 95,63"/><path d="M16,47 C14,52 14,56 16,60"/><path d="M100,47 C102,52 102,56 100,60"/>
          <path d="M43,30.5 L45.5,34 L43.5,37"/><path d="M73,30.5 L70.5,34 L72.5,37"/></g>`;
      return K.portrait({ id: o.id, w: o.w, label: 'STRONG', vbH: 106, labelY: 104, nail: false, ring: { cx: 58, cy: 56, rx: 31, ry: 25 },
        faceT: 'translate(18,9.4) scale(.2)', face: ghost({ id: o.id + 'g', k: 2.6, p: 2, state: 'rest', small: true }), front });
    }
    // exorcised: the frame springs back and the weight has tipped off onto its side
    const front = weight(98, 86, 28, 20, 13, .24);
    return K.portrait({ id: o.id, w: o.w, free: true, label: 'STRONG', vbH: 102, labelY: 101,
      face: ghost({ id: o.id + 'g', k: 2.6, p: 2, state: 'free', small: true }), front });
  }

  // the big drawing: the weight presses down on him; the wall cracks round it
  function hero(o) {
    const shadow = `<path d="M101,151 L299,151 L275,37 L125,37 Z"/><ellipse cx="200" cy="22" rx="24" ry="22"/><path d="${R.tufts}"/><path d="${R.head}"/><path d="${R.earL}"/><path d="${R.earR}"/><path d="${R.neck}"/><path d="${R.body}"/>`;
    const crack = (d, sw) => `<path d="${d}" fill="none" stroke="#0a0414" stroke-width="${sw + 2.4}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="${d}" fill="none" stroke="#a58fd8" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`;
    const wallTop = crack('M144,124 L120,116 L104,130 L78,120 L58,134 L28,126 L0,134', 2.4) + crack('M104,130 L96,152 L80,164 L76,188', 1.8) +
      crack('M160,60 L146,40 L152,24 L138,0', 2.4) + crack('M146,40 L122,32 L108,12', 1.6) +
      crack('M306,124 L330,114 L346,128 L372,118 L394,132 L426,122 L450,128', 2.4) + crack('M346,128 L354,150 L370,162', 1.8) +
      crack('M290,60 L306,38 L300,20 L316,0', 2.2);
    return K.hero({ id: 'cr', w: o.w, h: o.h, ghost: ghost({ id: 'crh', k: 1.1, p: 1, weight: true }), shadow, shadowDx: 70, wallTop });
  }

  return { ghost, portrait, hero, vbH: 106 };
})();

window.WRONGED.crushed = {
  mod: () => window.Crushed, title: 'THE CRUSHED', sample: 4, zh: '被压扁的人',
  trap: 'PUTS THE RISK ON YOU', trapZh: '陷阱类型：风险压给你（事故、损失、修理的责任都算你的）',
  lines: [
    ['He signed to carry every risk, even the ones that were never his.', '他签字扛下了所有风险，连本来不该他扛的也算上。'],
    ['A weight stamped ALL RISK sits on his head and squashes his face.', '一块刻着 ALL RISK（全部风险）的铁砣压在他头上，把他的脸都压扁了。'],
    ['The wall cracks around it, and he is still holding it up.', '墙都被压裂了，他还在硬撑着。']
  ],
  clauses: [
    { n: '7', h: 'ENTRY', t: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.' },
    { n: '8', h: 'WAIVER', u: 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.', mark: true },
    { n: '9', h: 'DISPUTES', t: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.' }
  ],
  note: '页边的标记：铁块压在画框顶上，把画框压扁了。（第 7、9 条在这张图里没标鬼，只是为了看清第 8 条。）',
  freeZh: '驱走后：铁块滚落，画框弹回原样，脸也恢复了，眼睛闭上，脸色回暖',
  pair: 'chained'
};

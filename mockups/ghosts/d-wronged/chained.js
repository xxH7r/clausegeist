// THE CHAINED: wronged-soul direction, sample 2 (lock-in trap: auto-renewal with a long notice deadline).
// A woman who meant to move out, missed the 90-day notice, and was renewed year after year.
// An iron collar on her neck; the chain is bolted through her own signature on the contract below.
// All drawn in code (SVG). Lit from below, like sample 1 (silenced.js).
window.Chained = (() => {
  const INK = '#16110f';
  const IRON = { col: '#4a4c60', dark: '#2c2d3c', hi: '#c9d8a4', rust: '#8f4a2c', lock: '#5b5e74', lockHi: '#8f93a8' };
  const PAL = {
    rest: { L1: '#dcebd2', L2: '#98a9a6', L3: '#525a74', bridge: '#262842', socket: '#1d1a30', lipU: '#5e5170', lipL: '#a99cad',
      neckL: '#c6d8c0', coat: '#6a2b3c', coatL: '#8b4053', coatD: '#4a1a2a', blouse: '#231a2c',
      hair: '#1b1620', hairHi: '#4b4358', grey: '#a7a3b4', white: '#e3ead0', whiteL: '#f5f9e4', iris: '#3a3150' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', lipU: '#a07f86', lipL: '#d8b7a8',
      neckL: '#efdcbc', coat: '#8c4a5a', coatL: '#a86373', coatD: '#6a3442', blouse: '#4a3a48',
      hair: '#2a2030', hairHi: '#6a5a78', grey: '#c9c2cf', white: '#e3ead0', whiteL: '#f5f9e4', iris: '#3a3150' }
  };
  const HEAD = 'M200,70 C248,70 278,104 281,150 C283,180 279,204 274,226 C268,252 258,276 244,298 C232,316 216,326 200,326 C184,326 168,316 156,298 C142,276 132,252 126,226 C121,204 117,180 119,150 C122,104 152,70 200,70 Z';
  const HAIRCAP = 'M200,62 C252,62 288,100 286,152 C285,168 283,178 280,188 C276,156 262,128 238,116 C224,110 210,112 203,122 L200,128 L197,122 C190,112 176,110 162,116 C138,128 124,156 120,188 C117,178 115,168 114,152 C112,100 148,62 200,62 Z';
  const NECK = 'M178,306 C178,334 174,358 166,386 L234,386 C226,358 222,334 222,306 Z';
  const BODY = 'M150,386 C116,392 76,410 58,446 C48,470 44,498 42,520 L358,520 C356,498 352,470 342,446 C324,410 284,392 250,386 Z';
  const COLLARBACK = 'M146,396 C140,372 146,348 162,336 C180,348 220,348 238,336 C254,348 260,372 254,396 Z';
  // one eye, centred on 0,0 (the left one as you look at her; the right one is mirrored)
  const EYE = 'M-21,1 C-13,-10 9,-13 22,-2 C13,9 -10,11 -21,1 Z';

  // A chain along a polyline. o: { L spacing, len link length, W link width, k stroke scale }
  function chain(pts, o) {
    const L = o.L, len = o.len, W = o.W, segs = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0);
      segs.push({ x0, y0, x1, y1, d, a: Math.atan2(y1 - y0, x1 - x0), at: total }); total += d;
    }
    const edge = [], face = [];
    let i = 0;
    for (let s = L / 2; s < total; s += L, i++) {
      const sg = segs.find(q => s >= q.at && s <= q.at + q.d) || segs[segs.length - 1];
      const t = (s - sg.at) / sg.d, x = sg.x0 + (sg.x1 - sg.x0) * t, y = sg.y0 + (sg.y1 - sg.y0) * t;
      const deg = (sg.a * 180 / Math.PI).toFixed(1), side = Math.cos(sg.a) >= 0 ? 1 : -1;
      const tr = `transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg})"`;
      if (i % 2) {
        edge.push(`<g ${tr}><rect x="${-len / 2}" y="${-W * .17}" width="${len}" height="${W * .34}" rx="${W * .17}" fill="${IRON.col}" stroke="${INK}" stroke-width="${(W * .12).toFixed(2)}"/>` +
          `<path d="M${-len / 2 + W * .2},${side * W * .06} L${len / 2 - W * .2},${side * W * .06}" stroke="${IRON.hi}" stroke-width="${(W * .07).toFixed(2)}" stroke-linecap="round" opacity=".8"/></g>`);
      } else {
        const r = W / 2, inner = len / 2 - r;
        const rust = (i % 3 === 0) ? `<path d="M${-inner * .3},${-side * r * .82} L${inner * .4},${-side * r * .82}" stroke="${IRON.rust}" stroke-width="${(W * .12).toFixed(2)}" stroke-linecap="round" opacity=".85"/>` : '';
        face.push(`<g ${tr}><rect x="${-len / 2 + W * .15}" y="${-r + W * .15}" width="${len - W * .3}" height="${W - W * .3}" rx="${r - W * .15}" fill="none" stroke="${INK}" stroke-width="${(W * .46).toFixed(2)}"/>` +
          `<rect x="${-len / 2 + W * .15}" y="${-r + W * .15}" width="${len - W * .3}" height="${W - W * .3}" rx="${r - W * .15}" fill="none" stroke="${IRON.col}" stroke-width="${(W * .26).toFixed(2)}"/>` +
          `<path d="M${-inner},${side * (r - W * .15)} L${inner},${side * (r - W * .15)}" stroke="${IRON.hi}" stroke-width="${(W * .09).toFixed(2)}" stroke-linecap="round"/>${rust}</g>`);
      }
    }
    return edge.join('') + face.join('');
  }

  // o: { id, k (stroke scale), p (iris scale), state: 'rest'|'free', small, tilt }
  function ghost(o) {
    const id = o.id, k = o.k || 1, p = o.p || 1, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const w = v => (v * k).toFixed(2);
    const line = (d, col, sw, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w(sw)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
    const es = small ? 1.3 : 1;
    const eyes = [[162, 202, 1], [238, 202, -1]];
    let s = `<defs>
      <clipPath id="${id}-head"><path d="${HEAD}"/></clipPath>
      <clipPath id="${id}-eye"><path d="${EYE}"/></clipPath>
      <linearGradient id="${id}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="${id}-fm" maskUnits="userSpaceOnUse" x="0" y="380" width="400" height="140"><rect x="0" y="380" width="400" height="140" fill="url(#${id}-fade)"/></mask>
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="${(small ? 6 : 6).toFixed(1)}"/></filter>
    </defs>`;
    const tilt = o.tilt == null ? 5 : o.tilt, rot = `<g transform="rotate(${tilt} 200 322)">`;

    // bun and ears, behind the head
    s += rot + `<ellipse cx="200" cy="60" rx="46" ry="30" fill="${c.hair}" stroke="${INK}" stroke-width="${w(3)}"/>`;
    if (!small) s += line('M168,58 C180,42 220,42 232,58', c.hairHi, 2) + line('M176,72 C190,62 214,62 226,74', c.hairHi, 2);
    s += line('M182,48 C196,38 214,40 226,52', c.grey, small ? 3 : 2.6);
    s += `<path d="M124,190 C110,184 104,204 108,222 C111,234 120,240 128,236 Z" fill="${c.L2}" stroke="${INK}" stroke-width="${w(3)}" stroke-linejoin="round"/>`;
    s += `<path d="M276,190 C290,184 296,204 292,222 C289,234 280,240 272,236 Z" fill="${c.L2}" stroke="${INK}" stroke-width="${w(3)}" stroke-linejoin="round"/>`;
    if (!small) s += line('M120,202 C114,208 114,218 120,226', c.L3, 1.8) + line('M280,202 C286,208 286,218 280,226', c.L3, 1.8);
    s += `</g>`;

    // the coat's turned-up collar behind the neck: she is dressed to leave
    s += `<path d="${COLLARBACK}" fill="${c.coatD}" stroke="${INK}" stroke-width="${w(3)}" stroke-linejoin="round"/>`;
    // neck, lit from below
    s += `<path d="${NECK}" fill="${c.L2}" stroke="${INK}" stroke-width="${w(3)}"/>`;
    s += `<path d="M188,318 C188,346 184,370 178,386 L222,386 C216,370 212,346 212,318 Z" fill="${c.neckL}"/>`;
    if (!small) s += line('M183,320 C185,346 189,370 196,386', INK, 1.6) + line('M217,320 C215,346 211,370 204,386', INK, 1.6);

    // body: a buttoned coat, fading into ghost matter
    s += `<g mask="url(#${id}-fm)">
      <path d="${BODY}" fill="${c.coat}" stroke="${INK}" stroke-width="${w(3.4)}"/>
      <path d="M44,520 C46,496 51,478 58,464 C98,482 138,490 166,490 L234,490 C262,490 302,482 342,464 C349,478 354,496 356,520 Z" fill="${c.coatL}"/>
      ${line('M112,432 C122,462 126,492 124,520', INK, 1.8, 'opacity=".7"')}${line('M288,432 C278,462 274,492 276,520', INK, 1.8, 'opacity=".7"')}
      <path d="M170,386 L200,446 L230,386 Z" fill="${c.blouse}"/>
      <path d="M166,386 L200,448 L186,482 L154,420 L160,396 Z" fill="${c.coatL}" stroke="${INK}" stroke-width="${w(2.6)}" stroke-linejoin="round"/>
      <path d="M234,386 L200,448 L214,482 L246,420 L240,396 Z" fill="${c.coatL}" stroke="${INK}" stroke-width="${w(2.6)}" stroke-linejoin="round"/>
      <circle cx="200" cy="490" r="5.4" fill="${c.coatD}" stroke="${INK}" stroke-width="${w(1.8)}"/>
      <circle cx="200" cy="514" r="5.4" fill="${c.coatD}" stroke="${INK}" stroke-width="${w(1.8)}"/>
    </g>`;

    // the iron collar (rest) or the mark it left (free)
    if (!free) {
      s += `<path d="M170,336 C184,346 216,346 230,336 L233,360 C220,372 180,372 167,360 Z" fill="${IRON.col}" stroke="${INK}" stroke-width="${w(2.8)}" stroke-linejoin="round"/>`;
      s += `<path d="M167,355 C180,367 220,367 233,355 L233,360 C220,372 180,372 167,360 Z" fill="${IRON.hi}" opacity=".75"/>`;
      s += `<path d="M170,342 C184,352 216,352 230,342" fill="none" stroke="${IRON.dark}" stroke-width="${w(2)}"/>`;
      if (!small) {
        s += `<ellipse cx="190" cy="352" rx="5" ry="2.4" fill="${IRON.rust}" opacity=".8"/><ellipse cx="216" cy="359" rx="4" ry="2" fill="${IRON.rust}" opacity=".8"/>`;
        s += `<circle cx="178" cy="353" r="3" fill="${IRON.dark}" stroke="${INK}" stroke-width="1.4"/><circle cx="222" cy="353" r="3" fill="${IRON.dark}" stroke="${INK}" stroke-width="1.4"/>`;
        s += line('M174,333 C186,341 214,341 226,333', '#a0394a', 2.4, 'opacity=".55"');
      }
      s += `<circle cx="200" cy="376" r="8.5" fill="none" stroke="${INK}" stroke-width="${w(6.5)}"/><circle cx="200" cy="376" r="8.5" fill="none" stroke="${IRON.col}" stroke-width="${w(3.6)}"/>`;
      s += `<path d="M193,381 A8.5,8.5 0 0 0 207,381" fill="none" stroke="${IRON.hi}" stroke-width="${w(1.4)}" stroke-linecap="round"/>`;
    } else {
      s += line('M174,346 C186,356 214,356 226,346', '#b06b7a', 5, 'opacity=".38"');
    }

    // head: base in shadow, light rising from below in flat bands
    s += rot + `<path d="${HEAD}" fill="${c.L3}"/>`;
    s += `<g clip-path="url(#${id}-head)">`;
    s += `<path d="M80,40 L320,40 L320,132 C280,140 240,130 200,136 C160,130 120,140 80,132 Z" fill="${c.bridge}" opacity=".7"/>`;
    s += `<path d="M80,198 C118,189 148,199 172,194 C188,190 212,190 228,194 C252,199 282,189 320,198 L320,360 L80,360 Z" fill="${c.L2}"/>`;
    s += `<path d="M80,266 C118,255 150,267 176,260 C190,256 210,256 224,260 C250,267 282,255 320,266 L320,360 L80,360 Z" fill="${c.L1}"/>`;
    // hollow cheeks and the light under the cheekbones
    s += `<path d="M126,224 C140,240 148,262 152,288 C153,302 147,310 140,300 C132,284 127,252 126,224 Z" fill="${c.L3}"/>`;
    s += `<path d="M274,224 C260,240 252,262 248,288 C247,302 253,310 260,300 C268,284 273,252 274,224 Z" fill="${c.L3}"/>`;
    s += `<path d="M134,228 C148,240 166,242 180,234 C168,248 146,248 134,236 Z" fill="${c.L1}"/>`;
    s += `<path d="M266,228 C252,240 234,242 220,234 C232,248 254,248 266,236 Z" fill="${c.L1}"/>`;
    // years of waiting on the forehead
    if (!small) s += line('M170,152 C186,147 214,147 230,152', c.bridge, 2) + line('M178,141 C190,137 210,137 222,141', c.bridge, 1.8);
    // eye sockets, dark, sleepless
    s += `<path d="M132,200 C134,182 152,172 174,174 C188,176 194,188 192,202 C190,216 176,224 160,224 C144,224 132,214 132,200 Z" fill="${c.socket}" opacity="${free ? .35 : .9}"/>`;
    s += `<path d="M268,200 C266,182 248,172 226,174 C212,176 206,188 208,202 C210,216 224,224 240,224 C256,224 268,214 268,200 Z" fill="${c.socket}" opacity="${free ? .35 : .9}"/>`;
    if (!free && !small) {
      s += line('M144,224 C156,232 172,232 184,222', c.L3, 2) + line('M256,224 C244,232 228,232 216,222', c.L3, 2);
      s += line('M142,232 C156,240 174,240 186,230', c.L1, 2) + line('M258,232 C244,240 226,240 214,230', c.L1, 2);
    }
    // nose, its shadow thrown upward
    s += `<path d="M195,230 C193,210 190,190 188,174 C187,162 192,152 200,148 C208,152 213,162 212,174 C210,190 207,210 205,230 Z" fill="${c.bridge}"/>`;
    s += `<path d="M187,242 C189,234 195,230 200,230 C205,230 211,234 213,242 C215,250 209,256 200,256 C191,256 185,250 187,242 Z" fill="${c.L1}"/>`;
    s += line('M187,245 C183,252 187,258 193,257', INK, 2) + line('M213,245 C217,252 213,258 207,257', INK, 2);
    s += `<ellipse cx="194" cy="253" rx="3" ry="2" fill="${INK}"/><ellipse cx="206" cy="253" rx="3" ry="2" fill="${INK}"/>`;
    s += line('M185,258 C175,270 171,280 172,290', INK, 2.2) + line('M215,258 C225,270 229,280 228,290', INK, 2.2);
    // mouth: open in a silent moan (rest), closed and calm (free)
    s += `<path d="M174,286 C184,279 194,281 200,282 C206,281 216,279 226,286 C214,285 206,285 200,285 C194,285 186,285 174,286 Z" fill="${c.lipU}"/>`;
    if (!free) {
      s += `<path d="M178,287 C188,283 212,283 222,287 C220,297 210,305 200,305 C190,305 180,297 178,287 Z" fill="${INK}"/>`;
      s += `<path d="M188,300 C194,296 206,296 212,300 C208,304 192,304 188,300 Z" fill="#3a1830"/>`;
      s += `<path d="M180,292 C184,304 192,310 200,310 C208,310 216,304 220,292 C214,302 208,306 200,306 C192,306 186,302 180,292 Z" fill="${c.lipL}"/>`;
      s += line('M175,287 C171,293 170,299 171,304', INK, 1.8) + line('M225,287 C229,293 230,299 229,304', INK, 1.8);
    } else {
      s += `<path d="M178,290 C188,296 212,296 222,290 C214,300 206,302 200,302 C194,302 186,300 178,290 Z" fill="${c.lipL}"/>`;
      s += line('M177,289 C190,293 210,293 223,289', INK, 2.2);
    }
    // brows: inner ends raised in anguish (rest), relaxed (free)
    if (!free) {
      s += line('M134,184 C146,180 166,174 186,165', c.hair, 4.6) + line('M266,184 C254,180 234,174 214,165', c.hair, 4.6);
      if (!small) s += line('M195,166 C197,174 197,182 195,188', c.bridge, 1.8) + line('M205,166 C203,174 203,182 205,188', c.bridge, 1.8);
    } else {
      s += line('M136,182 C150,176 170,174 186,176', c.hair, 4) + line('M264,182 C250,176 230,174 214,176', c.hair, 4);
    }
    s += `</g>`;
    s += `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${w(3.8)}"/>`;

    // eyes: whites showing, tiny irises rolled up to stare at you from under her brows (rest); shut (free)
    eyes.forEach(([x, y, m]) => {
      s += `<g transform="translate(${x} ${y}) scale(${m * es} ${es})">`;
      if (!free) {
        s += `<path d="${EYE}" fill="#c6f04a" opacity=".75" filter="url(#${id}-eg)" transform="scale(1.15)"/>`;
        s += `<path d="${EYE}" fill="${c.white}"/>`;
        s += `<g clip-path="url(#${id}-eye)">`;
        s += `<ellipse cx="0" cy="9" rx="24" ry="7" fill="${c.whiteL}"/>`;
        s += `<circle cx="3" cy="-1" r="${(3.6 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="3" cy="-1" r="${(1.9 * p).toFixed(2)}" fill="${INK}"/>`;
       s += `<path d="M-24,-15 L24,-15 L24,-5 C10,-9 -10,-9 -24,-3 Z" fill="${c.socket}" opacity=".5"/>`;
        s += `</g>`;
        s += line('M-21,1 C-13,-10 9,-13 22,-2', INK, 3.2) + line('M-21,1 C-10,11 13,9 22,-2', INK, 1.4);
      } else {
        s += `<path d="${EYE}" fill="${c.L2}"/>`;
        s += line('M-20,-1 C-10,6 10,6 21,-2', INK, 2.4);
        if (!small) s += line('M-12,4 L-14,8', INK, 1.4) + line('M-3,5.5 L-4,9.5', INK, 1.4) + line('M6,5 L7,9', INK, 1.4);
      }
      s += `</g>`;
    });

    // hair pulled back hard, centre parting, one grey streak; loose strands escaping
    s += `<path d="${HAIRCAP}" fill="${c.hair}" stroke="${INK}" stroke-width="${w(2.4)}" stroke-linejoin="round"/>`;
    s += line('M200,64 C200,90 200,110 200,124', c.L3, 1.4);
    if (!small) s += line('M190,120 C176,100 166,84 176,68', c.hairHi, 1.8) + line('M168,124 C150,110 136,112 128,132', c.hairHi, 1.8) + line('M226,118 C238,102 246,88 236,70', c.hairHi, 1.8);
    s += line('M206,122 C222,104 250,100 268,118 C278,130 283,146 285,162', c.grey, small ? 6 : 5);
    if (!free) {
      s += line('M122,172 C112,206 122,238 115,270 C111,292 117,306 113,322', c.hair, 2.6);
      s += line('M278,176 C290,210 280,242 288,272 C292,292 286,304 290,318', c.hair, 2.6);
      if (!small) s += line('M197,126 C186,148 178,170 181,198 C182,212 178,224 174,232', c.hair, 1.8);
    }
    s += `</g>`;
    return s;
  }

  // the margin marker: a small portrait in a frame, wrapped in chain and padlocked. 116 x 100
  function portrait(o) {
    const id = o.id, st = o.state || 'rest', free = st === 'free';
    const bg = free ? ['#a08fbf', '#6a569a', '#3a2766'] : ['#6c8a3c', '#2e1b4c', '#140926'];
    const lnk = { L: 5.4, len: 7.6, W: 4.6 };
    // the chain loops round the back of the frame, over the top
    const arc = [];
    for (let a = 192; a >= -12; a -= 6) { const r = a * Math.PI / 180; arc.push([58 + 32.5 * Math.cos(r), 39 - 39.5 * Math.sin(r)]); }
    const L0 = arc[0], R0 = arc[arc.length - 1];
    let back = '', front = '', lock = '';
    if (!free) {
      back = chain(arc, lnk);
      front = chain([L0, [54.5, 70]], lnk) + chain([R0, [61.5, 70]], lnk);
      lock = `<path d="M53.5,76 L53.5,70.5 C53.5,64.5 62.5,64.5 62.5,70.5 L62.5,76" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M53.5,76 L53.5,70.5 C53.5,64.5 62.5,64.5 62.5,70.5 L62.5,76" fill="none" stroke="${IRON.lockHi}" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="48.5" y="74" width="19" height="15" rx="2.6" fill="${IRON.lock}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M50.5,86.4 L65.5,86.4" stroke="${IRON.hi}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M50.5,76.4 L65.5,76.4" stroke="${IRON.lockHi}" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="58" cy="80" r="1.9" fill="${INK}"/><path d="M57.1,80.5 L58.9,80.5 L59.4,84.4 L56.6,84.4 Z" fill="${INK}"/>`;
    } else {
      // snapped: one end slid off the frame and dangles, the lock fell open
      back = chain([[30, 12], [24, 40], [21, 66]], lnk);
      front = chain([[86, 46], [90, 60]], lnk);
      lock = `<g transform="translate(95 70) rotate(28)">
        <path d="M-4.5,-2 L-4.5,-7.5 C-4.5,-13.5 4.5,-13.5 4.5,-7.5 L4.5,-5.5" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round" transform="translate(0 -4)"/>
        <path d="M-4.5,-2 L-4.5,-7.5 C-4.5,-13.5 4.5,-13.5 4.5,-7.5 L4.5,-5.5" fill="none" stroke="${IRON.lockHi}" stroke-width="2.2" stroke-linecap="round" transform="translate(0 -4)"/>
        <rect x="-9.5" y="-4" width="19" height="15" rx="2.6" fill="${IRON.lock}" stroke="${INK}" stroke-width="1.8"/>
        <circle cx="0" cy="2" r="1.9" fill="${INK}"/><path d="M-.9,2.5 L.9,2.5 L1.4,6.4 L-1.4,6.4 Z" fill="${INK}"/></g>`;
    }
    const lab = free ? ['EXORCISED', '#3d6b12'] : ['MEDIUM', '#d9661c'];
    return `<svg viewBox="0 0 116 102" width="${o.w || 116}" height="${o.h || 102}" style="display:block;overflow:visible">
      <defs><clipPath id="${id}-ov"><ellipse cx="58" cy="39" rx="23" ry="30"/></clipPath>
      <radialGradient id="${id}-bg" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".5" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></radialGradient></defs>
      ${back}
      <ellipse cx="58" cy="39" rx="23" ry="30" fill="url(#${id}-bg)"/>
      <g clip-path="url(#${id}-ov)"><g transform="translate(18,1) scale(.2)">${ghost({ id: id + 'g', k: 2.6, p: 1.25, state: st, small: true })}</g></g>
      <ellipse cx="58" cy="39" rx="26.5" ry="33.5" fill="none" stroke="${INK}" stroke-width="8.5"/>
      <ellipse cx="58" cy="39" rx="26.5" ry="33.5" fill="none" stroke="#b4862e" stroke-width="5.4"/>
      <path d="M36,57 A26.5,33.5 0 0 0 80,57" fill="none" stroke="#e9c75c" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="58" cy="3.5" r="3.4" fill="#b4862e" stroke="${INK}" stroke-width="1.6"/>
      ${front}${lock}
      <text x="58" y="101" text-anchor="middle" font-family="Bangers" font-size="13" letter-spacing="1.2" fill="${lab[1]}">${lab[0]}</text>
    </svg>`;
  }

  // scratched tally marks on the wall: she has been counting the days
  function tallies() {
    let seed = 7;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const groups = [[18, 40], [58, 58], [100, 34], [140, 56], [20, 96], [62, 118], [104, 92], [22, 156], [64, 178], [24, 216], [66, 240], [26, 278], [62, 304], [28, 340]];
    let s = '<g stroke="#a58fd8" stroke-linecap="round" fill="none">';
    groups.forEach(([x, y], gi) => {
      s += `<g opacity="${(.46 - gi * .02).toFixed(2)}">`;
      const n = gi === groups.length - 1 ? 3 : 4;
      for (let i = 0; i < n; i++) {
        const x0 = x + i * 7 + (r() - .5) * 2, y0 = y + (r() - .5) * 3, x1 = x0 + (r() - .5) * 3 + 1.5, y1 = y0 + 30 + (r() - .5) * 4;
        s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)}" stroke-width="2.4"/>`;
      }
      if (n === 4) s += `<path d="M${x - 4},${y + 25} L${x + 26},${y + 5}" stroke-width="2.2"/>`;
      s += '</g>';
    });
    return s + '</g>';
  }

  // the big drawing: she strains away, the chain drags her back down to her signature
  function hero(o) {
    const g = 'translate(45,26) scale(.9)';
    return `<svg viewBox="0 0 450 538" width="${o.w}" height="${o.h}" style="display:block">
      <defs>
        <linearGradient id="chw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140826"/><stop offset=".62" stop-color="#2d1753"/><stop offset="1" stop-color="#4b2a85"/></linearGradient>
        <radialGradient id="chgl" cx=".5" cy="1.04" r=".66"><stop offset="0" stop-color="#d8f27a" stop-opacity=".6"/><stop offset=".45" stop-color="#8fd14f" stop-opacity=".16"/><stop offset="1" stop-color="#8fd14f" stop-opacity="0"/></radialGradient>
        <filter id="chglow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#c6f04a" flood-opacity=".25"/></filter>
      </defs>
      <rect width="450" height="538" fill="url(#chw)"/>
      ${tallies()}
      <g transform="translate(60,0) translate(225,538) scale(1.32) translate(-225,-538) ${g}" fill="#08020f" opacity=".8">
        <g transform="rotate(5 200 322)"><ellipse cx="200" cy="60" rx="46" ry="30"/><path d="${HEAD}"/></g>
        <path d="${COLLARBACK}"/><path d="${NECK}"/><path d="${BODY}"/>
      </g>
      <rect width="450" height="538" fill="url(#chgl)"/>
      <g transform="${g}" filter="url(#chglow)">${ghost({ id: 'ch', k: 1.1, p: 1 })}</g>
      <g fill="none" stroke="#e4f6b4" stroke-linecap="round" opacity=".32">
        <path d="M300,508 C292,488 304,470 294,448" stroke-width="5"/><path d="M372,508 C382,486 370,468 380,446" stroke-width="5"/>
        <path d="M168,510 C164,496 172,486 168,474" stroke-width="3.5"/><path d="M58,510 C54,494 62,484 56,470" stroke-width="3.5"/>
      </g>
      <path d="M-12,506 L462,494 L470,560 L-20,560 Z" fill="#eef3c6" stroke="#16110f" stroke-width="3"/>
      <g stroke="#b7b98f" stroke-width="3" stroke-linecap="round">
        <path d="M190,512 L420,506"/><path d="M190,525 L330,522"/><path d="M350,521 L420,519"/>
      </g>
      <path d="M40,529 L160,526" stroke="#16110f" stroke-width="1.6"/>
      <path d="M26,517 L36,527 M36,517 L26,527" stroke="#16110f" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M48,525 C54,511 60,513 58,523 C56,531 66,513 72,517 C77,521 70,529 78,523 C86,515 90,523 100,519 C108,516 112,524 124,518 C132,514 138,522 150,517" fill="none" stroke="#2a3a8c" stroke-width="2" stroke-linecap="round"/>
      <g stroke="#16110f" stroke-width="1.5" stroke-linecap="round" fill="none">
        <path d="M96,518 L82,514"/><path d="M129,518 L144,512"/><path d="M104,523 L96,532"/><path d="M122,523 L130,533"/>
      </g>
      <ellipse cx="112" cy="518" rx="16" ry="6" fill="${IRON.dark}" stroke="#16110f" stroke-width="2.2"/>
      <path d="M98,519 C104,523 120,523 126,519" fill="none" stroke="${IRON.hi}" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="112" cy="506" rx="8" ry="11" fill="none" stroke="#16110f" stroke-width="6.4"/>
      <ellipse cx="112" cy="506" rx="8" ry="11" fill="none" stroke="${IRON.col}" stroke-width="3.4"/>
      ${chain([[225, 372], [114, 497]], { L: 15.5, len: 22, W: 12.5 })}
    </svg>`;
  }

  return { ghost, portrait, hero, chain };
})();

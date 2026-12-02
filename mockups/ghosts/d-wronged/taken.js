// THE TAKEN: wronged-soul direction, sample 6 (takes your rights, content, data or likeness: §10, a perpetual free licence to
// photograph your home and belongings for marketing). Pieces of her have been cut out like a photo, leaving bare paper;
// the missing pieces are pasted on the landlord's ad on the wall. In the margin a piece is cut out of the frame itself.
// Drawn in code (SVG) on wronged-kit.js.
window.Taken = (() => {
  const K = window.WK, INK = K.INK;
  const PAPER = '#f3ebcf', PAPER_E = '#c9bc98', TAPE = '#efe2a8';
  const PAL = {
    rest: { L1: '#e6eed2', L2: '#a4b0a2', L3: '#5c5e78', bridge: '#2c2a46', socket: '#221e36', white: '#e8eed6', iris: '#3a3150',
      lipU: '#6a5068', lipL: '#ac98a4', neckL: '#cbd8b8', sweater: '#2f5a46', sweaterL: '#3f7258', sweaterD: '#1f3e30', pearl: '#e8e4d4',
      hair: '#4a262c', hairHi: '#7a4646', gold: '#c49a3a' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', white: '#e8eed6', iris: '#3a3150',
      lipU: '#a07f86', lipL: '#d8b7a8', neckL: '#efdcbc', sweater: '#3f7258', sweaterL: '#5a8c70', sweaterD: '#2f5a46', pearl: '#f4f0e2',
      hair: '#5a3238', hairHi: '#8a5656', gold: '#d4aa4a' }
  };
  const HEAD = 'M200,76 C248,76 278,110 280,156 C282,188 278,214 272,238 C264,266 252,290 236,308 C224,320 212,326 200,326 C188,326 176,320 164,308 C148,290 136,266 128,238 C122,214 118,188 120,156 C122,110 152,76 200,76 Z';
  const NECK = 'M180,306 C180,334 176,358 170,382 L230,382 C224,358 220,334 220,306 Z';
  const BODY = 'M156,382 C120,388 80,406 62,442 C52,466 48,494 46,520 L354,520 C352,494 348,466 338,442 C320,406 280,388 244,382 Z';
  const EYE = 'M-22,0 C-14,-13 10,-15 23,-3 C14,10 -10,12 -22,0 Z';
  // the cut-out holes: her right eye, the corner of her mouth, a piece of her sweater and pearls
  const H1 = 'M208,182 L262,176 L270,212 L258,234 L212,232 Z', H2 = 'M144,268 L186,262 L194,298 L174,312 L150,306 Z', H3 = 'M222,400 L270,394 L278,444 L230,450 Z';

  // a short curly perm: curls round the head
  const CURLS = (() => {
    const a = [];
    for (let i = 0; i <= 16; i++) { const t = (196 - i * 13.25) * Math.PI / 180; a.push([200 + 100 * Math.cos(t), 158 - 96 * Math.sin(t), i % 2 ? 22 : 26]); }
    return a.concat([[100, 214, 22], [300, 214, 22], [108, 244, 18], [292, 244, 18]]);
  })();
  const FRINGE = [[140, 124, 16], [160, 112, 17], [181, 106, 17], [202, 104, 17], [223, 106, 17], [244, 112, 17], [263, 124, 16]];

  function hole(d, id, P) {
    // bare paper shows through, with a few faint printed lines so it reads as the page behind her
    let lines = '';
    for (let y = -40; y <= 480; y += 13) lines += `<path d="M0,${y} L400,${y - 6}" stroke="#d6cba8" stroke-width="${P.w(2)}"/>`;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${PAPER}"/><g clip-path="url(#${id})">${lines}</g>` +
      `<path d="${d}" fill="none" stroke="${PAPER_E}" stroke-width="${P.w(9)}" clip-path="url(#${id})" transform="translate(${P.w(3)} ${P.w(3)})"/>` +
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${P.w(2.2)}" stroke-linejoin="round"/>`;
  }
  const tape = (x, y, w, h, a) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${TAPE}" opacity=".6" transform="translate(${x} ${y}) rotate(${a})"/>`;

  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const p = o.p || 1, P = K.pen(o.k || 1), { line, shape } = P;
    let s = `<defs><clipPath id="${id}-head"><path d="${HEAD}"/></clipPath><clipPath id="${id}-eye"><path d="${EYE}"/></clipPath>${K.fade(id)}
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
    const rot = `<g transform="rotate(${o.tilt == null ? 3 : o.tilt} 200 322)">`;

    // curls behind the head, ears, earrings
    s += rot + CURLS.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c.hair}" stroke="${INK}" stroke-width="${P.w(3)}"/>`).join('');
    s += `<ellipse cx="200" cy="160" rx="96" ry="92" fill="${c.hair}"/>`;
    if (!small) s += CURLS.filter((_, i) => i % 3 === 1).map(([x, y, r]) => line(`M${(x - r * .5).toFixed(1)},${(y - r * .2).toFixed(1)} A${r * .6},${r * .6} 0 0 1 ${(x + r * .3).toFixed(1)},${(y - r * .5).toFixed(1)}`, c.hairHi, 2.2)).join('');
    s += shape('M124,196 C110,190 104,208 108,226 C111,238 120,244 128,240 Z', c.L2, 3) + shape('M276,196 C290,190 296,208 292,226 C289,238 280,244 272,240 Z', c.L2, 3);
    s += `<circle cx="116" cy="248" r="${small ? 7 : 5.5}" fill="${c.gold}" stroke="${INK}" stroke-width="${P.w(1.8)}"/><circle cx="284" cy="248" r="${small ? 7 : 5.5}" fill="${c.gold}" stroke="${INK}" stroke-width="${P.w(1.8)}"/>`;
    s += '</g>';

    s += shape(NECK, c.L2, 3) + shape('M190,316 C190,344 186,368 180,382 L220,382 C214,368 210,344 210,316 Z', c.neckL);
    // body: a sweater and a string of pearls
    let body = shape(BODY, c.sweater, 3.4) +
      shape('M48,520 C50,496 55,478 62,464 C102,482 142,490 170,490 L230,490 C258,490 298,482 338,464 C345,478 350,496 352,520 Z', c.sweaterL) +
      line('M118,436 C128,464 132,494 130,520', INK, 1.8, 'opacity=".7"') + line('M282,436 C272,464 268,494 270,520', INK, 1.8, 'opacity=".7"') +
      shape('M166,384 C176,402 224,402 234,384 C228,394 218,400 200,400 C182,400 172,394 166,384 Z', c.sweaterD, 2.2);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, x = 160 + 80 * t, y = 398 + Math.sin(t * Math.PI) * 26;
      body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${small ? 6 : 5}" fill="${c.pearl}" stroke="${INK}" stroke-width="${P.w(1.6)}"/>`;
    }
    if (!free) body += hole(H3, id + '-h3', P);
    else body += line(H3, INK, 1.4, 'opacity=".35"') + tape(226, 424, 16, 56, 6) + tape(274, 418, 16, 56, -8);
    s += `<g mask="url(#${id}-fm)">${body}</g>`;

    // head
    s += rot + shape(HEAD, c.L3) + `<g clip-path="url(#${id}-head)">` + K.bands(c, [134, 198, 266]);
    s += shape('M128,232 C140,250 146,270 150,292 C144,288 134,266 128,232 Z', c.L3, 0, 'opacity=".6"') + shape('M272,232 C260,250 254,270 250,292 C256,288 266,266 272,232 Z', c.L3, 0, 'opacity=".6"');
    s += shape('M134,236 C148,246 166,248 180,240 C168,254 146,254 134,244 Z', c.L1) + shape('M266,236 C252,246 234,248 220,240 C232,254 254,254 266,244 Z', c.L1);
    s += shape('M134,204 C136,188 152,180 172,182 C186,184 192,194 190,206 C188,218 176,226 160,226 C144,226 134,216 134,204 Z', c.socket, 0, `opacity="${free ? .35 : .85}"`);
    s += shape('M266,204 C264,188 248,180 228,182 C214,184 208,194 210,206 C212,218 224,226 240,226 C256,226 266,216 266,204 Z', c.socket, 0, `opacity="${free ? .35 : .85}"`);
    s += shape('M195,232 C193,212 190,194 188,178 C187,166 192,156 200,152 C208,156 213,166 212,178 C210,194 207,212 205,232 Z', c.bridge);
    s += shape('M187,244 C189,236 195,232 200,232 C205,232 211,236 213,244 C215,252 209,258 200,258 C191,258 185,252 187,244 Z', c.L1);
    s += line('M187,247 C183,254 187,260 193,259', INK, 2) + line('M213,247 C217,254 213,260 207,259', INK, 2);
    s += `<ellipse cx="194" cy="255" rx="3" ry="2" fill="${INK}"/><ellipse cx="206" cy="255" rx="3" ry="2" fill="${INK}"/>`;
    s += line('M184,262 C174,272 170,282 171,292', INK, 1.8) + line('M216,262 C226,272 230,282 229,292', INK, 1.8);
    // thin pressed lips, turned down at the corners (rest); a calm mouth (free)
    s += shape('M170,292 C182,287 192,288 200,289 C208,288 218,287 230,292 C218,293 208,293 200,294 C192,293 182,293 170,292 Z', c.lipU);
    s += shape('M172,294 C184,299 192,300 200,300 C208,300 216,299 228,294 C216,296 208,296 200,296 C192,296 184,296 172,294 Z', c.lipL);
    s += line(free ? 'M170,293 C184,295 216,295 230,293' : 'M168,297 C176,292 186,293 200,293 C214,293 224,292 232,297', INK, 2.2);
    s += line(free ? 'M138,182 C152,176 170,175 186,178' : 'M138,184 C152,176 170,170 186,166', c.hair, 4.2);
    s += line(free ? 'M262,182 C248,176 230,175 214,178' : 'M262,184 C248,176 230,170 214,166', c.hair, 4.2);
    s += '</g>';
    s += `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${P.w(3.8)}"/>`;

    // eyes
    const eye = (x, y, m) => `<g transform="translate(${x} ${y}) scale(${m} 1)">` +
      `<path d="${EYE}" fill="#c6f04a" opacity=".7" filter="url(#${id}-eg)" transform="scale(1.15)"/>` +
      `<path d="${EYE}" fill="${c.white}"/><g clip-path="url(#${id}-eye)"><circle cx="2" cy="-1" r="${(3.6 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="2" cy="-1" r="${(1.9 * p).toFixed(2)}" fill="${INK}"/></g>` +
      `<path d="${EYE}" fill="none" stroke="${INK}" stroke-width="${P.w(2.8)}" stroke-linejoin="round"/></g>`;
    if (!free) {
      s += eye(162, 204, 1) + eye(238, 204, -1);
      // cut out of herself: bare paper where pieces were taken
      s += hole(H1, id + '-h1', P) + hole(H2, id + '-h2', P);
      // the next cut is already marked
      if (!small) {
        s += `<path d="M132,182 L194,178 L198,232 L134,234 Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="7 5" stroke-linejoin="round"/>`;
        s += `<g transform="translate(128 192) rotate(-150)" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"><circle cx="-4" cy="9" r="4"/><circle cx="5" cy="9" r="4"/><path d="M-2,5.5 L4,-12 M3,5.5 L-3,-12"/></g>`;
      }
    } else {
      [[162, 204, 1], [238, 204, -1]].forEach(([x, y, m]) => {
        s += `<g transform="translate(${x} ${y}) scale(${m} 1)">` + shape(EYE, c.L2) + line('M-21,-1 C-10,6 10,6 22,-2', INK, 2.4) + '</g>';
      });
      // the pieces are back, taped in
      s += line(H1, INK, 1.4, 'opacity=".35"') + line(H2, INK, 1.4, 'opacity=".35"');
      s += tape(210, 206, 14, 50, 4) + tape(264, 196, 14, 46, -12) + tape(150, 288, 14, 44, 10) + tape(190, 282, 14, 44, -6);
    }

    // curls along the hairline, in front
    s += FRINGE.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.hair}" stroke="${INK}" stroke-width="${P.w(2.6)}"/>`).join('');
    s += `<path d="M132,122 C150,100 250,98 270,122 L262,96 L140,96 Z" fill="${c.hair}"/>`;
    if (!small) s += FRINGE.filter((_, i) => i % 2).map(([x, y, r]) => line(`M${x - r * .5},${y - r * .1} A${r * .6},${r * .6} 0 0 1 ${x + r * .3},${y - r * .5}`, c.hairHi, 2)).join('');
    s += '</g>';
    return s;
  }

  // the margin marker: a piece cut out of the frame itself, at the top right
  function portrait(o) {
    const free = o.state === 'free', cut = 'M79,1 L99,13 L95,36 L81,31 L72,15 Z';
    const front = free
      ? `<path d="${cut}" fill="none" stroke="${INK}" stroke-width="1" opacity=".35"/>` + tape(80, 15, 7, 24, 34) + tape(91, 28, 7, 20, -20)
      : `<path d="${cut}" fill="${PAPER}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><path d="M80.5,4 L96.5,13.5 L93.5,33" fill="none" stroke="${PAPER_E}" stroke-width="2.2" stroke-linejoin="round"/>`;
    return K.portrait({ id: o.id, w: o.w, free, label: 'WEAK', vbH: 102, labelY: 99,
      face: ghost({ id: o.id + 'g', k: 2.6, p: 1.3, state: o.state, small: true }), front });
  }

  // the landlord's ad on the wall, with her eye and a smile pasted on it
  function poster(c) {
    return `<g transform="translate(18 56) rotate(-4)" opacity=".92">
      <rect width="132" height="186" fill="#6f6992" stroke="#0a0414" stroke-width="2.6"/>
      <rect x="8" y="8" width="116" height="30" fill="#2a2440"/>
      <text x="66" y="31" text-anchor="middle" font-family="Bangers" font-size="21" letter-spacing="1.5" fill="#e9e2c4">NOW LEASING</text>
      <g transform="translate(22 56)"><path d="M0,6 L54,0 L62,36 L50,58 L4,56 Z" fill="${c.L2}" stroke="${INK}" stroke-width="2.2"/>
        <path d="M10,30 C18,17 40,15 53,27 C44,40 20,42 10,30 Z" fill="${c.white}" stroke="${INK}" stroke-width="2"/>
        <circle cx="33" cy="28" r="4" fill="${c.iris}"/><circle cx="33" cy="28" r="2" fill="${INK}"/></g>
      <g transform="translate(40 124)"><path d="M0,4 L42,0 L50,34 L28,46 L6,40 Z" fill="${c.L1}" stroke="${INK}" stroke-width="2.2"/>
        <path d="M8,18 C18,30 34,30 44,16 C36,22 18,24 8,18 Z" fill="#6a2a3a" stroke="${INK}" stroke-width="1.8"/></g>
      <text x="66" y="178" text-anchor="middle" font-family="Bangers" font-size="13" letter-spacing="1.4" fill="#2a2440">MAPLE COURT</text>
      <circle cx="66" cy="4" r="3.6" fill="#8a2a34" stroke="#0a0414" stroke-width="1.4"/></g>`;
  }

  function hero(o) {
    const shadow = `<g transform="rotate(3 200 322)"><ellipse cx="200" cy="160" rx="124" ry="118"/><path d="${HEAD}"/></g><path d="${NECK}"/><path d="${BODY}"/>`;
    return K.hero({ id: 'tk', w: o.w, h: o.h, ghost: ghost({ id: 'tkh', k: 1.1, p: 1 }), shadow, shadowDx: 74, wallTop: poster(PAL.rest) });
  }

  return { ghost, portrait, hero, vbH: 102 };
})();

window.WRONGED.taken = {
  mod: () => window.Taken, title: 'THE TAKEN', sample: 6, zh: '被拿走的人',
  trap: 'TAKES YOUR RIGHTS', trapZh: '陷阱类型：拿走你的权利（你的照片、内容、数据、作品）',
  lines: [
    ['She signed, and her home and her things became their advertising, forever.', '她签了字，她的家和她的东西就永远成了他们的广告。'],
    ['Pieces of her are cut out like a photo, leaving bare paper behind.', '她身上被剪走了几块，像剪照片一样，只剩下后面的白纸。'],
    ['Her missing eye and smile are pasted on the landlord\u2019s ad on the wall.', '被剪走的眼睛和笑容，贴在了墙上房东的招租广告上。']
  ],
  clauses: [
    { n: '8', h: 'WAIVER', t: 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.' },
    { n: '9', h: 'DISPUTES', t: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.' },
    { n: '10', h: 'PHOTOGRAPHS', u: 'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.', mark: true }
  ],
  note: '页边的标记：画框右上角被剪掉一块，露出后面的白纸。（第 8、9 条在这张图里没标鬼，只是为了看清第 10 条。）',
  freeZh: '驱走后：剪走的部分用胶带贴回来了，眼睛闭上，脸色回暖',
  pair: 'rewritten'
};

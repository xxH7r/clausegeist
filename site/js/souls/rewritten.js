// THE REWRITTEN: wronged-soul direction, sample 5 (one-sided rule changes: "Landlord may amend the Community Rules at any time").
// Every time they changed the rules, they changed her too. Her eyes and mouth are struck out and written in again
// in red ink, in the wrong places, with the marks of an amended contract (strike-outs, carets, an arrow).
// Drawn in code (SVG) on wronged-kit.js.
window.Rewritten = (() => {
  const K = window.WK, INK = K.INK, RED = '#c8202e';
  const PAL = {
    rest: { L1: '#e4efd8', L2: '#a2b2ac', L3: '#58607c', bridge: '#2a2c48', socket: '#22203a', white: '#e8eed6', iris: '#3a3150',
      lipU: '#5e5170', lipL: '#a99cad', neckL: '#c6d8c0', dress: '#26355e', dressL: '#3a4d80', dressD: '#18223f', collar: '#e2e6d2', hair: '#16141e', hairHi: '#3e3a54' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', white: '#e8eed6', iris: '#3a3150',
      lipU: '#a07f86', lipL: '#d8b7a8', neckL: '#efdcbc', dress: '#3a4d80', dressL: '#566aa0', dressD: '#26355e', collar: '#f1ead2', hair: '#2a2030', hairHi: '#6a5a78' }
  };
  const HEAD = 'M200,72 C250,72 280,108 282,154 C284,186 278,212 272,236 C264,264 252,288 238,306 C226,320 214,328 200,328 C186,328 174,320 162,306 C148,288 136,264 128,236 C122,212 116,186 118,154 C120,108 150,72 200,72 Z';
  // a blunt bob with a side-swept fringe
  const BACKHAIR = 'M200,48 C268,46 310,96 310,168 C310,222 308,270 306,310 C272,318 128,318 94,310 C92,270 90,222 90,168 C90,96 132,46 200,48 Z';
  const FRONTHAIR = 'M200,54 C260,54 302,96 306,160 C308,210 306,262 306,310 L282,310 C284,262 284,214 280,180 C276,150 264,126 246,116 C234,134 208,148 178,158 C158,165 142,178 132,198 C128,238 130,274 126,310 L94,310 C92,262 92,210 94,160 C98,96 140,54 200,54 Z';
  const NECK = 'M180,308 C180,336 176,360 170,384 L230,384 C224,360 220,336 220,308 Z';
  const BODY = 'M156,384 C120,390 80,408 62,444 C52,468 48,496 46,520 L354,520 C352,496 348,468 338,444 C320,408 280,390 244,384 Z';
  const EYE = 'M-21,1 C-13,-10 9,-13 22,-2 C13,9 -10,11 -21,1 Z';

  // a pen scribble: zigzag strokes back and forth over a box
  function scribble(x0, y0, x1, y1, n, seed) {
    let r = seed, d = `M${x0},${y0}`;
    const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647 - .5; };
    for (let i = 1; i <= n; i++) {
      const y = y0 + (y1 - y0) * i / n + rnd() * 4, x = (i % 2 ? x1 : x0) + rnd() * 8;
      d += ` L${x.toFixed(1)},${(y - (i % 2 ? 6 : 0)).toFixed(1)}`;
    }
    return d;
  }

  // o: { id, k, p, state, small }
  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const p = o.p || 1, P = K.pen(o.k || 1), { line, shape } = P;
    let s = `<defs><clipPath id="${id}-head"><path d="${HEAD}"/></clipPath><clipPath id="${id}-eye"><path d="${EYE}"/></clipPath>${K.fade(id)}
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
    const rot = `<g transform="rotate(${o.tilt == null ? -4 : o.tilt} 200 322)">`;

    s += rot + shape(BACKHAIR, c.hair, 3) + '</g>';
    s += shape(NECK, c.L2, 3) + shape('M190,318 C190,346 186,370 180,384 L220,384 C214,370 210,346 210,318 Z', c.neckL);
    if (!small) s += line('M185,320 C187,346 191,370 197,384', INK, 1.5) + line('M215,320 C213,346 209,370 203,384', INK, 1.5);

    // body: a neat dress with a round white collar
    s += `<g mask="url(#${id}-fm)">` + shape(BODY, c.dress, 3.4) +
      shape('M48,520 C50,496 55,478 62,464 C102,482 142,490 170,490 L230,490 C258,490 298,482 338,464 C345,478 350,496 352,520 Z', c.dressL) +
      line('M118,436 C128,464 132,494 130,520', INK, 1.8, 'opacity=".7"') + line('M282,436 C272,464 268,494 270,520', INK, 1.8, 'opacity=".7"') +
      shape('M188,384 C192,396 208,396 212,384 L216,400 L184,400 Z', c.dressD) +
      `<circle cx="200" cy="448" r="4.6" fill="${c.collar}" stroke="${INK}" stroke-width="${P.w(1.8)}"/><circle cx="200" cy="476" r="4.6" fill="${c.collar}" stroke="${INK}" stroke-width="${P.w(1.8)}"/>` +
      shape('M200,394 C192,384 176,380 160,384 C146,390 144,410 156,420 C170,430 190,424 200,404 Z', c.collar, 2.6) +
      shape('M200,394 C208,384 224,380 240,384 C254,390 256,410 244,420 C230,430 210,424 200,404 Z', c.collar, 2.6) +
      '</g>';

    // head
    s += rot + shape(HEAD, c.L3) + `<g clip-path="url(#${id}-head)">` + K.bands(c, [132, 196, 266]);
    s += shape('M128,232 C140,250 146,270 150,292 C144,288 134,266 128,232 Z', c.L3, 0, 'opacity=".6"') + shape('M272,232 C260,250 254,270 250,292 C256,288 266,266 272,232 Z', c.L3, 0, 'opacity=".6"');
    s += shape('M134,236 C148,246 166,248 180,240 C168,254 146,254 134,244 Z', c.L1) + shape('M266,236 C252,246 234,248 220,240 C232,254 254,254 266,244 Z', c.L1);
    // sockets where her own eyes were
    s += shape('M134,204 C136,188 152,180 172,182 C186,184 192,194 190,206 C188,218 176,226 160,226 C144,226 134,216 134,204 Z', c.socket, 0, 'opacity=".55"');
    s += shape('M266,204 C264,188 248,180 228,182 C214,184 208,194 210,206 C212,218 224,226 240,226 C256,226 266,216 266,204 Z', c.socket, 0, 'opacity=".55"');
    // nose
    s += shape('M195,232 C193,212 190,194 188,178 C187,166 192,156 200,152 C208,156 213,166 212,178 C210,194 207,212 205,232 Z', c.bridge);
    s += shape('M187,244 C189,236 195,232 200,232 C205,232 211,236 213,244 C215,252 209,258 200,258 C191,258 185,252 187,244 Z', c.L1);
    s += line('M187,247 C183,254 187,260 193,259', INK, 2) + line('M213,247 C217,254 213,260 207,259', INK, 2);
    s += `<ellipse cx="194" cy="255" rx="3" ry="2" fill="${INK}"/><ellipse cx="206" cy="255" rx="3" ry="2" fill="${INK}"/>`;
    // her own mouth
    s += shape('M170,290 C182,284 192,286 200,287 C208,286 218,284 230,290 C218,292 208,291 200,292 C192,291 182,292 170,290 Z', c.lipU);
    s += shape('M172,292 C184,299 192,301 200,301 C208,301 216,299 228,292 C216,294 208,294 200,294 C192,294 184,294 172,292 Z', c.lipL);
    s += line('M170,291 C184,294 216,294 230,291', INK, 2.2);
    // brows, still where her eyes used to be
    s += line(free ? 'M138,184 C152,177 170,176 186,180' : 'M136,182 C150,173 170,171 186,175', c.hair, 4.4);
    s += line(free ? 'M262,184 C248,177 230,176 214,180' : 'M264,182 C250,173 230,171 214,175', c.hair, 4.4);
    s += '</g>';
    s += `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${P.w(3.8)}"/>`;

    const eye = (x, y, sc, a, red) => {
      let e = `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc})">`;
      e += `<path d="${EYE}" fill="#c6f04a" opacity=".7" filter="url(#${id}-eg)" transform="scale(1.15)"/>`;
      e += `<path d="${EYE}" fill="${c.white}"/><g clip-path="url(#${id}-eye)"><circle cx="2" cy="-1" r="${(3.6 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="2" cy="-1" r="${(1.9 * p).toFixed(2)}" fill="${INK}"/></g>`;
      e += `<path d="${EYE}" fill="none" stroke="${red ? RED : INK}" stroke-width="${P.w(red ? 3 : 2.8)}" stroke-linejoin="round"/>`;
      return e + '</g>';
    };
    if (!free) {
      // her own eyes, struck out: one scribbled over, one crossed through
      s += eye(162, 204, 1, 0, false) + eye(238, 204, 1, 0, false);
      s += line(scribble(138, 192, 188, 222, small ? 6 : 10, 11), INK, small ? 4.2 : 3.2);
      if (!small) s += line(scribble(142, 196, 186, 220, 7, 29), INK, 2.4);
      s += line('M218,190 L258,222', INK, small ? 5.4 : 4.4) + line('M258,190 L218,222', INK, small ? 5.4 : 4.4);
      // her own mouth, struck through
      s += line('M162,291 L238,291', INK, small ? 4 : 3.2);
      if (!small) s += line('M164,297 L236,296', INK, 2);
      // written in again in red, in the wrong places
      s += eye(150, 262, .95, -10, true) + eye(238, 148, 1.1, 9, true);
      s += line('M136,286 L149,274 L162,286', RED, small ? 3.6 : 2.8);
      s += line('M266,200 C282,184 280,166 266,154', RED, small ? 3.4 : 2.6) + line('M259,160 L266,153 L272,162', RED, small ? 3.4 : 2.6);
      s += `<g transform="translate(190 312) rotate(16)"><path d="M-19,0 C-10,-7 10,-7 19,0 C10,8 -10,8 -19,0 Z" fill="#2a1020" stroke="${RED}" stroke-width="${P.w(3)}" stroke-linejoin="round"/>` +
        `<path d="M-12,2 C-5,5 5,5 12,2" fill="none" stroke="#6a2a3a" stroke-width="${P.w(2)}" stroke-linecap="round"/></g>`;
      if (!small) s += line('M204,288 L212,278 L220,288', RED, 2.6);
    } else {
      [[162, 204, 1], [238, 204, -1]].forEach(([x, y, m]) => {
        s += `<g transform="translate(${x} ${y}) scale(${m} 1)">` + shape(EYE, c.L2) + line('M-20,-1 C-10,6 10,6 21,-2', INK, 2.4) + '</g>';
      });
    }

    // hair in front: the fringe swept across, the sides hanging straight
    s += shape(FRONTHAIR, c.hair, 2.4);
    if (!small) s += line('M246,118 C232,136 206,150 180,160', c.hairHi, 2) + line('M262,96 C280,120 290,160 292,210', c.hairHi, 1.8) + line('M138,100 C120,130 112,170 112,220', c.hairHi, 1.8);
    s += '</g>';
    return s;
  }

  function portrait(o) {
    const free = o.state === 'free';
    return K.portrait({ id: o.id, w: o.w, free, label: 'MEDIUM', vbH: 102, labelY: 99,
      face: ghost({ id: o.id + 'g', k: 2.6, p: 1.3, state: o.state, small: true }) });
  }

  // the notices on the wall: the rules, pasted over again and again
  function notices() {
    const sheet = (x, y, a, tone, edits) => {
      let t = `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="0" y="0" width="112" height="146" fill="${tone}" stroke="#0a0414" stroke-width="2.4"/>`;
      t += `<text x="56" y="22" text-anchor="middle" font-family="Bangers" font-size="15" letter-spacing="1.5" fill="#2a2440">RULES</text>`;
      for (let i = 0; i < 9; i++) {
        const ly = 36 + i * 12, lw = 84 - (i * 13 % 26);
        t += `<path d="M14,${ly} L${14 + lw},${ly}" stroke="#4a4466" stroke-width="2.4" stroke-linecap="round"/>`;
        if (edits && (i === 1 || i === 4 || i === 6)) t += `<path d="M10,${ly} L${18 + lw},${ly - 1}" stroke="#b0303a" stroke-width="2" stroke-linecap="round"/>`;
        if (edits && i === 4) t += `<path d="M60,${ly + 9} L66,${ly + 3} L72,${ly + 9}" fill="none" stroke="#b0303a" stroke-width="2" stroke-linecap="round"/>`;
      }
      return t + `<circle cx="56" cy="6" r="3.4" fill="#8a2a34" stroke="#0a0414" stroke-width="1.4"/></g>`;
    };
    return `<g opacity=".7">${sheet(20, 66, -7, '#5e5880', false)}${sheet(30, 80, 3, '#6c6690', false)}${sheet(24, 96, -2, '#7d77a0', true)}</g>`;
  }

  function hero(o) {
    const shadow = `<g transform="rotate(-4 200 322)"><path d="${BACKHAIR}"/><path d="${HEAD}"/></g><path d="${NECK}"/><path d="${BODY}"/>`;
    return K.hero({ id: 'rw', w: o.w, h: o.h, ghost: ghost({ id: 'rwh', k: 1.1, p: 1 }), shadow, shadowDx: 74, wallTop: notices() });
  }

  return { ghost, portrait, hero, vbH: 102 };
})();

window.WRONGED.rewritten = {
  mod: () => window.Rewritten, title: 'THE REWRITTEN', sample: 5, zh: '被改写的人',
  trap: 'CHANGES THE RULES ON YOU', trapZh: '陷阱类型：随时改规则（对方说改就改）',
  lines: [
    ['Every time they changed the rules, they changed her too.', '他们每改一次规定，就把她也改一次。'],
    ['Her eyes and mouth are struck out and written in again, in the wrong places.', '她的眼睛和嘴被划掉，又用红笔重新写在了不对的地方。'],
    ['Strike-outs and red carets: the marks left on an amended contract.', '删除线和红色插入符号，就是改合同时留下的那种修改痕迹。']
  ],
  clauses: [
    { n: '5', h: 'REPAIRS', t: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.' },
    { n: '6', h: 'COMMUNITY RULES', u: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.', mark: true },
    { n: '7', h: 'ENTRY', t: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.' }
  ],
  note: '页边的标记：脸被涂改过，红笔改的眼睛隔着页边也看得见。（第 5、7 条在这张图里没标鬼，只是为了看清第 6 条。）',
  freeZh: '驱走后：涂改的痕迹消失，五官回到原位，眼睛闭上，脸色回暖',
  pair: 'silenced'
};

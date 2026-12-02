// THE EXPIRED: wronged-soul direction, sample 8 (hidden deadline). The sample lease has no clause of this kind, so the sheet
// uses an example clause from typical app terms, labelled as an example. A young man who had seven days to ask:
// the lower half of his face has turned to sand and is running out. In the margin his frame is an hourglass.
// Drawn in code (SVG) on wronged-kit.js.
window.RunOut = (() => {
  const K = window.WK, INK = K.INK, SAND = '#d9c48e', SAND_D = '#a8935c', SAND_L = '#f0e2b4';
  const PAL = {
    rest: { L1: '#e2eccc', L2: '#a0ae9a', L3: '#566078', bridge: '#282c46', socket: '#1e1c32', white: '#e8eed4', iris: '#3a3150',
      lipU: '#5e5170', lipL: '#a99cad', neckL: '#c8d6b8', jacket: '#4a5236', jacketL: '#5e6844', jacketD: '#343a26', knit: '#6a2e2e', knitL: '#8a4040', tee: '#d8d4c0',
      hair: '#241c18', hairHi: '#5a4a3a' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', white: '#e8eed4', iris: '#3a3150',
      lipU: '#a07f86', lipL: '#d8b7a8', neckL: '#efdcbc', jacket: '#5e6844', jacketL: '#76824e', jacketD: '#4a5236', knit: '#8a4040', knitL: '#a85656', tee: '#ece8d6',
      hair: '#3a2e26', hairHi: '#7a6650' }
  };
  const HEAD = 'M200,74 C248,74 278,108 280,154 C282,186 278,212 272,236 C264,264 252,288 236,306 C224,318 212,324 200,324 C188,324 176,318 164,306 C148,288 136,264 128,236 C122,212 118,186 120,154 C122,108 152,74 200,74 Z';
  const HAIR = 'M120,168 C110,116 136,66 192,56 C232,50 266,60 282,86 C294,106 292,136 282,168 C278,144 268,126 252,118 C236,112 218,114 200,124 C178,134 150,136 132,146 C126,152 122,160 120,168 Z';
  const QUIFF = 'M148,104 C158,62 214,42 254,56 C270,62 278,76 280,90 C262,74 236,70 214,76 C190,82 168,94 148,104 Z';
  const NECK = 'M180,306 C180,334 176,358 170,384 L230,384 C224,358 220,334 220,306 Z';
  const BODY = 'M152,386 C116,392 76,410 58,446 C48,470 44,498 42,520 L358,520 C356,498 352,470 342,446 C324,410 284,392 248,386 Z';
  const EARL = 'M122,190 C108,184 102,204 106,222 C109,234 118,240 126,236 Z', EARR = 'M278,190 C292,184 298,204 294,222 C291,234 282,240 274,236 Z';
  const EYE = 'M-21,1 C-13,-11 9,-14 22,-2 C13,10 -10,12 -21,1 Z';
  // where his face stops and the sand begins
  const CUT = 'M80,266 L108,274 L122,264 L136,278 L150,268 L164,282 L178,270 L192,284 L206,270 L220,282 L234,268 L248,280 L262,266 L278,276 L320,264';
  const STREAM = 'M146,276 C168,300 186,316 192,344 L195,520 L205,520 L208,344 C214,316 232,300 254,276 Z';

  function grains(seed, n, x0, x1, y0, y1, toward, sc) {
    let r = seed, s = '';
    const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
    for (let i = 0; i < n; i++) {
      const t = rnd(), y = y0 + (y1 - y0) * t * t, spread = (x1 - x0) / 2 * (1 - t * .7), x = toward + (rnd() - .5) * 2 * spread;
      const col = [SAND, SAND_D, SAND_L][i % 3], rr = (1.4 + rnd() * 2.2) * sc;
      s += i % 4 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(2)}" fill="${col}"/>` : `<rect x="${(x - rr).toFixed(1)}" y="${(y - rr).toFixed(1)}" width="${(rr * 1.8).toFixed(2)}" height="${(rr * 1.8).toFixed(2)}" fill="${col}" transform="rotate(${Math.round(rnd() * 90)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return s;
  }

  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const p = o.p || 1, P = K.pen(o.k || 1), { line, shape } = P;
    let s = `<defs><clipPath id="${id}-head"><path d="${HEAD}"/></clipPath><clipPath id="${id}-eye"><path d="${EYE}"/></clipPath>${K.fade(id)}
      <mask id="${id}-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="520"><path d="${CUT} L320,0 L80,0 Z" fill="#fff"/></mask>
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
    const rot = `<g transform="rotate(${o.tilt == null ? 2 : o.tilt} 200 322)">`;

    if (free) s += shape(NECK, c.L2, 3) + shape('M190,316 C190,344 186,368 180,384 L220,384 C214,368 210,344 210,316 Z', c.neckL);
    // body: a bomber jacket with a knitted collar over a T-shirt
    s += `<g mask="url(#${id}-fm)">` + shape(BODY, c.jacket, 3.4) +
      shape('M44,520 C46,496 51,478 58,464 C98,482 138,490 166,490 L234,490 C262,490 302,482 342,464 C349,478 354,496 356,520 Z', c.jacketL) +
      shape('M176,388 L224,388 L214,520 L186,520 Z', c.tee) + line('M200,400 L200,520', INK, 2.4) +
      shape('M156,384 C174,402 226,402 244,384 L250,398 C228,418 172,418 150,398 Z', c.knit, 2.6) +
      line('M164,394 L162,404 M176,400 L175,410 M188,403 L188,413 M200,404 L200,414 M212,403 L212,413 M224,400 L225,410 M236,394 L238,404', c.knitL, 2) +
      line('M112,440 C122,468 126,496 124,520', INK, 1.8, 'opacity=".7"') + line('M288,440 C278,468 274,496 276,520', INK, 1.8, 'opacity=".7"') +
      '</g>';

    // the head; below the cut it has turned to sand (rest)
    let h = shape(EARL, c.L2, 3) + shape(EARR, c.L2, 3) + shape(HEAD, c.L3) + `<g clip-path="url(#${id}-head)">` + K.bands(c, [132, 198, 264]);
    h += shape('M128,232 C140,250 146,270 150,292 C144,288 134,266 128,232 Z', c.L3, 0, 'opacity=".6"') + shape('M272,232 C260,250 254,270 250,292 C256,288 266,266 272,232 Z', c.L3, 0, 'opacity=".6"');
    h += shape('M134,204 C136,188 152,180 172,182 C186,184 192,194 190,206 C188,218 176,226 160,226 C144,226 134,216 134,204 Z', c.socket, 0, `opacity="${free ? .35 : .85}"`);
    h += shape('M266,204 C264,188 248,180 228,182 C214,184 208,194 210,206 C212,218 224,226 240,226 C256,226 266,216 266,204 Z', c.socket, 0, `opacity="${free ? .35 : .85}"`);
    h += shape('M195,230 C193,210 190,192 188,176 C187,164 192,154 200,150 C208,154 213,164 212,176 C210,192 207,210 205,230 Z', c.bridge);
    h += shape('M187,242 C189,234 195,230 200,230 C205,230 211,234 213,242 C215,250 209,256 200,256 C191,256 185,250 187,242 Z', c.L1);
    h += line('M187,245 C183,252 187,258 193,257', INK, 2) + line('M213,245 C217,252 213,258 207,257', INK, 2);
    h += `<ellipse cx="194" cy="253" rx="3" ry="2" fill="${INK}"/><ellipse cx="206" cy="253" rx="3" ry="2" fill="${INK}"/>`;
    h += shape('M172,288 C184,282 194,284 200,285 C206,284 216,282 228,288 C216,290 206,289 200,290 C194,289 184,290 172,288 Z', c.lipU);
    h += shape('M174,290 C186,297 194,299 200,299 C206,299 214,297 226,290 C214,292 206,292 200,292 C194,292 186,292 174,290 Z', c.lipL);
    h += line('M172,289 C186,292 214,292 228,289', INK, 2.2);
    h += line(free ? 'M138,184 C152,178 170,176 186,180' : 'M136,180 C150,170 170,166 186,170', c.hair, 4.6);
    h += line(free ? 'M262,184 C248,178 230,176 214,180' : 'M264,180 C250,170 230,166 214,170', c.hair, 4.6);
    h += '</g>' + `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${P.w(3.8)}"/>`;
    h += shape(HAIR, c.hair, 2.6) + shape(QUIFF, c.hair, 2.4);
    if (!small) h += line('M164,96 C186,76 222,66 254,70', c.hairHi, 2.2) + line('M180,104 C200,90 230,84 262,88', c.hairHi, 1.8) + line('M124,150 C122,130 126,110 136,94', c.hairHi, 1.8);

    if (free) {
      h += [[162, 204, 1], [238, 204, -1]].map(([x, y, m]) => `<g transform="translate(${x} ${y}) scale(${m} 1)">` + shape(EYE, c.L2) + line('M-20,-1 C-10,6 10,6 21,-2', INK, 2.4) + '</g>').join('');
      return s + rot + h + '</g>';
    }
    s += rot + `<g mask="url(#${id}-cut)">${h}</g>`;
    // the crumbling edge, grains breaking off, and the stream of sand pouring down
    s += `<path d="${STREAM}" fill="${SAND}" stroke="${INK}" stroke-width="${P.w(2)}" stroke-linejoin="round"/>`;
    s += line('M168,290 C182,304 194,322 197,350 L199,520', SAND_L, small ? 3.2 : 2.4);
    s += `<g clip-path="url(#${id}-head)"><path d="${CUT} L320,276 L300,284 L280,280 L262,288 L246,282 L230,292 L214,284 L200,294 L186,284 L170,292 L156,282 L140,288 L124,280 L100,284 L80,276 Z" fill="${SAND}"/>`;
    s += line(CUT, SAND_D, small ? 3.4 : 2.6) + '</g>';
    if (!small) s += grains(7, 70, 120, 280, 280, 360, 200, 1);
    s += '</g>';
    // eyes wide, pinpoint pupils
    [[162, 204, 1], [238, 204, -1]].forEach(([x, y, m]) => {
      s += `<g transform="rotate(${o.tilt == null ? 2 : o.tilt} 200 322)"><g transform="translate(${x} ${y}) scale(${m} 1)">` +
        `<path d="${EYE}" fill="#c6f04a" opacity=".72" filter="url(#${id}-eg)" transform="scale(1.15)"/>` +
        `<path d="${EYE}" fill="${c.white}"/><g clip-path="url(#${id}-eye)"><circle cx="2" cy="-1" r="${(3.6 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="2" cy="-1" r="${(1.9 * p).toFixed(2)}" fill="${INK}"/></g>` +
        `<path d="${EYE}" fill="none" stroke="${INK}" stroke-width="${P.w(2.8)}" stroke-linejoin="round"/></g></g>`;
    });
    return s;
  }

  // the margin marker: the frame is an hourglass. His face is in the top bulb; the sand runs down into the bottom one.
  function portrait(o) {
    const id = o.id, free = o.state === 'free', vbH = 118, W = o.w || 116, H = (vbH * W / 116).toFixed(1);
    const bg = free ? ['#a08fbf', '#6a569a', '#3a2766'] : ['#6c8a3c', '#2e1b4c', '#140926'];
    const T = { cx: 58, cy: 34, rx: 25, ry: 28 }, B = { cx: 58, cy: 89, rx: 17, ry: 15 };
    const ring = (e, col, sw) => `<ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
    const waist = (col, sw) => `<path d="M51.5,60 C55,64 55,69 51.5,75 M64.5,60 C61,64 61,69 64.5,75" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const lab = free ? 'EXORCISED' : 'MEDIUM';
    let sand = '';
    if (!free) {
      sand = `<path d="M57,54 L59,54 L58.6,92 L57.4,92 Z" fill="${SAND}"/>` +
        `<g clip-path="url(#${id}-bo)"><path d="M38,106 C44,98 52,90 58,88 C64,90 72,98 78,106 Z" fill="${SAND}" stroke="${INK}" stroke-width="1"/>` +
        `<path d="M48,96 C52,92 56,90 58,90" fill="none" stroke="${SAND_L}" stroke-width="1" stroke-linecap="round"/></g>`;
    }
    return `<svg viewBox="0 0 116 ${vbH}" width="${W}" height="${H}" style="display:block;overflow:visible">
      <defs><clipPath id="${id}-to"><ellipse cx="${T.cx}" cy="${T.cy}" rx="${T.rx - 3.5}" ry="${T.ry - 3.5}"/></clipPath>
      <clipPath id="${id}-bo"><ellipse cx="${B.cx}" cy="${B.cy}" rx="${B.rx - 3.2}" ry="${B.ry - 3.2}"/></clipPath>
      <radialGradient id="${id}-bg" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".5" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></radialGradient></defs>
      <ellipse cx="${T.cx}" cy="${T.cy}" rx="${T.rx - 3.5}" ry="${T.ry - 3.5}" fill="url(#${id}-bg)"/>
      <ellipse cx="${B.cx}" cy="${B.cy}" rx="${B.rx - 3.2}" ry="${B.ry - 3.2}" fill="url(#${id}-bg)"/>
      <rect x="55" y="58" width="6" height="20" fill="${bg[2]}"/>
      <g clip-path="url(#${id}-to)"><g transform="translate(18,-4.6) scale(.2)">${ghost({ id: id + 'g', k: 2.6, p: 1.3, state: o.state, small: true })}</g></g>
      ${sand}
      ${waist(INK, 7)}${ring(T, INK, 8.5)}${ring(B, INK, 7.5)}${waist('#b4862e', 4)}${ring(T, '#b4862e', 5.4)}${ring(B, '#b4862e', 4.6)}
      <path d="M38,48 A25,28 0 0 0 78,48" fill="none" stroke="#e9c75c" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M46,97 A17,15 0 0 0 70,97" fill="none" stroke="#e9c75c" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="58" cy="4" r="3.4" fill="#b4862e" stroke="${INK}" stroke-width="1.6"/>
      <text x="58" y="117" text-anchor="middle" font-family="Bangers" font-size="13" letter-spacing="1.2" fill="${K.LEVEL[lab]}">${lab}</text>
    </svg>`;
  }

  // a clock on the wall, a minute to twelve
  function clock() {
    let t = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; t += `<path d="M${(84 + 34 * Math.sin(a)).toFixed(1)},${(104 - 34 * Math.cos(a)).toFixed(1)} L${(84 + 28 * Math.sin(a)).toFixed(1)},${(104 - 28 * Math.cos(a)).toFixed(1)}" stroke="#2a2440" stroke-width="3" stroke-linecap="round"/>`; }
    return `<g opacity=".9"><circle cx="84" cy="104" r="44" fill="#3a2e5c" stroke="#05020a" stroke-width="4"/><circle cx="84" cy="104" r="38" fill="#6f6992" stroke="#05020a" stroke-width="2"/>${t}
      <path d="M84,104 L82,76" stroke="#16110f" stroke-width="4" stroke-linecap="round"/><path d="M84,104 L80,72" stroke="#16110f" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="84" cy="104" r="4" fill="#16110f"/><path d="M60,84 L74,98 L70,112" fill="none" stroke="#a58fd8" stroke-width="1.6" opacity=".6"/></g>`;
  }

  function hero(o) {
    const shadow = `<g transform="rotate(2 200 322)"><path d="${HAIR}"/><path d="${QUIFF}"/><path d="${HEAD}"/><path d="${EARL}"/><path d="${EARR}"/></g><path d="${BODY}"/>`;
    const fore = `<path d="M146,513 C172,492 204,478 225,476 C246,478 278,492 306,511 Z" fill="${SAND}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M176,496 C196,484 212,480 224,480" fill="none" stroke="${SAND_L}" stroke-width="2.4" stroke-linecap="round"/>
      <g>${grains(3, 40, 150, 300, 498, 512, 225, 1)}</g>
      <path d="M222,470 L222,478 M228,470 L228,478" stroke="${SAND}" stroke-width="3" stroke-linecap="round"/>`;
    return K.hero({ id: 'ro', w: o.w, h: o.h, ghost: ghost({ id: 'roh', k: 1.1, p: 1 }), shadow, shadowDx: 74, wallTop: clock(), fore,
      lines: ['M40,515 L130,513', 'M320,508 L410,506', 'M40,528 L120,526'] });
  }

  return { ghost, portrait, hero, vbH: 118, vbHFree: 118 };
})();

window.WRONGED.runout = {
  mod: () => window.RunOut, title: 'THE EXPIRED', sample: 8, zh: '时间漏光的人', tag: 'EXAMPLE ·',
  trap: 'HIDDEN DEADLINE', trapZh: '陷阱类型：暗藏期限（过了期限，你的权利就没了）',
  lines: [
    ['He had seven days to ask. By the time he read it, they were gone.', '他只有 7 天可以提出来。等他读到这一条，时间早就过去了。'],
    ['The lower half of his face has turned to sand and is running out.', '他的下半张脸化成了沙子，正在一点点漏光。'],
    ['In the margin his frame is an hourglass, and the sand is falling through.', '页边的画框变成了沙漏，沙子正从中间漏下去。']
  ],
  clauses: [
    { n: 'A', h: 'PAYMENT', t: 'Fees are charged to your payment method on file at the start of each billing period.' },
    { n: 'B', h: 'REFUNDS', lab: 'B. REFUNDS.', u: 'Any request for a refund must be made in writing within seven (7) days of the charge. After that, all charges are final.', mark: true },
    { n: 'C', h: 'YOUR ACCOUNT', t: 'You are responsible for keeping your login details secure.' }
  ],
  note: '示例条款（像 App 用户条款），样例租约里没有。页边的标记：画框变成沙漏，沙子从他脸上漏到下半截。',
  freeZh: '驱走后：沙子不再漏，脸恢复完整，眼睛闭上，脸色回暖',
  pair: 'drained'
};

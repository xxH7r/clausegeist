// THE FOGGED: wronged-soul direction, sample 7 (vague on purpose: §7, the landlord may enter "at reasonable times and for any
// purpose Landlord deems appropriate"). An old man whose face has gone to fog; only his eyes stay sharp. Behind him the door
// stands ajar. In the margin the fog spills out over his frame. Exorcised: the fog clears and his face comes back.
// Drawn in code (SVG) on wronged-kit.js.
window.Fogged = (() => {
  const K = window.WK, INK = K.INK, FOG = '#cfc6e6', FOG_L = '#ebe6f8';
  const PAL = {
    rest: { L1: '#e2ead2', L2: '#a0aca4', L3: '#5a5c78', bridge: '#2a2a46', socket: '#201c34', white: '#eaf0d8', iris: '#3a3150',
      must: '#d8dcd0', mustD: '#9aa09a', neckL: '#c6d2bc', coat: '#4d5866', coatL: '#66727f', coatD: '#343d48', scarf: '#6a2a34', scarfL: '#8a3a46',
      cap: '#4a4656', capL: '#6a6676', capD: '#2e2b38', hair: '#d0d2c8' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', white: '#eaf0d8', iris: '#3a3150',
      must: '#eeeae0', mustD: '#b8b0a8', neckL: '#efdcbc', coat: '#66727f', coatL: '#8290a0', coatD: '#4d5866', scarf: '#8a3a46', scarfL: '#a85060',
      cap: '#5e5a6a', capL: '#807c8c', capD: '#423e4e', hair: '#ecebe4' }
  };
  const HEAD = 'M200,82 C246,82 274,114 277,158 C279,188 276,214 271,238 C265,266 254,294 238,314 C226,328 212,336 200,336 C188,336 174,328 162,314 C146,294 135,266 129,238 C124,214 121,188 123,158 C126,114 154,82 200,82 Z';
  const CAP = 'M110,146 C112,100 152,72 202,72 C254,72 292,100 294,138 C294,146 290,152 282,154 L118,156 C112,156 109,152 110,146 Z';
  const BRIM = 'M100,156 C128,144 190,142 236,144 C264,145 286,150 298,158 C284,174 252,178 204,176 C158,175 122,172 100,156 Z';
  const NECK = 'M182,318 C182,342 178,362 172,384 L228,384 C222,362 218,342 218,318 Z';
  const BODY = 'M150,380 C114,386 74,404 56,440 C46,464 42,494 40,520 L360,520 C358,494 354,464 344,440 C326,404 286,386 250,380 Z';
  const EARL = 'M126,196 C108,188 100,210 104,232 C107,248 118,256 128,250 Z', EARR = 'M274,196 C292,188 300,210 296,232 C293,248 282,256 272,250 Z';
  const EYE = 'M-21,1 C-13,-11 9,-14 22,-2 C13,10 -10,12 -21,1 Z';
  const WISPS = [
    'M100,176 C140,166 200,180 250,170 C280,164 306,168 320,176 C300,196 250,196 200,194 C160,194 120,196 100,176 Z',
    'M60,262 C110,240 170,256 210,246 C250,236 300,246 344,232 C330,262 290,270 250,272 C200,276 150,286 104,280 C84,278 66,272 60,262 Z',
    'M40,318 C100,298 180,316 240,304 C290,294 330,300 366,290 C352,324 300,334 240,334 C170,336 110,344 70,336 Z',
    'M20,402 C90,384 170,402 230,392 C300,380 350,390 390,380 C380,414 320,424 250,424 C170,426 90,432 40,424 Z'
  ];

  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const p = o.p || 1, P = K.pen(o.k || 1), { line, shape } = P;
    let s = `<defs><clipPath id="${id}-head"><path d="${HEAD}"/></clipPath><clipPath id="${id}-eye"><path d="${EYE}"/></clipPath>${K.fade(id)}
      <filter id="${id}-eg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${id}-bl" filterUnits="userSpaceOnUse" x="-40" y="0" width="480" height="560"><feGaussianBlur stdDeviation="${small ? 11 : 4.2}"/></filter>
      <filter id="${id}-fg" filterUnits="userSpaceOnUse" x="-40" y="0" width="480" height="560"><feGaussianBlur stdDeviation="${small ? 8 : 4}"/></filter></defs>`;

    // neck and an overcoat with the collar up and a knitted scarf
    s += shape(NECK, c.L2, 3) + shape('M192,328 C192,350 189,368 184,384 L216,384 C211,368 208,350 208,328 Z', c.neckL);
    s += `<g mask="url(#${id}-fm)">` + shape(BODY, c.coat, 3.4) +
      shape('M42,520 C44,496 49,478 56,464 C96,482 138,490 166,490 L234,490 C262,490 304,482 344,464 C351,478 356,496 358,520 Z', c.coatL) +
      shape('M146,382 C134,360 142,338 160,330 L176,384 Z', c.coatD, 2.6) + shape('M254,382 C266,360 258,338 240,330 L224,384 Z', c.coatD, 2.6) +
      shape('M162,372 C180,388 220,388 238,372 L244,398 C222,416 178,416 156,398 Z', c.scarf, 2.6) +
      shape('M208,404 L234,402 L240,470 L214,474 Z', c.scarf, 2.4) + line('M212,420 L236,418 M213,436 L237,434 M214,452 L238,450', c.scarfL, 2) +
      shape('M156,398 L192,410 L178,470 L138,440 Z', c.coatD, 2.6) + shape('M244,398 L208,410 L222,470 L262,440 Z', c.coatD, 2.6) +
      line('M110,440 C120,468 124,496 122,520', INK, 1.8, 'opacity=".7"') + line('M290,440 C280,468 276,496 278,520', INK, 1.8, 'opacity=".7"') +
      '</g>';

    // the head: ears, face, cap; in fog (rest) the whole head is blurred
    let h = shape(EARL, c.L2, 3) + shape(EARR, c.L2, 3) + shape(HEAD, c.L3) + `<g clip-path="url(#${id}-head)">` + K.bands(c, [150, 202, 268]);
    h += shape('M120,170 C150,184 250,184 282,170 L282,198 C250,210 150,210 120,198 Z', c.bridge, 0, 'opacity=".5"');
    h += shape('M132,226 C144,244 150,266 154,290 C146,286 136,262 132,226 Z', c.L3, 0, 'opacity=".7"') + shape('M268,226 C256,244 250,266 246,290 C254,286 264,262 268,226 Z', c.L3, 0, 'opacity=".7"');
    h += shape('M134,208 C136,192 152,184 172,186 C186,188 192,198 190,210 C188,222 176,230 160,230 C144,230 134,220 134,208 Z', c.socket, 0, `opacity="${free ? .35 : .8}"`);
    h += shape('M266,208 C264,192 248,184 228,186 C214,188 208,198 210,210 C212,222 224,230 240,230 C256,230 266,220 266,208 Z', c.socket, 0, `opacity="${free ? .35 : .8}"`);
    h += shape('M194,230 C192,214 190,200 190,190 C192,182 208,182 210,190 C210,200 208,214 206,230 Z', c.bridge);
    h += shape('M182,246 C184,232 192,226 200,226 C208,226 216,232 218,246 C220,258 212,266 200,266 C188,266 180,258 182,246 Z', c.L1);
    h += line('M182,250 C177,258 182,266 190,264', INK, 2.2) + line('M218,250 C223,258 218,266 210,264', INK, 2.2);
    h += `<ellipse cx="193" cy="262" rx="3.2" ry="2.1" fill="${INK}"/><ellipse cx="207" cy="262" rx="3.2" ry="2.1" fill="${INK}"/>`;
    h += line('M160,284 C154,300 158,316 168,326', c.L3, 2.4) + line('M240,284 C246,300 242,316 232,326', c.L3, 2.4);
    h += line('M186,302 C194,306 206,306 214,302', INK, 2);
    if (!small) h += line('M128,214 C122,216 118,222 118,228', c.L3, 1.6) + line('M272,214 C278,216 282,222 282,228', c.L3, 1.6);
    h += '</g>' + `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${P.w(3.8)}"/>`;
    // a white walrus moustache, bushy white brows, white tufts at the temples
    h += shape('M162,286 C170,268 190,266 200,274 C210,266 230,268 238,286 C230,298 214,294 200,288 C186,294 170,298 162,286 Z', c.must, 2.4);
    if (!small) h += line('M172,286 C178,292 186,292 192,288 M208,288 C214,292 222,292 228,286', c.mustD, 1.8);
    h += line('M136,190 C150,182 170,182 186,188', c.hair, 6) + line('M264,190 C250,182 230,182 214,188', c.hair, 6);
    h += shape('M124,158 C116,176 118,198 128,208 C128,190 130,176 136,162 Z', c.hair, 2) + shape('M276,158 C284,176 282,198 272,208 C272,190 270,176 264,162 Z', c.hair, 2);
    // flat cap, its brim lit from below
    h += shape(CAP, c.cap, 3) + shape(BRIM, c.capD, 3) + line('M108,160 C140,172 260,174 290,160', c.capL, 3);
    if (!small) h += line('M140,110 L148,104 M170,94 L178,90 M226,90 L234,94 M256,104 L264,110 M156,130 L164,126 M240,126 L248,130', c.capL, 2.2);
    h += `<circle cx="202" cy="74" r="${small ? 7 : 5}" fill="${c.capD}" stroke="${INK}" stroke-width="${P.w(2)}"/>`;
    if (free) {
      h += [[162, 210, 1], [238, 210, -1]].map(([x, y, m]) => `<g transform="translate(${x} ${y}) scale(${m} 1)">` + shape(EYE, c.L2) + line('M-20,-1 C-10,6 10,6 21,-2', INK, 2.4) + '</g>').join('');
      return s + `<g transform="rotate(${o.tilt == null ? -2 : o.tilt} 200 322)">${h}</g>`;
    }
    s += `<g transform="rotate(${o.tilt == null ? -2 : o.tilt} 200 322)"><g filter="url(#${id}-bl)">${h}</g></g>`;
    // fog drifting across him
    s += `<g filter="url(#${id}-fg)">` + WISPS.map((d, i) => `<path d="${d}" fill="${i % 2 ? FOG : FOG_L}" opacity="${i === 0 ? .42 : .5}"/>`).join('') + '</g>';
    // only the eyes stay sharp
    [[162, 210, 1], [238, 210, -1]].forEach(([x, y, m]) => {
      s += `<g transform="rotate(-2 200 322)"><g transform="translate(${x} ${y}) scale(${m} 1)">` +
        `<path d="${EYE}" fill="#c6f04a" opacity=".75" filter="url(#${id}-eg)" transform="scale(1.2)"/>` +
        `<path d="${EYE}" fill="${c.white}"/><g clip-path="url(#${id}-eye)"><circle cx="2" cy="-1" r="${(3.6 * p).toFixed(2)}" fill="${c.iris}"/><circle cx="2" cy="-1" r="${(1.9 * p).toFixed(2)}" fill="${INK}"/></g>` +
        `<path d="${EYE}" fill="none" stroke="${INK}" stroke-width="${P.w(2.8)}" stroke-linejoin="round"/></g></g>`;
    });
    return s;
  }

  // the margin marker: fog spills out over the frame
  function portrait(o) {
    const free = o.state === 'free';
    const front = free ? '' : `<defs><filter id="${o.id}-pf" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.3"/></filter></defs>
      <g filter="url(#${o.id}-pf)">
        <path d="M2,50 C14,42 30,48 42,44 C38,56 22,60 6,58 Z" fill="${FOG_L}" opacity=".9"/>
        <path d="M74,60 C86,52 100,58 114,50 C110,64 92,70 76,68 Z" fill="${FOG}" opacity=".95"/>
        <path d="M24,72 C40,64 62,72 80,66 C88,64 96,66 102,70 C94,80 70,82 50,80 C38,80 28,78 24,72 Z" fill="${FOG_L}" opacity=".9"/>
        <path d="M10,26 C18,20 28,24 34,22 C30,30 20,32 12,31 Z" fill="${FOG}" opacity=".8"/></g>`;
    return K.portrait({ id: o.id, w: o.w, free, label: 'WEAK', vbH: 102, labelY: 99,
      face: ghost({ id: o.id + 'g', k: 2.6, p: 1.3, state: o.state, small: true }), front });
  }

  // the door behind him stands ajar, a thin line of light at the gap
  function door() {
    return `<g opacity=".92">
      <rect x="22" y="150" width="108" height="360" fill="#120826" stroke="#05020a" stroke-width="4"/>
      <path d="M26,154 L104,162 L104,506 L26,506 Z" fill="#2a1848" stroke="#05020a" stroke-width="2.4"/>
      <path d="M104,162 L126,154 L126,506 L104,506 Z" fill="#c6f04a" opacity=".38"/>
      <path d="M108,160 L122,155 L122,506 L108,506 Z" fill="#e8f7b0" opacity=".35"/>
      <path d="M38,180 L92,184 L92,300 L38,300 Z M38,326 L92,326 L92,470 L38,470 Z" fill="none" stroke="#120826" stroke-width="3"/>
      <circle cx="94" cy="340" r="5" fill="#4a3a66" stroke="#05020a" stroke-width="2"/></g>`;
  }

  function hero(o) {
    const shadow = `<g transform="rotate(-2 200 322)"><path d="${CAP}"/><path d="${BRIM}"/><path d="${HEAD}"/><path d="${EARL}"/><path d="${EARR}"/></g><path d="${NECK}"/><path d="${BODY}"/>`;
    const mid = `<defs><filter id="fgbank" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <g filter="url(#fgbank)"><path d="M-20,468 C60,444 140,466 220,452 C300,438 380,456 470,440 L470,506 L-20,512 Z" fill="${FOG}" opacity=".4"/>
      <path d="M-20,488 C80,470 170,490 250,478 C330,466 400,480 470,470 L470,506 L-20,512 Z" fill="${FOG_L}" opacity=".35"/></g>`;
    return K.hero({ id: 'fg', w: o.w, h: o.h, ghost: ghost({ id: 'fgh', k: 1.1, p: 1 }), shadow, shadowDx: 74, wallTop: door(), mid });
  }

  return { ghost, portrait, hero, vbH: 102 };
})();

window.WRONGED.fogged = {
  mod: () => window.Fogged, title: 'THE FOGGED', sample: 7, zh: '被糊掉的人',
  trap: 'VAGUE ON PURPOSE', trapZh: '陷阱类型：故意含糊（用说不清的词给对方留后门）',
  lines: [
    ['They never said when, or why. Now nothing about him is clear.', '他们从来不说清是什么时候、为了什么。现在他身上也什么都看不清了。'],
    ['His face is lost in fog; only his eyes stay sharp.', '他的脸糊成一团雾，只有一双眼睛是清楚的。'],
    ['Behind him the door stands ajar: they can come in \u201cat reasonable times\u201d.', '他身后的门开着一条缝：他们可以在"合理时间"进来。']
  ],
  clauses: [
    { n: '6', h: 'COMMUNITY RULES', t: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.' },
    { n: '7', h: 'ENTRY', u: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.', mark: true },
    { n: '8', h: 'WAIVER', t: 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.' }
  ],
  note: '页边的标记：雾从画框里漫出来，只剩一双眼睛看得清。（第 6、8 条在这张图里没标鬼，只是为了看清第 7 条。）',
  freeZh: '驱走后：雾散了，脸看清了，眼睛闭上，脸色回暖',
  pair: 'taken'
};

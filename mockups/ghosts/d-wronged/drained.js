// THE DRAINED: wronged-soul direction, sample 3 (money flowing out: the deposit that never comes back).
// A man who paid and paid until nothing was left of him. Skull-thin, teeth bared, gold glints for eyes;
// coins still leak out of him. In the margin they drip from a crack in the bottom of his frame.
// Drawn in code (SVG) on wronged-kit.js. Not a leech: the owner dislikes it, so this species is a person.
window.Drained = (() => {
  const K = window.WK, INK = K.INK;
  const PAL = {
    rest: { L1: '#e8e6b4', L2: '#a6a886', L3: '#5a5670', bridge: '#2a2340', socket: INK, lip: '#6e5c6c', teeth: '#e3d8a6', teethD: '#9c9068', gum: '#3a1a2a',
      neckL: '#cfd3a4', coat: '#2c4a4e', coatL: '#406668', coatD: '#1b3034', shirt: '#bdb894', collar: '#d6d0ac', tie: '#8a6a24', tieL: '#b08a34', hair: '#2a2430' },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', socket: '#8e7d8f', lip: '#b08a8a', teeth: '#e3d8a6', teethD: '#9c9068', gum: '#3a1a2a',
      neckL: '#efdcbc', coat: '#406668', coatL: '#5a8486', coatD: '#2c4a4e', shirt: '#e2dac0', collar: '#f1ead2', tie: '#a8843a', tieL: '#c8a450', hair: '#3a3040' }
  };
  // skull-thin: pinched temples, the cheekbones stick out, then the face falls in to a narrow chin
  const HEAD = 'M200,62 C244,62 272,92 275,136 C277,160 271,176 268,192 C276,202 279,220 274,238 C266,264 254,292 240,314 C228,332 214,340 200,340 C186,340 172,332 160,314 C146,292 134,264 126,238 C121,220 124,202 132,192 C129,176 123,160 125,136 C128,92 156,62 200,62 Z';
  // after the exorcism the face fills out again
  const HEADF = 'M200,62 C246,62 276,94 279,140 C281,170 278,196 274,222 C268,256 256,290 240,314 C228,332 214,340 200,340 C186,340 172,332 160,314 C144,290 132,256 126,222 C122,196 119,170 121,140 C124,94 154,62 200,62 Z';
  const NECK = 'M184,318 C184,346 180,370 174,394 L226,394 C220,370 216,346 216,318 Z';
  const BODY = 'M160,394 C126,400 92,416 76,448 C66,470 62,496 60,520 L340,520 C338,496 334,470 324,448 C308,416 274,400 240,394 Z';
  const MOUTH = 'M168,284 C182,276 218,276 232,284 C230,298 222,310 200,312 C178,310 170,298 168,284 Z';
  const EARL = 'M130,198 C114,190 104,208 108,228 C111,242 122,248 131,242 Z', EARR = 'M270,198 C286,190 296,208 292,228 C289,242 278,248 269,242 Z';

  // o: { id, k (stroke scale), p (glint scale), state: 'rest'|'free', small, tilt }
  function ghost(o) {
    const id = o.id, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const p = o.p || 1, { line, shape } = K.pen(o.k || 1), head = free ? HEADF : HEAD;
    let s = `<defs><clipPath id="${id}-head"><path d="${head}"/></clipPath><clipPath id="${id}-m"><path d="${MOUTH}"/></clipPath>${K.fade(id)}
      <filter id="${id}-pg" x="-3" y="-3" width="7" height="7"><feGaussianBlur stdDeviation="${(3.6 * p).toFixed(2)}"/></filter></defs>`;
    const rot = `<g transform="rotate(${o.tilt == null ? -3 : o.tilt} 200 322)">`;

    // ears stick out from the thin skull
    s += rot + shape(EARL, c.L2, 3) + shape(EARR, c.L2, 3);
    if (!small) s += line('M121,206 C115,214 115,226 122,234', c.L3, 1.8) + line('M279,206 C285,214 285,226 278,234', c.L3, 1.8);
    s += '</g>';

    // neck: thin, all tendon
    s += shape(NECK, c.L2, 3) + shape('M192,330 C192,354 189,376 185,394 L215,394 C211,376 208,354 208,330 Z', c.neckL);
    if (!small) {
      s += line('M188,328 C190,352 193,374 197,394', INK, 1.5) + line('M212,328 C210,352 207,374 203,394', INK, 1.5);
      s += shape('M195,354 C196,347 204,347 205,354 C205,361 195,361 195,354 Z', c.L1) + line('M195,356 C197,361 203,361 205,356', INK, 1.3);
    }

    // body: a jacket hanging off him, the collar gaping round his neck, a loosened tie
    s += `<g mask="url(#${id}-fm)">` + shape(BODY, c.coat, 3.4) +
      shape('M62,520 C64,496 69,478 76,464 C114,482 150,490 172,490 L228,490 C250,490 286,482 324,464 C331,478 336,496 338,520 Z', c.coatL) +
      line('M124,436 C134,464 138,494 136,520', INK, 1.8, 'opacity=".7"') + line('M276,436 C266,464 262,494 264,520', INK, 1.8, 'opacity=".7"') +
      shape('M168,396 L232,396 L216,468 L200,520 L184,468 Z', c.shirt, 2.6) +
      shape('M191,414 L209,414 L215,468 L200,486 L185,468 Z', c.tie, 2.2) + shape('M196,416 L203,416 L206,464 L200,474 Z', c.tieL) +
      shape('M192,402 L208,402 L211,416 L189,416 Z', c.tie, 2.2) +
      shape('M166,392 L194,400 L174,434 Z', c.collar, 2.4) + shape('M234,392 L206,400 L226,434 Z', c.collar, 2.4) +
      shape('M160,396 L192,452 L184,494 L146,430 Z', c.coatD, 2.6) + shape('M240,396 L208,452 L216,494 L254,430 Z', c.coatD, 2.6) +
      '</g>';

    // head: base in shadow, light rising from below in flat bands
    s += rot + shape(head, c.L3) + `<g clip-path="url(#${id}-head)">` + K.bands(c, [124, 196, 268]);
    if (!free) {
      // sunken temples
      s += shape('M124,138 C142,150 150,174 144,198 C136,190 127,170 124,138 Z', c.bridge);
      s += shape('M276,138 C258,150 250,174 256,198 C264,190 273,170 276,138 Z', c.bridge);
      // the cheekbones catch the light and the cheeks fall in below them
      s += shape('M126,230 C146,238 166,240 182,234 C170,250 144,250 126,240 Z', c.L1);
      s += shape('M274,230 C254,238 234,240 218,234 C230,250 256,250 274,240 Z', c.L1);
      s += shape('M134,248 C154,254 164,274 165,300 C165,316 158,322 152,312 C142,296 136,272 134,248 Z', c.bridge);
      s += shape('M266,248 C246,254 236,274 235,300 C235,316 242,322 248,312 C258,296 264,272 266,248 Z', c.bridge);
      s += shape('M186,318 C194,326 206,326 214,318 C212,330 188,330 186,318 Z', c.L2);
    } else {
      s += shape('M132,240 C144,256 150,278 152,298 C146,292 136,270 132,240 Z', c.L2) + shape('M268,240 C256,256 250,278 248,298 C254,292 264,270 268,240 Z', c.L2);
    }
    // eye sockets: huge and deep
    const so = free ? 'opacity=".35"' : '';
    s += shape('M134,198 C136,174 156,164 178,168 C192,172 197,188 195,204 C193,224 178,234 162,234 C145,234 134,220 134,198 Z', c.socket, 0, so);
    s += shape('M266,198 C264,174 244,164 222,168 C208,172 203,188 205,204 C207,224 222,234 238,234 C255,234 266,220 266,198 Z', c.socket, 0, so);
    // a long bony nose, its shadow thrown upward
    s += shape('M196,234 C194,212 192,190 190,172 C189,160 193,150 200,146 C207,150 211,160 210,172 C208,190 206,212 204,234 Z', c.bridge);
    s += shape('M190,246 C191,236 195,230 200,230 C205,230 209,236 210,246 C211,254 206,260 200,260 C194,260 189,254 190,246 Z', c.L1);
    s += line('M190,249 C186,256 189,262 194,261', INK, 2) + line('M210,249 C214,256 211,262 206,261', INK, 2);
    s += `<ellipse cx="195" cy="257" rx="2.8" ry="2" fill="${INK}"/><ellipse cx="205" cy="257" rx="2.8" ry="2" fill="${INK}"/>`;
    s += line('M188,264 C177,276 172,290 173,306', INK, free ? 1.8 : 2.4) + line('M212,264 C223,276 228,290 227,306', INK, free ? 1.8 : 2.4);
    if (!free) {
      // lips pulled back from long yellow teeth
      s += shape(MOUTH, c.gum) + `<g clip-path="url(#${id}-m)">`;
      s += shape('M160,270 L240,270 L240,294 C222,298 178,298 160,294 Z', c.teeth) + shape('M160,320 L240,320 L240,300 C222,298 178,298 160,300 Z', c.teeth);
      const ux = small ? [184, 200, 216] : [177, 185, 193, 200, 207, 215, 223], lx = small ? [192, 208] : [181, 189, 196, 204, 211, 219];
      ux.forEach(x => { s += line(`M${x},278 L${x},295`, c.teethD, small ? 2.2 : 1.5); });
      lx.forEach(x => { s += line(`M${x},300 L${x},314`, c.teethD, small ? 2.2 : 1.5); });
      s += line('M162,297 C182,300 218,300 238,297', c.gum, small ? 3.4 : 2.6) + '</g>';
      s += `<path d="${MOUTH}" fill="none" stroke="${INK}" stroke-width="${K.pen(o.k || 1).w(2.4)}" stroke-linejoin="round"/>`;
      s += line('M166,283 C180,274 220,274 234,283', c.lip, 2.6);
    } else {
      s += shape('M174,290 C186,284 196,286 200,287 C204,286 214,284 226,290 C214,292 206,291 200,292 C194,291 186,292 174,290 Z', c.lip);
      s += shape('M176,292 C186,298 194,300 200,300 C206,300 214,298 224,292 C214,294 206,294 200,294 C194,294 186,294 176,292 Z', '#d8b7a8');
      s += line('M174,291 C188,294 212,294 226,291', INK, 2.2);
    }
    // thin brows, raised in the middle
    s += line(free ? 'M140,178 C152,172 170,170 186,174' : 'M140,180 C152,174 170,166 186,162', c.hair, 3.4);
    s += line(free ? 'M260,178 C248,172 230,170 214,174' : 'M260,180 C248,174 230,166 214,162', c.hair, 3.4);
    s += '</g>';
    s += `<path d="${head}" fill="none" stroke="${INK}" stroke-width="${K.pen(o.k || 1).w(3.8)}"/>`;

    // a bald crown with a few long strands combed over it, wisps over the ears
    s += line('M140,120 C162,92 216,82 262,104', c.hair, 3.4) + line('M134,134 C160,106 222,96 270,120', c.hair, 3) + line('M152,102 C176,84 222,78 254,92', c.hair, 2.8);
    s += shape('M128,146 C120,168 122,190 133,202 C131,184 133,166 140,150 Z', c.hair, 2) + shape('M272,146 C280,168 278,190 267,202 C269,184 267,166 260,150 Z', c.hair, 2);
    if (!free) s += line('M270,122 C286,154 284,196 292,236 C296,256 292,270 296,286', c.hair, 2.2);
    if (!small) s += line('M164,76 C184,68 216,68 236,76', '#4a425a', 2, 'opacity=".7"');

    if (!free) {
      // gold glints for eyes
      s += `<circle cx="164" cy="203" r="${(9.5 * p).toFixed(2)}" fill="#ffcf3a" opacity=".5" filter="url(#${id}-pg)"/>`;
      s += `<circle cx="236" cy="202" r="${(9 * p).toFixed(2)}" fill="#ffcf3a" opacity=".5" filter="url(#${id}-pg)"/>`;
      s += `<circle cx="164" cy="203" r="${(3.8 * p).toFixed(2)}" fill="#fff2b8"/><circle cx="236" cy="202" r="${(3.4 * p).toFixed(2)}" fill="#fff2b8"/>`;
    } else {
      s += shape('M140,202 C150,212 174,214 188,202 C176,218 150,218 140,202 Z', c.L2) + shape('M212,202 C226,214 250,212 260,202 C250,218 224,218 212,202 Z', c.L2);
      s += line('M141,203 C152,212 174,212 187,203', INK, 2.4) + line('M213,203 C226,212 248,212 259,203', INK, 2.4);
    }
    s += '</g>';
    return s;
  }

  // the margin marker: coins drip out of a crack in the bottom of the frame
  function portrait(o) {
    const free = o.state === 'free';
    // the crack sits low on the right of the frame; the coins fall clear of the label
    let front = `<path d="M66,65.5 L70.5,68 L69,71.5 L73.5,74" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (!free) front += K.coin(76, 79.5, 4.8, .55, -18, 1.3) + K.coin(80.5, 88.5, 4.6, .22, 70, 1.3) + K.coin(78.5, 97, 4.8, .8, 12, 1.3);
    else front = `<path d="M66,65.5 L70.5,68 L69,71.5" fill="none" stroke="#7a5a20" stroke-width="1.2" stroke-linecap="round"/>`;
    return K.portrait({ id: o.id, w: o.w, free, label: 'STRONG', vbH: free ? 102 : 113, labelY: free ? 101 : 112,
      face: ghost({ id: o.id + 'g', k: 2.6, p: 2.1, state: o.state, small: true }), front });
  }

  // the big drawing: coins tumble from where his body fades and pile up on the deposit figure
  function hero(o) {
    const shadow = `<g transform="rotate(-3 200 322)"><path d="${HEAD}"/><path d="${EARL}"/><path d="${EARR}"/></g><path d="${NECK}"/><path d="${BODY}"/>`;
    const fall = [[246, 424, 7, .6, -20], [258, 446, 7, .22, 74], [244, 466, 7.2, .86, 12], [260, 484, 7, .34, -40], [226, 448, 6.4, .3, 30], [238, 486, 6.6, .7, -8]];
    const pile = [[236, 506, 8.4, .32, -2], [254, 504, 8.4, .3, 4], [272, 507, 8.4, .34, -6], [290, 505, 8, .3, 3], [246, 497, 8, .3, 8], [264, 496, 8, .32, -4], [282, 498, 7.6, .3, 6], [256, 489, 7.6, .3, 2], [273, 489, 7.4, .32, -3]];
    const mid = fall.map(a => K.coin(...a, 1.8)).join('');
    const fore = pile.map(a => K.coin(...a, 1.8)).join('') +
      `<text x="310" y="524" transform="rotate(-1.4 310 524)" font-family="Libre Caslon Text, Georgia, serif" font-weight="700" font-size="13" fill="${INK}">$4,300</text>`;
    return K.hero({ id: 'dr', w: o.w, h: o.h, ghost: ghost({ id: 'dh', k: 1.1, p: 1 }), shadow, shadowDx: 74, mid, fore, sigX: 30,
      lines: ['M178,513 L224,512', 'M372,509 L420,508', 'M178,526 L216,525', 'M372,522 L420,521'] });
  }

  return { ghost, portrait, hero, vbH: 113 };
})();

window.WRONGED.drained = {
  mod: () => window.Drained, title: 'THE DRAINED', sample: 3, zh: '被榨干的人',
  trap: 'MONEY FLOWING OUT', trapZh: '陷阱类型：钱往外流（押金不退、高额滞纳金、各种收费）',
  lines: [
    ['He paid and paid until there was nothing left of him.', '他一直在付钱，付到自己什么都不剩。'],
    ['Hollow cheeks, bared teeth, and a glint of gold where his eyes should be.', '两颊凹陷，牙齿露在外面，眼睛的位置只剩两点金光。'],
    ['Coins still leak out of him, onto the deposit he will never get back.', '硬币还在从他身上往下漏，落在那笔永远拿不回来的押金上。']
  ],
  clauses: [
    { n: '3', h: 'RENT', t: 'Monthly rent is $2,150, due on the first (1st) day of each month. Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.' },
    { n: '4', h: 'SECURITY DEPOSIT', pre: 'Tenant shall pay a Security Deposit of $4,300. ', u: 'Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.', mark: true },
    { n: '5', h: 'REPAIRS', t: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.' }
  ],
  note: '页边的标记：画框底部裂了一道缝，硬币一枚一枚漏出来。（第 3、5 条在这张图里没标鬼，只是为了看清第 4 条。）',
  freeZh: '驱走后：硬币不再往外漏，脸颊长回来了，眼睛闭上，脸色回暖',
  pair: 'silenced'
};

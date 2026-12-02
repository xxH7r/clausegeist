// THE SILENCED: wronged-soul direction, sample 1 (dispute trap: arbitration, no jury, no class action).
// A man who signed away his day in court; his mouth is sewn shut, and the needle is his own pen nib.
// All drawn in code (SVG). Lit from below, as if by the contract he rises out of.
window.Silenced = (() => {
  const INK = '#16110f';
  const PAL = {
    rest: { L1: '#e3edbd', L2: '#9fae90', L3: '#575072', bridge: '#2a2140', lipU: '#66526f', lipL: '#b09ca6', neckL: '#cbd9a8',
      card: '#53417a', cardL: '#77649f', shirt: '#bfb99c', collar: '#d9d2b4', hair: '#1a1322', hairHi: '#4a4062', socket: INK },
    free: { L1: '#f6e9cf', L2: '#d4be9e', L3: '#8e7d8f', bridge: '#75657c', lipU: '#a07f86', lipL: '#d8b7a8', neckL: '#efdcbc',
      card: '#6a5590', cardL: '#8a76b0', shirt: '#e2dac0', collar: '#f1ead2', hair: '#2a2030', hairHi: '#6a5a78', socket: '#8e7d8f' }
  };
  const HEAD = 'M200,58 C252,58 284,92 288,140 C291,170 286,190 283,210 C280,232 272,250 268,268 C262,292 248,316 228,330 C218,337 182,337 172,330 C152,316 138,292 132,268 C128,250 120,232 117,210 C114,190 109,170 112,140 C116,92 148,58 200,58 Z';
  const BACKHAIR = 'M200,44 C270,42 314,98 314,170 C314,250 306,310 316,378 L298,366 L288,384 L276,362 L262,376 L258,330 L142,330 L138,376 L124,362 L112,384 L102,366 L84,378 C94,310 86,250 86,170 C86,98 130,42 200,44 Z';
  const FRONTHAIR = 'M200,50 C262,50 300,96 302,156 C304,206 298,262 292,322 L286,346 L280,326 L276,350 L270,320 C272,276 276,232 272,190 C268,150 256,118 236,104 C224,98 212,100 204,112 L200,120 L196,112 C188,100 176,98 164,104 C144,118 132,150 128,190 C124,232 128,276 130,320 L124,350 L120,326 L114,346 L108,322 C102,262 96,206 98,156 C100,96 138,50 200,50 Z';
  const BODY = 'M152,398 C118,402 78,418 60,452 C50,474 46,500 44,520 L356,520 C354,500 350,474 340,452 C322,418 282,402 248,398 Z';
  const NECK = 'M172,316 C171,346 164,378 152,404 L248,404 C236,378 229,346 228,316 Z';

  // o: { id, k (stroke scale), p (pupil scale), state: 'rest'|'free', small, nib }
  function ghost(o) {
    const id = o.id, k = o.k || 1, p = o.p || 1, st = o.state || 'rest', c = PAL[st], free = st === 'free', small = !!o.small;
    const w = v => (v * k).toFixed(2);
    const line = (d, col, sw, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w(sw)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
    let s = `<defs>
      <clipPath id="${id}-head"><path d="${HEAD}"/></clipPath>
      <linearGradient id="${id}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="${id}-fm" maskUnits="userSpaceOnUse" x="0" y="380" width="400" height="140"><rect x="0" y="380" width="400" height="140" fill="url(#${id}-fade)"/></mask>
      <filter id="${id}-pg" x="-3" y="-3" width="7" height="7"><feGaussianBlur stdDeviation="${(3.2 * p).toFixed(2)}"/></filter>
    </defs>`;

    const tilt = o.tilt == null ? -5 : o.tilt, rot = `<g transform="rotate(${tilt} 200 322)">`;
    // hair behind the head
    s += rot + `<path d="${BACKHAIR}" fill="${c.hair}" stroke="${INK}" stroke-width="${w(3)}" stroke-linejoin="round"/></g>`;
    // neck, lit from below
    s += `<path d="${NECK}" fill="${c.L2}" stroke="${INK}" stroke-width="${w(3)}"/>`;
    s += `<path d="M186,326 C186,354 182,380 176,404 L224,404 C218,380 214,354 214,326 Z" fill="${c.neckL}"/>`;
    s += line('M181,332 C183,360 187,384 195,404', INK, 1.8) + line('M219,332 C217,360 213,384 205,404', INK, 1.8);
    // body: an ordinary cardigan and shirt, fading into ghost matter
    s += `<g mask="url(#${id}-fm)">
      <path d="${BODY}" fill="${c.card}" stroke="${INK}" stroke-width="${w(3.4)}"/>
      <path d="M46,520 C48,494 53,476 60,462 C100,480 140,488 168,488 L232,488 C260,488 300,480 340,462 C347,476 352,494 354,520 Z" fill="${c.cardL}"/>
      ${line('M120,432 C130,462 134,492 132,520', INK, 1.8, 'opacity=".7"')}${line('M280,432 C270,462 266,492 268,520', INK, 1.8, 'opacity=".7"')}
      <path d="M166,400 L234,400 L216,468 L200,520 L184,468 Z" fill="${c.shirt}" stroke="${INK}" stroke-width="${w(2.6)}" stroke-linejoin="round"/>
      <path d="M170,398 L199,406 L182,436 Z" fill="${c.collar}" stroke="${INK}" stroke-width="${w(2.4)}" stroke-linejoin="round"/>
      <path d="M230,398 L201,406 L218,436 Z" fill="${c.collar}" stroke="${INK}" stroke-width="${w(2.4)}" stroke-linejoin="round"/>
      <circle cx="176" cy="478" r="4.2" fill="${c.cardL}" stroke="${INK}" stroke-width="${w(1.8)}"/>
      <circle cx="174" cy="506" r="4.2" fill="${c.cardL}" stroke="${INK}" stroke-width="${w(1.8)}"/>
    </g>`;

    // head: base in shadow, light rising from below in flat bands
    s += rot + `<path d="${HEAD}" fill="${c.L3}"/>`;
    s += `<g clip-path="url(#${id}-head)">`;
    s += `<path d="M80,40 L320,40 L320,126 C280,134 240,124 200,130 C160,124 120,134 80,126 Z" fill="${c.bridge}" opacity=".75"/>`;
    s += `<path d="M80,190 C118,181 148,191 172,186 C188,182 212,182 228,186 C252,191 282,181 320,190 L320,360 L80,360 Z" fill="${c.L2}"/>`;
    s += `<path d="M80,262 C118,251 150,263 176,256 C190,252 210,252 224,256 C250,263 282,251 320,262 L320,360 L80,360 Z" fill="${c.L1}"/>`;
    // hollow cheeks
    s += `<path d="M118,222 C134,238 144,262 148,290 C150,306 144,316 136,306 C126,290 120,254 118,222 Z" fill="${c.L3}"/>`;
    s += `<path d="M282,222 C266,238 256,262 252,290 C250,306 256,316 264,306 C274,290 280,254 282,222 Z" fill="${c.L3}"/>`;
    // light catching the underside of the cheekbones
    s += `<path d="M128,216 C142,230 162,234 178,226 C166,240 142,240 128,226 Z" fill="${c.L1}"/>`;
    s += `<path d="M272,216 C258,230 238,234 222,226 C234,240 258,240 272,226 Z" fill="${c.L1}"/>`;
    // the nose throws its shadow upward
    s += `<path d="M195,228 C193,208 190,190 187,172 C185,158 191,146 200,142 C209,146 215,158 213,172 C210,190 207,208 205,228 Z" fill="${c.bridge}"/>`;
    // eye sockets (the right one a little bigger)
    s += `<path d="M134,190 C138,174 158,168 176,172 C186,175 190,186 188,198 C186,210 176,218 162,218 C146,218 134,206 134,190 Z" fill="${c.socket}"/>`;
    s += `<path d="M266,188 C262,172 242,166 224,170 C212,173 208,186 210,198 C212,212 224,220 240,220 C256,220 268,206 266,188 Z" fill="${c.socket}"/>`;
    if (!free) {
      s += line('M141,209 C152,219 172,219 184,205', c.L1, 2.6) + line('M214,206 C226,221 248,222 262,208', c.L1, 2.6);
      s += line('M142,226 C154,233 170,233 182,224', c.L3, 2) + line('M218,226 C232,234 250,234 262,224', c.L3, 2);
    } else {
      s += `<path d="M136,196 C146,206 172,208 186,196 C174,212 148,212 136,196 Z" fill="${c.L2}"/>`;
      s += `<path d="M212,196 C224,208 250,208 264,196 C252,214 226,214 212,196 Z" fill="${c.L2}"/>`;
      s += line('M138,197 C150,207 172,207 185,197', INK, 2.4) + line('M213,197 C226,208 250,208 263,197', INK, 2.4);
    }
    // nose
    s += `<path d="M186,240 C188,232 194,228 200,228 C206,228 212,232 214,240 C216,248 210,254 200,254 C190,254 184,248 186,240 Z" fill="${c.L1}"/>`;
    s += line('M186,243 C182,250 186,256 192,255', INK, 2) + line('M214,243 C218,250 214,256 208,255', INK, 2);
    s += `<ellipse cx="193" cy="251" rx="3.2" ry="2.2" fill="${INK}"/><ellipse cx="207" cy="251" rx="3.2" ry="2.2" fill="${INK}"/>`;
    s += line('M183,254 C172,268 168,280 170,292', INK, 2.4) + line('M217,254 C228,268 232,280 230,292', INK, 2.4);
    // mouth
    s += `<path d="M168,290 C180,284 190,286 200,287 C210,286 220,284 232,290 C220,292 210,291 200,292 C190,291 180,292 168,290 Z" fill="${c.lipU}"/>`;
    s += `<path d="M170,292 C182,298 192,301 200,301 C208,301 218,298 230,292 C218,294 208,294 200,294 C192,294 182,294 170,292 Z" fill="${c.lipL}"/>`;
    if (!free) {
      s += line('M168,291 C176,289 184,293 192,290 C196,292 204,292 208,290 C216,293 224,289 232,291', INK, 2.6);
      const xs = small ? [181, 200, 219] : [176, 188, 200, 212, 224], hw = small ? 7 : 5, y0 = small ? 279 : 281, y1 = small ? 304 : 301;
      xs.forEach(x => {
        s += `<circle cx="${x - hw}" cy="${y0}" r="2.6" fill="#7a2a3a" opacity=".5"/><circle cx="${x + hw}" cy="${y1}" r="2.6" fill="#7a2a3a" opacity=".5"/>`;
        s += line(`M${x - hw},${y0} L${x + hw},${y1}`, INK, 4.4) + line(`M${x + hw},${y0} L${x - hw},${y1}`, INK, 4.4);
        s += line(`M${x - hw},${y0} L${x + hw},${y1}`, '#a8192c', 2.4) + line(`M${x + hw},${y0} L${x - hw},${y1}`, '#a8192c', 2.4);
      });
    } else {
      s += line('M170,291 C184,294 216,294 230,291', INK, 2.2);
      [176, 188, 200, 212, 224].forEach(x => { s += `<circle cx="${x - 5}" cy="282" r="1.3" fill="${INK}" opacity=".55"/><circle cx="${x + 5}" cy="300" r="1.3" fill="${INK}" opacity=".55"/>`; });
    }
    s += line('M188,311 C195,315 205,315 212,311', c.L2, 2.2);
    s += `</g>`;
    s += `<path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="${w(3.8)}"/>`;

    // hair in front: lank, centre-parted, a few strands across the face
    s += `<path d="${FRONTHAIR}" fill="${c.hair}" stroke="${INK}" stroke-width="${w(2.4)}" stroke-linejoin="round"/>`;
    if (!small) {
      s += line('M200,120 C198,140 192,160 186,176', c.hair, 2) + line('M236,104 C246,126 252,150 254,176', c.hair, 2) + line('M164,104 C154,126 148,150 146,178', c.hair, 2);
    }
    s += line('M118,296 C116,318 117,334 121,346', c.hairHi, 2.2) + line('M282,296 C284,318 283,334 279,346', c.hairHi, 2.2);
    s += line('M110,300 C108,320 110,334 113,342', c.hairHi, 1.6) + line('M290,300 C292,320 290,334 287,342', c.hairHi, 1.6);

    if (!free) {
      // pinpoint pupils, slightly mismatched
      s += `<circle cx="160" cy="199" r="${(9 * p).toFixed(2)}" fill="#c6f04a" opacity=".32" filter="url(#${id}-pg)"/>`;
      s += `<circle cx="237" cy="198" r="${(8 * p).toFixed(2)}" fill="#c6f04a" opacity=".32" filter="url(#${id}-pg)"/>`;
      s += `<circle cx="160" cy="199" r="${(4 * p).toFixed(2)}" fill="#f8fad8"/><circle cx="237" cy="198" r="${(3.1 * p).toFixed(2)}" fill="#f8fad8"/>`;
      // ink tears: contract ink running out of the sockets
      s += `<path d="M147,214 C146,232 143,250 145,268 C146,274 150,274 150,268 C151,250 153,232 154,216 Z" fill="${INK}" opacity=".88"/>`;
      if (!small) s += `<path d="M244,219 C246,240 248,262 252,284 C253,290 257,289 257,283 C255,262 252,240 250,218 Z" fill="${INK}" opacity=".88"/>`;
      if (!small) s += `<circle cx="147.5" cy="276" r="2.6" fill="${INK}" opacity=".88"/>`;
      if (o.nib !== false) {
        // the needle is his own pen nib, still hanging on the thread
        s += line('M229,301 C236,312 239,326 236,346', INK, 3.2) + line('M229,301 C236,312 239,326 236,346', '#a8192c', 1.6);
        s += `<path d="M229,348 C229,343 243,343 243,348 L241,362 L236,381 L231,362 Z" fill="#c4ad62" stroke="${INK}" stroke-width="${w(1.8)}" stroke-linejoin="round"/>`;
        s += `<path d="M232,350 L234,362" stroke="#efe0a0" stroke-width="1.2" stroke-linecap="round"/>`;
        s += line('M236,358 L236,378', INK, 1.2) + `<circle cx="236" cy="356" r="1.7" fill="${INK}"/>`;
      }
    }
    s += `</g>`;
    return s;
  }

  // the margin marker: a small portrait in a frame, 116 x 94
  function portrait(o) {
    const id = o.id, st = o.state || 'rest', free = st === 'free';
    const bg = free ? ['#a08fbf', '#6a569a', '#3a2766'] : ['#6c8a3c', '#2e1b4c', '#140926'];
    return `<svg viewBox="0 0 116 94" width="${o.w || 116}" height="${o.h || 94}" style="display:block;overflow:visible">
      <defs><clipPath id="${id}-ov"><ellipse cx="58" cy="39" rx="23" ry="30"/></clipPath>
      <radialGradient id="${id}-bg" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".5" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></radialGradient></defs>
      <ellipse cx="58" cy="39" rx="23" ry="30" fill="url(#${id}-bg)"/>
      <g clip-path="url(#${id}-ov)"><g transform="translate(18,0) scale(.2)">${ghost({ id: id + 'g', k: 2.6, p: 2.3, state: st, small: true, nib: false })}</g></g>
      <ellipse cx="58" cy="39" rx="26.5" ry="33.5" fill="none" stroke="${INK}" stroke-width="8.5"/>
      <ellipse cx="58" cy="39" rx="26.5" ry="33.5" fill="none" stroke="#b4862e" stroke-width="5.4"/>
      <path d="M36,57 A26.5,33.5 0 0 0 80,57" fill="none" stroke="#e9c75c" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="58" cy="3.5" r="3.4" fill="#b4862e" stroke="${INK}" stroke-width="1.6"/>
      <text x="58" y="90" text-anchor="middle" font-family="Bangers" font-size="13" letter-spacing="1.2" fill="${free ? '#3d6b12' : '#cf2430'}">${free ? 'EXORCISED' : 'STRONG'}</text>
    </svg>`;
  }

  // the big drawing: the room, his huge shadow thrown up the wall, the contract glowing below him
  function hero(o) {
    const g = 'translate(45,26) scale(.9)';
    return `<svg viewBox="0 0 450 538" width="${o.w}" height="${o.h}" style="display:block">
      <defs>
        <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140826"/><stop offset=".62" stop-color="#2d1753"/><stop offset="1" stop-color="#4b2a85"/></linearGradient>
        <radialGradient id="hgl" cx=".5" cy="1.04" r=".66"><stop offset="0" stop-color="#d8f27a" stop-opacity=".6"/><stop offset=".45" stop-color="#8fd14f" stop-opacity=".16"/><stop offset="1" stop-color="#8fd14f" stop-opacity="0"/></radialGradient>
        <filter id="hglow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#c6f04a" flood-opacity=".25"/></filter>
      </defs>
      <rect width="450" height="538" fill="url(#hw)"/>
      <g transform="translate(78,0) translate(225,538) scale(1.32) translate(-225,-538) ${g} rotate(-5 200 322)" fill="#08020f" opacity=".8">
        <path d="${BACKHAIR}"/><path d="${HEAD}"/><path d="${NECK}"/><path d="${BODY}"/>
      </g>
      <rect width="450" height="538" fill="url(#hgl)"/>
      <g transform="${g}" filter="url(#hglow)">${ghost({ id: 'h', k: 1.1, p: 1 })}</g>
      <g fill="none" stroke="#e4f6b4" stroke-linecap="round" opacity=".32">
        <path d="M118,508 C110,488 122,470 112,448" stroke-width="5"/><path d="M332,508 C342,486 330,468 340,446" stroke-width="5"/>
        <path d="M168,510 C164,496 172,486 168,474" stroke-width="3.5"/><path d="M286,510 C290,494 282,484 288,470" stroke-width="3.5"/>
      </g>
      <path d="M-12,506 L462,494 L470,560 L-20,560 Z" fill="#eef3c6" stroke="#16110f" stroke-width="3"/>
      <g stroke="#b7b98f" stroke-width="3" stroke-linecap="round">
        <path d="M40,515 L250,510"/><path d="M270,510 L410,506"/><path d="M40,528 L200,524"/><path d="M222,523 L270,522"/>
      </g>
      <path d="M296,528 L410,525" stroke="#16110f" stroke-width="1.6"/>
      <path d="M282,516 L292,526 M292,516 L282,526" stroke="#16110f" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M304,524 C310,510 316,512 314,522 C312,530 322,512 328,516 C333,520 326,528 334,522 C342,514 346,522 356,518 C364,515 370,520 380,516" fill="none" stroke="#2a3a8c" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  return { ghost, portrait, hero };
})();

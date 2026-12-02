// Shared parts for the wronged-soul samples (from sample 3 on): pens, light bands, coins,
// the framed margin portrait and the big "look" drawing. Samples 1-2 (silenced.js, chained.js)
// predate this kit and carry their own copies of the same shapes.
// Ghost drawings use a 400 x 520 space, head centred on x = 200, lit from below.
window.WK = (() => {
  const INK = '#16110f';
  const LEVEL = { STRONG: '#cf2430', MEDIUM: '#d9661c', WEAK: '#8a7f22', EXORCISED: '#3d6b12' };

  function pen(k = 1) {
    const w = v => (v * k).toFixed(2);
    return {
      w,
      line: (d, col, sw, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w(sw)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`,
      shape: (d, col, sw = 0, extra = '') => `<path d="${d}" fill="${col}"${sw ? ` stroke="${INK}" stroke-width="${w(sw)}" stroke-linejoin="round"` : ''} ${extra}/>`
    };
  }

  // the mask that turns the lower body into ghost matter
  const fade = id => `<linearGradient id="${id}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="${id}-fm" maskUnits="userSpaceOnUse" x="0" y="300" width="400" height="220"><rect x="0" y="300" width="400" height="80" fill="#fff"/><rect x="0" y="380" width="400" height="140" fill="url(#${id}-fade)"/></mask>`;

  // flat light bands rising from below, drawn inside the head clip. ys = [bottom of the top shadow, top of L2, top of L1]
  function bands(c, ys = [130, 194, 264]) {
    const [a, b, d] = ys;
    return `<path d="M50,0 L350,0 L350,${a} C300,${a + 8} 240,${a - 2} 200,${a + 4} C160,${a - 2} 100,${a + 8} 50,${a} Z" fill="${c.bridge}" opacity=".72"/>` +
      `<path d="M50,${b} C110,${b - 9} 148,${b + 1} 172,${b - 4} C188,${b - 8} 212,${b - 8} 228,${b - 4} C252,${b + 1} 290,${b - 9} 350,${b} L350,420 L50,420 Z" fill="${c.L2}"/>` +
      `<path d="M50,${d} C110,${d - 11} 150,${d + 1} 176,${d - 6} C190,${d - 10} 210,${d - 10} 224,${d - 6} C250,${d + 1} 290,${d - 11} 350,${d} L350,420 L50,420 Z" fill="${c.L1}"/>`;
  }

  // a coin. s = how round it looks (1 face-on, about .2 edge-on), a = tilt in degrees
  function coin(x, y, r, s, a, sw = 1.4) {
    const ry = Math.max(r * s, r * .24), t = `transform="translate(${x} ${y}) rotate(${a})"`;
    if (s < .3) {
      return `<g ${t}><rect x="${-r}" y="${-ry}" width="${2 * r}" height="${2 * ry}" rx="${ry}" fill="#b98a22" stroke="${INK}" stroke-width="${sw}"/>` +
        `<path d="M${-r * .7},${-ry * .25} L${r * .7},${-ry * .25}" stroke="#ffe9a0" stroke-width="${sw * .7}" stroke-linecap="round"/></g>`;
    }
    const th = r * .22 * (1 - s) + r * .08;
    return `<g ${t}><ellipse cy="${th.toFixed(2)}" rx="${r}" ry="${ry}" fill="#9a6d16" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse rx="${r}" ry="${ry}" fill="#e2b43c" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse rx="${(r * .66).toFixed(2)}" ry="${(ry * .66).toFixed(2)}" fill="none" stroke="#a67a1c" stroke-width="${sw * .75}"/>` +
      `<path d="M${(-r * .62).toFixed(2)},${(-ry * .5).toFixed(2)} A${r * .9},${ry * .9} 0 0 1 ${(r * .3).toFixed(2)},${(-ry * .84).toFixed(2)}" fill="none" stroke="#fff0b0" stroke-width="${sw * .8}" stroke-linecap="round"/></g>`;
  }

  // the margin marker: a small framed portrait. o: { id, face, faceT, ring {cx,cy,rx,ry}, back, front, nail, label, labelY, vbH, w, free }
  function portrait(o) {
    const r = o.ring || { cx: 58, cy: 39, rx: 26.5, ry: 33.5 }, free = !!o.free, id = o.id;
    const bg = free ? ['#a08fbf', '#6a569a', '#3a2766'] : ['#6c8a3c', '#2e1b4c', '#140926'];
    const vbH = o.vbH || 102, W = o.w || 116, H = (vbH * W / 116).toFixed(1);
    const ix = r.rx - 3.5, iy = r.ry - 3.5, hx = r.rx * .83, hy = r.ry * .54;
    const lab = free ? 'EXORCISED' : o.label;
    const nail = o.nail === false ? '' : `<circle cx="${r.cx}" cy="${r.cy - r.ry - 2}" r="3.4" fill="#b4862e" stroke="${INK}" stroke-width="1.6"/>`;
    return `<svg viewBox="0 0 116 ${vbH}" width="${W}" height="${H}" style="display:block;overflow:visible">
      <defs><clipPath id="${id}-ov"><ellipse cx="${r.cx}" cy="${r.cy}" rx="${ix}" ry="${iy}"/></clipPath>
      <radialGradient id="${id}-bg" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".5" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></radialGradient></defs>
      ${o.back || ''}
      <ellipse cx="${r.cx}" cy="${r.cy}" rx="${ix}" ry="${iy}" fill="url(#${id}-bg)"/>
      <g clip-path="url(#${id}-ov)"><g transform="${o.faceT || 'translate(18,1) scale(.2)'}">${o.face}</g></g>
      <ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${INK}" stroke-width="8.5"/>
      <ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="#b4862e" stroke-width="5.4"/>
      <path d="M${(r.cx - hx).toFixed(2)},${(r.cy + hy).toFixed(2)} A${r.rx},${r.ry} 0 0 0 ${(r.cx + hx).toFixed(2)},${(r.cy + hy).toFixed(2)}" fill="none" stroke="#e9c75c" stroke-width="1.6" stroke-linecap="round"/>
      ${nail}${o.front || ''}
      <text x="58" y="${o.labelY || vbH - 1}" text-anchor="middle" font-family="Bangers" font-size="13" letter-spacing="1.2" fill="${LEVEL[lab]}">${lab}</text>
    </svg>`;
  }

  // the big drawing: the room, the ghost's huge shadow on the wall, the contract glowing below.
  // o: { id, w, h, ghost, shadow, shadowDx, wall, wallTop, mid, fore, sigX, lines, wisps }
  function hero(o) {
    const g = 'translate(45,26) scale(.9)', id = o.id, sx = o.sigX == null ? 282 : o.sigX;
    const lines = o.lines || ['M40,515 L250,510', 'M270,510 L410,506', 'M40,528 L200,524', 'M222,523 L270,522'];
    const wisps = o.wisps || [['M118,508 C110,488 122,470 112,448', 5], ['M332,508 C342,486 330,468 340,446', 5], ['M168,510 C164,496 172,486 168,474', 3.5], ['M286,510 C290,494 282,484 288,470', 3.5]];
    return `<svg viewBox="0 0 450 538" width="${o.w}" height="${o.h}" style="display:block">
      <defs>
        <linearGradient id="${id}-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140826"/><stop offset=".62" stop-color="#2d1753"/><stop offset="1" stop-color="#4b2a85"/></linearGradient>
        <radialGradient id="${id}-gl" cx=".5" cy="1.04" r=".66"><stop offset="0" stop-color="#d8f27a" stop-opacity=".6"/><stop offset=".45" stop-color="#8fd14f" stop-opacity=".16"/><stop offset="1" stop-color="#8fd14f" stop-opacity="0"/></radialGradient>
        <filter id="${id}-glow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#c6f04a" flood-opacity=".25"/></filter>
      </defs>
      <rect width="450" height="538" fill="url(#${id}-w)"/>
      ${o.wall || ''}
      <g transform="translate(${o.shadowDx == null ? 70 : o.shadowDx},0) translate(225,538) scale(1.32) translate(-225,-538) ${g}" fill="#08020f" opacity=".8">${o.shadow}</g>
      <rect width="450" height="538" fill="url(#${id}-gl)"/>
      ${o.wallTop || ''}
      <g transform="${g}" filter="url(#${id}-glow)">${o.ghost}</g>
      ${o.mid || ''}
      <g fill="none" stroke="#e4f6b4" stroke-linecap="round" opacity=".32">${wisps.map(([d, sw]) => `<path d="${d}" stroke-width="${sw}"/>`).join('')}</g>
      <path d="M-12,506 L462,494 L470,560 L-20,560 Z" fill="#eef3c6" stroke="${INK}" stroke-width="3"/>
      <g stroke="#b7b98f" stroke-width="3" stroke-linecap="round">${lines.map(d => `<path d="${d}"/>`).join('')}</g>
      <path d="M${sx + 14},528 L${sx + 128},525" stroke="${INK}" stroke-width="1.6"/>
      <path d="M${sx},516 L${sx + 10},526 M${sx + 10},516 L${sx},526" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <g transform="translate(${sx - 282} 0)"><path d="M304,524 C310,510 316,512 314,522 C312,530 322,512 328,516 C333,520 326,528 334,522 C342,514 346,522 356,518 C364,515 370,520 380,516" fill="none" stroke="#2a3a8c" stroke-width="2" stroke-linecap="round"/></g>
      ${o.fore || ''}
    </svg>`;
  }

  return { INK, LEVEL, pen, fade, bands, coin, portrait, hero };
})();

// The sample sheets register themselves here; sheet-d.html?g=<key> draws one of them.
window.WRONGED = window.WRONGED || {};

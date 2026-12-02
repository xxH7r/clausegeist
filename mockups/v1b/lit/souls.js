// Margin portraits for the lights-on page: every flagged clause gets the wronged-soul portrait of its trap type
// (one species per trap type, drawn in mockups/ghosts/d-wronged/). Replaces the torn slit with an eye (marker.js).
// Load after the d-wronged scripts and before lit.js.
// Per species: the portrait module, its name, where its frame centre sits in the 116-wide drawing (cy, used to line it up
// with the clause and to aim the balloon tail), how far the drawing reaches above that centre (up), and where the strength
// tag goes below the drawing (tag).
window.Souls = (() => {
  const SPECIES = {
    lock: { mod: () => window.Chained, name: 'THE CHAINED', cy: 39, up: 42, tag: 92 },
    money: { mod: () => window.Drained, name: 'THE DRAINED', cy: 39, up: 39, tag: 104 },
    rules: { mod: () => window.Rewritten, name: 'THE REWRITTEN', cy: 39, up: 39, tag: 80 },
    risk: { mod: () => window.Crushed, name: 'THE CRUSHED', cy: 56, up: 56, tag: 88, freeCy: 39 },
    rights: { mod: () => window.Taken, name: 'THE TAKEN', cy: 39, up: 39, tag: 80 },
    dispute: { mod: () => window.Silenced, name: 'THE SILENCED', cy: 39, up: 39, tag: 80 },
    deadline: { mod: () => window.RunOut, name: 'THE EXPIRED', cy: 34, up: 34, tag: 110 },
    vague: { mod: () => window.Fogged, name: 'THE FOGGED', cy: 39, up: 39, tag: 84 }
  };
  const TAG_H = 14;
  let uid = 0;
  const sp = g => SPECIES[g.trap] || SPECIES.money;

  // the portrait as an SVG string; free = exorcised. The drawing's own strength label is hidden by CSS (the page has its own tag).
  const svg = (g, free) => sp(g).mod().portrait({ id: 'soul' + g.n + '-' + (++uid), state: free ? 'free' : 'rest' });

  function create(g) {
    const s = sp(g), el = document.createElement('span');
    el.className = 'soul'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = svg(g, false);
    return { g, soul: el, caught: false, cx: 58, cy: s.cy, up: s.up, down: s.tag + TAG_H - s.cy, tag: s.tag, h: s.tag + TAG_H, tipX: 94 };
  }
  // the crushed frame springs back to a plain oval when exorcised: its centre (and what it reaches above it) changes,
  // so lit.js places the markers again after calling this. Returns true if anything changed.
  function setCaught(m, c) {
    if (m.caught === c) return false; m.caught = c; m.soul.innerHTML = svg(m.g, c);
    const s = sp(m.g), cy = c && s.freeCy != null ? s.freeCy : s.cy;
    m.cy = cy; m.up = c && s.freeCy != null ? 39 : s.up; m.down = s.tag + TAG_H - cy;
    m.soul.style.transformOrigin = `${m.cx}px ${cy}px`;
    return true;
  }

  return { create, setCaught, name: g => sp(g).name, SPECIES };
})();

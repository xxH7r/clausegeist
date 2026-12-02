// Clausegeist core: pure functions shared by the browser and the scan API (api/scan.js), and tested in tests/.
// No DOM, no network. Works as a classic browser script (window.CG) and as a CommonJS module (require).
//
// - splitBlocks(text): the contract as an ordered list of text blocks (paragraphs). The browser and the API split the
//   same way, so a ghost found by the API in block b is drawn on block b of the page.
// - locate(quote, text): where a quote sits in a text, tolerating differences in punctuation and whitespace only
//   (product rule: every ghost's quote is checked against the contract; a quote that does not match is dropped).
// - verifyScan(raw, blocks): turns the model's answer into ghosts the page can trust. Drops anything that does not check out.
// - hauntingIndex(ghosts): the report's 0-100 number, from a fixed formula (never a number the model makes up).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TRAPS = ['money', 'lock', 'rules', 'risk', 'rights', 'dispute', 'deadline', 'vague'];
  const MAX_CHARS = 60000, MAX_GHOSTS = 14, MIN_QUOTE = 12;

  // ---------- blocks ----------
  // Paragraphs split on blank lines. A text with almost no blank lines (pasted from a PDF or a web page that uses single
  // line breaks) is split on single line breaks instead. Whitespace inside a block is collapsed so the page and the API
  // see exactly the same characters.
  function splitBlocks(text) {
    const t = String(text == null ? '' : text).replace(/\r\n?/g, '\n').replace(/[\u00a0\u2007\u202f]/g, ' ').replace(/\t/g, ' ');
    let parts = t.split(/\n\s*\n+/);
    if (parts.length < 3 && t.split('\n').length > 6) parts = t.split('\n');
    return parts.map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p.length > 0);
  }

  // ---------- quote matching ----------
  // Keep letters and digits only (any script), remember where each kept character came from. Case is kept: a quote
  // that changes letters is not the contract's wording.
  const KEEP = /[\p{L}\p{N}]/u;
  function skeleton(s) {
    const chars = [], map = [];
    for (let i = 0; i < s.length; i++) {
      const cp = s.codePointAt(i), ch = String.fromCodePoint(cp);
      if (KEEP.test(ch)) { chars.push(ch); map.push(i); }
      if (cp > 0xffff) i++;
    }
    return { s: chars.join(''), map };
  }
  // Returns { start, end } in `text` (end exclusive, trimmed to the matched letters/digits), or null.
  function locate(quote, text, from) {
    const q = skeleton(String(quote || '')), T = skeleton(String(text || ''));
    if (q.s.length < MIN_QUOTE) return null;
    let k = 0;
    if (from) { while (k < T.map.length && T.map[k] < from) k++; }
    const at = T.s.indexOf(q.s, T.s.length ? sIndexOfChar(T, k) : 0);
    if (at < 0) return null;
    const startCh = charIndexAt(T, at), endCh = charIndexAt(T, at + q.s.length - 1);
    const start = T.map[startCh];
    const lastCp = String(text).codePointAt(T.map[endCh]);
    const end = T.map[endCh] + (lastCp > 0xffff ? 2 : 1);
    return { start, end };
  }
  // T.s is a joined string of whole characters; astral characters take two code units in T.s. These helpers convert
  // between the character index (into T.map) and the code-unit index (into T.s).
  function sIndexOfChar(T, k) { let u = 0; for (let i = 0; i < k && i < T.map.length; i++) u += T.s.codePointAt(u) > 0xffff ? 2 : 1; return u; }
  function charIndexAt(T, u) { let i = 0, x = 0; while (x < u) { x += T.s.codePointAt(x) > 0xffff ? 2 : 1; i++; } return i; }

  // A quote's own closing punctuation (a full stop, a closing quote mark) belongs with it when the contract has it.
  function extendEnd(text, end) {
    while (end < text.length && /[.;:,!?)\]\u201d\u2019"']/.test(text[end])) end++;
    return end;
  }

  // ---------- the model's answer -> verified ghosts ----------
  const clip = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '\u2026' : s; };
  const BANNED = /\b(illegal|unlawful|void|unenforceable|invalid)\b/i; // ghosts never pass legal verdicts (product rule)

  function verifyScan(raw, blocks) {
    const out = [], dropped = [];
    const list = raw && Array.isArray(raw.ghosts) ? raw.ghosts : [];
    const kind = raw && raw.kind === 'standard' ? 'standard' : 'negotiable';
    for (const r of list) {
      if (out.length >= MAX_GHOSTS) { dropped.push({ why: 'too many', r }); continue; }
      const trap = String(r && r.trap || '');
      if (!TRAPS.includes(trap)) { dropped.push({ why: 'trap', r }); continue; }
      // find the block: the one the model named first, then any block
      let b = Number.isInteger(r.block) ? r.block - 1 : -1, hit = null;
      if (b >= 0 && b < blocks.length) hit = locate(r.quote, blocks[b]);
      if (!hit) { b = -1; for (let i = 0; i < blocks.length && !hit; i++) { hit = locate(r.quote, blocks[i]); if (hit) b = i; } }
      if (!hit) { dropped.push({ why: 'quote not in contract', r }); continue; }
      const text = blocks[b], start = hit.start, end = extendEnd(text, hit.end);
      // two ghosts never share words: a quote that overlaps one already kept is dropped
      if (out.some(g => g.b === b && start < g.end && end > g.start)) { dropped.push({ why: 'overlap', r }); continue; }
      const says = clip(r.says, 220), ask = clip(r.ask, 320);
      if (!says || BANNED.test(says) || BANNED.test(ask)) { dropped.push({ why: 'wording', r }); continue; }
      const quote = text.slice(start, end);
      const keys = (Array.isArray(r.keys) ? r.keys : []).map(k => { const h = locate(k, quote); return h && h.end - h.start < quote.length ? quote.slice(h.start, h.end) : null; }).filter(Boolean).slice(0, 3);
      const level = [1, 2, 3].includes(r.level) ? r.level : 2;
      const fix = kind === 'standard'
        ? { ask, steps: (Array.isArray(r.steps) ? r.steps : []).map(s => clip(s, 240)).filter(s => s && !BANNED.test(s)).slice(0, 4) }
        : { ask, clause: clip(r.clause, 900), message: clip(r.message, 900) };
      out.push({ b, start, end, quote, trap, level, keys, says, fix });
    }
    out.sort((x, y) => x.b - y.b || x.start - y.start);
    return { kind, ghosts: out, dropped };
  }

  // ---------- haunting index ----------
  // Each ghost adds its strength (weak 1, medium 2, strong 3). index = round(100 * (1 - e^(-sum / 8))).
  // 0 ghosts -> 0; one strong ghost -> 31; the sample lease (10 ghosts, sum 21) -> 93. Never reaches 100.
  function hauntingIndex(ghosts) {
    const sum = (ghosts || []).reduce((s, g) => s + ([1, 2, 3].includes(g.level) ? g.level : 2), 0);
    return Math.round(100 * (1 - Math.exp(-sum / 8)));
  }
  function hauntingLabel(i) {
    return i === 0 ? 'NO GHOSTS FOUND' : i < 35 ? 'LIGHTLY HAUNTED' : i < 65 ? 'HAUNTED' : i < 85 ? 'BADLY HAUNTED' : 'POSSESSED';
  }

  return { TRAPS, MAX_CHARS, MAX_GHOSTS, MIN_QUOTE, splitBlocks, skeleton, locate, extendEnd, verifyScan, hauntingIndex, hauntingLabel };
});

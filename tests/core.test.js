// Tests for site/js/core.js: the quote check, the scan verifier and the haunting index.
// Property-based tests (fast-check) cover the product rules in .kiro/specs/clausegeist/requirements.md:
//   R3.2 every ghost's quote is found in the contract, tolerating punctuation and whitespace differences only;
//   R3.3 a quote that changes any letter or digit is dropped;
//   R5.2 the haunting index is a fixed formula: 0..99, 0 for no ghosts, never down when a ghost is added.
// run: npm test
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fc = require('fast-check');
const CG = require('../site/js/core.js');

const word = fc.stringMatching(/^[A-Za-z0-9$]{1,12}$/);
const sep = fc.constantFrom(' ', ', ', '. ', '; ', ' (', ') ', ' \u201c', '\u201d ', ' - ', '\u2019s ', '  ');
const sentence = fc.array(fc.tuple(word, sep), { minLength: 4, maxLength: 40 }).map(a => a.map(([w, s]) => w + s).join('').trim());

// the text between a and b, in a contract built from words and separators
const contractWithSpan = fc.tuple(sentence, sentence, sentence).map(([a, q, b]) => ({ text: `${a} ${q} ${b}`, quote: q, at: a.length + 1 }));

test('locate: an exact quote is found where it is', () => {
  fc.assert(fc.property(contractWithSpan, ({ text, quote, at }) => {
    fc.pre(CG.skeleton(quote).s.length >= CG.MIN_QUOTE);
    const hit = CG.locate(quote, text);
    assert.ok(hit, 'quote not found');
    // the match covers the same letters and digits as the quote
    assert.equal(CG.skeleton(text.slice(hit.start, hit.end)).s, CG.skeleton(quote).s);
    // and it is the first place those letters occur
    assert.ok(hit.start <= at + quote.length);
  }), { numRuns: 400 });
});

test('locate: changing punctuation and whitespace in the quote still finds it (R3.2)', () => {
  const mangle = fc.tuple(contractWithSpan, fc.array(fc.constantFrom(' ', '', ',', '"', '\u2019', '\n', '  ', '.'), { minLength: 200, maxLength: 200 }));
  fc.assert(fc.property(mangle, ([{ text, quote }, noise]) => {
    fc.pre(CG.skeleton(quote).s.length >= CG.MIN_QUOTE);
    let i = 0;
    const model = quote.replace(/[^\p{L}\p{N}]+/gu, () => noise[i++ % noise.length] || ' ');
    const a = CG.locate(quote, text), b = CG.locate(model, text);
    assert.ok(b, 'reworded punctuation was rejected');
    assert.deepEqual(b, a);
  }), { numRuns: 400 });
});

test('locate: a quote with one letter or digit changed is not found (R3.3)', () => {
  fc.assert(fc.property(contractWithSpan, fc.nat(), ({ text, quote }, k) => {
    const sk = CG.skeleton(quote);
    fc.pre(sk.s.length >= CG.MIN_QUOTE);
    const pos = sk.map[k % sk.map.length], ch = quote[pos];
    const swap = /[0-8]/.test(ch) ? String(+ch + 1) : ch === '9' ? '0' : ch === 'q' ? 'x' : 'q';
    const bad = quote.slice(0, pos) + swap + quote.slice(pos + 1);
    fc.pre(!CG.skeleton(text).s.includes(CG.skeleton(bad).s)); // the changed quote must not happen to exist elsewhere
    assert.equal(CG.locate(bad, text), null);
  }), { numRuns: 400 });
});

test('verifyScan: kept ghosts always quote the contract exactly, never overlap, and drop invented quotes', () => {
  const blocks = fc.array(sentence, { minLength: 1, maxLength: 6 });
  fc.assert(fc.property(blocks, fc.array(fc.tuple(fc.nat(), fc.nat(), fc.nat(), fc.boolean()), { maxLength: 20 }), (bs, picks) => {
    const ghosts = picks.map(([b, s, len, fake]) => {
      const t = bs[b % bs.length], st = s % t.length, q = t.slice(st, st + 20 + (len % 60));
      return { block: (b % bs.length) + 1, trap: CG.TRAPS[s % 8], level: 1 + (len % 3), quote: fake ? q + ' zzqx invented words' : q, says: 'You pay more.', ask: 'Ask for less.' };
    });
    const v = CG.verifyScan({ kind: 'negotiable', ghosts }, bs);
    for (const g of v.ghosts) {
      assert.equal(bs[g.b].slice(g.start, g.end), g.quote);
      assert.ok(!g.quote.includes('zzqx'));
    }
    for (const x of v.ghosts) for (const y of v.ghosts) if (x !== y && x.b === y.b) assert.ok(x.end <= y.start || y.end <= x.start, 'overlap');
    assert.ok(v.ghosts.length <= CG.MAX_GHOSTS);
    assert.equal(v.ghosts.length + v.dropped.length, ghosts.length);
  }), { numRuns: 300 });
});

test('verifyScan: drops unknown trap types and legal verdict words', () => {
  const blocks = ['Tenant shall pay all repairs regardless of the cause of the damage.'];
  const base = { block: 1, level: 2, quote: 'Tenant shall pay all repairs regardless of the cause', says: 'You pay for every repair.', ask: 'Ask the landlord to repair.' };
  const v = CG.verifyScan({ ghosts: [Object.assign({}, base, { trap: 'ghoul' }), Object.assign({}, base, { trap: 'risk', says: 'This clause is unenforceable.' }), Object.assign({}, base, { trap: 'risk' })] }, blocks);
  assert.equal(v.ghosts.length, 1);
  assert.deepEqual(v.dropped.map(d => d.why), ['trap', 'wording']);
  assert.equal(v.ghosts[0].quote, 'Tenant shall pay all repairs regardless of the cause');
});

test('verifyScan: the sample lease scan passes the same check it gets in the browser', () => {
  global.window = {};
  require('../site/js/data/lease.js');
  const { LEASE, LEASE_SCAN } = global.window;
  const v = CG.verifyScan(LEASE_SCAN, LEASE.clauses.map(c => c.t));
  assert.equal(v.dropped.length, 0, JSON.stringify(v.dropped.map(d => d.why)));
  assert.equal(v.ghosts.length, LEASE_SCAN.ghosts.length);
  assert.deepEqual(new Set(v.ghosts.map(g => g.trap)).size, 8, 'all eight species appear in the demo');
  delete global.window;
});

test('hauntingIndex: fixed formula, bounded, 0 for none, monotonic (R5.2)', () => {
  const g = fc.record({ level: fc.constantFrom(1, 2, 3) });
  assert.equal(CG.hauntingIndex([]), 0);
  fc.assert(fc.property(fc.array(g, { maxLength: 30 }), g, (gs, extra) => {
    const a = CG.hauntingIndex(gs), b = CG.hauntingIndex(gs.concat([extra]));
    assert.ok(a >= 0 && a <= 99 && b >= a);
    assert.equal(a, Math.round(100 * (1 - Math.exp(-gs.reduce((s, x) => s + x.level, 0) / 8))));
  }), { numRuns: 300 });
});

test('splitBlocks: the page and the API split a contract the same way', () => {
  assert.deepEqual(CG.splitBlocks('A one.\n\n\nB two\r\n\r\nC  three'), ['A one.', 'B two', 'C three']);
  const lines = Array.from({ length: 8 }, (_, i) => `${i + 1}. Clause number ${i + 1}.`).join('\n');
  assert.equal(CG.splitBlocks(lines).length, 8);
  fc.assert(fc.property(fc.array(sentence, { minLength: 1, maxLength: 8 }), ss => {
    const bs = CG.splitBlocks(ss.join('\n\n'));
    assert.deepEqual(CG.splitBlocks(bs.join('\n\n')), bs); // splitting what the page shows gives the same blocks
  }), { numRuns: 200 });
});

// Text copied out of a PDF has a line break at the end of every printed line, and page numbers between the lines.
// Joining the lines back must give the same paragraphs as the original text, whatever the line width and page breaks.
const fs = require('node:fs'), path = require('node:path');
const FIXTURES = ['gym.txt', 'freelance.txt', 'app-terms.txt'].map(f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8'));
function hardWrap(par, width) {
  const lines = []; let cur = '';
  for (const w of par.split(' ')) { if (cur && (cur + ' ' + w).length > width) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) lines.push(cur);
  return lines;
}
test('splitBlocks: a contract copied out of a PDF (a break on every line, page numbers) gives the original paragraphs', () => {
  const pageNo = fc.oneof(fc.integer({ min: 1, max: 40 }).map(String), fc.integer({ min: 1, max: 9 }).map(n => `Page ${n} of 9`), fc.integer({ min: 1, max: 9 }).map(n => `- ${n} -`));
  fc.assert(fc.property(fc.nat(FIXTURES.length - 1), fc.integer({ min: 55, max: 110 }), fc.boolean(), fc.array(fc.tuple(fc.nat(), pageNo), { maxLength: 4 }), fc.boolean(),
    (fi, width, blankLines, pages, crlf) => {
      const want = CG.splitBlocks(FIXTURES[fi]);
      const pars = want.map(p => hardWrap(p, width));
      let lines = blankLines ? pars.flatMap((ls, i) => (i ? [''] : []).concat(ls)) : pars.flat();
      for (const [at, label] of pages) { const k = 1 + (at % (lines.length - 1)); lines = lines.slice(0, k).concat([label], lines.slice(k)); }
      const got = CG.splitBlocks(lines.join(crlf ? '\r\n' : '\n'));
      assert.deepEqual(got, want);
    }), { numRuns: 400 });
});
test('splitBlocks: one paragraph per line (Word, web pages) is not joined', () => {
  for (const t of FIXTURES) assert.deepEqual(CG.splitBlocks(t.replace(/\n\s*\n/g, '\n')), CG.splitBlocks(t));
});

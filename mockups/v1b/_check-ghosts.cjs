// Scratch check for ghosts.js: run `node _check-ghosts.cjs` in mockups/v1b. Loads lease.js and ghosts.js the way
// a page does (one shared global), then checks every quote, field and the caught store. Exit code 1 on failure.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['../lease.js', 'ghosts.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), ctx, { filename: f });
const { LEASE, HC } = ctx;
let bad = 0;
const ok = (cond, msg) => { if (!cond) { bad++; console.log('FAIL ' + msg); } };
const count = (hay, needle) => hay.split(needle).length - 1;

ok(HC.total === 9 && HC.ghosts.length === 9, 'expected 9 ghosts, got ' + HC.ghosts.length);
ok(HC.ghosts.map(g => g.n).join() === '2,3,4,5,6,7,8,9,10', 'ghosts are not \u00a72-\u00a710 in lease order');
const banned = /illegal|unlawful|\bvoid\b|unenforceable|statute|A\.R\.S|\u00a7|violat|all ghosts|\bsafe\b/i;
for (const g of HC.ghosts) {
  const c = LEASE.clauses.find(x => x.n === g.n), id = '\u00a7' + g.n;
  ok(c && c.trap === g.trap, id + ' trap key differs from lease.js');
  ok(c && count(c.t, g.quote) === 1, id + ' quote is not found exactly once, verbatim, in the clause');
  ok(c && c.t.slice(g.start, g.end) === g.quote, id + ' start/end do not cut the quote out of the clause');
  for (const k of g.keys) ok(count(g.quote, k) === 1, id + ' key "' + k + '" not found exactly once in the quote');
  ok(g.type === HC.TYPES[g.trap] && g.strength === HC.STRENGTH[g.level], id + ' type or strength label mismatch');
  for (const f of ['name', 'type', 'strength', 'quote', 'says', 'sfx']) ok(typeof g[f] === 'string' && g[f].length > 0, id + ' empty ' + f);
  ok(g.fix.draft === true, id + ' fix not marked draft');
  for (const f of ['ask', 'clause', 'message']) ok(typeof g.fix[f] === 'string' && g.fix[f].length > 20, id + ' empty fix.' + f);
  for (const s of [g.says, g.fix.ask, g.fix.clause, g.fix.message]) ok(!banned.test(s), id + ' banned wording: ' + s.match(banned));
  ok(/\byou/i.test(g.says), id + ' ghost line is not in the second person');
  console.log(id.padEnd(4), g.name.padEnd(19), g.strength.padEnd(7), 'quote', String(g.quote.length).padStart(3),
    'says', String(g.says.length).padStart(3), 'ask', String(g.fix.ask.length).padStart(3),
    'clause', String(g.fix.clause.length).padStart(3), 'msg', String(g.fix.message.length).padStart(3));
}
const S = HC.caught;
S.clear();
ok(S.count() === 0, 'store not empty after clear');
S.add('9'); S.add(4); S.add('4'); S.add('1'); S.add('99');
ok(S.list().join() === '4,9', 'store list should be 4,9 in lease order, got ' + S.list().join());
ok(S.has(4) && S.has('9') && !S.has('2') && S.count() === 2, 'store has/count wrong');
S.clear();
ok(S.count() === 0, 'store not empty after second clear');
console.log(bad ? bad + ' check(s) failed' : 'all checks passed');
process.exit(bad ? 1 : 0);

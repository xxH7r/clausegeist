// Haunted Contract, v1b mockups: the shared ghost data for the sample lease, plus the caught-ghost store.
// Classic script (no modules; the pages open from file://). Load order: ../lease.js first, then ghosts.js.
//
// DRAFT NOTICE: every `fix` below (ask, clause, message) is DRAFT wording written for the mockups. It has not
// been reviewed and is waiting for the owner's legal review. It makes no legal conclusions and cites no statutes;
// it never calls a clause illegal, void or unenforceable. Not legal advice.
//
// Text uses \u escapes (\u2019 = ’, \u201c/\u201d = “ ”) like lease.js, so it survives any page charset.
// Each `quote` is copied verbatim from LEASE.clauses[].t and is checked at load: a ghost whose quote is not
// found in its clause is dropped (console.warn), the same rule the real product follows.
window.HC = (() => {
  const TYPES = {
    money: 'MONEY FLOWING OUT',
    lock: 'LOCKS YOU IN',
    rules: 'CHANGES THE RULES ON YOU',
    risk: 'PUTS THE RISK ON YOU',
    rights: 'TAKES YOUR RIGHTS',
    dispute: 'DISPUTES STACKED AGAINST YOU',
    deadline: 'HIDDEN DEADLINE',
    vague: 'VAGUE ON PURPOSE'
  };
  const STRENGTH = { 1: 'WEAK', 2: 'MEDIUM', 3: 'STRONG' };
  const LABELS = {
    quote: 'THE CLAUSE, WORD FOR WORD',
    ask: 'ASK FOR THIS',
    clause: 'REWRITTEN CLAUSE',
    message: 'MESSAGE TO YOUR LANDLORD',
    draft: 'DRAFT WORDING'
  };
  const FIX_NOTE = 'DRAFT: fix wording written for the mockups, waiting for the owner\u2019s legal review. Not legal advice.';

  // [n, trap, name, level, quote, keys, says, sfx, ask, clause, message]
  const RAW = [
    ['2', 'lock', 'THE CHAIN WRAITH', 2,
      'This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term.',
      ['automatically renew', 'no less than ninety (90) days prior'],
      'Forget to tell them 90 days early, and you\u2019re locked in for another full year.',
      'CLANK!',
      'Ask for the lease to roll over month to month after the first year, with 30 days\u2019 notice from either side.',
      'At the end of the initial term, this Lease shall continue on a month-to-month basis. Either party may end this Lease at the end of any month by giving the other party written notice at least thirty (30) days in advance.',
      'Hi Maple Court team, before I sign, could we change Section 2 so the lease goes month to month after the first year, with 30 days\u2019 written notice from either side? A 90-day deadline that locks me in for a whole extra year is hard to plan around. Thanks!'],
    ['3', 'money', 'THE FEE FIEND', 2,
      'Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.',
      ['after 5:00 p.m. on the first', 'plus $25 for each additional day'],
      'Pay a few hours late and you owe $95, plus $25 more for every day after.',
      'KA-CHING!',
      'Ask for a five-day grace period and one flat late fee, with no extra charge per day.',
      'Monthly rent is $2,150, due on the first (1st) day of each month. If rent is not received by the end of the fifth (5th) day of the month, Tenant shall pay a single late fee of $95 for that month. No daily or other additional late charges shall apply.',
      'Hi Maple Court team, could Section 3 include a five-day grace period and a single $95 late fee, without the extra $25 a day? I\u2019d hate for a bank delay of a few hours to snowball. Thank you!'],
    ['4', 'money', 'THE LEECH', 3,
      'Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.',
      ['non-refundable', 'regardless of the condition of the Premises'],
      'Move out, and you\u2019ll never see your $4,300 deposit again.',
      'RRRIP!',
      'Ask for the deposit back after you move out, minus only the cost of real damage, with an itemized list.',
      'Tenant shall pay a Security Deposit of $4,300. Within fourteen (14) days after Tenant moves out, Landlord shall return the Security Deposit to Tenant, less only the reasonable cost of repairing damage beyond normal wear and tear, together with an itemized list of any deductions.',
      'Hi Maple Court team, I\u2019d like to sign, but I can\u2019t agree to a non-refundable deposit. Could Section 4 say the $4,300 comes back within 14 days after I move out, minus only documented damage beyond normal wear and tear, with an itemized list? Thanks.'],
    ['5', 'risk', 'THE BOILER BANSHEE', 2,
      'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.',
      ['all repairs', 'regardless of the cause of the damage'],
      'The heater dies of old age? You still pay to fix it.',
      'HISSS!',
      'Ask that the landlord repair plumbing, heating and appliances, and that you pay only for damage you cause.',
      'Landlord shall keep the plumbing, heating, appliances and structure of the Premises in good working order and shall make needed repairs within seven (7) days after Tenant\u2019s written notice. Tenant shall pay only for repairing damage caused by Tenant, Tenant\u2019s household or guests, beyond normal wear and tear.',
      'Hi Maple Court team, Section 5 makes me pay for every repair, even when something simply wears out. Could it say you handle plumbing, heating and appliances, and I pay only for damage I or my guests cause? Thanks.'],
    ['6', 'rules', 'THE SHAPESHIFTER', 2,
      'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.',
      ['at any time', 'continued occupancy constitutes acceptance'],
      'They can rewrite the rules any day, and just by staying you\u2019ve said yes.',
      'SHLORP!',
      'Ask for 30 days\u2019 written notice before any rule change, and that new rules can\u2019t add fees or cut what the lease gives you.',
      'Landlord may amend the Community Rules by giving Tenant written notice at least thirty (30) days before the amendment takes effect. No amendment may add fees or charges, or reduce Tenant\u2019s rights under this Lease, without Tenant\u2019s written consent.',
      'Hi Maple Court team, could Section 6 give me 30 days\u2019 written notice before any rule change, and say new rules can\u2019t add fees or take away anything in the lease unless I agree in writing? Thanks.'],
    ['7', 'vague', 'THE LURKER', 1,
      'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.',
      ['reasonable times', 'any purpose Landlord deems appropriate'],
      'They can walk into your home for any reason they like, at times they call \u201creasonable.\u201d',
      'CREEEAK!',
      'Ask for 24 hours\u2019 written notice, daytime visits only, and a short list of reasons to enter, emergencies aside.',
      'Except in an emergency, Landlord may enter the Premises only between 9:00 a.m. and 6:00 p.m., after giving Tenant at least twenty-four (24) hours\u2019 written notice of the date, time and purpose of entry, and only to make repairs, inspect the Premises, or show it to prospective tenants or buyers.',
      'Hi Maple Court team, could Section 7 say you\u2019ll give me 24 hours\u2019 written notice before coming in, visit only during the day, and enter only for repairs, inspections or showings, with emergencies as the exception? Thanks.'],
    ['8', 'risk', 'THE NIGHT HAG', 3,
      'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.',
      ['waives all claims', 'including claims arising from Landlord\u2019s own negligence'],
      'Their own carelessness gets you hurt? You\u2019ve already signed away your claim.',
      'THUD!',
      'Ask to replace the waiver so each side stays responsible for harm it causes, including the landlord\u2019s own negligence.',
      'Each party shall be responsible for injury, loss or damage to persons or property to the extent caused by the negligence or intentional acts of that party or its agents, employees or guests.',
      'Hi Maple Court team, I can\u2019t sign Section 8 as written, because it covers even the landlord\u2019s own negligence. Could we replace it with a line saying each side is responsible for the harm it causes? Thanks.'],
    ['9', 'dispute', 'THE HANGING JUDGE', 3,
      'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.',
      ['binding arbitration', 'waives any right to a jury trial or to participate in a class action'],
      'Got a problem with them? You get no judge, no jury, and no teaming up with other tenants.',
      'BANG!',
      'Ask to remove the arbitration, jury and class-action waivers, so either side can go to court, including small claims.',
      'Either party may bring a dispute arising under this Lease in any court with jurisdiction, including small claims court. The parties may agree in writing, after a dispute arises, to resolve it by arbitration instead.',
      'Hi Maple Court team, could we drop the binding arbitration and the jury and class-action waivers in Section 9, so either of us can go to court, including small claims, if a dispute ever comes up? Thanks.'],
    ['10', 'rights', 'THE SOUL SNATCHER', 1,
      'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.',
      ['perpetual, royalty-free license', 'including Tenant\u2019s furnishings and belongings'],
      'Your home and your things can star in their ads forever, and they never have to pay you.',
      'FLASH!',
      'Ask that marketing photos be taken only of the empty unit or with your written consent, and never of your belongings.',
      'Landlord may photograph the Premises for marketing only while the Premises are unoccupied, or with Tenant\u2019s prior written consent. No photograph used for marketing shall show Tenant, Tenant\u2019s household, or Tenant\u2019s furnishings or belongings.',
      'Hi Maple Court team, could Section 10 limit marketing photos to times when the unit is empty, or when I\u2019ve agreed in writing, and keep my furniture and belongings out of them? Thanks.']
  ];

  // TEST ONLY: how many ghosts this pretend scan "found", so every screen can be checked with any count (the real
  // product shows as many as the analysis finds, zero included). Set by ?ghosts=0|3|9 or the test panel (tune.js),
  // kept in sessionStorage so lit.html and dark.html agree. 9 = every ghost; 3 = the three strong ones; 0 = none.
  const TEST_SETS = { 9: null, 3: ['4', '8', '9'], 0: [] }, TEST_KEY = 'haunted-contract.v1b.testCount';
  let testCount = 9;
  try {
    const m = typeof location !== 'undefined' && /[?&]ghosts=(\d+)/.exec(location.search);
    if (m && m[1] in TEST_SETS) { testCount = +m[1]; sessionStorage.setItem(TEST_KEY, m[1]); }
    else if (typeof sessionStorage !== 'undefined') { const s = sessionStorage.getItem(TEST_KEY); if (s && s in TEST_SETS) testCount = +s; }
  } catch (e) {}
  const keep = TEST_SETS[testCount];

  if (!window.LEASE) throw new Error('ghosts.js: load ../lease.js before ghosts.js');
  const ghosts = [];
  for (const [n, trap, name, level, quote, keys, says, sfx, ask, clause, message] of RAW) {
    if (keep && !keep.includes(n)) continue;
    const c = LEASE.clauses.find(x => x.n === n), start = c ? c.t.indexOf(quote) : -1;
    if (start < 0) { console.warn('ghosts.js: \u00a7' + n + ' quote not found verbatim in the lease, ghost dropped'); continue; }
    ghosts.push(Object.freeze({
      n, trap, name, type: TYPES[trap], strength: STRENGTH[level], level,
      quote, start, end: start + quote.length, keys: Object.freeze(keys.slice()), says, sfx,
      fix: Object.freeze({ draft: true, ask, clause, message })
    }));
  }
  Object.freeze(ghosts);
  const byN = n => ghosts.find(g => g.n === String(n));

  // Caught ghosts, shared by dark.html and lit.html. sessionStorage: kept while the owner moves between the two
  // pages in the same tab (and on reload), fresh in a new tab. Falls back to memory if storage is unavailable.
  const caught = (() => {
    const KEY = 'haunted-contract.v1b.caught';
    let store = null, mem = '[]';
    try { store = window.sessionStorage; store.setItem(KEY + '.probe', '1'); store.removeItem(KEY + '.probe'); } catch (e) { store = null; }
    const read = () => {
      let raw = mem;
      if (store) try { raw = store.getItem(KEY) || '[]'; } catch (e) {}
      try { const a = JSON.parse(raw); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; }
    };
    const write = a => {
      mem = JSON.stringify(a);
      if (store) try { store.setItem(KEY, mem); } catch (e) {}
    };
    const list = () => { const s = new Set(read()); return ghosts.filter(g => s.has(g.n)).map(g => g.n); };
    return {
      KEY,
      list,
      has: n => list().includes(String(n)),
      count: () => list().length,
      add: n => { const a = list(); if (byN(n) && !a.includes(String(n))) { a.push(String(n)); write(a); } return list(); },
      clear: () => write([])
    };
  })();

  // TEST ONLY: switch the pretend scan result, start over with nothing caught, and reload this page.
  const setTestCount = c => {
    try { sessionStorage.setItem(TEST_KEY, String(c)); } catch (e) {}
    caught.clear();
    location.href = location.pathname + location.search.replace(/[?&](ghosts=\d+|reset)\b/g, '').replace(/^&/, '?');
  };

  // The one counter wording used on every screen: "N GHOSTS FOUND · n EXORCISED" (never "n / N").
  const counterHTML = (n = caught.count()) => ghosts.length
    ? `<b>${ghosts.length}</b> GHOST${ghosts.length === 1 ? '' : 'S'} FOUND <i>\u00b7</i> <b>${n}</b> EXORCISED`
    : '<b>0</b> GHOSTS FOUND';

  return { ghosts, total: ghosts.length, byN, caught, TYPES, STRENGTH, LABELS, FIX_NOTE, testCount, TEST_SETS, setTestCount, counterHTML };
})();

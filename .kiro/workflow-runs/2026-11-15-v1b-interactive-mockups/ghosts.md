# Step report: ghosts (shared ghost data for the v1b mockups)

Step 1 of 3 in this run. It writes the one data file that both page steps read: `dark` (the lights-off page) and `lit` (the lights-on page). It builds neither page.

## Files

| File | What it is |
| --- | --- |
| `mockups/v1b/ghosts.js` | The deliverable. A classic script that defines `window.HC`: the 9 ghosts for §2-§10 of the sample lease and the caught-ghost store shared by both pages. |
| `mockups/v1b/_check-ghosts.cjs` | Scratch check, run with `node _check-ghosts.cjs`. It loads `lease.js` and `ghosts.js` the way a page does and checks every quote, field and the store. |
| `mockups/v1b/_ghosts_check/` | Scratch browser check: a copy of `mockups/ref/cdp.mjs` (port 9351, profile `mockups/_chrome_profile_ghosts`, output written to this folder), two test pages `a.html` and `b.html`, `steps.json` and the screenshot `store-01.png`. |

`mockups/lease.js` was read but not edited.

## Load order

```html
<script src="../lease.js"></script>
<script src="ghosts.js"></script>
```

`ghosts.js` throws if `window.LEASE` is missing. All text uses `\u` escapes (as `lease.js` does), so curly quotes come out right even on a page without `<meta charset>`.

## Data shape

`window.HC` holds:

| Name | Type | Meaning |
| --- | --- | --- |
| `HC.ghosts` | frozen array of 9 ghost objects | In lease order: §2, §3, ... §10. |
| `HC.total` | number | 9. The header counter is `GHOSTS n / HC.total`. |
| `HC.byN(n)` | function | Takes `'4'` or `4`, returns the ghost or `undefined`. |
| `HC.caught` | object | The caught-ghost store (see below). |
| `HC.TYPES` | object | The 8 universal trap types in plain words, keyed by the `lease.js` trap key (`money`, `lock`, `rules`, `risk`, `rights`, `dispute`, `deadline`, `vague`). |
| `HC.STRENGTH` | object | `{1: 'WEAK', 2: 'MEDIUM', 3: 'STRONG'}`. |
| `HC.LABELS` | object | Shared UI labels so both pages use the same words: `quote`, `ask`, `clause`, `message`, `draft`. |
| `HC.FIX_NOTE` | string | The draft notice for the fix texts. |

Each ghost (all fields frozen):

| Field | Type | Example (§4) |
| --- | --- | --- |
| `n` | string | `'4'`, the same as `LEASE.clauses[].n` |
| `trap` | string | `'money'`, the same as `LEASE.clauses[].trap` |
| `name` | string, capitals | `'THE LEECH'` |
| `type` | string, capitals | `'MONEY FLOWING OUT'` (= `HC.TYPES[trap]`) |
| `strength` | string | `'STRONG'` |
| `level` | number 1-3 | `3` |
| `quote` | string | verbatim part of the clause text (see the §4 entry below) |
| `start`, `end` | numbers | character offsets of `quote` in the clause text `t`, worked out at load (`end` exclusive), so `t.slice(start, end) === quote` |
| `keys` | array of strings | 1-2 short phrases inside the quote that carry the trap, for optional extra emphasis |
| `says` | string | the ghost's line, second person |
| `sfx` | string | a suggested comic sound-effect word (optional; pages may ignore it) |
| `fix.draft` | boolean | always `true` |
| `fix.ask` | string | the change to ask for |
| `fix.clause` | string | a rewritten clause |
| `fix.message` | string | a short message the tenant can send the landlord |

The quote is one unbroken piece of the clause text. For §2, §3 and §4 it is the trap sentence. For §5-§10 it is the whole clause, because every sentence of those clauses is part of the trap.

## Caught-ghost store API

| Call | Returns |
| --- | --- |
| `HC.caught.KEY` | `'haunted-contract.v1b.caught'` |
| `HC.caught.list()` | array of clause numbers (strings) in lease order, e.g. `['4', '9']` |
| `HC.caught.has(n)` | boolean |
| `HC.caught.count()` | number |
| `HC.caught.add(n)` | the updated list. Unknown numbers and repeats are ignored. |
| `HC.caught.clear()` | nothing. Empties the store. |

The store keeps a JSON array of clause-number strings in `sessionStorage` under the key above. I chose `sessionStorage` over `localStorage` so that caught ghosts survive the move between the two pages in the same tab (and a reload), and every new tab starts fresh with 0 / 9 ghosts. A demo or a judge's first visit then never opens on a finished hunt. If storage is not available, the store falls back to memory for the current page.

## How the quotes and the store were checked

1. `node _check-ghosts.cjs` (Node 24.20.0) runs `lease.js` and `ghosts.js` in a single shared global, as a page does. It checks:
   - there are 9 ghosts, for §2-§10 in lease order;
   - each ghost's `trap` equals the `trap` in `lease.js`;
   - each `quote` occurs exactly once, character for character, in its clause's `t` (curly apostrophes included), and `t.slice(start, end) === quote`;
   - each key occurs exactly once in its quote;
   - `type` and `strength` agree with `HC.TYPES` and `HC.STRENGTH`; no field is empty; `fix.draft === true`;
   - no ghost line or fix text contains "illegal", "unlawful", "void", "unenforceable", "statute", "A.R.S", "violat", "§", "all ghosts" or "safe";
   - every ghost line is in the second person (contains "you" or "your");
   - the store's `add`, `has`, `count`, `list` order and `clear` work, with the memory fallback.

   The first run failed: the lines for §6, §7 and §9 had no "you". I rewrote them, and the second run passed all checks.
2. At load time `ghosts.js` runs the same verbatim check in the browser. A ghost whose quote is not found is dropped with a `console.warn`, the same rule as the real product. This is exact matching, stricter than the product's planned match, which tolerates differences in punctuation and whitespace only.
3. Browser check: `node cdp.mjs file:///G:/Kiroween2026/mockups/v1b/_ghosts_check/a.html store steps.json` (headless Chrome). On page A it added §9 and §4, then navigated in the same tab to page B. Page B read `['4', '9']`. A reload of B still read `['4', '9']`, and `history.back()` to A did too. `clear()` emptied it. No page errors. This confirms that Chrome shares `sessionStorage` between two `file://` pages in one tab. In `store-01.png`, page A has no `<meta charset>` and the curly quotes still come out right. The wide gap in "you’ll" in that shot comes from the machine's fallback serif font, not from the data; the real pages use their own web fonts.

## The fixes are drafts

Every `fix` (ask, rewritten clause, message) is DRAFT wording written for these mockups and is waiting for the owner's legal review. The data marks this with `fix.draft: true` on every ghost, `HC.FIX_NOTE`, and a notice at the top of `ghosts.js`. The fixes make no legal conclusions and cite no statutes, and they never call a clause illegal, void or unenforceable. The numbers in them (14 days, 30 days, a five-day grace period, $95, 9 a.m. to 6 p.m., 7 days, 24 hours) are ordinary asks a tenant might make. Nobody has checked them against Arizona law or any other law.

## All ghost texts, for review

The source has `\u2019` etc.; they are shown here as the characters they produce.

### §2 Term and Renewal: THE CHAIN WRAITH (LOCKS YOU IN, MEDIUM)
- Quote: "This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term."
- Says: "Forget to tell them 90 days early, and you’re locked in for another full year."
- Ask (draft): Ask for the lease to roll over month to month after the first year, with 30 days’ notice from either side.
- Clause (draft): At the end of the initial term, this Lease shall continue on a month-to-month basis. Either party may end this Lease at the end of any month by giving the other party written notice at least thirty (30) days in advance.
- Message (draft): Hi Maple Court team, before I sign, could we change Section 2 so the lease goes month to month after the first year, with 30 days’ written notice from either side? A 90-day deadline that locks me in for a whole extra year is hard to plan around. Thanks!

### §3 Rent: THE FEE FIEND (MONEY FLOWING OUT, MEDIUM)
- Quote: "Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full."
- Says: "Pay a few hours late and you owe $95, plus $25 more for every day after."
- Ask (draft): Ask for a five-day grace period and one flat late fee, with no extra charge per day.
- Clause (draft): Monthly rent is $2,150, due on the first (1st) day of each month. If rent is not received by the end of the fifth (5th) day of the month, Tenant shall pay a single late fee of $95 for that month. No daily or other additional late charges shall apply.
- Message (draft): Hi Maple Court team, could Section 3 include a five-day grace period and a single $95 late fee, without the extra $25 a day? I’d hate for a bank delay of a few hours to snowball. Thank you!

### §4 Security Deposit: THE LEECH (MONEY FLOWING OUT, STRONG)
- Quote: "Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises."
- Says: "Move out, and you’ll never see your $4,300 deposit again."
- Ask (draft): Ask for the deposit back after you move out, minus only the cost of real damage, with an itemized list.
- Clause (draft): Tenant shall pay a Security Deposit of $4,300. Within fourteen (14) days after Tenant moves out, Landlord shall return the Security Deposit to Tenant, less only the reasonable cost of repairing damage beyond normal wear and tear, together with an itemized list of any deductions.
- Message (draft): Hi Maple Court team, I’d like to sign, but I can’t agree to a non-refundable deposit. Could Section 4 say the $4,300 comes back within 14 days after I move out, minus only documented damage beyond normal wear and tear, with an itemized list? Thanks.

### §5 Repairs: THE BOILER BANSHEE (PUTS THE RISK ON YOU, MEDIUM)
- Quote: the whole clause.
- Says: "The heater dies of old age? You still pay to fix it."
- Ask (draft): Ask that the landlord repair plumbing, heating and appliances, and that you pay only for damage you cause.
- Clause (draft): Landlord shall keep the plumbing, heating, appliances and structure of the Premises in good working order and shall make needed repairs within seven (7) days after Tenant’s written notice. Tenant shall pay only for repairing damage caused by Tenant, Tenant’s household or guests, beyond normal wear and tear.
- Message (draft): Hi Maple Court team, Section 5 makes me pay for every repair, even when something simply wears out. Could it say you handle plumbing, heating and appliances, and I pay only for damage I or my guests cause? Thanks.

### §6 Community Rules: THE SHAPESHIFTER (CHANGES THE RULES ON YOU, MEDIUM)
- Quote: the whole clause.
- Says: "They can rewrite the rules any day, and just by staying you’ve said yes."
- Ask (draft): Ask for 30 days’ written notice before any rule change, and that new rules can’t add fees or cut what the lease gives you.
- Clause (draft): Landlord may amend the Community Rules by giving Tenant written notice at least thirty (30) days before the amendment takes effect. No amendment may add fees or charges, or reduce Tenant’s rights under this Lease, without Tenant’s written consent.
- Message (draft): Hi Maple Court team, could Section 6 give me 30 days’ written notice before any rule change, and say new rules can’t add fees or take away anything in the lease unless I agree in writing? Thanks.

### §7 Entry: THE LURKER (VAGUE ON PURPOSE, WEAK)
- Quote: the whole clause.
- Says: "They can walk into your home for any reason they like, at times they call “reasonable.”"
- Ask (draft): Ask for 24 hours’ written notice, daytime visits only, and a short list of reasons to enter, emergencies aside.
- Clause (draft): Except in an emergency, Landlord may enter the Premises only between 9:00 a.m. and 6:00 p.m., after giving Tenant at least twenty-four (24) hours’ written notice of the date, time and purpose of entry, and only to make repairs, inspect the Premises, or show it to prospective tenants or buyers.
- Message (draft): Hi Maple Court team, could Section 7 say you’ll give me 24 hours’ written notice before coming in, visit only during the day, and enter only for repairs, inspections or showings, with emergencies as the exception? Thanks.

### §8 Waiver: THE NIGHT HAG (PUTS THE RISK ON YOU, STRONG)
- Quote: the whole clause.
- Says: "Their own carelessness gets you hurt? You’ve already signed away your claim."
- Ask (draft): Ask to replace the waiver so each side stays responsible for harm it causes, including the landlord’s own negligence.
- Clause (draft): Each party shall be responsible for injury, loss or damage to persons or property to the extent caused by the negligence or intentional acts of that party or its agents, employees or guests.
- Message (draft): Hi Maple Court team, I can’t sign Section 8 as written, because it covers even the landlord’s own negligence. Could we replace it with a line saying each side is responsible for the harm it causes? Thanks.

### §9 Disputes: THE HANGING JUDGE (DISPUTES STACKED AGAINST YOU, STRONG)
- Quote: the whole clause.
- Says: "Got a problem with them? You get no judge, no jury, and no teaming up with other tenants."
- Ask (draft): Ask to remove the arbitration, jury and class-action waivers, so either side can go to court, including small claims.
- Clause (draft): Either party may bring a dispute arising under this Lease in any court with jurisdiction, including small claims court. The parties may agree in writing, after a dispute arises, to resolve it by arbitration instead.
- Message (draft): Hi Maple Court team, could we drop the binding arbitration and the jury and class-action waivers in Section 9, so either of us can go to court, including small claims, if a dispute ever comes up? Thanks.

### §10 Photographs: THE SOUL SNATCHER (TAKES YOUR RIGHTS, WEAK)
- Quote: the whole clause.
- Says: "Your home and your things can star in their ads forever, and they never have to pay you."
- Ask (draft): Ask that marketing photos be taken only of the empty unit or with your written consent, and never of your belongings.
- Clause (draft): Landlord may photograph the Premises for marketing only while the Premises are unoccupied, or with Tenant’s prior written consent. No photograph used for marketing shall show Tenant, Tenant’s household, or Tenant’s furnishings or belongings.
- Message (draft): Hi Maple Court team, could Section 10 limit marketing photos to times when the unit is empty, or when I’ve agreed in writing, and keep my furniture and belongings out of them? Thanks.

## Known weaknesses

- I picked the strength labels by hand: 3 strong (§4, §8, §9), 4 medium (§2, §3, §5, §6), 2 weak (§7, §10). This is the same split as the earlier report mockup (`mockups/report.js`). The real product will derive them from the fixed formula.
- Each ghost has one trap type. §2 is also a hidden deadline (the 90-day notice), but the data only carries `lock`, as `lease.js` does.
- Six of the nine quotes are whole clauses, so on the lights-on page most marked passages will be full paragraphs. `keys` is there if a page wants a finer emphasis.
- The rewritten clause for §3 keeps the $95 fee, and the §8 clause uses the legal phrase "to the extent caused by". Both are open to the owner's judgement.
- The name THE HANGING JUDGE sits next to a line that says "no judge". It is meant as irony, but it may confuse a reader.
- Caught ghosts carry over only within one tab. Opening `lit.html` in a new tab, or by double-clicking it, starts from 0. Two open tabs do not sync.
- The load-time quote check uses an exact match, not the product's planned match that tolerates punctuation and whitespace.
- The `sfx` words are only suggestions; the page agents may choose others.

## Open questions for the owner

1. Do the ghost names work for you? The new ones are THE FEE FIEND (§3), THE BOILER BANSHEE (§5), THE LURKER (§7) and THE SOUL SNATCHER (§10). Earlier mockups used two LEECHes and two NIGHT HAGs, and each ghost now has its own name.
2. Legal review of all fix texts, especially the numbers (14-day deposit return, 30-day notices, five-day grace period, the $95 single fee, 9 a.m. to 6 p.m. entry, 7-day repairs).
3. Should the mockups show a small "DRAFT WORDING" tag on the fixes (`HC.LABELS.draft` exists), or is "NOT LEGAL ADVICE" enough on screen?
4. Should caught ghosts reset in every new tab (current choice, good for demos) or persist until reset (`localStorage`)?
5. Should §2 show a second trap type, HIDDEN DEADLINE?
6. Are the strength levels right?

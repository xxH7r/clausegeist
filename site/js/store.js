// Clausegeist: which contract this page shows, its ghosts, and which ones the user has exorcised.
// window.HC is filled in two steps: the contract text right away (HC.doc), the ghosts when the scan is done
// (HC.ready, a promise). The sample lease's scan is precomputed; a pasted contract is scanned by /api/scan.
// Load after core.js and data/lease.js.
window.HC = (() => {
  const TYPES = {
    money: 'MONEY FLOWING OUT', lock: 'LOCKS YOU IN', rules: 'CHANGES THE RULES ON YOU', risk: 'PUTS THE RISK ON YOU',
    rights: 'TAKES YOUR RIGHTS', dispute: 'DISPUTES STACKED AGAINST YOU', deadline: 'HIDDEN DEADLINE', vague: 'VAGUE ON PURPOSE'
  };
  const STRENGTH = { 1: 'WEAK', 2: 'MEDIUM', 3: 'STRONG' };
  const MINE_KEY = 'clausegeist.mine', SCAN_KEY = 'clausegeist.mine.scan';
  const params = new URLSearchParams(location.search);
  const which = params.get('doc') === 'mine' ? 'mine' : 'lease';

  // small stable hash of a string (FNV-1a), to tie saved progress and a cached scan to this exact text
  const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };

  // ---------- the document ----------
  let doc;
  if (which === 'mine') {
    let mine = null; try { mine = JSON.parse(ss.get(MINE_KEY) || 'null'); } catch (e) {}
    const text = mine && typeof mine.text === 'string' ? mine.text : '';
    const blocks = CG.splitBlocks(text);
    doc = { id: 'mine', sample: false, title: (mine && mine.title) || 'Your contract', sub: 'Pasted by you \u00b7 not stored',
      blocks: blocks.map((t, i) => ({ n: String(i + 1), h: '', t })), key: 'mine.' + hash(blocks.join('\n')), empty: !blocks.length };
  } else {
    doc = { id: 'lease', sample: true, title: LEASE.title, sub: LEASE.sub, blocks: LEASE.clauses.map(c => ({ n: c.n, h: c.h, t: c.t })), key: 'lease.v2' };
  }
  const texts = doc.blocks.map(b => b.t);

  // ---------- ghosts ----------
  const ghosts = [];
  let kind = 'negotiable';
  // the section: the sample's own numbers; a pasted contract's clause number when the paragraph starts with one
  // ("2. Term", "Section 4", "§ 7.1"), otherwise the paragraph's position
  const NUM = /^(?:(?:section|article|clause)\s+(\d{1,3}(?:\.\d{1,3})*)|\u00a7\s?(\d{1,3}(?:\.\d{1,3})*)|(\d{1,3}(?:\.\d{1,3})*)[.)]\s)/i;
  const label = g => {
    if (doc.sample) return '\u00a7' + doc.blocks[g.b].n;
    const m = NUM.exec(doc.blocks[g.b].t || '');
    return m ? '\u00a7' + (m[1] || m[2] || m[3]) : '\u00b6' + (g.b + 1);
  };
  function take(v) {
    kind = v.kind === 'standard' ? 'standard' : 'negotiable';
    ghosts.length = 0;
    (v.ghosts || []).forEach((g, i) => {
      // the page checks the quote itself too: it must be exactly the contract's text at that place
      if (!texts[g.b] || texts[g.b].slice(g.start, g.end) !== g.quote) return;
      const fix = Object.freeze(Object.assign({ draft: doc.sample }, g.fix));
      ghosts.push(Object.freeze(Object.assign({}, g, { n: String(i + 1), label: label(g), type: TYPES[g.trap], strength: STRENGTH[g.level], fix })));
    });
  }

  function scanMine() {
    if (doc.empty) return Promise.reject(Object.assign(new Error('No contract text to scan.'), { code: 'empty' }));
    const cached = (() => { try { const c = JSON.parse(ss.get(SCAN_KEY) || 'null'); return c && c.key === doc.key ? c.result : null; } catch (e) { return null; } })();
    if (cached) return Promise.resolve(cached);
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 120000);
    return fetch('api/scan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: texts.join('\n\n') }), signal: ctl.signal })
      .then(r => r.json().catch(() => ({})).then(j => {
        if (!r.ok) throw Object.assign(new Error(j.error || 'The scan failed.'), { code: j.code || 'http' + r.status });
        return j;
      }))
      .then(j => { ss.set(SCAN_KEY, JSON.stringify({ key: doc.key, result: j })); return j; })
      .finally(() => clearTimeout(timer));
  }
  const ready = (which === 'mine' ? scanMine() : Promise.resolve(CG.verifyScan(LEASE_SCAN, texts))).then(v => { take(v); return ghosts; });
  const byN = n => ghosts.find(g => g.n === String(n));

  // ---------- exorcised ghosts (kept while the tab is open, per contract) ----------
  const caught = (() => {
    const KEY = 'clausegeist.caught.' + doc.key;
    const read = () => { try { const a = JSON.parse(ss.get(KEY) || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; } };
    const list = () => { const s = new Set(read()); return ghosts.filter(g => s.has(g.n)).map(g => g.n); };
    return {
      list, has: n => list().includes(String(n)), count: () => list().length,
      add: n => { const a = list(); if (byN(n) && !a.includes(String(n))) { a.push(String(n)); ss.set(KEY, JSON.stringify(a)); } return list(); },
      clear: () => ss.del(KEY)
    };
  })();

  // The one counter wording used on every screen: "N GHOSTS FOUND · n EXORCISED" (never "n / N").
  const counterHTML = (n = caught.count()) => ghosts.length
    ? `<b>${ghosts.length}</b> GHOST${ghosts.length === 1 ? '' : 'S'} FOUND <i>\u00b7</i> <b>${n}</b> EXORCISED`
    : '<b>0</b> GHOSTS FOUND';

  const LABELS = () => ({
    ask: kind === 'standard' ? 'WHAT YOU CAN DO' : 'ASK FOR THIS',
    clause: 'REWRITTEN CLAUSE',
    message: doc.sample ? 'MESSAGE TO YOUR LANDLORD' : 'MESSAGE YOU CAN SEND',
    steps: 'PROTECT YOURSELF',
    draft: 'DRAFT WORDING'
  });

  return {
    doc, ghosts, ready, byN, caught, counterHTML, TYPES, STRENGTH,
    get total() { return ghosts.length; }, get kind() { return kind; }, get LABELS() { return LABELS(); },
    MINE_KEY, SCAN_KEY,
    // the paste page saves the text here before opening contract.html?doc=mine
    saveMine(text, title) { ss.set(MINE_KEY, JSON.stringify({ text: String(text), title: title || '' })); ss.del(SCAN_KEY); }
  };
})();

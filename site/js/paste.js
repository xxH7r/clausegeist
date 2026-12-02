// Clausegeist paste page: the user pastes a contract; it is kept in this tab only (sessionStorage) and the contract page
// scans it (contract.html?doc=mine). Classic script.
(() => {
  'use strict';
  const { C, MISREG, rectPts, polyD, smoothD, balloonPts, word } = L;
  const $ = s => document.querySelector(s);
  const ta = $('#text'), count = $('#count'), err = $('#err'), form = $('#form');
  const MINE_KEY = 'clausegeist.mine', SCAN_KEY = 'clausegeist.mine.scan', MIN = 80;

  // an example the user can try: written by us for the demo
  const EXAMPLE = `IRONCLAD FITNESS MEMBERSHIP AGREEMENT (example written for this demo)

1. Membership. This Agreement is between Ironclad Fitness LLC ("Club") and the person signing below ("Member"). Membership gives Member access to the Club's facilities during staffed hours.

2. Term. The initial term is twelve (12) months. After the initial term, this Agreement renews automatically for additional twelve (12) month terms. Member may cancel only by certified mail received by the Club at least sixty (60) days before the end of the current term.

3. Fees. Member authorizes the Club to charge the monthly dues of $49 to Member's card on file. The Club may increase dues at any time by posting the new rate at the front desk. An annual maintenance fee of $79 will be charged each March.

4. Freezes. Member may freeze the membership for medical reasons only, with a doctor's note delivered within seven (7) days of the injury. A freeze fee of $15 per month applies.

5. Assumption of Risk. Member assumes all risk of injury while using the facilities and releases the Club from all claims, including claims caused by the Club's negligence or defective equipment.

6. Personal Property. The Club is not responsible for lost or stolen items.

7. Photos. Member agrees that the Club may use Member's name, image and likeness in advertising without compensation.

8. Disputes. Any dispute shall be resolved by binding arbitration in Boise, Idaho. Member waives the right to bring or join a class action.

9. Changes. The Club may modify these terms at any time, and continued use of the facilities means Member accepts the changes.`;

  function plate(host, o) {
    const w = host.offsetWidth, h = host.offsetHeight, pad = 16; if (!w || !h) return;
    let s = host.querySelector(':scope > svg.plate');
    if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'plate'); s.setAttribute('aria-hidden', 'true'); host.prepend(s); }
    s.setAttribute('width', w + pad * 2); s.setAttribute('height', h + pad * 2); s.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    s.style.left = -pad + 'px'; s.style.top = -pad + 'px';
    const d = polyD(rectPts(0, 0, w, h, o.amp ?? 3, o.seed ?? 1, o.step ?? 34));
    s.innerHTML = (o.drop ? `<path d="${d}" fill="${o.drop}" transform="translate(${o.dropOff[0]} ${o.dropOff[1]})"/>` : '') +
      `<path d="${d}" fill="${o.fill}" transform="translate(${MISREG[0]} ${MISREG[1]})"/><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${o.lw ?? 4}" stroke-linejoin="round"/>`;
  }
  function frame() {
    const f = $('#frame'), p = $('#panel').getBoundingClientRect(), w = p.width, h = p.height;
    const d = polyD(rectPts(0, 0, w, h, 5, 2, 40));
    $('#panel').style.clipPath = `path('${d}')`;
    f.style.left = (p.left + scrollX) + 'px'; f.style.top = (p.top + scrollY) + 'px'; // page coordinates: the outline scrolls with the panel
    f.setAttribute('width', w); f.setAttribute('height', h); f.setAttribute('viewBox', `0 0 ${w} ${h}`);
    f.innerHTML = `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;
  }
  function balloon() {
    const host = $('#bal'), w = host.offsetWidth, h = host.offsetHeight, pad = 60;
    let sv = host.querySelector('svg.shape');
    if (!sv) { sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'shape'); host.prepend(sv); }
    sv.setAttribute('width', w + pad * 2); sv.setAttribute('height', h + pad * 2); sv.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    sv.style.left = -pad + 'px'; sv.style.top = -pad + 'px';
    const b = smoothD(balloonPts(w / 2, h / 2, w / 2 + 14, h / 2 + 10, 2.4));
    const tip = [w * 0.18, h + 46], b1 = [w * 0.22, h * 0.86], b2 = [w * 0.4, h * 0.96];
    const t = `M${b1[0]},${b1[1]} Q${tip[0] + 10},${(b1[1] + tip[1]) / 2} ${tip[0]},${tip[1]} Q${(b2[0] + tip[0]) / 2 + 10},${(b2[1] + tip[1]) / 2} ${b2[0]},${b2[1]} Z`;
    sv.innerHTML = `<g transform="translate(5 6)" fill="${C.ink}" opacity=".9"><path d="${b}"/><path d="${t}"/></g>` +
      `<g fill="none" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"><path d="${b}"/><path d="${t}"/></g><g fill="${C.balloon}"><path d="${b}"/><path d="${t}"/></g>`;
  }

  const update = () => {
    const n = ta.value.length;
    count.textContent = `${n.toLocaleString('en-US')} character${n === 1 ? '' : 's'}`;
    count.classList.toggle('over', n > CG.MAX_CHARS);
    if (!err.hidden) err.hidden = true;
  };
  ta.addEventListener('input', update);
  $('#example').addEventListener('click', () => { ta.value = EXAMPLE; update(); ta.focus(); ta.setSelectionRange(0, 0); ta.scrollTop = 0; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = ta.value;
    const fail = m => { err.textContent = m; err.hidden = false; ta.focus(); };
    if (text.trim().length < MIN) return fail('That is too short to be a contract. Paste the whole text.');
    if (text.length > CG.MAX_CHARS) return fail(`That is longer than ${CG.MAX_CHARS.toLocaleString('en-US')} characters. Paste the part you want scanned.`);
    if (CG.splitBlocks(text).length < 2) return fail('Paste the contract with its paragraphs, so each clause can be checked.');
    try {
      sessionStorage.setItem(MINE_KEY, JSON.stringify({ text, title: '' }));
      sessionStorage.removeItem(SCAN_KEY);
    } catch (x) { return fail('This browser blocked local storage, so the text cannot be passed to the scanner.'); }
    location.href = 'contract.html?doc=mine';
  });
  // coming back to this page: keep what was pasted
  try { const m = JSON.parse(sessionStorage.getItem(MINE_KEY) || 'null'); if (m && m.text && !ta.value) ta.value = m.text; } catch (x) {}
  update();

  const FONTS = ['25px Bangers', "700 16px 'Comic Neue'", "400 16px 'Libre Caslon Text'"];
  Promise.race([Promise.all(FONTS.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3500))]).catch(() => {}).then(() => {
    $('#mast').prepend(word('CLAUSEGEIST', 60, C.yellow, C.red, 6));
    $('#ghost').innerHTML = `<svg viewBox="0 0 400 520" aria-hidden="true">${Fogged.ghost({ id: 'pg', k: 1.25, p: 1 })}</svg>`;
    const lay = () => { frame(); plate(form, { fill: C.paper, seed: 3, drop: 'rgba(20,8,44,.55)', dropOff: [10, 12], lw: 3.5, step: 40 }); plate($('.go'), { fill: C.ink, seed: 7, drop: C.purple, dropOff: [5, 6], lw: 3.4 }); plate($('#back'), { fill: C.ink, lw: 3, drop: C.purple, dropOff: [4, 4], seed: 13 }); balloon(); };
    lay(); addEventListener('resize', lay);
    if (window.ResizeObserver) new ResizeObserver(() => frame()).observe($('#panel')); // e.g. the text box dragged taller
    document.body.classList.add('in');
  });
})();

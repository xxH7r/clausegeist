// Fix card: what the ink pulls back to reveal. Real HTML so the text can be read, selected and copied.
window.Fix = (() => {
  const { C, rng } = L, el = document.getElementById('fix');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function wob(w, h, seed, amp = 3) {
    const r = rng(seed), P = [[2, 2], [w - 2, 2], [w - 2, h - 2], [2, h - 2]], pts = [];
    for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 34)); for (let j = 0; j < n; j++) { const u = j / n; pts.push([x1 + (x2 - x1) * u + (r() - 0.5) * amp, y1 + (y2 - y1) * u + (r() - 0.5) * amp]); } }
    return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  }
  function btnPlate(b, fill, seed) {
    const w = b.offsetWidth, h = b.offsetHeight, d = wob(w, h, seed, 2.4);
    b.insertAdjacentHTML('afterbegin', `<svg width="${w}" height="${h}"><path d="${d}" fill="${fill}" transform="translate(2.5 -1.5)"/><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/></svg>`);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} ta.remove(); return ok;
    }
  }
  let onClose = null;
  function open(g, x, y, w, maxH, closeCb) {
    onClose = closeCb;
    el.style.width = w + 'px'; el.style.left = x + 'px'; el.style.top = y + 'px';
    el.innerHTML = `<div class="in" style="max-height:${maxH}px">
      <div class="top"><b>${esc(g.name)}: EXORCISED</b><small>\u00a7${g.n} \u00b7 ${esc(g.type)} \u00b7 ${esc(g.strength)}</small></div>
      <h3>${HC.LABELS.ask}</h3><p>${esc(g.fix.ask)}</p>
      <h3>${HC.LABELS.clause}</h3><div class="clause">${esc(g.fix.clause)}</div>
      <h3>${HC.LABELS.message}</h3><p class="msg">${esc(g.fix.message)}</p>
      <div class="row"><button class="copy" type="button"><span>COPY MESSAGE</span></button><button class="go" type="button"><span>KEEP HUNTING</span></button></div>
      <div class="note">${HC.LABELS.draft} FOR REVIEW \u00b7 NOT LEGAL ADVICE</div></div>`;
    el.hidden = false; el.style.visibility = 'hidden';
    const h = el.offsetHeight, top = el.querySelector('.top');
    el.insertAdjacentHTML('afterbegin', `<svg class="plate" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <path d="${wob(w, h, 40 + +g.n, 3.4)}" fill="${C.violet}" transform="translate(8 9)"/>
      <path d="${wob(w, h, 40 + +g.n, 3.4)}" fill="${C.cream}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/></svg>`);
    top.insertAdjacentHTML('afterbegin', `<svg class="plate" width="${w}" height="${top.offsetHeight}" style="z-index:-1"><path d="${wob(w, top.offsetHeight, 70 + +g.n, 2.6)}" fill="${C.yellow}" transform="translate(2.5 -1.5)"/><path d="${wob(w, top.offsetHeight, 70 + +g.n, 2.6)}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/></svg>`);
    const bc = el.querySelector('.copy'), bg = el.querySelector('.go');
    btnPlate(bc, C.yellow, 3); btnPlate(bg, C.cream, 5);
    bc.addEventListener('click', async e => { e.stopPropagation(); const ok = await copy(g.fix.message); bc.querySelector('span').textContent = ok ? 'COPIED!' : 'SELECT AND COPY'; setTimeout(() => { if (bc.isConnected) bc.querySelector('span').textContent = 'COPY MESSAGE'; }, 1600); });
    bg.addEventListener('click', e => { e.stopPropagation(); close(); });
    el.addEventListener('mousedown', e => e.stopPropagation());
    el.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
    return { w, h };
  }
  function show() { el.style.visibility = 'visible'; }
  function close() { if (el.hidden) return; el.hidden = true; el.innerHTML = ''; const cb = onClose; onClose = null; cb && cb(); }
  return { open, show, close, isOpen: () => !el.hidden, el };
})();

// Haunted Contract, v1b mockups: the owner's test panel. TEST ONLY, not part of the product design.
// Labels are in Chinese because the panel is for the owner, not for users.
// - Sliders (dark.html only, <script data-sliders="1">): darkness, beam size and hold time, tuned by feel; the page
//   reads TUNE.dark / TUNE.beam / TUNE.hold every frame. Values persist in localStorage.
// - Ghost count (both pages): pretend the scan found 0, 3 or 9 ghosts (HC.setTestCount, see ghosts.js).
// Load after ghosts.js and before the page scripts.
window.TUNE = (() => {
  const sliders = !!(document.currentScript && document.currentScript.dataset.sliders === '1');
  const exorcise = !!(document.currentScript && document.currentScript.dataset.exorcise === '1');
  const KEY = 'haunted-contract.v1b.tune', DEF = { dark: 50, beam: 70, hold: 1.1, dmode: 1, torch: 1 };
  const v = { ...DEF };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    for (const k in DEF) if (typeof s[k] === 'number' && isFinite(s[k])) v[k] = s[k];
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  // [key, label, min, max, step, format, what the old mockup used]
  const SL = [
    ['dark', '黑暗程度', 0, 100, 1, x => String(Math.round(x)), '越大越黑'],
    ['beam', '光圈大小', 40, 100, 1, x => Math.round(x) + '%', '100% = 第一版的大小'],
    ['hold', '按住时长', 0.4, 2.5, 0.1, x => x.toFixed(1) + ' 秒', '1.1 秒 = 第一版']
  ];
  // side-by-side switches for comparing an old look with a new one: [key, label, [old, new], short]
  const TG = [
    ['dmode', '暗处的字', ['旧：字比纸亮', '新：字比纸暗'], ['字旧', '字新']],
    ['torch', '手电', ['旧：光圈', '新：手电指针'], ['手电旧', '手电新']]
  ];

  const css = `
#tune { position: fixed; left: 30px; bottom: 30px; z-index: 40; font: 13px/1.35 'Microsoft YaHei', 'PingFang SC', sans-serif; color: #fbf3dc;
  background: rgba(22,17,15,.92); border: 2px solid #fbf3dc; border-radius: 6px; box-shadow: 3px 3px 0 #5a2f8c; cursor: default; user-select: none; }
#tune .sum { padding: 6px 12px; color: #f8d33a; font-weight: 700; white-space: nowrap; }
#tune .sum i { font-style: normal; opacity: .5; margin: 0 5px; }
#tune:not(.open) .bd { display: none; }
#tune .bd { padding: 8px 12px 8px; min-width: 250px; border-bottom: 1px dashed rgba(251,243,220,.3); }
#tune .sl { display: grid; grid-template-columns: 64px 1fr 52px; align-items: center; gap: 8px; margin-top: 6px; }
#tune .sl input { width: 100%; accent-color: #f8d33a; cursor: pointer; }
#tune .sl .val { text-align: right; font-weight: 700; color: #f8d33a; font-variant-numeric: tabular-nums; }
#tune .hint { grid-column: 2 / 4; margin-top: -4px; font-size: 11px; opacity: .55; }
#tune .cnt { display: flex; align-items: center; gap: 6px; margin-top: 9px; padding-top: 8px; border-top: 1px dashed rgba(251,243,220,.3); }
#tune .tgl { display: flex; align-items: center; gap: 6px; margin-top: 7px; }
#tune .tgl:first-of-type { margin-top: 9px; padding-top: 8px; border-top: 1px dashed rgba(251,243,220,.3); }
#tune .tgl .nm { width: 64px; margin-right: 2px; flex: none; }
#tune .tgl button { padding: 3px 7px; border: 1.5px solid #fbf3dc; border-radius: 4px; background: none; color: #fbf3dc; font: 700 12px/1.2 'Microsoft YaHei', sans-serif; cursor: pointer; white-space: nowrap; }
#tune .tgl button.on { background: #f8d33a; border-color: #f8d33a; color: #16110f; }
#tune .bd > .cnt:first-child { margin-top: 2px; padding-top: 0; border-top: 0; }
#tune .cnt .nm { width: 64px; margin-right: 2px; }
#tune .cnt button { padding: 3px 9px; border: 1.5px solid #fbf3dc; border-radius: 4px; background: none; color: #fbf3dc; font: 700 12px/1.2 'Microsoft YaHei', sans-serif; cursor: pointer; }
#tune .cnt button.on { background: #f8d33a; border-color: #f8d33a; color: #16110f; }
#tune .ft { display: flex; align-items: center; justify-content: space-between; margin-top: 9px; font-size: 11px; opacity: .7; }
#tune .ft button { padding: 2px 8px; border: 1px solid rgba(251,243,220,.6); border-radius: 4px; background: none; color: #fbf3dc; font: 12px/1.2 'Microsoft YaHei', sans-serif; cursor: pointer; }`;

  // A slim bar with the current values; it opens while the mouse is over it (and stays open while dragging),
  // so it never sits on top of the contract while the owner is trying things out.
  function build() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const el = document.createElement('div'); el.id = 'tune'; el.setAttribute('aria-hidden', 'true');
    let h = '<div class="bd">';
    if (sliders) for (const [k, label, min, max, step, , hint] of SL)
      h += `<label class="sl"><span>${label}</span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}"><span class="val" data-v="${k}"></span><span class="hint">${hint}</span></label>`;
    if (sliders) for (const [k, label, opts] of TG)
      h += `<div class="tgl"><span class="nm">${label}</span>${opts.map((o, i) => `<button type="button" data-t="${k}" data-i="${i}">${o}</button>`).join('')}</div>`;
    h += '<div class="cnt"><span class="nm">\u9b3c\u7684\u6570\u91cf</span>' +
      [0, 3, 9].map(c => `<button type="button" data-c="${c}" class="${c === HC.testCount ? 'on' : ''}">${c} \u53ea</button>`).join('') + '</div>';
    // lit.html only (data-exorcise="1"): there is no exorcise control on that page yet, so the owner can preview the
    // exorcised portraits from here
    if (exorcise) h += '<div class="cnt"><span class="nm">\u9a71\u9b3c\u6d4b\u8bd5</span><button type="button" data-x="cur">\u9a71\u8d70\u6253\u5f00\u7684\u8fd9\u53ea</button>' +
      '<button type="button" data-x="all">\u5168\u90e8\u9a71\u8d70</button><button type="button" data-x="none">\u5168\u90e8\u6062\u590d</button></div>';
    h += `<div class="ft"><span>\u53ea\u5728\u5c0f\u6837\u91cc\u6709\uff0c\u6b63\u5f0f\u4ea7\u54c1\u6ca1\u6709</span>${sliders ? '<button class="rs" type="button">\u6062\u590d\u9ed8\u8ba4</button>' : ''}</div></div><div class="sum"></div>`;
    el.innerHTML = h; document.body.appendChild(el);
    const sum = el.querySelector('.sum');
    const show = () => {
      const parts = ['\u6d4b\u8bd5\u9762\u677f'];
      for (const [k, label, , , , fmt] of SL) {
        const i = el.querySelector(`input[data-k="${k}"]`), o = el.querySelector(`[data-v="${k}"]`);
        if (i) { i.value = v[k]; o.textContent = fmt(v[k]); parts.push(label.slice(0, 2) + ' ' + fmt(v[k])); }
      }
      if (sliders) for (const [k, , , short] of TG) {
        el.querySelectorAll(`[data-t="${k}"]`).forEach(b => b.classList.toggle('on', +b.dataset.i === v[k]));
        parts.push(short[v[k]]);
      }
      parts.push('\u9b3c ' + HC.testCount + ' \u53ea');
      sum.innerHTML = parts.join('<i>\u00b7</i>');
    };
    let hover = false, drag = false;
    const sync = () => el.classList.toggle('open', hover || drag);
    el.addEventListener('mouseenter', () => { hover = true; sync(); });
    el.addEventListener('mouseleave', () => { hover = false; sync(); });
    el.addEventListener('pointerdown', () => { drag = true; sync(); });
    addEventListener('pointerup', () => { if (drag) { drag = false; sync(); } });
    el.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; v[k] = +e.target.value; show(); save(); });
    el.addEventListener('click', e => {
      if (e.target.closest('.rs')) { Object.assign(v, DEF); show(); save(); return; }
      const t = e.target.closest('[data-t]'); if (t) { v[t.dataset.t] = +t.dataset.i; show(); save(); return; }
      const c = e.target.closest('[data-c]'); if (c) HC.setTestCount(+c.dataset.c);
      const x = e.target.closest('[data-x]');
      if (x && window.LIT) {
        const k = x.dataset.x, open = LIT.state().cur;
        if (k === 'cur' && open) HC.caught.add(open);
        if (k === 'all') HC.ghosts.forEach(g => HC.caught.add(g.n));
        if (k === 'none') HC.caught.clear();
        LIT.refresh();
      }
    });
    // keep the page's own mouse, wheel and key handling off the panel
    for (const t of ['mousedown', 'pointerdown', 'wheel', 'keydown']) el.addEventListener(t, e => e.stopPropagation(), { passive: t === 'wheel' });
    show();
  }
  if (document.body) build(); else addEventListener('DOMContentLoaded', build);

  return { get dark() { return v.dark / 100; }, get beam() { return v.beam / 100; }, get hold() { return v.hold; },
    get dmode() { return v.dmode; }, get torch() { return v.torch; } };
})();

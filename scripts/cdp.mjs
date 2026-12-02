// Clausegeist test driver (copied from mockups/v1b/lit/tools/cdp.mjs). SHOTS=<dir> PORT=<port> PROFILE=<suffix> node scripts/cdp.mjs <url> <prefix> <steps>
// Drive Chrome over CDP for the lights-on page (step 'lit'): open a URL, move/click/hold/wheel/type, take screenshots.
// Copied from mockups/ref/cdp.mjs and changed: own port 9335, own profile _chrome_profile_v1b_lit, own output folder,
// plus a press-and-hold step, key presses, viewport sizes, zoomed shots, and console/exception capture.
// usage: node cdp.mjs <url> <prefix> <steps.json>      (HEADFUL=1 uses the real GPU; the window opens off-screen)
// steps: {wait}, {size:[w,h]}, {move:[x,y]}, {glide:[[x,y],[x,y]], ms}, {click:[x,y]}, {hold:[x,y], ms}, {down:[x,y]}, {up:[x,y]},
//        {wheel:dy, times, gap, at:[x,y]}, {key:'Escape'}, {eval:'js'}, {shot:'name'}, {zoom:[x,y,w,h], scale, shot:'name'},
//        {clickSel:'css selector'}, {hoverSel:'css selector'} (real mouse events at the element's centre)
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const [url, prefix, stepsArg] = process.argv.slice(2);
const steps = JSON.parse(stepsArg && stepsArg.endsWith('.json') ? readFileSync(stepsArg, 'utf8') : (stepsArg || '[]'));
const outDir = process.env.SHOTS || 'G:/Kiroween2026/tmp/shots';
mkdirSync(outDir, { recursive: true });
const port = +(process.env.PORT || 9340);
const headful = process.env.HEADFUL === '1';
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  ...(headful ? ['--window-position=-2400,0', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--use-angle=d3d11']
    : ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  `--remote-debugging-port=${port}`, '--user-data-dir=G:/Kiroween2026/tmp/_chrome_profile_site' + (process.env.PROFILE || '') + '',
  '--no-first-run', '--no-default-browser-check', '--hide-crash-restore-bubble', '--disable-features=Translate,TranslateUI',
  '--disable-extensions', '--hide-scrollbars', '--window-size=1440,900', '--autoplay-policy=no-user-gesture-required',
  '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0, mx = 720, my = 450, W = 1440, H = 900; const pending = new Map(), problems = [];
const send = (method, params = {}) => new Promise(res => {
  const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (pending.has(i)) { pending.delete(i); problems.push('TIMEOUT ' + method); res({ error: 'timeout' }); } }, 15000);
});
const mouse = (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...extra });
try {
  let targets;
  for (let k = 0; k < 40; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; } catch {} await sleep(250); }
  const page = targets.find(t => t.type === 'page');
  // a killed run can leave its tab to be restored next time: close every other page so it cannot eat the CPU
  for (const t of targets) if (t.type === 'page' && t.id !== page.id) { try { await fetch(`http://127.0.0.1:${port}/json/close/${t.id}`); } catch {} }
  console.log('mode', headful ? 'HEADFUL' : 'headless', 'other pages closed:', targets.filter(t => t.type === 'page').length - 1);
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result || m.error); pending.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') problems.push('EXCEPTION ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(m.params.type)) problems.push('CONSOLE.' + m.params.type + ' ' + m.params.args.map(a => a.value ?? a.description).join(' '));
    if (m.method === 'Log.entryAdded' && ['error', 'warning'].includes(m.params.entry.level)) problems.push('LOG.' + m.params.entry.level + ' ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Log.enable');
  await send('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36' });
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] }).catch(() => {});
  await send('Page.navigate', { url });
  let n = 0;
  const shot = async (name, clip) => {
    const r = await send('Page.captureScreenshot', clip ? { format: 'png', clip } : { format: 'png' });
    if (!r || !r.data) { console.log('shot failed', name); return; }
    const f = `${outDir}/${prefix}-${String(++n).padStart(2, '0')}${typeof name === 'string' ? '-' + name : ''}.png`;
    writeFileSync(f, Buffer.from(r.data, 'base64')); console.log('shot', f);
  };
  for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    if (s.size) { [W, H] = s.size; await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: s.dpr || 1, mobile: false }); await sleep(300); }
    if (s.wheel) { const [ax, ay] = s.at || [mx, my]; for (let k = 0; k < (s.times || 1); k++) { await mouse('mouseWheel', ax, ay, { deltaX: 0, deltaY: s.wheel }); await sleep(s.gap || 120); } }
    if (s.move) { [mx, my] = s.move; await mouse('mouseMoved', mx, my); }
    if (s.glide) { // smooth mouse path through the given points
      const pts = [[mx, my], ...s.glide], per = Math.max(1, Math.round((s.ms || 600) / 16 / (pts.length - 1)));
      for (let i = 1; i < pts.length; i++) for (let k = 1; k <= per; k++) {
        const t = k / per; mx = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t; my = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
        await mouse('mouseMoved', mx, my); await sleep(16);
      }
    }
    if (s.click) { [mx, my] = s.click; for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await mouse(type, mx, my, { button: 'left', clickCount: 1 }); }
    if (s.clickSel || s.hoverSel) { // real mouse events at the centre of the element the selector finds
      const sel = s.clickSel || s.hoverSel;
      const r = await send('Runtime.evaluate', { expression: `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`, returnByValue: true });
      const p = r.result?.value; if (!p) { problems.push('NOT FOUND ' + sel); } else {
        [mx, my] = p; console.log((s.clickSel ? 'click ' : 'hover ') + sel + ' at ' + p.map(Math.round));
        for (const type of s.clickSel ? ['mouseMoved', 'mousePressed', 'mouseReleased'] : ['mouseMoved']) await mouse(type, mx, my, { button: 'left', clickCount: 1 });
      }
    }
    if (s.holdSel) { // press and hold at the centre of an element, then release
      const r = await send('Runtime.evaluate', { expression: `(() => { const e = document.querySelector(${JSON.stringify(s.holdSel)}); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`, returnByValue: true });
      const p = r.result?.value; if (!p) { problems.push('NOT FOUND ' + s.holdSel); } else {
        [mx, my] = p; console.log('hold ' + s.holdSel + ' at ' + p.map(Math.round) + ' for ' + (s.ms || 1200) + 'ms');
        await mouse('mouseMoved', mx, my); await sleep(60); await mouse('mousePressed', mx, my, { button: 'left', clickCount: 1 });
        await sleep(s.ms || 1200); await mouse('mouseReleased', mx, my, { button: 'left', clickCount: 1 });
      }
    }
    if (s.touch) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
    if (s.swipe) { // a one-finger drag: {swipe:[[x1,y1],[x2,y2]], ms}
      const [[x1, y1], [x2, y2]] = s.swipe, n = 10, ms = s.ms || 300;
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] });
      for (let k = 1; k <= n; k++) { await sleep(ms / n); await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * k / n, y: y1 + (y2 - y1) * k / n }] }); }
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    if (s.down) { [mx, my] = s.down; await mouse('mouseMoved', mx, my); await mouse('mousePressed', mx, my, { button: 'left', clickCount: 1 }); }
    if (s.up) { [mx, my] = s.up; await mouse('mouseReleased', mx, my, { button: 'left', clickCount: 1 }); }
    if (s.hold) { [mx, my] = s.hold; await mouse('mouseMoved', mx, my); await mouse('mousePressed', mx, my, { button: 'left', clickCount: 1 }); await sleep(s.ms || 1500); await mouse('mouseReleased', mx, my, { button: 'left', clickCount: 1 }); }
    if (s.key) {
      const codes = { Escape: 27, ArrowLeft: 37, ArrowRight: 39, ArrowDown: 40, ArrowUp: 38, Tab: 9, Enter: 13, PageDown: 34, Home: 36, End: 35, ' ': 32 };
      for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: s.key, code: s.key === ' ' ? 'Space' : s.key, windowsVirtualKeyCode: codes[s.key] || 0 });
    }
    if (s.eval) { const r = await send('Runtime.evaluate', { expression: s.eval, returnByValue: true, awaitPromise: true }); console.log('eval:', JSON.stringify(r.result?.value ?? r.exceptionDetails ?? r).slice(0, 3000)); }
    if (s.zoom) { const [x, y, w, h] = s.zoom; await shot(s.shot || 'zoom', { x, y, width: w, height: h, scale: s.scale || 2 }); }
    else if (s.shot) await shot(s.shot);
  }
} catch (e) { console.error('ERR', e); }
finally {
  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'PROBLEMS: none');
  try { ws?.close(); } catch {} try { spawn('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} chrome.kill();
}

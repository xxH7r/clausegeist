// Drive Chrome over CDP for dark.html: open a URL, move / glide / click / press-and-hold the mouse, wheel-scroll,
// eval, and take screenshots (optionally clipped and zoomed). Prints console errors, warnings and exceptions.
// usage: node cdp.mjs <url> <prefix> <steps.json>      env: HEADFUL=1 (real GPU), W, H, DPR (viewport)
// Copied from mockups/v1b/dark/tools/cdp.mjs for ghost direction B: port 9352, own profile, own output folder (env OUT overrides).
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
// stop any leftover Chrome that still uses THIS profile (never touches the other agents' Chrome)
const killMine = () => { try { execSync(`powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name='chrome.exe'\\" | ? { $_.CommandLine -like '*_chrome_profile_ghosts_b*' } | % { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"`, { stdio: 'ignore' }); } catch {} };
killMine();
const [url, prefix, stepsArg] = process.argv.slice(2);
const steps = JSON.parse(stepsArg && stepsArg.endsWith('.json') ? readFileSync(stepsArg, 'utf8') : (stepsArg || '[]'));
const outDir = process.env.OUT || 'G:/Kiroween2026/mockups/ghosts/b-distinct/shots';
mkdirSync(outDir, { recursive: true });
const port = 9352;
const W = +(process.env.W || 1440), H = +(process.env.H || 900), DPR = +(process.env.DPR || 1);
const headful = process.env.HEADFUL === '1';
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  ...(headful ? ['--window-position=-2400,0', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--use-angle=d3d11']
    : ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  `--remote-debugging-port=${port}`, `--user-data-dir=G:/Kiroween2026/mockups/_chrome_profile_ghosts_b`,
  '--no-first-run', '--no-default-browser-check', '--hide-crash-restore-bubble', '--disable-features=Translate,TranslateUI', '--disable-extensions', '--hide-scrollbars', `--window-size=${W},${H}`, '--autoplay-policy=no-user-gesture-required',
  '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const logs = [];
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
let mx = 0, my = 0, down = false;
const mouse = (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, button: down || type !== 'mouseMoved' ? 'left' : 'none', buttons: down ? 1 : 0, clickCount: type === 'mouseMoved' ? 0 : 1, ...extra });
try {
  let targets;
  for (let k = 0; k < 40; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; } catch {} await sleep(250); }
  const page = targets.find(t => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result || m.error); pending.delete(m.id); return; }
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(m.params.type)) logs.push(`console.${m.params.type}: ` + m.params.args.map(a => a.value ?? a.description).join(' '));
    if (m.method === 'Runtime.exceptionThrown') logs.push('EXCEPTION: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === 'Log.entryAdded' && ['error', 'warning'].includes(m.params.entry.level)) logs.push(`log.${m.params.entry.level}: ${m.params.entry.text} ${m.params.entry.url || ''}`);
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Log.enable');
  await send('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36' });
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: false });
  await send('Page.navigate', { url });
  let n = 0;
  for (const s of steps) {
    if (s.note) console.log('--', s.note);
    if (s.nav) { await send('Page.navigate', { url: s.nav }); await sleep(300); }
    if (s.wait) await sleep(s.wait);
    if (s.wheel) for (let k = 0; k < (s.times || 1); k++) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: mx || 720, y: my || 450, deltaX: 0, deltaY: s.wheel }); await sleep(s.gap || 120); }
    if (s.move) { [mx, my] = s.move; await mouse('mouseMoved', mx, my); }
    if (s.moveEval) { const r = await send('Runtime.evaluate', { expression: s.moveEval, returnByValue: true }); [mx, my] = r.result.value; await mouse('mouseMoved', mx, my); console.log('moved to', mx, my); }
    if (s.glide) { // glide: [x1, y1, ms] from the current mouse position, ~60 events per second
      const [x1, y1, ms] = s.glide, x0 = mx, y0 = my, k = Math.max(2, Math.round(ms / 16));
      for (let i = 1; i <= k; i++) { const u = i / k, e = u * u * (3 - 2 * u); mx = x0 + (x1 - x0) * e; my = y0 + (y1 - y0) * e; await mouse('mouseMoved', mx, my); await sleep(ms / k); }
    }
    if (s.click) { [mx, my] = s.click; await mouse('mouseMoved', mx, my); down = true; await mouse('mousePressed', mx, my); down = false; await mouse('mouseReleased', mx, my); }
    if (s.down) { [mx, my] = s.down; await mouse('mouseMoved', mx, my); down = true; await mouse('mousePressed', mx, my); }
    if (s.downEval) { const r = await send('Runtime.evaluate', { expression: s.downEval, returnByValue: true }); [mx, my] = r.result.value; await mouse('mouseMoved', mx, my); down = true; await mouse('mousePressed', mx, my); console.log('down at', mx, my); }
    if (s.up) { down = false; await mouse('mouseReleased', mx, my); }
    if (s.hold) { // press-and-hold: [x, y, ms]
      const [x, y, ms] = s.hold; mx = x; my = y; await mouse('mouseMoved', x, y); down = true; await mouse('mousePressed', x, y);
      await sleep(ms); down = false; await mouse('mouseReleased', x, y);
    }
    if (s.eval) { const r = await send('Runtime.evaluate', { expression: s.eval, returnByValue: true, awaitPromise: true }); console.log('eval:', JSON.stringify(r.result?.value ?? r).slice(0, 3000)); }
    if (s.shot) {
      const name = typeof s.shot === 'string' ? s.shot : String(++n).padStart(2, '0');
      const params = { format: 'png' };
      if (s.clip) params.clip = { x: s.clip[0], y: s.clip[1], width: s.clip[2], height: s.clip[3], scale: s.clip[4] || 1 };
      const r = await send('Page.captureScreenshot', params);
      writeFileSync(`${outDir}/${prefix}-${name}.png`, Buffer.from(r.data, 'base64')); console.log('shot', `${prefix}-${name}.png`);
    }
  }
} catch (e) { console.error('ERR', e); }
finally {
  console.log(logs.length ? 'PAGE LOGS:\n' + logs.join('\n') : 'PAGE LOGS: none');
  try { ws?.close(); } catch {} try { chrome.kill(); } catch {} await sleep(400); killMine();
}


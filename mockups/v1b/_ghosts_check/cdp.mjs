// Drive headless Chrome over CDP: open a URL, take screenshots over time, wheel-scroll and click.
// usage: node cdp.mjs <url> <prefix> <steps-json>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const [url, prefix, stepsArg] = process.argv.slice(2);
const steps = JSON.parse(stepsArg && stepsArg.endsWith('.json') ? readFileSync(stepsArg, 'utf8') : (stepsArg || '[]'));
const outDir = 'G:/Kiroween2026/mockups/v1b/_ghosts_check';
mkdirSync(outDir, { recursive: true });
const port = 9351;
const headful = process.env.HEADFUL === '1';
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  ...(headful ? ['--window-position=-2400,0', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--use-angle=d3d11']
    : ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  `--remote-debugging-port=${port}`, `--user-data-dir=G:/Kiroween2026/mockups/_chrome_profile_ghosts`,
  '--no-first-run', '--disable-extensions', '--hide-scrollbars', '--window-size=1440,900', '--autoplay-policy=no-user-gesture-required',
  '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
try {
  let targets;
  for (let k = 0; k < 40; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; } catch {} await sleep(250); }
  const page = targets.find(t => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result || m.error); pending.delete(m.id); } };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36' });
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  let n = 0;
  for (const s of steps) {
    if (s.wait) await sleep(s.wait);
    if (s.wheel) for (let k = 0; k < (s.times || 1); k++) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: s.wheel }); await sleep(s.gap || 120); }
    if (s.move) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: s.move[0], y: s.move[1] });
    if (s.click) { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: s.click[0], y: s.click[1], button: 'left', clickCount: 1 }); }
    if (s.eval) { const r = await send('Runtime.evaluate', { expression: s.eval, returnByValue: true }); console.log('eval:', JSON.stringify(r.result?.value ?? r).slice(0, 2000)); }
    if (s.shot) { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${outDir}/${prefix}-${String(++n).padStart(2, '0')}.png`, Buffer.from(r.data, 'base64')); console.log('shot', n); }
  }
} catch (e) { console.error('ERR', e); }
finally { try { ws?.close(); } catch {} try { spawn('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} chrome.kill(); }


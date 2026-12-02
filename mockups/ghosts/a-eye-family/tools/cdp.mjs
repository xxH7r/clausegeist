// Drive headless Chrome over CDP for the direction-A ghost sheets: open a URL, wait for the page to finish drawing,
// eval, and take screenshots (whole viewport, a clip, or the box of a CSS selector). Prints console errors,
// warnings and exceptions. Copied from mockups/v1b/dark/tools/cdp.mjs; own port 9351, own profile, own output folder.
// usage: node cdp.mjs <url> <steps.json | inline json>      env: HEADFUL=1 (real GPU), W, H, DPR (viewport)
// extra steps: { waitFor: "<js expression>", timeout: ms }  { shotSel: "<css selector>", name: "file-name" (no .png), dir: "<abs dir>" }
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
// stop any leftover Chrome that still uses THIS profile (never touches the other agents' Chrome)
const killMine = () => { try { execSync(`powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name='chrome.exe'\\" | ? { $_.CommandLine -like '*_chrome_profile_ghosts_a*' } | % { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"`, { stdio: 'ignore' }); } catch {} };
killMine();
const [url, stepsArg] = process.argv.slice(2);
const steps = JSON.parse((stepsArg && stepsArg.endsWith('.json') ? readFileSync(stepsArg, 'utf8') : (stepsArg || '[]')).replace(/^\uFEFF/, ''));
const outDir = 'G:/Kiroween2026/mockups/ghosts/a-eye-family/shots';
mkdirSync(outDir, { recursive: true });
const port = 9351;
const W = +(process.env.W || 1600), H = +(process.env.H || 1000), DPR = +(process.env.DPR || 1);
const headful = process.env.HEADFUL === '1';
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  ...(headful ? ['--window-position=-2400,0', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--use-angle=d3d11']
    : ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  `--remote-debugging-port=${port}`, `--user-data-dir=G:/Kiroween2026/mockups/_chrome_profile_ghosts_a`,
  '--no-first-run', '--no-default-browser-check', '--hide-crash-restore-bubble', '--disable-features=Translate,TranslateUI', '--disable-extensions', '--hide-scrollbars', `--window-size=${W},${H}`,
  '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const logs = [];
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJS = async (expression, awaitPromise = true) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise })).result?.value;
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
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: false });
  await send('Page.navigate', { url });
  let n = 0;
  for (const s of steps) {
    if (s.note) console.log('--', s.note);
    if (s.wait) await sleep(s.wait);
    if (s.waitFor) {
      const t0 = Date.now(), lim = s.timeout || 120000; let ok = false;
      while (Date.now() - t0 < lim) { try { if (await evalJS(s.waitFor, false)) { ok = true; break; } } catch {} await sleep(300); }
      console.log(ok ? `waitFor ok after ${Date.now() - t0} ms` : 'waitFor TIMEOUT: ' + s.waitFor);
    }
    if (s.eval) { const v = await evalJS(s.eval); console.log('eval:', JSON.stringify(v).slice(0, 3000)); }
    if (s.shot || s.shotSel) {
      const params = { format: 'png', captureBeyondViewport: true };
      let name = s.name || (typeof s.shot === 'string' ? s.shot : String(++n).padStart(2, '0'));
      if (s.clip) params.clip = { x: s.clip[0], y: s.clip[1], width: s.clip[2], height: s.clip[3], scale: s.clip[4] || 1 };
      if (s.shotSel) {
        const b = await evalJS(`(() => { const r = document.querySelector(${JSON.stringify(s.shotSel)}).getBoundingClientRect(); return [r.left + scrollX, r.top + scrollY, r.width, r.height]; })()`, false);
        params.clip = { x: b[0], y: b[1], width: b[2], height: b[3], scale: s.scale || 1 };
      }
      const r = await send('Page.captureScreenshot', params);
      const dir = s.dir || outDir; mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/${name}.png`, Buffer.from(r.data, 'base64')); console.log('shot', `${dir}/${name}.png`);
    }
  }
} catch (e) { console.error('ERR', e); }
finally {
  console.log(logs.length ? 'PAGE LOGS:\n' + logs.join('\n') : 'PAGE LOGS: none');
  try { ws?.close(); } catch {} try { chrome.kill(); } catch {} await sleep(400); killMine();
}

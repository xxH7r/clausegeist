// Drive headless Chrome over CDP for the direction-C ghost sheets: open a URL, eval, take screenshots
// (optionally clipped and zoomed). Prints console errors, warnings and exceptions.
// usage: node cdp.mjs <url> <prefix> <steps.json | inline json>      env: HEADFUL=1 (real GPU), W, H, DPR (viewport)
// Copied from mockups/v1b/dark/tools/cdp.mjs. Own port 9353, own profile (_chrome_profile_ghosts_c), own output folder,
// and killMine only touches Chrome processes that use this profile (agents A and B run their own Chrome in parallel).
// Extra step option: { shot: 'name', file: 'G:/Kiroween2026/mockups/ghosts/c-green-eyes/x.png' } writes to that path.
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const killMine = () => { try { execSync(`powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name='chrome.exe'\\" | ? { $_.CommandLine -like '*_chrome_profile_ghosts_c*' } | % { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"`, { stdio: 'ignore' }); } catch {} };
killMine();
const [url, prefix, stepsArg] = process.argv.slice(2);
const steps = JSON.parse(stepsArg && stepsArg.endsWith('.json') ? readFileSync(stepsArg, 'utf8') : (stepsArg || '[]'));
const ROOT = 'G:/Kiroween2026/mockups/ghosts/c-green-eyes';
const outDir = ROOT + '/shots';
mkdirSync(outDir, { recursive: true });
const port = 9353;
const W = +(process.env.W || 1600), H = +(process.env.H || 1000), DPR = +(process.env.DPR || 1);
const headful = process.env.HEADFUL === '1';
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  ...(headful ? ['--window-position=-2400,0', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--use-angle=d3d11']
    : ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  `--remote-debugging-port=${port}`, `--user-data-dir=G:/Kiroween2026/mockups/_chrome_profile_ghosts_c`,
  '--no-first-run', '--no-default-browser-check', '--hide-crash-restore-bubble', '--disable-features=Translate,TranslateUI', '--disable-extensions', '--hide-scrollbars', `--window-size=${W},${H}`,
  '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const logs = [];
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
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
  let n = 0;
  for (const s of steps) {
    if (s.note) console.log('--', s.note);
    if (s.nav) { // navigate and wait until the page sets document.title to 'done' (or 'ERR ...')
      await send('Page.navigate', { url: s.nav.startsWith('http') || s.nav.startsWith('file') ? s.nav : url + s.nav });
      for (let k = 0; k < 160; k++) { await sleep(250); const r = await send('Runtime.evaluate', { expression: 'document.title', returnByValue: true }); const t = r.result?.value || ''; if (t === 'done' || t.startsWith('ERR')) { if (t !== 'done') logs.push('TITLE: ' + t); break; } }
    }
    if (s.wait) await sleep(s.wait);
    if (s.eval) { const r = await send('Runtime.evaluate', { expression: s.eval, returnByValue: true, awaitPromise: true }); console.log('eval:', JSON.stringify(r.result?.value ?? r).slice(0, 3000)); }
    if (s.shot) {
      const name = typeof s.shot === 'string' ? s.shot : String(++n).padStart(2, '0');
      const params = { format: 'png' };
      if (s.clip) params.clip = { x: s.clip[0], y: s.clip[1], width: s.clip[2], height: s.clip[3], scale: s.clip[4] || 1 };
      const r = await send('Page.captureScreenshot', params);
      const file = s.file || `${outDir}/${prefix}-${name}.png`;
      writeFileSync(file, Buffer.from(r.data, 'base64')); console.log('shot', file);
    }
  }
} catch (e) { console.error('ERR', e); }
finally {
  console.log(logs.length ? 'PAGE LOGS:\n' + logs.join('\n') : 'PAGE LOGS: none');
  try { ws?.close(); } catch {} try { chrome.kill(); } catch {} await sleep(400); killMine();
}

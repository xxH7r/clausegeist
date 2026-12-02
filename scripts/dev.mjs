// Local dev server: serves site/ and runs api/scan.js at POST /api/scan, like Vercel does.
// Google access for local runs: a short-lived token from the gcloud CLI (refreshed every 45 minutes).
// usage: node scripts/dev.mjs [port]     then open http://localhost:5173/
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SITE = path.join(ROOT, 'site'), PORT = +(process.argv[2] || 5173);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8' };

function token() {
  try { process.env.VERTEX_ACCESS_TOKEN = execSync('gcloud auth print-access-token', { encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'ignore'] }).trim(); console.log('google token ok'); }
  catch (e) { console.log('no google token (scan API will fail):', e.message.split('\n')[0]); }
}
// the Google Cloud project: VERTEX_PROJECT, else the gcloud CLI's current project
if (!process.env.VERTEX_PROJECT) {
  try { process.env.VERTEX_PROJECT = execSync('gcloud config get-value project', { encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) {}
}
token(); setInterval(token, 45 * 60 * 1000).unref();
const scan = require(path.join(ROOT, 'api', 'scan.js'));

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/scan') {
    let raw = ''; req.setEncoding('utf8'); for await (const c of req) raw += c;
    try { req.body = JSON.parse(raw || 'null'); } catch (e) { req.body = raw; }
    return scan(req, res);
  }
  let p = decodeURIComponent(url.pathname); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(SITE, path.normalize(p).replace(/^([/\\])+/, ''));
  if (!file.startsWith(SITE)) { res.statusCode = 403; return res.end(); }
  try {
    const buf = await readFile(file);
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream'); res.setHeader('Cache-Control', 'no-store');
    res.end(buf);
  } catch (e) { res.statusCode = 404; res.end('not found'); }
}).listen(PORT, () => console.log(`Clausegeist dev: http://localhost:${PORT}/`));

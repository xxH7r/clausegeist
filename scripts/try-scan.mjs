// Send a contract file to the local scan API and print a short summary. usage: node scripts/try-scan.mjs <file> [port]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const [file, port = 5173] = process.argv.slice(2);
const text = readFileSync(file, 'utf8');
const t0 = Date.now();
const r = await fetch(`http://localhost:${port}/api/scan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
const j = await r.json();
console.log('status', r.status, 'ms', Date.now() - t0, 'kind', j.kind, 'found', j.ghosts && j.ghosts.length, 'dropped', j.dropped, j.error || '');
for (const g of j.ghosts || []) console.log(`[${g.b + 1}] ${g.trap}/${g.level} "${g.quote.slice(0, 70)}..." -> ${g.says}`);
mkdirSync('G:/Kiroween2026/tmp', { recursive: true });
writeFileSync('G:/Kiroween2026/tmp/last-scan.json', JSON.stringify(j, null, 2));

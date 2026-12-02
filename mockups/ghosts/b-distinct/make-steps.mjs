// Writes t-all.json: render every species sheet in one Chrome session, print the readability check, screenshot it.
import { writeFileSync } from 'node:fs';
const base = 'file:///G:/Kiroween2026/mockups/ghosts/b-distinct/';
const keys = ['lock', 'money', 'rules', 'risk', 'rights', 'dispute', 'deadline', 'vague'];
const wait = { eval: "new Promise(r => { const t = () => (document.title.startsWith('done') || document.title.startsWith('ERR')) ? r(document.title) : setTimeout(t, 100); t(); })" };
const read = { eval: "JSON.stringify((window.READ || []).map(r => r.panel + ' ' + r.changed + '/' + r.total + (r.hit.length ? ' ' + r.hit.join(',') : '')))" };
const steps = [];
keys.forEach((k, i) => { if (i) steps.push({ nav: base + 'sheet.html?s=' + k }); steps.push(wait, read, { shot: k }); });
writeFileSync('t-all.json', JSON.stringify(steps, null, 1));
writeFileSync('t-one.json', JSON.stringify([wait, read, { shot: 'sheet' }], null, 1));
// final exports (run with OUT=<this folder>, prefix B): B-1-lock.png ... B-8-vague.png
const fin = [];
keys.forEach((k, i) => { if (i) fin.push({ nav: base + 'sheet.html?s=' + k }); fin.push(wait, read, { shot: (i + 1) + '-' + k }); });
writeFileSync('t-final.json', JSON.stringify(fin, null, 1));
writeFileSync('t-final-overview.json', JSON.stringify([wait, { shot: '0-overview' }], null, 1));

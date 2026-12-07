// Smoke test: serves this repo, opens the app at iPhone size with a fixed clock and made-up data,
// visits every tab and page, saves screenshots to tests/out/, and exits with code 1 on any console error.
// Run from the repo root after building:  node tests/smoke.js
// Needs Playwright with Chromium (require('playwright')).
const { chromium } = require('playwright');
const fs = require('fs'), http = require('http'), path = require('path');

const ROOT = path.join(__dirname, '..'), OUT = path.join(__dirname, 'out');
const TIME = process.env.SMOKE_TIME || '2026-12-07T18:00:00Z';
const mime = f => f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : f.endsWith('.json') || f.endsWith('.webmanifest') ? 'application/json'
  : f.endsWith('.woff2') ? 'font/woff2' : f.endsWith('.png') ? 'image/png' : 'application/octet-stream';

// made-up data only: never put real names, employers or banks in here
const SEED = {
  'dr:seeded': true,
  'dr:settings': { name: 'Sam', limit: 150, weekStart: 5 },
  'dr:spends': [
    { id: 's1', d: '2026-12-05', a: 24.5, c: 'food', n: 'Food shop', t: 1 },
    { id: 's2', d: '2026-12-06', a: 13, c: 'takeaway', n: 'Pizza', t: 2 },
    { id: 's3', d: '2026-12-07', a: 6.99, c: 'bits', n: 'Phone case', t: 3 }
  ],
  'dr:debts': [
    { id: 'd1', n: 'Overdraft', k: 'overdraft', bal: 120, start: 300, pay: 0, apr: 0, o: 0, since: '2026-12-01', hist: [{ d: '2026-12-01', bal: 300 }, { d: '2026-12-04', bal: 120 }] },
    { id: 'd2', n: 'Loan', k: 'loan', bal: 2500, start: 2500, pay: 150, apr: 12, o: 1, since: '2026-12-01', hist: [{ d: '2026-12-01', bal: 2500 }] }
  ],
  'dr:todo': [{ id: 't1', t: 'Book a haircut', d: '2026-12-07', o: 1 }, { id: 't2', t: 'Return parcel', d: '2026-12-07', o: 2, done: '2026-12-07', at: 1 }],
  'dr:diary:2026-12-06': { t: 'Quiet day. Gym in the morning, film in the evening.', at: 1 },
  'dr:mood:2026-12-06': { v: 4, note: '' }
};
const ROUTES = ['#today', '#money', '#money/debts', '#gym', '#yoga', '#diary', '#diary/2026-12-06', '#today/week'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((q, r) => {
    let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (f.endsWith(path.sep) || f.endsWith('/')) f = path.join(f, 'index.html');
    fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime(f) }); r.end(b); });
  }).listen(0);
  const browser = await chromium.launch(), errs = [];
  const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.clock.install({ time: new Date(TIME) });
  await p.addInitScript(seed => { if (localStorage.getItem('dr:seeded')) return; for (const k in seed) localStorage.setItem(k, JSON.stringify(seed[k])); }, SEED);
  const U = 'http://localhost:' + srv.address().port + '/';
  for (const r of ROUTES) {
    await p.goto(U + r); await p.waitForTimeout(900);
    const name = r.replace('#', '').replace(/\//g, '-') || 'today';
    await p.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('ok', r);
  }
  await browser.close(); srv.close();
  if (errs.length) { console.error('ERRORS\n' + errs.join('\n')); process.exit(1); }
  console.log('no console errors; screenshots in tests/out/');
})();

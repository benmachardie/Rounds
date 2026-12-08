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
  'dr:mood:2026-12-06': { v: 4, note: '' },
  'dr:pays': [
    { id: 'p1', d: '2026-09-26', a: 1100, src: 'Wages', t: 1 }, { id: 'p2', d: '2026-10-24', a: 1150, src: 'Wages', t: 2 },
    { id: 'p3', d: '2026-11-28', a: 1200, src: 'Wages', t: 3 }, { id: 'p4', d: '2026-12-05', a: 1240, src: 'Wages', t: 4 }
  ],
  'dr:bills': [{ d: 1, n: 'Phone', a: 25 }, { d: 15, n: 'Gym', a: 30 }, { d: 20, n: 'Car insurance', a: 90 }],
  'dr:proj': { save: 400 },
  'dr:gym': [
    { id: 'g0', d: '2026-11-29', ex: 'Deadlift', k: 'w', sets: [{ w: 135, r: 5 }], t: 1 },
    { id: 'g1', d: '2026-12-05', ex: 'Bench press', k: 'w', sets: [{ w: 80, r: 6 }, { w: 60, r: 10, dr: true }], t: 2 },
    { id: 'g2', d: '2026-12-06', ex: 'Deadlift', k: 'w', sets: [{ w: 140, r: 5 }, { w: 140, r: 5 }], t: 3 }
  ],
  'dr:say': 'Deadlift 155 x 5, 3 sets\nLat pulldown 60 x 8, drop 45 x 10\nPull-ups 12, 10, 8\nHyperextension hold 75 sec'
};
// past months of spending, so the 12-month line has something to go on
['2026-09', '2026-10', '2026-11'].forEach((m, i) => SEED['dr:spends'].push(
  { id: 'o' + i + 'a', d: m + '-08', a: 160 + i * 10, c: 'food', n: 'Food shop', t: 10 + i }, { id: 'o' + i + 'b', d: m + '-18', a: 70, c: 'takeaway', n: 'Takeaway', t: 20 + i }));
const ROUTES = ['#today', '#money', '#money/debts', '#money/all', '#money/learn', '#gym', '#gym/say', '#yoga', '#diary', '#diary/2026-12-06', '#today/week'];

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
  const fail = m => errs.push('check: ' + m);
  // the clock ticks over a minute, so anything the live clock calls runs at least once
  await p.goto(U + '#today'); await p.waitForTimeout(500);
  const before = await p.$eval('.clockbig', e => e.textContent);
  try { await p.clock.runFor(61000); } catch (e) { fail('clock tick threw: ' + e.message.split('\n')[0]); }
  await p.waitForTimeout(300);
  if ((await p.$eval('.clockbig', e => e.textContent)) === before) fail('clock did not tick');
  const ls = k => p.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), k);
  // describe a workout: the seeded note reads as 4 exercises, saves, and lands back on Gym
  await p.goto(U + '#gym/say'); await p.waitForTimeout(700);
  const rows = await p.$$eval('#say-out .say-row', r => r.map(x => x.querySelector('b').textContent));
  if (rows.join('|') !== 'Deadlift|Lat pulldown, wide grip|Pull-ups|Hyperextension hold') fail('say rows: ' + rows.join('|'));
  const warn = await p.$$eval('#say-out .say-n.warn', r => r.map(x => x.textContent).join(' '));
  if (!/Up 15 kg/.test(warn)) fail('no-ego warning missing: ' + warn);
  await p.fill('#say-in', 'Bench 82.5 x 8\nBJJ 60 min'); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'gym-say-typed.png') });
  await p.click('[data-act="say-save"]'); await p.waitForTimeout(900);
  const g = await ls('dr:gym'), bj = await ls('dr:bjj');
  if (!g || g.length !== 4 || g[3].ex !== 'Bench press' || g[3].sets[0].w !== 82.5) fail('say save: ' + JSON.stringify(g && g[3]));
  if (!bj || bj.length !== 1 || bj[0].min !== 60) fail('say bjj: ' + JSON.stringify(bj));
  if (!(await p.evaluate(() => location.hash)).startsWith('#gym')) fail('say did not go back to Gym');
  await p.screenshot({ path: path.join(OUT, 'gym-after-save.png') });
  // money in: the sheet adds to this month
  await p.goto(U + '#money'); await p.waitForTimeout(700);
  await p.click('.mh [data-act="in-add"]'); await p.waitForTimeout(700);
  await p.fill('#in-amt', '50'); await p.fill('#in-src', 'Sold a jacket');
  await p.screenshot({ path: path.join(OUT, 'money-in.png') });
  await p.click('#sheet-r [data-act="in-save"]'); await p.waitForTimeout(800);
  const pays = await ls('dr:pays');
  if (!pays || pays.length !== 5 || pays[4].src !== 'Sold a jacket') fail('money in save: ' + JSON.stringify(pays && pays[4]));
  // a bill's price changes: tap it, type the new amount, save
  await p.click('.bills [data-act="bill-edit"]:has-text("Gym")'); await p.waitForTimeout(700);
  await p.fill('#bl-amt', '28.99');
  await p.screenshot({ path: path.join(OUT, 'money-bill-edit.png') });
  await p.click('#sheet-r [data-act="bill-save"]'); await p.waitForTimeout(800);
  const gb = (await ls('dr:bills')).find(b => b.n === 'Gym');
  if (!gb || gb.a !== 28.99 || gb.d !== 15) fail('bill edit: ' + JSON.stringify(gb));
  // the 12-month line: 400 saved now, plus what's left each month
  const end = await p.$eval('.pj-top .big', e => e.textContent);
  if (!/^£[\d,]+$/.test(end)) fail('projection end: ' + end);
  await p.click('[data-act="proj-edit"]'); await p.waitForTimeout(700);
  await p.screenshot({ path: path.join(OUT, 'money-proj-edit.png') });
  await p.click('#sheet-l [data-act="sheet-close"]'); await p.waitForTimeout(600);
  // learn: a lesson opens in a sheet
  await p.goto(U + '#money/learn'); await p.waitForTimeout(700);
  await p.click('[data-act="lesson"][data-i="0"]'); await p.waitForTimeout(800);
  if ((await p.$eval('#sheet-t', e => e.textContent)) !== 'Where your money goes') fail('lesson title');
  await p.screenshot({ path: path.join(OUT, 'learn-lesson.png') });
  console.log('ok interactions');
  await browser.close(); srv.close();
  if (errs.length) { console.error('ERRORS\n' + errs.join('\n')); process.exit(1); }
  console.log('no console errors; screenshots in tests/out/');
})();

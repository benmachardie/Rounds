// Checks the "describe a workout" reader without a browser: loads the gym modules with a tiny fake page,
// then reads made-up workout notes and compares what comes out.  Run:  node tests/say.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..', 'src');
const store = {};
const el = () => new Proxy(function () {}, { get: (t, k) => k === 'classList' ? { add() {}, remove() {}, toggle() {}, contains: () => false } : k === 'style' ? {} : k === 'dataset' ? {} : el(), apply: () => el(), set: () => true });
const ctx = {
  console, Date, Math, JSON, Number, String, Array, Object, Set, Map, RegExp, Proxy, parseFloat, encodeURIComponent, decodeURIComponent, setTimeout, clearTimeout,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() {}, documentElement: el(), createElement: () => el(), body: el(), visibilityState: 'visible' },
  navigator: {}, requestAnimationFrame() {}, performance: { now: () => 0 }
};
ctx.window = ctx;
vm.createContext(ctx);
const js = ['core.js', 'gym.js', 'body.js', 'say.js'].map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
vm.runInContext('"use strict";\n' + js + '\nglobalThis.T={sayRead,sayChecks,setText,lastSummary};', ctx);
const T = ctx.T;

let fails = 0;
const show = it => it.bjj ? 'BJJ ' + it.bjj.t + ' ' + it.bjj.min + 'min' + (it.bjj.rounds ? ' ' + it.bjj.rounds + 'r' : '') : it.n + ' [' + it.k + '] ' + (it.ok ? T.lastSummary({ k: it.k, sets: it.sets }) : (it.nosets ? 'no sets' : 'bad'));
function check(text, want) {
  const got = T.sayRead(text).items.map(show);
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) { fails++; console.log('FAIL', JSON.stringify(text), '\n  got ', JSON.stringify(got), '\n  want', JSON.stringify(want)); }
}
check('Deadlift 140 x 5, 3 sets', ['Deadlift [w] 3 sets of 140 kg × 5']);
check('deadlift 3x5 at 140', ['Deadlift [w] 3 sets of 140 kg × 5']);
check('Lat pulldown 60kg x 8, drop 45 x 10', ['Lat pulldown, wide grip [w] 60 kg × 8, drop 45 kg × 10']);
check('pulldowns 60x8 dropped to 45 for 10', ['Lat pulldown, wide grip [w] 60 kg × 8, drop 45 kg × 10']);
check('Pull-ups 12, 10, 8', ['Pull-ups [b] 12 reps, 10 reps, 8 reps']);
check('pull ups 3x8', ['Pull-ups [b] 3 sets of 8 reps']);
check('Hyperextension hold 75 sec', ['Hyperextension hold [t] 75 sec']);
check('hypers 3x12', ['Hyperextensions [b] 3 sets of 12 reps']);
check('hyper hold 1:15', ['Hyperextension hold [t] 75 sec']);
check('bench 80 for 6 then 60 for 10', ['Bench press [w] 80 kg × 6, 60 kg × 10']);
check('incline db press 32 x 8', ['Incline dumbbell press [w] 32 kg × 8']);
check('Rows 3 x 10 at 50', ['Row [w] 3 sets of 50 kg × 10']);
check('seated row 3 sets of 10 at 55kg', ['Seated cable row [w] 3 sets of 55 kg × 10']);
check('squat 5x5 100', ['Squat [w] 5 sets of 100 kg × 5']);
check('curls 15kg x 12 x 3', ['Bicep curl [w] 3 sets of 15 kg × 12']);
check('zercher squats 3x10x60', ['Zercher squat [w] 3 sets of 60 kg × 10']);
check('plank 3 x 60s', ['Plank [t] 3 sets of 60 sec']);
check('Run 5k in 28 min', ['Run [t] 5 km, 28 min']);
check('BJJ 90 min', ['BJJ gi 90min']);
check('rolled 6 rounds no gi', ['BJJ nogi 60min 6r']);
check('lateral raises 12kg x 10, 8kg x 12', ['Lateral raise [w] 12 kg × 10, 8 kg × 12']);
check('face pulls 3x15 at 20', ['Face pull [w] 3 sets of 20 kg × 15']);
check('weighted pull ups +10 x 6', ['Pull-ups [w] 10 kg × 6']);
check('dips bw x 12', ['Dips [w] BW × 12']);
check('leg press 200 x 10, warm up 100 x 10', ['Leg press [w] 200 kg × 10']);
check('Deadlift 140x5\nZercher squat 80 x 8\nPlank 60s', ['Deadlift [w] 140 kg × 5', 'Zercher squat [w] 80 kg × 8', 'Plank [t] 60 sec']);
check('bench 185lbs x 5', ['Bench press [w] 84 kg × 5']);
check('ez bar curl 30 x 10', ['EZ-bar curl [w] 30 kg × 10']);
check('calf raises 3x15 at 80', ['Standing calf raise [w] 3 sets of 80 kg × 15']);
check('walking lunges 20kg 3x12', ['Walking lunges [w] 3 sets of 20 kg × 12']);
check('battle ropes 3 x 30s', ['Battle ropes [t] 3 sets of 30 sec']);
check('battle ropes 45s', ['Battle ropes [t] 45 sec']);
check('db curl 14s x 10', ['Dumbbell curl [w] 14 kg × 10']);
check('shoulder press 3x8 at 60', ['Plate-loaded shoulder press [w] 3 sets of 60 kg × 8']);
check('lunges 3x12 at 16', ['Walking lunges [w] 3 sets of 16 kg × 12']);
check('lat pulldown 3 sets', ['Lat pulldown, wide grip [b] no sets']);
check('bike 30', ['Bike [t] 30 min']);
check('hanging leg raise 3x12', ['Hanging leg raise [b] 3 sets of 12 reps']);
check('Lat pulldown superset 70 x 6 then 50 x 10', ['Lat pulldown, wide grip [w] 70 kg × 6, drop 50 kg × 10']);
check('incline db 30s for 8', ['Incline dumbbell press [w] 30 kg × 8']);
check('dips +20 x 8, bw x 12', ['Dips [w] 20 kg × 8, BW × 12']);
check('foam rolling 10 min', ['Foam rolling [t] 10 min']);
check('Suitcase carry 30kg 40s each side', ['Suitcase carry [wt] 30 kg, 40 sec']);
check('Neck isometrics 2 x 10s each way', ['Neck isometrics [t] 2 sets of 10 sec']);
check('deadlift warm up 60 x 10, 140 x 5, drop 100 x 8', ['Deadlift [w] 140 kg × 5, drop 100 kg × 8']);
check('Bench 80 x 8 7 6', ['Bench press [w] 80 kg × 8, 80 kg × 7, 80 kg × 6']);
check('• Deadlift 140x5\n• Pull ups 3x8', ['Deadlift [w] 140 kg × 5', 'Pull-ups [b] 3 sets of 8 reps']);
check('good session', []);
check('deadlfit 120 x 5', ['Deadlift [w] 120 kg × 5']);
// muscles: the main ones for a few
const mus = t => T.sayRead(t).items[0].mus.p.join(',');
[['Deadlift 140x5', 'glutes,hamstrings,lowerback'], ['hanging leg raise 3x12', 'abs'], ['Run 5k', 'quads,calves'], ['crunches 3x20', 'abs'], ['incline walk 20 min', 'quads,calves'], ['face pulls 3x15', 'reardelts,upperback'], ['upright row 3x10 at 30', 'traps,sidedelts']]
  .forEach(([t, w]) => { const g = mus(t); if (g !== w) { fails++; console.log('FAIL muscles', t, 'got', g, 'want', w); } });
// no ego: a big jump gets flagged, more reps get praised
store['dr:gym'] = JSON.stringify([{ id: 'a', d: '2026-12-01', ex: 'Bench press', k: 'w', sets: [{ w: 80, r: 6 }], t: 1 }]);
const note = t => T.sayChecks(T.sayRead(t).items[0], '2026-12-07').map(x => x[0] + ':' + x[1]).join(' | ');
[['bench 100 x 5', /^warn:Up 20 kg/], ['bench 80 x 7', /^good:1 more rep/], ['bench 82.5 x 8', /good:Up 2.5 kg.*good:8 reps\. Add 2\.5 kg/]]
  .forEach(([t, re]) => { const g = note(t); if (!re.test(g)) { fails++; console.log('FAIL checks', t, 'got', g); } });
console.log(fails ? fails + ' failed' : 'all say checks passed');
process.exit(fails ? 1 : 0);

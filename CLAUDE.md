# Working on Rounds

Rounds is a personal phone app (a PWA) served by GitHub Pages from this repo's `main` branch: https://benmachardie.github.io/Rounds/. Everything a person logs stays in their own browser's storage. There is no server.

Tabs: Today (clock, morning and night routines, to-dos), Money (weekly spending, the month card, debts, bills), Gym, Yoga, Diary.

## Files

- `src/` is the source. `build.py` joins it into `index.html` (one file with inline CSS and JS), and writes `manifest.webmanifest` and `sw.js`. Never edit `index.html` by hand: edit `src/`, then build.
- `src/markup.html`: the app shell (views, tab bar, sheet, toast).
- `src/style.css`: all styles. Colour tokens sit at the top. Put new styles in a labelled block at the end.
- JS modules, joined in this order inside one function: `core` (helpers, storage `S`, icons `IC`, `renderAll`, `vt`), `sky` (animated sky), `routines` (morning and night steps, the full-screen player), `yoga`, `stretch`, `gym`, `body` (muscle map), `money`, `debts`, `work` (not linked any more), `todo`, `recap` (Sunday recap), `diary`, `today`, `settings`, `main` (router, tabs, gestures, start-up). A new module goes in `MODULES` in `build.py`.
- `src/sw.js`: the service worker. Pages load network-first, so a new `index.html` shows on the next open. Bump `rounds-vN` when cached files (icons, fonts) change.

## Patterns

- Tabs: `TABS` and `TITLES` in `main.js`. Each tab renders into `#v-<tab>` from a function pushed onto `RENDER`.
- Pages inside a tab: `PAGES.push({re, title, parent, render, right})`, with routes like `#money/debts`.
- Taps: `data-act="name"` on an element calls `ACTS.name(el)`.
- Sheets: `openSheet({title, action: [label, act], body}, src)` and `closeSheet()`.
- Helpers: `sec(title, html, meta)`, `lt(title, sub)`, `icon(name, colour)`, `cu(id, value, format)` for rolling numbers, `money()`, `toast(message, undo)`, `haptic()`, `vt(fn, kind)` for view transitions, `calm()` for reduced motion.
- Storage: `S.get / set / del / keys`. Every key starts with `dr:`. The day rolls over at 4am (`dayKey()`). One-off data changes go in a guarded migration (see `dr:gen7` in `money.js`).
- Backups in Settings export every `dr:` key. Restoring merges them.

## Look and words

- Dark, smooth and Apple-like: big display numbers, rounded cards, one accent colour per screen.
- Words are short and plain, in sentence case, with no emoji. One action per line. Buttons say what they do.
- Keep it simple. The owner asked for fewer features, done well.

## Privacy

- No real names, employers, banks or habits in code, comments, tests or commits. Use made-up data.
- Optional check: `ROUNDS_BLOCKLIST="word1,word2" python3 build.py` fails if any of those words ends up in the app.

## Build, test, ship

1. `python3 build.py && node --check .build/check.js`
2. `node tests/smoke.js`: opens every tab at iPhone size with made-up data, saves screenshots to `tests/out/`, and fails on any console error. Add checks for what you changed.
3. Look at the screenshots and fix anything that looks off.
4. Commit to `main` and push. Pages deploys in about a minute. Check it with `gh api repos/benmachardie/Rounds/actions/runs --jq '.workflow_runs[0] | "\(.head_sha[0:7]) \(.status) \(.conclusion)"'`.
5. Tell the owner to close the app fully and open it again.

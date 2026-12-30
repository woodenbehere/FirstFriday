# First Fridays — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand**. A hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Edit `src/`. Prayer texts (English and Latin) are in `src/js/data/`. New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer follows it automatically.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. Update the Code Compendium to match (see its section below).
5. Add a section to `CHANGELOG.md`.
6. Commit and push to `main`. CI runs the build check, lint and the smoke test.
7. `node tools/build.mjs --copies` writes `dist/FirstFridays-standalone.html` and `dist/FirstFridays-blank.html` for JD.

## Things to keep

- **Never change a published id**: achievement ids, the set names (`rep`, `before`, `after`, `hour`, `conf`) and the parts (`mass`, `communion`, …) are what's saved on phones.
- A Friday is kept by Mass and Communion. Confession is tracked but never undoes a Friday (the parish page gives two views).
- The traditional prayers match the Prayer Repository app word for word. Scripture is copied from a public-domain source file, never from memory. A new prayer says "Written for this app" in `from`. Flag any new Latin for review.
- Personal history never goes into the repo or the copies: everything lives in the phone's localStorage.
- Keep game controller support (✕ next, ○ back, right stick scrolls) and "pick up where I left off" working.
- Don't name a function `fmt`, `rec`, `print`, `table`, `svg` or `chart`: the compendium's live examples use those names.

## The Code Compendium

`compendium/` is a companion app that explains every line of the code (https://woodenbehere.github.io/FirstFriday/compendium/). Its content is in `docs/compendium/`; `node tools/compendium.mjs` builds it into `compendium/data/`. After every change to the app:

- `node tools/compendium.mjs --status` lists new files with no explanation and blocks whose code changed.
- Re-read each stale block's code, rewrite the explanation where it's no longer true, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
- A new file needs `docs/compendium/files/<id>.md` (and a folder in `book.json` if the folder is new). A removed function: remove its block.
- Chapters and live examples that describe changed behaviour: update them too (search `docs/compendium` for the names involved).
- New screens: add smoke screenshots (`node tools/smoke.mjs --out=/tmp/smk && python3 tools/compendium-shots.py /tmp/smk`) and captions in `shots.json`.
- Fixed items come off `docs/compendium/issues.md`; new findings go on.
- `node tools/compendium.mjs --check` and `node tools/try-check.js` must pass before pushing.
- `marked` and `acorn` are pinned to exact versions in `check.yml` and `package.json`, because another version can write `compendium/data/` differently and fail CI. If `--check` fails on GitHub but passes here, compare versions first.

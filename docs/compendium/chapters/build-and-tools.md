---
title: The build and the tools
summary: How index.html is made from src/, how the version is kept in one place, and the checks run before every release.
---
Everything here runs with Node.js, from the project folder. In VS Code, **Ctrl+Shift+B** builds, and **Terminal › Run Task** lists the rest.

## Building

[[tools/build.mjs]] puts the joined stylesheets and scripts into the template and writes `index.html`. Spaces and comments are removed, but **names are kept**, so the browser's console can still reach `state` or `firstFriday('2027-01')`. `--dev` writes it unminified; `--copies` also writes two standalone files to `dist/` that open straight from the phone's files.

## One version number

The version lives only in [[sw.js]], as `VERSION`. Changing it is what makes phones fetch the new page. The build copies it into the footer, and [[tools/version.mjs]] bumps it and rebuilds in one step.

## Checks

| Command | What it checks |
|---|---|
| `node tools/build.mjs --check` | That `index.html` matches `src/` |
| `npx eslint src/js` | Names used but never defined, duplicate keys and the like |
| `node tools/smoke.mjs` | Uses the app in a real browser at three widths, light and dark |
| `node tools/compendium.mjs --check` | That this book is up to date with the code |
| `node tools/try-check.js` | That every live example runs |

GitHub runs the same checks on every push ([[.github/workflows/check.yml]]).

## Releasing

1. Edit `src/`, then `node tools/version.mjs`.
2. `node tools/codemap.mjs`, and the checks above.
3. Update this book: `node tools/compendium.mjs --status` lists what needs review.
4. Add to `CHANGELOG.md`, commit and push.

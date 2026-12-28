# First Fridays

Keep the nine First Fridays in reparation to the Sacred Heart of Jesus. The Sacred Heart on the main screen fills by a ninth for each Friday kept. For every First Friday, mark Mass, Holy Communion, Confession (within eight days), the prayers of reparation, and the Holy Hour on the Thursday night. Five sets of prayers to swipe through, the Twelve Promises, 37 achievements, an intentions journal, and a calendar file with reminders. It works offline and installs to the home screen. Everything stays on the phone, behind a PIN.

Use it: https://woodenbehere.github.io/FirstFriday/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/FirstFriday/compendium/ explains every line of the code, with live examples you can edit and run, and a list of possible improvements. It installs as its own app (the Sacred Heart with a CC seal).

## The devotion, and where the words come from

- It follows [this parish page](https://holycross-olog.vermontcatholic.org/nine-first-fridays-devotion-of-reparation-to-the-sacred-heart-of-our-lord). A Friday counts when **Mass and Communion** are marked. The page gives two views on Confession, so the app tracks it but never lets it undo a Friday.
- **Traditional prayers** are the same texts as in the Prayer Repository app. **Scripture** is copied by a script from Douay-Rheims and Clementine Vulgate files. **"Written for this app"** under a prayer means it's new, not an approved text.

## Working on the code

The app is one page, `index.html`, but that file is **built** from `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the prayers, the five sets, the promises, the verses
  js/core/                 settings, saved data, First Friday dates, how a nine stands
  js/heart/                the Sacred Heart and the nine Fridays around it
  js/home/                 the main screen's cards, and render()
  js/fridays/              marking a Friday, reflections, beginning a nine, the calendar file
  js/prayers/              the prayer sheet: icons, swipe, controller, finishing, resuming, Latin
  js/promises/             the Promises sheet
  js/achievements/         the achievements and their medals
  js/ui/                   pop-ups, toast, petals, saving a file
  js/app/                  theme, backup, journal, install, PIN, start-up
tools/                     build, code map, version bump, smoke test, compendium
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script, so no file needs `import`.

### Where to change things

| To change | Edit |
|---|---|
| the words of a prayer | `src/js/data/0010-prayers.js` |
| which prayers are in a set | `src/js/data/0020-prayer-sets.js` |
| the promises and conditions | `src/js/data/0030-promises.js` |
| what can be marked, and when | `PARTS` in `src/js/core/0100-settings-and-state.js` |
| achievements | `src/js/achievements/0700-achievement-list.js` |
| colours | the top of `src/css/0010-theme-and-layout.css` |

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). **Ctrl+Shift+B** builds. **Terminal › Run Task** has the rest. **Ctrl+P** and a file name, or **Ctrl+Shift+O** and a function name, gets you anywhere fast.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug |
| `node tools/build.mjs --copies` | Also write the standalone and blank copies to `dist/` |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint |
| `node tools/smoke.mjs` | Use the app at 344, 390 and 884 px, light and dark |
| `node tools/compendium.mjs` | Rebuild the compendium (`--status` lists what needs review) |

The steps for releasing a change are in [CLAUDE.md](CLAUDE.md).

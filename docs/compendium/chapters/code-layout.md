---
title: How the code is laid out
summary: One page built from 38 small script files that run as a single script.
---
The app is one web page, `index.html`, with everything inside it. But nobody edits `index.html`: it's **built** from the files in `src/` ([[build-and-tools]]).

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and the markup for the cards and pop-ups |
| `src/css/` | The styles, 10 files, joined in number order |
| `src/js/data/` | The words: prayers, sets, promises, verses |
| `src/js/core/` | Settings, saved data, dates, how a nine stands |
| `src/js/heart/` | The Sacred Heart and the nine Fridays |
| `src/js/home/` | The main screen's cards, and `render()` |
| `src/js/fridays/` | Marking, reflections, beginning a nine, the calendar file |
| `src/js/prayers/` | The prayer sheet |
| `src/js/promises/` | The Promises sheet |
| `src/js/achievements/` | The achievements and their medals |
| `src/js/ui/` | Pop-ups, toast, petals, saving a file |
| `src/js/app/` | Theme, backup, journal, install, PIN, start-up |
| `src/types/app.d.ts` | The saved data described, for VS Code |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**. Because they become one script, they share **one scope**: a function in `core/` can be called from `prayers/` with no `import`.

Order matters only for code that **runs at once** when the page loads. [[app/0950-start-up.js]] draws the main screen, so it comes last. Numbers go up in tens, so a new file can slot in between two others.

## Generated files

`index.html`, `CODEMAP.md`, `tools/globals.json` and `compendium/data/` are written by the tools; editing them by hand would only be overwritten.

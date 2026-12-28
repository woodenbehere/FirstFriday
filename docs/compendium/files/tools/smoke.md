---
title: The smoke test
summary: Opens the real app in headless Chrome at three widths, light and dark, and walks through it the way it's used.
---
A "smoke test" is the quick check that nothing is on fire: it doesn't test every case, but it uses the app the way a person does and fails on any script error. It also takes the screenshots this book shows. See [[build-and-tools]].

@@ ^
**Finding a browser.** It loads Playwright (a library that drives a real browser), finds Chrome, and decides where the screenshots go (`smoke-out/`, or `--out=DIR`).

@@ "const TYPES ="
**A tiny web server** for the repo, so the page, the service worker and the manifest load as they would from GitHub Pages.

@@ "const browser ="
**Three widths, two themes**: 344 px (a Samsung Fold, folded), 390 px (an iPhone) and 884 px (the Fold unfolded), each in light and dark. The phone's clock is **set to 28 December 2026**, so the test sees the same dates whenever it's run. Google Fonts are blocked, so the screenshots use the fallback fonts.

@@ "const hasPin ="
**The PIN.** The test makes the PIN 1234, waiting for the app's own 140 ms pause after the fourth digit ([[press]]), and checks that the footer shows the version from `sw.js`.

@@ "/* ---- walk-through"
**Helpers**: `must` fails the step if something isn't true in the page; `goTo` moves the clock to another day, reloads and unlocks; `closeMedal` closes an achievement pop-up if there is one.

@@ "await step('dates'"
**The calendar arithmetic**, against dates known from the Church's calendar: four First Fridays, three Easters, the feast of the Sacred Heart in 2027 and Good Friday in 2026.

@@ "await step('begin a nine'"
**Beginning, and keeping, a First Friday**: Mass can't be marked before the Friday, Confession can; on 1 January Mass alone doesn't keep the Friday, Mass and Communion do; and taking a mark off asks first.

@@ "/* sample history"
**Sample history** (made up, never anyone's real prayers): a nine with four Fridays kept, seen on the fifth; one finished in 2026; and one set aside.

@@ "await step('another Friday'"
**The prayers**: the sheet opens on Reparation, steps by **Prayed ›**, picks up where it was after closing, and marks the Friday when it's finished. Then every step of every set is opened, to check that it has words and isn't wider than the screen.

@@ "await step('the promises'"
**The other screens**: the twelve promises, the calendar file (nine entries, no line over 75 bytes), that a half-written reflection survives locking and closing the app, the achievements, the journal, and that a damaged backup is refused.

@@ "await step('a missed Friday'"
**A missed Friday** shows the note. **The ninth Friday** is celebrated and fills the heart. Last, the page must not scroll sideways.

@@ "await ctx.close();"
After the six runs, any problem fails the test with a list of what went wrong and where.

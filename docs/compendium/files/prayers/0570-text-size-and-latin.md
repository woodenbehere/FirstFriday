---
title: Text size and Latin
summary: The a / A buttons, and the English | Latin toggle.
shots: 390-light-10-latin
---
@@ ^
**Seven text sizes**, from 80 % to 160 % of normal, starting at 100 %. The choice is remembered (`firstfridays-data-size`).

@@ applySize
**`applySize()`** sets `--ps` on the sheet's body; every prayer text size in the stylesheet is multiplied by it, so one number resizes the headings, the prayers and the next-prayer box together. **a** greys out at the smallest, **A** at the largest.

@@ setSize
**`setSize(d)`**: one size smaller or larger, saved.

@@ "$('sizeDown').onclick = () => setSize(-1);"
The buttons, and the size applied once at start-up.

@@ "$('langBtn').onclick = () => {"
**English | Latin**: switches the headings, the buttons and every prayer that has Latin (the rest stay in English), remembers the choice, and earns the "Lingua Latina" achievement the first time ([[flagAch]]). The sheet is redrawn in place.

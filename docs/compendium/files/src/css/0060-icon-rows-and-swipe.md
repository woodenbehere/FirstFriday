---
title: Icon rows, the next-prayer box and dialogs
summary: The icons in their three states, the swipe box, lists of promises, and small dialogs.
shots: 390-light-9-litany
---
@@ ^
**The icons** (48 px): outlines, then crimson with a faint glow, then gold when the row is full. One just tapped **pops**: it grows from half size while turning upright, in 0.45 seconds.

@@ ".next-prayer {"
**The next-prayer box**, tinted amber. `touch-action: pan-y` lets the page scroll up and down but hands sideways movements to the swipe code.

@@ "#prayBody {"
**The prayer text**: `--ps` is the reader's text size, and every size is multiplied by it. The promises are a numbered list.

@@ ".dialog {"
**Small dialogs**: rounded all round, with a row of equal buttons.

@@ "select,"
**Lists, dates and errors** in the dialogs.

---
title: Opening, changing set and resuming
summary: Redrawing in place, the set for the day, and picking up where you left off.
---
@@ ^
**`redrawKeepingPlace()`**: draws the sheet again with the same sections open and the same scroll.

@@ setForToday
**`setForToday()`**: the Holy Hour on the Thursday before a First Friday, Reparation on any other day.

@@ openPrayers
**`openPrayers(id)`** opens a set. The strip uses it too, then brings the chosen name into view.

@@ resumePlace
**`resumePlace()`**: with the set partly said, opens the step you're on and jumps to it. With every icon lit but the set not counted, jumps to the button.

@@ alignTo
**`alignTo(t)`**: puts something just under the sticky header. Near the end of the sheet there isn't enough below it to scroll that far, so a spacer at the bottom grows by what's missing.

@@ padReveal
**`padReveal()`**: for the controller, opens the step you're on if it's closed, and says whether it was.

@@ "$('prayBtn').onclick = () => openPrayers();"
The **The Prayers** button, and ×.

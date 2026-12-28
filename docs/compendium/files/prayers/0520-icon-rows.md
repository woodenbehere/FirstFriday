---
title: Icon rows and the next-prayer box
summary: Today's counts, an icon row, and the box that holds the prayer to say next.
shots: 390-light-9-litany
---
@@ ^
**`bdState`**: how many icons are lit in each step of each set, **for today only**, saved on every tap so closing the app doesn't lose your place.

@@ todayKey
**`bdCounts()`**: the counts of the set on show. If the saved day isn't today, they're thrown away and start empty. **`bdSave()`** writes them.

@@ rowLen
**`rowLen`**, **`rowFull`** and **`curStep()`**: a step's number of icons, whether it's finished, and the first that isn't (−1 when all are).

@@ bdRow
**`bdRow(st)`**: the buttons, lit up to the count: crimson, or gold when the row is full. The next one has a tinted background.

@@ nextBox
**`nextBox(st)`**: the prayer to say now, its name, where it's from, and ‹ Back / Prayed ›.

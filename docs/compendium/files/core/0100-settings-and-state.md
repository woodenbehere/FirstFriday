---
title: Settings and saved state
summary: The parts of a First Friday, small helpers, and loading and saving.
---
See [[saved-data]].

@@ ^
**`NINE`** is 9, named so the code reads clearly. Then the storage keys.

@@ $
**Helpers**: **`$`** finds an element by its id; **`esc`** makes typed text safe to put in the page; **`uidGen`** makes an id from the time and some random letters; **`nf`** writes a number with separators.

@@ PARTS
**`PARTS`**: what can be marked for a Friday, and **when**, in days from the Friday. Confession from 8 days before to 8 after; the Holy Hour from the Thursday; Mass, Communion and the prayers from the day itself. There's no last day for those (999), so a forgotten Friday can be marked later.

@@ blankState
**`blankState()`**: an empty app. **Loading** lays what was saved over it, so a field added in a later version always has a value, and ignores anything that isn't this app's data.

@@ save
**`save()`** writes everything after every change. If the phone refuses (its storage is full), it says so instead of failing silently.

@@ current
**`current()`**: the nine on show, or `null` before one is begun.

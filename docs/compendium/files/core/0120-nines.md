---
title: How a nine stands
summary: Kept, today, ahead or missed; how many; and which Friday to show.
---
See [[keeping-a-friday]].

@@ ^
**`fridayOf(n, i)`**: the date of Friday `i` (0 to 8) of a nine. It's worked out from the starting month each time, never stored. **`marks`**: what's marked for it.

@@ isKept
**`isKept`**: Mass **and** Communion. **`isFull`**: everything but the optional Holy Hour.

@@ keptCount
**`keptCount`** and **`isDone`**: how many of the nine, and whether that's all of them.

@@ statusOf
**`statusOf`**: `kept`, `today`, `ahead` or `missed`. "Missed" only means the day has gone by unmarked; marking it later makes it kept.

@@ missedList
**`missedList`**: those Fridays, for the note on the main screen.

@@ focusI
**`focusI`**: which Friday the app opens on. The next one to come, except that a kept Friday without a Confession stays up for the eight days it can still be marked.

@@ pickedI
**`pickedI`** and **`shownI`**: a tapped medallion wins over that.

@@ partFrom
**`partFrom`** and **`partOpen`**: the first day a part can be marked, and whether it has come.

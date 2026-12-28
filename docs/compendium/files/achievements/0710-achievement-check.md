---
title: Working out what's earned
summary: The numbers behind the medals, and showing new ones.
---
@@ ^
**`longestRun(sorted)`**: the most numbers in a row that go up by one: for days in a row, and for months in a row.

@@ achStats
**`achStats()`**: everything counted afresh from the history. Fridays, Confessions and Holy Hours are gathered **by month** in sets, so one marked in two overlapping nines counts once.

@@ achStats / S.total = kept.size;
Months become plain numbers (year × 12 + month), so December and the next January are neighbours and a run can cross the new year, or go from one nine into the next. Then the prayer log: days in a row, the feasts, and the most days in one June.

@@ achPending
**`checkAch(S)`**: anything whose number has reached its goal and isn't in `state.ach` gets today's date and waits in `achPending`. Nothing is ever taken back. When a history arrives with several earned at once, the pop-up says "You've already earned…".

@@ flagAch
**`flagAch(f)`**: notes something history can't show (Latin, the promises, the calendar), once.

@@ flushAch
**`flushAch()`**: shows what's waiting, but only when nothing else is open and the app is unlocked. [[hide]] and [[unlock]] call it again.

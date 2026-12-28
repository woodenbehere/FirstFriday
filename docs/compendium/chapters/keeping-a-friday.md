---
title: Keeping a Friday
summary: What makes a Friday kept, what happens when one is missed, and how the app chooses which to show.
shots: 390-light-7-kept-friday, 390-light-14-missed
---
A Friday is **kept** when Mass and Communion are both marked ([[isKept]]). That is the promise's own condition. The parish page gives two views on Confession, so it's tracked beside them and never decides.

```try
id: friday-status
title: How five Fridays stand on a given day
kind: rules
show: statusOf, focusI
cut: today
inputs: 7 May, the fifth = '2027-05-07' | 10 May, not marked = '2027-05-10' | 6 March = '2027-03-06' | 20 March = '2027-03-20'
ideas: Mass without Communion: change `3: both` to `3: { mass: 1 }` and see April go by as missed | Keep a kept Friday on show longer: change `-8` to `-20`
---
today = () => fromKey(input);
const both = { mass: 1, communion: 1 };
const n = { first: '2027-01', fridays: { 0: both, 1: both, 2: both, 3: both } };
table([0, 1, 2, 3, 4, 5].map(i => [i + 1, fmtShort(fridayOf(n, i)), statusOf(n, i), i === focusI(n) ? '← on show' : '']), ['Friday', 'Date', 'Status', '']);
```

(Friday 4 shows as kept even on a day in March, because the example has already marked it.)

## Which Friday is on show

[[focusI]] picks the next one to come. A kept Friday without a Confession stays up for its eight days after, since it can still be marked. Tapping a medallion overrides this until the app has been away for two minutes or the day changes.

## When one is missed

The devotion is nine **consecutive** months, so a missed Friday means beginning again. But the app can't tell a missed Friday from a forgotten tap. So it never ends a nine by itself: [[drawNote]] offers to open the Friday and mark it, or to begin again with the same intention, and the old nine stays in the history either way.

## Fridays in a row

The achievements count months in a row across **all** your nines ([[achStats]]). A month becomes the number year × 12 + month, so December 2026 (24,324) and January 2027 (24,325) are neighbours.

```try
id: longest-run
title: The longest run of First Fridays
kind: logic
show: longestRun
inputs: Straight through = ['2026-10','2026-11','2026-12','2027-01','2027-02'] | One missed = ['2026-10','2026-11','2027-01','2027-02','2027-03']
ideas: Count months as `+k.slice(5)` alone and see the run break at the new year
---
const monthNo = k => +k.slice(0, 4) * 12 + +k.slice(5);
table(input.map(k => [k, monthNo(k)]), ['Month', 'As a number']);
print(`Longest run: ${longestRun(input.map(monthNo))}`);
```

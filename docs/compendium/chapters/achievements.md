---
title: Achievements
summary: How 37 medals are worked out from the history.
shots: 390-dark-12-achievements
---
No achievement is counted as you go. After every change, [[achStats]] counts everything afresh from the history, and [[checkAch]] compares each medal's number with its goal. So restoring a backup, or marking last month's Friday late, earns whatever it should.

| Category | Medals | For |
|---|---|---|
| Beginnings | 4 | the first of each thing |
| The Nine Fridays | 10 | Fridays in a row, nines finished, Fridays in all |
| Confession | 4 | Confessions for First Fridays |
| Reparation & the Holy Hour | 6 | the prayers and the Thursday nights |
| Feasts & Seasons | 6 | the feast of the Sacred Heart, St. Margaret Mary, June, Lent |
| Devotion | 7 | reflections, intentions, all five sets, Latin |

Once earned, a medal keeps its date and is never taken back.

```try
id: medals
title: The medals
kind: art
show: medalSvg
pull: ACH_CATS, ACH_ICONS
ideas: Make silver medals: change `#d4a94c` to `#b8bcc4`, `#f6e3a4` to `#f4f5f7` and `#9c7424` to `#7d838c` | Change `r="28"` to `r="31"` for a thicker rim
---
for (const c of ACH_CATS) svg(medalSvg({ cat: c.id }, true), { width: 96, caption: c.name });
svg(medalSvg({ cat: 'nine' }, false), { width: 96, caption: 'not yet earned' });
```

## When they appear

A new medal waits until nothing else is open ([[flushAch]]), so it never covers the prayers or the ninth Friday's celebration.

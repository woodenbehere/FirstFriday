---
title: The prayer sheet
summary: Five sets, their steps and icons, and what happens when a set is finished.
shots: 390-light-8-prayers-closed, 390-light-9-litany
---
| Set | When | Steps |
|---|---|---|
| Reparation | the First Friday | 7, with the Litany and the Consecration |
| Before Mass | in the pew | 3 |
| After Communion | thanksgiving | 4 |
| Holy Hour | the Thursday night before | 7, with a time of silence |
| Confession | within eight days | 3 |

The sheet opens on the Holy Hour on the Thursday before a First Friday, and otherwise on Reparation ([[setForToday]]).

A set is a list of **steps**, and a step is a list of prayers that share a row of icons. Only the step you're on holds the next-prayer box. Opening any other shows its prayers in full, to read ahead or back.

```try
id: sets
title: The steps of a set
kind: rules
show: SETS
pull: PRAYERS
inputs: Reparation = 'rep' | Before Mass = 'before' | After Communion = 'after' | Holy Hour = 'hour' | Confession = 'conf'
ideas: Add `'hm'` to the end of the last step of a set | Move the Litany to the front of Reparation
---
table(SETS[input].steps.map((ids, i) => [i + 1, ids.map(id => PRAYERS[id].t).join(' · ')]), ['Step', 'Prayers']);
```

## Finishing

Lighting the last icon, or tapping **I've said these prayers**, calls [[finishSet]]: a line in the log, and a mark on the Friday or its Holy Hour if today is the day for it.

## Picking up where you left off

The icons lit are saved on every tap, for today only. Reopening the sheet jumps to the step you were on ([[resumePlace]]); tomorrow it starts fresh.

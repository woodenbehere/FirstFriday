---
title: The saved data
summary: Everything the app remembers, where it's kept, and the shape of one nine.
---
Everything is in one object, `state`, saved on the phone. There's no server: clear the browser's data without a backup, and it's gone.

| Key | What's in it |
|---|---|
| `firstfridays-data` | `state`: every nine, the journal, the prayer log, the achievements |
| `firstfridays-pin` | The PIN's salt and hash, never the PIN itself |
| `firstfridays-theme` | Auto, Light or Dark |
| `firstfridays-data-lang`, `-size` | English or Latin, and the text size |
| `firstfridays-data-beads` | Today's taps in the icon rows |
| `firstfridays-data-drafts` | Reflections being written and not yet saved |

## One nine

```js
{
  id: "mk3x2a9kq3",
  intention: "For my family",
  first: "2027-01",                 // the month of Friday 1
  createdAt: 1798490000000,
  fridays: {
    0: { confession: "2026-12-28", mass: "2027-01-01T15:10…", communion: "2027-01-01T15:10…", prayers: "…" }
  },
  reflections: { 0: { text: "…", updatedAt: "…" } },
  completedAt: null                 // set when the ninth is kept
}
```

**The dates of the Fridays aren't saved.** They follow from `first` ([[fridayOf]]), so they can't disagree with the calendar. Only what's marked is there; an unmarked part is simply absent. Confession is a plain day, since it's chosen; the rest are the moment of the tap.

## The whole state

| Field | What it is |
|---|---|
| `nines` | Every nine ever begun |
| `current` | The id of the one on show |
| `journal` | Intentions saved for later |
| `log` | `{ d: "2027-01-01", s: "rep" }`, one line per set of prayers per day |
| `ach` | Achievement → when it was earned |
| `flags` | Things history can't show: Latin, the promises, the calendar |

When the app starts, it lays what was saved over an empty state, so a field added in a later version always has a value.

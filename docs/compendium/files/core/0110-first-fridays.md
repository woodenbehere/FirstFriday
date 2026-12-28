---
title: Finding the First Fridays
summary: Dates at noon, the First Friday of a month, Easter, Good Friday, the Sacred Heart, and how dates are written.
---
See [[first-friday-dates]].

@@ ^
**`noon`** and **`today`**: every date in the app is kept at noon. When the clocks change, midnight can slip into the day before; noon can't.

@@ addDays
**`addDays`** and **`daysBetween`**: moving by days, and counting them. Dividing two noons by a day's length can come out an hour off when the clocks change, so it's rounded.

@@ dayKey
**`dayKey`**, **`fromKey`** and **`monthKey`**: a date as `2027-01-01` and back, and its month as `2027-01`. These sort correctly as text, and mean the same day in any time zone.

@@ addMonths
**`addMonths`**: a month key moved on or back. The calendar itself handles going past December.

@@ firstFriday
**`firstFriday(key)`**: start at the 1st and move on to the first day whose `getDay()` is 5.

@@ nextFirstFriday
**`nextFirstFriday(from)`**: this month's if it hasn't passed (today counts), otherwise next month's.

@@ easterOf
**`easterOf(y)`**: Easter Sunday by the "anonymous Gregorian" calculation, which works for any year of the modern calendar.

@@ isGoodFriday
**`isGoodFriday`** and **`isSacredHeart`**: two days before Easter, and 68 days after it (the Friday 19 days after Pentecost).

@@ dateText
**Writing dates** the way the phone's own language does, in the lengths the screens need.

@@ awayText
**`awayText(d)`**: "Today", "Tomorrow", "In 4 days", "3 days ago".

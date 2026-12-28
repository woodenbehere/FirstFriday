---
title: Finding the First Fridays
summary: The First Friday of any month, Easter and the feasts that move with it, and why every date is kept at noon.
---
The First Friday is the first Friday **of the month**, always the 1st to the 7th. [[firstFriday]] starts at the 1st and moves on: JavaScript numbers the days of the week from Sunday, 0, so Friday is 5, and `(5 - day + 7) % 7` is how many days to go.

```try
id: first-fridays
title: Nine First Fridays from any month
kind: rules
show: firstFriday, addMonths
inputs: January 2027 = '2027-01' | September 2025 = '2025-09' | March 2028 = '2028-03'
ideas: Make it First Saturdays: change `5` to `6` | Remove `+ 7` and see what happens in a month that starts on a Saturday
---
table(Array.from({ length: 9 }, (_, i) => {
  const f = firstFriday(addMonths(input, i));
  return [i + 1, fmtDate(f), isGoodFriday(f) ? 'Good Friday' : isSacredHeart(f) ? 'Sacred Heart' : ''];
}), ['Friday', 'Date', '']);
```

## The feasts that move

The feast of the Sacred Heart is a Friday 68 days after Easter, and Good Friday is two days before it. [[easterOf]] works out Easter from the year alone. Either one can fall on a First Friday, and the card says so ([[dayNote]]).

```try
id: easter-feasts
title: Easter, Good Friday and the Sacred Heart
kind: rules
show: easterOf, isGoodFriday, isSacredHeart
inputs: From 2026 = 2026 | From 2036 = 2036 | From 2046 = 2046
ideas: Show 40 years: change `length: 10` to `length: 40` and count the Good Fridays that are First Fridays
---
const first = d => dayKey(firstFriday(monthKey(d))) === dayKey(d) ? ' ★' : '';
table(Array.from({ length: 10 }, (_, k) => {
  const e = easterOf(input + k), g = addDays(e, -2), s = addDays(e, 68);
  return [input + k, fmtShort(g) + first(g), fmtShort(e), fmtShort(s) + first(s)];
}), ['Year', 'Good Friday', 'Easter', 'Sacred Heart']);
print('★ = also a First Friday');
```

## Why noon

A date in JavaScript is a moment, not a day. Kept at midnight, a day added across a clock change can land at 11 pm the evening before, which is the wrong day. At noon an hour either way does no harm ([[noon]]).

Where a day has to be saved it's written `2027-01-01` ([[dayKey]]): it means the same day in every time zone, and sorts correctly as plain text.

---
title: The Friday card
summary: The date, its verse, and the five things to mark.
shots: 390-light-7-kept-friday
---
@@ ^
**`CHECK`**: the tick.

@@ partNote
**`partNote`**: the small line under each part: the days Confession can be made, the Thursday of the Holy Hour, or what's been done. On Good Friday, "Holy Mass" is explained as the Celebration of the Lord's Passion.

@@ partRow
**`partRow`**: one row, a checkbox to a screen reader. A row that can't be marked yet has a dashed circle.

@@ dayNote
**`dayNote(f)`**: a word when the day is unusual: Good Friday (no Mass), the feast of the Sacred Heart, or New Year's Day.

@@ drawFriday
**`drawFriday()`**: before a nine is begun, the next First Friday and the Begin button. Afterwards, the Friday on show, with its verse, its parts and its reflection. **Back to the next Friday** appears when you're looking at another one. A reflection can be written from the Thursday on.

@@ "$('fridayCard').addEventListener('click', e => {"
A tapped row goes to [[tapPart]].

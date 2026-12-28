---
title: The calendar file
summary: The Fridays to come as an .ics file, with reminders.
---
@@ ^
**`icsText`** and **`icsFold`**: the calendar format (iCalendar) wants commas, semicolons and backslashes escaped, and lines of 75 bytes at most; a longer one continues on the next line after a space. Bytes, not letters: a curly quote is three.

@@ icsEvent
**`icsEvent`**: one all-day entry with one alert. Its `UID` stays the same each time, which lets a calendar recognise an entry it already has.

@@ icsFor
**`icsFor(n)`**: for each Friday to come, the Saturday six days before (for Confession, alert at 9 in the morning) and the Friday itself (alert at 6 the evening before). What's past is left out.

@@ "$('calBtn').onclick = () => {"
**Add to Calendar** downloads the file; opening it offers to add the entries.

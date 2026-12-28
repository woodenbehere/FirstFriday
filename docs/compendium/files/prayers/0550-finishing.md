---
title: Finishing a set
summary: The prayer log, and marking the Friday or the Holy Hour.
---
@@ ^
**`saidToday(id)`**: whether a set is in today's log.

@@ finishSet
**`finishSet()`**: called when the last icon is lit, or by the button. One line goes in the log, at most one per set per day. Then, if the day fits, the nine on show is marked too: Reparation on the First Friday marks its prayers, the Holy Hour on the Thursday before marks its hour. On any other day the prayers still count towards the numbers and achievements.

@@ "$('prayBody').addEventListener('click', e => {"
The **I've said these prayers** button.

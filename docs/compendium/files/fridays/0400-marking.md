---
title: Marking a Friday
summary: What a tap on each part does, and the Confession date.
shots: 390-light-3-confession
---
See [[keeping-a-friday]].

@@ ^
**`setPart(n, i, id, value)`**: every mark goes through here. It notes how things stood, makes the change, and compares. The ninth Friday kept sets `completedAt` and celebrates; a Friday newly kept gets a toast and a heartbeat. Taking a mark off can also undo a completion. Staying on this Friday (`pickedI = i`) keeps the card from jumping to next month under your finger.

@@ tapPart
**`tapPart(n, i, id)`**: too early says from which day; Confession opens its date box; an unmarked part is marked with the moment; a marked one asks before it's taken off.

@@ confAt
**`openConf(n, i)`**: the date box, limited to the eight days either side and never a day still to come. It suggests today, or the last possible day for a Friday long past.

@@ "$('confSave').onclick = () => {"
**Mark it** checks the date itself as well, because a phone's date box can be typed into.

@@ "$('confRemove').onclick = () => {"
**Take it off**, and **Prayers for Confession**, which opens that set.

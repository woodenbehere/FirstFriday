---
title: Types for the editor
summary: The shape of the saved data, so VS Code can autocomplete it.
---
@@ ^
Descriptions of what the app saves: a `FridayRecord` (what's marked for one First Friday), a `Nine`, a `JournalEntry`, the whole `AppState`, and `BeadState` (today's icon counts). The opening comment lists every key the app keeps in the phone's storage. See [[saved-data]].

Nothing runs from this file and the build ignores it. The comment `/** @type {AppState} */` above [[state]] tells VS Code to use it, so typing `state.` lists its fields.

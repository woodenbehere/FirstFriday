---
title: Backups
summary: Saving everything to a file, and restoring from one after saying what's in it.
---
See [[pin-backup-offline]].

@@ ^
**Save a backup**: the whole saved state and the look (theme, language, text size) as a readable JSON file named with the date. The PIN is never in it.

@@ backupSummary
**`backupSummary(d)`**: one line about a backup, or about the phone.

@@ goodBackup
**`goodBackup(d)`**: whether a file is really a First Fridays backup: a list of nines, each with an id, a proper starting month and its Fridays, and proper lists for the log and journal. Another app's file, or a damaged one, is refused before it can replace anything.

@@ restoreData
**Reading a file** changes nothing yet: the **Restore this backup?** pop-up shows what's in the file beside what's on the phone.

@@ "$('restoreNo').onclick = () => {"
**Keep what's here** closes it. **Save a backup of this phone first** leaves the pop-up open.

@@ "$('restoreYes').onclick = () => {"
**Replace with backup**: the file's data replaces everything, today's taps are cleared, and the look is applied if the file has it.

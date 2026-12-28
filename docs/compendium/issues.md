Found by hand while writing this book. Each says where to look and what could be done.

## [medium] [Data safety] Locking hides a reflection that's being written
[[lock]] closes every pop-up. If the app has been in the background for more than two minutes while a reflection was open, the words stay in the hidden box, but opening the reflection again replaces them with what was last saved.

**Fix:** keep an unsaved draft when locking, and put it back when the reflection is opened again.

## [low] [Reminders] The app can't remind you by itself
A web page can't send a notification without a server. **Add to Calendar** ([[fridays/0430-calendar-file.js]]) leaves that to the phone's own calendar. How well opening the file works depends on the phone.

**Fix:** none without a server. Check it once on each phone you use.

## [low] [Latin] The sheet's own Latin should be checked
The set names, headings and buttons ([[data/0020-prayer-sets.js]], [[prayers/0500-prayer-sheet.js]]) were written for the app. The prayers' Latin is from published texts.

**Fix:** have someone who knows Latin read them.

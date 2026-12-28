---
title: Start-up
summary: Relocking after two minutes away, the first draw, and offline support.
---
The last script file: everything above has been defined, so now the app can start.

@@ ^
**Coming back to the app**: after more than two minutes away it locks again. The screen is always redrawn, so a day that changed overnight shows correctly; the card goes back to the next Friday only after those two minutes or on a new day, so a quick glance at another app doesn't lose your place.

@@ "render();"
**Start**: draw the main screen, show the lock, and hide the "this preview can't run" note.

@@ "if ('serviceWorker' in navigator && (location.protocol === '"
**Offline**: register the service worker ([[sw.js]]), but only from a web address. Then ask the browser to keep the app's storage even when the phone is short of space.

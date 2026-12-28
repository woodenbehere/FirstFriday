---
title: Pop-ups, toasts, petals and saving a file
summary: The small pieces shared by every screen.
---
@@ ^
**`show(id)`** and **`hide(id)`** unhide and hide a pop-up. Hiding also shows any achievement that was waiting ([[flushAch]]).

@@ "document.querySelectorAll('.overlay').forEach(o =>"
**Closing**: a tap on the dark backdrop closes a pop-up; Escape closes the one on top.

@@ confirmCb
**`confirmBox(title, text, label, yes)`**: asks before anything is taken off or deleted. `yes` runs only from its own button; Cancel, the backdrop and Escape do nothing. Cancel has the focus, so a stray Enter is harmless.

@@ toastT
**`toast(msg)`**: a short message at the top for 3.4 seconds. A new one replaces the old.

@@ petals
**`petals()`**: 44 falling petals in crimson and gold, each with its own drift, spin and speed, removed after 8 seconds. None if the phone asks for reduced motion.

@@ celebrate
**`celebrate()`**: the card for the ninth Friday, with petals.

@@ downloadFile
**`downloadFile(name, text, type)`**: hands a file to the phone's downloads through a link that's made, clicked and removed. Used for backups and the calendar.

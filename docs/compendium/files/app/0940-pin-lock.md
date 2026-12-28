---
title: The PIN lock
summary: Creating, entering and changing the PIN, Forgot PIN, Clear history, and the keypad.
shots: 390-light-0-pin
---
See [[pin-backup-offline]].

@@ ^
**`pinRec`**: the saved PIN record, `{salt, hash}`, under `firstfridays-pin`. The PIN itself is never saved.

@@ h53
**`h53`**: a fast 53-bit hash ("cyrb53"), mixing every character into two numbers with multiplications by large odd constants. **`hashPin`** hashes the PIN together with a random **salt** chosen when the PIN was made, and the word "fridays", so the same PIN gives a different record on every phone. This keeps the PIN from being read straight out of storage, but it is a **privacy screen, not encryption**: someone with the phone's storage could try all 10,000 PINs in a moment (there's a live example of that in [[pin-backup-offline]]), and the prayers themselves are stored unencrypted.

@@ lockMode
**`lockMode`**: what the keypad is doing: `enter`, `create`, `confirm` (the second time), `change` (the current PIN first) or `clear` (the PIN to clear history). **`entry`**: the digits so far.

@@ TYPING
**`TYPING`** and **`reopen`**: the three pop-ups with a text box. If one is open when the app locks, it opens again after the PIN with its words still in it.

@@ setLockText
**`setLockText`** and **`drawDots`**: the lock card's words, and the four dots filling as digits go in.

@@ lock
**`lock(mode)`**: notes which pop-up was being typed in, closes them all, blurs the page, makes it unreachable to touch and to screen readers (`inert`), and shows the lock card worded for the mode. When making a PIN, it says plainly what the PIN does and doesn't do: it keeps others out of the app, but the prayers aren't encrypted, so keep the phone itself locked too. Cancel appears only when changing the PIN or clearing history; Forgot PIN only when entering it.

@@ unlock
**`unlock()`**: the reverse: it opens again the pop-up that was being typed in, and then any achievement that was waiting gets its pop-up ([[flushAch]]).

@@ bad
**`bad(msg)`**: shakes the dots, clears them and shows the message in crimson. (The class is removed and the element's size read before adding it again, which restarts the animation even if it just ran.)

@@ submitPin
**`submitPin()`**, after the fourth digit:
- **clear**: the right PIN empties the app ([[eraseHistory]]) and redraws; the wrong one deletes nothing;
- **enter**: the right PIN unlocks; a wrong one shakes, with "Take your time" after three tries;
- **change**: the right current PIN moves on to choosing a new one;
- **create**, then **confirm**: the two must match; then a new random salt, the record saved, unlocked, "PIN saved".

@@ press
**`press(k)`**: adds a digit (or removes one with ⌫), and after the fourth waits 140 ms before checking, so the last dot can be seen filling.

@@ "$('keypad').addEventListener('click', e => {"
The keypad, and a keyboard's number keys and Backspace while the lock card is up.

@@ "$('lockCancel').onclick = () => unlock();"
**The padlock** in the header locks now. **Clear history** asks for the PIN first (or to make one, if there isn't one yet), so it can't be done by accident or by someone else. **Change PIN** asks for the current one.

@@ "$('forgotBtn').onclick = () => {"
**Forgot PIN?** explains that a forgotten PIN can't be recovered and offers **Erase and start over**: the whole history and the PIN are deleted, and a new PIN is asked for. A backup can then be restored. **Keep trying** puts the link back.

@@ eraseHistory
**`eraseHistory()`**: back to an empty app: every nine, reflection, journal entry, prayer said and achievement, and any achievement still waiting for its pop-up. Used by Clear history and by Erase and start over.

@@ clearDayKeys
**`clearDayKeys()`**: removes today's taps in the icon rows (`-beads`) and unsaved reflections (`-drafts`), which belong to the history being cleared, so nothing is lit when you begin again the same day. The language and text size stay: they're settings, not history.


@@ resetFoot
**`resetFoot()`** and **`bindForgot()`** put the "Forgot PIN?" link back under the keypad and connect it again (it was replaced by the two choices).

---
title: Moving through the prayers
summary: setRow, stepping on and back, taps, swipes, and the controller's step.
---
See [[swipe-and-controller]].

@@ ^
**`setRow(st, n)`**: set step `st` to `n` lit icons; every way of moving ends here. The count is saved, the sheet is redrawn with the same sections open and the same scroll, the icon just lit **pops**, and the phone gives a tiny buzz where it can.

@@ setRow / if (n === len && before < len) {
**A row just finished**: its icons pop one after another. If that was the last step, [[finishSet]]. Otherwise, after 0.45 s, this section closes and the next opens, brought to just under the header ([[alignTo]]).

@@ stepBead
**`stepBead(dir)`**: one step on or back from where you are. Going back from the first icon of a step crosses into the one before it.

@@ "$('prayBody').addEventListener('click', e => {"
**Taps.** Tapping any icon in a row adds the next one; tapping the newest lit icon takes it back. So a row always fills in order.

@@ swipe
**Swipes** on the next-prayer box. After 8 px the direction is decided: mostly sideways is a swipe, mostly up or down is left to the page to scroll. The box follows the finger at half the distance and fades a little.

@@ endSwipe
**`endSwipe()`**: the box springs back; 50 px or more moves on (left) or back (right). A swipe the phone interrupts counts for nothing.

@@ padStep
**`padStep(dir)`**, for the game controller: a closed prayer is opened first, so you see it before it's counted. With every step done, ✕ presses the button at the end.

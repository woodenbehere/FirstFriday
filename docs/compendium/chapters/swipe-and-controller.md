---
title: Swiping and the game controller
summary: Ways to move through the prayers, and how they all come down to one function.
---
Every way of moving ends at [[setRow]], which sets how many icons of a step are lit, saves it, redraws without losing your place, and moves on when a row fills. [[stepBead]] is one step on or back from wherever you are.

| Way | Forward | Back |
|---|---|---|
| Tap | the next icon, or **Prayed ›** | the newest lit icon, or **‹ Back** |
| Swipe the next-prayer box | left | right |
| Game controller | ✕ or D-pad → | ○ or D-pad ← |

## Swiping

Once the finger has moved 8 px, the direction is decided: mostly sideways is a swipe, mostly up or down is left to the page, so reading the Litany is never interrupted. Let go after 50 px or more and it moves on or back; otherwise the box springs back.

## The game controller

Browsers only reveal a controller after its first button press and send no events for buttons, so [[prayers/0540-game-controller.js]] reads it about 60 times a second and acts when a button has just gone down. What ✕ does depends on what's in front:

| On screen | ✕ |
|---|---|
| the main screen | opens the prayers |
| the prayers, with the current step closed | opens it |
| the prayers | the next icon; with every step done, the button at the end |
| an achievement, or the ninth Friday's card | its OK button |
| any other pop-up | nothing: a choice is never made by a stray press |

The **right stick** scrolls, faster the further it's pushed. Some phones also turn controller buttons into key presses; those echoes are stopped for 250 ms, so one ✕ can't count two prayers.

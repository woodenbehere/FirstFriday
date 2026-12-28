---
title: Drawing the screen
summary: How one function, render(), redraws the whole main screen after every change.
shots: 390-light-6-home-history
---
The app never patches the screen bit by bit. After any change it calls [[render]], which redraws the main screen from `state`:

| Function | Draws |
|---|---|
| [[achStats]] | (nothing: works out the numbers once, for the cards below) |
| [[drawHeart]] | The heart and the nine medallions |
| [[drawFriday]] | The Friday card |
| [[drawNote]] | The missed-Friday note |
| [[drawIntent]] | The intention |
| [[drawStats]] | The four numbers |
| [[drawHistory]] | Every nine begun |
| [[checkAch]], [[drawAchCard]] | Anything newly earned, and the achievements card |

So the screen can't disagree with the saved data. The one exception is the intention card: while you're typing in it, it's left alone.

**Which nine** is on show is `state.current`, and **which Friday** is [[shownI]]. The prayer sheet, the promises and the achievements have draw functions of their own, called when they're opened.

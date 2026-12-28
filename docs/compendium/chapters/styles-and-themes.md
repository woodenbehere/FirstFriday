---
title: Colours, themes and the stylesheets
summary: The colours in light and dark, the fonts, and how the ten stylesheets divide the page.
shots: 390-light-6-home-history, 390-dark-6-home-history
---
Every colour is a **custom property** set once at the top of [[src/css/0010-theme-and-layout.css]]. Rules elsewhere say `var(--crimson)`, never the colour itself, so a theme only has to change the properties.

| | Light | Dark |
|---|---|---|
| Page (`--bg`) | `#f8f1ec` | `#170c0f` |
| Crimson, for shapes (`--crimson`) | `#9c1530` | `#c52a44` |
| Crimson, for words (`--accent`) | `#9c1530` | `#f0808a` |
| Links (`--link`) | `#8a4a10` | `#f2b36a` |
| Gold | `#d19a35` | `#e3b04f` |

The theme button cycles **Auto** (follow the phone), **Light** and **Dark** ([[applyTheme]]).

**Fonts**: Marcellus for headings, EB Garamond for the prayers, Jost for buttons and labels. The service worker keeps them for offline use.

**Layout**: one column on a phone, two from 760 px up. The prayer sheet always fills the screen.

| File | Styles |
|---|---|
| 0010 | colours, themes, fonts, the page and header |
| 0020 | the intention card, labels, text boxes |
| 0030 | the heart, the medallions, the Friday card |
| 0040 | the numbers, buttons and history |
| 0050 | pop-ups and the prayers in them |
| 0060 | icon rows, the next-prayer box, dialogs |
| 0070 | petals and the toast |
| 0080 | the PIN lock |
| 0090 | the footer, the journal, reflections |
| 0110 | the achievements |

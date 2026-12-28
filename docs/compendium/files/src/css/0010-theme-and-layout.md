---
title: Colours, themes and layout
summary: The palette in light and dark, the fonts, and the one-column / two-column layout.
shots: 390-light-6-home-history, 884-light-6-home-history
---
See [[styles-and-themes]].

@@ ^
**The palette** as CSS variables: a warm white, ink, the crimsons, gold, an amber for links, and the colours of the thorns and of things not yet done. `--accent` is crimson **for words**: in the dark theme it's a lighter rose, because the crimson of the buttons would be hard to read as text.

@@ "@media (prefers-color-scheme: dark)"
**Dark mode**, twice: once for Auto when the phone is dark (`:not([data-theme='light'])`, so choosing Light still wins), and once for choosing Dark by hand ([[applyTheme]]).

@@ "body {"
**The page**: one centred column up to 560 px wide, with side padding that respects a phone's rounded corners.

@@ "@media (min-width: 760px)"
**Unfolded**: up to 1000 px and two columns, the heart and the Friday card on the left, everything else on the right.

@@ "button {"
**Buttons, focus and the header**: an amber ring for keyboard users, the title sized by the screen's width (`clamp`), and round 44 px header buttons, a comfortable thumb target.

@@ "/* small phones: the header buttons shrink */"
**Small phones**: under 430 px the Install button shows only its icon; under 360 px the header buttons shrink to 40 px.

@@ "/* when the phone asks for less motion: no animations or transitions anywhere */"
**Reduced motion**: every animation and transition is switched off if the phone asks.

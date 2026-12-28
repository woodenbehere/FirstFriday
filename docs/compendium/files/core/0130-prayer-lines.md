---
title: Words into lines
summary: Turns the way a prayer is written into HTML.
---
@@ ^
**`prayerHtml(text)`** reads a prayer line by line. Plain lines that follow each other are gathered into one paragraph; anything else first closes that paragraph (`flush`). A blank line does only that. `V.` and `R.` lines get their letter in crimson, a litany's answer is set in italic, and a bracketed note in small grey type. Every piece goes through [[esc]].

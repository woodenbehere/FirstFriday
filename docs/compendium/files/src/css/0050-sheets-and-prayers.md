---
title: Pop-up sheets and the prayer sections
summary: The backdrop and sheet, the prayer sheet's header and tabs, the sections, and the words.
shots: 390-light-8-prayers-closed, 390-dark-9-litany
---
@@ ^
**Pop-ups**: a dark see-through backdrop and a sheet at the bottom of the screen, up to 680 px wide, that scrolls if it's long. Its header stays put (`position: sticky`).

@@ ".size-btns {"
**The prayer sheet's controls**: a | A, English | Latin, and the "Praying for" box.

@@ "/* the prayers fill the whole screen */"
**Full screen**: the prayer sheet alone takes the whole screen at a fixed height, which keeps [[alignTo]] accurate.

@@ "details.psec {"
**The sections**: each step is a `<details>` with a numbered gold badge and + / –. A finished one's heading and badge turn crimson.

@@ "/* the five sets, in a strip that scrolls sideways on a narrow phone */"
**The strip of sets** scrolls sideways, running to the screen's edges so a cut-off name shows there's more.

@@ "/* the words: versicles, litanies, small notes and where a prayer comes from */"
**The words** that [[prayerHtml]] makes: versicles, litany answers in grey italic, small notes, and the line saying where a prayer is from.

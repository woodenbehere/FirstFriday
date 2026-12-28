---
title: The page
summary: The head, the main screen's markup, the lock screen and every pop-up, with the places the build fills in.
shots: 390-light-6-home-history
---
The one page the whole app lives in. The build ([[tools/build.mjs]]) fills in three places: the stylesheet at `/*@@CSS@@*/`, the script at `/*@@JS@@*/`, and the version in the footer at `@@VERSION@@`. Everything else is either in this markup already (hidden until needed) or drawn into one of its empty boxes by the script.

@@ ^
**The head.** `viewport-fit=cover` lets the page use the whole screen of a phone with a notch, and the safe-area padding keeps text clear of it. The manifest and icons make it installable ([[manifest.webmanifest]]), `theme-color` tints the status bar crimson, and the Apple lines make it behave as an app on an iPhone's home screen. A tiny first stylesheet (box sizing, `[hidden]` always wins) is there before the fonts load. The fonts are **Marcellus** (headings), **EB Garamond** (the prayers) and **Jost** (buttons and labels).

@@ "<body class="locked">"
**The header.** The body starts `locked`, so the page is blurred behind the PIN ([[app/0940-pin-lock.js]]). Beside the title are four round buttons: **Install** (hidden until it can be offered, [[app/0930-install.js]]), the padlock, the journal and the theme.

@@ "<div class="cols">"
**The main screen**, one column on a phone and two on an unfolded Fold or a tablet:
- **left**: the Sacred Heart (`#heart`, an empty SVG that [[drawHeart]] fills), its caption, and the Friday card ([[drawFriday]]);
- **right**: the missed-Friday note, the buttons, the intention, the numbers, the achievements card, the backup and PIN links, and the history list.

Most of these are empty boxes with an `id`; [[render]] draws what goes in them.

@@ "<footer class="site-foot">"
**The footer**: the credits, the version (filled in by the build), Donate (Venmo) and the envelope that opens an email.

@@ "<div class="lock" id="lockScreen""
**The lock screen**: a medal with a gold heart and cross, the title and message lines, four dots, the keypad, and **Forgot PIN?**. The note "This preview can't run the tracker…" shows only if the script never runs; the script hides it as one of its last start-up steps ([[app/0950-start-up.js]]).

@@ "<div class="overlay" id="prayOverlay""
**The prayers**: a header that stays put while the prayers scroll (title, English | Latin, a | A, ×), the strip of five sets, and an empty `#prayBody` that [[drawPrayers]] fills. See [[the-prayers-sheet]].

@@ "<div class="overlay" id="newOverlay""
**Begin the nine First Fridays**: which First Friday is number one, the intention, chips from the journal ([[fridays/0420-new-nine.js]]).

@@ "<div class="overlay" id="confOverlay""
**Confession**: the day you went, with a link to the prayers for Confession and, once marked, **Take it off** ([[openConf]]).

@@ "<div class="overlay" id="promOverlay""
**The Promises**, filled when opened ([[promises/0600-promises.js]]).

@@ "<div class="overlay" id="installOverlay""
**Add to your home screen** ([[app/0930-install.js]]), **the intentions journal** ([[app/0920-intentions-journal.js]]), **a reflection** (a lined notepad, [[fridays/0410-reflections.js]]) and **restoring a backup** ([[app/0910-backup.js]]).

@@ "<div class="overlay" id="achOverlay""
**Achievements**: the full list, one medal's details, and the "Achievement earned" pop-up ([[achievements/0720-medals.js]]). Then **The nine are kept**, shown when the ninth Friday is marked ([[celebrate]]).

@@ "<div class="overlay" id="confirmOverlay""
**The yes / no box** ([[confirmBox]]). It's last in the page so that it lies on top of any other pop-up.

@@ "<script>"
Where the build puts the whole script: all the files of `src/js`, joined in number order and run as one ([[code-layout]]).

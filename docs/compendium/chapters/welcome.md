---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-6-home-history
---
This is the companion to **First Fridays**. It holds every line of the app's code and explains what it does, from finding the first Friday of a month to the heart that fills as nine of them are kept.

It's built from the app's own source files at each release, so the code here is the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it's been re-read.

## How the book is organised

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out and built, and a short JavaScript primer. |
| 🧱 **Foundations** | The saved data, the dates, and how the main screen is drawn. |
| ❤️ **The nine Fridays** | The Sacred Heart, what makes a Friday kept, beginning a nine, the calendar file. |
| 🙏 **Praying** | The words, the five sets, the icon rows, swiping, the controller, and resuming. |
| 🏅 **Achievements** | The 37 medals and how each is earned. |
| 🔒 **Around the app** | Pop-ups, the journal, backups, the PIN, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, and every stylesheet. |

Each part opens with **chapters** that explain how that area works, followed by its **folders**, whose files are listed in the order they run.

## Reading a file

A file's page shows the code with the explanation beside it. Each block covers the lines from where it starts to where the next begins. Names in the code are links: tap `firstFriday` anywhere to see where it's defined and what uses it.

## Live examples

Some chapters have a piece of the app's real code in an editor, with what it does shown underneath. Change something and the result follows as you type.

- **The top part** is the app's own code. **Below `Try it`** is a little code that uses it. You can change either.
- **Your edits are kept** on this device until you press **Reset**.
- **Mistakes are safe.** Each run is sealed off from the app and your saved prayers, and stopped after a few seconds.
- **Things to try** suggests edits worth making.

Here's the first: the pictures for some of the prayers, which are drawings kept as text in [[BD_ICON]].

```try
id: first-icons
title: Your first edit: the icons of the prayers
kind: art
show: BD_ICON
ideas: Add `'dove', 'candle'` to the list | In `gift`, change the first number of the heart's path from `M0,6` to `M0,12` and see its point stretch | Change `width: 84` to `width: 160`
---
for (const name of ['of', 'hm', 'heartFlame', 'gift', 'gethsemane'])
  svg(BD_ICON[name], { width: 84, caption: name });
```

## Finding your way

- **Search** (the magnifying glass) finds any function, file or chapter by name.
- **Index of every function** lists them all.
- **Optimizations & corrections** lists what could be better.

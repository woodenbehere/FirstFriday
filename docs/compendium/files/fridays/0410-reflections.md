---
title: Reflections
summary: A few words kept with a Friday.
---
@@ ^
**`reflOf`**: the reflection for a Friday, or `null`.

@@ reflI
**Drafts.** What's being typed is saved on every keystroke in a place of its own, by nine and Friday, until it's saved or cancelled. So locking, a stray tap on the backdrop, or the phone closing the app can't lose it. **`setDraft`** keeps one, or forgets it.

@@ openRefl
**`openRefl(i)`**: the notepad, with the unsaved draft if there is one ("These words haven't been saved yet"), otherwise the saved reflection.

@@ "$('reflText').addEventListener('input', () => {"
Every keystroke updates the draft; **Cancel** lets it go.

@@ saveRefl
**`saveRefl(text)`**: saves, or removes when the text is empty, and forgets the draft.

@@ "$('reflSave').onclick = () => {"
**Saving an empty box** over a reflection asks first, as Delete does, so words can't be lost by accident.

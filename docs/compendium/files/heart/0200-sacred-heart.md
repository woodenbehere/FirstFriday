---
title: The Sacred Heart
summary: The heart, its flames, rays and crown of thorns, and the nine Fridays around it, all drawn by code.
shots: 390-light-6-home-history, 390-light-16-whole-heart
---
See [[the-sacred-heart]], which has the drawing live.

@@ ^
**The shapes and sizes.** The heart and flame are paths drawn around 0,0. `HEART_TOP` and `HEART_H` are the heart's top edge and height, needed to fill it. The medallions sit on a circle of radius 143, each 25 in radius.

@@ ringSpot
**`ringSpot(i)`**: nine places, 40° apart, clockwise from the top.

@@ raysSvg
**`raysSvg(lit)`**: five thin rays pointing at each Friday, short and long by turns, gold when that Friday is kept.

@@ thornsSvg
**`thornsSvg()`**: two strands that follow the same sagging curve while a sine wave pushes one up as the other goes down, so they twist round each other. The thorns point up and down by turns.

@@ heartSvg
**`heartSvg(k)`**: the heart with `k` Fridays full. The full heart is always drawn whole, and a clip rectangle shows only its lower part, `k` ninths of the height. The flames grow from 62 % to full size and light with the first Friday.

@@ medalFriday
**`medalFriday(n, i)`**: one medallion: the day and month, or a flaming heart and the month once it's kept. An invisible larger circle makes it easy to tap, and its label says the full date and how it stands.

@@ drawHeart
**`drawHeart()`** puts it together. Before a nine is begun, the ring shows the nine Fridays it would have.

@@ pickFriday
**`pickFriday(i)`**: a tapped medallion shows its Friday in the card below; before a nine is begun it opens the beginning instead. The picture is redrawn, so the keyboard focus is put back.

@@ "$('heart').addEventListener('click', e => {"
Taps, and Enter or Space for a keyboard.

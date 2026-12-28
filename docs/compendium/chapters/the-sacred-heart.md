---
title: The Sacred Heart
summary: How the picture on the main screen is drawn, and how it fills.
shots: 390-light-16-whole-heart, 390-dark-6-home-history
---
The picture is one SVG, 360 units square, drawn from the back: rays, then the heart, then the nine medallions. Nothing in it is an image file.

## Filling the heart

The full heart is always drawn whole. A **clip path**, a plain rectangle, decides how much of it is seen: `k` ninths of the heart's height, measured from its point. Because a heart is narrow at the bottom, the first Friday shows as a small drop of crimson and the middle ones fill most of it.

```try
id: the-heart
title: The heart, Friday by Friday
kind: art
show: heartSvg
inputs: None = 0 | One = 1 | Four = 4 | Seven = 7 | All nine = 9
ideas: Let it fill from the top: in `y`, change it to `HEART_TOP - HEART_H * (1 - k / NINE)` | Make the flames start tiny: change `0.62` to `0.2` and `0.38` to `0.8`
---
svg(`<svg viewBox="-84 -92 168 160">${heartSvg(input)}</svg>`, { width: 300, caption: `${input} of 9` });
```

## The crown of thorns

Two strands follow the same gentle curve. A sine wave pushes one up while pushing the other down by the same amount, so they cross again and again and look twisted.

```try
id: thorns
title: Twisting the thorns
kind: art
show: thornsSvg
ideas: Twist them more tightly: change `5.2` to `3` | Lift the middle: change `7 * Math.cos` to `-7 * Math.cos` | Longer thorns: change `11 * up` to `20 * up`
---
svg(`<svg viewBox="-64 -26 128 60">${thornsSvg()}</svg>`, { width: 420 });
```

## The ring

Nine places on a circle are 40° apart. [[ringSpot]] measures the angle from the top, clockwise, so the sine gives the distance across and the cosine the distance up. Five rays point at each Friday and turn gold with it ([[raysSvg]]).

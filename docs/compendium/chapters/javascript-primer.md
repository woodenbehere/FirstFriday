---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
## Short functions

```js
const isKept = (n, i) => !!(marks(n, i).mass && marks(n, i).communion);
```

An **arrow function** takes what's in the brackets and returns what's after the arrow. `&&` means "and"; `!!` turns whatever is there into a plain true or false.

## Building HTML from strings

```js
$('heartCap').textContent = `${k} of 9 Fridays kept`;
```

In backticks, `${…}` is replaced by the value inside. Most cards are drawn by building HTML this way and putting it in the page. Anything typed by you goes through [[esc]] first, so a stray `<` can't break the page.

## Pictures from strings too

The heart, the icons and the medals are **SVG**: shapes described in text, like `<circle r="25"/>`. Building them as strings means a loop can place nine medallions round a circle. See [[the-sacred-heart]].

## Saving

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so the app writes its data with `JSON.stringify` and reads it back with `JSON.parse`. Both sit inside `try { … } catch`, because a phone can refuse.

## Answering taps

```js
const b = e.target.closest('[data-part]');
```

Rather than one listener per row, the card listens once and uses `closest()` to find which row was tapped. That keeps working when the rows are redrawn.

## Choices in one line

```js
return d === 0 ? 'today' : d > 0 ? 'ahead' : 'missed';
```

`a ? b : c` means "if a then b, else c". Chained, it reads like a list of cases.

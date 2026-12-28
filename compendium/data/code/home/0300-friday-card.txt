/* The Friday card: the date, its verse, and the list to mark */
const CHECK =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.3 3.3L13 4.6"/></svg>';
// the small line under each part's name
function partNote(p, n, i) {
  const f = fridayOf(n, i),
    r = marks(n, i),
    thu = addDays(f, -1);
  if (p.id === 'confession')
    return r.confession
      ? `Made ${fmtShort(fromKey(r.confession))}`
      : `Any day from ${fmtShort(addDays(f, -8))} to ${fmtShort(addDays(f, 8))}`;
  if (p.id === 'hour') return r.hour ? 'Kept' : `Thursday night, ${fmtShort(thu)} (optional)`;
  if (p.id === 'mass' && isGoodFriday(f)) return 'Good Friday: the Celebration of the Lord’s Passion';
  if (p.id === 'prayers') return r.prayers ? 'Said' : 'Marked for you when you finish them';
  return p.id === 'mass' ? 'Offered in reparation' : 'Received in reparation';
}
function partRow(p, n, i) {
  const on = !!marks(n, i)[p.id],
    open = partOpen(p, fridayOf(n, i));
  return `<button class="part${on ? ' on' : ''}${open || on ? '' : ' wait'}" data-part="${p.id}" role="checkbox" aria-checked="${on}"><span class="box">${on ? CHECK : ''}</span><span class="pt"><b>${p.name}</b><small>${esc(partNote(p, n, i))}</small></span></button>`;
}
// anything out of the ordinary about the day itself
function dayNote(f) {
  if (isGoodFriday(f))
    return 'This First Friday is Good Friday. There is no Mass, but Holy Communion is given at the Celebration of the Lord’s Passion. Ask your priest how to keep the nine this month.';
  if (isSacredHeart(f)) return 'This First Friday is the Solemnity of the Most Sacred Heart of Jesus.';
  if (f.getMonth() === 0 && f.getDate() === 1)
    return 'This First Friday is New Year’s Day, the Solemnity of Mary, Mother of God. Mass times may be different from other Fridays.';
  return '';
}
function drawFriday() {
  const n = current(),
    el = $('fridayCard');
  if (!n) {
    const f = nextFirstFriday(today()),
      note = dayNote(f);
    el.innerHTML = `<span class="label">The next First Friday</span><h2>${esc(fmtLong(f))}</h2><p class="away">${awayText(f)}</p>
      ${note ? `<p class="day-note">${note}</p>` : ''}
      <p class="lead">Holy Mass and Communion on nine First Fridays in a row, offered in reparation to the Sacred Heart of Jesus.</p>
      <button class="btn primary wide" id="cardBegin">Begin the Nine Fridays</button>`;
    $('cardBegin').onclick = () => openNew();
    return;
  }
  const i = shownI(n),
    f = fridayOf(n, i),
    v = FRIDAY_VERSES[i],
    note = dayNote(f),
    refl = reflOf(n, i),
    back = i !== focusI(n);
  el.innerHTML = `<div class="fc-top"><span class="label">Friday ${i + 1} of 9</span>${back ? '<button class="link-btn" id="cardBack">Back to the next Friday</button>' : ''}</div>
    <h2>${esc(fmtLong(f))}</h2><p class="away">${isKept(n, i) ? 'Kept. Thanks be to God.' : awayText(f)}</p>
    ${note ? `<p class="day-note">${note}</p>` : ''}
    <blockquote class="verse"><p>${esc(v[1])}</p><cite>${v[0]}</cite></blockquote>
    <div class="parts" role="group" aria-label="This First Friday">${PARTS.map(p => partRow(p, n, i)).join('')}</div>
    ${refl ? `<div class="refl-preview"><span class="label">Your reflection</span><p>${esc(refl.text)}</p></div>` : ''}
    ${daysBetween(f, today()) >= -1 ? `<button class="link-btn refl-open" id="reflOpen">${refl ? 'Edit reflection' : 'Write a reflection'}</button>` : ''}`;
  if (back)
    $('cardBack').onclick = () => {
      pickedI = null;
      drawHeart();
      drawFriday();
    };
  if ($('reflOpen')) $('reflOpen').onclick = () => openRefl(i);
}
$('fridayCard').addEventListener('click', e => {
  const b = e.target.closest('[data-part]'),
    n = current();
  if (b && n) tapPart(n, shownI(n), b.dataset.part);
});

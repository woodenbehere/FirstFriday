/* Gentle note when a First Friday has gone by unmarked */
function drawNote() {
  const n = current(),
    el = $('missNote'),
    miss = n ? missedList(n) : [];
  el.hidden = !miss.length;
  if (el.hidden) return;
  const i = miss[miss.length - 1],
    mon = esc(fmtMonth(fridayOf(n, i)));
  const lead =
    miss.length === 1
      ? `${mon}’s First Friday isn’t marked.`
      : `${miss.length} First Fridays aren’t marked, the latest in ${mon}.`;
  el.innerHTML = `<p>${lead} If you received Communion that day, open it and mark it. If not, take heart: the nine are kept one after another, so begin them again. Everything you’ve prayed stays in your history.</p>
    <div class="note-acts"><button class="link-btn" id="noteOpen">Open ${mon}</button><button class="link-btn" id="noteAgain">Begin again</button></div>`;
  $('noteOpen').onclick = () => {
    pickFriday(i);
    $('fridayCard').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  // the same intention, so it needn't be typed again
  $('noteAgain').onclick = () => openNew(n.intention);
}

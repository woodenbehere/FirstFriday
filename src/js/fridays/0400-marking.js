/* Marking a Friday: Confession, the Holy Hour, Mass, Communion and the prayers */
// change one mark (value null takes it off), then save, redraw and celebrate if that finished something
function setPart(n, i, id, value) {
  const wasKept = isKept(n, i),
    wasDone = isDone(n);
  n.fridays[i] = n.fridays[i] || {};
  if (value) n.fridays[i][id] = value;
  else delete n.fridays[i][id];
  if (isDone(n) && !wasDone) n.completedAt = new Date().toISOString();
  if (!isDone(n)) n.completedAt = null;
  pickedI = i; // stay on this Friday, even if the next one would now be shown
  save();
  render();
  if (isDone(n) && !wasDone) celebrate();
  else if (isKept(n, i) && !wasKept) {
    toast(`${fmtMonth(fridayOf(n, i))}’s First Friday is kept. Thanks be to God.`);
    const h = $('heart').querySelector('.the-heart');
    if (h) h.classList.add('beat');
  }
}
function tapPart(n, i, id) {
  const p = PARTS.find(x => x.id === id),
    f = fridayOf(n, i);
  if (!partOpen(p, f) && !marks(n, i)[id]) {
    toast(`You can mark this from ${fmtLong(partFrom(p, f))}.`);
    return;
  }
  if (id === 'confession') {
    openConf(n, i);
    return;
  }
  if (!marks(n, i)[id]) {
    setPart(n, i, id, new Date().toISOString());
    return;
  }
  confirmBox(
    `Take off ${p.name}?`,
    id === 'mass' || id === 'communion'
      ? 'A First Friday counts only with both Mass and Communion marked.'
      : `${fmtMonth(f)} will show it as not done.`,
    'Take it off',
    () => setPart(n, i, id, null)
  );
}
/* Confession has a date, because it can be up to eight days either side of the Friday */
let confAt = null;
function openConf(n, i) {
  const f = fridayOf(n, i),
    lo = addDays(f, -8),
    hi = addDays(f, 8),
    had = marks(n, i).confession,
    last = daysBetween(today(), hi) < 0 ? hi : today(); // never a day still to come
  confAt = { n, i };
  $('confMeta').textContent =
    `For the First Friday of ${fmtMonthY(f)}: any day from ${fmtShort(lo)} to ${fmtShort(hi)}.`;
  $('confDate').min = dayKey(lo);
  $('confDate').max = dayKey(last);
  $('confDate').value = had || dayKey(last);
  $('confErr').textContent = '';
  $('confRemove').hidden = !had;
  show('confOverlay');
}
$('confCancel').onclick = () => hide('confOverlay');
$('confSave').onclick = () => {
  const el = $('confDate'),
    v = el.value;
  if (!v || v < el.min || v > el.max) {
    $('confErr').textContent = `Choose a day from ${fmtShort(fromKey(el.min))} to ${fmtShort(fromKey(el.max))}.`;
    return;
  }
  hide('confOverlay');
  setPart(confAt.n, confAt.i, 'confession', v);
  toast('Confession marked. Go in peace.');
};
$('confRemove').onclick = () => {
  hide('confOverlay');
  setPart(confAt.n, confAt.i, 'confession', null);
  toast('Confession taken off');
};
$('confPray').onclick = () => {
  hide('confOverlay');
  openPrayers('conf');
};

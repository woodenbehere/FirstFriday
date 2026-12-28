/* Beginning a nine */
let pickedJournal = null;
function drawNewPick() {
  const open = journal().filter(j => !j.usedIn);
  $('newPick').innerHTML = open.length
    ? `<div class="j-head">From your journal</div><div class="pick-chips">${open.map(j => `<button type="button" data-jid="${j.id}" class="${j.id === pickedJournal ? 'sel' : ''}" aria-pressed="${j.id === pickedJournal}">${esc(j.text)}</button>`).join('')}</div>`
    : '';
}
/* The months a nine can start in: the next First Friday and the two after it, then the eight before it, for someone
   who has already begun and wants to mark the Fridays they've kept. */
function startChoices() {
  const next = monthKey(nextFirstFriday(today())),
    row = m => ({ key: addMonths(next, m), m });
  return { ahead: [0, 1, 2].map(row), begun: [-1, -2, -3, -4, -5, -6, -7, -8].map(row) };
}
function drawStart() {
  const c = startChoices(),
    opt = r =>
      `<option value="${r.key}">${esc(fmtShortY(firstFriday(r.key)))}${r.m === 0 ? ' (the next one)' : ''}</option>`;
  $('newStart').innerHTML =
    `<optgroup label="Starting">${c.ahead.map(opt).join('')}</optgroup><optgroup label="I’ve already begun">${c.begun.map(opt).join('')}</optgroup>`;
  $('newStart').value = c.ahead[0].key;
  drawNewMeta();
}
function drawNewMeta() {
  const key = $('newStart').value,
    past = daysBetween(today(), firstFriday(key)) < 0,
    n = current();
  $('newMeta').textContent =
    `Your ninth Friday will be ${fmtShortY(firstFriday(addMonths(key, NINE - 1)))}.` +
    (past ? ' After you begin, tap each Friday you’ve kept and mark it.' : '') +
    (n && !isDone(n) ? ` The nine you’re on (${keptCount(n)} of 9) will stay in your list.` : '');
}
$('newStart').onchange = drawNewMeta;
function openNew(text, jid) {
  pickedJournal = jid || null;
  $('newIntent').value = typeof text === 'string' ? text : '';
  drawStart();
  drawNewPick();
  show('newOverlay');
}
$('newBtn').onclick = () => openNew();
$('newPick').addEventListener('click', e => {
  const b = e.target.closest('[data-jid]'),
    j = b && journal().find(x => x.id === b.dataset.jid);
  if (!j) return;
  const off = pickedJournal === j.id; // tapping the chosen one again lets it go
  pickedJournal = off ? null : j.id;
  $('newIntent').value = off ? '' : j.text;
  drawNewPick();
});
$('newCancel').onclick = () => hide('newOverlay');
$('newGo').onclick = () => {
  const now = new Date().toISOString(),
    n = {
      id: uidGen(),
      intention: $('newIntent').value.trim(),
      first: $('newStart').value,
      createdAt: Date.now(),
      fridays: {},
      reflections: {},
      completedAt: null,
    },
    j = pickedJournal && journal().find(x => x.id === pickedJournal);
  if (j) {
    j.usedIn = n.id;
    j.usedAt = now;
  }
  pickedJournal = null;
  state.nines.push(n);
  state.current = n.id;
  pickedI = null;
  editing = false;
  save();
  hide('newOverlay');
  render();
  window.scrollTo({ top: 0 });
  toast('Your nine First Fridays have begun. God bless you.');
};

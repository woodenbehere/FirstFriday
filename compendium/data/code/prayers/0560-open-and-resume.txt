/* Opening the sheet, changing set, and picking up where you left off */
function redrawKeepingPlace() {
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => (d.open = !!open[i]));
  sh.scrollTop = y;
}
// the set that suits today: the Holy Hour the night before a First Friday, otherwise the prayers of reparation
function setForToday() {
  return daysBetween(today(), nextFirstFriday(today())) === 1 ? 'hour' : 'rep';
}
function openPrayers(id) {
  pset = SETS[id] ? id : setForToday();
  drawPrayers();
  show('prayOverlay');
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
$('setTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-set]');
  if (!b || b.dataset.set === pset) return;
  openPrayers(b.dataset.set);
  const on = $('setTabs').querySelector('[aria-pressed="true"]');
  on.focus({ preventScroll: true });
  on.scrollIntoView({ block: 'nearest', inline: 'center' });
});
/* Pick up where I left off: with today's prayers partly said, open the step you're on and jump to it. With every
   icon lit but the set not counted yet, jump to the button at the end. Not begun, or already said: stay at the top. */
function resumePlace() {
  if (saidToday(pset) || !Object.values(bdCounts()).some(k => k > 0)) return;
  const slot = $('prayBody').querySelector('.next-slot'),
    sec = slot && slot.closest('details');
  if (sec) sec.open = true;
  alignTo(sec || $('doneSlot'));
}
// put t just under the sticky header (growing the spacer at the bottom if t is near the end)
function alignTo(t) {
  if (!t) return;
  const sh = $('prayOverlay').querySelector('.sheet');
  requestAnimationFrame(() => {
    const top = Math.max(
      0,
      sh.scrollTop +
        t.getBoundingClientRect().top -
        sh.getBoundingClientRect().top -
        sh.querySelector('.sheet-head').offsetHeight -
        4
    );
    const sp = $('praySpacer'),
      room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
    sp.style.height = Math.max(0, top - room) + 'px';
    sh.scrollTop = top;
  });
}
// controller: if the step you're on is folded shut, open it and bring it to the top (true = it was shut)
function padReveal() {
  const slot = $('prayBody').querySelector('.next-slot'),
    sec = slot && slot.closest('details');
  if (!sec || sec.open) return false;
  $('prayBody')
    .querySelectorAll('details[open]')
    .forEach(d => (d.open = false));
  sec.open = true;
  alignTo(sec);
  return true;
}
$('prayBtn').onclick = () => openPrayers();
$('prayClose').onclick = () => hide('prayOverlay');

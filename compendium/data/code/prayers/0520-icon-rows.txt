/* Icon rows and the next-prayer box */
// how many icons are lit in each step of each set, for today only: { day, c: { rep: { 0: 2, … } } }
const BEAD_KEY = LS_KEY + '-beads';
/** @type {BeadState} */
let bdState = { day: '', c: {} };
try {
  bdState = JSON.parse(localStorage.getItem(BEAD_KEY) || 'null') || bdState;
} catch (e) {}
const todayKey = () => dayKey(today());
function bdCounts() {
  const d = todayKey();
  if (bdState.day !== d) bdState = { day: d, c: {} };
  return bdState.c[pset] || (bdState.c[pset] = {});
}
function bdSave() {
  try {
    localStorage.setItem(BEAD_KEY, JSON.stringify(bdState));
  } catch (e) {}
}
const rowLen = st => (SETS[pset].steps[st] || []).length;
const rowFull = st => rowLen(st) > 0 && (bdCounts()[st] || 0) >= rowLen(st);
// the step you're on: the first that isn't finished (-1 when all are)
const curStep = () => SETS[pset].steps.findIndex((_, i) => !rowFull(i));
function bdRow(st) {
  const ids = SETS[pset].steps[st],
    c = bdCounts()[st] || 0,
    full = c >= ids.length,
    cs = curStep();
  return (
    `<div class="bd-row" data-step="${st}" role="group" aria-label="${T('Prayers said', 'Orationes dictae')}: ${c} / ${ids.length}">` +
    ids
      .map((id, i) => {
        const p = PRAYERS[id],
          cls = i < c ? (full ? 'on gold' : 'on') : st === cs && i === c ? 'next' : '';
        return `<button type="button" class="bd-btn ${cls}" data-i="${i}" aria-label="${esc(prayerTitle(p))}${i < c ? T(', prayed', ', dicta') : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${BD_ICON[p.icon]}</svg></button>`;
      })
      .join('') +
    `</div>`
  );
}
function nextBox(st) {
  const i = bdCounts()[st] || 0,
    p = PRAYERS[SETS[pset].steps[st][i]],
    first = st === 0 && i === 0;
  return `<div class="next-prayer" aria-live="polite"><span class="np-label"><span>${T('Next', 'Proxime')} · ${esc(prayerTitle(p))}</span><span class="np-hint" aria-hidden="true">‹ ${T('swipe', 'trahe')} ›</span></span>${prayerBody(p)}<p class="from">${esc(p.from)}</p>
    <div class="np-nav"><button type="button" data-nav="-1"${first ? ' disabled' : ''}>‹ ${T('Back', 'Retro')}</button><button type="button" data-nav="1">${T('Prayed', 'Dicta')} ›</button></div></div>`;
}

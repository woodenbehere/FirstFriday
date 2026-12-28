/* Working out which achievements are earned */
// the longest run in a sorted list of numbers that go up by one
function longestRun(sorted) {
  let best = 0,
    run = 0,
    prev = null;
  for (const x of sorted) {
    run = prev !== null && x === prev + 1 ? run + 1 : 1;
    prev = x;
    if (run > best) best = run;
  }
  return best;
}
function achStats() {
  const f = state.flags || {},
    S = {
      nines: state.nines.length,
      done: 0,
      full: 0,
      bestFull: 0,
      bestConf: 0,
      onTheFirst: 0,
      lent: 0,
      refl: 0,
      sacredHeart: 0,
      margaret: 0,
      goodFriday: 0,
      june: 0,
      journal: journal().length,
      promises: f.promises ? 1 : 0,
      calendar: f.calendar ? 1 : 0,
      latin: f.latin ? 1 : 0,
    };
  // by month, so a Friday marked in two overlapping nines counts once
  const kept = new Set(),
    conf = new Set(),
    hours = new Set();
  for (const n of state.nines) {
    let full = 0,
      nConf = 0;
    for (let i = 0; i < NINE; i++) {
      const key = addMonths(n.first, i),
        r = marks(n, i);
      if (r.confession) {
        nConf++;
        conf.add(key);
      }
      if (r.hour) hours.add(key);
      if (!isKept(n, i)) continue;
      kept.add(key);
      if (isFull(n, i)) full++;
      const d = fridayOf(n, i),
        toEaster = daysBetween(d, easterOf(d.getFullYear()));
      if (d.getDate() === 1) S.onTheFirst = 1;
      if (toEaster > 0 && toEaster <= 46) S.lent = 1; // Ash Wednesday is 46 days before Easter
    }
    S.full += full;
    S.bestFull = Math.max(S.bestFull, full);
    S.bestConf = Math.max(S.bestConf, nConf);
    if (isDone(n)) S.done++;
    S.refl += Object.values(n.reflections || {}).filter(r => r && r.text).length;
  }
  S.total = kept.size;
  S.conf = conf.size;
  S.hours = hours.size;
  // months counted from year 0, so December and January are neighbours
  const monthNo = k => +k.slice(0, 4) * 12 + +k.slice(5);
  S.run = longestRun([...kept].map(monthNo).sort((a, b) => a - b));
  // the prayer log
  S.said = state.log.length;
  S.rep = state.log.filter(l => l.s === 'rep').length;
  S.sets = new Set(state.log.map(l => l.s)).size;
  const days = [...new Set(state.log.map(l => l.d))].sort(),
    epoch = fromKey('2000-01-01'),
    junes = {};
  S.days = longestRun(days.map(k => daysBetween(epoch, fromKey(k))));
  for (const k of days) {
    const d = fromKey(k);
    if (isSacredHeart(d)) S.sacredHeart = 1;
    if (isGoodFriday(d)) S.goodFriday = 1;
    if (k.endsWith('-10-16')) S.margaret = 1;
    if (k.slice(5, 7) === '06') S.june = Math.max(S.june, (junes[k.slice(0, 4)] = (junes[k.slice(0, 4)] || 0) + 1));
  }
  return S;
}
let achPending = [],
  achFirstRun = false;
function checkAch(S) {
  if (!state.ach) state.ach = {};
  const now = new Date().toISOString(),
    fresh = ACHIEVEMENTS.filter(a => !state.ach[a.id] && a.v(S) >= a.goal);
  if (!fresh.length) return;
  for (const a of fresh) state.ach[a.id] = now;
  // a restored or older history can earn many at once: say so in one pop-up
  if (!state.achInit && fresh.length > 2) achFirstRun = true;
  state.achInit = true;
  save();
  achPending.push(...fresh);
  setTimeout(flushAch, 350);
}
function flagAch(f) {
  state.flags = state.flags || {};
  if (state.flags[f]) return;
  state.flags[f] = true;
  save();
  const S = achStats();
  checkAch(S);
  drawAchCard(S);
}
// Show what's newly earned, once nothing else is open: hide() and unlock() call this again.
function flushAch() {
  if (!achPending.length || !$('lockScreen').hidden || document.querySelector('.overlay:not([hidden])')) return;
  const list = achPending.splice(0);
  $('achNewTitle').textContent = achFirstRun
    ? `You’ve already earned ${list.length} achievements`
    : list.length === 1
      ? 'Achievement earned'
      : `${list.length} achievements earned`;
  achFirstRun = false;
  $('achNewList').innerHTML = list
    .map(
      a =>
        `<div>${medalSvg(a, true, true)}<p style="margin:0"><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></p></div>`
    )
    .join('');
  show('achNewOverlay');
  petals();
}
$('achNewDone').onclick = () => hide('achNewOverlay');
$('achNewAll').onclick = () => {
  hide('achNewOverlay');
  openAch();
};

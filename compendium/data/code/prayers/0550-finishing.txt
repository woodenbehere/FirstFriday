/* Finishing a set: the prayer log, and marking the Friday or the Holy Hour */
// state.log has one line per set per day: { d: "2027-01-01", s: "rep" }
const saidToday = id => state.log.some(l => l.s === id && l.d === todayKey());
function finishSet() {
  if (saidToday(pset)) return;
  const n = current(),
    now = new Date().toISOString();
  state.log.push({ d: todayKey(), s: pset });
  /* The prayers of reparation said on a First Friday mark that Friday's prayers; the Holy Hour kept on the Thursday
     before marks its Holy Hour. On any other day the prayers are counted in the log only. */
  let msg = T('Said, and counted. Thanks be to God.', 'Dictae et numeratae sunt. Deo gratias.');
  if (n)
    for (let i = 0; i < NINE; i++) {
      const away = daysBetween(today(), fridayOf(n, i)),
        part = pset === 'rep' && away === 0 ? 'prayers' : pset === 'hour' && away === 1 ? 'hour' : null;
      if (!part || marks(n, i)[part]) continue;
      n.fridays[i] = Object.assign({}, marks(n, i), { [part]: now });
      msg =
        part === 'hour'
          ? 'Holy Hour marked. Thank you for watching with Him.'
          : 'Prayers of reparation marked for today';
    }
  save();
  render();
  redrawKeepingPlace();
  toast(msg);
}
$('prayBody').addEventListener('click', e => {
  if (e.target.id === 'sheetMark') finishSet();
});

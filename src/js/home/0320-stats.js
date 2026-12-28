/* Progress cards: this nine, First Fridays in all, the finish, prayers said */
function drawStats(S) {
  const n = current(),
    el = $('stats');
  el.hidden = !state.nines.length && !state.log.length;
  if (el.hidden) return;
  const k = n ? keptCount(n) : 0,
    last = n && fridayOf(n, NINE - 1);
  el.innerHTML = `<div class="stat"><span class="label">These nine</span><b>${k} <small>of 9</small></b><div class="bar"><i style="width:${((k / NINE) * 100).toFixed(1)}%"></i></div></div>
    <div class="stat"><span class="label">${n && isDone(n) ? 'Finished' : 'Ninth Friday'}</span><b class="sm">${n ? fmtShortY(isDone(n) ? n.completedAt : last) : '–'}</b></div>
    <div class="stat"><span class="label">First Fridays in all</span><b>${nf(S.total)}</b></div>
    <div class="stat"><span class="label">Prayers said</span><b>${nf(S.said)} <small>${S.said === 1 ? 'time' : 'times'}</small></b></div>`;
}

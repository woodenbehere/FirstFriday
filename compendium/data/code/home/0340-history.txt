/* Your nines: the history list */
function drawHistory() {
  const list = [...state.nines].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    h = $('hist');
  if (!list.length) {
    h.innerHTML = `<li class="empty-hist">Each nine you begin will be listed here, with its intention and dates.</li>`;
    return;
  }
  h.innerHTML = list
    .map(n => {
      const k = keptCount(n),
        done = k === NINE,
        cur = n.id === state.current;
      const chip = cur
        ? '<span class="chip">Showing</span>'
        : done
          ? '<span class="chip done">Complete</span>'
          : missedList(n).length
            ? '<span class="chip kind">Set aside</span>'
            : '<span class="chip">In progress</span>';
      const dots = Array.from({ length: NINE }, (_, i) => `<i class="${statusOf(n, i)}"></i>`).join('');
      return `<li class="hist-item"><button class="hist-btn" data-open="${esc(n.id)}" aria-label="${cur ? 'Showing' : 'Open'}: ${esc(n.intention || 'no intention written')}, ${k} of 9 kept"><div class="hist-body">${chip}<p class="hist-intent">${n.intention ? esc(n.intention) : '<span style="opacity:.6">No intention written</span>'}</p><div class="nine-dots" aria-hidden="true">${dots}</div><div class="meta">${fmtMonthY(fridayOf(n, 0))} to ${fmtMonthY(fridayOf(n, NINE - 1))} · ${done ? 'all nine kept' : `${k} of 9`}</div></div><span class="hist-go">${cur ? '' : 'Open'}</span></button></li>`;
    })
    .join('');
}
$('hist').addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b || !state.nines.some(n => n.id === b.dataset.open)) return;
  state.current = b.dataset.open;
  pickedI = null;
  editing = false;
  save();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

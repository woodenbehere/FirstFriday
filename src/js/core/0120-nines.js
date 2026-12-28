/* A nine: its Fridays, what's kept, what's missed, and which Friday to show */
const fridayOf = (n, i) => firstFriday(addMonths(n.first, i));
// what's marked for Friday i (an empty object when nothing is)
const marks = (n, i) => (n.fridays && n.fridays[i]) || {};
const isKept = (n, i) => !!(marks(n, i).mass && marks(n, i).communion);
// everything marked, except the Holy Hour, which is optional
const isFull = (n, i) => PARTS.every(p => p.optional || marks(n, i)[p.id]);
function keptCount(n) {
  let k = 0;
  for (let i = 0; i < NINE; i++) if (isKept(n, i)) k++;
  return k;
}
const isDone = n => keptCount(n) === NINE;
// how a Friday stands today: kept, today, ahead, or missed (gone by without Mass and Communion marked)
function statusOf(n, i) {
  if (isKept(n, i)) return 'kept';
  const d = daysBetween(today(), fridayOf(n, i));
  return d === 0 ? 'today' : d > 0 ? 'ahead' : 'missed';
}
function missedList(n) {
  const out = [];
  for (let i = 0; i < NINE; i++) if (statusOf(n, i) === 'missed') out.push(i);
  return out;
}
/* The Friday the main screen opens on: the next one still to come (today's counts). A kept Friday stays up
   for its eight days after, while there's still time to mark a Confession for it. */
function focusI(n) {
  for (let i = 0; i < NINE; i++) {
    const d = daysBetween(today(), fridayOf(n, i));
    if (d >= 0) return i;
    if (d >= -8 && isKept(n, i) && !marks(n, i).confession) return i;
  }
  return NINE - 1;
}
// the Friday on show: the one tapped, or the one to open on
let pickedI = null;
const shownI = n => (pickedI === null ? focusI(n) : pickedI);
// the first and last day a part can be marked for a Friday
const partFrom = (p, f) => addDays(f, p.from);
const partOpen = (p, f) => daysBetween(partFrom(p, f), today()) >= 0;

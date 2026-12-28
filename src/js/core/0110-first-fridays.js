/* Dates: First Fridays, Easter, the feast of the Sacred Heart, and how dates are written */
// Every date is kept at noon, so an hour's change for daylight saving can never move it to another day.
const DAY = 86400000;
function noon(d) {
  const x = new Date(d);
  return new Date(x.getFullYear(), x.getMonth(), x.getDate(), 12);
}
const today = () => noon(new Date());
function addDays(d, n) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
}
// whole days from a to b (negative when b is earlier)
const daysBetween = (a, b) => Math.round((noon(b) - noon(a)) / DAY);
const two = n => String(n).padStart(2, '0');
// "2027-01-01" and back
const dayKey = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
function fromKey(k) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d || 1, 12);
}
const monthKey = d => dayKey(d).slice(0, 7);
function addMonths(key, n) {
  const d = fromKey(key);
  return monthKey(new Date(d.getFullYear(), d.getMonth() + n, 1, 12));
}
// the First Friday of a month ("2027-01"): always the 1st to the 7th. getDay() is 5 on a Friday.
function firstFriday(key) {
  const first = fromKey(key);
  return addDays(first, (5 - first.getDay() + 7) % 7);
}
// the First Friday on or after a day
function nextFirstFriday(from) {
  const key = monthKey(from),
    f = firstFriday(key);
  return daysBetween(from, f) >= 0 ? f : firstFriday(addMonths(key, 1));
}
// Easter Sunday (the "anonymous Gregorian" calculation)
function easterOf(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31),
    da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da, 12);
}
const isGoodFriday = d => daysBetween(d, easterOf(d.getFullYear())) === 2;
// the Solemnity of the Most Sacred Heart: the Friday 68 days after Easter
const isSacredHeart = d => daysBetween(easterOf(d.getFullYear()), d) === 68;

const dateText = (d, o) => new Date(d).toLocaleDateString(undefined, o);
const fmtDate = d => dateText(d, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const fmtLong = d => dateText(d, { weekday: 'long', month: 'long', day: 'numeric' });
const fmtShort = d => dateText(d, { month: 'short', day: 'numeric' });
const fmtShortY = d => dateText(d, { month: 'short', day: 'numeric', year: 'numeric' });
const fmtMonth = d => dateText(d, { month: 'long' });
const fmtMon = d => dateText(d, { month: 'short' });
const fmtMonthY = d => dateText(d, { month: 'long', year: 'numeric' });
// "Today", "Tomorrow", "In 4 days", "3 days ago"
function awayText(d) {
  const n = daysBetween(today(), d);
  if (n === 0) return 'Today';
  if (n === 1) return 'Tomorrow';
  if (n === -1) return 'Yesterday';
  return n > 0 ? `In ${n} days` : `${-n} days ago`;
}

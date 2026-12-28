/* Settings, small helpers and the saved state */
const NINE = 9;
const LS_KEY = 'firstfridays-data',
  THEME_KEY = 'firstfridays-theme';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const nf = n => n.toLocaleString();

/* What can be marked for each First Friday. A Friday is kept when Mass and Communion are both marked; the rest is
   part of the devotion but never undoes a kept Friday. from/to: the days it can be marked, counted from the Friday. */
const PARTS = [
  { id: 'confession', name: 'Confession', from: -8, to: 8 },
  { id: 'hour', name: 'Holy Hour', from: -1, to: 999, optional: true },
  { id: 'mass', name: 'Holy Mass', from: 0, to: 999 },
  { id: 'communion', name: 'Holy Communion', from: 0, to: 999 },
  { id: 'prayers', name: 'Prayers of reparation', from: 0, to: 999 },
];

function blankState() {
  return { nines: [], current: null, journal: [], log: [], updatedAt: 0 };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && Array.isArray(s.nines)) state = Object.assign(blankState(), s);
  }
} catch (e) {}

function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {
    toast('This phone’s storage is full, so that wasn’t saved. Save a backup.');
  }
}
function current() {
  return state.nines.find(n => n.id === state.current) || null;
}

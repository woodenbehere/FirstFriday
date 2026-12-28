/* Save and restore a backup */
/* ---------- backup / restore ---------- */
$('exportBtn').onclick = () => {
  // the prayers, plus the look (theme, language, text size); never the PIN
  const data = Object.assign({}, state, { settings: { theme, lang, size: sizeI } });
  downloadFile(`first-fridays-backup-${todayKey()}.json`, JSON.stringify(data, null, 2), 'application/json');
  toast('Backup saved to your downloads');
};
$('importBtn').onclick = () => $('importFile').click();
// "2 nines · 11 First Fridays kept · prayers said 14 times · 3 intentions in the journal · saved Jan 3, 2027"
function backupSummary(d) {
  const k = d.nines.reduce((sum, n) => sum + keptCount(n), 0),
    j = (d.journal || []).length,
    said = (d.log || []).length,
    parts = [
      d.nines.length === 1 ? '1 nine' : `${d.nines.length} nines`,
      k === 1 ? '1 First Friday kept' : `${k} First Fridays kept`,
    ];
  if (said) parts.push(said === 1 ? 'prayers said once' : `prayers said ${said} times`);
  if (j) parts.push(j === 1 ? '1 intention in the journal' : `${j} intentions in the journal`);
  if (d.updatedAt) parts.push('saved ' + fmtShortY(d.updatedAt));
  return parts.join(' · ');
}
// is this really a First Fridays backup? (another app's file, or a damaged one, must not replace anything)
function goodBackup(d) {
  const month = /^\d{4}-(0[1-9]|1[0-2])$/,
    obj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  return (
    obj(d) &&
    Array.isArray(d.nines) &&
    d.nines.every(n => obj(n) && typeof n.id === 'string' && month.test(n.first) && obj(n.fridays)) &&
    ['log', 'journal'].every(k => d[k] === undefined || (Array.isArray(d[k]) && d[k].every(obj)))
  );
}
let restoreData = null;
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!goodBackup(d)) throw 0;
      // say what's in the file and what's on the phone, and ask before replacing anything
      restoreData = d;
      $('restoreFile').textContent = backupSummary(d);
      $('restoreHere').textContent =
        state.nines.length || state.log.length || journal().length ? backupSummary(state) : 'Nothing yet';
      show('restoreOverlay');
    } catch (err) {
      toast('That file isn’t a First Fridays backup');
    }
    e.target.value = '';
  };
  r.readAsText(f);
};
$('restoreNo').onclick = () => {
  restoreData = null;
  hide('restoreOverlay');
};
$('restoreSaveFirst').onclick = () => $('exportBtn').click();
$('restoreYes').onclick = () => {
  const d = restoreData;
  if (!d) return;
  restoreData = null;
  const st = d.settings;
  delete d.settings;
  state = Object.assign(blankState(), d);
  pickedI = null;
  editing = false;
  clearDayKeys();
  if (st) {
    try {
      if (THEMES.includes(st.theme)) localStorage.setItem(THEME_KEY, (theme = st.theme));
      if (st.lang === 'la' || st.lang === 'en') localStorage.setItem(LS_KEY + '-lang', (lang = st.lang));
      if (st.size >= 0 && st.size < SIZES.length) localStorage.setItem(LS_KEY + '-size', (sizeI = st.size));
    } catch (e) {}
    applyTheme();
    applySize();
  }
  save();
  hide('restoreOverlay');
  render();
  toast('Backup restored');
};

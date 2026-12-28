/* A reflection for each Friday */
function reflOf(n, i) {
  const r = n.reflections && n.reflections[i];
  return r && r.text ? r : null;
}
let reflI = null;
function openRefl(i) {
  const n = current();
  if (!n) return;
  const r = reflOf(n, i);
  reflI = i;
  $('reflTitle').textContent = `Friday ${i + 1}: ${fmtMonth(fridayOf(n, i))}`;
  $('reflMeta').textContent = r ? `Last saved ${fmtShortY(r.updatedAt)}` : fmtDate(fridayOf(n, i));
  $('reflText').value = r ? r.text : '';
  $('reflDelete').hidden = !r;
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
function saveRefl(text) {
  const n = current();
  if (!n || reflI === null) return;
  n.reflections = n.reflections || {};
  if (text) n.reflections[reflI] = { text, updatedAt: new Date().toISOString() };
  else delete n.reflections[reflI];
  save();
  hide('reflOverlay');
  render();
}
$('reflCancel').onclick = () => hide('reflOverlay');
$('reflSave').onclick = () => {
  const t = $('reflText').value.trim(),
    had = !!reflOf(current(), reflI);
  if (!t && had) {
    $('reflDelete').click();
    return;
  }
  saveRefl(t);
  if (t) toast('Reflection saved');
};
$('reflDelete').onclick = () =>
  confirmBox('Delete this reflection?', 'The words can’t be brought back.', 'Delete', () => {
    saveRefl('');
    toast('Reflection deleted');
  });

/* A reflection for each Friday */
function reflOf(n, i) {
  const r = n.reflections && n.reflections[i];
  return r && r.text ? r : null;
}
let reflI = null;
/* Words being written are kept on every keystroke, apart from the saved reflection, until they're saved or cancelled.
   So nothing is lost if the app locks, the phone closes it, or the pop-up is closed by a stray tap. */
const DRAFT_KEY = LS_KEY + '-drafts';
let drafts = {};
try {
  drafts = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null') || {};
} catch (e) {}
const draftId = (n, i) => `${n.id}:${i}`;
// text null forgets the draft
function setDraft(n, i, text) {
  if (text === null) delete drafts[draftId(n, i)];
  else drafts[draftId(n, i)] = text;
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
  } catch (e) {}
}
function openRefl(i) {
  const n = current();
  if (!n) return;
  const r = reflOf(n, i),
    draft = drafts[draftId(n, i)];
  reflI = i;
  $('reflTitle').textContent = `Friday ${i + 1}: ${fmtMonth(fridayOf(n, i))}`;
  $('reflMeta').textContent = r ? `Last saved ${fmtShortY(r.updatedAt)}` : fmtDate(fridayOf(n, i));
  $('reflText').value = draft !== undefined ? draft : r ? r.text : '';
  if (draft !== undefined) $('reflMeta').textContent = 'These words haven’t been saved yet.';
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
  setDraft(n, reflI, null);
  save();
  hide('reflOverlay');
  render();
}
$('reflText').addEventListener('input', () => {
  if (current() && reflI !== null) setDraft(current(), reflI, $('reflText').value);
});
$('reflCancel').onclick = () => {
  if (current() && reflI !== null) setDraft(current(), reflI, null);
  hide('reflOverlay');
};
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

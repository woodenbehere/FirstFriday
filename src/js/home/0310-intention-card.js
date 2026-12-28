/* The Praying for intention card */
let editing = false;
function drawIntent() {
  const n = current(),
    el = $('intentCard');
  el.hidden = !n;
  if (!n) return;
  const status =
    `Began ${fmtMonthY(fridayOf(n, 0))}` + (n.completedAt ? ` · Completed ${fmtShortY(n.completedAt)}` : '');
  if (editing) {
    el.innerHTML = `<label class="label" for="editIntent">Your intention</label><textarea id="editIntent">${esc(n.intention || '')}</textarea>
      <div class="intent-row"><span class="meta">${status}</span><span><button class="link-btn" id="editCancel">Cancel</button> <button class="link-btn" id="editSave">Save</button></span></div>`;
    $('editIntent').focus();
    $('editCancel').onclick = () => {
      editing = false;
      drawIntent();
    };
    $('editSave').onclick = () => {
      n.intention = $('editIntent').value.trim();
      editing = false;
      save();
      render();
      toast('Intention saved');
    };
    return;
  }
  el.innerHTML = `<span class="label">Praying for</span>
    <p class="intent-text${n.intention ? '' : ' empty'}">${n.intention ? esc(n.intention) : 'No intention written yet.'}</p>
    <div class="intent-row"><span class="meta">${status}</span><button class="link-btn" id="editBtn">Edit intention</button></div>`;
  $('editBtn').onclick = () => {
    editing = true;
    drawIntent();
  };
}

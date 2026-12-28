/* Pop-ups, the yes / no box, toasts, petals, the celebration, and saving a file */
/* ---------- overlays, toast, petals ---------- */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
  // an achievement earned while something was open shows once everything is closed
  if (achPending.length) setTimeout(flushAch, 350);
}
// tapping outside a pop-up closes it; Escape closes only the one on top (they're in that order in the page)
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) hide(o.id);
  })
);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelectorAll('.overlay:not([hidden])');
  if (open.length) hide(open[open.length - 1].id);
});
/* the yes / no box: runs yes() only when its button is tapped */
let confirmCb = null;
function confirmBox(title, text, label, yes) {
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYes').textContent = label;
  confirmCb = yes;
  show('confirmOverlay');
  $('confirmNo').focus();
}
$('confirmNo').onclick = () => hide('confirmOverlay');
$('confirmYes').onclick = () => {
  hide('confirmOverlay');
  confirmCb();
};
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3400);
}
function petals() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 44; i++) {
    const p = document.createElement('div');
    p.className = 'petal-fall';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', Math.random() * 120 - 60 + 'px');
    p.style.setProperty('--rot', Math.random() * 720 - 360 + 'deg');
    p.style.animationDuration = 3 + Math.random() * 3 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    if (i % 3 === 0) p.style.background = 'var(--gold)';
    else if (i % 3 === 1) p.style.background = 'var(--crimson-light)';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
function celebrate() {
  show('celebOverlay');
  petals();
}
$('celebDone').onclick = () => hide('celebOverlay');
// hand a file to the phone's downloads
function downloadFile(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

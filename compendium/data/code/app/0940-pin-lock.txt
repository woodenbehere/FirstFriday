/* PIN lock */
/* ---------- PIN lock ---------- */
const PIN_KEY = 'firstfridays-pin';
let pinRec = null;
try {
  pinRec = JSON.parse(localStorage.getItem(PIN_KEY) || 'null');
} catch (e) {}
function h53(str) {
  let h1 = 0xdeadbeef,
    h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const hashPin = (pin, salt) => h53(salt + ':' + pin + ':fridays');
let lockMode = 'enter',
  entry = '',
  firstPin = '',
  fails = 0;
// the pop-ups you type in: one that was open when the app locked opens again, words and all, after the PIN
const TYPING = ['newOverlay', 'journalOverlay', 'reflOverlay'];
let reopen = [];
const wrapEl = document.querySelector('.wrap');
function setLockText(title, msg, err) {
  $('lockTitle').textContent = title;
  $('lockMsg').textContent = msg || '';
  $('lockMsg').classList.toggle('err', !!err);
}
function drawDots() {
  [...$('pinDots').children].forEach((d, i) => d.classList.toggle('on', i < entry.length));
}
function lock(mode) {
  lockMode = mode || (pinRec ? 'enter' : 'create');
  entry = '';
  drawDots();
  if ($('lockScreen').hidden) reopen = TYPING.filter(id => !$(id).hidden);
  document.querySelectorAll('.overlay').forEach(o => (o.hidden = true));
  document.body.classList.add('locked');
  wrapEl.inert = true;
  $('lockScreen').hidden = false;
  $('lockCancel').style.visibility = lockMode === 'change' || lockMode === 'clear' ? 'visible' : 'hidden';
  $('forgotBtn').hidden = lockMode !== 'enter';
  if (lockMode === 'enter') setLockText('Enter your PIN', '');
  else if (lockMode === 'change') setLockText('Enter your current PIN', '');
  else if (lockMode === 'clear')
    setLockText(
      'Clear all history?',
      'Enter your PIN to permanently delete every First Friday, intention, reflection and journal entry.',
      true
    );
  else
    setLockText(
      'Create a 4-digit PIN',
      'You’ll enter it each time you open this page. It keeps others out of the app on this phone, but your prayers aren’t encrypted, so keep the phone itself locked too.'
    );
}
function unlock() {
  document.body.classList.remove('locked');
  wrapEl.inert = false;
  $('lockScreen').hidden = true;
  entry = '';
  fails = 0;
  reopen.forEach(show);
  reopen = [];
  setTimeout(flushAch, 350);
}
function bad(msg) {
  const d = $('pinDots');
  d.classList.remove('shake');
  void d.offsetWidth;
  d.classList.add('shake');
  entry = '';
  drawDots();
  $('lockMsg').textContent = msg;
  $('lockMsg').classList.add('err');
}
function submitPin() {
  if (lockMode === 'clear') {
    if (pinRec && hashPin(entry, pinRec.salt) === pinRec.hash) {
      eraseHistory();
      render();
      unlock();
      toast('History cleared');
    } else bad('Incorrect PIN. Nothing was deleted.');
    return;
  }
  if (lockMode === 'enter' || lockMode === 'change') {
    if (pinRec && hashPin(entry, pinRec.salt) === pinRec.hash) {
      if (lockMode === 'change') {
        lockMode = 'create';
        entry = '';
        drawDots();
        $('lockCancel').style.visibility = 'visible';
        setLockText('Choose a new PIN', '');
      } else unlock();
    } else {
      fails++;
      bad(fails >= 3 ? 'Incorrect PIN. Take your time.' : 'Incorrect PIN');
    }
  } else if (lockMode === 'create') {
    firstPin = entry;
    lockMode = 'confirm';
    entry = '';
    drawDots();
    setLockText('Confirm your PIN', 'Enter the same 4 digits again.');
  } else if (lockMode === 'confirm') {
    if (entry === firstPin) {
      const salt = Math.random().toString(36).slice(2, 10);
      pinRec = { salt, hash: hashPin(entry, salt) };
      try {
        localStorage.setItem(PIN_KEY, JSON.stringify(pinRec));
      } catch (e) {}
      unlock();
      toast('PIN saved');
    } else {
      lockMode = 'create';
      bad('Those didn’t match. Choose a PIN again.');
      $('lockTitle').textContent = 'Create a 4-digit PIN';
    }
  }
}
function press(k) {
  if (k === 'del') {
    entry = entry.slice(0, -1);
    drawDots();
    return;
  }
  if (entry.length >= 4) return;
  entry += k;
  drawDots();
  if (entry.length === 4) setTimeout(submitPin, 140);
}
$('keypad').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) press(b.dataset.k);
});
document.addEventListener(
  'keydown',
  e => {
    if ($('lockScreen').hidden) return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      press(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      press('del');
    }
  },
  true
);
$('lockCancel').onclick = () => unlock();
$('lockNowBtn').onclick = () => lock();
$('clearHistBtn').onclick = () => {
  if (!state.nines.length && !state.log.length && !journal().length) {
    toast('There’s no history to clear');
    return;
  }
  lock(pinRec ? 'clear' : 'create');
};
$('changePinBtn').onclick = () => lock(pinRec ? 'change' : 'create');
$('forgotBtn').onclick = () => {
  const f = $('lockFoot');
  f.innerHTML = `<span class="meta" style="flex-basis:100%">A forgotten PIN can’t be recovered. You can erase everything on this page and start fresh, then restore a backup if you have one.</span>
    <button class="link-btn" id="eraseNo">Keep trying</button><button class="link-btn" id="eraseYes" style="color:var(--accent)">Erase and start over</button>`;
  f.style.flexWrap = 'wrap';
  $('eraseNo').onclick = resetFoot;
  $('eraseYes').onclick = () => {
    try {
      localStorage.removeItem(PIN_KEY);
    } catch (e) {}
    pinRec = null;
    eraseHistory();
    render();
    resetFoot();
    lock('create');
  };
};
// back to an empty app (the theme, language and text size stay)
function eraseHistory() {
  clearDayKeys();
  state = blankState();
  achPending = [];
  reopen = [];
  pickedI = null;
  editing = false;
  save();
}
// today's taps in the icon rows and unsaved reflections belong to the history being cleared
function clearDayKeys() {
  bdState = { day: '', c: {} };
  drafts = {};
  try {
    localStorage.removeItem(BEAD_KEY);
    localStorage.removeItem(DRAFT_KEY);
  } catch (e) {}
}
function resetFoot() {
  const f = $('lockFoot');
  f.innerHTML = `<button class="link-btn" id="forgotBtn">Forgot PIN?</button>`;
  f.style.flexWrap = '';
  bindForgot();
}
const forgotHandler = $('forgotBtn').onclick;
function bindForgot() {
  $('forgotBtn').onclick = forgotHandler;
  $('forgotBtn').hidden = lockMode !== 'enter';
}

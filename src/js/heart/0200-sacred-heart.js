/* The Sacred Heart on the main screen, with the nine Fridays around it */
/* The heart fills from the bottom, one ninth for each Friday kept; the flames grow with it, and a sheaf of rays
   lights behind every kept Friday. The nine medallions run clockwise from the top. Middle of the picture: 180,180. */
const HEART_PATH = 'M0,62 C-74,14 -72,-44 -34,-44 C-15,-44 -4,-32 0,-20 C4,-32 15,-44 34,-44 C72,-44 74,14 0,62Z';
const HEART_TOP = -44,
  HEART_H = 106;
const RING_R = 143,
  MEDAL_R = 25;
const FLAME_PATH =
  'M0,0 C-15,-7 -19,-20 -10,-33 C-9,-26 -6,-23 -3,-22 C-7,-35 -2,-46 6,-56 C5,-45 10,-41 13,-33 C15,-29 16,-25 14,-20 C18,-22 19,-26 19,-30 C24,-17 16,-5 0,0Z';
// where medallion i sits, and its angle in degrees (0 = top, clockwise)
function ringSpot(i) {
  const a = (i * 360) / NINE,
    r = (a * Math.PI) / 180;
  return { a, x: 180 + RING_R * Math.sin(r), y: 180 - RING_R * Math.cos(r) };
}
// five rays behind each Friday, long and short by turns
function raysSvg(lit) {
  let h = '';
  for (let i = 0; i < NINE; i++)
    for (let k = -2; k <= 2; k++) {
      const len = k % 2 ? 98 : 112;
      h += `<path class="ray${lit(i) ? ' on' : ''}" transform="rotate(${i * 40 + k * 8})" d="M-1.5,-58 L0,-${len} L1.5,-58Z"/>`;
    }
  return h;
}
// the crown of thorns across the heart: two strands twisted together, with a thorn at every other crossing
function thornsSvg() {
  const pt = (x, s) => [x, 4 + 7 * Math.cos((x / 56) * 1.5) + s * 3.6 * Math.sin(x / 5.2)];
  const strand = s => {
    let d = '';
    for (let x = -53; x <= 53; x += 2)
      d +=
        (d ? 'L' : 'M') +
        pt(x, s)
          .map(v => v.toFixed(1))
          .join(',');
    return d;
  };
  let spikes = '';
  for (let x = -47, k = 0; x <= 47; x += 11.7, k++) {
    const [px, py] = pt(x, 0),
      up = k % 2 ? 1 : -1;
    spikes += `M${(px - 2).toFixed(1)},${py.toFixed(1)} L${(px + 3 * up).toFixed(1)},${(py + 11 * up).toFixed(1)} L${(px + 2).toFixed(1)},${py.toFixed(1)}Z`;
  }
  return `<path class="thorn-spike" d="${spikes}"/><path class="thorn" d="${strand(1)}"/><path class="thorn b" d="${strand(-1)}"/>`;
}
// the heart itself, k Fridays full (0 to 9)
function heartSvg(k) {
  const y = HEART_TOP + HEART_H * (1 - k / NINE),
    grow = (0.62 + (0.38 * k) / NINE).toFixed(3);
  return `<defs><clipPath id="hFill"><rect x="-80" y="${y.toFixed(1)}" width="160" height="${HEART_H + 4}"/></clipPath>
    <radialGradient id="hGrad" cx="38%" cy="26%" r="85%"><stop offset="0" class="hg-a"/><stop offset=".55" class="hg-b"/><stop offset="1" class="hg-c"/></radialGradient></defs>
    <g class="flames${k ? ' lit' : ''}" transform="translate(0,-26) scale(${grow})"><path class="fl-o" d="${FLAME_PATH}"/><path class="fl-i" transform="translate(1,-2) scale(.5)" d="${FLAME_PATH}"/></g>
    <path class="h-cross" d="M-2.4,-88 h4.8 v8 h8 v4.8 h-8 v15 h-4.8 v-15 h-8 v-4.8 h8z"/>
    <path class="h-base" d="${HEART_PATH}"/>
    ${k ? `<path class="h-full" clip-path="url(#hFill)" fill="url(#hGrad)" d="${HEART_PATH}"/>` : ''}
    <path class="h-edge" d="${HEART_PATH}"/>
    <path class="h-wound" d="M15,25 C20,28 24,33 24,38 C18,36 14,31 15,25Z"/><path class="h-drop" d="M22,41 c2.6,4 4,6 4,8 a4,4 0 0 1 -8,0 c0,-2 1.4,-4 4,-8z"/>
    ${thornsSvg()}`;
}
function medalFriday(n, i) {
  const f = fridayOf(n, i),
    st = statusOf(n, i),
    { x, y } = ringSpot(i),
    sel = i === shownI(n);
  const said = { kept: 'kept', today: 'today', ahead: 'still ahead', missed: 'not marked' }[st];
  return `<g class="fri ${st}${sel ? ' sel' : ''}" data-fri="${i}" role="button" tabindex="0" aria-pressed="${sel}" aria-label="Friday ${i + 1} of 9, ${esc(fmtLong(f))}: ${said}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
    <circle class="hit" r="30"/><circle class="sel-ring" r="${MEDAL_R + 4}"/><circle class="disc" r="${MEDAL_R}"/>
    ${st === 'kept' ? `<path class="mini" transform="translate(0,-6) scale(.2)" d="${HEART_PATH}"/><path class="mini-f" transform="translate(0,-11) scale(.17)" d="${FLAME_PATH}"/>` : `<text class="fd" y="1">${f.getDate()}</text>`}
    <text class="fm" y="${st === 'kept' ? 17 : 14}">${esc(fmtMon(f))}</text></g>`;
}
function drawHeart() {
  const n = current(),
    k = n ? keptCount(n) : 0;
  let h = `<g transform="translate(180,180)"><g class="rays">${raysSvg(i => !!n && isKept(n, i))}</g><circle class="halo" r="56"/></g>`;
  h += `<g class="the-heart${k === NINE ? ' whole' : ''}" transform="translate(180,190)">${heartSvg(k)}</g>`;
  // before a nine is begun, the ring shows the nine Fridays it would have, starting with the next one
  const show = n || { first: monthKey(nextFirstFriday(today())), fridays: {} };
  for (let i = 0; i < NINE; i++) h += medalFriday(show, i);
  $('heart').innerHTML = h;
  $('heart').classList.toggle('idle', !n);
  $('heartCap').textContent = !n
    ? 'Nine First Fridays, one after another'
    : k === NINE
      ? 'All nine Fridays kept'
      : `${k} of 9 Fridays kept`;
}
function pickFriday(i) {
  if (!current()) {
    openNew();
    return;
  }
  pickedI = i;
  drawHeart();
  drawFriday();
  const g = $('heart').querySelector(`[data-fri="${i}"]`);
  if (g) g.focus({ preventScroll: true });
}
$('heart').addEventListener('click', e => {
  const g = e.target.closest('[data-fri]');
  if (g) pickFriday(+g.dataset.fri);
  else if (!current()) openNew();
});
$('heart').addEventListener('keydown', e => {
  const g = e.target.closest('[data-fri]');
  if (!g || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault();
  pickFriday(+g.dataset.fri);
});

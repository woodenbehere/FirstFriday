/* The prayer sheet: the five sets and their sections */
let lang = 'en';
try {
  lang = localStorage.getItem(LS_KEY + '-lang') === 'la' ? 'la' : 'en';
} catch (e) {}
const T = (en, la) => (lang === 'la' ? la : en);
// the set on screen (a key of SETS)
let pset = 'rep';
// a prayer in the chosen language; one with no Latin stays in English
const inLatin = p => lang === 'la' && !!p.la;
const prayerTitle = p => (inLatin(p) ? p.tla : p.t);
function prayerBody(p) {
  const la = inLatin(p);
  return `<div class="words" lang="${la ? 'la' : 'en'}">${prayerHtml(la ? p.la : p.en)}</div>`;
}
function drawSets() {
  $('setTabs').innerHTML = SET_IDS.map(
    id =>
      `<button type="button" data-set="${id}" aria-pressed="${id === pset}">${esc(T(SETS[id].name, SETS[id].la))}${saidToday(id) ? ' ✓' : ''}</button>`
  ).join('');
}
function drawPrayers() {
  const S = SETS[pset],
    n = current(),
    cs = curStep();
  $('prayTitle').textContent = T('The Prayers', 'Orationes');
  const lb = $('langBtn');
  lb.dataset.lang = lang;
  lb.setAttribute('aria-label', T('Show prayers in Latin', 'Show prayers in English'));
  drawSets();
  let h = `<p class="meta pray-sub">${esc(T(S.when, S.whenLa))}</p>`;
  if (n && n.intention)
    h += `<div class="pray-intent"><span class="label">${T('Praying for', 'Pro intentione')}</span><p>${esc(n.intention)}</p></div>`;
  S.steps.forEach((ids, st) => {
    const ps = ids.map(id => PRAYERS[id]),
      done = rowFull(st) || saidToday(pset);
    // the step you're on shows the next-prayer box; every other step shows its prayers in full
    const body =
      st === cs
        ? `<div class="next-slot">${nextBox(st)}</div>`
        : ps
            .map(
              p =>
                `${ps.length > 1 ? `<h4>${esc(prayerTitle(p))}</h4>` : ''}${prayerBody(p)}<p class="from">${esc(p.from)}</p>`
            )
            .join('');
    h += `<details class="psec${done ? ' done' : ''}" data-step="${st}"><summary><span class="n">${st + 1}</span><span class="t">${ps.map(p => esc(prayerTitle(p))).join(' <i>·</i> ')}</span></summary>${bdRow(st)}<div class="prayer">${body}</div></details>`;
  });
  h += saidToday(pset)
    ? `<div id="doneSlot"><button class="btn wide" disabled>${T('Said today. God bless you.', 'Hodie dictae sunt. Deus te benedicat.')}</button></div>`
    : `<div id="doneSlot"><button class="btn primary wide" id="sheetMark">${T('I’ve said these prayers', 'Has orationes dixi')}</button></div>`;
  $('prayBody').innerHTML = h + `<div id="praySpacer" aria-hidden="true"></div>`;
}

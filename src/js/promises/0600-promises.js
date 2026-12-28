/* The Promises sheet: the twelve promises, how the devotion is kept, its history */
$('promBtn').onclick = () => {
  const list = a => `<ol class="promises">${a.map(t => `<li><span>${esc(t)}</span></li>`).join('')}</ol>`;
  $('promBody').innerHTML = `<h4>How it’s kept</h4>${list(HOW_KEPT)}
    <h4>The Twelve Promises</h4><p class="pnote">Our Lord’s promises to those who honor His Sacred Heart, as they’re traditionally gathered from St. Margaret Mary’s letters. The twelfth is the Great Promise.</p>${list(PROMISES)}
    <h4>Where it comes from</h4>${HISTORY.map(t => `<p>${esc(t)}</p>`).join('')}
    <p><a class="src" href="${SOURCE_URL}" target="_blank" rel="noopener">Read more at the parish page this app follows ↗</a></p>`;
  show('promOverlay');
  $('promOverlay').querySelector('.sheet').scrollTop = 0;
  flagAch('promises');
};
$('promClose').onclick = () => hide('promOverlay');

/* Turning a prayer's written words into lines on the screen */
// Plain lines that follow each other make one paragraph, one under the other, as verses are printed. "V. " and "R. "
// are a versicle and its response, "call | answer" is a line of a litany, [brackets] are a small gray note.
function prayerHtml(text) {
  let html = '',
    para = [];
  const flush = () => {
    if (para.length) html += `<p>${para.join('<br>')}</p>`;
    para = [];
  };
  for (const raw of text.split('\n')) {
    const s = raw.trim(),
      bar = s.indexOf(' | '),
      vr = /^([VR])\. (.+)$/.exec(s);
    if (s && !vr && bar < 0 && s[0] !== '[') {
      para.push(esc(s));
      continue;
    }
    flush();
    if (!s) continue;
    if (vr)
      html += `<p class="vr ${vr[1].toLowerCase()}"><span class="vr-k">${vr[1]}.</span><span>${esc(vr[2])}</span></p>`;
    else if (bar > 0)
      html += `<p class="call"><span>${esc(s.slice(0, bar))}</span> <b>${esc(s.slice(bar + 3))}</b></p>`;
    else html += `<p class="rub" lang="en">${esc(s.slice(1, -1))}</p>`;
  }
  flush();
  return html;
}

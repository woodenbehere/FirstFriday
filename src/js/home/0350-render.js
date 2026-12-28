/* render(): redraws the whole main screen */
function render() {
  const S = achStats(); // worked out once, for the numbers and the medals
  drawHeart();
  drawFriday();
  drawNote();
  if (!editing || !$('editIntent')) drawIntent(); // never redraw over words being typed
  drawStats(S);
  drawHistory();
  checkAch(S);
  drawAchCard(S);
  const n = current();
  // while a nine is under way, "Begin a new nine" is the quieter button
  $('newBtn').classList.toggle('primary', !!n && isDone(n));
  $('newBtn').hidden = !n; // before the first nine, the Friday card has the button
  $('calBtn').hidden = !n || isDone(n);
}

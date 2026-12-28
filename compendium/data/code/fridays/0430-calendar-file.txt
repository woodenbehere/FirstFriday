/* Add to calendar: a file with the Fridays still to come, and a reminder to go to Confession */
// The calendar format (iCalendar) wants commas and semicolons escaped, and no line over 75 bytes.
const icsText = s => s.replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
function icsFold(line) {
  const out = [];
  let cur = '',
    size = 0;
  for (const ch of line) {
    const b = new TextEncoder().encode(ch).length;
    if (size + b > 73) {
      out.push(cur);
      cur = ' ';
      size = 1;
    }
    cur += ch;
    size += b;
  }
  return [...out, cur].join('\r\n');
}
function icsEvent(uid, day, title, text, alarm) {
  const ymd = d => dayKey(d).replace(/-/g, '');
  return [
    'BEGIN:VEVENT',
    `UID:${uid}@firstfridays`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${ymd(day)}`,
    `DTEND;VALUE=DATE:${ymd(addDays(day, 1))}`,
    `SUMMARY:${icsText(title)}`,
    `DESCRIPTION:${icsText(text)}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsText(title)}`,
    `TRIGGER:${alarm}`,
    'END:VALARM',
    'END:VEVENT',
  ];
}
// Two all-day entries for each Friday to come: the Saturday six days before (many parishes hear Confessions then),
// alerting at 9 that morning, and the Friday itself, alerting at 6 the evening before.
function icsFor(n) {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Parden Web Apps//First Fridays//EN', 'CALSCALE:GREGORIAN'];
  for (let i = 0; i < NINE; i++) {
    const f = fridayOf(n, i),
      sat = addDays(f, -6);
    if (daysBetween(today(), f) < 0) continue;
    if (daysBetween(today(), sat) >= 0)
      L.push(
        ...icsEvent(`${n.id}-${i}-c`, sat, 'Confession for First Friday', `Within eight days of ${fmtLong(f)}.`, 'PT9H')
      );
    L.push(
      ...icsEvent(
        `${n.id}-${i}`,
        f,
        `First Friday (${i + 1} of 9)`,
        'Holy Mass and Communion in reparation to the Sacred Heart of Jesus.',
        '-PT6H'
      )
    );
  }
  L.push('END:VCALENDAR');
  return L.map(icsFold).join('\r\n') + '\r\n';
}
$('calBtn').onclick = () => {
  const n = current();
  if (!n) return;
  downloadFile('first-fridays.ics', icsFor(n), 'text/calendar');
  toast('Open the file to add the Fridays to your calendar');
  flagAch('calendar');
};

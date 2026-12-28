#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1, reducedMotion: 'reduce' }); // no falling petals in the screenshots
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    await pg.clock.setFixedTime(new Date(2026, 11, 28, 14, 30)); // always the same day: four days before a First Friday
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })), sel); // works on the SVG medallions too
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(() => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden);
    if (hasPin) await shot('0-pin');
    if (hasPin) await step('create a PIN', async () => {
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
      }
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
    });
    await step('footer version', async () => {
      const v = await pg.evaluate(() => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent);
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- walk-through: begin a nine, then load sample history on a First Friday and visit each screen ---- */
    const must = async (what, fn, arg) => {
      if (!(await pg.evaluate(fn, arg))) throw new Error(what);
    };
    // open the app on another day, unlock it, and close any achievement pop-up
    const goTo = async (y, m, d, h) => {
      await pg.clock.setFixedTime(new Date(y, m - 1, d, h));
      await pg.reload();
      await pg.waitForTimeout(300);
      for (const k of '1234') await tap(`#keypad [data-k="${k}"]`);
      await pg.waitForTimeout(900);
      await must('the PIN did not unlock', () => $('lockScreen').hidden);
    };
    const closeMedal = async () => {
      await pg.waitForTimeout(500);
      if (await pg.evaluate(() => !$('achNewOverlay').hidden)) await tap('#achNewDone');
      await pg.waitForTimeout(100);
    };
    await step('dates', async () => {
      const got = await pg.evaluate(() =>
        [
          ['2027-01', '2026-12', '2027-04', '2027-10'].map(k => dayKey(firstFriday(k))),
          dayKey(nextFirstFriday(fromKey('2026-12-05'))),
          [2026, 2027, 2028].map(y => dayKey(easterOf(y))),
          isSacredHeart(fromKey('2027-06-04')),
          isGoodFriday(fromKey('2026-04-03')),
        ].join(' ')
      );
      const want2 = '2027-01-01,2026-12-04,2027-04-02,2027-10-01 2027-01-01 2026-04-05,2027-03-28,2028-04-16 true true';
      if (got !== want2) throw new Error('got ' + got);
    });
    await step('begin a nine', async () => {
      await tap('#cardBegin');
      await pg.waitForTimeout(200);
      await pg.fill('#newIntent', 'For my family');
      await shot('2-begin');
      await tap('#newGo');
      await pg.waitForTimeout(500);
      await must('the nine was not begun for January', () => state.nines.length === 1 && current().first === '2027-01');
      await closeMedal();
      await tap('[data-part="mass"]');
      await must('Mass could be marked before the Friday', () => !marks(current(), 0).mass);
      await tap('[data-part="confession"]');
      await pg.waitForTimeout(150);
      await shot('3-confession');
      await tap('#confSave');
      await must('Confession was not marked', () => marks(current(), 0).confession === '2026-12-28');
      await closeMedal();
    });
    await step('keep the First Friday', async () => {
      await goTo(2027, 1, 1, 10);
      await tap('[data-part="mass"]');
      await must('Mass alone counted as a kept Friday', () => !isKept(current(), 0));
      await tap('[data-part="communion"]');
      await must('Mass and Communion did not keep the Friday', () => isKept(current(), 0));
      await pg.waitForTimeout(600);
      await shot('4-achievements-earned');
      await closeMedal();
      await tap('[data-part="communion"]');
      await must('taking a mark off did not ask first', () => !$('confirmOverlay').hidden && isKept(current(), 0));
      await tap('#confirmNo');
    });
    /* sample history (made up, not anyone's real prayers): a nine begun in January 2027 with four Fridays kept, seen on
       the fifth; one finished in 2026; one set aside after a missed Friday */
    await step('load sample history', async () => {
      await pg.evaluate(() => {
        const at = (k, h) => new Date(k + 'T' + two(h) + ':15:00').toISOString();
        const nine = (id, first, kept, intention, createdAt) => {
          const n = { id, first, intention, createdAt, fridays: {}, reflections: {}, completedAt: null };
          kept.forEach(i => {
            const k = dayKey(fridayOf(n, i));
            n.fridays[i] = { mass: at(k, 8), communion: at(k, 8), confession: dayKey(addDays(fridayOf(n, i), -6)) };
            if (i % 2 === 0) n.fridays[i].prayers = at(k, 15);
            if (i % 3 === 0) n.fridays[i].hour = at(dayKey(addDays(fridayOf(n, i), -1)), 21);
          });
          return n;
        };
        const now = nine('s1', '2027-01', [0, 1, 2, 3], 'For my family, and for the souls in Purgatory', 3);
        now.reflections[2] = { text: '“Learn of me.” I had never noticed that He says it so gently.', updatedAt: at('2027-03-05', 16) };
        const old = nine('s2', '2025-09', [0, 1, 2, 3, 4, 5, 6, 7, 8], 'For a friend who is ill', 1);
        old.completedAt = at('2026-05-01', 9);
        const aside = nine('s3', '2026-07', [0, 1, 2], 'For peace in our home', 2);
        const log = [now, old, aside].flatMap(n => Object.keys(n.fridays).map(i => ({ d: dayKey(fridayOf(n, +i)), s: 'rep' })));
        localStorage.setItem(LS_KEY, JSON.stringify({ nines: [old, aside, now], current: 's1', log,
          journal: [{ id: 'j1', text: 'For our parish', createdAt: Date.now() }, { id: 'j2', text: 'For a new job', createdAt: Date.now() - 864e5 }], flags: { latin: true, promises: true }, updatedAt: 0 }));
      });
      await goTo(2027, 5, 7, 15);
      await shot('5-many-earned');
      await closeMedal();
    });
    await shot('6-home-history', true);
    await step('another Friday', async () => {
      await tap('[data-fri="2"]');
      await must('the card did not change to Friday 3', () => $('fridayCard').textContent.includes('Friday 3 of 9'));
      await shot('7-kept-friday');
      await tap('#cardBack');
      await must('did not go back to today', () => $('fridayCard').textContent.includes('Friday 5 of 9'));
    });
    await step('the prayers', async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(250);
      await must('a First Friday should open on Reparation', () => pset === 'rep');
      await shot('8-prayers-closed');
      await tap('#prayBody details[data-step="0"] > summary');
      for (let k = 0; k < 6; k++) {
        await tap('#prayBody .np-nav [data-nav="1"]');
        await pg.waitForTimeout(550);
      }
      const c = await pg.evaluate(() => JSON.stringify(bdCounts()));
      if (c !== '{"0":2,"1":3,"2":1}') throw new Error('counts after 6 steps were ' + c);
      await shot('9-litany');
      await tap('#prayClose');
      await tap('#prayBtn');
      await pg.waitForTimeout(300);
      await must('did not pick up at the Litany', () => document.querySelector('#prayBody details[data-step="3"]').open);
      for (let k = 0; k < 4; k++) {
        await tap('#prayBody .np-nav [data-nav="1"]');
        await pg.waitForTimeout(550);
      }
      await must('finishing did not mark the prayers', () => !!marks(current(), 4).prayers && saidToday('rep'));
      await tap('[data-set="hour"]');
      await tap('#langBtn');
      await tap('#prayBody details[data-step="0"] > summary');
      await pg.waitForTimeout(300);
      await shot('10-latin');
      await tap('#langBtn');
      // every step of every set opens and has words in it, and is no wider than the screen
      for (const id of await pg.evaluate(() => SET_IDS)) {
        await pg.evaluate(id => openPrayers(id), id);
        await pg.evaluate(() => document.querySelectorAll('#prayBody details').forEach(d => (d.open = true)));
        await must(id + ': a prayer is empty or too wide', () => {
          const s = $('prayOverlay').querySelector('.sheet');
          return [...document.querySelectorAll('#prayBody .words')].every(w => w.textContent.trim().length > 20) && s.scrollWidth <= s.clientWidth + 1;
        });
      }
      await tap('#prayClose');
      await closeMedal();
    });
    await step('the promises', async () => {
      await tap('#promBtn');
      await pg.waitForTimeout(200);
      await must('the twelve promises are not all there', () => document.querySelectorAll('#promBody ol')[1].children.length === 12);
      await shot('11-promises');
      await tap('#promClose');
    });
    await step('the calendar file', async () => {
      const ics = await pg.evaluate(() => icsFor(current()));
      if ((ics.match(/BEGIN:VEVENT/g) || []).length !== 9) throw new Error('expected 5 Fridays and 4 Confessions');
      if (ics.split('\r\n').some(l => Buffer.byteLength(l) > 75)) throw new Error('a line is over 75 bytes');
    });
    await step('locking keeps the words being written', async () => {
      const words = () => pg.evaluate(() => $('reflText').value);
      await tap('#reflOpen');
      await pg.fill('#reflText', 'Half a thought');
      await pg.evaluate(() => lock());
      await must('locking left the reflection on screen', () => $('reflOverlay').hidden && !$('lockScreen').hidden);
      for (const k of '1234') await tap(`#keypad [data-k="${k}"]`);
      await pg.waitForTimeout(400);
      await must('the reflection did not open again', () => !$('reflOverlay').hidden);
      if ((await words()) !== 'Half a thought') throw new Error('the words were lost by locking');
      await goTo(2027, 5, 7, 16); // as if the phone had closed the app
      await tap('#reflOpen');
      if ((await words()) !== 'Half a thought') throw new Error('the words were lost by closing the app');
      await tap('#reflCancel');
      await tap('#reflOpen');
      if ((await words()) !== '') throw new Error('Cancel did not let the words go');
      await tap('#reflCancel');
    });
    await step('achievements', async () => {
      await tap('#achOpen');
      await pg.waitForTimeout(250);
      await shot('12-achievements');
      await tap('#achClose');
    });
    await step('journal', async () => {
      await tap('#journalBtn');
      await pg.waitForTimeout(200);
      await shot('13-journal');
      await tap('#journalClose');
    });
    await step('backup', async () => {
      await must('a damaged backup would be accepted', () => goodBackup(JSON.parse(JSON.stringify(state))) && !goodBackup({ nines: [{ id: 'x' }] }) && !goodBackup({ commitments: [] }));
    });
    await step('a missed Friday', async () => {
      await goTo(2027, 5, 10, 9);
      await must('the missed note did not show', () => !$('missNote').hidden && statusOf(current(), 4) === 'missed');
      await shot('14-missed', true);
    });
    await step('the ninth Friday', async () => {
      await pg.evaluate(() => {
        const n = current();
        for (let i = 4; i < 8; i++) n.fridays[i] = { mass: 'x', communion: 'x' };
        save();
      });
      await goTo(2027, 9, 3, 12);
      await closeMedal();
      await tap('[data-part="mass"]');
      await tap('[data-part="communion"]');
      await pg.waitForTimeout(300);
      await must('the ninth Friday was not celebrated', () => !$('celebOverlay').hidden && !!current().completedAt);
      await shot('15-nine-kept');
      await tap('#celebDone');
      await closeMedal();
      await pg.waitForTimeout(3600);
      await pg.evaluate(() => scrollTo(0, 0));
      await shot('16-whole-heart');
    });
    await step('nothing is wider than the screen', () => must('the page scrolls sideways', () => document.documentElement.scrollWidth <= innerWidth));
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);

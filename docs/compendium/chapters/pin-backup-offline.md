---
title: The PIN, backups and working offline
summary: What the PIN protects and what it doesn't, how a backup moves your history to a new phone, and how the app works with no signal.
shots: 390-light-0-pin, 390-light-13-journal
---
## The PIN

The first time it opens, the app asks for a four-digit PIN, and after that it opens behind it ([[app/0940-pin-lock.js]]). The PIN itself is never saved: only a random **salt** and the **hash** of the two together ([[hashPin]]), which the same PIN always gives but which can't be turned back into it.

It's a **privacy screen, not a safe**. There are only 10,000 PINs, and the history itself isn't encrypted:

```try
id: pin-guess
title: How long it takes to try every PIN
kind: logic
show: h53, hashPin
ideas: Try a six-digit PIN: change `10000` to `1000000`, `4` to `6`, and `'7391'` to `'739125'`
---
const salt = 'k3j9x', saved = hashPin('7391', salt);     // what a phone would have stored
const t0 = performance.now();
let found = null;
for (let n = 0; n < 10000 && !found; n++) {
  const pin = String(n).padStart(4, '0');
  if (hashPin(pin, salt) === saved) found = pin;
}
print(`Stored: ${saved}`);
print(`Found the PIN ${found} in ${(performance.now() - t0).toFixed(1)} ms`);
```

It keeps a curious person who picks up the phone out of the app. After two minutes in the background, it locks again; a reflection, intention or journal entry you were typing is still there after the PIN.

## Backups

**Save a backup** downloads everything as a readable file; **Restore a backup** reads one back ([[app/0910-backup.js]]). Restoring first shows what's in the file beside what's on the phone, and refuses a file that isn't this app's ([[goodBackup]]).

## Offline

[[sw.js]] saves the page on the first visit. After that the network is tried first, so updates show up, and the saved copy is used when there's no signal. The Code Compendium has its own worker.

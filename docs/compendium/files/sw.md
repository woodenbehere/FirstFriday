---
title: The service worker
summary: Keeps the app working offline, and brings in each new version.
---
A service worker is a small script the browser keeps beside the page. It sees every request the app makes and can answer from a saved copy, which is how the app opens with no signal. It's registered by [[app/0950-start-up.js]].

@@ ^
**`VERSION`** is the one place the version number lives: the build copies it into the footer ([[build-and-tools]]). It's also the name of the cache, so a new version means a new, empty cache. All the Parden Web Apps share one address, and so one set of caches: **`OWN_CACHE`** picks out this app's own (names starting `firstfridays-v`). **`CORE`** is what's saved on the first visit: the page, the manifest and the four icons.

@@ "self.addEventListener("install""
**Install**: save the core files, then take over at once (`skipWaiting`) instead of waiting for every open copy of the app to close.

@@ "self.addEventListener("activate""
**Activate**: delete this app's own older caches, never another app's, and take charge of open pages straight away (`clients.claim`).

@@ "self.addEventListener("fetch""
**Every request:**
- Anything that isn't a plain read (`GET`) is left alone.
- **The compendium** (this book) has its own service worker, so its requests are left to it.
- **The page itself** goes to the network first, so a new version shows up as soon as there's a signal; with no signal the saved copy is used.
- **Everything else from the app, and the Google fonts**: the saved copy answers at once, and a fresh one is fetched in the background for next time.

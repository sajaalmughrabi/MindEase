/*
 * MindEase service worker.
 *
 * Goals: a useful offline experience without stale deployments or privacy surprises.
 *
 *  - Pages (HTML navigations): network first, so an online visitor always gets the latest
 *    deployment. A copy of each page visited is kept for offline use. If a page was never opened,
 *    the offline page (/offline.html) is shown instead.
 *  - Build files under /_next/static/: cache first. Their names contain a content hash, so a
 *    cached copy can never be out of date; a new deployment simply uses new file names.
 *  - Optimized photos (/_next/image): cache first, capped, because their URLs are also stable.
 *  - Never touched: videos (/media/), non-GET requests, other sites, /api, React Server Component
 *    payloads and prefetches. Nothing the visitor types or selects is ever sent or stored: the
 *    Stress Check and SOS tools keep their state in page memory only.
 *
 * Updates: the browser re-downloads this file on every navigation check (it is served with
 * Cache-Control: no-cache). Changing VERSION below makes the new worker take over at once and
 * delete every cache from the previous version, so nobody stays stuck on an old copy.
 */

const VERSION = "v1";
const PREFIX = "mindease-";
const SHELL = `${PREFIX}shell-${VERSION}`;
const PAGES = `${PREFIX}pages-${VERSION}`;
const STATIC = `${PREFIX}static-${VERSION}`;
const IMAGES = `${PREFIX}images-${VERSION}`;
const CURRENT = [SHELL, PAGES, STATIC, IMAGES];

const OFFLINE_URL = "/offline.html";
const LOCALES = ["en", "ar"];
const LIMITS = { [PAGES]: 30, [STATIC]: 150, [IMAGES]: 40 };
/** If the network has not answered a page request by then, show the saved copy instead. */
const NETWORK_TIMEOUT_MS = 5000;
/** Pages saved ahead of time (for the visitor's language) so SOS Relief works offline. */
const WARM_PATHS = ["", "/sos"];
const WARM_MAX_AGE_MS = 12 * 60 * 60 * 1000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith(PREFIX) && !CURRENT.includes(n)).map((n) => caches.delete(n))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "warm" && LOCALES.includes(data.locale)) {
    event.waitUntil(warm(data.locale).catch(() => {}));
  }
  // Pages opened through in-app navigation load as data, not HTML: save the HTML copy too.
  if (data.type === "save" && typeof data.path === "string" && /^\/(en|ar)(\/[\w-]+)*$/.test(data.path)) {
    event.waitUntil(savePage(data.path).catch(() => {}));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.headers.has("range")) return;
  if (url.pathname.startsWith("/media/") || url.pathname.startsWith("/api/")) return;
  // Client-side navigation data and prefetches: leave to Next.js (it falls back to a full page
  // load when they fail, which is then handled below).
  if (request.headers.has("rsc") || request.headers.has("next-router-prefetch") || url.searchParams.has("_rsc")) return;

  if (request.mode === "navigate") {
    event.respondWith(handlePage(event, url));
    return;
  }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request, STATIC));
    return;
  }
  if (url.pathname === "/_next/image") {
    event.respondWith(cacheFirst(request, IMAGES));
  }
});

/** Cache key for a page: path only, so ?query variants share one saved copy. */
function pageKey(pathname) {
  return new Request(self.location.origin + (pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname));
}

function localeOf(pathname) {
  const first = pathname.split("/")[1];
  return LOCALES.includes(first) ? first : null;
}

function isCacheable(response) {
  return response && response.ok && response.type === "basic" && !response.redirected;
}

async function handlePage(event, url) {
  const cache = await caches.open(PAGES);
  const key = pageKey(url.pathname);
  const network = fetch(event.request).then((response) => {
    if (isCacheable(response) && localeOf(url.pathname)) {
      const copy = response.clone();
      event.waitUntil(cache.put(key, copy).then(() => trim(PAGES)));
      event.waitUntil(rememberLocale(localeOf(url.pathname)));
    }
    return response;
  });
  // The race below may settle on the saved copy first; keep a later network failure quiet.
  network.catch(() => {});

  const saved = await cache.match(key, { ignoreVary: true });
  try {
    if (!saved) return await network;
    // A saved copy exists: prefer the network, but do not leave the visitor waiting on a bad
    // connection. The network response still refreshes the saved copy when it arrives.
    return await Promise.race([network, timeout(NETWORK_TIMEOUT_MS).then(() => saved)]);
  } catch {
    if (saved) return saved;
    // Unprefixed paths ("/", "/sos" from the app shortcut) normally redirect to a language.
    if (!localeOf(url.pathname)) {
      const locale = await lastLocale();
      if (locale) {
        const target = `/${locale}${url.pathname === "/" ? "" : url.pathname.replace(/\/$/, "")}`;
        // Redirect (as the server would) rather than answer in place, so the address matches the page.
        if (await cache.match(pageKey(target), { ignoreVary: true })) return Response.redirect(self.location.origin + target, 302);
      }
    }
    const offline = await caches.match(OFFLINE_URL, { cacheName: SHELL });
    return offline || Response.error();
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (isCacheable(response)) {
    await cache.put(request, response.clone());
    trim(cacheName);
  }
  return response;
}

function saveData() {
  return Boolean(self.navigator && self.navigator.connection && self.navigator.connection.saveData);
}

/** Saves the home and SOS pages (and the build files they load) for the visitor's language. */
async function warm(locale) {
  if (saveData()) return;
  // Also refresh the offline page, in case it changed in a deployment that kept this worker.
  const shell = await caches.open(SHELL);
  shell.add(new Request(OFFLINE_URL, { cache: "reload" })).catch(() => {});

  for (const path of WARM_PATHS) await savePage(`/${locale}${path}`);
  await rememberLocale(locale);
}

/** Saves one page's HTML and the build files it references, unless a recent copy exists. */
async function savePage(pathname) {
  if (saveData()) return;
  const pages = await caches.open(PAGES);
  const key = pageKey(pathname);
  const saved = await pages.match(key, { ignoreVary: true });
  const age = saved ? Date.now() - Date.parse(saved.headers.get("date") || "") : Infinity;
  if (age < WARM_MAX_AGE_MS) return;

  const response = await fetch(key.url, { credentials: "same-origin" });
  if (!isCacheable(response)) return;
  const html = await response.clone().text();
  await pages.put(key, response);

  const assets = await caches.open(STATIC);
  const files = new Set(html.match(/\/_next\/static\/[^"'\s)\\]+\.(?:js|css|woff2)/g) || []);
  for (const file of files) {
    if (await assets.match(file)) continue;
    const asset = await fetch(file).catch(() => null);
    if (isCacheable(asset)) await assets.put(file, asset);
  }
  await trim(PAGES);
  await trim(STATIC);
}

/** Remembers the last language used, for offline visits to "/" or the SOS shortcut. */
async function rememberLocale(locale) {
  const cache = await caches.open(SHELL);
  await cache.put("/__mindease-locale", new Response(locale));
}

async function lastLocale() {
  const saved = await caches.match("/__mindease-locale", { cacheName: SHELL });
  const locale = saved ? await saved.text() : null;
  return LOCALES.includes(locale) ? locale : null;
}

/** Keeps a cache under its limit by removing the oldest entries first. */
async function trim(cacheName) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const extra = keys.length - LIMITS[cacheName];
  for (let i = 0; i < extra; i++) await cache.delete(keys[i]);
}

function timeout(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* GitHub Pages project site: all app files are next to index.html in /moia-pogoda/. */
const CACHE_PREFIX = 'my-weather-shell-';
const CACHE = CACHE_PREFIX + 'v3';
const APP_ROOT = new URL('./', self.registration.scope).href;
const INDEX_URL = new URL('index.html', APP_ROOT).href;
const SHELL = [
  APP_ROOT,
  INDEX_URL,
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('icon-192.png', APP_ROOT).href,
  new URL('icon-512.png', APP_ROOT).href,
  new URL('icon-maskable-512.png', APP_ROOT).href
];
const SHELL_PATHS = new Set(SHELL.map(path => new URL(path).pathname));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      await cache.addAll(SHELL);
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !SHELL_PATHS.has(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const home = await cache.match(APP_ROOT);
        if (home) return home;
        const index = await cache.match(INDEX_URL);
        if (index) return index;
      }
      return new Response('Offline: this app resource is not cached yet.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

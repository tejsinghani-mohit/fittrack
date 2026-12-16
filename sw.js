/* FitTrack service worker — bump CACHE_VERSION for every deployment. */
const CACHE_PREFIX = 'fittrack-shell-';
const CACHE_VERSION = 'v12';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const APP_SHELL = [
  new URL('./', self.registration.scope).href,
  new URL('index.html', self.registration.scope).href,
  new URL('manifest.webmanifest', self.registration.scope).href,
  new URL('config.js', self.registration.scope).href
];
const EXERCISE_IMAGES = Array.from({ length: 16 }, (_, i) =>
  new URL(`exercises/exercise-${String(i + 1).padStart(2, '0')}.webp`, self.registration.scope).href
);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all([...APP_SHELL, ...EXERCISE_IMAGES].map(async url => {
      try {
        const response = await fetch(url, { cache: 'reload' });
        if (response.ok && response.type !== 'opaque') await cache.put(url, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Do not cache Supabase or third-party calls.

  const isNavigation = request.mode === 'navigate';
  const isAppShell = isNavigation || url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/config.js') || url.pathname.endsWith('/manifest.webmanifest');

  if (isAppShell) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cacheKey = isNavigation ? new URL('./index.html', self.registration.scope).href : request.url;
      try {
        const fresh = await fetch(new Request(request, { cache: 'no-store' }));
        if (fresh && fresh.ok && fresh.type !== 'opaque') await cache.put(cacheKey, fresh.clone());
        return fresh;
      } catch (_) {
        return (await cache.match(cacheKey)) ||
          (await cache.match(new URL('./index.html', self.registration.scope).href)) ||
          new Response('FitTrack is offline. Reconnect and refresh to load the latest version.', {
            status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
      }
    })());
    return;
  }

  if (url.pathname.includes('/exercises/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const fresh = await fetch(request);
        if (fresh.ok && fresh.type !== 'opaque') await cache.put(request, fresh.clone());
        return fresh;
      } catch (_) {
        return new Response('', { status: 504, statusText: 'Image unavailable offline' });
      }
    })());
  }
});

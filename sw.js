const CACHE='fittrack-shell-v9';
const BASE=new URL('./', self.registration.scope);
const SHELL=[new URL('./', self.registration.scope).href,new URL('index.html', self.registration.scope).href,new URL('manifest.webmanifest', self.registration.scope).href,new URL('config.js', self.registration.scope).href];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.all(SHELL.map(async url=>{try{const response=await fetch(url);if(response.ok)await cache.put(url,response)}catch(_){}}));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('fittrack-shell-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith((async()=>{const cached=await caches.match(event.request);if(cached)return cached;try{return await fetch(event.request)}catch(_){return caches.match(new URL('index.html',self.registration.scope).href)}})())});

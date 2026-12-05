/* Șeptică service worker (v2.1) — by Val, VA3FOD.
   Network-first for the page (so the stable URL always serves the latest version when online),
   cache fallback when offline. Icons/manifest are cache-first. A new build changes CACHE, which
   installs a fresh copy, activates at once and deletes the old cache. */
'use strict';
var CACHE = 'septica-v2.2-9a01e295a5';
var ASSETS = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
var PAGE_TIMEOUT_MS = 4000;

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return fetch('./index.html', { cache: 'reload' }).then(function (res) {
      if (!res.ok) throw new Error('index ' + res.status);
      return Promise.all([cache.put('./index.html', res.clone()), cache.put('./', res)]);
    }).then(function () {
      return cache.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('septica-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function cachedPage() {
  return caches.open(CACHE).then(function (cache) {
    return cache.match('./index.html').then(function (r) { return r || cache.match('./'); });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // PeerJS signalling, visit counter: straight to the network
  var scope = new URL(self.registration.scope);
  var isPage = url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html';
  if (isPage) {
    event.respondWith(new Promise(function (resolve) {
      var done = false;
      var fallback = function () { if (done) return; cachedPage().then(function (r) { if (done) return; if (r) { done = true; resolve(r); } }); };
      var timer = setTimeout(fallback, PAGE_TIMEOUT_MS);
      fetch(url.origin + scope.pathname + 'index.html', { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
        clearTimeout(timer);
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put('./index.html', copy.clone()); cache.put('./', copy); });
          if (!done) { done = true; resolve(res); }
        } else {
          cachedPage().then(function (r) { if (!done) { done = true; resolve(r || res); } });
        }
      }).catch(function () {
        clearTimeout(timer);
        cachedPage().then(function (r) { if (!done) { done = true; resolve(r || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })); } });
      });
    }));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(function (r) {
    return r || fetch(req);
  }));
});

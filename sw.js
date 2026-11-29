const CACHE_NAME = 'wealthflow-live';
const ASSETS = ['./', './index.html', './earn.html', './info.html', './manifest.json', './icon.png'];

self.addEventListener('install', e => {
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
    e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
    e.respondWith(
        fetch(e.request).then(res => {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy));
            return res;
        }).catch(() => caches.match(e.request))
    );
});

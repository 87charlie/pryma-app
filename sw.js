/* Pryma bez internetu: cała aplikacja to jeden plik, więc trzymamy go w pamięci
   podręcznej i otwieramy od ręki. Nowa wersja pobiera się w tle. */
const NAME = 'pryma-8424270f2d76';
const FILES = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(
    caches
      .open(NAME)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(k => Promise.all(k.filter(n => n.startsWith('pryma-') && n !== NAME).map(n => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.match(page ? './index.html' : e.request).then(r => r || fetch(e.request)));
});

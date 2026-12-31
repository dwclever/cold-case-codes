// saves the page so it works offline after the first visit
const STORE = 'cold-case-cfd5cbe0d4';
const FILES = ['./', 'page.js', 'page.css', 'archive.webp', 'icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(STORE).then((store) => store.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  const isOld = (name) => name.startsWith('cold-case-') && name !== STORE;
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter(isOld).map((name) => caches.delete(name)))));
});
self.addEventListener('fetch', (event) => {
  event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((found) => found ?? fetch(event.request)));
});

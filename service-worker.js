importScripts('./version.js');

const CACHE = 'gps-medicoes-v' + self.APP_VERSION;

const FILES = [
  './',
  './index.html',
  './version.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

// Sem skipWaiting automático: a nova versão fica à espera até o utilizador aceitar.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Instalações antigas (cache "gps-medicoes-v1", sem aviso de atualização) nunca mostrariam o botão
    // ATUALIZAR: nesse caso a versão nova assume logo, e fica ativa na próxima abertura.
    const legacy = await caches.has('gps-medicoes-v1');
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    if (legacy) self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('gps-medicoes-') && k !== CACHE)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(req).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return response;
      }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error());
    })
  );
});

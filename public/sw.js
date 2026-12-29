/* Service worker : le jeu marche hors ligne une fois ouvert (les images déjà vues restent en cache).
   Stratégie : on sert le cache tout de suite et on le rafraîchit en arrière-plan ; la page et les fiches
   (.json : liste des personnages, réglages) viennent d'abord du réseau, sinon un personnage ajouté à la
   banque n'apparaîtrait qu'à la deuxième ouverture du jeu. */
const CACHE = 'smash-friends-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // la page elle-même : d'abord le réseau (nouvelle version), sinon le cache
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html')),
    );
    return;
  }
  // les fiches : le réseau d'abord (sans le cache du navigateur), la copie gardée hors ligne
  if (new URL(req.url).pathname.endsWith('.json')) {
    e.respondWith(
      caches.open(CACHE).then((c) =>
        fetch(req, { cache: 'no-cache' })
          .then((res) => {
            if (res.ok) c.put(req, res.clone());
            return res;
          })
          .catch(async () => (await c.match(req)) ?? Response.error()),
      ),
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req)
        .then((res) => {
          if (res.ok) c.put(req, res.clone());
          return res;
        })
        .catch(() => hit);
      return hit ?? net;
    }),
  );
});

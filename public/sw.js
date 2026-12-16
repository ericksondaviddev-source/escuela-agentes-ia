// ED-Dev · service worker propio de la escuela (versión = nombre de caché).
// REGLA DE ORO: jamás cachear HTML ni navegación (aprendido del SW ajeno que congeló la app).
// Solo se cachean assets con hash (/assets/*); todo lo demás va a la red.
const CACHE = 'ed-escuela-assets-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.add('/icon.svg')).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Navegación y HTML: siempre a la red. Nunca sirvas una versión vieja de la app.
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) return;
  // Solo assets versionados por Vite (nombre con hash). Nunca videos ni audios (pesados).
  if (!url.pathname.startsWith('/assets/')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(req);
    if (guardado) return guardado;
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  })());
});

/* Kalori Takip service worker.
   Strateji: önce ağ (güncel sürüm), 3 sn içinde yanıt yoksa veya internet yoksa önbellek.
   Kullanıcı verisine dokunmaz; veri localStorage'dadır. */
const CACHE = 'kalori-takip-v8';
const TANI = 'yemek-tanima-1'; // fotoğraf tanıma dosyaları, sürüm güncellenince silinmez
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './gizlilik/'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kalori-takip-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const yol = url.href.slice(self.registration.scope.length);
  if (yol.startsWith('tani/')) {
    if (yol.includes('model.onnx')) return; // büyük modeli sayfa kendisi saklar
    e.respondWith((async () => {
      const kutu = await caches.open(TANI), var_ = await kutu.match(url.origin + url.pathname);
      if (var_) return var_;
      const res = await fetch(url.href, { cache: 'no-cache' });
      if (res.ok && !res.redirected) await kutu.put(url.origin + url.pathname, res.clone());
      return res;
    })());
    return;
  }
  const nav = req.mode === 'navigate';
  const net = fetch(url.href, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(url.origin + url.pathname, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true }) || (nav ? await caches.match('./index.html') : undefined);
    if (!cached) return net;
    const wait = new Promise(r => setTimeout(r, 3000));
    const res = await Promise.race([net.catch(() => null), wait]);
    return res && res.ok && !res.redirected ? res : cached;
  })());
});

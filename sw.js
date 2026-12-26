// Network-first application shell with offline fallback. Career saves remain in browser storage, not this cache.
const CACHE_NAME = 'the-agent-pwa-v23-modular-assets';
const CACHE_PREFIX = 'the-agent-pwa-';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './home-bg.jpg', './hq-banner.jpg', './d7f5fc35.jpeg', './ad7c8d5a.jpeg', './9f58d134.jpeg', './dpf-art/ag.svg', './dpf-art/bi.svg', './dpf-art/boh.svg', './dpf-art/br.svg', './dpf-art/cp.svg', './dpf-art/cwb.svg', './dpf-art/dmhk.svg', './dpf-art/dominion-crown.webp', './dpf-art/dpf.webp', './dpf-art/ef.svg', './dpf-art/fs.svg', './dpf-art/fwb.svg', './dpf-art/grt.svg', './dpf-art/ho.svg', './dpf-art/jm.svg', './dpf-art/lrc.svg', './dpf-art/mck.svg', './dpf-art/mr.svg', './dpf-art/ms.svg', './dpf-art/msb.svg', './dpf-art/msw.svg', './dpf-art/nd.svg', './dpf-art/opg.svg', './dpf-art/prw.svg', './dpf-art/pw.svg', './dpf-art/rck.svg', './dpf-art/rlg.svg', './dpf-art/rss.svg', './dpf-art/sdt.svg', './dpf-art/slak.svg', './dpf-art/so.svg', './dpf-art/ss.svg', './dpf-art/tfh.svg', './dpf-art/tob.svg', './college-art/bayou-a-m.svg', './college-art/blue-ridge-state.svg', './college-art/capital-state.svg', './college-art/carolina-valley.svg', './college-art/chesapeake-state.svg', './college-art/great-northern.svg', './college-art/lake-michigan-state.svg', './college-art/lakeshore-tech.svg', './college-art/magnolia-state.svg', './college-art/metro-state.svg', './college-art/north-ridge.svg', './college-art/ozark-state.svg', './college-art/penn-valley.svg', './college-art/piedmont-tech.svg', './college-art/red-valley.svg', './college-art/union-tech.svg'];
// Only cache bundled, same-origin application resources.
const APP_URLS = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key =>
    (key.startsWith(CACHE_PREFIX) || key === 'the-agent-runtime') && key !== CACHE_NAME
  ).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const isNavigation = event.request.mode === 'navigate';
  if (!isNavigation && !APP_URLS.has(event.request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(event.request);
      if (response.ok && !response.redirected) {
        const key = isNavigation ? new URL('./', self.registration.scope).href : event.request;
        const copy = response.clone();
        await cache.put(key, copy).catch(() => {});
      }
      return response;
    } catch (_) {
      if (isNavigation) return (await cache.match('./')) || (await cache.match('./index.html')) || Response.error();
      return (await cache.match(event.request)) || Response.error();
    }
  })());
});

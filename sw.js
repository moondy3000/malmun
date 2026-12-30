/* 한 번 연 화면과 들은 소리는 인터넷 없이도 열린다. 파일을 고쳤으면 V 를 바꾼다. */
const V = 'malmun-4', SHELL = ['./', 'index.html', 'style.css', 'fonts/malmun-regular.woff2', 'fonts/malmun-bold.woff2', 'fonts/malmun-kana.woff2', 'content.js', 'content-ja.js', 'things.js', 'scene.js', 'app.js', 'icon.svg', 'icon-180.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('malmun-') && x !== V && x !== 'malmun-audio').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/audio/')) return e.respondWith(caches.open('malmun-audio').then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.status === 200) c.put(e.request, r.clone()); return r; })));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

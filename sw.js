/* Lưu toàn bộ app để dùng khi không có mạng.
 * Mỗi lần sửa nội dung, tăng số PHIEN_BAN để điện thoại tải bản mới. */
const PHIEN_BAN = 'sotay-v1.2';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/ladder.js', 'js/app.js',
  'data/chung.js', 'data/lenh-1-co-ban.js', 'data/lenh-2-timer-dem.js', 'data/lenh-3-so-sanh-du-lieu.js',
  'data/lenh-4-tinh-toan-luong.js', 'data/lenh-5-thiet-bi.js', 'data/doi-chieu.js', 'data/thiet-bi.js',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PHIEN_BAN).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== PHIEN_BAN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Có mạng: lấy bản mới và cập nhật bộ nhớ. Mất mạng: dùng bản đã lưu.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // no-cache: luôn hỏi lại máy chủ, tránh trình duyệt đưa bản cũ trong bộ nhớ đệm HTTP
    fetch(e.request.url, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(PHIEN_BAN).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});

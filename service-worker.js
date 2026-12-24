const CACHE_NAME = "led-craft-lab-v1";

// オフラインでも動かすために保存するファイル一覧
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./js/stage.js",
  "./js/stage_extra.js",
  "./js/guide.js",
  "./js/hints.js",
  "./js/app.js",
  "./manifest.json",
  "./images/favicon.png",
  "./images/icon-180.png",
  "./images/icon-192.png",
  "./images/icon-512.png"
];

// インストール時にファイルをキャッシュへ保存
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 古いキャッシュの自動削除（バージョン更新時）
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// オフライン時はキャッシュから即座に返す（Cache First）
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});

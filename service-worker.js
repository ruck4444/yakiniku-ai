
const CACHE_NAME = "yakiniku-ai-v1.0.1";
const BASE = "/yakiniku-ai/";

const ASSETS = [
    BASE,
    BASE + "index.html",
    BASE + "manifest.json",
    BASE + "icon-192.png",
    BASE + "yakiniku_model.onnx",
    BASE + "ort/ort.min.js",
    BASE + "ort/ort-wasm-simd-threaded.mjs",
    BASE + "ort/ort-wasm-simd-threaded.wasm"
];

// アプリのファイルを保存
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// 古いキャッシュを削除
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// 保存済みファイルを優先して読み込む
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request, { ignoreSearch: true })
            .then(response => response || fetch(event.request))
    );
});

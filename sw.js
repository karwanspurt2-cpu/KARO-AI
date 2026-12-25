const CACHE="karo-ai-v2";
const FILES=["./","./index.html","./style.css","./app.js","./manifest.webmanifest","./assets/assistant-portrait.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));

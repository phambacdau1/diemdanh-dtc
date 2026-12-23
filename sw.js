// Service worker tối thiểu để Chrome cho "Cài đặt" như app. Không lưu dữ liệu, không chặn mạng.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { });

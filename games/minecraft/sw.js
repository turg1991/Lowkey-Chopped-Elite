/* Minecraft (Eagler26 offline single-file build) - service worker v3.
   The ~472MB HTML document is stored as 24 verified parts. This worker streams
   them back in order as one response for the scope root and index.html. */
"use strict";

var VERSION = "minecraft-sw-v3";
var BASE = "minecraft.html";
var PARTS = 24;
var DOC_PATHS = ["", "index.html"];

function scopePath() {
  return new URL(self.registration.scope).pathname;
}
function relativePath(url) {
  var sp = scopePath();
  var p = decodeURIComponent(url.pathname);
  if (p.indexOf(sp) !== 0) return null;
  return p.substring(sp.length);
}
function partUrl(i) {
  return new URL(BASE + ".part" + String(i).padStart(3, "0"), self.registration.scope).href;
}

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.filter(function (k) { return k.indexOf("minecraft") !== -1; })
        .map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    await self.clients.claim();
  })());
});

function serveDocument() {
  var stream = new ReadableStream({
    async start(controller) {
      try {
        for (var i = 1; i <= PARTS; i++) {
          var resp = await fetch(partUrl(i), { cache: "no-store" });
          if (!resp.ok || !resp.body) throw new Error("missing part " + i + " (" + resp.status + ")");
          var reader = resp.body.getReader();
          for (;;) {
            var r = await reader.read();
            if (r.done) break;
            controller.enqueue(r.value);
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    }
  });
  return new Response(stream, {
    status: 200,
    statusText: "OK",
    headers: {
      "Content-Type": "text/html; charset=windows-1252",
      "Cache-Control": "no-store"
    }
  });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  var rel = relativePath(url);
  if (rel === null || DOC_PATHS.indexOf(rel) === -1) return;
  event.respondWith(serveDocument());
});

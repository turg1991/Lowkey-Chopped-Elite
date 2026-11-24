/* OMORI web port - service worker v3.
   Large assets are stored as verified .partNNN chunks (<=20MiB each). This worker
   reassembles them, sets the content types the RPG Maker runtime expects and
   supports byte-range requests for the ending videos. */
"use strict";

var VERSION = "omori-sw-v3";
var PARTS = {"audio/bgm/jb_madeleine.rpgmvo":2,"audio/bgm/jb_omniboi.rpgmvo":2,"audio/bgm/jb_samm.rpgmvo":2,"audio/bgm/jb_slimegirls.rpgmvo":2,"data.bundle.js":4,"maps.js":3,"movies/bad_end_credits_draft_4.webm":2,"movies/badendcreditsdraft4.webm":2,"movies/final_duet.webm":2,"movies/good_end_credits_draft_5.webm":2,"movies/goodendcreditsdraft5.webm":2};
var FILES = [
  "audio/bgm/jb_madeleine.rpgmvo",
  "audio/bgm/jb_omniboi.rpgmvo",
  "audio/bgm/jb_samm.rpgmvo",
  "audio/bgm/jb_slimegirls.rpgmvo",
  "data.bundle.js",
  "maps.js",
  "movies/bad_end_credits_draft_4.webm",
  "movies/badendcreditsdraft4.webm",
  "movies/final_duet.webm",
  "movies/good_end_credits_draft_5.webm",
  "movies/goodendcreditsdraft5.webm"
];
var mem = new Map();

function scopePath() { return new URL(self.registration.scope).pathname; }
function relativePath(url) {
  var sp = scopePath();
  var p = decodeURIComponent(url.pathname);
  if (p.indexOf(sp) !== 0) return null;
  return p.substring(sp.length);
}
function contentType(path) {
  if (/\.js$/i.test(path)) return "application/javascript";
  if (/\.webm$/i.test(path)) return "video/webm";
  if (/\.mp4$/i.test(path)) return "video/mp4";
  if (/\.png$/i.test(path)) return "image/png";
  return "application/octet-stream";
}
function partUrl(rel, i) {
  return new URL(rel + ".part" + String(i).padStart(3, "0"), self.registration.scope).href;
}

self.addEventListener("install", function (e) { e.waitUntil(self.skipWaiting()); });
self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.filter(function (k) { return k.indexOf("omori") !== -1; })
        .map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    mem.clear();
    await self.clients.claim();
  })());
});

async function getBytes(rel) {
  if (mem.has(rel)) return mem.get(rel);
  var n = PARTS[rel] || 0;
  var bufs = [];
  var out;
  if (n) {
    for (var i = 1; i <= n; i++) {
      var r = await fetch(partUrl(rel, i), { cache: "no-store" });
      if (!r.ok) throw new Error("missing part " + rel + " #" + i + " (" + r.status + ")");
      bufs.push(new Uint8Array(await r.arrayBuffer()));
    }
    var total = 0;
    for (var j = 0; j < bufs.length; j++) total += bufs[j].length;
    out = new Uint8Array(total);
    var off = 0;
    for (var k = 0; k < bufs.length; k++) { out.set(bufs[k], off); off += bufs[k].length; }
  } else {
    var r0 = await fetch(rel, { cache: "no-store" });
    if (!r0.ok) throw new Error("missing " + rel + " (" + r0.status + ")");
    out = new Uint8Array(await r0.arrayBuffer());
  }
  mem.set(rel, out);
  return out;
}

async function handle(req, rel) {
  var bytes;
  try { bytes = await getBytes(rel); }
  catch (err) { return new Response("omori-sw: " + err.message, { status: 500 }); }
  var headers = {
    "Content-Type": contentType(rel),
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store"
  };
  var range = req.headers.get("range");
  if (range) {
    var m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      var start = m[1] ? parseInt(m[1], 10) : 0;
      var end = m[2] ? parseInt(m[2], 10) : bytes.length - 1;
      if (end >= bytes.length) end = bytes.length - 1;
      if (start <= end && start >= 0) {
        headers["Content-Range"] = "bytes " + start + "-" + end + "/" + bytes.length;
        return new Response(bytes.subarray(start, end + 1), { status: 206, headers: headers });
      }
    }
  }
  return new Response(bytes, { status: 200, headers: headers });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  var rel = relativePath(url);
  if (rel === null || FILES.indexOf(rel) === -1) return;
  event.respondWith(handle(req, rel));
});

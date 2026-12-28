/* Góc luyện tập Rùa 3C: giữ bài trên máy để học khi mất mạng.
   - Trang, js, css: có mạng thì lấy bản mới; mất mạng hoặc quá 4 giây thì dùng bản trên máy.
   - Hình: dùng bản trên máy cho nhanh, rồi lặng lẽ lấy bản mới cho lần sau. Giọng đọc mp3: chỉ lấy từ mạng khi máy chưa có.
   - Không đụng tới trang quiz ở gốc kho (index.html, link có ?s=…&t=…) và mọi địa chỉ ngoài kho này.
   Kho đệm dùng chung cho cả solsol77.github.io, nên chỉ được xóa kho có tên bắt đầu bằng "rua3c-bai-". */
var KHO = "rua3c-bai-1", GOC = new URL("./", self.location.href).href, CHO = 4000;
var KHUNG = ["luyen/", "toan/", "luyen/goc.css", "luyen/the.js", "luyen/goc.js", "luyen/sao-luu.js", "nuoi-thu/ve.js", "nuoi-thu/thu.js", "on-hom-nay/so.js", "app/app.js", "app/tai.js", "app/goi.js", "dem.js", "logo.jpg", "manifest.webmanifest", "app/bieu-tuong-192.png"];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(KHO).then(function (k) { return k.addAll(KHUNG.map(function (u) { return new Request(GOC + u, { cache: "no-cache" }); })); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ds) {
    return Promise.all(ds.filter(function (t) { return t.indexOf("rua3c-bai-") === 0 && t !== KHO; }).map(function (t) { return caches.delete(t); }));
  }).then(function () { return self.clients.claim(); }));
});

/* bỏ ?… và #…; "x/index.html" với "x/" là một */
function ten(url) { return url.replace(/[?#].*$/, "").replace(/\/index\.html$/, "/"); }
function trenMay(u) { return caches.open(KHO).then(function (k) { return k.match(u); }); }
/* phải chờ cất xong bằng waitUntil, nếu không iPhone có thể tắt sw.js trước khi bài kịp vào máy */
function layMang(e, u) {
  var cat = Promise.resolve(), tra = fetch(e.request).then(function (r) {
    if (r.status === 200 && r.type === "basic" && !r.redirected) { var ban = r.clone(); cat = caches.open(KHO).then(function (k) { return k.put(u, ban); }).catch(function () {}); }
    return r;
  });
  e.waitUntil(tra.then(function () { return cat; }, function () {}));
  return tra;
}
function matMang() {
  return new Response('<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Chưa có mạng</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#2b2d6e;color:#fff;font:18px/1.5 system-ui,sans-serif;text-align:center"><div style="padding:24px;max-width:420px"><div style="font-size:64px">🐢</div><h1 style="font-size:24px">Bài này chưa tải về máy</h1><p>Máy đang không có mạng. Khi có mạng, em mở Góc luyện tập, chọn lớp và chờ tải xong 100% là lần sau học được.</p><p><a href="' + GOC + 'luyen/" style="display:inline-block;background:#ffc531;color:#14183a;font-weight:700;text-decoration:none;border-radius:14px;padding:13px 22px">Về Góc luyện tập</a></p></div></body></html>', { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
/* Safari xin mp3 theo từng khúc (Range), phải trả đúng khúc đó thì mới phát */
function khuc(r, range) {
  return r.arrayBuffer().then(function (b) {
    var m = /bytes=(\d*)-(\d*)/.exec(range) || [], n = b.byteLength, a = m[1] ? +m[1] : m[2] ? Math.max(0, n - m[2]) : 0, z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    if (a > z) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + n } });
    return new Response(b.slice(a, z + 1), { status: 206, headers: { "Content-Type": r.headers.get("Content-Type") || "audio/mpeg", "Content-Length": String(z - a + 1), "Content-Range": "bytes " + a + "-" + z + "/" + n, "Accept-Ranges": "bytes" } });
  });
}

self.addEventListener("fetch", function (e) {
  var q = e.request, u = ten(q.url), range = q.headers.get("range");
  if (q.method !== "GET" || u.indexOf(GOC) !== 0 || u === GOC || u === GOC + "sw.js" || q.cache === "reload") return;   /* "reload" = app.js đang tải cả lớp, tự cất lấy */
  if (/\.mp3$/.test(u)) {
    return e.respondWith(trenMay(u).then(function (r) { return r ? (range ? khuc(r, range) : r) : range ? fetch(q) : layMang(e, u); }));
  }
  if (/\.(svg|png|jpg|woff2)$/.test(u)) {
    return e.respondWith(trenMay(u).then(function (r) {
      var moi = layMang(e, u); if (!r) return moi;
      moi.catch(function () {}); return r;
    }));
  }
  var mang = layMang(e, u);
  mang.catch(function () {});
  e.respondWith(trenMay(u).then(function (r) {
    if (r && !navigator.onLine) return r;
    if (!r) return mang.catch(function (l) { if (q.mode === "navigate") return matMang(); throw l; });
    /* máy chủ báo lỗi 5xx cũng dùng bản trên máy; 404 thì để nguyên vì bài đã gỡ */
    return Promise.race([mang.then(function (m) { return m.status >= 500 ? r : m; }, function () { return r; }), new Promise(function (x) { setTimeout(function () { x(r); }, CHO); })]);
  }));
});

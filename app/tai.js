/* Tải bài của cả lớp về máy (không có giao diện). Trang chính dùng qua app.js; trong app, mọi trang bài học cũng nạp file này
   (cuối dem.js) để tải nốt phần dở khi bé đã vào học. Chỉ lấy tệp chưa có hoặc đã đổi, dấu từng tệp đã tải nằm ở app/da-tai.json trong kho đệm.
   "rua3c-app" = {lớp: dấu bản đã tải xong}; "rua3c-app-dang" = lớp đang tải dở. KHO phải trùng tên với KHO trong sw.js. */
window.TAI = (function () {
  var T = { dang: 0 }, KHO = "rua3c-bai-1", GOC = new URL("../", document.currentScript.src).href, SO = GOC + "app/da-tai.json", DANG = "rua3c-app-dang";
  T.da = function () { try { return JSON.parse(localStorage.getItem("rua3c-app")) || {}; } catch (e) { return {}; } };
  function nho(d) { try { localStorage.setItem("rua3c-app", JSON.stringify(d)); } catch (e) {} }
  /* kho đệm bị máy dọn hoặc đổi tên thì quên dấu cũ để tải lại; trả về true nếu có quên */
  T.soat = function () {
    if (!Object.keys(T.da()).length) return Promise.resolve(false);
    return caches.open(KHO).then(function (k) { return k.match(SO); }).then(function (r) { if (r) return false; nho({}); return true; });
  };
  /* tien(0..1) gọi sau mỗi tệp. Trả về true khi đủ, false khi còn thiếu (gọi lại để tải tiếp) */
  T.tai = function (l, tien) {
    if (T.dang) return Promise.resolve(false); T.dang = l;
    var kho, co = {}, hong = 0, xong = 0, ban;
    try { localStorage.setItem(DANG, l); } catch (e) {}
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    var luu = function () { return kho.put(SO, new Response(JSON.stringify(co))); };
    return Promise.all([caches.open(KHO), fetch(GOC + "app/ds-tep.json", { cache: "reload" }).then(function (r) { if (!r.ok) throw 0; return r.json(); })]).then(function (x) {
      kho = x[0]; var ds = x[1]; ban = ds.ban[l];
      return kho.match(SO).then(function (r) { return r ? r.json() : {}; }).then(function (c) {
        co = c; var hang = ds.lop[l].filter(function (i) { return co[ds.tep[i]] !== ds.dau[i]; }), tong = hang.length;
        var mot = function () {
          if (!hang.length || hong > 5) return;
          var i = hang.pop(), f = ds.tep[i], u = GOC + f.replace(/(^|\/)index\.html$/, "$1");
          return fetch(u, { cache: "reload" }).then(function (r) {
            if (r.status === 404) return;   /* bài vừa gỡ */
            if (!r.ok) throw 0; return kho.put(u, r).then(function () { co[f] = ds.dau[i]; });
          }).catch(function () { hong++; }).then(function () { xong++; if (tien) tien(xong / tong); if (xong % 40 === 0) return luu().catch(function () {}); }).then(mot);
        };
        return Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map(mot));
      });
    }).then(function () { return luu(); }).catch(function () { hong++; }).then(function () {
      T.dang = 0; if (hong) return false;
      var d = T.da(); d[l] = ban; nho(d); try { localStorage.removeItem(DANG); } catch (e) {} return true;
    });
  };
  return T;
})();

/* Phần "app" ở trang chính (luyen/, toan/): cài lên màn hình chính, tải cả lớp về máy để học khi mất mạng.
   Danh sách tệp do app/tao-ds.js tạo. Lớp đã tải nhớ ở "rua3c-app" = {lớp: dấu bản đã tải}; khóa này chỉ đúng cho máy này nên không cất vào mã RUA-.
   KHO phải trùng tên với KHO trong sw.js. goc.js gọi APP.ve(lớp) mỗi lần vẽ trang. */
window.APP = (function () {
  var A = {}, KHO = "rua3c-bai-1", GOC = new URL("../", document.currentScript.src).href, SO = GOC + "app/da-tai.json", $ = function (i) { return document.getElementById(i); };
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var trongApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true, nhung = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger/i.test(ua);
  var coKho = "caches" in window && "serviceWorker" in navigator, moi = null, lop = 0, dang = 0, bao = {};

  function daTai() { try { return JSON.parse(localStorage.getItem("rua3c-app")) || {}; } catch (e) { return {}; } }
  function nhoTai(l, dau) { var d = daTai(); d[l] = dau; try { localStorage.setItem("rua3c-app", JSON.stringify(d)); } catch (e) {} }
  function chuaCo() { return !Object.keys(CAT.gom()).some(function (k) { return k !== "rua3c-lop"; }); }
  function toiCat() { var d = $("cat").querySelector("details"); d.open = true; d.scrollIntoView(); }

  function phanCai() {
    if (trongApp) return "";
    var h = "<h3>Cài lên màn hình chính</h3>";
    if (nhung) return h + "<p>Trang đang mở trong Zalo hoặc Facebook nên chưa cài được. Bấm dấu ba chấm ở góc trên, chọn mở bằng trình duyệt (" + (ios ? "Safari" : "Chrome") + ") rồi vào lại đây.</p>";
    if (ios) return h + "<ol><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) của trình duyệt.</li><li>Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.</li></ol>" +
      (chuaCo() ? "" : '<p class="nhac">⚠️ Trên iPhone, iPad, app mới cài <b>chưa có</b> sao, thú và điểm đang ở đây. Em lấy mã trước khi cài, rồi dán mã đó vào app. <button id="toiMa" type="button">Tới chỗ lấy mã</button></p>');
    if (moi) return h + '<p><button id="nutCai" type="button">📲 Cài app Rùa 3C</button></p>';
    return h + "<p>Mở bằng Chrome, bấm dấu ba chấm ở góc trên, chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</p>";
  }
  function phanTai() {
    var h = "<h3>Học khi không có mạng</h3>", g = lop && GOI[lop], d = daTai()[lop];
    if (!coKho) return h + "<p>Trình duyệt này không giữ bài trên máy được. Em mở bằng Safari hoặc Chrome nhé.</p>";
    if (!g) return h + "<p>Em chọn lớp ở đầu trang để tải bài của lớp đó về máy.</p>";
    if (dang) return h + "<p>Đang tải lớp " + dang + ", em giữ trang này mở nhé.</p>" + '<progress id="tien" max="1" value="0" aria-label="Đang tải"></progress>';
    var xong = d === g[1];
    return h + "<p>" + (xong ? "✔ Đã tải lớp " + lop + ". Bài của lớp này mở được khi mất mạng." : d ? "Lớp " + lop + " có bài mới hoặc bài vừa sửa." : "Tải bài, trò chơi và hình của lớp " + lop + " về máy, khoảng " + g[0] + " MB. Nên dùng Wi-Fi.") + "</p>" +
      (xong ? "" : '<p><button id="nutTai" type="button">' + (d ? "Cập nhật lớp " : "⬇️ Tải lớp ") + lop + "</button></p>") + (bao[lop] ? '<p role="status">' + bao[lop] + "</p>" : "") +
      "<p>Khi mất mạng, một số máy không có sẵn giọng đọc Tiếng Anh nên có thể không nghe được từ.</p>";
  }
  function ve() {
    $("cai").innerHTML = "<h2>📲 " + (trongApp ? "Học khi không có mạng" : "Cài app, học khi không có mạng") + "</h2>" + phanCai() + (trongApp ? phanTai().replace(/^<h3>.*?<\/h3>/, "") : phanTai());
    $("moCai").hidden = trongApp;
    if ($("nutCai")) $("nutCai").onclick = function () { var m = moi; moi = null; m.prompt(); m.userChoice.then(ve, ve); };
    if ($("nutTai")) $("nutTai").onclick = function () { tai(lop); };
    if ($("toiMa")) $("toiMa").onclick = toiCat;
    var n = $("nhacIos"); n.hidden = !(trongApp && ios && chuaCo());
    if (!n.hidden) { n.textContent = "Em đã học trên Safari? Dán mã RUA-… để lấy lại sao và thú ↓"; n.onclick = function (e) { e.preventDefault(); toiCat(); }; }
  }

  /* tải: chỉ lấy tệp chưa có hoặc đã đổi; mất mạng giữa chừng thì lần sau tải tiếp */
  function tai(l) {
    if (dang) return; dang = l; delete bao[l]; ve();
    var kho, co = {}, hong = 0, xong = 0, dauMoi = GOI[l][1];
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    return Promise.all([caches.open(KHO), fetch(GOC + "app/ds-tep.json", { cache: "reload" }).then(function (r) { if (!r.ok) throw 0; return r.json(); })]).then(function (x) {
      kho = x[0]; var ds = x[1];
      return kho.match(SO).then(function (r) { return r ? r.json() : {}; }).then(function (c) {
        co = c; var hang = ds.lop[l].filter(function (i) { return co[ds.tep[i]] !== ds.dau[i]; }), tong = hang.length;
        var mot = function () {
          if (!hang.length || hong > 5) return;
          var i = hang.pop(), f = ds.tep[i], u = GOC + f.replace(/(^|\/)index\.html$/, "$1");
          return fetch(u, { cache: "reload" }).then(function (r) {
            if (r.status === 404) return;   /* bài vừa gỡ */
            if (!r.ok) throw 0; return kho.put(u, r).then(function () { co[f] = ds.dau[i]; });
          }).catch(function () { hong++; }).then(function () { xong++; if ($("tien")) $("tien").value = xong / tong; return mot(); });
        };
        return Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map(mot));
      });
    }).catch(function () { hong++; }).then(function () { return kho && kho.put(SO, new Response(JSON.stringify(co))).catch(function () { hong++; }); }).then(function () {
      dang = 0; if (hong) bao[l] = "⚠️ Chưa tải xong, có thể do mạng yếu hoặc máy hết chỗ. Em bấm lại để tải tiếp phần còn thiếu."; else nhoTai(l, dauMoi); ve();
    });
  }
  A.ve = function (l) { lop = l || 0; ve(); };
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); moi = e; ve(); });
  window.addEventListener("appinstalled", function () { moi = null; ve(); });
  return A;
})();

/* Phần "app" ở trang chính (luyen/, toan/): cài lên màn hình chính, tải cả lớp về máy để học khi mất mạng.
   Việc tải nằm ở tai.js, danh sách tệp do app/tao-ds.js tạo. goc.js gọi APP.ve(lớp) mỗi lần vẽ trang. */
window.APP = (function () {
  var A = {}, $ = function (i) { return document.getElementById(i); };
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var trongApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true, nhung = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger/i.test(ua);
  var coKho = "caches" in window && "serviceWorker" in navigator, moi = null, lop = 0, phanTram = 0, bao = {}, daThu = {};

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
    var h = "<h3>Học khi không có mạng</h3>", g = lop && GOI[lop], d = TAI.da()[lop];
    if (!coKho) return h + "<p>Trình duyệt này không giữ bài trên máy được. Em mở bằng Safari hoặc Chrome nhé.</p>";
    if (ios && !trongApp) return h + "<p>Em cài app theo hướng dẫn ở trên trước. Lần đầu mở app (lúc có mạng) và chọn lớp, app tự tải bài về máy. Bài tải ở Safari có thể không dùng được trong app.</p>";
    if (!g) return h + "<p>Em chọn lớp ở đầu trang để tải bài của lớp đó về máy.</p>";
    if (TAI.dang) return h + "<p>Đang tải lớp " + TAI.dang + ", em giữ trang này mở nhé.</p>" + '<progress id="tien" max="1" value="' + phanTram + '" aria-label="Đang tải"></progress>';
    var xong = d === g[1];
    return h + "<p>" + (xong ? "✔ Đã tải lớp " + lop + ". Bài của lớp này mở được khi mất mạng." : d ? "Lớp " + lop + " có bài mới hoặc bài vừa sửa." : "Tải bài, trò chơi và hình của lớp " + lop + " về máy, khoảng " + g[0] + " MB. Nên dùng Wi-Fi.") + "</p>" +
      (xong ? "" : '<p><button id="nutTai" type="button">' + (d ? "Cập nhật lớp " : "⬇️ Tải lớp ") + lop + "</button></p>") + (bao[lop] ? '<p role="status">' + bao[lop] + "</p>" : "") +
      "<p>Khi mất mạng, một số máy không có sẵn giọng đọc Tiếng Anh nên có thể không nghe được từ.</p>";
  }
  function ve() {
    $("cai").innerHTML = "<h2>📲 " + (trongApp ? "Học khi không có mạng" : "Cài app, học khi không có mạng") + "</h2>" + phanCai() + (trongApp ? phanTai().replace(/^<h3>.*?<\/h3>/, "") : phanTai());
    $("moCai").hidden = trongApp; dong();
    if ($("nutCai")) $("nutCai").onclick = function () { var m = moi; moi = null; m.prompt(); m.userChoice.then(ve, ve); };
    if ($("nutTai")) $("nutTai").onclick = function () { tai(lop); };
    if ($("toiMa")) $("toiMa").onclick = toiCat;
    var n = $("nhacIos"); n.hidden = !(trongApp && ios && chuaCo());
    if (!n.hidden) { n.textContent = "Em đã học trên Safari? Dán mã RUA-… để lấy lại sao và thú ↓"; n.onclick = function (e) { e.preventDefault(); toiCat(); }; }
  }

  function tai(l) {
    if (TAI.dang) return; delete bao[l];
    var hua = TAI.tai(l, function (x) { phanTram = x; if ($("tien")) $("tien").value = x; if ($("ttTai")) $("ttTai").textContent = chuTai(); }); phanTram = 0; ve();
    hua.then(function (ok) { if (!ok) bao[l] = "⚠️ Chưa tải xong, có thể do mạng yếu hoặc máy hết chỗ. Em bấm lại để tải tiếp phần còn thiếu."; ve(); tuTai(); });
  }
  /* đã cài thành app thì chọn lớp xong là tự tải, không đợi bé bấm; lỗi thì chờ có mạng lại hoặc mở lại trang */
  function tuTai() { if (trongApp && coKho && lop && GOI[lop] && !TAI.dang && !daThu[lop] && navigator.onLine && TAI.da()[lop] !== GOI[lop][1]) { daThu[lop] = 1; tai(lop); } }
  function chuTai() { return "⬇️ Đang tải lớp " + TAI.dang + " để học khi mất mạng: " + Math.round(phanTram * 100) + "%"; }
  function dong() {
    var t = $("ttTai"); if (!t) { t = document.createElement("p"); t.id = "ttTai"; t.setAttribute("role", "status"); $("lop").after(t); }
    var c = !trongApp || !coKho || !lop ? "" : TAI.dang ? chuTai() : TAI.da()[lop] ? "✔ Lớp " + lop + " học được khi mất mạng" : "⚠️ Lớp " + lop + " chưa tải về máy, cần có mạng để tải";
    t.hidden = !c; t.textContent = c;
  }
  function lai() { if (TAI.dang) return; bao = {}; daThu = {}; ve(); tuTai(); }

  A.ve = function (l) { lop = l || 0; ve(); tuTai(); };
  if (coKho) TAI.soat().then(function (quen) { if (quen) lai(); }).catch(function () {});
  window.addEventListener("online", lai);
  window.addEventListener("pageshow", function (e) { if (e.persisted) lai(); });
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); moi = e; ve(); });
  window.addEventListener("appinstalled", function () { moi = null; ve(); });
  return A;
})();

// Đếm lượt mở trang luyện: chỉ gửi tên trang về Google Sheet của chủ trang.
// Không cookie, không gửi thông tin người xem. DIA_CHI trống = tắt đếm.
(function () {
  var DIA_CHI = "https://script.google.com/macros/s/AKfycbxWU7bv7tjqR7JiGYqajwjgcPSf_mT3vSCBVIDV5yyFt2vGFY8fMWrK94GhO1hwDnvH/exec";
  try {
    // Máy của chủ trang: mở một trang bất kỳ kèm ?khongdem=1 để máy đó không bị tính (?khongdem=0 để tính lại).
    var k = /[?&]khongdem=([01])/.exec(location.search);
    if (k) localStorage.setItem("rua3c-khong-dem", k[1]);
    if (!DIA_CHI || location.hostname !== "solsol77.github.io" || localStorage.getItem("rua3c-khong-dem") === "1") return;
    var trang = location.pathname.replace(/^\/rua3c-bai\//, "").replace(/(index)?\.html$/, "").replace(/\/$/, "");
    // Tải lại hoặc bấm quay về cùng trang trong 30 phút chỉ tính một lượt.
    var o = "rua3c-dem:" + trang, luc = Number(sessionStorage.getItem(o)) || 0;
    if (Date.now() - luc < 18e5) return;
    sessionStorage.setItem(o, Date.now());
    fetch(DIA_CHI, {method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, body: trang}).catch(function () {});
  } catch (e) {}
})();
// Nuôi thú: mọi trang bài học tự nạp nuoi-thu/thu.js để tính phút học.
// Máy nào chưa nhận thú thì không nạp gì. Trang có tên khác thì đặt window.RUA_HOC = {lop: 6, mon: 0} trước dem.js (mon: 0 Tiếng Anh, 1 Toán).
(function () {
  try {
    if (!localStorage.getItem("rua3c-thu")) return;
    var p = location.pathname, a = /\/tieng-anh-(\d+)\//.exec(p), t = /\/toan\/lop-(\d+)\//.exec(p), o = window.RUA_HOC || (a ? {lop: +a[1], mon: 0} : t ? {lop: +t[1], mon: 1} : /\/(phonics|starters|movers|ioe|destination-b1)\/(?!$|index)/.test(p) ? {mon: 0} : null);
    if (!o) return;
    o.goc = document.currentScript.src.replace(/dem\.js.*$/, "nuoi-thu/"); if (window.THU) return THU.gan(o);   /* trang đổi RUA_HOC.mon giữa chừng thì phút học tính theo môn mới */
    var s = document.createElement("script"); s.src = o.goc + "thu.js"; s.onload = function () { THU.gan(o); }; document.head.appendChild(s);
  } catch (e) {}
})();
// Ôn hôm nay: trang phiếu và trò chơi của lớp đã mở phần ôn thì nạp sổ để ghi câu sai (danh sách lớp giống LOP trong on-hom-nay/so.js).
(function () {
  try {
    var m = /\/(?:tieng-anh-|toan\/lop-)(\d+)\//.exec(location.pathname);
    if (!m || window.ON || [2, 6].indexOf(+m[1]) < 0) return;
    var s = document.createElement("script"); s.src = document.currentScript.src.replace(/dem\.js.*$/, "on-hom-nay/so.js"); document.head.appendChild(s);
  } catch (e) {}
})();
// App (cài lên điện thoại, học khi mất mạng): bật sw.js; giữ lâu ở nút bấm thì không bôi chữ, còn ô gõ vẫn chọn chữ được; ô chọn 16px để iPhone không tự phóng to.
(function () {
  try {
    var c = document.createElement("style");
    c.textContent = "button,[role=button]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select{-webkit-user-select:auto;user-select:auto}select{font-size:16px!important}";
    document.head.insertBefore(c, document.head.firstChild);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register(document.currentScript.src.replace(/dem\.js.*$/, "sw.js")).catch(function () {});
  } catch (e) {}
})();
// Trong app: lớp đang tải dở thì trang bài học tải nốt. Trang chính tự lo bằng app/app.js.
(function () {
  try {
    if (!localStorage.getItem("rua3c-app-dang") || window.TAI || !(matchMedia("(display-mode: standalone)").matches || navigator.standalone === true)) return;
    var s = document.createElement("script"); s.src = document.currentScript.src.replace(/dem\.js.*$/, "app/tai.js"); s.onload = function () { TAI.tai(+localStorage.getItem("rua3c-app-dang")); }; document.head.appendChild(s);
  } catch (e) {}
})();

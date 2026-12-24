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
    var goc = document.currentScript.src.replace(/dem\.js.*$/, "nuoi-thu/"), s = document.createElement("script");
    s.src = goc + "thu.js"; s.onload = function () { THU.gan({lop: o.lop, mon: o.mon, goc: goc}); }; document.head.appendChild(s);
  } catch (e) {}
})();

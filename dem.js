// Mã nhóm: máy chưa nhập mã thì trang chỉ hiện ô nhập mã. Nhập đúng một lần là máy nhớ (khóa "rua3c-nhom"), mất mạng vẫn mở được.
// Khóa nhẹ để giữ trong nhóm, không phải bảo mật: kho này công khai nên người rành kỹ thuật vẫn vượt được.
// MA_NHOM = dấu của các mã đang dùng, KHÔNG viết mã thật vào kho. Bỏ một dấu là mọi máy dùng mã đó phải nhập mã mới; để [] = mở cho mọi người.
// Tạo dấu: node -e 'console.log(require("crypto").pbkdf2Sync(process.argv[1],"rua3c-bai",200000,32,"sha256").toString("hex"))' "mã viết thường, không dấu, không khoảng trắng"
// Link mở sẵn: thêm #ma=... vào cuối địa chỉ. Không khóa: trang quiz ở gốc kho (không gắn dem.js) và review-term1-class2/.
(function () {
  var MA_NHOM = ["04b7c4f6f1795983f0f27ac3a996035f9cd8cad0ffc1cd44aab0f2fe0bc2fd44"], NHO = "rua3c-nhom", nho = null;
  var link = /^#ma=(.+)$/.exec(location.hash);
  if (link) { try { link = decodeURIComponent(link[1]); } catch (e) { link = ""; } history.replaceState(null, "", location.pathname + location.search); }
  try { nho = localStorage.getItem(NHO); } catch (e) {}
  if (!MA_NHOM.length || MA_NHOM.indexOf(nho) >= 0 || /\/review-term1-class2\//.test(location.pathname)) return;
  window.RUA_KHOA = true;
  var goc = document.documentElement, st = document.createElement("style"), k = document.createElement("div");
  st.textContent = "html.ruakhoa>body{display:none!important}#ruakhoa{position:fixed;inset:0;z-index:2147483647;overflow:auto;display:grid;place-items:center;padding:20px;background:#2b2d6e;color:#14183a;font:17px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}#ruakhoa form{box-sizing:border-box;width:100%;max-width:400px;background:#fff;border-radius:20px;padding:24px 20px;text-align:center}#ruakhoa h1{font-size:23px;line-height:1.25;margin:4px 0 8px;color:#14183a}#ruakhoa p{margin:0 0 14px}#ruakhoa label{display:block;font-weight:700;text-align:left;margin-bottom:6px}#ruakhoa input{box-sizing:border-box;width:100%;min-height:52px;border:2px solid #8a90b5;border-radius:14px;padding:8px 14px;font:700 20px system-ui,sans-serif;text-align:center;color:#14183a;background:#fff}#ruakhoa button{width:100%;min-height:52px;margin-top:12px;border:0;border-radius:14px;background:#ffc531;color:#14183a;font:700 18px system-ui,sans-serif;cursor:pointer}#ruakhoa button:disabled{opacity:.6}#ruakhoa :focus-visible{outline:3px solid #2b6cff;outline-offset:2px}#ruakhoa .bao{min-height:26px;margin:10px 0 0;color:#b3261e;font-weight:600}#ruakhoa .nho{margin:8px 0 0;font-size:15px;color:#50567a}";
  k.id = "ruakhoa";
  k.innerHTML = '<form><div style="font-size:52px;line-height:1.1" aria-hidden="true">🐢</div><h1>Góc luyện tập Rùa 3C</h1><p>Trang đang làm thử nên chỉ mở cho học sinh trong nhóm.</p><label for="ruama">Mã nhóm</label><input id="ruama" autocomplete="off" autocapitalize="characters" spellcheck="false"><button>Vào học</button><p class="bao" role="alert"></p><p class="nho">Em chưa có mã thì hỏi cô nhé. Mỗi máy chỉ cần nhập một lần, sao và thú của em vẫn còn nguyên.</p></form>';
  document.head.appendChild(st); goc.classList.add("ruakhoa"); goc.appendChild(k);
  /* phím gõ mã không được lọt xuống trò chơi, câu hỏi phía sau */
  ["keydown", "keyup", "keypress"].forEach(function (t) { k.addEventListener(t, function (e) { e.stopPropagation(); }); });
  var o = k.querySelector("input"), nut = k.querySelector("button"), bao = k.querySelector(".bao");
  function bam(s) {
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]/g, "");
    return crypto.subtle.importKey("raw", new TextEncoder().encode(s), "PBKDF2", false, ["deriveBits"]).then(function (x) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode("rua3c-bai"), iterations: 200000 }, x, 256);
    }).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (n) { return ("0" + n.toString(16)).slice(-2); }).join(""); });
  }
  function thu() {
    if (!o.value.trim()) { bao.textContent = "Em nhập mã nhóm vào ô nhé."; return; }
    nut.disabled = true; bao.textContent = "";
    new Promise(function (x) { x(bam(o.value)); }).then(function (d) {
      if (MA_NHOM.indexOf(d) < 0) { bao.textContent = "Mã chưa đúng. Em xem lại từng chữ, từng số."; nut.disabled = false; o.focus(); return; }
      try { localStorage.setItem(NHO, d); if (localStorage.getItem(NHO) !== d) throw 0; } catch (e) { bao.textContent = "Mã đúng nhưng trình duyệt này không nhớ được. Em mở bằng Safari hoặc Chrome, đừng dùng chế độ ẩn danh."; nut.disabled = false; return; }
      location.reload();
    }).catch(function () { bao.textContent = "Trình duyệt này cũ quá nên chưa kiểm được mã. Em mở bằng Safari hoặc Chrome nhé."; nut.disabled = false; });
  }
  k.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); thu(); });
  if (link) { o.value = link; thu(); }
})();
// Đếm lượt mở trang luyện: chỉ gửi tên trang về Google Sheet của chủ trang.
// Không cookie, không gửi thông tin người xem. DIA_CHI trống = tắt đếm.
(function () {
  if (window.RUA_KHOA) return;   /* đang khóa thì không tính lượt */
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
    if (window.RUA_KHOA || !localStorage.getItem("rua3c-thu")) return;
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
    if (!m || window.RUA_KHOA || window.ON || [2, 6].indexOf(+m[1]) < 0) return;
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

/* Nuôi thú bằng việc học – phần lưu và tính phút học. Trang nuoi-thu/ và mọi trang bài học đều nạp file này
   (trang bài học: dem.js tự nạp, xem cuối dem.js). Chỉ lưu trên máy của bé, không gửi đi đâu.
   Kho riêng "rua3c-thu", đi theo người chơi đang chọn ở trò chơi ("rua3c-choi".nguoi). KHÔNG ghi vào "rua3c-choi", chỉ đọc số sao;
   sao đã tiêu và sao thưởng ghi ở đây nên cấp độ, nhãn dán bên trò chơi không bị tụt.
   Một thú: {loai, ten, lop, muc: phút mỗi bữa, lon: số bữa chính đã ăn, tieu, thuong, do: [đồ đã mua], mac: {chỗ đeo: mã}, ke: [món chờ ăn], nk: {ngày: [giây Anh, giây Toán]},
     ra: [ngày, số món đã ra], cuoi: ngày ăn gần nhất, chuoi, an: tổng số món, khac: [các thú khác trong nhà, mỗi con chỉ có RIENG]}
     Con đang chăm nằm ngay ở t (loai, ten, lon, mac); sao, đồ, phút học dùng chung cả nhà ; món = {m: "anh"|"toan"|"ca", c: 1 nếu là bữa chính} */
window.THU = (function () {
  var H = {}, thu1 = window.THU_XEM || /[?&]xemthu=1/.test(location.search), KHO = thu1 ? "rua3c-thu-mau" : "rua3c-thu", nho = {};
  H.xemThu = !!thu1; H.xemLop = 2;   /* bản xem thử: mỗi lớp mẫu một thú riêng */
  H.TOI_DA = 2;   /* mỗi ngày tối đa 2 món: 1 bữa chính và 1 bữa phụ */
  var doc = function (k) { try { return JSON.parse(localStorage.getItem(k) || "null") || nho[k]; } catch (e) { return nho[k]; } };
  var ghi = function (k, v) { nho[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  H.choi = function () { var c = doc("rua3c-choi"); return c && Array.isArray(c.ds) ? c : { nguoi: 0, ds: [] }; };
  H.nguoi = function () { return thu1 ? "L" + H.xemLop : H.choi().nguoi || 0; };
  H.doiNguoi = function (n) { var c = H.choi(); c.nguoi = n; ghi("rua3c-choi", c); };
  var kho = function () { var s = doc(KHO); return s && s.ds ? s : { ds: {} }; };
  H.lay = function (n) { var t = kho().ds[n === undefined ? H.nguoi() : n] || null; if (t && !t.khac) t.khac = []; return t; };
  H.luu = function (t) { var s = kho(); s.ds[H.nguoi()] = t; return ghi(KHO, s); };
  H.xoaMau = function () { if (thu1) H.luu(null); };
  H.ngay = function () { var d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5) + (thu1 ? kho().lech || 0 : 0); };
  H.sangMai = function () { var s = kho(); s.lech = (s.lech || 0) + 1; ghi(KHO, s); };
  H.tao = function (loai, ten, lop) { return { loai: loai, ten: ten, lop: lop, muc: 5, lon: 0, an: 0, tieu: 0, thuong: 0, do: lop < 6 ? ["phong"] : ["phong", "dem"], mac: { nen: lop < 6 ? "phong" : "dem" }, ke: [], nk: {}, ra: [0, 0], cuoi: 0, chuoi: 0, khac: [] }; };
  /* nhiều thú: nhận con mới khi mọi con trong nhà đã tới bậc 3 */
  var RIENG = ["loai", "ten", "lon", "mac"], tach = function (t) { var o = {}; RIENG.forEach(function (k) { o[k] = t[k]; }); return o; };
  H.doiThu = function (t, i) { var x = t.khac[i], n = t.mac.nen; if (!x) return; t.khac[i] = tach(t); RIENG.forEach(function (k) { t[k] = x[k]; }); t.mac.nen = n; H.luu(t); };
  H.duocNhan = function (t) { return H.bac(t) > 2 && t.khac.every(function (x) { return H.bac(x) > 2; }); };
  H.themThu = function (t, loai, ten) { if (!H.duocNhan(t)) return; t.khac.push(tach(t)); t.loai = loai; t.ten = ten; t.lon = 0; t.mac = { nen: t.mac.nen }; H.luu(t); };
  H.saoGoc = function () { return (H.choi().ds[H.nguoi()] || {}).sao || 0; };
  H.sao = function (t) { return Math.max(0, Math.max(thu1 ? 0 : H.saoGoc(), t.saoCu || 0) + t.thuong - t.tieu); };
  /* bậc lớn: 0 trứng → 4; MOC = số bữa chính cần có */
  H.MOC = [0, 1, 4, 10, 20];
  H.bac = function (t) { var b = 0; H.MOC.forEach(function (m, i) { if (t.lon >= m) b = i; }); return b; };
  H.nay = function (t) { return t.nk[H.ngay()] || [0, 0]; };
  H.daRa = function (t) { return t.ra[0] === H.ngay() ? t.ra[1] : 0; };
  /* giây còn thiếu tới món kế tiếp; -1 = hôm nay đủ rồi */
  H.con = function (t) { var n = H.nay(t), r = H.daRa(t); return r >= H.TOI_DA ? -1 : Math.max(0, (r + 1) * t.muc * 60 - n[0] - n[1]); };
  /* cộng s giây học môn i (0 Anh, 1 Toán); trả về true nếu vừa có món mới */
  H.hoc = function (i, s) {
    var t = H.lay(); if (!t) return false;
    var g = H.ngay(), n = t.nk[g] = t.nk[g] || [0, 0], r = H.daRa(t), co = false; n[i] += s;
    Object.keys(t.nk).forEach(function (k) { if (k < g - 13) delete t.nk[k]; });
    while (r < H.TOI_DA && n[0] + n[1] >= (r + 1) * t.muc * 60) { r++; co = true; t.ke.push({ m: n[0] >= 120 && n[1] >= 120 ? "ca" : n[0] >= n[1] ? "anh" : "toan", c: r === 1 ? 1 : 0 }); }
    t.ra = [g, r]; H.luu(t); return co;
  };
  /* ăn món đầu hàng; trả về {mon, sao, lon: vừa lên bậc?} */
  H.an = function (t) {
    var x = t.ke.shift(), b = H.bac(t), g = H.ngay(), sao = x.m === "ca" ? 4 : x.m === "on" ? 3 : 2; t.an++; if (x.c || !t.lon) t.lon++;   /* trứng thì món nào cũng làm nở */
    if (t.cuoi !== g) { t.chuoi = t.cuoi === g - 1 ? t.chuoi + 1 : 1; t.cuoi = g; }
    t.thuong += sao; H.luu(t); return { mon: x, sao: sao, lon: H.bac(t) > b };
  };

  /* bánh trí nhớ của trang Ôn hôm nay: ăn ngay, không tính vào 2 món mỗi ngày, không thay bữa chính */
  H.anBanh = function (t) { t.ke.unshift({ m: "on", c: 0 }); return H.an(t); };

  /* mã cất đi: thú và số sao */
  var tong = function (s) { for (var h = 11, i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 46656; return ("00" + h.toString(36)).slice(-3); };
  H.maRa = function (t) { var s = btoa(unescape(encodeURIComponent(JSON.stringify([t.loai, t.ten, t.muc, t.lon, t.an, t.tieu, t.thuong, t.do, t.mac, Math.max(H.saoGoc(), t.saoCu || 0), t.khac.map(function (x) { return [x.loai, x.ten, x.lon, x.mac]; })])))).replace(/=+$/, ""); return "THU-" + tong(s) + s; };
  H.maVao = function (x, lop) {
    var m = /THU-([0-9a-z]{3})([A-Za-z0-9+\/]+)/.exec(String(x).replace(/\s/g, "")), a; if (!m || tong(m[2]) !== m[1]) return null;
    try { a = JSON.parse(decodeURIComponent(escape(atob(m[2])))); } catch (e) { return null; }
    var so = function (v) { return Math.max(0, Math.floor(Number(v)) || 0); }, t = H.tao(String(a[0]), String(a[1]).slice(0, 12), lop);
    t.muc = [5, 10, 15].indexOf(a[2]) < 0 ? 5 : a[2]; t.lon = so(a[3]); t.an = so(a[4]); t.tieu = so(a[5]); t.thuong = so(a[6]); t.do = [].concat(a[7]).map(String); t.mac = a[8] && typeof a[8] === "object" ? a[8] : { nen: "phong" }; t.saoCu = so(a[9]);
    t.khac = (Array.isArray(a[10]) ? a[10] : []).slice(0, 7).map(function (x) { return { loai: String(x[0]), ten: String(x[1]).slice(0, 12), lon: so(x[2]), mac: x[3] && typeof x[3] === "object" ? x[3] : {} }; }); return t;
  };

  /* ---- ở trang bài học: tính giờ và dải nhắc nhỏ. o = {lop, mon: 0|1, goc: đường dẫn tới nuoi-thu/} ---- */
  H.gan = function (o) {
    if (!H.lay()) return; o.lop = o.lop || H.lay().lop;   /* chưa nhận thú thì trang bài học không đổi gì */
    var K = { rua: "🐢", meo: "🐱", cun: "🐶", tho: "🐰", rong: "🐲", cao: "🦊", cu: "🦉", robot: "🤖" }, het = 0, don = 0, cho = o.lop > 5 ? 6e4 : 3e4;
    var css = document.createElement("style"); css.textContent = "#dai-thu{display:flex;align-items:center;gap:10px;max-width:592px;box-sizing:border-box;margin:10px auto 0;padding:7px 14px;border-radius:14px;background:#fff6d9;color:#4a3a08;text-decoration:none;font:600 15px/1.3 system-ui,sans-serif;border:2px solid #ffd76a;width:calc(100% - 28px);min-height:48px}#dai-thu i{font-style:normal;font-size:26px}#dai-thu span{flex:1}#dai-thu u{display:block;height:7px;border-radius:9px;background:#f0dfa8;margin-top:4px;overflow:hidden}#dai-thu u b{display:block;height:100%;background:#f5a800}#dai-thu.co{background:#dcf5e8;border-color:#5fc692;color:#124a30}.dangchoi #dai-thu{display:none}#bao-thu{position:fixed;z-index:99;top:10px;left:50%;transform:translateX(-50%);background:#124a30;color:#fff;border-radius:99px;padding:10px 18px;font:700 16px/1.3 system-ui,sans-serif;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.35);width:max-content;max-width:92vw;text-align:center}";
    document.head.appendChild(css);
    var dai = document.createElement("a"); dai.id = "dai-thu"; dai.href = o.goc + "?lop=" + o.lop; var h = document.querySelector("header"); if (h) h.insertAdjacentElement("afterend", dai); else document.body.insertAdjacentElement("afterbegin", dai);
    function ve() {
      var t = H.lay(), c, n, p; if (!t) { dai.hidden = true; dai.style.display = "none"; return; }
      dai.style.display = ""; c = H.con(t); n = H.nay(t); p = Math.floor((n[0] + n[1]) / 60); dai.className = t.ke.length ? "co" : ""; dai.textContent = "";
      var i = document.createElement("i"), s = document.createElement("span"); i.textContent = H.bac(t) ? K[t.loai] : "🥚";
      s.textContent = t.ke.length ? (H.bac(t) ? t.ten + " có món mới. Bấm vào đây cho ăn!" : "Trứng sắp nở rồi! Bấm vào xem nhé.") : c < 0 ? t.ten + " no rồi. Hôm nay đã học " + p + " phút." : (H.bac(t) ? "Học thêm " + Math.ceil(c / 60) + " phút là " + t.ten + " được ăn" : "Học thêm " + Math.ceil(c / 60) + " phút là trứng nở");
      if (!t.ke.length && c >= 0) { var u = document.createElement("u"), b = document.createElement("b"); b.style.width = Math.max(3, 100 - c / (t.muc * 0.6)) + "%"; u.appendChild(b); s.appendChild(u); }
      dai.appendChild(i); dai.appendChild(s);
    }
    function cong() {
      if (!don) return; var s = don; don = 0;
      if (H.hoc(o.mon, s)) { var t = H.lay(), b = document.createElement("div"); b.id = "bao-thu"; b.setAttribute("role", "status"); b.textContent = H.bac(t) ? "🍽️ " + t.ten + " có món mới rồi!" : "🥚 Trứng sắp nở rồi!"; document.body.appendChild(b); setTimeout(function () { b.remove(); }, 4000); }
      ve();
    }
    /* chỉ tính khi trang đang mở, bé có chạm trong 30 giây (lớp 6 trở lên: 60 giây); trang trò chơi thì phải đang ở trong một trò */
    var cham = function (e) { if (e.type === "pointermove" && !(document.body.classList.contains("dangchoi") && e.isPrimary)) return; if (e.target && e.target.closest && e.target.closest("a")) return; het = Date.now() + cho; };
    ["pointerdown", "pointermove", "keydown"].forEach(function (k) { document.addEventListener(k, cham, { capture: true, passive: true }); });
    var san = document.getElementById("san");
    setInterval(function () { if (document.hidden || Date.now() > het || (san && !document.body.classList.contains("dangchoi"))) return cong(); if (++don >= 5) cong(); }, 1000);
    document.addEventListener("visibilitychange", function () { if (document.hidden) cong(); else ve(); });
    window.addEventListener("pagehide", cong); window.addEventListener("pageshow", ve);
    ve();
  };
  return H;
})();

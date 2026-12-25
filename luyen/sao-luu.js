/* Cất và lấy lại tiến độ của mọi trang luyện trên máy này: sao và kỷ lục trò chơi, thú, điểm từng bài.
   Hai dạng: mã chữ (RUA-…) để dán qua tin nhắn, và file .json. Không gửi đi đâu.
   Chỉ đụng tới các khóa ở LOAI. Khi lấy lại: kiểm hết rồi mới ghi, ghi lỗi giữa chừng thì trả về như cũ,
   bản trước đó giữ ở "rua3c-hoan-tac" để hoàn tác. Trang luyện mới có khóa lưu riêng thì thêm một dòng vào LOAI.
   Cần nạp trước: nuoi-thu/ve.js (biết loài thú và món đồ nào có thật). */
window.CAT = (function () {
  var C = {}, HOAN = "rua3c-hoan-tac";
  var laDoi = function (x) { return !!x && typeof x === "object" && !Array.isArray(x); };
  var laSo = function (x) { return typeof x === "number" && isFinite(x) && x >= 0; };
  var moi = function (x, f) { return laDoi(x) && Object.keys(x).every(function (k) { return f(x[k]); }); };
  var laChu = function (x) { return typeof x === "string" && x.length < 200; };
  var ngayThang = function (x) { return typeof x === "string" && /^[\d\/]{1,10}$/.test(x); };
  var thieuHoac = function (x, f) { return x === undefined || f(x); };

  /* ---- từng loại dữ liệu trông thế nào thì là đúng ---- */
  function laBai(sai, lan) {
    return function (x) { return laDoi(x) && moi(x[sai], laSo) && Array.isArray(x[lan]) && x[lan].every(function (l) { return laDoi(l) && ngayThang(l.d) && laSo(l.s); }); };
  }
  function laDiem(x) { return moi(x, function (v) { return laSo(v) || (laDoi(v) && laSo(v.score) && laSo(v.total)); }); }
  function laChoi(x) {
    return laDoi(x) && [0, 1, 2, 3].indexOf(x.nguoi) >= 0 && Array.isArray(x.ds) && x.ds.length <= 4 && x.ds.every(function (p) {
      return p === null || (laDoi(p) && ["sao", "luot", "ba", "ngay", "chuoi", "dai", "cung"].every(function (k) { return thieuHoac(p[k], laSo); }) &&
        ["tu", "hh", "gan"].every(function (k) { return thieuHoac(p[k], function (a) { return Array.isArray(a) && a.every(laChu); }); }) &&
        ["sai", "ky"].every(function (k) { return thieuHoac(p[k], function (o) { return moi(o, laSo); }); }));
    });
  }
  function laCon(t) { return laDoi(t) && !!VE.LOAI[t.loai] && typeof t.ten === "string" && t.ten.length <= 12 && laSo(t.lon) && moi(t.mac, function (m) { return !!VE.mon(m); }); }
  function laThu(x) {
    return laDoi(x) && laDoi(x.ds) && Object.keys(x.ds).every(function (n) {
      var t = x.ds[n]; if (t === null) return true;
      return /^[0-3]$/.test(n) && laCon(t) && ["lop", "muc", "an", "tieu", "thuong", "cuoi", "chuoi"].every(function (k) { return laSo(t[k]); }) && t.muc > 0 && thieuHoac(t.saoCu, laSo) &&
        Array.isArray(t.do) && t.do.every(function (m) { return !!VE.mon(m); }) && Array.isArray(t.ke) && t.ke.every(function (m) { return laDoi(m) && ["anh", "toan", "ca"].indexOf(m.m) >= 0; }) &&
        moi(t.nk, function (g) { return Array.isArray(g) && g.length === 2 && g.every(laSo); }) && Array.isArray(t.ra) && t.ra.length === 2 && t.ra.every(laSo) && thieuHoac(t.khac, function (a) { return Array.isArray(a) && a.every(laCon); });
    });
  }
  function laOn(x) {
    return laDoi(x) && laDoi(x.ds) && Array.isArray(x.nhap) && x.nhap.every(laChu) && Object.keys(x.ds).every(function (n) {
      var s = x.ds[n]; return /^[0-3]\/\d{1,2}$/.test(n) && laDoi(s) && moi(s.nho, laSo) && laSo(s.xong) && laSo(s.qua) && moi(s.nk, function (g) { return Array.isArray(g) && g.length === 2 && g.every(laSo); }) &&
        moi(s.c, function (c) { return Array.isArray(c) && c.length === 3 && c.every(laSo) && [0, 1, 2, 3].indexOf(c[0]) >= 0; }) && Object.keys(s.c).concat(Object.keys(s.nho)).every(function (k) { return /^[at]:./.test(k) && laChu(k); });
    });
  }
  /* [khóa, kiểm, là bài học?] */
  var LOAI = [
    [/^rua3c-choi$/, laChoi],
    [/^rua3c-thu$/, laThu],
    [/^rua3c-on$/, laOn],
    [/^rua3c-lop$/, null],
    [/^(starters|movers|tieng-anh-\d{1,2})-[\w-]+$/, laBai("sai", "lan"), 1],
    [/^toan-\d{1,2}-c\d{1,2}$/, laBai("sai", "lan"), 1],
    [/^b1-unit-\d+$/, laBai("wrong", "hist"), 1],
    [/^(phonics_g\d_best_scores|ioe[12]_\w+|gs2_hki_phonics_scores_v1)$/, laDiem, 1]
  ];
  function loai(k) { return LOAI.filter(function (l) { return l[0].test(k); })[0]; }
  function dung(k, v) {
    var l = loai(k); if (!l || typeof v !== "string") return false;
    if (!l[1]) return /^([1-9]|1[0-2])?$/.test(v);
    try { return l[1](JSON.parse(v)); } catch (e) { return false; }
  }

  /* ---- gói dữ liệu ---- */
  C.gom = function () {   /* C.bo = các khóa có trên máy mà không cất được vì dữ liệu đã hỏng */
    var du = {}; C.bo = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i), v = localStorage.getItem(k); if (dung(k, v)) du[k] = v; else if (loai(k)) C.bo.push(k); }
    return du;
  };
  function tong(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return ("000000" + h.toString(36)).slice(-7); }
  function homNay() { var d = new Date(), h = function (n) { return ("0" + n).slice(-2); }; return d.getFullYear() + "-" + h(d.getMonth() + 1) + "-" + h(d.getDate()); }
  function kiem(du) { return tong(unescape(encodeURIComponent(JSON.stringify(Object.keys(du).sort().map(function (k) { return [k, du[k]]; }))))); }

  /* nén LZW: điểm nhiều bài lặp chữ nên mã ngắn đi vài lần */
  function nen(s) {
    var tu = {}, n = 256, bit = 9, ra = "", dem = 0, so = 0, w = "", i;
    for (i = 0; i < 256; i++) tu["_" + String.fromCharCode(i)] = i;
    var ghi = function (c) { dem = dem * Math.pow(2, bit) + c; so += bit; while (so >= 8) { so -= 8; var p = Math.pow(2, so), b = Math.floor(dem / p); ra += String.fromCharCode(b); dem -= b * p; } };
    for (i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (tu["_" + w + c] !== undefined) { w += c; continue; }
      ghi(tu["_" + w]); if (n < 65536) { tu["_" + w + c] = n++; if (n > Math.pow(2, bit) && bit < 16) bit++; }
      w = c;
    }
    if (w) ghi(tu["_" + w]);
    if (so) ra += String.fromCharCode(dem * Math.pow(2, 8 - so));
    return ra;
  }
  function gian(s) {
    var tu = [], bit = 9, dem = 0, so = 0, i = 0, ra = [], w = null, x;
    for (x = 0; x < 256; x++) tu.push(String.fromCharCode(x));
    while (true) {
      /* bên giãn biết chậm hơn bên nén đúng một từ */
      if (w !== null && tu.length + 1 > Math.pow(2, bit) && bit < 16) bit++;
      while (so < bit && i < s.length) { dem = dem * 256 + s.charCodeAt(i++); so += 8; }
      if (so < bit) break;
      so -= bit; var p = Math.pow(2, so), c = Math.floor(dem / p); dem -= c * p;
      var t = c < tu.length ? tu[c] : w !== null && c === tu.length ? w + w.charAt(0) : null;
      if (t === null) throw new Error("mã hỏng");
      ra.push(t); if (w !== null && tu.length < 65536) tu.push(w + t.charAt(0));
      w = t;
    }
    return ra.join("");
  }

  C.ma = function () { var s = btoa(nen(unescape(encodeURIComponent(JSON.stringify([homNay(), C.gom()]))))).replace(/=+$/, ""); return "RUA-" + tong(s) + "-" + s + "."; };
  C.file = function () { var du = C.gom(); return { ten: "rua3c-tien-do-" + homNay() + ".json", chu: JSON.stringify({ loai: "rua3c-tien-do", phien: 1, ngay: homNay(), kiem: kiem(du), du: du }, null, 1) }; };

  /* ---- đọc mã hoặc nội dung file: {du, ngay} hoặc {loi: câu báo cho người dùng} ---- */
  C.doc = function (chu) {
    var s = String(chu).trim(), g = s.replace(/\s/g, ""), m, du, ngay;
    if (!g) return { loi: "Chưa có mã. Em dán mã RUA-… vào ô, hoặc chọn file đã tải về." };
    if (s.charAt(0) === "{" || s.charCodeAt(0) === 65279) {
      var f; try { f = JSON.parse(s.replace(/^\ufeff/, "")); } catch (e) { return { loi: "File bị hỏng hoặc bị thiếu một phần. Em thử tải lại file từ máy cũ." }; }
      if (!f || f.loai !== "rua3c-tien-do" || !laDoi(f.du)) return { loi: "Đây không phải file tiến độ của Góc luyện tập." };
      if (f.phien !== 1) return { loi: "File này được tạo từ bản mới hơn. Em tải lại trang rồi thử lại." };
      if (kiem(f.du) !== f.kiem) return { loi: "File đã bị sửa hoặc bị hỏng nên không dùng được. Em thử tải lại file từ máy cũ." };
      du = f.du; ngay = f.ngay;
    } else if ((m = /RUA-([0-9a-z]{7})-([A-Za-z0-9+\/]+)(\.?)/.exec(g))) {
      if (tong(m[2]) !== m[1]) return { loi: m[3] ? "Mã bị sai một vài chữ. Em chép lại mã từ máy cũ." : "Mã bị thiếu đoạn cuối (mã đủ luôn kết thúc bằng dấu chấm). Em chép lại cả mã." };
      try { var a = JSON.parse(decodeURIComponent(escape(gian(atob(m[2]))))); ngay = a[0]; du = a[1]; } catch (e) { return { loi: "Mã bị hỏng nên không đọc được. Em chép lại mã từ máy cũ." }; }
      if (!laDoi(du)) return { loi: "Mã bị hỏng nên không đọc được. Em chép lại mã từ máy cũ." };
    } else if (/THU-/.test(g)) return { loi: "Đây là mã riêng của thú. Em mở trang Nuôi thú rồi dán vào ô “Nhập mã đã cất”." };
    else if (/R3C-/.test(g)) return { loi: "Đây là mã riêng của trò chơi. Em mở một trò chơi, bấm vào số sao ở góc trên rồi dán mã ở đó." };
    else return { loi: "Không thấy mã nào ở đây. Mã đúng bắt đầu bằng RUA- và kết thúc bằng dấu chấm." };
    var ks = Object.keys(du);
    if (!ks.length) return { loi: "Bản cất này trống, chưa có tiến độ nào." };
    if (!ks.every(function (k) { return dung(k, du[k]); })) return { loi: "Bản cất có phần không hợp lệ nên không dùng được. Tiến độ trên máy này vẫn giữ nguyên." };
    return { du: du, ngay: /^\d{4}-\d\d-\d\d$/.test(ngay) ? ngay : "" };
  };

  /* tóm tắt cho người dùng so sánh: {bai: số bài đã làm, ban: [{vat, sao, thu, bac}]} */
  C.tom = function (du) {
    var o = function (k) { try { return JSON.parse(du[k]); } catch (e) { return null; } }, ch = o("rua3c-choi"), th = o("rua3c-thu"), ban = [], bai = 0;
    Object.keys(du).forEach(function (k) { var l = loai(k), v; if (!l || !l[2]) return; v = o(k); bai += Array.isArray(v.lan || v.hist) ? ((v.lan || v.hist).length ? 1 : 0) : Object.keys(v).length; });
    ["🐢", "🦊", "🐼", "🐯"].forEach(function (vat, i) {
      var p = ch && ch.ds[i], t = th && th.ds[i]; if (!t && !(p && (p.sao || p.luot))) return;
      /* cùng cách tính với THU.sao để số ở đây khớp với số trên thanh thú */
      ban.push({ vat: vat, sao: t ? Math.max(0, Math.max(p && p.sao || 0, t.saoCu || 0) + t.thuong - t.tieu) : p.sao, thu: t ? [t].concat(t.khac || []).map(function (x) { return x.lon ? x.ten : "trứng " + x.ten; }).join(", ") : "" });
    });
    return { bai: bai, ban: ban };
  };

  /* ---- ghi vào máy ---- */
  function ghi(k, v) { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
  C.lay = function (du) {
    var cu = {}, ks = Object.keys(du), hoanCu = null;
    try {
      ks.forEach(function (k) { cu[k] = localStorage.getItem(k); }); hoanCu = localStorage.getItem(HOAN);
      localStorage.setItem(HOAN, JSON.stringify({ luc: Date.now(), cu: cu }));
      ks.forEach(function (k) { ghi(k, du[k]); });
      return true;
    } catch (e) {
      /* xóa trước rồi mới ghi lại, để chắc chắn đủ chỗ cho bản cũ */
      try { ks.concat(HOAN).forEach(function (k) { localStorage.removeItem(k); }); ks.forEach(function (k) { if (cu[k] !== undefined) ghi(k, cu[k]); }); ghi(HOAN, hoanCu); } catch (e2) {}
      return false;
    }
  };
  /* bản trước lần lấy lại gần nhất, giữ 7 ngày. Hoàn tác cũng đi qua lay() nên bấm nhầm vẫn quay lại được. */
  C.truoc = function () { try { var h = JSON.parse(localStorage.getItem(HOAN)); return h && laDoi(h.cu) && Date.now() - h.luc < 6048e5 ? h.cu : null; } catch (e) { return null; } };
  C.hoanTac = function () { var cu = C.truoc(); return !!cu && C.lay(cu); };
  return C;
})();

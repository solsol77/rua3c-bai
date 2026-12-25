/* Sổ ôn: nhớ những câu bé từng sai và ngày cần hỏi lại. Nạp ở trang "Ôn hôm nay", trang chính, và các trang bài học (dem.js tự nạp).
   Chỉ lưu trên máy của bé, kho riêng "rua3c-on". Các kho điểm cũ (tieng-anh-…, toan-…, rua3c-choi) chỉ ĐỌC, không ghi.
   rua3c-on = {ds: {"<người chơi>/<lớp>": SO}, nhap: [các phần điểm cũ đã chép vào sổ]}
   SO = {c: {khóa: [bước 0–3, ngày cần ôn, số lần sai]}, nho: {khóa: ngày nhớ chắc}, nk: {ngày: [số câu đã ôn, số câu đúng ngay]}, xong: ngày ôn xong gần nhất, qua: ngày thú được bánh gần nhất}
   Khóa: "a:pizza" (từ), "a:unit-3-np4" (câu ngữ pháp), "t:4.lien" (chủ đề 4, dạng "lien" của Toán). Ngày = số ngày từ 1/1/1970, giờ máy.
   Lịch: đúng thì hỏi lại sau 1, 3, 7 ngày; đúng cả 4 lần thì sang "Đã nhớ". Sai ở lần nào cũng về đầu, mai hỏi lại. */
window.ON = (function () {
  var O = {}, KHO = "rua3c-on", nho = null;
  O.LOP = [2, 6];          /* các lớp đã mở phần ôn; thêm lớp: thêm số ở đây và ở cuối dem.js */
  O.HEN = [1, 3, 7];
  O.MOI = 10;              /* số câu một lượt */
  O.co = function (l) { return O.LOP.indexOf(+l) >= 0; };
  O.ngay = function () { var d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
  var doc = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  var kho = function () { var s = doc(KHO) || nho; return s && s.ds && Array.isArray(s.nhap) ? s : { ds: {}, nhap: [] }; };
  var ghi = function (s) { nho = s; try { localStorage.setItem(KHO, JSON.stringify(s)); return true; } catch (e) { return false; } };
  var choi = function () { var c = doc("rua3c-choi"); return c && Array.isArray(c.ds) ? c : { nguoi: 0, ds: [] }; };
  var nguoi = function () { return choi().nguoi || 0; };
  var so = function (s, l) { var k = nguoi() + "/" + l; return s.ds[k] = s.ds[k] || { c: {}, nho: {}, nk: {}, xong: 0, qua: 0 }; };
  /* đọc, sửa rồi ghi lại sổ của bé đang học */
  var sua = function (l, f) { var s = kho(), x = so(s, l), r = f(x, s); ghi(s); return r; };
  O.lay = function (l) { return so(kho(), l); };

  /* một câu vừa làm sai ở phiếu hoặc trò chơi. mon: "a" | "t" */
  O.sai = function (mon, l, id, w) {
    if (!O.co(l) || !id) return;
    /* một chữ hai nghĩa ở hai unit (compass: com-pa, la bàn) thì ghi rõ unit: "compass@unit-1" */
    if (w && w.vi && (window.CAC_BAI || []).some(function (b) { return b.tu.some(function (x) { return x.w === w.w && x.vi !== w.vi; }); })) id += "@" + /^unit-\d+/.exec(w.g)[0];
    sua(l, function (x) { var k = mon + ":" + id, c = x.c[k]; delete x.nho[k]; x.c[k] = [0, O.ngay(), (c ? c[2] : 0) + 1]; });
  };

  /* chép các câu hay sai đã ghi từ trước vào sổ, mỗi phần đúng một lần */
  O.nhapCu = function (l) {
    if (!O.co(l)) return; var s = kho(), n = nguoi(), bai = "bai/" + l, tro = "choi/" + n + "/" + l; if (s.nhap.indexOf(bai) >= 0 && s.nhap.indexOf(tro) >= 0) return;
    var x = so(s, l), them = function (k, lan) { if (lan > 0 && !x.c[k] && !x.nho[k]) x.c[k] = [0, O.ngay(), Math.min(9, lan)]; };
    var quet = function (o, f) { if (o && typeof o === "object") Object.keys(o).forEach(function (id) { f(id, Number(o[id]) || 0); }); };
    if (s.nhap.indexOf(bai) < 0) {
      var ks = []; try { for (var i = 0; i < localStorage.length; i++) ks.push(localStorage.key(i)); } catch (e) {}
      ks.forEach(function (k) {
        var t = /^toan-(\d+)-c(\d+)$/.exec(k), a = /^tieng-anh-(\d+)-(unit|on-tap)-\d+$/.exec(k);
        if (a && +a[1] === +l) quet((doc(k) || {}).sai, function (id, lan) { them("a:" + id, lan); });
        if (t && +t[1] === +l) quet((doc(k) || {}).sai, function (id, lan) { them("t:" + O.khoaToan(t[2], id), lan); });
      });
      s.nhap.push(bai);
    }
    if (s.nhap.indexOf(tro) < 0) { var dau = "L" + l + ":"; quet((choi().ds[n] || {}).sai, function (id, lan) { if (id.indexOf(dau) === 0) them("a:" + id.slice(dau.length), lan); }); s.nhap.push(tro); }
    ghi(s);
  };
  /* dạng câu ở bài ôn gộp đã mang sẵn số chủ đề ("3.lien") */
  O.khoaToan = function (c, id) { return id.indexOf(".") > 0 ? id : c + "." + id; };

  /* các câu tới hẹn: câu đang ôn dở đi trước, rồi tới câu sai nhiều; xen kẽ hai môn */
  O.denHen = function (l) {
    var x = O.lay(l), n = O.ngay(), ds = Object.keys(x.c).filter(function (k) { return x.c[k][1] <= n; }).sort(function (a, b) { a = x.c[a]; b = x.c[b]; return (b[0] > 0) - (a[0] > 0) || (a[0] ? a[1] - b[1] : 0) || b[2] - a[2]; });
    var a = ds.filter(function (k) { return k[0] === "a"; }), t = ds.filter(function (k) { return k[0] === "t"; }), r = [];
    while (a.length || t.length) { if (a.length) r.push(a.shift()); if (t.length) r.push(t.shift()); }
    return r;
  };
  /* moMoi: chưa ôn lần nào, sổ có thể còn câu cũ mà bài không còn (trang ôn mới lọc được) nên đừng nêu con số */
  O.dem = function (l) {
    var x = O.lay(l), n = O.ngay(), ks = Object.keys(x.c), sau = ks.map(function (k) { return x.c[k][1]; }).filter(function (d) { return d > n; }).sort(function (a, b) { return a - b; });
    return { so: ks.length, den: ks.length - sau.length, nho: Object.keys(x.nho).length, xong: x.xong === n, moMoi: !Object.keys(x.nk).length, sau: sau.length ? sau[0] - n : 0 };
  };

  /* ghi kết quả. dau: lần hỏi đầu trong lượt. Trả về {nho: vừa nhớ chắc, hen: số ngày tới lần sau} */
  O.cham = function (l, k, ok, dau) {
    return sua(l, function (x) {
      var n = O.ngay(), c = x.c[k] || [0, n, 1], g = x.nk[n] = x.nk[n] || [0, 0];
      if (dau) { g[0]++; if (ok) g[1]++; Object.keys(x.nk).forEach(function (d) { if (d < n - 60) delete x.nk[d]; }); }
      if (!ok) { x.c[k] = [0, n + 1, c[2] + (dau ? 1 : 0)]; return { hen: 1 }; }
      if (!dau) { x.c[k] = [0, n + 1, c[2]]; return { hen: 1 }; }        /* làm lại đúng ngay sau khi sai: mai vẫn hỏi từ đầu */
      if (c[0] >= O.HEN.length) { delete x.c[k]; x.nho[k] = n; return { nho: true }; }
      x.c[k] = [c[0] + 1, n + O.HEN[c[0]], c[2]]; return { hen: O.HEN[c[0]] };
    });
  };
  O.bo = function (l, ks) { if (ks.length) sua(l, function (x) { ks.forEach(function (k) { delete x.c[k]; delete x.nho[k]; }); }); };   /* câu không còn trong bài */
  O.xong = function (l) { sua(l, function (x) { x.xong = O.ngay(); }); };
  /* mỗi ngày thú được một cái bánh khi bé ôn xong */
  O.conBanh = function (l) { var x = O.lay(l), n = O.ngay(); return x.xong === n && x.qua !== n; };
  O.nhanBanh = function (l) { sua(l, function (x) { x.qua = O.ngay(); }); };
  return O;
})();

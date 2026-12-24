/* Đóng vai – cách viết lời thoại gọn, dùng ở lop-N/noi-dung.js. DOAN({ma, ten, vi, bt, mau, ta, canh, vai: [2 vai từ VAI(...)], vat: {số thứ tự câu: đồ vật hoặc hàm(c)}, loi: `…`})
   Mỗi dòng của loi:   vai | lời | nghĩa | mẹo nói | gợi ý (gợi ý chỉ cần từ lớp 6)
     câu bé tự chọn:   vai ?tên | mẹo nói            rồi các dòng   - mã | lời | nghĩa | gợi ý | hình (nếu có)
     câu theo lựa chọn trước:   vai =tên | mẹo nói   rồi các dòng   - mã | lời | nghĩa | gợi ý
   Số thứ tự câu trong vat tính từ 0; vat giữ nguyên tới khi câu sau đổi. */
(function (K) {
  window.DONGVAI = [];
  var ao = { Nam: ["betrai", "#3f8fd8"], Linh: ["begai", "#8b6bc9"], An: ["doitruong", "#2f9e77"], Mai: ["begai", "#e0694f"] };
  /* VAI(tên, hình): người có tên trong bảng ao thì vẽ thêm vai áo. Đứng trái hay phải do thứ tự trong vai: [...] */
  window.VAI = function (ten, hinh, quay) { var a = ao[ten]; return { ten: ten, hinh: a ? K.nguoi(a[0], a[1]) : hinh, anh: a ? a[0] : hinh, quay: quay }; };
  window.DOAN = function (S) {
    var o = [], cat = function (d) { return d.split("|").map(function (x) { return x.trim(); }); };
    S.loi.trim().split("\n").forEach(function (d) {
      var p; d = d.trim(); if (!d) return;
      if (d[0] === "-") { p = cat(d.slice(1)); o[o.length - 1].ds.push({ k: p[0], t: p[1], n: p[2], gy: p[3], hinh: p[4] }); return; }
      p = cat(d); var m = /^([01])\s*(?:([?=])(\w+))?$/.exec(p[0]); if (!m) throw new Error("Dòng hỏng: " + d);
      o.push(m[2] ? { v: +m[1], kieu: m[2], khoa: m[3], m: p[1], ds: [] } : { v: +m[1], t: p[1], n: p[2], m: p[3], gy: p[4] });
    });
    S.loi = o.map(function (l, i) {
      var r = { v: l.v, m: l.m }, theo = function (x) { return function (c) { return l.ds.filter(function (y) { return y.k === c[l.khoa]; })[0][x]; }; };
      if (l.kieu === "?") { r.khoa = l.khoa; r.lua = l.ds; } else if (l.kieu) { r.t = theo("t"); r.n = theo("n"); r.gy = theo("gy"); } else { r.t = l.t; r.n = l.n; r.gy = l.gy; }
      if (S.vat && S.vat[i]) r.vat = S.vat[i];
      return r;
    });
    S.vai = S.vai.map(function (v, i) { v.dat = [i ? 262 : 16, 166, 122, v.quay && v.quay[i] ? { lat: true } : {}]; return v; });
    window.DONGVAI.push(S);
  };
})(window.CANH);

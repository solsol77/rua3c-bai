/* Đọc bảng từ của một chủ đề thành window.BAI. Mỗi dòng:
   từ | phiên âm | nghĩa | kiểu | hình | câu có {từ} | nghĩa câu | 2 từ gây nhiễu
   kiểu: a = This is a/an…, s = These are…, 0 = This is…, - = câu riêng ghi ở phần thêm
         ~I can~Tớ biết = câu "I can <từ>." / "Tớ biết <nghĩa>."
   hình ghi "clock*3" = vẽ 3 cái.
   dấu * trước câu = hiện hình kèm câu điền từ. Dòng "# mã | tên nhóm" mở nhóm mới.
   thêm[từ] = {dung, dungvi, sai: câu Đúng/Sai riêng; tranh: từ không đưa ra cùng; doi: chỉ dùng các từ này làm phương án sai; loai: dạng bài được dùng} 
   np (Movers) = bảng ngữ pháp. "# tên | giải thích ngắn" mở mục, rồi mỗi dòng: câu có {đáp án} | nghĩa | 2 đáp án sai | lời giải thích riêng (tùy chọn). Mục tên "Từ hay dùng" là từ vựng không có hình. Hai câu đầu của mục làm ví dụ ở thẻ. */
window.taoBai = function (ma, bang, them, np, bo) {
  them = them || {};
  var nhom = [], tu = [], g;
  bang.trim().split("\n").forEach(function (d) {
    d = d.trim(); if (!d) return;
    if (d[0] === "#") { var n = d.slice(1).split("|"); g = ma + "-" + n[0].trim(); nhom.push([g, n[1].trim()]); return; }
    var c = d.split("|").map(function (x) { return x.trim(); }), t = them[c[0]] || {}, k = c[3], w = c[0], vi = c[2], n = k[0] === "~" && k.slice(1).split("~");
    var dung = t.dung || (n ? n[0] + " " : k[0] === "a" ? "This is " + (/^[aeiou]/i.test(w) ? "an " : "a ") : k === "s" ? "These are " : "This is ") + w + ".";
    tu.push({ w: w, ipa: c[1], vi: vi, g: g, pic: /\*/.test(c[4]) ? { h: c[4].split("*")[0], n: +c[4].split("*")[1] } : { h: c[4] }, cohinh: c[5][0] === "*", cau: c[5].replace(/^\*/, ""), cauvi: c[6], nhieu: c[7].split(",").map(function (x) { return x.trim(); }),
      dung: dung, dungvi: t.dungvi || (n ? n[1] : "Đây là") + " " + vi + ".", sai: function (x) { return t.sai || x.dung; }, tranh: t.tranh || [], doi: t.doi, loai: t.loai });
  });
  var bai = { ma: ma, nhom: nhom, tu: tu, bo: bo, np: [], npmuc: [] }, m;
  (np || "").trim().split("\n").forEach(function (d) {
    d = d.trim(); if (!d) return;
    var c = d.replace(/^#/, "").split("|").map(function (x) { return x.trim(); });
    if (d[0] === "#") { bai.npmuc.push(m = { ten: c[0], ghi: c[1], vd: [], tv: /^Từ hay dùng/.test(c[0]) }); return; }
    if (m.vd.length < 2) m.vd.push([c[0].replace(/[{}]/g, ""), c[1]]);
    bai.np.push({ id: ma + "-np" + bai.np.length, np: true, w: /\{(.+?)\}/.exec(c[0])[1], g: "np", cau: c[0], cauvi: c[1], nhieu: c[2].split(",").map(function (x) { return x.trim(); }), loai: ["dien"], tv: m.tv, ghi: c[3] || m.ten + ": " + m.ghi });
  });
  (window.CAC_BAI = window.CAC_BAI || []).push(bai);
  window.BAI = bai;
};
/* Bộ theo sách giáo khoa (tieng-anh-1, tieng-anh-2…): mỗi bài ôn gồm `on` unit (mặc định 4; lớp 3 là 5).
   Gọi sau khi đã taoBai đủ các unit; chung = {so, xepMax, be} (xem app.js), thêm on nếu khác 4. Trang gọi baiUnit(n) hoặc baiOn(n). */
window.boUnit = function (bo, chung) {
  var m = chung.on || 4;
  var gop = function (a, k) { return [].concat.apply([], a.map(function (b) { return b[k]; })); };
  /* từ học lại ở unit sau (vd teacher) chỉ giữ một thẻ: thẻ của unit sau */
  var motthe = function (a) { return a.filter(function (x, i) { return !a.slice(i + 1).some(function (y) { return y.w === x.w; }); }); };
  var dat = function (b, kho) { Object.keys(chung).forEach(function (k) { b[k] = chung[k]; }); b.kho = kho; window.BAI = b; };
  window.baiUnit = function (n) { dat(CAC_BAI[n - 1], motthe(gop(CAC_BAI.slice(0, Math.max(n, 4)), "tu"))); };
  window.baiOn = function (n) { var a = CAC_BAI.slice(n * m - m, n * m), tu = motthe(gop(a, "tu")); dat({ ma: "on-tap-" + n, bo: bo, chiLuyen: true, nhom: [], tu: tu, np: gop(a, "np") }, tu); };
};

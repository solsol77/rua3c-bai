/* Khung truyện phá án Toán lớp 7–12. Công thức viết trong $…$ (toan/khuon.js).
   VUAN.so / VUAN.chon tạo câu hỏi; VUAN.hinh vẽ hình; VUAN.lam(c) dựng cả truyện theo khung:
     mở đầu có một câu → sảnh chọn 1 trong 4 manh mối (đủ 2 thì được kết luận) → chọn người → đuổi theo (c.sau) → ngã rẽ cuối → kết.
   c = { ma, ten, bt, mau, ta, bia, dau: [ô], hoi, canhSanh: hàm vẽ, thamtu (mặc định "thamtu"),
         manh: [{chu, ghi, tranh: [ô], hoi, ke: [ô]}] × 4, ketLuan: [ô], hoiAi, ai: [{chu, oan: [ô]} | {chu, dung: 1}],
         sau: [{tranh, hoi}], cuoi: [ô], hoiCuoi, voi: chữ nút về vội, sua: chữ nút làm trọn, ketVoi: [ô], suaTranh: [ô], suaHoi, ketKhep: [ô], ketHoso: [ô],
         ket: {khep, hoso, voi, oan}: mỗi mục [biểu tượng, tên], goiVoi: gợi ý tìm cái kết về vội } */
window.VUAN = (function (A, K) {
  var V = { ng: A.ng, mot: A.mot, tron: A.tron, so1: A.so, K: K }, M = A.M;
  var goi = function (f) { return typeof f === "function" ? f() : f; };
  V.so = function (viec, de, so, goiy, giai, sai, them) { return Object.assign({ viec: M(viec), de: M(de), so: so, am: true, dai: !/\$/.test(de), goiy: M(goiy), giai: M(giai), sai: sai }, them || {}); };
  /* đáp án đúng là dap; nhieu: các đáp án sai (tự bỏ bản trùng) */
  V.chon = function (viec, de, dap, nhieu, goiy, giai, sai, them) {
    var ds = [dap].concat(A.sai(dap, nhieu)); return Object.assign({ viec: M(viec), de: de && M(de), dai: !/\$/.test(de), dap: "0", ds: ds.map(function (x, i) { return { v: String(i), chu: M(x), ten: A.chu(M(x)) }; }), goiy: M(goiy), giai: M(giai), sai: sai }, them || {});
  };
  /* net: [[đường SVG, lớp]], chu: [[x, y, chữ]] trong khung 200 × 120 */
  V.hinh = function (net, chu) { return '<svg class="hinhve" viewBox="0 0 200 124" aria-hidden="true">' + net.map(function (n) { return n[0][0] === "M" ? '<path d="' + n[0] + '" class="' + (n[1] || "") + '"/>' : '<circle cx="' + n[0].split(" ")[0] + '" cy="' + n[0].split(" ")[1] + '" r="' + n[0].split(" ")[2] + '"/>'; }).join("") + chu.map(function (c) { return '<text x="' + c[0] + '" y="' + c[1] + '">' + c[2] + "</text>"; }).join("") + "</svg>"; };
  V.lam = function (c) {
    var N = {}, manh = {}, tt = c.thamtu || "thamtu";
    N.dau = { tranh: c.dau, hoi: c.hoi, toi: "sanh" };
    c.manh.forEach(function (m, i) {
      manh["m" + i] = m.ghi;
      N["m" + i] = { tranh: m.tranh, hoi: m.hoi, toi: "k" + i };
      N["k" + i] = { tranh: m.ke, manh: "m" + i, toi: "sanh" };
    });
    N.sanh = function (t) {
      var n = t.manh.length, con = c.manh.map(function (m, i) { return { chu: m.chu, toi: "m" + i, k: "m" + i }; }).filter(function (x) { return t.manh.indexOf(x.k) < 0; });
      if (n >= 2) con.push({ chu: "⚖️ Kết luận vụ án", nghia: n < 4 ? "Đã có " + n + "/4 manh mối" : "Đã đủ 4 manh mối", toi: "ketluan" });
      return { tranh: [K.o(c.canhSanh, "", [[tt, 125, 160, 140]], [["g", n === 0 ? "Bắt đầu điều tra từ đâu đây?" : n < 2 ? "Mới có một manh mối, chưa kết luận được. Đi đâu tiếp đây?" : n < 4 ? "Có " + n + " manh mối rồi. Tìm thêm hay kết luận luôn?" : "Đủ cả 4 manh mối. Đến lúc kết luận!", "", 90]])], hoiRe: "Bạn làm gì tiếp?", chon: con };
    };
    N.ketluan = { tranh: c.ketLuan, hoiRe: c.hoiAi, chon: c.ai.map(function (a, i) { return { chu: a.chu, toi: a.dung ? "s0" : "oan" + i }; }) };
    c.ai.forEach(function (a, i) { if (!a.dung) N["oan" + i] = { tranh: a.oan, ket: "oan" }; });
    c.sau.forEach(function (s, i) { N["s" + i] = { tranh: s.tranh, hoi: s.hoi, toi: i + 1 < c.sau.length ? "s" + (i + 1) : "cuoi" }; });
    N.cuoi = { tranh: c.cuoi, hoiRe: c.hoiCuoi, chon: [{ chu: c.voi, toi: "kVoi" }, { chu: c.sua, toi: "sua" }] };
    N.kVoi = { tranh: c.ketVoi, ket: "voi" };
    N.sua = { tranh: c.suaTranh, hoi: c.suaHoi, toi: "ve" };
    N.ve = function (t) { var du = t.manh.length >= 4; return { tranh: du ? c.ketHoso : c.ketKhep, ket: du ? "hoso" : "khep" }; };
    window.TRUYEN = window.TRUYEN || [];
    window.TRUYEN.push({ ma: c.ma, ten: c.ten, bt: c.bt, mau: c.mau, ta: c.ta, bia: c.bia, sao: [1, 3], dau: "dau", manh: manh, nut: N, ket: {
      khep: { bt: c.ket.khep[0], ten: c.ket.khep[1], goi: "Thử kết luận khi mới có 2 hoặc 3 manh mối, rồi chọn “" + c.sua.replace(/^\S+ /, "") + "”." },
      hoso: { bt: c.ket.hoso[0], ten: c.ket.hoso[1], goi: "Thử gom đủ cả 4 manh mối rồi mới kết luận xem sao." },
      voi: { bt: c.ket.voi[0], ten: c.ket.voi[1], sao: 2, goi: c.goiVoi },
      oan: { bt: c.ket.oan[0], ten: c.ket.oan[1], sao: 1, goi: "Thám tử nào cũng có lúc nghi nhầm người. Bạn đã thử chưa?" } } });
  };
  return V;
})(window.TOAN, window.CANH);

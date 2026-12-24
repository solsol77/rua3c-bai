/* Trò chơi Toán: dùng lõi tro-choi/ (sao, thực đơn, trò kinh điển), nội dung lấy từ toan/lop-N/cN.js.
   Nạp sau khuon.js, muc-luc.js, choi.js, bang.js, noi-cap.js, co-dien.js. Địa chỉ: tro-choi.html?c=2 */
(function (A, C) {
  var L = TOAN_LOP.lop, be = L < 6, c = +((/[?&]c=(\d+)/.exec(location.search) || [])[1] || 0), muc = TOAN_LOP.chuong[c - 1], $ = C.$, chu = L < 6 ? "chủ đề" : "chương";
  var tua = function (t, p) { $("tenbai").textContent = t; $("phubai").textContent = p; document.title = t + " – Trò chơi Toán lớp " + L; };
  C.coLoa = false;                         /* không có phần đọc tiếng */
  C.nhoSai = function () {};               /* số đổi mỗi lượt nên không ghi từng phép tính */
  C.ghiTu = function (w) { return w.noi ? "<b>" + C.esc(w.vi + " = " + w.w) + "</b>" : "<b>" + C.esc(w.vi) + "</b> → <b>" + C.esc(w.w) + "</b>"; };
  if (!muc || !muc.san) {
    window.TRO = { mon: "toan", goc: "../../", lop: L, kieu: be ? "be" : "lon", ma: "toan-" + L, tu: [], muc: {}, tro: [], chon: danhSach }; tua("Trò chơi Toán lớp " + L, "Chọn " + chu + " muốn chơi"); return C.mo();
  }
  A.nap(c, mo);

  function mo(B) {
    var T = { mon: "toan", goc: "../../", lop: L, kieu: be ? "be" : "lon", ma: "toan-" + L + "/c" + c, tu: [], muc: {}, nhanh: [], cap: [], doan: [], giay: be ? 60 : 90 };
    /* số mới cho mỗi lượt: mỗi dạng 2 câu, và bộ phép tính ↔ kết quả */
    T.moi = function () {
      var cau = function (ds, n, src) { var r = [], da = []; ds.forEach(function (d) { for (var i = 0; i < n; i++) { var q = A.tao(d, da); q.src = src; q.goc = d.id; q.cau = d.id + (q.hinh ? A.ng(1, 1e9) : q.de); r.push(q); } }); return r; };
      var thuong = B.dang.filter(function (d) { return !d.kho; }), dem = thuong.filter(function (d) { return !/(^|\.)buoc/.test(d.id); });
      T.muc.toan = cau(dem, 2, "bai").concat(cau(B.dang.filter(function (d) { return d.kho; }), 1, "them"));
      T.muc.buoc = cau(thuong.filter(function (d) { return /(^|\.)buoc/.test(d.id); }), 12, "bai"); T.muc.buoc.forEach(function (q) { q.goc = ""; });
      var co = {}; T.tu = A.tron(B.cap ? B.cap() : []).filter(function (x) { if (co[x[1]]) return false; co[x[1]] = 1; return true; }).map(function (x) { return { w: x[0], vi: x[1], dn: x[1], ipa: "", src: "bai", loai: x[2] || "", g: x[2] || "", noi: /^[−\d\s,()]+$/.test(x[0]) && /[-+−×·:]/.test(x[1]) && !/[a-zA-ZÀ-ỹ]/.test(x[1]) }; });
    };
    T.moi();
    T.giai = function (q) { var m = q.m; if (q.w) return [C.ghiTu(q.w), "", A.chu(C.ghiTu(q.w))]; return ["<b>" + A.dapChu(m) + "</b>", A.M(m.giai), A.chu(A.M(m.de)).slice(0, 70) + " → " + A.chu(A.dapChu(m))]; };
    T.loi = { ban: "Bắn đáp án của", dao: "Đào đáp án của", heo: "Heo thèm đáp án của", cat: "Cắt đáp án của", gach: "Đáp án này hợp với cột nào?", noi: "Nối hai ô đi với nhau", giay: "Đáp án nào đúng?", bn: "Không sao, đây là câu khó mà:" };
    T.duoi = '<a class="cu" href="./?c=' + c + '">📒 Ghi nhớ và phiếu 10 câu</a> <a class="cu" href="tro-choi.html">📚 Chọn ' + chu + " khác</a>";
    var veToan = function (q, xong) { $("san").querySelector(".viec").textContent = A.viec(q.m); A.ve(q.m, $("de"), $("tl"), xong); };
    C.DANG.toan = { viec: "", muc: true, ve: veToan }; C.DANG.buoc = { viec: "", muc: true, ve: veToan }; C.DANG.bancung.viec = "Bắn rơi 3 đáp án sai";
    T.tro = [{ ma: "tron", ten: "Chơi trộn 10 câu", bt: be ? "🎲" : "🎯", mau: be ? "#ffd84d" : "#ffc531", ta: "Đủ dạng trong " + chu + ", có câu bất ngờ", dang: ["toan"] },
      { ma: "heo", ten: "Heo ăn trái cây", bt: "🐷", mau: "#ffd0dc", ta: "Bụng heo hiện đề, cho heo ăn đúng trái mang đáp án", dau: "🕹️ Trò kinh điển" },
      { ma: "cattrai", ten: "Cắt trái cây", bt: "🍉", mau: "#ffc4cf", ta: "Vuốt tay cắt trái mang đáp án đúng" },
      { ma: "camap", ten: "Cá mập gõ số", bt: "🦈", mau: "#bfe3ff", ta: "Gõ đáp án trước khi cá mập bơi tới" },
      { ma: "bantrung", ten: "Bắn trứng", bt: "🥚", mau: "#ffe08a", ta: "Ngắm, bắn vỡ chùm trứng đúng đáp án" },
      { ma: "coc", ten: "Cóc bắn trứng", bt: "🐸", mau: "#c4e8b4", ta: "Chặn chuỗi trứng bò về hang" },
      { ma: "xepgach", ten: "Xếp gạch rơi", bt: "🧱", mau: "#ffc9a3", ta: "Đưa đáp án vào đúng cột" },
      { ma: "daovang", ten: "Đào vàng", bt: "⛏️", mau: "#ffd84d", ta: "Thả móc chộp cục vàng đúng đáp án" },
      { ma: "noicap", ten: "Nối cặp", bt: "🧩", mau: "#ffc9a3", ta: "Nối hai ô đi với nhau", dau: be ? "🎈 Tính nhanh" : "🧠 Thử tài tính nhanh" },
      { ma: "bancung", ten: "Bắn cung", bt: "🏹", mau: "#ffd9d2", ta: "Bắn rơi các đáp án sai", dang: ["bancung"] },
      { ma: "giay", ten: "Thử thách " + T.giay + " giây", bt: "⏱", mau: "#ff9d8a", ta: "Phá kỷ lục của chính mình" }];
    /* chương ít cặp phép tính ↔ kết quả: chỉ có lượt chơi trộn */
    var kq = {}; T.tu.forEach(function (x) { kq[x.w] = 1; });
    if (Object.keys(kq).length < 9) T.tro = T.tro.slice(0, 1);
    if (T.tu.filter(C.goSo).length < 8) T.tro = T.tro.filter(function (t) { return t.ma !== "camap"; });   /* đáp án không gõ được bằng phím số */
    if (T.muc.buoc.length) T.tro.push({ ma: "buocsai", ten: "Tìm bước sai", bt: "🔍", mau: "#d9b8ff", ta: "Bài giải có đúng một dòng sai", dang: ["buoc"] });
    window.TRO = T;  tua(muc.ten, "Trò chơi Toán lớp " + L); C.mo();
  }
  function danhSach() {
    var ky = C.p().ky;
    C.man('<div class="tros">' + TOAN_LOP.chuong.map(function (x, i) {
      if (!x.san) return ""; var n = 0; Object.keys(ky).forEach(function (k) { if (k.indexOf("toan-" + L + "/c" + (i + 1) + "/") === 0 && !/-kl$|noicap-/.test(k)) n += Math.min(ky[k], 3); });
      return '<a class="tro chinh" href="?c=' + (i + 1) + '"><span class="bt" style="background:var(--nhat)">' + x.bt + "</span><span><b>" + x.ten + "</b><small>" + (n ? "⭐ " + n : "Chưa chơi") + "</small></span></a>";
    }).join("") + '</div><p class="giua"><a class="cu" href="./">📒 Ghi nhớ và phiếu 10 câu</a> <a class="cu" href="../">Chọn lớp khác</a></p>');
  }
})(window.TOAN, window.CHOI);

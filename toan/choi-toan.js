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
      T.tu = thanhTu(B.cap ? B.cap() : [], "bai", []);
      khaiBang(T.tu);
    };
    /* cấp khó của bắn trứng, đào vàng: thêm phép tính của chương trước */
    var truoc = null;
    T.tuKho = function () { if (!truoc) return T.tu; var ds = T.tu.concat(thanhTu(truoc.cap(), "on", T.tu)); khaiBang(ds); return ds; };
    (function tim(n) { if (B.gop || n < 1) return; var x = TOAN_LOP.chuong[n - 1]; if (!x.san || x.gop) return tim(n - 1); A.nap(n, function (b) { if (b && b.cap) { truoc = b; T.coTruoc = true; } else tim(n - 1); }); })(c - 1);
    function thanhTu(cap, src, da) { var co = {}; da.forEach(function (w) { co[w.vi] = 1; }); return A.tron(cap).filter(function (x) { if (co[x[1]]) return false; co[x[1]] = 1; return true; }).map(function (x) { return { w: x[0], vi: x[1], dn: x[1], ipa: "", src: src, loai: x[2] || "", g: x[2] || "", noi: /^[−\d\s,()]+$/.test(x[0]) && /[-+−×·:]/.test(x[1]) && !/[a-zA-ZÀ-ỹ]/.test(x[1]) }; }); }
    var DV = { mm: ["d", 1], cm: ["d", 10], dm: ["d", 100], m: ["d", 1e3], km: ["d", 1e6], "cm²": ["s", 1], "dm²": ["s", 100], "m²": ["s", 1e4], ha: ["s", 1e8], "km²": ["s", 1e10], "cm³": ["v", 1], ml: ["v", 1], "dm³": ["v", 1e3], l: ["v", 1e3], "m³": ["v", 1e6], g: ["k", 1], kg: ["k", 1e3], "yến": ["k", 1e4], "tạ": ["k", 1e5], "tấn": ["k", 1e6], "giây": ["t", 1], "phút": ["t", 60], "giờ": ["t", 3600] };
    /* hai đáp án viết khác nhau mà bằng nhau (90 dm và 900 cm, 1/2 và 0,5) thì không được đứng chung một lượt */
    function giaTri(s) {
      var m = /^(−?)([\d\s]+)(?:,(\d+))?(?:\/(\d+))?\s*(%|\S*)$/.exec(s), v, u; if (!m) return ""; v = +(m[2].replace(/\s/g, "") + "." + (m[3] || 0)) / (m[4] || 1) * (m[1] ? -1 : 1);
      if (!m[5] || m[5] === "%") return "n" + (m[5] ? v / 100 : v).toFixed(6); u = DV[m[5]]; return u ? u[0] + (v * u[1]).toFixed(3) : "";
    }
    function khaiBang(ds) { var o = {}; ds.forEach(function (w) { var k = w.gt = giaTri(w.w); if (k) (o[k] = o[k] || []).push(w); }); Object.keys(o).forEach(function (k) { o[k].forEach(function (w) { w.tranh = o[k].map(function (x) { return x.w; }); }); }); }
    T.moi();
    T.giai = function (q) { var m = q.m; if (q.w) return [C.ghiTu(q.w), "", A.chu(C.ghiTu(q.w))]; return ["<b>" + A.dapChu(m) + "</b>", A.M(m.giai), A.chu(A.M(m.de)).slice(0, 70) + " → " + A.chu(A.dapChu(m))]; };
    T.loi = { ban: "Bắn đáp án của", dao: "Đào đáp án của", heo: "Heo thèm đáp án của", cat: "Cắt đáp án của", hung: "Hứng đáp án của", gach: "Đáp án này hợp với cột nào?", noi: "Nối hai ô đi với nhau", giay: "Đáp án nào đúng?", bn: "Không sao, đây là câu khó mà:" };
    T.duoi = '<a class="cu" href="./?c=' + c + '">📒 Ghi nhớ và phiếu 10 câu</a> <a class="cu" href="tro-choi.html">📚 Chọn ' + chu + " khác</a>";
    var veToan = function (q, xong) { $("san").querySelector(".viec").textContent = A.viec(q.m); A.ve(q.m, $("de"), $("tl"), function (ok) { if (!ok && window.ON && q.m.src !== "them") ON.sai("t", L, ON.khoaToan(c, q.m.d.id)); xong(ok); }); };
    C.DANG.toan = { viec: "", muc: true, ve: veToan }; C.DANG.buoc = { viec: "", muc: true, ve: veToan }; C.DANG.bancung.viec = "Bắn rơi 3 đáp án sai";
    T.tro = [{ ma: "tron", ten: "Chơi trộn 10 câu", bt: be ? "🎲" : "🎯", mau: be ? "#ffd84d" : "#ffc531", ta: "Đủ dạng trong " + chu + ", có câu bất ngờ", dang: ["toan"] },
      { ma: "heo", ten: "Heo ăn trái cây", bt: "🐷", mau: "#ffd0dc", ta: "Bụng heo hiện đề, cho heo ăn đúng trái mang đáp án", dau: "🕹️ Trò kinh điển" },
      { ma: "cattrai", ten: "Cắt trái cây", bt: "🍉", mau: "#ffc4cf", ta: "Cắt các đáp án sai, chừa đáp án đúng" },
      { ma: "hungtrung", ten: "Hứng trứng", bt: "🐔", mau: "#ffe7b0", ta: "Gà đẻ trứng, đưa rổ hứng đáp án đúng" },
      { ma: "bansung", ten: "Súng giác hút", bt: "🔫", mau: "#ffd3b0", ta: "Bắn dính con mang đáp án đúng, coi chừng chủ nhà" },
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
    if (Object.keys(kq).length < 9) {
      var cat = T.tro.filter(function (t) { return ["cattrai", "hungtrung", "bansung"].indexOf(t.ma) >= 0; }); T.tro = T.tro.slice(0, 1);
      if (cauCat().length > 5) { cat[0].dau = "🕹️ Trò kinh điển"; T.tro = T.tro.concat(cat); var chuaHoi = []; T.cauCat = function () { if (!chuaHoi.length) { T.moi(); chuaHoi = A.tron(cauCat()); } return chuaHoi.pop(); }; }
    }
    /* câu hỏi cho trò cắt trái cây, hứng trứng và súng giác hút: câu chọn đáp án có từ 2 đáp án sai, hoặc câu điền số tự nhiên */
    function cauCat() {
      return T.muc.toan.map(function (q) {
        var ch = function (t) { return A.chu(A.M(String(t))); }, sai = q.k === "chon" ? (q.nhieu || q.ds || []).filter(function (t) { return t !== q.dap; }) : null;
        if (q.k !== "chon" && q.k !== "so") return null; if (sai ? sai.length < 2 || sai.concat(q.dap).some(function (t) { return /\\f/.test(t) || ch(t).length > 26; }) : !/^\d+$/.test(q.dap)) return null;
        return { de: A.M(q.de), chu: ch(q.de), hinh: q.hinh, dap: sai ? ch(q.dap) : A.so(q.dap), sai: sai && sai.map(ch) };
      }).filter(Boolean);
    }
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

/* Ghép nội dung một lớp thành window.TRO rồi mở trò chơi. Nạp sau starters/bai.js, noi-dung.js, choi-noi-dung.js, cap-tu.js, choi.js, bang.js, noi-cap.js.
   Địa chỉ: tro-choi.html?u=10 = unit 10; ?on=2 = bài ôn 2; không ghi gì = danh sách unit. */
(function () {
  var N = window.CHOI_ND, L = N.lop, be = L < 6, goc = "tieng-anh-" + L + "/", so = CAC_BAI.length, hoi = function (k) { var m = new RegExp("[?&]" + k + "=(\\d+)").exec(location.search); return m ? +m[1] : 0; };
  var u = hoi("u"), on = hoi("on"), soOn = Math.floor(so / N.on), chung = { lop: L, kieu: be ? "be" : "lon", tu: [], muc: {}, tro: [], nhanh: [], doan: [], xepMax: L === 1 ? 6 : L === 2 ? 8 : 10, giay: L > 9 ? 90 : 60 };
  var dat = function (t, p) { document.getElementById("tenbai").textContent = t; document.getElementById("phubai").textContent = p; document.title = t + " – Trò chơi Tiếng Anh lớp " + L; };
  if (!(u >= 1 && u <= so) && !(on >= 1 && on <= soOn)) {
    chung.ma = "tieng-anh-" + L; chung.chon = danhSach; window.TRO = chung; dat("Trò chơi Tiếng Anh lớp " + L, "Chọn unit em muốn chơi"); if (!be) document.getElementById("phubai").textContent = "Chọn unit để chơi"; return CHOI.mo();
  }

  /* các unit đang học và các unit đã qua */
  var tu0 = on ? (on - 1) * N.on : u - 1, den = on ? on * N.on : u, nguon = function (i) { return i >= tu0 && i < den ? "bai" : i < tu0 ? "on" : ""; }, id = on ? "on-tap-" + on : "unit-" + u;
  chung.ma = goc + id; chung.phieu = id + ".html";
  if (on) dat("Ôn tập " + on, "Tiếng Anh lớp " + L + ", Unit " + (tu0 + 1) + " đến " + den); else dat(N.ten[u - 1], "Tiếng Anh lớp " + L);

  /* câu có hai chỗ trống thì chỉ hỏi chỗ đầu */
  CAC_BAI.forEach(function (b) { b.np.concat(b.tu).forEach(function (x) { var k = 0; x.cau = x.cau.replace(/\{(.+?)\}/g, function (a, c) { return k++ ? c : a; }); }); });

  /* từ: nguồn "bai" trước để từ học lại không bị tính là từ ôn */
  var lan = {}, co = {}; (N.lan || []).forEach(function (a) { a.forEach(function (w) { lan[w] = (lan[w] || []).concat(a.filter(function (x) { return x !== w; })); }); });
  var them = function (o) {
    var k = o.w.toLowerCase(); if (co[k]) return; co[k] = 1;
    o.ch = k.replace(/[^a-z]/g, ""); if (/\d/.test(k)) o.ch = ""; o.tranh = (o.tranh || []).concat(lan[o.w] || []);
    var s = o.hinh.split("*"); o.h = s[0]; if (s[1]) o.n = +s[1]; if (!o.h) delete o.h;
    if (L > 9 && o.cau0) { var c = CHOI.esc(o.cau0); if (/\{.+?\}/.test(c)) o.canh = c.replace(/\{(.+?)\}/, "<b class=\"dam\">$1</b>"); }
    chung.tu.push(o);
  };
  var tuBai = function (s) {
    CAC_BAI.forEach(function (b, i) { if (nguon(i) === s) b.tu.forEach(function (x) { var d = be ? null : N.dn[x.w] || []; them({ w: x.w, ipa: x.ipa, vi: x.vi, src: s, g: x.g, hinh: "hinh/" + x.pic.h + ".svg" + (x.pic.n ? "*" + x.pic.n : ""), cau0: x.cau, cau: x.cau.replace(/[{}]/g, ""), cauvi: x.cauvi, tranh: x.tranh, doi: x.doi, dn: d ? d[1] : "", loai: d ? d[0] : "" }); }); });
  };
  tuBai("bai"); tuBai("on");
  N.them.forEach(function (a, i) {
    if (nguon(i) !== "bai") return;
    a.forEach(function (x) { if (be) them({ w: x[0], ipa: x[1], vi: x[2], hinh: x[3], cau: x[4], cauvi: x[5], src: "them", g: "them" }); else them({ w: x[0], loai: x[1], dn: x[2], ipa: x[3], vi: x[4], cau0: x[5], cau: x[5].replace(/[{}]/g, ""), cauvi: x[6], hinh: "", src: "them", g: "them", nhieu: x[7] }); });
  });

  var M = chung.muc, ngau = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  if (be) {
    M.xepcau = []; M.tuthua = []; M.khacnhom = [];
    N.xepcau.forEach(function (x) { var s = nguon(x[0] - 1); if (s) M.xepcau.push({ src: s, cau: x[1], vi: x[2] }); });
    N.tuthua.forEach(function (x) { var s = nguon(x[0] - 1); if (s) M.tuthua.push({ src: s, cau: x[1].replace(/[\[\]]/g, ""), thua: /\[(.+)\]/.exec(x[1])[1], vi: x[2] }); });
    if (L > 2) khacNhom();
  } else {
    M.dien = []; M.loi = []; M.cum = []; M.ho = [];
    CAC_BAI.forEach(function (b, i) {
      var s = nguon(i); if (!s) return;
      b.np.forEach(function (x) {
        M.dien.push({ src: s, goc: x.id, cau: x.cau, vi: x.cauvi, nhieu: x.nhieu, ghi: x.tv ? "" : x.ghi });
        if (x.tv) return;
        var l = cauLoi(x); if (l) { l.src = s; l.goc = x.id; M.loi.push(l); }
        if (x.cau.length <= 62) chung.nhanh.push([x.cau.replace(/\{.+?\}/, "___"), x.w].concat(x.nhieu));
      });
      b.tu.forEach(function (x) { if (/\{/.test(x.cau) && x.nhieu.length > 1) M.dien.push({ src: s, goc: "w" + x.w, cau: x.cau, vi: x.cauvi, nhieu: x.nhieu.slice(0, 2) }); });
    });
    chung.tu.forEach(function (x) { if (x.src === "them") M.dien.push({ src: "them", bn: x.w, cau: x.cau0, vi: x.cauvi, nhieu: x.nhieu, ghi: x.w + " = " + x.vi, goiy: x.dn }); });
    [["cum", N.cum], ["ho", N.ho]].forEach(function (y) { y[1].forEach(function (x) { var s = nguon(x[0] - 1); if (s) M[y[0]].push({ src: s, cau: x[1], vi: x[2], nhieu: x[3], ghi: x[4] }); }); });
    N.doan.forEach(function (x) { var s = nguon(x[0] - 1); if (s) chung.doan.push({ src: s, ten: x[1], van: x[2], vi: x[3], thua: x[4] }); });
  }

  /* thay đáp án bằng một từ sai rồi cắt câu thành các đoạn 1–3 từ */
  function cauLoi(x) {
    var m = /^(.*?)(\S*)\{(.+?)\}(\S*)(.*)$/.exec(x.cau), sai = ngau(x.nhieu), d = [], cat = function (s) { var a = s.trim().split(/\s+/).filter(Boolean); while (a.length) { var n = 1 + Math.floor(Math.random() * 3); if (a.length - n === 1 && n < 3) n++; d.push(a.splice(0, n).join(" ")); } };
    if (!m) return null; cat(m[1]); var k = d.length; d.push(m[2] + sai + m[4]); cat(m[5]);
    return d.length < 3 ? null : { doan: d, sai: k, dung: m[2] + m[3] + m[4], nghia: x.cauvi, vi: x.ghi };
  }
  function khacNhom() {
    var ten = Object.keys(N.nhom), nh = {}, CAM = "đồ chơi/môn thể thao đồ chơi/phương tiện đi lại đồ chơi/nhạc cụ môn học/quốc tịch mùa trong năm/thời tiết mùa trong năm/tháng trong năm nghề nghiệp/người trong gia đình phòng trong nhà/phòng ở trường nước/thành phố con vật/đồ ăn hoặc đồ uống đồ dùng học tập/đồ đạc trong nhà";
    ten.forEach(function (t) { N.nhom[t].forEach(function (w) { nh[w] = t; }); });
    ["bai", "on"].forEach(function (s) {
      var kho = chung.tu.filter(function (x) { return nh[x.w] && (s === "bai" ? x.src !== "them" : x.src === "on"); });
      for (var i = 0; i < 60 && M.khacnhom.filter(function (y) { return y.src === s; }).length < 6; i++) {
        var t = ngau(ten), a = CHOI.tron(kho.filter(function (x) { return nh[x.w] === t; })), le = ngau(kho); if (a.length < 3 || !le || nh[le.w] === t || CAM.indexOf(t + "/" + nh[le.w]) >= 0 || CAM.indexOf(nh[le.w] + "/" + t) >= 0) continue;
        a.sort(function (x, y) { return (x.src === s ? 0 : 1) - (y.src === s ? 0 : 1); }); a = a.slice(0, 3);
        if (s === "bai" && le.src !== "bai" && a[0].src !== "bai") continue;
        var bo = a.map(function (x) { return x.w; }).concat(le.w), k = bo.join();
        if (M.khacnhom.some(function (y) { return y.k === k; })) continue;
        M.khacnhom.push({ src: s, k: k, goc: "nhom" + t, tu: bo, vi: le.w + " (" + le.vi + ") là " + nh[le.w] + ", ba từ kia là " + t + ".", goiy: "Ba từ là " + t });
      }
    });
  }

  /* cặp đồng nghĩa, trái nghĩa hợp với lớp */
  var muc = L < 3 ? [1] : L < 6 ? [2] : L < 8 ? [3] : L < 10 ? [3, 4] : [4, 5];
  chung.cap = CAP_TU.map(function (g, i) { return g.concat(i); }).filter(function (g) { return muc.indexOf(g[0]) >= 0; });

  var T = {
    noicap: { ma: "noicap", ten: "Nối cặp từ", bt: "🧩", mau: "#ffc9a3", ta: be ? "Dọn sạch bảng bằng các đường nối" : "Đồng nghĩa, trái nghĩa trên bảng nối ô" },
    bong: { ma: "bongbong", ten: L < 3 ? "Bong bóng trái nghĩa" : "Săn bong bóng", bt: "🫧", mau: "#bfe9ff", ta: L < 3 ? "Bấm từ trái nghĩa trước khi bay mất" : "Đồng nghĩa hay trái nghĩa? Bấm thật nhanh" },
    cung: { ma: "bancung", ten: "Bắn cung", bt: "🏹", mau: "#ffd9d2", ta: "Bắn rơi các từ sai", dang: ["bancung"] },
    the: { ma: "latthe", ten: "Lật thẻ", bt: "🃏", mau: "#e2dcff", ta: "Tìm cặp hình và từ" },
    tim: { ma: "timtu", ten: "Tìm từ", bt: "🔎", mau: "#cdeefd", ta: "Từ trốn trong bảng chữ" },
    giay: { ma: "giay", ten: "Thử thách " + chung.giay + " giây", bt: "⏱", mau: "#ff9d8a", ta: "Phá kỷ lục của chính mình" },
    doantu: { ma: "doantu", ten: "Đoán từ bí ẩn", bt: "🕵️", mau: "#8fd3c1", ta: "6 lượt để tìm ra từ" },
    ochu: { ma: "ochu", ten: "Ô chữ nhỏ", bt: "✏️", mau: "#a9c4ff", ta: "Đọc định nghĩa, điền từ cắt nhau" },
    loi: { ma: "timloi", ten: "Tìm lỗi sai", bt: "🔍", mau: "#d9b8ff", ta: "Mỗi câu có đúng một chỗ sai", dang: ["loi"] },
    ghep: { ma: "ghep", ten: "Ghép định nghĩa", bt: "🔗", mau: "#ffd0e4", ta: "Nối 6 từ với nghĩa tiếng Anh" }
  };
  var tron = function (dang, ta) { return { ma: "tron", ten: "Chơi trộn 10 câu", bt: be ? "🎲" : "🎯", mau: be ? "#ffd84d" : "#ffc531", ta: ta, dang: dang }; };
  chung.tro = L < 3 ? [tron(["bancung", "nghe", "xepchu", "nhin"], "Mỗi câu một kiểu, có câu bất ngờ"), T.noicap, T.cung, T.the, T.bong,
      { ma: "toatau", ten: "Toa tàu chữ cái", bt: "🚂", mau: "#d3f3dc", ta: "Nối toa tàu thành từ", dang: ["xepchu"] }, { ma: "nghehinh", ten: "Nghe chọn hình", bt: "👂", mau: "#ffe3c2", ta: "Nghe rồi bấm hình đúng", dang: ["nghe"] }]
    : L < 6 ? [tron(["bancung", "nghe", "xepchu", "chuthua", "tuthua", "xepcau", "khacnhom"], "Mỗi câu một kiểu, có câu bất ngờ"), T.noicap, T.bong, T.cung, T.the, T.tim,
      { ma: "xep", ten: "Xếp chữ, xếp câu", bt: "🚂", mau: "#d3f3dc", ta: "Nối toa tàu cho đúng", dang: ["xepchu", "xepcau"] }, { ma: "bothua", ten: "Bỏ phần thừa", bt: "✂️", mau: "#ffe3c2", ta: "Tìm chữ hoặc từ thừa", dang: ["chuthua", "tuthua"] }]
    : L < 10 ? [tron(["dn", "dien", "loi"], "Định nghĩa, điền từ, tìm lỗi và một câu bất ngờ"), T.noicap, T.bong, T.giay, T.doantu, T.ochu, T.loi, T.ghep]
    : [tron(["dn", "dien", "loi", "cum", "ho", "canh"], "Định nghĩa, cụm từ, họ từ, tìm lỗi và câu bất ngờ"), T.noicap, T.bong, T.giay, { ma: "cumtu", ten: "Cụm từ, họ từ", bt: "🧲", mau: "#ffe08a", ta: "Từ nào đi với từ nào, dạng nào đúng", dang: ["cum", "ho", "canh"] },
      { ma: "doan", ten: "Điền đoạn văn", bt: "📄", mau: "#c4e8b4", ta: "Đoạn ngắn có 4 chỗ trống" }, T.doantu, T.ochu, T.loi, T.ghep];
  /* các trò kinh điển đứng ngay sau trò trộn */
  var KD = [["heo", "Heo ăn trái cây", "🐷", "#ffd0dc", "Bụng heo hiện gì, cho heo ăn đúng món đó"], ["cattrai", "Cắt trái cây", "🍉", "#ffc4cf", "Vuốt tay cắt đúng trái đang rơi"], ["hungtrung", "Hứng trứng", "🐔", "#ffe7b0", "Gà đẻ trứng, đưa rổ hứng quả đúng"], ["bansung", "Súng giác hút", "🔫", "#ffd3b0", "Bắn dính con đúng, coi chừng chủ nhà"], ["camap", "Cá mập gõ chữ", "🦈", "#bfe3ff", "Gõ đúng từ trước khi cá mập bơi tới"], ["bantrung", "Bắn trứng", "🥚", "#ffe08a", "Ngắm, bắn vỡ chùm trứng đúng từ"], ["coc", "Cóc bắn trứng", "🐸", "#c4e8b4", "Chặn chuỗi trứng bò về hang"], ["xepgach", "Xếp gạch rơi", "🧱", "#ffc9a3", "Đưa gạch vào đúng cột kẻo chồng cao"], ["daovang", "Đào vàng", "⛏️", "#ffd84d", "Thả móc chộp cục vàng đúng từ"], ["ran", "Rắn ăn chữ", "🐍", "#d3f3dc", "Ăn từng chữ cái để ghép thành từ"]].map(function (x) { return { ma: x[0], ten: x[1], bt: x[2], mau: x[3], ta: x[4] }; });
  KD[0].dau = "🕹️ Trò kinh điển"; chung.tro[1].dau = be ? "🎈 Chơi với từ" : "🧠 Thử tài từ vựng"; chung.tro.splice.apply(chung.tro, [1, 0].concat(KD));
  window.TRO = chung; CHOI.mo();

  function danhSach() {
    var C = CHOI, ky = C.p().ky, sao = function (ma) { var t = 0; Object.keys(ky).forEach(function (k) { if (k.indexOf(goc + ma + "/") === 0 && !/-kl$|noicap-/.test(k)) t += Math.min(ky[k], 3); }); return t; };
    var the = function (h, bt, ten, ma) { var n = sao(ma); return '<a class="tro un" href="' + h + '"><span class="bt">' + bt + "</span><span><b>" + C.esc(ten) + '</b><small class="' + (n ? "co" : "") + '">' + (n ? "⭐ " + n : "Chưa chơi") + "</small></span></a>"; }, h = "";
    N.ten.forEach(function (t, i) {
      var k = t.indexOf(" "); h += the("?u=" + (i + 1), t.slice(0, k), t.slice(k + 1), "unit-" + (i + 1));
      if ((i + 1) % N.on === 0) { var n = (i + 1) / N.on; h += the("?on=" + n, "⭐", "Ôn tập " + n, "on-tap-" + n); }
    });
    C.man('<div class="tros">' + h + '</div><p class="giua"><a class="cu" href="./">📝 Thẻ từ và phiếu 10 câu</a> <a class="cu" href="../tro-choi/">🎮 Chọn lớp khác</a></p>');
  }
})();

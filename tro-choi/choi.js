/* Trò chơi Tiếng Anh theo lứa tuổi – phần lõi: lưu sao trên máy, thực đơn, chạy lượt 10 câu và các dạng câu hỏi.
   Trò có bảng riêng ở bang.js và noi-cap.js. bo.js ghép nội dung của từng lớp thành window.TRO rồi gọi CHOI.mo():
     {ma, lop, kieu: "be" (lớp 1–5) | "lon" (lớp 6–12), phieu: link phiếu 10 câu, xepMax: số chữ tối đa khi xếp chữ, giay: số giây của thử thách,
      tu: [từ], muc: {tên dạng: [câu có sẵn]}, nhanh: [câu ngắn cho thử thách], doan: [đoạn văn], cap: [cặp đồng/trái nghĩa], tro: [các ô trò chơi]}
   Một từ: {w, ch: chỉ gồm chữ thường, ipa, vi, src, h: đường dẫn hình, n: số lần lặp hình, cau, cauvi, dn: định nghĩa tiếng Anh, loai, tranh: [từ dễ lẫn], g: nhóm}
   Mảng Toán (toan/choi-toan.js) dùng chung lõi này: TRO.mon = "toan", w = kết quả, vi = phép tính; TRO.moi() đổi số mới mỗi lượt, TRO.loi = các lời dặn riêng, TRO.duoi = liên kết cuối thực đơn.
   src: "bai" = đang học, "on" = unit trước, "them" = từ ngoài sách. Lượt 10 câu = 7 bai + 2 on + 1 them; thiếu nguồn nào thì lấy nguồn còn lại. */
window.CHOI = (function () {
  var C = {}, T, KHO = "rua3c-choi";
  var esc = C.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tron = C.tron = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var $ = C.$ = function (id) { return document.getElementById(id); };
  var daySo = function (d) { return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
  C.be = function () { return T.kieu === "be"; };
  C.loi = function (k, t) { return (T.loi && T.loi[k]) || t; };   /* lời dặn: môn khác Tiếng Anh thì thay */

  /* ---- lưu trên máy: tối đa 4 người chơi, nhận nhau bằng con vật, không có tên ---- */
  C.VAT = ["🐢", "🦊", "🐼", "🐯"];
  var moi = function () { return { sao: 0, luot: 0, ba: 0, ngay: 0, chuoi: 0, dai: 0, tu: [], sai: {}, ky: {}, hh: [], cung: 0, gan: [] }; };
  var S;
  function doc() {
    try { S = JSON.parse(localStorage.getItem(KHO)); } catch (e) { S = null; }
    if (!S || !Array.isArray(S.ds)) S = { nguoi: 0, ds: [] };
    var p = S.ds[S.nguoi], m = moi();
    if (!p) p = S.ds[S.nguoi] = m;
    Object.keys(m).forEach(function (k) { if (p[k] === undefined) p[k] = m[k]; });
    return p;
  }
  var luu = C.luu = function () { try { localStorage.setItem(KHO, JSON.stringify(S)); return true; } catch (e) { return false; } };
  C.p = function () { return S.ds[S.nguoi]; };

  /* mã khôi phục: sao, kỷ lục, huy hiệu, bộ sưu tập. Nhập mã chỉ cộng gộp, không làm mất gì đang có. */
  var tong = function (s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 46656; return ("00" + h.toString(36)).slice(-3); };
  var ngan = function (k) { var o = {}; Object.keys(k).forEach(function (x) { o[x.replace("tieng-anh-", "~")] = k[x]; }); return o; };
  C.maRa = function () {
    var p = C.p(), s = btoa(unescape(encodeURIComponent(JSON.stringify([p.sao, p.luot, p.ba, p.dai, p.tu, ngan(p.ky), p.hh])))).replace(/=+$/, "");
    return "R3C-" + tong(s) + s;
  };
  C.maVao = function (t) {
    var m = /R3C-([0-9a-z]{3})([A-Za-z0-9+\/]+)/.exec(String(t).replace(/\s/g, "")), a, p = C.p();
    if (!m || tong(m[2]) !== m[1]) return false;
    try { a = JSON.parse(decodeURIComponent(escape(atob(m[2])))); } catch (e) { return false; }
    var gop = function (x, y) { return x.concat((Array.isArray(y) ? y : []).map(String).filter(function (v) { return x.indexOf(v) < 0; })); }, so = function (x, y) { return Math.max(x, Number(y) || 0); };
    p.sao = so(p.sao, a[0]); p.luot = so(p.luot, a[1]); p.ba = so(p.ba, a[2]); p.dai = so(p.dai, a[3]); p.tu = gop(p.tu, a[4]); p.hh = gop(p.hh, a[6]);
    Object.keys(a[5] || {}).forEach(function (x) { var k = x.replace("~", "tieng-anh-"); p.ky[k] = so(p.ky[k] || 0, a[5][x]); });
    luu(); return true;
  };

  /* ---- phần thưởng ---- */
  C.NHAN = [[3, "bear"], [6, "duck"], [10, "koala"], [15, "owl"], [21, "whale"], [28, "giraffe"], [36, "penguin"], [45, "octopus"], [55, "lion"], [66, "zebra"], [78, "dolphin"], [90, "robot"], [105, "panda"], [120, "kangaroo"], [140, "tiger"], [160, "elephant"], [180, "parrot"], [200, "turtle"], [225, "helicopter"], [250, "rainbow"], [280, "camel"], [310, "sandcastle"], [350, "polar-bear"], [400, "crown"]];
  C.CUNG = [[0, "#a4632a", "Cung gỗ"], [10, "#2468d8", "Cung biển xanh"], [30, "#8338c9", "Cung tím"], [60, "#e0a100", "Cung vàng"], [120, "#1f8a5b", "Cung rừng xanh"], [200, "#e0457b", "Cung hồng"], [300, "#d9480f", "Cung lửa"]];
  C.CAP = [[0, "Tập sự"], [10, "Khám phá"], [30, "Vững vàng"], [60, "Tinh anh"], [100, "Bậc thầy"], [160, "Siêu sao"], [250, "Huyền thoại"]];
  C.HUY = { dau: ["🚀", "Lượt đầu tiên"], chuoi8: ["🔥", "Đúng 8 câu liền"], nhanh: ["⚡", "3 sao ở thử thách tính giờ"], tham: ["🕵️", "Đoán ra từ trong 3 lượt"], noicap: ["🧩", "Nối hết bảng không cần gợi ý"], ochu: ["✏️", "Giải ô chữ không gợi ý"], tu5: ["💎", "Sưu tập 5 từ ngoài sách"], ngay3: ["📅", "Học 3 ngày liền"], ba5: ["🏆", "5 lượt đạt 3 sao"] };
  C.huy = function (k) { var p = C.p(); if (p.hh.indexOf(k) < 0) { p.hh.push(k); return true; } return false; };
  C.cap = function (sao) { var n = 0; C.CAP.forEach(function (c, i) { if (sao >= c[0]) n = i; }); return n; };
  C.suuTap = function (w) { var p = C.p(); if (p.tu.indexOf(w) < 0) { p.tu.push(w); return true; } return false; };
  C.khoaSai = function (id) { return "L" + T.lop + ":" + id; };
  C.nhoSai = function (id, sai) { var p = C.p(), k = C.khoaSai(id); if (sai) { p.sai[k] = Math.min(3, (p.sai[k] || 0) + 1); if (window.ON) ON.sai("a", T.lop, id); } else if (p.sai[k] && !--p.sai[k]) delete p.sai[k]; };

  /* hết một lượt: tro = mã trò, sao 0–3, them = [[số sao, lý do]], doi = {dem: dòng điểm, on: từ cần ôn, choiLai: hàm} */
  C.het = function (tro, sao, them, doi) {
    if (T.moi) T.moi();
    var p = C.p(), cu = p.sao, moiMo = [], hom = daySo(new Date()), k = T.ma + "/" + tro;
    p.sao += sao + them.reduce(function (a, x) { return a + x[0]; }, 0); p.luot++;
    if (sao === 3) p.ba++;
    if (hom !== p.ngay) { p.chuoi = hom === p.ngay + 1 ? p.chuoi + 1 : 1; p.ngay = hom; p.dai = Math.max(p.dai, p.chuoi); }
    p.ky[k] = Math.max(p.ky[k] || 0, sao);
    if (C.be()) {
      C.NHAN.forEach(function (n) { if (cu < n[0] && p.sao >= n[0]) moiMo.push('<span class="mo"><img src="' + (T.goc || "../") + 'starters/hinh/' + n[1] + '.svg" alt="">Nhãn dán mới</span>'); });
      C.CUNG.forEach(function (n, i) { if (cu < n[0] && p.sao >= n[0]) { p.cung = i; moiMo.push('<span class="mo"><b style="color:' + n[1] + '">🏹</b>' + n[2] + "</span>"); } });
    } else {
      if (C.cap(p.sao) > C.cap(cu)) moiMo.push('<span class="mo"><b>⬆️</b>Lên cấp ' + C.CAP[C.cap(p.sao)][1] + "</span>");
    }
    [["dau", true], ["ngay3", p.chuoi >= 3], ["ba5", p.ba >= 5], ["tu5", p.tu.length >= 5]].concat((doi.huy || []).map(function (h) { return [h, true]; })).forEach(function (h) {
      if (h[1] && C.huy(h[0]) && !C.be()) moiMo.push('<span class="mo"><b>' + C.HUY[h[0]][0] + "</b>" + C.HUY[h[0]][1] + "</span>");
    });
    luu();
    man('<div class="box giua ket"><div class="sao3" aria-label="' + sao + ' trên 3 sao">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= sao ? "co" : "") + '" style="animation-delay:' + i * 0.18 + 's">★</i>'; }).join("") + "</div><h2>" +
      (sao === 3 ? "Tuyệt vời!" : sao === 2 ? "Làm tốt lắm!" : sao ? "Xong một lượt rồi!" : "Lượt này chưa có sao, thử lại nhé!") + '</h2><p class="to">' + doi.dem + "</p>" +
      them.map(function (x) { return '<p class="cong">+' + x[0] + " ⭐ " + x[1] + "</p>"; }).join("") +
      (moiMo.length ? '<div class="momo">' + moiMo.join("") + "</div>" : "") +
      (doi.nhac ? '<p class="nho nghimat">' + doi.nhac + "</p>" : "") +
      (doi.on && doi.on.length ? '<p class="nho">Cần xem lại</p><div class="nhanh">' + doi.on.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "") +
      '<div><button class="nut" id="lai">Chơi lượt nữa</button><button class="nut phu" id="ve">Chọn trò khác</button></div></div>');
    if (sao === 3) C.keu("thang");
    $("lai").onclick = doi.choiLai; $("ve").onclick = C.menu;
  };

  /* ---- tiếng ---- */
  C.coLoa = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  if (C.coLoa) speechSynthesis.getVoices();
  C.doc = function (t) {
    if (!C.coLoa || C.tat) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices(), g = function (l) { return v.find(function (x) { return x.lang.replace("_", "-").indexOf(l) === 0; }); }, c = g("en-GB") || g("en");
    u.lang = "en-GB"; if (c) u.voice = c; u.rate = C.be() ? 0.85 : 0.95; speechSynthesis.speak(u);
  };
  var am;
  C.keu = function (k) {
    if (C.tat) return;
    try {
      am = am || new (window.AudioContext || window.webkitAudioContext)(); if (am.state === "suspended") am.resume();
      ({ dung: [660, 880], sai: [220, 180], ban: [500], thang: [523, 659, 784, 1047], lat: [420] }[k]).forEach(function (f, i) {
        var o = am.createOscillator(), g = am.createGain(), t = am.currentTime + i * 0.1;
        o.type = k === "sai" ? "triangle" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        o.connect(g); g.connect(am.destination); o.start(t); o.stop(t + 0.18);
      });
    } catch (e) {}
  };

  /* ---- màn hình ---- */
  var don = null;   /* việc cần dọn khi rời màn (đồng hồ, bàn phím) */
  C.khiRoi = function (f) { don = f; };
  var man = C.man = function (h, giu) { if (don && !giu) { var f = don; don = null; f(); } $("san").innerHTML = h; document.body.classList.toggle("dangchoi", !!$("lui")); dau(); window.scrollTo(0, 0); };
  C.thanh = function (ten, phai) { return '<div class="tren"><button class="lui" id="lui" aria-label="Về danh sách trò chơi">←</button><b>' + ten + '</b><span id="phai">' + (phai || "") + "</span></div>"; };
  C.noiLui = function () { $("lui").onclick = C.menu; };
  function dau() {
    var p = C.p();
    $("nguoi").innerHTML = "<span>" + C.VAT[S.nguoi] + "</span> ⭐ " + p.sao;
  }

  C.menu = function () {
    if (T.chon) { T.chon(); return; }
    if (T.moi) T.moi();
    var p = C.p(), sao = function (n) { return '<span class="sm" aria-label="Cao nhất ' + n + ' sao">' + "★★★".slice(0, n) + "<i>" + "★★★".slice(n) + "</i></span>"; };
    man((meo() || "") + '<div class="tros">' + T.tro.map(function (t, i) {
      return (t.dau ? '<h3 class="dau">' + t.dau + "</h3>" : "") + '<button class="tro' + (i ? "" : " chinh") + '" data-i="' + i + '"><span class="bt" style="background:' + t.mau + '">' + t.bt + "</span><span><b>" + t.ten + "</b><small>" + t.ta + "</small>" + sao(p.ky[T.ma + "/" + t.ma] || 0) + "</span></button>";
    }).join("") + '</div><button class="tro goc" id="goc"><span class="bt">' + (C.be() ? "🎁" : "🎖️") + "</span><span><b>" + (C.be() ? "Góc của em" : "Thành tích") + "</b><small>" + (T.mon ? (C.be() ? "Nhãn dán và cung" : "Cấp độ và huy hiệu") : C.be() ? "Nhãn dán, cung và bộ sưu tập từ" : "Cấp độ, huy hiệu và bộ sưu tập từ") + '</small></span></button><p class="giua">' + (T.duoi || '<a class="cu" href="' + T.phieu + '">📝 Thẻ từ và phiếu 10 câu</a> <a class="cu" href="tro-choi.html">📚 Chọn unit khác</a>') + "</p>");
    [].forEach.call($("san").querySelectorAll("[data-i]"), function (b) { b.onclick = function () { mo(T.tro[+b.dataset.i]); }; });
    $("goc").onclick = goc;
    if ($("dongmeo")) $("dongmeo").onclick = function () { S.meo = 1; luu(); C.menu(); };
  };
  function mo(t) { if (t.dang) C.chay(t); else C.BANG[t.ma](t); }

  /* nhắc cách giữ sao, chỉ hiện khi máy đó có nguy cơ mất */
  function meo() {
    var u = navigator.userAgent, ios = /iPhone|iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1), rieng = navigator.standalone || matchMedia("(display-mode: standalone)").matches, t = "";
    if (S.meo || rieng) return "";
    if (/Zalo|FBAN|FBAV/i.test(u)) t = "Trang đang mở trong Zalo hoặc Facebook. Muốn giữ được sao, hãy mở trang bằng trình duyệt của máy và luôn dùng một trình duyệt đó.";
    else if (ios) t = "iPhone, iPad có thể tự xóa sao nếu 7 ngày không ghé trang. Hãy bấm nút Chia sẻ, chọn “Thêm vào MH chính”, rồi luôn mở trang từ biểu tượng đó. Sao đã có thì chép sang bằng mã khôi phục.";
    return t && '<div class="meo"><p>💡 ' + t + '</p><button id="dongmeo">Đã hiểu</button></div>';
  }

  /* ---- góc phần thưởng ---- */
  function goc() {
    var p = C.p(), b = C.be(), n = C.cap(p.sao), sau = C.CAP[n + 1], h;
    h = C.thanh(b ? "Góc của em" : "Thành tích") + '<div class="box"><div class="so"><span><b>' + p.sao + "</b>sao</span><span><b>" + p.chuoi + "</b>ngày liền</span><span><b>" + p.tu.length + "</b>từ sưu tập</span></div>" +
      (b ? "<h3>Nhãn dán</h3><div class='nhans'>" + C.NHAN.map(function (x) { var co = p.sao >= x[0]; return '<span class="' + (co ? "co" : "") + '"><img src="' + (T.goc || "../") + 'starters/hinh/' + x[1] + '.svg" alt="' + (co ? x[1] : "Chưa mở") + '"><small>' + (co ? x[1] : x[0] + " ⭐") + "</small></span>"; }).join("") + "</div><h3>Cung của em</h3><div class='nhanh chon1'>" +
        C.CUNG.map(function (x, i) { return '<button data-c="' + i + '"' + (p.sao < x[0] ? " disabled" : "") + ' class="' + (p.cung === i ? "on" : "") + '"><i style="background:' + x[1] + '"></i>' + (p.sao < x[0] ? x[0] + " ⭐" : x[2]) + "</button>"; }).join("") + "</div>"
        : "<h3>Cấp " + (n + 1) + ": " + C.CAP[n][1] + '</h3><div class="bar"><i style="width:' + (sau ? (p.sao - C.CAP[n][0]) / (sau[0] - C.CAP[n][0]) * 100 : 100) + '%"></i></div><p class="nho">' + (sau ? "Còn " + (sau[0] - p.sao) + " sao nữa lên cấp " + sau[1] : "Bạn đã ở cấp cao nhất") + "</p><h3>Huy hiệu</h3><div class='huys'>" +
        Object.keys(C.HUY).map(function (k) { return '<span class="' + (p.hh.indexOf(k) >= 0 ? "co" : "") + '"><b>' + C.HUY[k][0] + "</b><small>" + C.HUY[k][1] + "</small></span>"; }).join("") + "</div>") +
      (T.mon ? "" : "<h3>Bộ sưu tập từ ngoài sách</h3>" + (p.tu.length ? '<div class="nhanh">' + p.tu.map(function (w) { var x = T.tu.find(function (y) { return y.w === w; }); return '<button data-w="' + esc(w) + '">🔊 ' + esc(w) + (x ? " – " + esc(x.vi) : "") + "</button>"; }).join("") + "</div>" : '<p class="nho">Trả lời đúng câu bất ngờ ⚡ để có từ đầu tiên.</p>')) +
      '</div><div class="box"><h3>Ai đang chơi?</h3><p class="nho">Dùng chung máy thì mỗi bạn chọn một con vật. Mỗi con vật có sao riêng.</p><div class="vats">' + C.VAT.map(function (v, i) { return '<button data-n="' + i + '" class="' + (i === S.nguoi ? "on" : "") + '">' + v + "<small>" + ((S.ds[i] || {}).sao || 0) + " ⭐</small></button>"; }).join("") +
      '</div></div><div class="box"><h3>Mã khôi phục</h3><p class="nho">Sao chỉ nằm trên máy này. Muốn đổi máy hoặc phòng khi mất, chép mã này cất đi. Trong mã chỉ có sao và từ, không có tên.</p><textarea id="ma" readonly rows="2" aria-label="Mã khôi phục">' + C.maRa() + '</textarea><button class="nut" id="chep">Chép mã</button><h3>Nhập mã đã cất</h3><textarea id="vao" rows="2" aria-label="Dán mã vào đây" placeholder="Dán mã R3C-… vào đây"></textarea><button class="nut phu" id="nhap">Lấy lại sao</button><p id="bao" aria-live="polite"></p></div>';
    man(h); C.noiLui();
    $("san").onclick = function (e) {
      var x = e.target.closest("button"); if (!x) return;
      if (x.dataset.w) C.doc(x.dataset.w);
      if (x.dataset.c) { p.cung = +x.dataset.c; luu(); goc(); }
      if (x.dataset.n) { S.nguoi = +x.dataset.n; luu(); doc(); luu(); goc(); }
    };
    C.khiRoi(function () { $("san").onclick = null; });
    $("chep").onclick = function () {
      var m = $("ma"), xong = function () { $("chep").textContent = "Đã chép ✔"; }; m.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.value).then(xong, function () { if (document.execCommand("copy")) xong(); }); else if (document.execCommand("copy")) xong();
    };
    $("nhap").onclick = function () { if (C.maVao($("vao").value)) { goc(); $("bao").textContent = "Đã lấy lại sao."; } else $("bao").textContent = "Mã chưa đúng. Kiểm tra lại xem đã dán đủ cả mã chưa."; };
  }

  /* ---- chọn từ, chọn phương án sai ---- */
  C.lan = function (a, b) { return a.w === b.w || a.vi === b.vi || (a.h && a.h === b.h) || (a.tranh || []).indexOf(b.w) >= 0 || (b.tranh || []).indexOf(a.w) >= 0; };
  C.khac = function (w, n, du) {
    var ds = tron(T.tu.filter(function (x) { return !C.lan(w, x) && (!du || du(x)); })), diem = function (x) { return (w.doi && w.doi.indexOf(x.w) < 0 ? 20 : 0) + (x.src === w.src ? 0 : 2) + (x.loai === w.loai ? 0 : 4) + (x.g === w.g ? 0 : 1); }, ra = [];
    ds.sort(function (a, b) { return diem(a) - diem(b); });
    /* các phương án sai cũng không lẫn với nhau, trừ khi hết từ */
    [true, false].forEach(function (ky) { ds.forEach(function (x) { if (ra.length < n && ra.indexOf(x) < 0 && !ra.some(function (y) { return x.w === y.w || x.vi === y.vi || (ky && C.lan(x, y)); })) ra.push(x); }); });
    return ra;
  };
  /* bộ n từ cho trò có bảng: 1 từ ngoài sách, 1 từ ôn, còn lại trong bài; các từ không lẫn nhau. them(a, b) = điều kiện riêng của từng cặp */
  C.bo = function (n, du, them) {
    var ra = [], lay = function (src, k) { ung(src, du).forEach(function (x) { if (k > 0 && ra.length < n && ra.indexOf(x) < 0 && !ra.some(function (y) { return C.lan(x, y) || (them && !them(x, y)); })) { ra.push(x); k--; } }); };
    lay("bai", n - 2); lay("on", 1); lay("them", 1); lay("bai", n); lay("on", n); lay("them", n);
    ra.forEach(function (x) { C.vuaGap(x.w); });
    return ra;
  };
  /* lấy n từ hợp điều kiện theo tỉ lệ; ưu tiên từ hay sai khi ôn, tránh từ vừa gặp */
  function ung(src, du, tru) {
    var p = C.p(), a = tron(T.tu.filter(function (x) { return x.src === src && (!du || du(x)) && (tru || []).indexOf(x) < 0; }));
    var d = function (x) { return (src === "on" && p.sai[C.khoaSai(x.w)] ? -50 : 0) + p.gan.lastIndexOf(x.w); };
    return a.sort(function (x, y) { return d(x) - d(y); });
  }
  C.lay = function (src, n, du, tru) {
    var a = ung(src, du, tru).slice(0, n);
    a.forEach(function (x) { C.vuaGap(x.w); });
    return a;
  };
  C.vuaGap = function (id) { var p = C.p(); p.gan.push(id); p.gan = p.gan.slice(-40); };

  /* ---- các dạng câu ----
     du(w): từ dùng được cho dạng này; muc = dạng lấy câu có sẵn trong T.muc
     ve(q, xong): vẽ vào #de và #tl, gọi xong(đúng?) một lần */
  var nut4 = function (ds, trong) { return ds.map(function (x) { return '<button data-w="' + esc(x.w) + '">' + trong(x) + "</button>"; }).join(""); };
  function chonNut(dap, xong) {
    $("tl").onclick = function (e) {
      var b = e.target.closest("button[data-w]"); if (!b) return; $("tl").onclick = null;
      var ok = b.dataset.w === dap; if (!ok) b.className = "no";
      [].forEach.call($("tl").querySelectorAll("button"), function (x) { if (x.dataset.w === dap) x.className = "ok"; });
      xong(ok);
    };
  }
  C.anh = function (w) { return new Array((w.n || 1) + 1).join('<img src="' + w.h + '" alt="">'); };
  var hinh = C.hinh = function (w) { return '<div class="pic' + (w.n ? " nhieu" : "") + '">' + C.anh(w) + "</div>"; };
  var motTu = function (w) { return /^[a-z]{3,}$/i.test(w.w); };
  /* bấm từng mảnh để xếp thành đáp án */
  function xep(goc, cach, xong, lop) {
    var m, dat = [];
    do { m = tron(goc); } while (goc.length > 1 && m.join("|") === goc.join("|"));
    function ve() {
      $("tl").innerHTML = '<div class="xep ' + lop + '" id="o">' + goc.map(function (c, k) { return '<button data-k="' + k + '" aria-label="Ô ' + (k + 1) + '" class="' + (dat[k] === undefined ? "rong" : "") + '">' + (dat[k] === undefined ? "" : esc(m[dat[k]])) + "</button>"; }).join("") + '</div><div class="xep kho ' + lop + '">' + m.map(function (c, i) { return '<button data-m="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + esc(c) + "</button>"; }).join("") + "</div>";
    }
    $("tl").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.m !== undefined) dat.push(+b.dataset.m); else if (+b.dataset.k < dat.length) dat.splice(+b.dataset.k, 1); else return;
      C.keu("lat"); ve();
      if (dat.length === goc.length) { $("tl").onclick = null; var ok = dat.map(function (i) { return m[i]; }).join(cach) === goc.join(cach); $("o").classList.add(ok ? "ok" : "no"); xong(ok); }
    };
    ve();
  }

  var duHinh = function (w) { return w.h; }, chonTu = function (q, de, ds, nhan, xong) { $("de").innerHTML = de; $("tl").innerHTML = '<div class="chon">' + nut4(tron(ds), nhan) + "</div>"; chonNut(q, xong); };
  /* câu có chỗ trống {…}: dùng chung cho điền từ, cụm từ, họ từ */
  function cauDien(q, xong) {
    var d = /\{(.+?)\}/.exec(q.m.cau)[1];
    $("de").innerHTML = '<p class="cau trai">' + esc(q.m.cau).replace(/\{.+?\}/, '<span class="trong">&nbsp;</span>') + "</p>";
    $("tl").innerHTML = '<div class="chon mot">' + nut4(tron([d].concat(q.m.nhieu)).map(function (w) { return { w: w }; }), function (x) { return esc(x.w); }) + "</div>"; chonNut(d, xong);
  }
  C.DANG = {
    nhin: { viec: "Nhìn hình, chọn từ đúng", du: duHinh, ve: function (q, xong) { chonTu(q.w.w, hinh(q.w), C.khac(q.w, 3, duHinh).concat(q.w), function (x) { return esc(x.w); }, xong); } },
    canh: { viec: "Từ in đậm trong câu nghĩa là gì?", du: function (w) { return w.canh; }, ve: function (q, xong) { chonTu(q.w.w, '<p class="cau trai">' + q.w.canh + "</p>", C.khac(q.w, 3).concat(q.w), function (x) { return esc(x.vi); }, xong); } },
    cum: { viec: "Chọn từ hợp thành cụm quen dùng", muc: true, ve: cauDien },
    ho: { viec: "Chọn dạng đúng của từ", muc: true, ve: cauDien },
    bancung: { viec: "Bắn rơi 3 từ sai với hình", du: function (w) { return w.h || T.mon; }, ve: function (q, xong) {
      var ds = tron(C.khac(q.w, 3, function (x) { return x.h || T.mon; }).concat(q.w)), con = 3, ban = false, mau = C.CUNG[C.p().cung][1];
      $("de").innerHTML = T.mon ? '<p class="dich">' + esc(q.w.vi) + "</p>" : hinh(q.w);
      $("tl").innerHTML = '<div class="truong" id="truong">' + ds.map(function (x, i) { return '<button class="bia" data-w="' + esc(x.w) + '" style="animation-delay:-' + i * 0.7 + 's"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#fff" stroke="#c2413a" stroke-width="4"/><circle cx="40" cy="40" r="26" fill="#ff8a80"/><circle cx="40" cy="40" r="14" fill="#c2413a"/></svg><b>' + esc(x.w) + "</b></button>"; }).join("") +
        '<div class="cung" id="cung"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 60Q60-28 112 60" fill="none" stroke="' + mau + '" stroke-width="8" stroke-linecap="round"/><path d="M8 60L60 66 112 60" fill="none" stroke="#6b5b4a" stroke-width="2"/><path d="M60 66V6M53 15l7-11 7 11" fill="none" stroke="#3a3f5c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>';
      $("truong").onclick = function (e) {
        var b = e.target.closest(".bia"); if (!b || ban || b.classList.contains("roi")) return; ban = true;
        var t = $("truong").getBoundingClientRect(), r = b.querySelector("svg").getBoundingClientRect(), x = r.left + r.width / 2 - t.left - t.width / 2, y = t.bottom - 40 - (r.top + r.height / 2), goc = Math.atan2(x, y) * 180 / Math.PI;
        var a = document.createElement("div"); a.className = "ten"; a.innerHTML = '<svg viewBox="0 0 14 60"><path d="M7 58V6M2 13l5-9 5 9M3 58l4-6 4 6" fill="none" stroke="#3a3f5c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        $("cung").style.transform = "translateX(-50%) rotate(" + goc + "deg)"; $("truong").appendChild(a); C.keu("ban");
        var nhe = matchMedia("(prefers-reduced-motion: reduce)").matches, daXong = false;
        var trung = function () {
          if (daXong) return; daXong = true; a.remove(); if (!b.isConnected) return;
          if (b.dataset.w === q.w.w) { b.classList.add("nham"); $("truong").onclick = null; return xong(false); }
          b.classList.add("roi"); b.setAttribute("aria-hidden", "true"); ban = false;
          if (!--con) { $("truong").onclick = null; [].forEach.call($("truong").querySelectorAll(".bia:not(.roi)"), function (z) { z.classList.add("giu"); }); xong(true); }
        };
        if (a.animate) a.animate([{ transform: "translate(-50%,0) rotate(" + goc + "deg)" }, { transform: "translate(calc(-50% + " + x + "px)," + -y + "px) rotate(" + goc + "deg)" }], { duration: nhe ? 1 : 260, easing: "ease-out", fill: "forwards" });
        setTimeout(trung, nhe ? 1 : 260);
      };
    } },
    nghe: { viec: "Nghe rồi chọn hình đúng", canLoa: true, du: function (w) { return w.h; }, ve: function (q, xong) {
      $("de").innerHTML = '<div class="giua"><button class="nut" id="nghe">🔊 Nghe lại</button></div>'; $("nghe").onclick = function () { C.doc(q.w.w); }; C.doc(q.w.w);
      $("tl").innerHTML = '<div class="chon hinhs">' + nut4(tron(C.khac(q.w, 3, function (x) { return x.h; }).concat(q.w)), hinh) + "</div>"; chonNut(q.w.w, xong);
    } },
    xepchu: { viec: "Xếp các toa tàu thành từ đúng", du: function (w) { return w.h && motTu(w) && w.w.length <= T.xepMax; }, ve: function (q, xong) { $("de").innerHTML = hinh(q.w) + '<p class="cau">' + esc(q.w.vi) + "</p>"; xep(q.w.w.split(""), "", xong, "toa"); } },
    chuthua: { viec: "Bấm vào chữ cái thừa", du: function (w) { return w.h && /^[a-z]{3,10}$/.test(w.w); }, ve: function (q, xong) {
      var s = q.w.w, i = 1 + Math.floor(Math.random() * (s.length - 1)), c;
      do { c = "abcdeghiklmnoprstuvy"[Math.floor(Math.random() * 20)]; } while (c === s[i] || c === s[i - 1]);
      var a = s.slice(0, i) + c + s.slice(i);
      $("de").innerHTML = hinh(q.w) + '<p class="cau">' + esc(q.w.vi) + "</p>";
      $("tl").innerHTML = '<div class="xep toa">' + a.split("").map(function (x, k) { return '<button data-w="' + k + '">' + x + "</button>"; }).join("") + "</div>"; chonNut(String(i), xong);
    } },
    tuthua: { viec: "Bấm vào từ thừa trong câu", muc: true, ve: function (q, xong) {
      var a = q.m.cau.split(" "), k = a.map(function (x) { return x.replace(/[.,?!]/g, ""); }).indexOf(q.m.thua);
      $("de").innerHTML = '<p class="ngo">✂️</p><p class="nghia">' + esc(q.m.vi) + "</p>";
      $("tl").innerHTML = '<div class="xep tu">' + a.map(function (x, i) { return '<button data-w="' + i + '">' + esc(x) + "</button>"; }).join("") + "</div>"; chonNut(String(k), xong);
    } },
    xepcau: { viec: "Xếp các từ thành câu", muc: true, ve: function (q, xong) { $("de").innerHTML = '<p class="ngo">🧩</p><p class="nghia">' + esc(q.m.vi) + "</p>"; xep(q.m.cau.split(" "), " ", xong, "tu"); } },
    khacnhom: { viec: "Từ nào khác nhóm?", muc: true, ve: function (q, xong) { $("de").innerHTML = '<p class="ngo">🧐</p>'; $("tl").innerHTML = '<div class="chon">' + nut4(tron(q.m.tu).map(function (w) { return { w: w }; }), function (x) { return esc(x.w); }) + "</div>"; chonNut(q.m.tu[3], xong); } },
    dn: { viec: "Từ nào khớp với định nghĩa?", du: function (w) { return w.dn; }, ve: function (q, xong) {
      $("de").innerHTML = '<p class="dn">' + esc(q.w.dn) + "</p>";
      $("tl").innerHTML = '<div class="chon">' + nut4(tron(C.khac(q.w, 3, function (x) { return x.dn; }).concat(q.w)), function (x) { return esc(x.w); }) + "</div>"; chonNut(q.w.w, xong);
    } },
    dien: { viec: "Chọn từ đúng cho chỗ trống", muc: true, ve: cauDien },
    loi: { viec: "Bấm vào phần sai trong câu", muc: true, ve: function (q, xong) {
      $("de").innerHTML = '<p class="nghia trai">' + esc(q.m.nghia) + "</p>"; $("tl").innerHTML = '<div class="doan">' + q.m.doan.map(function (x, i) { return '<button data-w="' + i + '">' + esc(x) + "</button>"; }).join(" ") + "</div>"; chonNut(String(q.m.sai), xong);
    } }
  };
  /* lời giải: [phần đậm, phần giải thích, câu để đọc] */
  function giai(q) {
    var m = q.m, w = q.w;
    if (T.mon) return T.giai(q);
    if (w) return ["<b>" + esc(w.w) + '</b> <span class="ipa">' + w.ipa + "</span> – " + esc(w.vi), q.l === "dn" ? esc(w.dn) : w.cau ? esc(w.cau.replace(/[{}]/g, "")) + "<br><i>" + esc(w.cauvi) + "</i>" : "", w.w + ". " + (w.cau || "").replace(/[{}]/g, "")];
    if (q.l === "tuthua") { var c = m.cau.split(" ").filter(function (x) { return x !== m.thua; }).join(" "); return ["Từ thừa là <b>" + esc(m.thua) + "</b>", esc(c) + "<br><i>" + esc(m.vi) + "</i>", c]; }
    if (q.l === "xepcau") return ["<b>" + esc(m.cau) + "</b>", "<i>" + esc(m.vi) + "</i>", m.cau];
    if (q.l === "khacnhom") return ["<b>" + esc(m.tu[3]) + "</b>", esc(m.vi), m.tu[3]];
    if (q.l === "loi") { var s = m.doan.map(function (x, i) { return i === m.sai ? m.dung : x; }).join(" "); return ["<s>" + esc(m.doan[m.sai]) + "</s> → <b>" + esc(m.dung) + "</b>", esc(m.vi) + "<br>" + esc(s), s]; }
    var d = m.cau.replace(/[{}]/g, ""); return ["<b>" + esc(/\{(.+?)\}/.exec(m.cau)[1]) + "</b>", esc(d) + "<br><i>" + esc(m.vi) + "</i>" + (m.ghi ? "<br>" + esc(m.ghi) : ""), d];
  }

  /* ---- một lượt 10 câu ---- */
  /* da = các từ và câu đã ra trong lượt; lap = cho gặp lại từ cũ miễn là khác dạng */
  function taoCau(l, src, da, lap) {
    var D = C.DANG[l], p = C.p(), w, co = function (x) { return da.some(function (y) { return lap ? y[0] === x && y[1] === l : y[0] === x || (x.goc && x.goc === y[0].goc); }); };
    if (D.muc) {
      var a = tron((T.muc[l] || []).filter(function (m) { return m.src === src && !co(m); })), id = function (m) { return l + (m.cau || (m.doan || m.tu).join(" ")); };
      a.sort(function (x, y) { return p.gan.lastIndexOf(id(x)) - p.gan.lastIndexOf(id(y)); });
      if (!a[0]) return null; C.vuaGap(id(a[0])); da.push([a[0], l]); return { l: l, src: src, m: a[0], khoa: a[0].w || null };
    }
    w = C.lay(src, 1, function (x) { return D.du(x) && !co(x); })[0]; if (!w) return null;
    da.push([w, l]); return { l: l, src: src, w: w, khoa: w.w };
  }
  C.chay = function (tro) {
    var da = [], dang = tro.dang.filter(function (l) { return !C.DANG[l].canLoa || C.coLoa; }), Q, vt = 0, dung = 0, thuong = 0, chuoi = 0, dai = 0, on = [], cong = [], luc = Date.now();
    if (!dang.length) return C.baoLoa(tro);
    var nguon = tron(["bai", "bai", "bai", "bai", "bai", "bai", "bai", "on", "on"]); nguon.splice(3 + Math.floor(Math.random() * 6), 0, "them");
    var dem = {}; dang.forEach(function (l) { dem[l] = Math.random() / 2; });
    /* dạng ít dùng nhất đi trước; hết từ mới thì lấy nguồn khác, rồi mới gặp lại từ cũ ở dạng khác */
    var tim = function (src) {
      var thu = src === "them" ? ["them"] : src === "on" ? ["on", "bai"] : ["bai", "on"], vong = dang.slice().sort(function (a, b) { return dem[a] - dem[b]; }), q = null;
      [false, true].some(function (lap) { return thu.some(function (s) { return vong.some(function (l) { q = taoCau(l, s, da, lap); if (q) dem[l]++; return q; }); }); });
      return q;
    };
    /* chọn câu bất ngờ trước; unit ít từ thì mượn thêm từ ngoài sách, tính như câu thường */
    var bn1 = tim("them"), muon = function () { var q = tim("them"); if (q) q.src = "bai"; return q; };
    Q = nguon.map(function (src) { return (src === "them" && bn1) || tim(src === "them" ? "bai" : src) || muon(); }).filter(Boolean);
    var tongQ = Q.length, chinh = Q.filter(function (q) { return q.src !== "them"; }).length;
    function ra() {
      var q = Q[vt], bn = q.src === "them" && !q.lai;
      man(C.thanh(tro.ten, chuoi > 1 ? "🔥 " + chuoi : "") + '<div class="bar"><i style="width:' + Math.min(vt / tongQ, 1) * 100 + '%"></i></div><div class="box cauhoi' + (bn ? " batngo" : "") + '"><p class="so1">' + (q.lai ? "🔁 Làm lại" : bn ? "⚡ Câu bất ngờ: đúng được thêm sao, sai không sao cả" : "Câu " + (vt + 1) + "/" + tongQ) + '</p><p class="viec">' + C.DANG[q.l].viec + '</p><div id="de"></div><div id="tl"></div>' + (bn ? '<p class="giua"><button class="goiy" id="goiy">💡 Gợi ý</button></p>' : "") + "</div>");
      C.noiLui();
      if (bn) $("goiy").onclick = function () { var w = q.w; this.outerHTML = '<span class="gy">' + esc(w ? (q.l === "canh" ? w.dn : q.l === "nghe" || q.l === "bancung" || q.l === "dn" || q.l === "nhin" ? w.vi : "Chữ đầu là “" + w.w[0] + "”, có " + w.w.length + " chữ cái") : q.m.goiy || q.m.vi) + "</span>"; };
      C.DANG[q.l].ve(q, function (ok) { cham(q, ok, bn); });
    }
    function cham(q, ok, bn) {
      var g = giai(q), cu = $("goiy"); if (cu) cu.remove();
      if (!q.lai) {
        if (bn) { if (ok) { thuong = 1; cong.push([1, "Câu bất ngờ" + ((q.w || q.m.bn) && C.suuTap(q.w ? q.w.w : q.m.bn) ? ": thêm từ “" + esc(q.w ? q.w.w : q.m.bn) + "” vào bộ sưu tập" : "")]); } }
        else if (ok) { dung++; chuoi++; dai = Math.max(dai, chuoi); if (chuoi === 5) cong.push([1, "Đúng 5 câu liền"]); }
        else { chuoi = 0; on.push(q.w ? q.w.w + " – " + q.w.vi : g[2]); Q.push({ l: q.l, src: q.src, w: q.w, m: q.m, khoa: q.khoa, lai: true }); }
      }
      if (q.khoa && !bn) C.nhoSai(q.khoa, !ok); luu();
      C.keu(ok ? "dung" : "sai"); $("phai").textContent = chuoi > 1 ? "🔥 " + chuoi : "";
      var f = document.createElement("div"); f.className = "fb " + (ok ? "ok" : "no"); f.setAttribute("aria-live", "polite");
      f.innerHTML = '<div><p class="d">' + (ok ? "✔ Đúng rồi!" : bn ? C.loi("bn", "Không sao, giờ biết thêm một từ mới:") : "✘ Chưa đúng. Đáp án:") + "</p><p>" + g[0] + ' <button class="loa" id="loa" aria-label="Nghe">🔊</button></p><p class="g">' + g[1] + '</p><button class="nut" id="tiep">' + (vt + 1 < Q.length ? "Tiếp ▶" : "Xem sao ▶") + "</button></div>";
      $("san").appendChild(f); setTimeout(function () { C.doc(g[2]); }, 250);
      $("loa").onclick = function () { C.doc(g[2]); };
      $("tiep").onclick = function () { vt++; if (vt < Q.length) ra(); else xongLuot(); };
      $("tiep").focus({ preventScroll: true });
    }
    function xongLuot() {
      var giay = Math.round((Date.now() - luc) / 1000), moc = function (x) { return Math.ceil(chinh * x / 9 - 0.01); }, sao = dung >= moc(8) ? 3 : dung >= moc(6) ? 2 : dung >= moc(3) ? 1 : 0;
      if (C.be() && T.lop > 2 && sao === 3 && giay <= 120) cong.push([1, "Nhanh tay: xong trong " + giay + " giây"]);
      C.het(tro.ma, sao, cong, { dem: "Đúng ngay " + dung + "/" + chinh + " câu" + (thuong ? " và 1 câu bất ngờ" : ""), on: on, huy: dai >= 8 ? ["chuoi8"] : [], choiLai: function () { C.chay(tro); } });
    }
    ra();
  };

  C.baoLoa = function (tro) { man(C.thanh(tro.ten) + '<div class="box giua"><p class="to">Máy này chưa đọc được tiếng Anh</p><p class="nho">Hãy mở bằng Chrome hoặc Safari để chơi trò nghe.</p></div>'); C.noiLui(); };

  C.BANG = {};
  C.mo = function () {
    T = C.T = window.TRO; doc(); document.body.className = T.kieu;
    $("nguoi").onclick = goc; $("tieng").onclick = function () { C.tat = !C.tat; if (C.tat && C.coLoa) speechSynthesis.cancel(); this.textContent = C.tat ? "🔇" : "🔊"; this.setAttribute("aria-pressed", !!C.tat); };
    C.menu();
  };
  return C;
})();

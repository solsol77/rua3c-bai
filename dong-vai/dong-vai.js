/* Đóng vai: bé chọn một vai, nghe mẫu, thu từng câu của mình, rồi xem cả màn với giọng thật của bé.
   Dùng lõi tro-choi/choi.js (sao, người chơi), cảnh và hình ở truyen/canh.js, thu giọng ở thu-am.js.
   Mỗi đoạn: DONGVAI.push({ ma, ten, vi, bt, mau, ta, canh: hàm vẽ cảnh, giong: true nếu đã có file giọng,
     vai: [{ten, hinh, dat: [x, y, rộng, {…}], anh: hình ở nút chọn vai}] (đúng 2 vai, vai 0 đứng trái),
     loi: [câu] })
   Câu: { v: vai 0|1, t: lời tiếng Anh, n: nghĩa, m: mẹo nói, gy: việc cần nói (lớp 6 trở lên, khi tắt lời), vat: đồ vật thêm vào cảnh từ câu này,
     lua: [{k: mã, t, n, gy, hinh}], khoa: tên } – câu có nhiều cách nói, bé tự chọn; t, n, vat của câu sau có thể là hàm(c) với c[khoa] = mã đã chọn.
   Bản thu chỉ nằm trong biến "ban", rời đoạn là xóa. Sao thưởng cho việc nói đủ câu, KHÔNG phải điểm phát âm. */
(function (C, K, G) {
  var $ = C.$, esc = C.esc, A = window.DONGVAI, S, vai, c, ban, i, kieu = 0, chay = 0, daXem, daThu, be = window.TRUYEN_LOP < 6;
  var lay = function (x) { return typeof x === "function" ? x(c) : x; };
  /* một câu sau khi đã tính theo lựa chọn */
  var cau = function (k) { var l = S.loi[k], x = l.lua ? l.lua.filter(function (y) { return y.k === c[l.khoa]; })[0] || l.lua[0] : l; return { v: l.v, t: lay(x.t), n: lay(x.n), m: lay(x.m || l.m), gy: lay(x.gy || l.gy) }; };
  var cho = function (ms, f) { var s = chay; setTimeout(function () { if (s === chay) f(); }, ms); };

  /* ---- giọng mẫu: hai vai hai giọng nếu máy có đủ; done luôn được gọi dù máy không có giọng ---- */
  var cuNoi, dai = {};
  function giong(v) {
    var ds = speechSynthesis.getVoices().filter(function (x) { return /^en[-_]/i.test(x.lang); }), gb = ds.filter(function (x) { return /GB/i.test(x.lang); }), us = ds.filter(function (x) { return /US/i.test(x.lang); });
    ds = gb.concat(us); return { g: ds[v] || ds[0], cao: ds.length > 1 ? 1 : v ? 0.8 : 1.15 };
  }
  /* tên file giọng tạo sẵn: giong/<mã đoạn>/<vai>-<lời>.mp3; đoạn có giong: true mới dùng, thiếu file thì máy tự đọc */
  var tep = function (t, v) { return "giong/" + S.ma + "/" + v + "-" + t.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".mp3"; };
  function noi(t, v, cham, done, tu) {
    if (!S.giong || tu || C.tat) return may(t, v, cham, done);
    var s = ++chay, xong = false, het = function (hong) { if (xong || s !== chay) return; xong = true; if (hong) return may(t, v, cham, done); if (am.duration) dai[v + t] = am.duration * 1000; if (done) done(); };
    if (C.coLoa) speechSynthesis.cancel(); tatAm(); am.src = tep(t, v); am.playbackRate = cham ? 0.7 : 1; am.onended = function () { het(); }; am.onerror = function () { het(true); };
    var p = am.play(); if (p) p.catch(function (e) { if (e.name !== "AbortError") het(true); });
  }
  function may(t, v, cham, done) {
    var s = ++chay, xong = false, het = function () { if (xong || s !== chay) return; xong = true; if (done) done(); }, luc = 0;
    tatAm(); if (!C.coLoa || C.tat) { setTimeout(het, 500 + t.length * 60); return; }
    speechSynthesis.cancel();
    var u = cuNoi = new SpeechSynthesisUtterance(t), g = giong(v); u.lang = "en-GB"; if (g.g) { u.voice = g.g; u.lang = g.g.lang; } u.pitch = g.cao; u.rate = cham ? 0.55 : be ? 0.8 : 0.92;
    u.onstart = function () { luc = Date.now(); }; u.onend = function () { if (luc && !cham && s === chay) dai[v + t] = Date.now() - luc; het(); }; u.onerror = het;
    speechSynthesis.speak(u); setTimeout(het, 2500 + t.length * (cham ? 220 : 140));
  }
  /* một thẻ audio dùng lại cho mọi bản thu: iPhone chỉ cho tự phát tiếp nếu thẻ đã được chạm mở một lần */
  var am = new Audio();
  function tatAm() { am.onended = am.onerror = null; am.pause(); }
  function moKhoa() { if (am.dataset.mo) return; am.dataset.mo = 1; am.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA="; var p = am.play(); if (p) p.catch(function () {}); }
  function phat(b, done) {
    var url = b.url;
    var s = ++chay, xong = false, het = function () { if (xong || s !== chay) return; xong = true; if (done) done(); };
    if (C.coLoa) speechSynthesis.cancel(); tatAm(); am.src = url; am.playbackRate = 1; am.onended = am.onerror = het;
    var p = am.play(); if (p) p.catch(function (e) { if (e.name !== "AbortError") het(); });
    setTimeout(het, b.muc.length * 50 + 4000);   /* phòng khi máy không báo đã phát xong */
  }
  function lang() { chay++; G.huy(); tatAm(); if (C.coLoa) speechSynthesis.cancel(); }
  function xoaBan() { (ban || []).forEach(function (b) { if (b && b.url) URL.revokeObjectURL(b.url); }); ban = []; }
  function roi() { lang(); xoaBan(); document.body.classList.remove("annghia"); }

  /* ---- vẽ ---- */
  function tranh(k, lua) {
    var l = k === null ? null : cau(k), vat = [], j;
    for (j = 0; k !== null && j <= k; j++) if (S.loi[j].vat) vat = lay(S.loi[j].vat) || [];
    return '<div class="khung"><svg viewBox="0 0 400 300" aria-hidden="true">' + S.canh() + vat.map(K.vat).join("") + S.vai.map(function (x, v) { var q = Object.assign({}, x.dat[3] || {}); if (l && l.v === v) q.cd = "nhun"; return K.vat([x.hinh, x.dat[0], x.dat[1], x.dat[2], q]); }).join("") + '</svg><div class="tren2">' +
      (l ? '<p class="bong ' + (l.v ? "p" : "t") + '" style="--duoi:60px">' + (lua || esc(l.t) + (l.n ? '<small class="nghia">' + l.n + "</small>" : "")) + "</p>" : "") + "</div></div>";
  }
  var nutNghia = '<span class="thanhtruyen"><button id="nghia"></button></span>';
  function noiNghia() {
    var v = function () { var h = !!C.p().hienNghia; document.body.classList.toggle("annghia", !h); $("nghia").textContent = h ? "🇻🇳 Ẩn nghĩa" : "🇻🇳 Xem nghĩa"; $("nghia").setAttribute("aria-pressed", h); };
    v(); $("nghia").onclick = function () { C.p().hienNghia = !C.p().hienNghia; C.luu(); v(); };
  }
  function song(m, p) {
    if (p.nghe) m = m.slice(Math.max(0, p.tu - 3), p.den + 4);   /* bỏ khúc im đầu và cuối */
    
    var n = 36, dinh = Math.max.apply(0, m.concat(0.03)), h = ""; for (var j = 0; j < n; j++) { var p = m.slice(Math.floor(j * m.length / n), Math.max(Math.floor(j * m.length / n) + 1, Math.floor((j + 1) * m.length / n))); h += '<i style="height:' + Math.max(6, Math.round(Math.max.apply(0, p.concat(0)) / dinh * 100)) + '%"></i>'; }
    return '<div class="song" aria-hidden="true">' + h + "</div>";
  }

  /* ---- bìa ---- */
  function bia(x) {
    S = x; c = {}; i = 0;
    S.loi.forEach(function (l) { if (l.lua) c[l.khoa] = l.lua[0].k; });
    C.man(C.thanh("", nutNghia) + '<div class="biatruyen">' + tranh(null) + '<div class="box"><h2>' + S.ten + '</h2><p class="giua nho">' + S.vi + '</p><p class="giua"><button class="nut phu" id="nghe">▶ Nghe mẫu cả đoạn</button></p><h3 class="giua">Em đóng vai ai?</h3><div class="lua doi">' +
      S.vai.map(function (v, j) { return '<button data-vai="' + j + '"><img src="' + K.duong_hinh(v.anh) + '" alt="">' + v.ten + "</button>"; }).join("") + "</div>" +
      (be ? "" : '<h3 class="giua">Khi đến lượt em nói</h3><div class="kieu"><button data-kieu="0">👀 Nhìn lời</button><button data-kieu="1">🧠 Chỉ nhìn gợi ý</button></div>') +
      '<p class="rieng">🎤 Máy sẽ hỏi xin dùng micro, em bấm <b>Cho phép</b>. Giọng của em chỉ nằm trong trang này để em nghe lại, không gửi đi đâu, rời đoạn là tự xóa.</p></div></div>');
    C.noiLui(); noiNghia(); C.khiRoi(roi); xoaBan(); daXem = false;
    var kv = function () { [].forEach.call(document.querySelectorAll("[data-kieu]"), function (b) { b.setAttribute("aria-pressed", +b.dataset.kieu === kieu); b.onclick = function () { kieu = +b.dataset.kieu; kv(); }; }); }; kv();
    $("nghe").onclick = function () { dien(true); };
    [].forEach.call(document.querySelectorAll("[data-vai]"), function (b) { b.onclick = function () { vai = +b.dataset.vai; moKhoa(); xoaBan(); i = 0; buoc(); }; });
  }
  A.forEach(function (x) { C.BANG[x.ma] = function () { bia(x); }; });

  /* ---- tập từng câu ---- */
  function khungTap(giua) {
    var tong = S.loi.length;
    C.khiRoi(null); C.man(C.thanh(S.ten, nutNghia) + '<div class="bar"><i style="width:' + i / tong * 100 + '%"></i></div>' + giua);
    $("lui").onclick = function () { lang(); bia(S); }; noiNghia(); C.khiRoi(roi);
  }
  function buoc() {
    lang(); if (i >= S.loi.length) return dien(false);
    var l = S.loi[i];
    if (l.v !== vai) {
      if (l.lua) c[l.khoa] = C.tron(l.lua)[0].k;
      khungTap(tranh(i) + '<p class="giua viec">' + S.vai[l.v].ten + ' nói, em nghe nhé</p><p class="giua"><button class="nut phu" id="lai2">🔊 Nghe lại</button><button class="nut" id="tiep">Tới lượt em ▶</button></p>');
      if (i === S.loi.length - 1) $("tiep").textContent = "Xem cả màn ▶";
      var doc = function () { noi(cau(i).t, l.v); }; doc(); $("lai2").onclick = doc; $("tiep").onclick = function () { i++; buoc(); }; return;
    }
    if (l.lua && !(ban[i])) return chonLoi(l);
    luotEm();
  }
  function chonLoi(l) {
    khungTap(tranh(i, "🤔 …") + '<div class="box nga"><h3>Em muốn nói câu nào?</h3><div class="lua ' + (l.lua[0].hinh ? "" : "dai") + '">' + l.lua.map(function (x) { return '<button data-k="' + x.k + '">' + (x.hinh ? '<img src="' + K.duong_hinh(x.hinh) + '" alt="">' : "") + (kieu ? x.gy : esc(x.t) + '<small class="nghia">' + x.n + "</small>") + "</button>"; }).join("") + "</div></div>");
    [].forEach.call(document.querySelectorAll("[data-k]"), function (b) { b.onclick = function () { c[l.khoa] = b.dataset.k; C.keu("lat"); luotEm(); }; });
  }
  function luotEm() {
    var l = cau(i), an = kieu === 1, tu = '<p class="loiem" id="loiem">' + l.t.split(" ").map(function (w) { return '<button data-tu="' + esc(w) + '">' + esc(w) + "</button>"; }).join(" ") + '</p><p class="nho giua">Bấm vào từng từ để nghe từ đó</p>';
    khungTap(tranh(i, an ? "🧠 " + l.gy : "") + '<div class="box tap"><p class="viec giua">Tới lượt em: ' + S.vai[vai].ten + '</p><div id="loi3">' + (an ? '<p class="giua"><button class="nut phu" id="hien">👀 Quên rồi, cho em xem lời</button></p>' : tu) + '</div><div id="may"></div></div>');
    var noiTu = function () { $("loi3").onclick = function (e) { var b = e.target.closest("[data-tu]"); if (b && !$("may").dataset.thu) noi(b.dataset.tu.replace(/[^\w'’-]/g, ""), vai, true, null, true); }; };
    noiTu(); if (an) $("hien").onclick = function () { $("loi3").innerHTML = tu; };
    function dau(bao) {
      delete $("may").dataset.thu;
      $("may").innerHTML = '<p class="giua hang"><button class="nut phu" id="mau">🔊 Nghe mẫu</button><button class="nut phu" id="cham">🐌 Nghe chậm</button></p>' + (l.m ? '<p class="meo2">💡 ' + l.m + "</p>" : "") + (bao ? '<div class="bao" role="status">' + bao + "</div>" : "") + '<button class="mic" id="mic"><b>🎤</b><span>Bấm để thu giọng em</span></button>';
      noiMau(); $("mic").onclick = thu; if ($("khongthu")) $("khongthu").onclick = function () { ban[i] = { tay: true }; i++; buoc(); };
    }
    function noiMau() { $("mau").onclick = function () { noi(l.t, vai); }; if ($("cham")) $("cham").onclick = function () { noi(l.t, vai, true); }; }
    function thu() {
      lang(); moKhoa(); var o = $("may"); o.dataset.thu = 1;
      o.innerHTML = '<button class="mic cho" id="mic"><b>⏳</b><span>Đang mở micro…</span></button>';
      $("mic").onclick = function () { G.huy(); dau(); };
      G.bat({
        toiDa: 6 + l.t.split(" ").length * 1.2,
        sanSang: function () { if ($("may") !== o) return G.huy(); o.innerHTML = '<div class="do" aria-hidden="true">' + new Array(16).join("<i></i>") + '</div><button class="mic thu" id="mic"><b>⏹</b><span>Nói đi! Bấm khi nói xong</span></button>'; $("mic").onclick = G.dung; },
        muc: function (v) { var d = o.querySelectorAll(".do i"), n = Math.min(d.length, Math.round(Math.sqrt(v * 4) * d.length)); [].forEach.call(d, function (x, j) { x.className = Math.abs(j - 7) * 2 <= n ? "on" : ""; }); },
        xong: function (b) { if ($("may") !== o) return URL.revokeObjectURL(b.url); if (ban[i] && ban[i].url) URL.revokeObjectURL(ban[i].url); ban[i] = b; nghe(b); },
        loi: function (m) {
          if ($("may") !== o) return; var app = /Zalo|FBAN|FBAV|Messenger|Instagram/i.test(navigator.userAgent), t = m === "chan" ? "Máy chưa cho trang này dùng micro. Em nhờ bố mẹ bấm biểu tượng cạnh địa chỉ trang, chọn cho phép Micro, rồi tải lại trang." : m === "thieu" ? "Máy này không tìm thấy micro." : m === "khong" ? "Trình duyệt này không thu giọng được." : "Micro đang bận hoặc bị lỗi. Em bấm thử lại nhé.";
          if (app || m === "khong") t += " Nếu mở trang từ Zalo hay Messenger, em bấm dấu ba chấm rồi chọn mở bằng trình duyệt (Chrome hoặc Safari).";
          dau("<p>" + t + '</p><button class="nut phu" id="khongthu">Em đọc to rồi, đi tiếp không thu ▶</button>');
        }
      });
    }
    function nhanXet(b) {
      var p = b.phan, m = dai[vai + l.t];
      if (!p.nghe) return ["🔇", "Máy chưa nghe thấy giọng em. Em lại gần micro và nói to hơn nhé."];
      if (p.nho) return ["🔉", "Giọng em hơi nhỏ. Thử nói to hơn một chút nhé."];
      if (p.ngung) return ["⏸️", "Có " + p.ngung + " chỗ em ngừng hơi lâu. Nghe mẫu rồi thử nói liền hơn nhé."];
      if (m && p.dai < m * 0.45) return ["🏃", "Em nói ngắn hơn mẫu nhiều. Nghe lại xem có sót từ nào không nhé."];
      return ["👏", "Giọng em đủ to và nói liền mạch."];
    }
    function nghe(b) {
      var x = nhanXet(b); delete $("may").dataset.thu; if (an && !$("loiem")) $("loi3").innerHTML = tu;
      $("may").innerHTML = song(b.muc, b.phan) + '<p class="nx" role="status">' + x[0] + " " + x[1] + '</p><p class="giua hang"><button class="nut phu" id="toi2">▶ Giọng em</button><button class="nut phu" id="mau">🔊 Giọng mẫu</button></p><p class="giua hang"><button class="nut phu" id="so">👂 Nghe mẫu rồi nghe em</button></p>' + (l.m ? '<p class="meo2">💡 ' + l.m + "</p>" : "") + '<p class="giua hang"><button class="nut ' + (b.phan.nghe ? "phu" : "") + '" id="lai3">🎤 Thu lại</button><button class="nut ' + (b.phan.nghe ? "" : "phu") + '" id="tiep">Dùng bản này ▶</button></p><p class="nho giua">Máy chỉ đo to nhỏ và chỗ ngừng, không chấm phát âm. Em nghe rồi tự so với mẫu nhé.</p>';
      noiMau(); $("toi2").onclick = function () { phat(b); }; $("so").onclick = function () { noi(l.t, vai, false, function () { cho(250, function () { phat(b); }); }); };
      $("lai3").onclick = thu; $("tiep").onclick = function () { i++; buoc(); };
      phat(b);
    }
    if (ban[i] && ban[i].url) nghe(ban[i]); else { dau(); if (!an) noi(l.t, vai); }
  }

  /* ---- diễn cả màn: mau = nghe mẫu, cả hai vai là giọng máy ---- */
  function dien(mau) {
    var k = 0, tong = S.loi.length; lang(); if (mau) S.loi.forEach(function (l) { if (l.lua) c[l.khoa] = C.tron(l.lua)[0].k; });
    C.khiRoi(null); C.man(C.thanh(S.ten, nutNghia) + '<div class="bar"><i id="vach"></i></div><div id="san2"></div><p class="giua" id="day"></p>');
    $("lui").onclick = function () { lang(); bia(S); }; noiNghia(); C.khiRoi(roi);
    if (mau) { $("day").innerHTML = '<button class="nut" id="thoi">Em muốn đóng vai ▶</button>'; $("thoi").onclick = function () { bia(S); }; chieu(); }
    else {
      var n = ban.filter(function (b) { return b && b.url && b.phan.nghe; }).length; daThu = n;
      $("san2").innerHTML = tranh(null) + '<div class="box giua"><h2>🎬 Màn diễn đã sẵn sàng!</h2><p>' + (n ? "Lời của " + S.vai[vai].ten + " là giọng của em." : "Đến lời của " + S.vai[vai].ten + ", em nói to nhé.") + '</p><button class="nut" id="xem">▶ Xem màn diễn</button></div>';
      $("xem").onclick = function () { moKhoa(); chieu(); };
    }
    function chieu() {
      if (k >= tong) return hetMan();
      var l = cau(k), b = !mau && ban[k]; $("san2").innerHTML = tranh(k) + (b ? '<p class="giua viec">' + (b.url ? "🎙️ Giọng của em" : "🗣️ Em nói to nào!") + "</p>" : ""); $("vach").style.width = (k + 1) / tong * 100 + "%";
      var sau = function () { cho(450, function () { k++; chieu(); }); };
      if (b && b.url) phat(b, sau); else if (b) { chay++; cho(1500 + l.t.length * 90, sau); } else noi(l.t, l.v, false, sau);
    }
    function hetMan() {
      if (mau) { $("day").innerHTML = '<button class="nut phu" id="lai4">↩ Nghe lại</button><button class="nut" id="thoi">Em muốn đóng vai ▶</button>'; $("lai4").onclick = function () { dien(true); }; $("thoi").onclick = function () { bia(S); }; return; }
      daXem = true; C.keu("thang");
      $("san2").innerHTML = tranh(null) + '<div class="box giua"><h2>👏 Hết màn!</h2><p class="nho">Nghe lại cho bố mẹ cùng xem nhé. Nhận sao xong thì bản thu tự xóa.</p><button class="nut phu" id="lai4">▶ Xem lại</button><button class="nut" id="nhan">Nhận sao ⭐</button></div>';
      $("lai4").onclick = function () { k = 0; moKhoa(); chieu(); };
      $("nhan").onclick = function () {
        var x = S, cua = S.loi.filter(function (l) { return l.v === vai; }).length, kho = C.p(), them = [], v = vai; kho.dongvai = kho.dongvai || {}; var da = kho.dongvai[S.ma] = kho.dongvai[S.ma] || [];
        if (da.indexOf(v) < 0) { da.push(v); if (da.length === 2) them.push([1, "Đã đóng đủ hai vai"]); }
        if (kieu === 1 && daThu === cua) them.push([1, "Nói theo gợi ý"]);
        C.het(x.ma, daThu === cua ? 3 : daThu ? 2 : 1, them, { dem: "Em đã nói " + cua + " câu, vai " + x.vai[v].ten, choiLai: function () { bia(x); } });
        $("lai").textContent = "Diễn lại hoặc đổi vai"; $("ve").textContent = "Chọn đoạn khác";
      };
    }
  }

  /* khóa màn hình hay chuyển app giữa chừng thì dừng thu, không để micro mở */
  document.addEventListener("visibilitychange", function () { if (document.hidden) G.dung(); });
  window.addEventListener("pagehide", function () { G.huy(); xoaBan(); });

  window.TRO = { ma: "dong-vai-" + window.TRUYEN_LOP, lop: window.TRUYEN_LOP, kieu: be ? "be" : "lon", mon: "", goc: "../../", tu: [], muc: {}, tro: A.map(function (x) { return { ma: x.ma, ten: x.ten, bt: x.bt, mau: x.mau, ta: x.ta }; }), duoi: window.TRUYEN_DUOI };
  C.mo();
})(window.CHOI, window.CANH, window.GHI);

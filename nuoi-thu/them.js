/* Phần chơi cùng thú: hỏi đáp ngay trên con thú, gọi món bằng giọng nói, đi dạo, tiệm đồ, thăm thú của bạn.
   Lời ở noi.js, hình ở ve.js, dùng lại phần thu giọng dong-vai/thu-am.js. Chỉ mở cho lớp có trong NOI.LOP. nha.js đặt window.NHA (các hàm chung) trước khi gọi.
   Bản thu của bé nằm trong bộ nhớ trang, rời màn là xóa, không lưu, không gửi. */
window.THEM = (function () {
  var M = {}, H = window.THU, $ = function (i) { return document.getElementById(i); }, A, esc = function (s) { return NHA.esc(s); }, tron = function (a) { return NHA.tron(a); }, mot = function (a) { return NHA.mot(a); };
  var GOC = window.GIONG_GOC || "giong/", loa, hen = [];

  /* ---- tiếng: một thẻ audio dùng chung, mở khóa ở cú chạm đầu nên Safari vẫn cho phát sau vài giây ---- */
  document.addEventListener("pointerdown", function () { if (loa) return; loa = new Audio(); loa.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA="; loa.play().catch(function () {}); }, { capture: true });
  M.im = function () { if (loa) { loa.onended = loa.onerror = null; loa.pause(); } if (window.speechSynthesis) speechSynthesis.cancel(); };
  function phat(src, xong, hong) {
    M.im(); loa = loa || new Audio(); var roi = false, het = function (ok) { if (roi) return; roi = true; loa.onended = loa.onerror = null; if (!ok && hong) hong(); else if (xong) xong(); };
    loa.onended = function () { het(true); }; loa.onerror = function () { het(false); }; loa.src = src; var p = loa.play(); if (p) p.catch(function (e) { if (e && e.name !== "AbortError") het(false); });
  }
  M.noi = function (vai, cau, xong) { phat(GOC + NOI.ma(vai, cau) + ".mp3", xong, function () { NHA.docAnh(cau); if (xong) setTimeout(xong, 1500); }); };
  var vaiThu = function (loai) { return VE.LOAI[loai].nhom === "be" ? "be" : "lon"; }, cua = function () { return NHA.be() ? "be" : "lon"; };
  /* việc hẹn giờ: rời màn là bỏ hết */
  var sau = function (ms, f) { hen.push(setTimeout(f, ms)); };
  M.don = function () { hen.forEach(clearTimeout); hen = []; M.im(); if (window.GHI) GHI.huy(); boThu(); };

  /* bóng lời tiếng Anh có nút nghe và nút nghĩa */
  M.loi = function (c, them) { return "<span lang='en'>" + esc(c[0]) + "</span>" + (them || "") + '<span class="nutloi"><button class="loa" data-nghe aria-label="Nghe lại">🔊</button><button class="nghia1" data-nghia>Nghĩa</button></span><i class="vi1" hidden>' + esc(c[1]) + "</i>"; };
  M.noiLoi = function (o, vai, c) {   /* gắn nút trong ô o */
    var a = o.querySelector("[data-nghe]"), b = o.querySelector("[data-nghia]"); if (a) a.onclick = function (e) { e.stopPropagation(); M.noi(vai, c[0]); };
    if (b) b.onclick = function (e) { e.stopPropagation(); var i = o.querySelector(".vi1"); i.hidden = !i.hidden; xepBong(); };
  };
  /* đặt hàng bong bóng ngay dưới bóng lời, dù lời dài hay ngắn */
  function xepBong() {
    var o = document.querySelector(".bongs"), l = o && o.parentNode.querySelector(".loi:not([hidden])"); if (!o) return; o.classList.remove("nho1");
    o.style.top = (l ? l.offsetTop + l.offsetHeight : 0) + (o.classList.contains("chu") ? 10 : 24) + "px"; if (o.offsetTop + o.offsetHeight > o.parentNode.clientHeight - 6) o.classList.add("nho1");
  }
  window.addEventListener("resize", xepBong);
  /* hỏi ngay trên con thú: các đáp án là bong bóng quanh đầu thú. nut = [{h, dung, chu}] */
  M.hoi = function (canh, nut, dung, sai) {
    var o = document.createElement("div"), chu = nut.some(function (n) { return n.chu; }); o.className = "bongs" + (chu ? " chu" : ""); canh.classList.add("danghoi");
    o.innerHTML = nut.map(function (n, i) { return '<button data-b="' + i + '" style="animation-delay:' + i * 0.12 + 's">' + n.h + "</button>"; }).join(""); canh.appendChild(o); xepBong();
    o.onclick = function (e) {
      var b = e.target.closest("[data-b]"); if (!b || b.disabled) return;
      if (nut[+b.dataset.b].dung) { o.onclick = null; b.className = "trung1"; sau(450, function () { o.remove(); canh.classList.remove("danghoi"); dung(); }); return; }
      b.disabled = true; NHA.keu("sai"); sai(o);
    };
    return o;
  };

  /* ==== bữa ăn tiếng Anh: thú đòi món → bé chọn → gọi người giao đồ ăn ==== */
  var gan1 = [];   /* món vừa hỏi, tránh lặp */
  M.bua = function (t, an) {
    var ds = NOI.MON[cua()], d = mot(ds.filter(function (x) { return gan1.indexOf(x[0]) < 0; })), c = [d[1], d[2]], vai = vaiThu(t.loai); gan1 = [d[0]].concat(gan1).slice(0, 3);
    NHA.dat("vui", M.loi(c)); NHA.veCanh(t); $("con").onclick = null; if ($("dao")) $("dao").hidden = true; M.noiLoi($("loi"), vai, c); M.noi(vai, c[0]); window.scrollTo(0, 0);
    $("khay").innerHTML = '<div class="box giua"><p class="viec">' + esc(t.ten) + " muốn ăn món nào? Bấm món trên đầu " + esc(t.ten) + ".</p></div>";
    M.hoi($("canh"), tron([d].concat(tron(ds.filter(function (x) { return x !== d; })).slice(0, 2))).map(function (x) { return { h: x[0], dung: x === d }; }), function () { goiMon(t, d, function (coNoi) { giao(t, d[0], function () { an(d[0], coNoi); }); }); },
      function () { $("khay").querySelector(".viec").textContent = "Chưa phải món đó. Bấm 🔊 nghe lại nhé!"; });
  };

  /* ---- gọi món: nghe mẫu, nói, nghe lại; không có mic thì xếp câu ---- */
  var thu = null;
  function boThu() { if (thu) { URL.revokeObjectURL(thu.url); thu = null; } }
  function goiMon(t, d, xong) {
    var cau = d[3], coMic = window.GHI && GHI.co() && !M.tatMic; NHA.dat("vui", M.loi([d[1], d[2]])); NHA.veCanh(t); $("con").onclick = null; M.noiLoi($("loi"), vaiThu(t.loai), [d[1], d[2]]);
    var dau = '<div class="box giua goimon"><p class="viec">📞 Gọi người giao đồ ăn</p><p class="cau1" lang="en">' + esc(cau) + '</p><p class="nho">' + esc(d[4]) + "</p>";
    function mic(tt, loi) {
      var r = thu;
      $("khay").innerHTML = dau + '<div class="hai"><button class="nut phu" id="mau">🔊 Nghe mẫu</button>' + (tt === "thu" ? '<button class="nut thuam" id="dung">⏹ Nói xong</button>' : '<button class="nut thuam" id="noi1">🎤 ' + (r ? "Nói lại" : "Nói theo") + "</button>") + "</div>" +
        (tt === "thu" ? '<div class="vach"><i id="vach"></i></div><p class="nho" id="ghi">Đang nghe ' + NHA.em() + " nói…</p>" : "") + (loi ? '<p class="nhac" role="status">' + loi + "</p>" : "") +
        (r && tt !== "thu" ? '<p class="nho">Nghe thử xem hai câu đã giống nhau chưa:</p><div class="hai sosanh"><button class="nut phu" id="s1">🔊 Mẫu</button><button class="nut phu" id="s2">🔊 Giọng ' + NHA.em() + '</button></div><button class="nut to1 an" id="datmon">🛵 Đặt món</button>' : "") +
        '<p class="nho"><button class="chuyen" id="xep">Không dùng mic, xếp câu</button><br>Giọng của ' + NHA.em() + " không lưu, không gửi đi đâu.</p></div>";
      $("mau").onclick = function () { if (tt === "thu") return; M.noi("mau", cau); }; $("xep").onclick = function () { GHI.huy(); boThu(); xep(); };
      if ($("noi1")) $("noi1").onclick = bat; if ($("dung")) $("dung").onclick = function () { GHI.dung(); };
      if ($("s1")) { $("s1").onclick = function () { M.noi("mau", cau); }; $("s2").onclick = function () { phat(thu.url); }; $("datmon").onclick = function () { M.im(); boThu(); xong(true); }; }
    }
    function bat() {
      M.im(); boThu(); mic("thu"); $("ghi").textContent = "Đang mở mic…";
      GHI.bat({ toiDa: 8, sanSang: function () { if ($("ghi")) $("ghi").textContent = "Đang nghe, " + NHA.em() + " nói đi!"; }, muc: function (v) { if ($("vach")) $("vach").style.width = Math.min(100, v * 420) + "%"; },
        xong: function (r) { if (!$("ghi")) return URL.revokeObjectURL(r.url); if (!r.phan.nghe) { URL.revokeObjectURL(r.url); return mic("", "Chưa nghe thấy gì. " + (NHA.be() ? "Em" : "Bạn") + " lại gần máy và nói to hơn nhé!"); } thu = r; mic(""); M.noi("mau", cau, function () { if (thu === r) phat(r.url); }); },
        loi: function (m) { if (!$("ghi")) return; xep(m === "chan" ? "Máy chưa cho dùng mic. Mình xếp câu thay nhé!" : "Máy này chưa dùng được mic. Mình xếp câu thay nhé!"); } });
    }
    function xep(loi) {
      var goc = cau.replace(/[.!]$/, "").split(" "), tr, dat = []; do { tr = tron(goc); } while (goc.length > 1 && tr.join(" ") === goc.join(" "));
      (function ve(sai) {
        $("khay").innerHTML = dau.replace(/<p class="cau1".*?<\/p>/, "") + (loi ? '<p class="nhac">' + loi + "</p>" : "") + '<p class="viec">' + (sai ? "Chưa đúng thứ tự, thử lại nhé!" : "Bấm các từ để xếp thành câu gọi món") + '</p><div class="xepcau" lang="en">' + goc.map(function (x, i) { return "<span>" + (dat[i] === undefined ? "&nbsp;" : esc(tr[dat[i]])) + "</span>"; }).join("") + '</div><div class="xepcau kho1" lang="en">' + tr.map(function (x, i) { return '<button data-x="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + esc(x) + "</button>"; }).join("") + '</div><button class="nut phu" id="mau">🔊 Nghe câu</button></div>';
        $("mau").onclick = function () { M.noi("mau", cau); };
        $("khay").querySelector(".kho1").onclick = function (e) {
          var b = e.target.closest("[data-x]"); if (!b || b.disabled) return; dat.push(+b.dataset.x); NHA.keu("vuot"); ve();
          if (dat.length < goc.length) return; $("khay").querySelector(".kho1").onclick = null;
          if (dat.map(function (i) { return tr[i]; }).join(" ") === goc.join(" ")) { M.noi("mau", cau); sau(1500, function () { xong(false); }); } else { NHA.keu("sai"); sau(700, function () { dat = []; ve(true); }); }
        };
      })();
    }
    if (coMic) { mic(""); M.noi("mau", cau); } else xep();
  }

  /* ---- người giao đồ ăn chạy tới ---- */
  function giao(t, mon, xong) {
    M.im(); window.scrollTo(0, 0); if ($("dao")) $("dao").hidden = true; $("khay").innerHTML = '<div class="box giua"><p class="viec">🛵 Đồ ăn đang tới…</p></div>'; NHA.dat("thich", ""); NHA.veCanh(t); $("con").onclick = null; $("loi").hidden = true;
    var x = document.createElement("div"); x.className = "xegiao"; x.innerHTML = VE.xeGiao(t.loai === "tho" ? "meo" : "tho") + '<span class="mongiao">' + mon + "</span>"; $("canh").appendChild(x); $("canh").classList.add("danggiao");
    sau(1300, function () { $("loi").hidden = false; $("loi").innerHTML = M.loi(NOI.GIAO); M.noiLoi($("loi"), "giao", NOI.GIAO); $("khay").querySelector(".viec").textContent = "🔔 Kính coong!"; M.noi("giao", NOI.GIAO[0]); });
    sau(3700, function () { x.classList.add("di"); }); sau(4500, function () { $("canh").classList.remove("danggiao"); xong(); });
  }
  M.giao = function (t, mon, xong) { giao(t, mon, xong); };

  /* ==== đi dạo: nhà → công viên → phố → tiệm → nhà, mỗi ngày một lần ==== */
  M.daDi = function (t) { return t.dao === H.ngay(); };
  M.nutDao = function (t) { var r = M.daDi(t); return '<button class="tro goc" id="dao"' + (r ? " disabled" : "") + '><span class="bt">🐾</span><span><b>' + (r ? "Hôm nay đi dạo rồi" : "Dắt " + esc(t.ten) + " đi dạo") + "</b><small>" + (r ? "Mai mình đi tiếp nhé." : "Khoảng 2 phút: công viên, phố và tiệm đồ. Mỗi ngày một lần.") + "</small></span></button>"; };
  var chang, mat, daoT;
  function veDuong(loi, vai, di) {
    var o = $("duong"), t = daoT; o.querySelector(".dai").style.transform = "translateX(-" + chang * 20 + "%)"; o.querySelector(".thudi").className = "thudi" + (di ? " buoc" : ""); o.querySelector(".thudi").innerHTML = VE.thu({ loai: t.loai, bac: H.bac(t), mac: Object.assign({}, t.mac, o.thu1 ? (function () { var x = {}; x[VE.mon(o.thu1)[1]] = o.thu1; return x; })() : {}, mat === "khoc" ? { mat: "" } : {}), mat: mat });
    var l = o.querySelector(".loi"); l.hidden = !loi; if (loi) { l.innerHTML = loi.length === 2 ? M.loi(loi) : loi; if (loi.length === 2) { M.noiLoi(l, vai, loi); M.noi(vai, loi[0]); } }
  }
  M.dao = function () {
    var t = daoT = H.lay(), v = vaiThu(t.loai); if (M.daDi(t) || !H.bac(t)) return; M.don(); chang = 0; mat = "thich";
    $("san").innerHTML = '<div class="tren"><button class="lui" id="lui" aria-label="Về nhà">←</button><b>Đi dạo cùng ' + esc(t.ten) + '</b><span id="buocs"></span></div><div id="duong" class="canh">' + VE.duong(!NHA.be()) + '<div class="thudi"></div>' + VE.dayDat() + '<div class="loi"></div></div><div id="khay"></div>';
    $("lui").onclick = function () { NHA.nha(); window.scrollTo(0, 0); }; window.scrollTo(0, 0); tienDo(); giuKhung();
    veDuong(NOI.CHUNG.di, v); $("khay").innerHTML = '<button class="nut to1 an" id="tiep1">🐾 Đi thôi!</button>'; $("tiep1").onclick = function () { toi(1, congVien); };
  };
  /* khung đường dài hơn màn: máy cũ có thể tự cuộn ngang khi bấm nút, kéo về chỗ cũ */
  function giuKhung() { $("duong").onscroll = function () { this.scrollLeft = 0; this.scrollTop = 0; }; }
  function tienDo() { $("buocs").textContent = "●●●●".slice(0, chang) + "○○○○".slice(chang); }
  function toi(n, f) { $("khay").innerHTML = ""; M.im(); mat = "thich"; chang = n; tienDo(); veDuong("", "", true); sau(2900, f); }
  function khenDi(n, f, nhan) { mat = "thich"; veDuong(NOI.CHUNG.dung, vaiThu(daoT.loai)); NHA.keu("mua"); NHA.tim(5, null, $("duong")); $("khay").innerHTML = '<button class="nut to1 an" id="tiep1">' + (nhan || "🐾 Đi tiếp") + "</button>"; $("tiep1").onclick = function () { toi(n, f); }; }
  function khayChu(s) { $("khay").innerHTML = '<div class="box giua"><p class="viec">' + s + "</p></div>"; }

  function congVien() {
    var ds = NOI.THAY[cua()], d = mot(ds); mat = "vui"; veDuong([d[1], d[2]], vaiThu(daoT.loai)); khayChu(esc(daoT.ten) + " nói về thứ nào? Bấm vào hình.");
    M.hoi($("duong"), tron([d].concat(tron(ds.filter(function (x) { return x !== d; })).slice(0, 2))).map(function (x) { return { h: x[0], dung: x === d }; }), function () { khenDi(2, pho); }, function () { khayChu("Chưa phải. Bấm 🔊 nghe lại nhé!"); });
  }
  function pho() {
    var q = M.toanPho(NHA.lop()); mat = "vui"; veDuong("<b>" + q.de + "</b>"); khayChu("Tính giúp " + esc(daoT.ten) + " rồi đi tiếp nhé.");
    M.hoi($("duong"), nutSo(q), function () { khenDi(3, tiem, "🛍️ Tới tiệm đồ"); }, function () { khayChu(q.goi); });
  }
  var so = function (x) { return x < 0 ? "−" + -x : "" + x; }, ng = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  function nutSo(q) { return tron([q.k].concat(q.sai)).map(function (x) { return { h: so(x), dung: x === q.k, chu: q.dai }; }); }
  function cau(de, k, goi, nhieu) {   /* hai đáp án sai khác nhau, khác đáp án đúng; chỉ có số âm khi đề có số âm */
    var am = k < 0 || /−\d/.test(de.replace(/\d+ ?−/g, "")), ds = (nhieu || []).concat([k + 1, k - 1, k + 2, k + 10]).filter(function (x, i, a) { return x !== k && a.indexOf(x) === i && (am || x >= 0) && x % 1 === 0; }); return { de: de, k: k, sai: ds.slice(0, 2), goi: goi };
  }
  M.toanPho = function (lop) {
    var a, b, c;
    if (lop < 6) return mot([
      function () { a = ng(11, 18); b = ng(3, 9); return cau("Có " + a + " con vịt dưới hồ, " + b + " con lên bờ. Còn mấy con?", a - b, "Lên bờ là bớt đi: " + a + " − " + b + ".", [a - b + ng(1, 2), a - b - 1]); },
      function () { a = ng(6, 9); b = ng(4, 9); return cau("Cây bên trái có " + a + " con chim, cây bên phải có " + b + " con. Tất cả mấy con?", a + b, "Tất cả là gộp lại: " + a + " + " + b + ".", [a + b - 1, a + b + ng(1, 3)]); },
      function () { a = ng(5, 9); b = ng(2, 6); return cau("Xe đỏ có " + a + " bạn. Xe xanh có nhiều hơn " + b + " bạn. Xe xanh có mấy bạn?", a + b, "Nhiều hơn thì cộng thêm: " + a + " + " + b + ".", [a - b > 0 ? a - b : a, a + b + 1]); }])();
    return mot([
      function () { a = -ng(2, 6); b = ng(3, 9); return cau("Sáng sớm trời " + so(a) + " °C, đến trưa tăng thêm " + b + " °C. Trưa bao nhiêu độ?", a + b, "Tăng là cộng: " + so(a) + " + " + b + ".", [-(a + b), a - b]); },
      function () { a = ng(1, 5); b = ng(6, 9); return cau("Trời đang " + a + " °C, đêm giảm " + b + " °C. Đêm bao nhiêu độ?", a - b, "Giảm là trừ: " + a + " − " + b + ".", [b - a, a + b]); },
      function () { a = ng(2, 4) * 5; b = ng(2, 4); return cau("Cứ " + a + " phút có một chuyến xe. Xe vừa đi lúc 7 giờ. Chuyến thứ " + b + " sau đó chạy lúc 7 giờ mấy phút?", a * b, "Mỗi chuyến cách nhau " + a + " phút: " + a + " · " + b + ".", [a * (b - 1), a + b]); },
      function () { a = ng(2, 5) * 6; return cau("Đèn đỏ sáng 4 giây một lần, đèn vàng sáng 6 giây một lần. Cùng sáng một lúc rồi, sau ít nhất mấy giây lại cùng sáng?", 12, "Tìm bội chung nhỏ nhất của 4 và 6.", [24, 10]); }])();
  };
  M.toanTiem = function (lop, ten) {
    var a, b;
    if (lop < 6) return mot([function () { a = ng(3, 9); b = ng(11, 18); while (b - a < 1) b++; return cau(ten + " giá " + a + " đồng. Em đưa " + b + " đồng. Tôi trả lại mấy đồng?", b - a, "Tiền trả lại: " + b + " − " + a + ".", [b - a + 1, b - a - 1]); }, function () { a = ng(4, 9); b = ng(5, 9); return cau(ten + " giá " + a + " đồng, cái hộp giá " + b + " đồng. Mua cả hai hết mấy đồng?", a + b, "Mua cả hai thì cộng: " + a + " + " + b + ".", [a + b - 1, a + b + 2]); }])();
    return mot([function () { a = ng(3, 9) * 10; b = mot([10, 20, 30, 50]); return cau(ten + " giá " + a + " nghìn, giảm " + b + "%. Phải trả mấy nghìn?", a - a * b / 100, "Tiền giảm: " + a + " · " + b + " : 100, rồi lấy " + a + " trừ đi.", [a * b / 100, a - b || a + b]); }, function () { a = ng(6, 15) * 2; b = ng(2, 4); return cau("Mua " + b + " món " + a + " nghìn, đưa 200 nghìn. Tôi trả lại mấy nghìn?", 200 - a * b, "Tính 200 − " + a + " · " + b + ".", [200 - a, a * b]); }])();
  };

  /* ---- tiệm đồ: chọn món, trả lời đúng thì mua được nửa giá; sai thì thú khóc, trả lời câu khác để dỗ ---- */
  M.gia = function (x) { return Math.ceil(x[3] / 2); };
  function tiem() {
    var t = daoT, v = vaiThu(t.loai), con = VE.DO.filter(function (x) { return t.do.indexOf(x[0]) < 0; }).sort(function (a, b) { return a[3] - b[3]; }), sao = H.sao(t), vua = con.filter(function (x) { return M.gia(x) <= sao; }), ds = tron(vua).slice(0, 2);
    con.forEach(function (x) { if (ds.length < 3 && ds.indexOf(x) < 0) ds.push(x); });
    mat = "thich"; veDuong(NOI.CHUNG.tiem, v);
    $("khay").innerHTML = '<div class="box giua"><p class="viec">' + (ds.length ? "Hôm nay tiệm có gì? Trả lời đúng câu đố thì mua được, chỉ nửa giá." : "Nhà mình có đủ đồ rồi! Giải đố lấy kẹo nhé.") + '</p><div class="dos tiemdo">' + ds.map(function (x) { return '<button data-d="' + x[0] + '"' + (M.gia(x) > sao ? " disabled" : "") + ">" + VE.do1(x[0]) + "<b>" + x[2] + "</b><small>" + (M.gia(x) > sao ? "Thiếu " + (M.gia(x) - sao) + " ⭐" : "<s>" + x[3] + "</s> " + M.gia(x) + " ⭐") + "</small></button>"; }).join("") + '<button data-d="keo"><span class="mon">🍭</span><b>Kẹo mút</b><small>Miễn phí</small></button></div><p class="nho">Đang có ' + sao + " ⭐</p></div>";
    $("khay").onclick = function (e) { var b = e.target.closest("[data-d]"); if (!b || b.disabled) return; $("khay").onclick = null; doMon(b.dataset.d === "keo" ? null : VE.mon(b.dataset.d)); };
  }
  function doMon(m) {
    var lan = 0, da = [], chuTiem = document.createElement("div"); chuTiem.className = "chutiem"; chuTiem.innerHTML = VE.thu({ loai: daoT.loai === "cu" ? "meo" : "cu", bac: 3, mac: { mat: "tron", co: "noco" }, mat: "vui" }); $("duong").appendChild(chuTiem); $("duong").classList.add("trongtiem"); $("duong").thu1 = m && m[1] !== "nen" ? m[0] : "";
    mat = "thich"; veDuong(NOI.TIEM, "tiem"); $("khay").innerHTML = '<button class="nut to1 an" id="tiep1">🦉 Nghe câu đố</button>'; $("tiep1").onclick = function () { hoi1(); };
    if (daoT.loai === "cu") $("tiep1").textContent = "🐱 Nghe câu đố";
    function hoi1() {
      var anh = (lan + H.ngay()) % 2 === 0, o; mat = lan ? "khoc" : "vui";
      var dung = function () { mua(); }, sai = function (k) { lan++; o.remove(); $("duong").classList.remove("danghoi"); khoc(k); };
      if (anh) { var ds = NOI.DO[cua()].filter(function (x) { return da.indexOf(x) < 0; }), d = mot(ds.length ? ds : NOI.DO[cua()]); da.push(d); veDuong([d[0], d[1]], "tiem"); o = M.hoi($("duong"), tron([d[2]].concat(d[3])).map(function (x) { return { h: esc(x), dung: x === d[2], chu: 1 }; }), dung, function () { sai("Đáp án là <b lang='en'>" + esc(d[2]) + "</b>. " + esc(d[1])); }); khayChu("Bấm vào câu trả lời đúng."); }
      else { var q = M.toanTiem(NHA.lop(), m && m[1] !== "nen" ? m[2] : "Hộp kẹo"); veDuong("<b>" + q.de + "</b>"); o = M.hoi($("duong"), nutSo(q), dung, function () { sai("Đáp án là <b>" + so(q.k) + "</b>. " + q.goi); }); khayChu("Tính tiền giúp chủ tiệm nhé."); }
    }
    function khoc(giai) {
      mat = "khoc"; veDuong(NOI.CHUNG.khoc, vaiThu(daoT.loai)); $("khay").innerHTML = '<div class="box giua"><p>' + giai + '</p><button class="nut to1 an" id="tiep1">🤗 Dỗ ' + esc(daoT.ten) + ", thử câu khác</button></div>"; $("tiep1").onclick = hoi1;
    }
    function mua() {
      var t = H.lay(), g = m ? M.gia(m) : 0; if (m && (H.sao(t) < g || t.do.indexOf(m[0]) >= 0)) m = null;
      if (m) { t.tieu += g; t.do.push(m[0]); t.mac[m[1]] = m[0]; }
      t.dao = H.ngay(); t.thuong += 2; H.luu(t); daoT = t; $("duong").thu1 = ""; mat = "thich"; veDuong(NOI.CHUNG.camon, vaiThu(t.loai)); NHA.keu("lon"); NHA.tim(12, m ? ["✨", "⭐", "💛"] : ["🍭", "💛"], $("duong"));
      $("khay").innerHTML = '<div class="box giua"><p class="to">' + (m ? "Đã mua " + esc(m[2]) + "!" : esc(t.ten) + " được ăn kẹo!") + '</p><button class="nut to1 an" id="tiep1">🏠 Về nhà</button></div>';
      $("tiep1").onclick = function () { chuTiem.remove(); $("duong").classList.remove("trongtiem"); toi(4, function () { mat = "thich"; veDuong(NOI.CHUNG.ve, vaiThu(t.loai)); $("khay").innerHTML = '<div class="box giua"><p class="to">+2 ⭐ cho chuyến đi dạo</p><button class="nut" id="tiep1">Xong ▶</button></div>'; $("tiep1").onclick = function () { NHA.nha(); window.scrollTo(0, 0); }; }); };
    }
  }

  /* ==== thăm thú của bạn: dữ liệu nằm sau dấu # trong link, trình duyệt không gửi phần này lên máy chủ ==== */
  var B64 = function (s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  M.goiThu = function (t, nhan) { return B64(JSON.stringify([1, t.loai, t.ten, H.bac(t), Object.keys(t.mac).map(function (k) { return t.mac[k]; }), nhan, t.khac.length + 1])); };
  M.moThu = function (s) {   /* chỉ nhận thứ có thật: loài, bậc, món đồ, số thứ tự lời nhắn */
    var m = /(?:^|tham=)([A-Za-z0-9_-]{16,600})\s*$/.exec(String(s).trim()), a, mac = {}; if (!m) return null;
    try { a = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return null; }
    if (!Array.isArray(a) || a[0] !== 1 || typeof a[1] !== "string" || !Object.prototype.hasOwnProperty.call(VE.LOAI, a[1])) return null;
    (Array.isArray(a[4]) ? a[4] : []).slice(0, 6).forEach(function (x) { var d = VE.mon(x); if (d) mac[d[1]] = d[0]; }); if (!mac.nen) mac.nen = "phong";
    return { loai: a[1], ten: String(a[2] || "").replace(/[^\p{L}\p{N} ]/gu, "").slice(0, 12).trim() || "Bé thú", bac: Math.max(0, Math.min(4, Math.floor(+a[3]) || 0)), mac: mac, nhan: NOI.NHAN[a[5]] ? +a[5] : 0, dan: Math.max(1, Math.min(8, Math.floor(+a[6]) || 1)), ma: m[1] };
  };
  M.the = function (t) {   /* thẻ bạn bè ở màn nhà */
    var ds = t.ban || []; return '<div class="box" id="banbe"><h3>💌 Bạn bè</h3>' + (ds.length ? '<div class="canha">' + ds.map(function (x, i) { var b = M.moThu(x.ma); return b ? '<button data-ban="' + i + '">' + VE.thu({ loai: b.loai, bac: b.bac, mac: b.mac }) + "<b>" + esc(b.ten) + "</b><small>" + NHA.bac(b.bac) + "</small></button>" : ""; }).join("") + '</div><p class="nho">Bậc của thú bạn là lúc bạn gửi link.</p>' : '<p class="nho">Gửi link cho bạn, bạn mở ra là thấy ' + esc(t.ten) + " và lời nhắn của " + NHA.em() + '.</p>') + '<button class="nut" id="moi">Mời bạn xem ' + esc(t.ten) + '</button><details><summary>Mở link bạn gửi</summary><textarea id="linkban" rows="2" aria-label="Dán link bạn gửi" placeholder="Dán link vào đây"></textarea><button class="nut phu" id="molink">Đi thăm</button><p id="baoban" aria-live="polite"></p></details></div>';
  };
  M.noiThe = function () {
    if (!$("banbe")) return; $("moi").onclick = function () { M.soan(); };
    $("molink").onclick = function () { var b = M.moThu($("linkban").value); if (b) M.tham(b); else $("baoban").textContent = "Link chưa đúng. Chép lại cả link bạn gửi nhé."; };
    $("banbe").querySelectorAll("[data-ban]").forEach(function (x) { x.onclick = function () { var b = M.moThu(H.lay().ban[+x.dataset.ban].ma); if (b) M.tham(b); }; });
  };
  M.link = function (t, n) { return (window.THU_LINK || location.href.split(/[?#]/)[0]) + "#tham=" + M.goiThu(t, n); };
  M.soan = function (traLoi) {
    M.don(); var t = H.lay(), n = traLoi ? 1 : 0;
    $("san").innerHTML = '<div class="tren"><button class="lui" id="lui" aria-label="Về nhà">←</button><b>Gửi lời nhắn cho bạn</b></div><div id="canh"></div><div class="box"><p class="viec">1. Chọn một câu</p><div class="nhans">' + NOI.NHAN.map(function (x, i) { return '<button data-nh="' + i + '"><b lang="en">' + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></button>"; }).join("") + '</div></div><div class="box giua guibox"><p class="viec">2. Gửi link cho bạn</p><button class="nut to1 an" id="gui">📤 Gửi link</button><textarea id="link" rows="2" readonly aria-label="Link mời bạn"></textarea><button class="nut phu" id="cheplink">Chép link</button><p class="nho">Trong link chỉ có tên thú, bậc, đồ đang mặc và câu ' + NHA.em() + " chọn. Tên thú đừng đặt bằng tên thật nhé. Nhờ ba mẹ gửi giúp qua Zalo.</p>" + (H.xemThu ? '<button class="nut phu" id="nhuban">🔧 Xem như bạn mở link</button>' : "") + "</div>";
    function ve(doc) { NHA.dat("thich", M.loi(NOI.NHAN[n])); NHA.veCanh(t); $("con").onclick = null; $("canh").classList.add("nhoxiu"); M.noiLoi($("loi"), vaiThu(t.loai), NOI.NHAN[n]); $("link").value = M.link(t, n); $("san").querySelectorAll("[data-nh]").forEach(function (b) { b.className = +b.dataset.nh === n ? "on" : ""; }); if (doc) M.noi(vaiThu(t.loai), NOI.NHAN[n][0]); }
    ve(); window.scrollTo(0, 0); $("lui").onclick = function () { NHA.nha(); window.scrollTo(0, 0); };
    $("san").querySelector(".nhans").onclick = function (e) { var b = e.target.closest("[data-nh]"); if (b) { n = +b.dataset.nh; ve(true); } };
    var chep = function () { var o = $("link"), ok = function () { $("cheplink").textContent = "Đã chép ✔"; }; o.select(); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(o.value).then(ok, function () { if (document.execCommand("copy")) ok(); }); else if (document.execCommand("copy")) ok(); };
    $("cheplink").onclick = chep; $("gui").onclick = function () { if (navigator.share) navigator.share({ title: "Thăm thú của mình nhé", url: $("link").value }).catch(function (e) { if (e.name !== "AbortError") chep(); }); else chep(); };
    if ($("nhuban")) $("nhuban").onclick = function () { M.tham(M.moThu($("link").value)); };
  };
  M.tham = function (b) {
    M.don(); var t = H.lay(), c = NOI.NHAN[b.nhan], v = vaiThu(b.loai), coBan = t && t.ban && t.ban.some(function (x) { return x.ma === b.ma; });
    if (t && NOI.co(NHA.lop()) && !coBan) {   /* cất vào sổ: cùng loài cùng tên thì thay bản mới */
      t.ban = [{ ma: b.ma }].concat((t.ban || []).filter(function (x) { var y = M.moThu(x.ma); return y && !(y.loai === b.loai && y.ten === b.ten); })).slice(0, 12); H.luu(t);
    }
    $("tieude").textContent = "Thăm " + b.ten; $("phude").textContent = NHA.bac(b.bac); $("sao").hidden = true;
    $("san").innerHTML = '<div id="canh" class="canh">' + VE.canh(b.mac.nen) + (t && H.bac(t) ? '<div class="banphu">' + VE.thu({ loai: t.loai, bac: H.bac(t), mac: t.mac, mat: "thich" }) + "</div>" : "") + '<div class="loi" id="loi">' + M.loi(c) + '</div><button class="conthu" id="con" aria-label="Vuốt ve ' + esc(b.ten) + '">' + VE.thu({ loai: b.loai, bac: b.bac, mac: b.mac, mat: "vui" }) + '</button></div><div class="box giua"><h2>' + esc(b.ten) + '</h2><p class="to">' + VE.LOAI[b.loai].ten + " · Bậc " + b.bac + " trên 4: " + NHA.bac(b.bac) + '</p><p class="nho">' + (b.dan > 1 ? "Nhà bạn đang nuôi " + b.dan + " con. " : "") + "Đây là lúc bạn gửi link.</p>" + (t ? (NOI.co(NHA.lop()) ? '<button class="nut to1 an" id="tralo">💌 Gửi lời nhắn lại</button>' : "") + '<button class="nut phu" id="venha">🏠 Về nhà mình</button>' : '<button class="nut to1 an" id="venha">🥚 Nuôi một bạn của mình</button>') + "</div>" + (/Zalo|FBAN|FBAV/i.test(navigator.userAgent) ? '<p class="meo">💡 Trang đang mở trong Zalo nên chưa thấy thú của mình. Muốn cất bạn này vào nhà thì chép link, rồi dán vào mục Bạn bè trong trình duyệt hay dùng.</p>' : "");
    M.noiLoi($("loi"), v, c); window.scrollTo(0, 0);
    $("con").onclick = function () { NHA.keu("vuot"); $("con").classList.remove("nhun"); void $("con").offsetWidth; $("con").classList.add("nhun"); NHA.tim(4); M.noi(v, c[0]); };
    $("venha").onclick = function () { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} NHA.nha(); window.scrollTo(0, 0); }; if ($("tralo")) $("tralo").onclick = function () { M.soan(true); };
  };
  return M;
})();

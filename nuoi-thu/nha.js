/* Trang nhà của thú: nhận trứng, cho ăn, tủ đồ. Dùng thu.js (lưu) và ve.js (hình).
   Địa chỉ: ?lop=2 ; thêm &xemthu=1 để mở bản xem thử (kho riêng, có nút tua thời gian). */
(function () {
  var H = THU, $ = function (i) { return document.getElementById(i); }, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var mot = function (a) { return a[Math.floor(Math.random() * a.length)]; }, tron = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var lop, be, em, moc = 0, xem = null, cho = "dau", noi = "", mat = "vui", TEN, BAC;
  function lopCu() { try { return +localStorage.getItem("rua3c-lop"); } catch (e) { return 0; } }
  function dat(l) {
  lop = l || +((/[?&]lop=(\d+)/.exec(location.search) || [])[1] || (H.lay() || {}).lop || lopCu() || 2); H.xemLop = lop; be = lop < 6; em = be ? "em" : "bạn"; cho = "dau"; document.body.className = be ? "be" : "lon";
  TEN = be ? ["Bông", "Mochi", "Sữa", "Cốm", "Bắp", "Kẹo", "Dừa", "Mít"] : ["Astro", "Pixel", "Luna", "Bão", "Nova", "Tia", "Sao Băng", "Mây"];
  BAC = be ? ["Quả trứng", "Em bé", "Bạn nhỏ", "Bạn lớn", "Siêu bạn"] : ["Quả trứng", "Sơ sinh", "Tập sự", "Trưởng thành", "Huyền thoại"];
  }

  var am;
  function keu(k) { try { am = am || new (window.AudioContext || window.webkitAudioContext)(); if (am.state === "suspended") am.resume(); ({ an: [330, 300, 340], lon: [523, 659, 784, 1047], sai: [240, 200], mua: [660, 880], vuot: [740] }[k]).forEach(function (f, i) { var o = am.createOscillator(), g = am.createGain(), t = am.currentTime + i * 0.12; o.frequency.value = f; g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.17); o.connect(g); g.connect(am.destination); o.start(t); o.stop(t + 0.2); }); } catch (e) {} }
  function docAnh(s) { if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(s), v = speechSynthesis.getVoices().find(function (x) { return /^en/.test(x.lang); }); u.lang = "en-GB"; if (v) u.voice = v; u.rate = 0.85; speechSynthesis.speak(u); }

 /* các hàm chung cho them.js (hỏi đáp, đi dạo, thăm bạn) */
  var MOI = function () { return !!(window.NOI && window.THEM && NOI.co(lop)); };
  window.NHA = { esc: esc, mot: mot, tron: tron, keu: keu, docAnh: docAnh, lop: function () { return lop; }, be: function () { return be; }, em: function () { return em; }, bac: function (b) { return BAC[b]; }, dat: function (m, n) { mat = m; noi = n; }, veCanh: function (t, x) { veCanh(t, x); }, tim: function (n, k, o) { tim(n, k, o); }, nha: function () { nha(); } };

  /* ---- món ăn: mỗi bữa thú hỏi đúng một câu nhỏ ---- */
  var ANH_BE = [["🍎", "an apple"], ["🍌", "a banana"], ["🍰", "a cake"], ["🥛", "some milk"], ["🐟", "a fish"], ["🍇", "some grapes"], ["🍕", "a pizza"], ["🍚", "some rice"], ["🥚", "an egg"], ["🍪", "a cookie"]];
  var ANH_LON = [["🍋", "It is yellow and very sour.", "a lemon"], ["🥕", "It is an orange vegetable. Rabbits love it.", "a carrot"], ["🍯", "Bees make it, and it is very sweet.", "honey"], ["🍞", "You need it to make a sandwich.", "bread"], ["🧀", "It is made from milk, and mice like it.", "cheese"], ["🍉", "It is big, green outside and red inside.", "a watermelon"], ["🌶️", "Be careful! It is very hot and spicy.", "a chilli"], ["🍦", "It is cold and sweet. It melts in the sun.", "ice cream"]];
  var ANH_CAO = [["🍵", "It is made from dried leaves and boiling water.", "tea"], ["🥚", "Its shell is fragile, and it is rich in protein.", "an egg"], ["🍄", "It looks like a plant, but it is actually a fungus.", "a mushroom"], ["🧂", "It is a mineral used to season and preserve food.", "salt"], ["🥑", "It is a creamy green fruit that is high in healthy fats.", "an avocado"], ["🧄", "It has a strong smell, and vampires are said to hate it.", "garlic"], ["🍇", "They grow in bunches and can be turned into wine.", "grapes"], ["🍫", "It is produced from cocoa beans.", "chocolate"]];
  function cauAnh() {
    var ds = tron(be ? ANH_BE : lop < 9 ? ANH_LON : ANH_CAO).slice(0, 3), d = ds[0];
    return { hoi: be ? "I want <b>" + d[1] + "</b>, please!" : "<b>" + d[1] + "</b>", doc: be ? "I want " + d[1] + ", please!" : d[1], nut: tron(ds).map(function (x) { return { h: '<span class="mon">' + x[0] + "</span>", dung: x === d }; }), an: d[0], khen: be ? "Yummy, " + d[1] + "!" : "Yes, it’s " + d[2] + "!", goi: be ? "Chưa phải món đó, nghe lại nhé!" : "Not this one. Đọc lại gợi ý nhé!" };
  }
  function cauToan() {
    var x = 0, c = 0, N = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }, am1 = function (x) { return x < 0 ? "−" + -x : "" + x; }, a, b, k, de, qua = mot(["🍓", "🍪", "🍒", "🍑"]), sai;
    if (lop === 1) { a = N(1, 6); b = N(1, 4); k = a + b; de = a + " + " + b; }
    else if (lop === 2) { if (N(0, 1)) { a = N(6, 9); b = N(4, 9); k = a + b; de = a + " + " + b; } else { a = N(11, 18); b = N(3, 9); k = a - b; de = a + " − " + b; } }
    else if (lop < 6) { a = N(3, 9); b = N(3, 9); if (N(0, 1)) { k = a * b; de = a + " × " + b; } else { k = a; de = a * b + " : " + b; } if (lop === 5) { c = N(2, 9); k += c; de += " + " + c; } }
    else if (lop === 6) { do { a = N(-9, 9); b = N(2, 9); k = N(0, 1) ? a + b : a - b; de = k === a + b ? am1(a) + " + " + b : am1(a) + " − " + b; } while (!a || !k); }
    else if (lop < 9) { a = N(2, 6); b = N(2, 5); c = N(1, 9); k = N(0, 1) ? a * a - c : -a * b + c; if (!k) k = c = 0; if (!c) { c = a * a - 1; k = 1; } de = k === a * a - c ? a + "² − " + c : "−" + a + " · " + b + " + " + c; }
    else if (lop === 9) { a = N(2, 12); b = N(1, 9); k = a + b; de = "√" + a * a + " + " + b; }
    else { a = N(2, 6); b = N(2, 9); if (lop > 10 && N(0, 1)) { k = b; de = "log₂ " + Math.pow(2, b); } else { k = N(2, 9); x = a * k + b; } }
    do { sai = [k + mot([-2, -1, 1, 2]), be ? k + mot([-3, 3, 4]) : -k]; } while (sai[0] === sai[1] || sai[0] === k || (be && (sai[0] < 0 || sai[1] < 0)));
    if (x) return ra("Nạp cho mình x đơn vị ⚡ với <b>" + a + "x + " + b + " = " + x + "</b>", "x = " + k + ". Chuẩn!");
    return ra(be ? "Cho mình <b>" + de + "</b> " + qua + " nhé!" : "Nạp cho mình <b>" + de + "</b> đơn vị ⚡", be ? "Đủ " + k + " rồi, ngon quá!" : de + " = " + am1(k) + ". Chuẩn!");
    function ra(hoi, khen) { return { hoi: hoi, khen: khen, nut: tron([k].concat(sai)).map(function (x) { return { h: '<span class="mon so">' + am1(x) + "</span><small>" + (be ? qua : "⚡") + "</small>", dung: x === k }; }), an: be ? qua : "⚡", goi: be ? "Chưa đúng số mình cần, đếm lại nhé!" : "Chưa khớp, tính lại nhé!" }; }
  }

  /* ---- màn nhận trứng ---- */
  function nhan(cu) {   /* cu = nhà đang có, khi nhận thêm con mới */
    var co = cu ? [cu].concat(cu.khac) : [], nhom = be ? "be" : "lon", ds = Object.keys(VE.LOAI).filter(function (k) { return (cu || VE.LOAI[k].nhom === nhom) && !co.some(function (x) { return x.loai === k; }); }).sort(function (a, b) { return (VE.LOAI[b].nhom === nhom) - (VE.LOAI[a].nhom === nhom); }), TEN1 = TEN.filter(function (x) { return !co.some(function (y) { return y.ten === x; }); }), chon = ds[0], ten = mot(TEN1);
    $("phude").textContent = "";
    $("tieude").textContent = be ? "Nuôi thú bằng việc học" : "Bạn đồng hành"; $("sao").hidden = true;
    function ve() {
      $("san").innerHTML = (cu ? '<div class="tren"><button class="lui" id="lui" aria-label="Về nhà">←</button><b>Nhận thêm một bạn</b></div>' : "") + '<div class="box giua">' + (cu ? "" : oLop()) + "<h2>" + (cu ? "Ai sẽ về nhà cùng " + esc(cu.ten) + "?" : be ? "Em muốn nuôi bạn nào?" : "Chọn bạn đồng hành") + '</h2><p class="nho">' + (cu ? "Bạn cũ vẫn ở trong nhà, sao và tủ đồ dùng chung. Món học được sẽ cho bạn đang chăm ăn." : be ? "Mỗi ngày học 5 phút là thú được ăn và lớn lên." : "Học đều mỗi ngày, bạn đồng hành sẽ tiến hóa qua 4 bậc.") + '</p><div class="chonthu">' + ds.map(function (k) { return '<button data-k="' + k + '" class="' + (k === chon ? "on" : "") + '" aria-pressed="' + (k === chon) + '">' + VE.thu({ loai: k, bac: 2, mat: k === chon ? "thich" : "vui" }) + "<b>" + VE.LOAI[k].ten + "</b></button>"; }).join("") + '</div><h3>Đặt tên</h3><div class="ten1"><input id="ten" maxlength="12" value="' + esc(ten) + '" aria-label="Tên thú"><button class="nut phu" id="doi">🎲 Tên khác</button></div><p class="nho">Tên cho thú thôi nhé, đừng ghi tên thật của ' + em + '.</p><button class="nut to1" id="nhan">🥚 Nhận trứng</button></div>' + (cu ? "" : '<details class="box"><summary>Đã có thú ở máy khác?</summary>' + oMa() + "</details>" + thanhXem()); noiXem();
      $("san").querySelectorAll("[data-k]").forEach(function (b) { b.onclick = function () { ten = $("ten").value; chon = b.dataset.k; ve(); }; });
      $("doi").onclick = function () { var c = $("ten").value; do { ten = mot(TEN1); } while (ten === c); $("ten").value = ten; };
      $("nhan").onclick = function () { var tn = $("ten").value.trim() || TEN1[0]; if (cu) H.themThu(H.lay(), chon, tn); else H.luu(H.tao(chon, tn, lop)); keu("lon"); noi = ""; nha(); window.scrollTo(0, 0); };
      if (cu) $("lui").onclick = function () { nha(); window.scrollTo(0, 0); }; else { noiMa(); noiLop(); }
    }
    ve(); if (cu) window.scrollTo(0, 0);
  }
  function oLop() { return '<label class="olop">' + Em() + ' học lớp <select id="olop">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (l) { return "<option" + (l === lop ? " selected" : "") + ">" + l + "</option>"; }).join("") + "</select></label>"; }
  function Em() { return be ? "Em" : "Bạn"; }
  function oMa() { return '<textarea id="vao" rows="2" aria-label="Dán mã" placeholder="Dán mã THU-… vào đây"></textarea><button class="nut phu" id="nhap">Lấy lại thú</button><p id="bao" aria-live="polite"></p>'; }
  function noiLop() { $("olop").onchange = function () { var t = H.lay(); dat(+this.value); t = H.xemThu ? null : H.lay(); if (t) { t.lop = lop; H.luu(t); } nha(); window.scrollTo(0, 0); }; }
  function noiMa() { $("nhap").onclick = function () { var t = H.maVao($("vao").value, lop); if (t && VE.LOAI[t.loai]) { t.do = t.do.filter(VE.mon); t.khac = t.khac.filter(function (x) { return VE.LOAI[x.loai]; }); [t].concat(t.khac).forEach(function (x) { Object.keys(x.mac).forEach(function (k) { if (!VE.mon(x.mac[k])) delete x.mac[k]; }); }); H.luu(t); nha(); window.scrollTo(0, 0); } else $("bao").textContent = "Mã chưa đúng. Kiểm tra lại xem đã dán đủ cả mã chưa."; }; }

  /* ---- màn nhà ---- */
  function loiChao(t) {
    var c = H.con(t), b = H.bac(t), vang = t.cuoi && H.ngay() - t.cuoi > 1;
    if (!b) return t.ke.length ? "Cạch… cạch… Có tiếng gõ trong trứng!" : "Trứng đang ấm dần. Học " + Math.ceil(c / 60) + " phút nữa là nở.";
    if (t.ke.length) return be ? "Mình ngửi thấy mùi thơm quá!" : "Có năng lượng mới rồi, nạp thôi!";
    if (c < 0) return "Mình no rồi! Mai gặp lại " + em + " nhé.";
    if (vang) return "Mình vừa ngủ một giấc thật dài. Vui quá, " + em + " đã về!";
    return H.daRa(t) ? "Ngon quá! Học thêm " + Math.ceil(c / 60) + " phút là có bữa phụ." : be ? "Mình hơi đói. Học cùng mình " + Math.ceil(c / 60) + " phút nhé?" : "Cần " + Math.ceil(c / 60) + " phút học để nạp năng lượng hôm nay.";
  }
  function canh(t, them) {
    var m = Object.assign({}, t.mac); if (xem) m[VE.mon(xem)[1]] = xem;
    var nha1 = t.khac.map(function (x, i) { return [x, i]; }).slice(-2).map(function (z, k) { var x = z[0]; return '<button class="banphu' + (k ? " phai" : "") + '" data-doi="' + z[1] + '" aria-label="Chăm ' + esc(x.ten) + '">' + VE.thu({ loai: x.loai, bac: H.bac(x), mac: x.mac, mat: mat === "thich" ? "thich" : "vui" }) + "</button>"; }).join("");
    return VE.canh(m.nen) + nha1 + '<div class="loi" id="loi" aria-live="polite">' + (noi || esc(loiChao(t))) + '</div><button class="conthu' + (them || "") + '" id="con" aria-label="' + (H.bac(t) ? "Vuốt ve " + esc(t.ten) : "Quả trứng") + '">' + VE.thu({ loai: t.loai, bac: H.bac(t), mat: mat, mac: m }) + "</button>";
  }
  function veCanh(t, them) { $("canh").innerHTML = canh(t, them); $("canh").className = "canh " + (H.bac(t) ? "b" + H.bac(t) : "trungnam") + (t.ke.length && !H.bac(t) ? " sapno" : ""); $("con").onclick = vuot; $("canh").querySelectorAll("[data-doi]").forEach(function (b) { b.onclick = function () { if ($("nhathu")) doi(+b.dataset.doi); }; }); $("sao").innerHTML = "⭐ " + H.sao(t); }
  function doi(i) { var t = H.lay(); H.doiThu(t, i); keu("vuot"); nha(); window.scrollTo(0, 0); }
  function theNha(t) {
    var ca = [t].concat(t.khac), con = ca.filter(function (x) { return H.bac(x) < 3; })[0], het = ca.length >= Object.keys(VE.LOAI).length;
    return '<div class="box" id="nhathu"><h3>Cả nhà (' + ca.length + ')</h3><div class="canha">' + ca.map(function (x, i) { return '<button ' + (i ? 'data-n1="' + (i - 1) + '"' : "disabled") + ' class="' + (i ? "" : "on") + '">' + VE.thu({ loai: x.loai, bac: H.bac(x), mac: x.mac }) + "<b>" + esc(x.ten) + "</b><small>" + (i ? BAC[H.bac(x)] : "Đang chăm") + "</small></button>"; }).join("") +
      (het ? "" : '<button id="them"' + (con ? " disabled" : "") + ' class="them"><i>' + (con ? "🔒" : "🥚") + "</i><b>" + (con ? "Bạn mới" : "Nhận thêm") + "</b><small>" + (con ? "Còn " + (H.MOC[3] - con.lon) + " bữa" : "Có trứng mới!") + "</small></button>") + '</div><p class="nho">' + (het ? "Đủ cả " + ca.length + " bạn rồi, giỏi quá!" : con ? "Nuôi " + esc(con.ten) + " tới “" + BAC[3] + "” là được nhận thêm một bạn." : "Cả nhà đã lớn, " + em + " nhận thêm một bạn mới được rồi.") + (ca.length > 1 ? " Bấm vào một bạn để chăm bạn đó." : "") + "</p></div>";
  }
  function vuot() {
    var t = H.lay(); if (!H.bac(t)) { if (t.ke.length) return no(); $("con").classList.remove("lac"); void $("con").offsetWidth; $("con").classList.add("lac"); return; }
    clearTimeout(moc); if (MOI() && Math.random() < 0.7) { var c = mot(NOI.CHAO[be ? "be" : "lon"]); mat = "thich"; noi = THEM.loi(c); veCanh(t, " nhun"); tim(4); var v = VE.LOAI[t.loai].nhom === "be" ? "be" : "lon"; THEM.noiLoi($("loi"), v, c); THEM.noi(v, c[0]); moc = setTimeout(function () { mat = "vui"; noi = ""; if ($("nhathu")) veCanh(H.lay()); }, 7000); return; }
    keu("vuot"); mat = "thich"; noi = esc(mot(be ? ["Hi hi, nhột quá!", "Mình thích " + em + " lắm!", "Hôm nay " + em + " học gì vui không?", "Ôm một cái nào!"] : ["Sẵn sàng chưa? Mình thì rồi!", "Tiếp tục nhé, bạn đang làm rất tốt.", "Một chút mỗi ngày là đủ.", "Đập tay cái nào!"])); veCanh(t, " nhun"); tim(4);
    clearTimeout(moc); moc = setTimeout(function () { mat = "vui"; noi = ""; if ($("canh")) veCanh(H.lay()); }, 2200);
  }
  function tim(n, ky, o) { o = o || $("canh"); if (!o) return; for (var i = 0; i < n; i++) { var s = document.createElement("span"); s.className = "tim"; s.textContent = ky ? mot(ky) : "❤️"; s.style.left = 25 + Math.random() * 50 + "%"; s.style.animationDelay = i * 0.09 + "s"; o.appendChild(s); setTimeout(function (x) { x.remove(); }, 2200, s); } }

  function nha() {
    if (window.THEM) THEM.don(); var t = H.lay(); if (!t) return nhan(); clearTimeout(moc); xem = null; noi = ""; mat = "vui";
    var b = H.bac(t), c = H.con(t), n = H.nay(t), sau = H.MOC[b + 1], hom = H.ngay(), phut = Math.floor((n[0] + n[1]) / 60);
    $("tieude").textContent = b ? t.ten : "Trứng " + t.ten; $("phude").textContent = BAC[b] + (t.chuoi > 1 ? " · 🔥 " + t.chuoi + " ngày liền" : ""); $("sao").hidden = false;
    var viec = t.ke.length ? '<button class="nut to1 an" id="an">' + (b ? (be ? "🍽️ Cho " + esc(t.ten) + " ăn" : "⚡ Nạp năng lượng") : "🐣 Xem trứng nở") + (t.ke.length > 1 ? " (" + t.ke.length + ")" : "") + "</button>" :
      '<div class="box hocbox"><p class="to">' + (c < 0 ? "Hôm nay đủ rồi, nghỉ thôi! 🌙" : !b ? "Học để trứng nở" : H.daRa(t) ? "Bữa phụ (không bắt buộc)" : be ? "Học để kiếm bữa ăn" : "Mục tiêu hôm nay") + '</p><div class="bar"><i style="width:' + (c < 0 ? 100 : Math.max(2, 100 - c / (t.muc * 0.6))) + '%"></i></div><p class="nho">' + (c < 0 ? "Hôm nay " + em + " đã học " + phut + " phút." : "Còn " + Math.ceil(c / 60) + " phút. Học cả hai môn, mỗi môn từ 2 phút, thì được bữa đủ chất: thêm 4 ⭐ thay vì 2 ⭐.") + '</p><div class="hai"><a class="nut" id="hocanh" href="../tieng-anh-' + lop + '/tro-choi.html">🇬🇧 Tiếng Anh</a><a class="nut" id="hoctoan" href="../toan/lop-' + lop + '/tro-choi.html">🧮 Toán</a></div></div>';
    var tuan = "", T = ["T5", "T6", "T7", "CN", "T2", "T3", "T4"];   /* ngày 0 (1/1/1970) là thứ Năm */
    for (var i = 6; i >= 0; i--) { var x = t.nk[hom - i] || [0, 0], p = Math.floor((x[0] + x[1]) / 60), du = x[0] + x[1] >= t.muc * 60; tuan += '<span class="' + (du ? "du" : "") + (i ? "" : " nay") + '"><small>' + T[(hom - i) % 7] + "</small><b>" + (du ? "✔" : p || "·") + "</b><small>" + p + "’</small></span>"; }
    $("san").innerHTML = '<div id="canh"></div><div id="khay">' + viec + "</div>" + (b && MOI() ? THEM.nutDao(t) : "") + thanhXem() +
      (b ? '<button class="tro goc" id="tu"><span class="bt">🎩</span><span><b>Tủ đồ của ' + esc(t.ten) + "</b><small>Mũ, kính, áo choàng, chỗ ở mới. Đang có " + H.sao(t) + " ⭐ để đổi.</small></span></button>" : "") + theNha(t) + (b && MOI() ? THEM.the(t) : "") +
      '<div class="box"><h3>Lớn lên</h3><div class="bacs">' + H.MOC.map(function (m, k) { return '<span class="' + (k <= b ? "co" : "") + (k === b ? " nay" : "") + '">' + VE.thu({ loai: t.loai, bac: k }) + "<small>" + BAC[k] + "</small></span>"; }).join("") + '</div><p class="nho giua">' + (sau ? "Còn " + (sau - t.lon) + " bữa chính nữa thì " + (b ? "lên “" + BAC[b + 1] + "”" : "trứng nở") + ". Mỗi ngày học được một bữa chính." : esc(t.ten) + " đã lớn hết cỡ rồi!") + '</p><h3>7 ngày qua (số phút học)</h3><div class="tuan">' + tuan + "</div>" +
      (be ? "" : '<h3>Mục tiêu mỗi ngày</h3><div class="nhanh chon1" id="muc">' + [5, 10, 15].map(function (m) { return '<button data-m="' + m + '" class="' + (t.muc === m ? "on" : "") + '">' + m + " phút</button>"; }).join("") + "</div>") + "</div>" +
      '<details class="box"><summary>Đổi lớp, đổi bạn chơi, cất mã</summary>' + oLop() + '<p class="nho">Dùng chung máy thì mỗi bạn chọn một con vật, giống bên trò chơi. Mỗi bạn nuôi một thú riêng.</p><div class="vats">' + (H.xemThu ? [] : ["🐢", "🦊", "🐼", "🐯"]).map(function (v, k) { var y = H.lay(k); return '<button data-n="' + k + '" class="' + (k === H.nguoi() ? "on" : "") + '">' + v + "<small>" + (y ? esc(y.ten) : "Chưa có") + "</small></button>"; }).join("") + '</div><h3>Mã của thú</h3><p class="nho">Thú chỉ sống trên máy này. Chép mã cất đi để phòng khi đổi máy.</p><textarea id="ma" readonly rows="2" aria-label="Mã của thú">' + H.maRa(t) + '</textarea><button class="nut" id="chep">Chép mã</button><h3>Nhập mã đã cất</h3><p class="nho">Thú trong mã sẽ thay cho thú đang có.</p>' + oMa() + "</details>";
    veCanh(t); noiMa(); noiXem(); noiLop();
    $("san").querySelectorAll("[data-n1]").forEach(function (x) { x.onclick = function () { doi(+x.dataset.n1); }; }); if ($("them")) $("them").onclick = function () { nhan(H.lay()); };
    if ($("an")) $("an").onclick = b ? moBua : no; if ($("tu")) $("tu").onclick = tuDo; if (b && MOI()) { $("dao").onclick = THEM.dao; THEM.noiThe(); }
    $("san").querySelectorAll("[data-n]").forEach(function (x) { x.onclick = function () { H.doiNguoi(+x.dataset.n); nha(); window.scrollTo(0, 0); }; });
    if ($("muc")) $("muc").onclick = function (e) { var x = e.target.closest("[data-m]"); if (!x) return; var y = H.lay(); y.muc = +x.dataset.m; H.luu(y); H.hoc(0, 0); var cu = window.scrollY; nha(); window.scrollTo(0, cu); };
    $("chep").onclick = function () { var m = $("ma"); m.select(); var ok = function () { $("chep").textContent = "Đã chép ✔"; }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.value).then(ok, function () { if (document.execCommand("copy")) ok(); }); else if (document.execCommand("copy")) ok(); };
  }

  /* trứng nở */
  function no() {
    var t = H.lay(); $("khay").innerHTML = ""; $("con").onclick = null; $("con").classList.add("lac3"); $("loi").textContent = "Rắc… rắc…"; keu("an");
    setTimeout(function () { H.an(t); lenBac(t, "Chào " + em + "! Mình là " + t.ten + "."); }, 1500);
  }
  function lenBac(t, cau) {
    mat = "thich"; noi = esc(cau); veCanh(t, " hien"); keu("lon"); tim(16, ["⭐", "✨", "🎉", "💛"]);
    $("tieude").textContent = t.ten; $("phude").textContent = BAC[H.bac(t)];
    $("khay").innerHTML = '<div class="box giua"><h2>' + (H.bac(t) === 1 ? "Trứng nở rồi!" : H.bac(t) === 3 && H.duocNhan(t) ? esc(t.ten) + " lớn rồi! Nhà mình nhận thêm được một bạn mới." : esc(t.ten) + (be ? " lớn thêm rồi!" : " lên bậc mới!")) + '</h2><p class="to">' + BAC[H.bac(t)] + '</p><button class="nut" id="xong">Tiếp ▶</button></div>'; $("xong").onclick = function () { nha(); window.scrollTo(0, 0); };
  }
  /* một bữa ăn */
  function moBua() {
    clearTimeout(moc); var t = H.lay(), x = t.ke[0], anh = x.m === "anh" || (x.m === "ca" && Math.random() < 0.5); if (anh && MOI()) return THEM.bua(t, function (mon, coNoi) { if (coNoi) t.thuong += 1; anMon({ an: mon, doc: 1, khen: NOI.CHUNG.ngon[0], noi: coNoi }); });
    var q = anh ? cauAnh() : cauToan(); mat = "vui"; noi = q.hoi + (q.doc ? ' <button class="loa" id="loa" aria-label="Nghe">🔊</button>' : ""); veCanh(t); $("con").onclick = null; window.scrollTo(0, 0);
    if (q.doc) { $("loa").onclick = function () { docAnh(q.doc); }; docAnh(q.doc); }
    $("khay").innerHTML = '<div class="box giua"><p class="viec">' + (x.m === "ca" ? "🍱 Bữa đủ chất: " : x.c ? "" : "Bữa phụ: ") + (be ? "chọn món " : "chọn đúng thứ ") + esc(t.ten) + ' cần</p><div class="mons">' + q.nut.map(function (n, i) { return '<button data-i="' + i + '">' + n.h + "</button>"; }).join("") + "</div></div>";
    $("khay").onclick = function (e) {
      var b = e.target.closest("[data-i]"); if (!b || b.disabled) return;
      if (!q.nut[+b.dataset.i].dung) { b.disabled = true; keu("sai"); $("con").classList.remove("lac"); void $("con").offsetWidth; $("con").classList.add("lac"); $("khay").querySelector(".viec").textContent = q.goi; return; }
      $("khay").onclick = null; if (MOI()) THEM.giao(t, q.an, function () { anMon(q); }); else anMon(q);
    };
    function anMon(q) {
      var r = H.an(t); $("khay").innerHTML = "";
      mat = "an"; noi = be || q.doc ? "Nhom nhom…" : "Đang nạp…"; veCanh(t); var f = document.createElement("span"); f.className = "bay"; f.textContent = q.an; $("canh").appendChild(f); keu("an"); setTimeout(keu, 600, "an");
      setTimeout(function () {
        f.remove(); if (r.lon) return lenBac(t, be ? "Oa, mình lớn hơn rồi này!" : "Cảm nhận được sức mạnh mới!");
        mat = "thich"; noi = esc(q.khen); veCanh(t, " nhun"); tim(7); if (q.noi !== undefined) THEM.noi(VE.LOAI[t.loai].nhom === "be" ? "be" : "lon", q.khen); keu("mua");
        $("khay").innerHTML = '<div class="box giua"><p class="to">+' + r.sao + " ⭐ " + (r.mon.m === "ca" ? "cho bữa đủ chất" : "cho bữa này") + (q.noi ? "<br>+1 ⭐ vì đã nói tiếng Anh" : "") + '</p><button class="nut" id="xong">Tiếp ▶</button></div>'; $("xong").onclick = function () { nha(); window.scrollTo(0, 0); };
      }, 1700);
    };
  }

  /* ---- tủ đồ: bấm để mặc thử, đủ sao thì đổi ---- */
  function tuDo() {
    if (window.THEM) THEM.don(); clearTimeout(moc); noi = ""; mat = "vui"; var t = H.lay(), sao = H.sao(t), m = xem && VE.mon(xem);
    $("san").innerHTML = '<div class="tren"><button class="lui" id="lui" aria-label="Về nhà">←</button><b>Tủ đồ</b><span>⭐ ' + sao + '</span></div><div class="dinh"><div id="canh"></div></div><div class="nhanh chon1 cho">' + VE.CHO.map(function (c) { return '<button data-c="' + c[0] + '" class="' + (c[0] === cho ? "on" : "") + '">' + c[1] + "</button>"; }).join("") + '</div><div class="dos">' + VE.DO.filter(function (x) { return x[1] === cho; }).map(function (x) { var co = t.do.indexOf(x[0]) >= 0, mac = t.mac[x[1]] === x[0]; return '<button data-d="' + x[0] + '" class="' + (xem === x[0] ? "thu1 " : "") + (mac ? "mac" : "") + '">' + VE.do1(x[0]) + "<b>" + x[2] + "</b><small>" + (mac ? (x[1] === "nen" ? "Đang ở" : "Đang mặc ✔") : co ? "Đã có" : x[3] + " ⭐") + "</small></button>"; }).join("") + "</div>" +
      (m ? '<div class="mua"><div><span><b>' + m[2] + "</b><br>" + (sao >= m[3] ? "Đổi bằng " + m[3] + " ⭐" : "Còn thiếu " + (m[3] - sao) + " ⭐. Chơi trò học để kiếm sao nhé.") + "</span>" + (sao >= m[3] ? '<button class="nut" id="mua">Đổi</button>' : "") + '<button class="nut phu" id="thoi">Thôi</button></div></div>' : "");
    noi = m ? (sao >= m[3] ? "Hợp với mình không?" : "Đẹp quá! Để dành sao nhé.") : "Hôm nay mặc gì đây?"; veCanh(t); $("canh").className += " nhoxiu";
    $("lui").onclick = function () { nha(); window.scrollTo(0, 0); };
    var lai = function () { var y = window.scrollY; tuDo(); window.scrollTo(0, y); };
    $("san").querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { cho = b.dataset.c; xem = null; lai(); }; });
    $("san").querySelectorAll("[data-d]").forEach(function (b) { b.onclick = function () {
      var x = VE.mon(b.dataset.d), y = H.lay();
      if (y.do.indexOf(x[0]) < 0) xem = x[0]; else { xem = null; if (y.mac[x[1]] === x[0]) { if (x[1] !== "nen") delete y.mac[x[1]]; } else y.mac[x[1]] = x[0]; H.luu(y); keu("vuot"); } lai();
    }; });
    if ($("thoi")) $("thoi").onclick = function () { xem = null; lai(); };
    if ($("mua")) $("mua").onclick = function () { var y = H.lay(); if (H.sao(y) < m[3] || y.do.indexOf(m[0]) >= 0) return; y.tieu += m[3]; y.do.push(m[0]); y.mac[m[1]] = m[0]; H.luu(y); xem = null; keu("mua"); lai(); tim(8, ["✨", "⭐"]); };
  }

  /* ---- bản xem thử cho người lớn ---- */
  function thanhXem() {
    if (!H.xemThu) return ""; var n = function (i, t) { return '<button class="nut phu" id="' + i + '">' + t + "</button>"; }, m = function (l) { return '<button data-xl="' + l + '" class="' + (l === lop ? "on" : "") + '">Lớp ' + l + "</button>"; };
    return '<div class="box xemthu"><h3>🔧 Xem thử</h3><p class="nho">Khung này chỉ có ở bản xem thử, để tua nhanh khỏi phải học thật.</p>' + (H.lay() ? n("x1", "+5 phút Tiếng Anh") + n("x2", "+5 phút Toán") + n("x3", "Sang ngày mai") + n("x6", "Nuôi nhanh 10 ngày") + n("x4", "+50 ⭐") + n("x5", "Nuôi lại từ trứng") : "") + '<div class="nhanh chon1 xl">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m).join("") + "</div></div>";
  }
  function noiXem() {
    if (!H.xemThu) return; var len = function () { nha(); window.scrollTo(0, 0); }, f = function (i, g) { if ($(i)) $(i).onclick = function (e) { e.preventDefault(); g(); len(); }; };
    $("san").querySelectorAll("[data-xl]").forEach(function (b) { b.onclick = function () { dat(+b.dataset.xl); len(); }; });
    var anh = function () { H.hoc(0, 300); }, toan = function () { H.hoc(1, 300); };
    f("x1", anh); f("x2", toan); f("hocanh", anh); f("hoctoan", toan); f("x3", H.sangMai); f("x6", function () { for (var i = 0; i < 10; i++) { anh(); toan(); var t = H.lay(); while (t.ke.length) H.an(t); H.sangMai(); } }); f("x4", function () { var t = H.lay(); t.thuong += 50; H.luu(t); }); f("x5", H.xoaMau);
  }

  dat(); var khach = window.THEM && /[#&]tham=/.test(location.hash) && THEM.moThu(location.hash); if (khach) THEM.tham(khach); else nha();
  window.addEventListener("hashchange", function () { var k = window.THEM && /tham=/.test(location.hash) && THEM.moThu(location.hash); if (k) THEM.tham(k); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) nha(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && $("tu")) nha(); });
})();

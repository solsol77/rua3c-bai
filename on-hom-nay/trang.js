/* Trang Ôn hôm nay: mỗi ngày tối đa 10 câu bé từng sai, trộn Tiếng Anh và Toán. Lịch và chỗ lưu ở so.js.
   Nội dung lấy thẳng từ tieng-anh-N/noi-dung.js và toan/lop-N/cN.js nên sửa bài ở đó là phần ôn đổi theo.
   Càng về sau hỏi càng khó: nghe, nhìn hình → điền câu → tự xếp chữ. Toán thì ra câu cùng dạng với số mới. */
(function () {
  var A = TOAN, $ = function (i) { return document.getElementById(i); }, esc = A.esc, tron = A.tron, mot = A.mot;
  var ND = {}, lop = 0, coLoa = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  var goc = function (l, m) { return "../" + (m === "a" ? "tieng-anh-" : "toan/lop-") + l + "/"; };

  /* ---- nạp nội dung của một lớp ---- */
  function nap(url, xong) { if (window.NAP_SAN) return window.NAP_SAN(url, xong); var s = document.createElement("script"); s.src = url; s.onload = function () { xong(true); }; s.onerror = function () { xong(false); }; document.body.appendChild(s); }
  function napHet(ds, xong) { var ok = true; (function tiep(i) { if (i === ds.length) return xong(ok); nap(ds[i], function (r) { ok = ok && r; tiep(i + 1); }); })(0); }
  function laySach(l, xong) {
    if (ND[l]) return dat(ND[l]); window.CAC_BAI = []; A.CH = {}; window.TOAN_LOP = null;
    napHet([goc(l, "a") + "noi-dung.js", goc(l, "t") + "muc-luc.js"], function (ok) {
      if (!ok || !window.TOAN_LOP) return loiMang(l); var L = TOAN_LOP; baiUnit(1);
      var n = { bai: CAC_BAI, xepMax: BAI.xepMax, toan: L, ch: A.CH };
      napHet(L.chuong.map(function (c, i) { return c.san && !c.gop ? goc(l, "t") + "c" + (i + 1) + ".js" : ""; }).filter(Boolean), function (ok) { if (!ok) return loiMang(l); ND[l] = n; dat(n); });
    });
    function dat(n) { window.CAC_BAI = n.bai; window.TOAN_LOP = n.toan; A.CH = n.ch; xong(); }
  }
  function loiMang(l) { $("app").innerHTML = '<div class="box chinh1"><h2>Chưa tải được bài</h2><p>Em kiểm tra mạng rồi thử lại nhé. Sổ ôn vẫn còn nguyên.</p><button class="nut" id="thulai">Thử lại</button></div>'; $("thulai").onclick = function () { mo(l); }; }

  /* khóa trong sổ → câu trong bài; null nếu bài không còn câu đó */
  function tim(k) {
    var id = k.slice(2), r = null;
    if (k[0] === "a") {
      CAC_BAI.forEach(function (b, i) { b.tu.concat(b.np).forEach(function (w) { if ((w.id || w.w) === id || w.w + "@" + b.ma === id) r = { k: k, w: w, b: b, nguon: "Tiếng Anh · Unit " + (i + 1), nhom: "Tiếng Anh, Unit " + (i + 1), ten: w.np ? "câu “" + w.cau.replace(/[{}]/g, "") + "”" : w.w }; }); });
      return r;
    }
    var m = /^(\d+)\.(.+)$/.exec(id), c = m && A.CH[m[1]], d = c && c.dang.filter(function (d) { return d.id === m[2]; })[0]; if (!d) return null;
    return { k: k, d: d, nguon: "Toán · " + c.bai[d.b], nhom: "Toán, " + c.bai[d.b], ten: c.bai[d.b] };
  }

  /* ---- trang đầu ---- */
  function mo(l) {
    lop = l; var phu = $("phu"); speechSynthesisTat();
    if (!ON.co(l)) {
      phu.textContent = "Đang thử ở lớp 2 và lớp 6";
      $("app").innerHTML = '<div class="box chinh1"><h2>Em học lớp mấy?</h2><p>Phần ôn đang mở cho các lớp này trước.</p><div class="hang1">' + ON.LOP.map(function (x) { return '<button class="nut" data-l="' + x + '">Lớp ' + x + "</button>"; }).join("") + "</div></div>";
      $("app").querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { mo(+b.dataset.l); }; }); return;
    }
    RUA_HOC.lop = l; phu.textContent = "Lớp " + l + " · Tiếng Anh và Toán"; ON.nhapCu(l);
    $("app").innerHTML = '<p class="giua">Đang mở sổ…</p>'; laySach(l, dau);
  }
  function speechSynthesisTat() { if (coLoa) speechSynthesis.cancel(); }
  function dau() {
    var x = ON.lay(lop); ON.bo(lop, Object.keys(x.c).concat(Object.keys(x.nho)).filter(function (k) { return !tim(k); })); x = ON.lay(lop);
    var d = ON.dem(lop), ds = ON.denHen(lop), n = Math.min(ds.length, ON.MOI), h = "", hai = '<div class="hang1"><a class="nut" href="' + goc(lop, "a") + '">🇬🇧 Tiếng Anh lớp ' + lop + '</a><a class="nut" href="' + goc(lop, "t") + '">🧮 Toán lớp ' + lop + "</a></div>";
    var bac = [0, 0, 0, 0]; Object.keys(x.c).forEach(function (k) { bac[x.c[k][0]]++; });
    if (n && !d.xong) { var a = ds.slice(0, n).filter(function (k) { return k[0] === "a"; }).length; h = "<h2>Hôm nay ôn " + n + " câu</h2><p>" + [a ? a + " câu Tiếng Anh" : "", n - a ? n - a + " câu Toán" : ""].filter(Boolean).join(", ") + '. Đây là những câu em từng làm sai.</p><button class="nut" id="bd">Bắt đầu ▶</button>'; }
    else if (d.xong) h = "<h2>Hôm nay ôn xong rồi ✔</h2><p>" + (n ? "Còn " + ds.length + " câu nữa, để mai ôn cũng được." : d.so ? "Lần ôn tới: " + henNgay(d.sau) + "." : "Sổ không còn câu nào cần ôn. Giỏi quá!") + "</p>" + (n ? '<button class="nut phu" id="bd">Ôn thêm ' + n + " câu</button>" : "");
    else if (d.so) h = "<h2>Hôm nay chưa có câu nào tới hẹn</h2><p>Lần ôn tới: " + henNgay(d.sau) + ". Hôm nay em học bài mới nhé.</p>" + hai;
    else h = "<h2>Sổ ôn " + (d.nho ? "đang trống" : "chưa có câu nào") + "</h2><p>Em làm phiếu hoặc chơi trò chơi. Câu nào sai sẽ tự vào đây để mai ôn lại.</p>" + hai;
    $("app").innerHTML = '<div class="box chinh1">' + h + "</div>" + '<div id="thuan"></div>' +
      '<div class="box"><h3>Đường tới “Đã nhớ”</h3><ol class="duong">' + ["Mới sai", "Đúng 1 lần", "Đúng 2 lần", "Đúng 3 lần"].map(function (t, i) { return '<li class="' + (bac[i] ? "co" : "") + '"><b>' + bac[i] + "</b><small>" + t + "</small></li>"; }).join("") + '<li class="' + (d.nho ? "nho1" : "") + '"><b>' + d.nho + '</b><small>Đã nhớ</small></li></ol><p class="ghichu">Mỗi lần đúng, câu đó đợi lâu hơn mới hỏi lại: 1 ngày, 3 ngày, rồi 7 ngày. Câu nào sai thì mai hỏi lại từ đầu.</p>' +
      (d.nho ? "<details><summary>Xem những phần đã nhớ</summary><div class=\"nhan\">" + tenGon(Object.keys(x.nho)).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div></details>" : "") + "</div>" +
      '<div class="box"><h3>👨‍👩‍👧 Tóm tắt cho ba mẹ</h3><textarea id="tom" readonly aria-label="Tóm tắt tuần này"></textarea><button class="nut" id="chep">Chép để gửi Zalo</button><p class="ghichu" id="baoChep" role="status">Đoạn chữ này không có tên của bé. Chỉ gửi đi khi mình tự dán.</p></div>';
    var t = $("tom"); t.value = tomTat(); t.style.height = t.scrollHeight + 6 + "px"; $("chep").onclick = chep;
    if ($("bd")) $("bd").onclick = function () { batDau(ds.slice(0, n)); };
    veThu(); window.scrollTo(0, 0);
  }
  function henNgay(n) { return n === 1 ? "ngày mai" : "sau " + n + " ngày nữa"; }
  function tenGon(ks) { return ks.map(function (k) { return tim(k); }).filter(Boolean).map(function (q) { return q.d ? "Toán: " + q.ten : q.ten; }).filter(function (t, i, a) { return a.indexOf(t) === i; }); }

  /* ---- tóm tắt 7 ngày cho ba mẹ ---- */
  function tomTat() {
    var x = ON.lay(lop), n = ON.ngay(), ngayChu = function (d) { d = new Date(d * 864e5); return d.getUTCDate() + "/" + (d.getUTCMonth() + 1); }, buoi = 0, lam = 0, dung = 0, i, r = [];
    for (i = 0; i < 7; i++) { var g = x.nk[n - i]; if (g && g[0]) { buoi++; lam += g[0]; dung += g[1]; } }
    r.push("🐢 Góc luyện tập Rùa 3C, lớp " + lop, "Từ " + ngayChu(n - 6) + " đến " + ngayChu(n) + ":");
    r.push(buoi ? "• Con ôn " + buoi + " ngày, " + lam + " câu, đúng ngay " + dung + " câu (" + Math.round(dung / lam * 100) + "%)." : "• Tuần này con chưa ôn buổi nào.");
    var moi = Object.keys(x.nho).filter(function (k) { return x.nho[k] > n - 7; }), ten = tenGon(moi);
    if (moi.length) r.push("• Nhớ chắc thêm " + moi.length + " câu: " + ten.slice(0, 6).join(", ") + (ten.length > 6 ? "…" : "."));
    var ks = Object.keys(x.c), a = ks.filter(function (k) { return k[0] === "a"; }).length, nhom = {};
    if (ks.length) r.push("• Đang ôn " + ks.length + " câu (Tiếng Anh " + a + ", Toán " + (ks.length - a) + ").");
    ks.forEach(function (k) { if (x.c[k][0]) return; var q = tim(k); if (q) nhom[q.nhom] = (nhom[q.nhom] || 0) + x.c[k][2]; });
    var yeu = Object.keys(nhom).filter(function (k) { return nhom[k] > 1; }).sort(function (p, q) { return nhom[q] - nhom[p]; }).slice(0, 2);
    if (yeu.length) r.push("• Nên xem lại cùng con: " + yeu.join("; ") + ".");
    var t = null, p = 0; try { t = THU.lay(); } catch (e) {} if (t) for (i = 0; i < 7; i++) { g = t.nk[n - i]; if (g) p += g[0] + g[1]; }
    if (p >= 60) r.push("• Tổng thời gian học trên trang: " + Math.floor(p / 60) + " phút.");
    return r.join("\n");
  }
  function chep() {
    var m = $("tom"), ok = function () { $("baoChep").textContent = "Đã chép ✔ Mở Zalo rồi dán vào tin nhắn."; }, tay = function () { m.focus(); m.select(); m.setSelectionRange(0, m.value.length); var r = false; try { r = document.execCommand("copy"); } catch (e) {} if (r) ok(); else $("baoChep").textContent = "Máy không cho chép tự động. Giữ vào đoạn chữ, chọn tất cả rồi chép."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.value).then(ok, tay); else tay();
  }

  /* ---- bánh cho thú ---- */
  function veThu() {
    var o = $("thuan"); if (!o || !ON.conBanh(lop)) return; var t = null; try { t = THU.lay(); if (t && !VE.LOAI[t.loai]) t = null; } catch (e) {}
    if (!t) { o.innerHTML = '<div class="box giua"><h3>🧁 Có một cái bánh trí nhớ!</h3><p>Em nhận một quả trứng để có thú ăn bánh nhé.</p><a class="nut" style="display:inline-block;text-decoration:none" href="../nuoi-thu/?lop=' + lop + '">🥚 Nhận trứng</a></div>'; return; }
    var b = THU.bac(t), ten = b ? esc(t.ten) : "trứng " + esc(t.ten), hinh = function (mat) { return '<div class="con">' + VE.thu({ loai: t.loai, bac: THU.bac(t), mac: t.mac, mat: mat }) + "</div>"; };
    o.innerHTML = '<div class="box giua"><h3 id="tt">🧁 Bánh trí nhớ của ' + ten + '</h3><div class="oThu" id="ot">' + VE.canh(t.mac.nen) + hinh("vui") + '</div><button class="nut" id="choan">' + (b ? "Cho " + ten + " ăn bánh" : "Đặt bánh cạnh trứng") + "</button></div>";
    $("choan").onclick = function () {
      if (!ON.conBanh(lop)) return; this.remove(); ON.nhanBanh(lop); t = THU.lay(); var r = THU.anBanh(t);   /* đọc lại: phút học vừa được cộng thêm */
      $("ot").innerHTML = VE.canh(t.mac.nen) + hinh("an") + '<span class="banh">🧁</span>';
      setTimeout(function () { if (!$("ot")) return; $("ot").innerHTML = VE.canh(t.mac.nen) + hinh("thich"); $("ot").classList.add("vui"); $("tt").textContent = (r.lon ? "Trứng nở rồi! Chào em, mình là " + t.ten + "." : "Ngon quá, cảm ơn em!") + " +" + r.sao + " ⭐"; }, 1500);
    };
  }

  /* ---- một lượt ôn ---- */
  var Q, vt, dung, nhoMoi, tong;
  function batDau(ks) {
    var x = ON.lay(lop); Q = ks.map(function (k) { var q = tim(k); q.buoc = x.c[k][0]; return q; }); tong = Q.length; vt = 0; dung = 0; nhoMoi = []; ra();
  }
  function hopLe(w, l) { return !(w.loai && w.loai.indexOf(l) < 0) && !(l === "nghe" && !coLoa) && !(l === "xep" && (w.w.replace(/ /g, "").length > ND[lop].xepMax || w.w.split(" ").length > 2)); }
  function dangAnh(q) {
    if (q.w.np) return "dien"; var thu = [["nghe", "nhin"], ["nhin", "dien"], ["dien", "xep"], ["xep", "dien"]][q.lai ? 0 : q.buoc].filter(function (l) { return l !== q.cu && hopLe(q.w, l); });
    return thu.length ? (q.buoc === 3 ? thu[0] : mot(thu)) : ["nhin", "dien", "ds"].filter(function (l) { return hopLe(q.w, l) && l !== "ds"; })[0] || "dien";
  }
  /* phương án sai: cùng nhóm, rồi cùng unit, rồi các unit khác; bỏ từ dễ lẫn */
  function khac(q, n) {
    var w = q.w, r = [], lan = function (a, b) { return a.w === b.w || a.vi === b.vi || a.pic.h === b.pic.h && a.pic.n === b.pic.n || a.tranh.indexOf(b.w) >= 0 || b.tranh.indexOf(a.w) >= 0; };
    var them = function (ds) { tron(ds).forEach(function (x) { if (r.length < n && !lan(x, w) && !r.some(function (y) { return y.w === x.w || y.pic.h === x.pic.h && y.pic.n === x.pic.n; })) r.push(x); }); };
    if (w.doi) them(q.b.tu.filter(function (x) { return w.doi.indexOf(x.w) >= 0; })); else { them(q.b.tu.filter(function (x) { return x.g === w.g; })); them(q.b.tu); CAC_BAI.forEach(function (b) { them(b.tu); }); }
    return r;
  }
  function hinh(p) {
    var img = '<img src="' + (window.HINH_SAN ? window.HINH_SAN(lop, p.h) : goc(lop, "a") + "hinh/" + p.h + ".svg") + '" alt="">';
    return '<div class="pic' + (p.n ? " dem" + (p.n < 5 ? " it" : "") : "") + '">' + new Array((p.n || 1) + 1).join(img) + "</div>";
  }
  function doc(t) {
    if (!coLoa) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices(), g = function (l) { return v.find(function (x) { return x.lang.replace("_", "-").indexOf(l) === 0; }); }, c = g("en-GB") || g("en");
    u.lang = "en-GB"; if (c) u.voice = c; u.rate = 0.85; speechSynthesis.speak(u);
  }
  if (coLoa) speechSynthesis.getVoices();

  function ra() {
    var q = Q[vt], stt = Math.min(vt + 1, tong); RUA_HOC.mon = q.d ? 1 : 0;
    $("app").innerHTML = '<div class="box" id="hoi"><div class="dau"><span>' + (q.lai ? "🔁 Làm lại câu vừa sai" : "Câu " + stt + "/" + tong) + "</span><span>Đúng ngay: " + dung + '</span></div><div class="bar"><i style="width:' + Math.min(vt, tong) / tong * 100 + '%"></i></div><p class="nguon">' + esc(q.nguon) + '</p><p class="viec" id="viec"></p><div id="de"></div><div id="tl"></div><div id="fb" aria-live="polite"></div></div>';
    if (q.d) { q.m = A.tao(q.d); $("viec").textContent = A.viec(q.m); A.ve(q.m, $("de"), $("tl"), cham); } else raAnh(q);
    $("hoi").scrollIntoView({ block: "start" });
  }
  function raAnh(q) {
    var w = q.w, l = q.l = dangAnh(q), nut = function (x) { return '<button data-w="' + esc(x.w || x) + '">' + esc(x.w || x) + "</button>"; };
    $("viec").textContent = { nghe: "Em nghe rồi chọn hình đúng", nhin: "Từ nào đúng với hình?", dien: "Chọn từ điền vào chỗ trống", xep: "Bấm các chữ cái để xếp thành từ" }[l];
    if (l === "xep") { $("de").innerHTML = hinh(w.pic) + '<div class="cau">' + esc(w.vi) + "</div>"; return xepChu(w); }
    if (l === "nghe") { $("de").innerHTML = '<div class="giua"><button class="nut" id="nghe">🔊 Nghe lại</button></div>'; $("nghe").onclick = function () { doc(w.w); }; doc(w.w); }
    else if (l === "nhin") $("de").innerHTML = hinh(w.pic);
    else { $("de").innerHTML = (w.cohinh ? hinh(w.pic) : "") + '<div class="cau">' + esc(w.cau).replace(/\{.+?\}/, '<span class="trong">&nbsp;</span>').replace(/[{}]/g, "") + "</div>" + '<p class="giua ipa">' + esc(w.cauvi) + "</p>"; }
    var ds = l === "dien" ? w.nhieu.concat(w.w) : khac(q, 3).concat(w);
    $("tl").innerHTML = '<div class="chon' + (l === "dien" ? " ba" : "") + '">' + tron(ds).map(l === "nghe" ? function (x) { return '<button data-w="' + esc(x.w) + '" aria-label="Hình">' + hinh(x.pic) + "</button>"; } : nut).join("") + "</div>";
    $("tl").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return; $("tl").onclick = null; var ok = b.dataset.w === w.w; if (!ok) b.className = "no";
      $("tl").querySelectorAll("button").forEach(function (x) { if (x.dataset.w === w.w) x.className = "ok"; }); cham(ok);
    };
  }
  function xepChu(w) {
    var g = w.w.replace(/ /g, "").split(""), chu, dat = [], het = false; do { chu = tron(g); } while (g.length > 2 && chu.join("") === g.join("") && g.some(function (c) { return c !== g[0]; }));
    function ve() {
      var k = 0; $("tl").innerHTML = '<div class="o">' + w.w.split("").map(function (c) { if (c === " ") return "<u></u>"; var d = dat[k]; return '<button data-k="' + k++ + '" aria-label="Ô chữ">' + (d === undefined ? "" : chu[d]) + "</button>"; }).join("") + '</div><div class="chu">' + chu.map(function (c, i) { return '<button data-i="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + c + "</button>"; }).join("") + "</div>";
    }
    $("tl").onclick = function (e) {
      var b = e.target.closest("button"); if (!b || het) return;
      if (b.dataset.i) dat.push(+b.dataset.i); else if (+b.dataset.k < dat.length) dat.splice(+b.dataset.k, 1); else return; ve();
      if (dat.length === g.length) { het = true; cham(dat.map(function (i) { return chu[i]; }).join("") === g.join("")); }
    };
    ve();
  }

  function cham(ok) {
    var q = Q[vt], w = q.w, r = ON.cham(lop, q.k, ok, !q.lai);
    if (ok && !q.lai) dung++; if (r.nho) nhoMoi.push(q.d ? "Toán: " + q.ten : q.ten);
    if (!ok && !q.lai) { var l = tim(q.k); l.buoc = 0; l.lai = true; l.cu = q.l; Q.push(l); }
    var g = q.d ? (ok ? "" : "<p>Đáp án: <b>" + A.dapChu(q.m) + '</b></p>') + '<div class="giai">' + A.M(q.m.giai) + "</div>" :
      "<p><b>" + esc(w.w) + "</b>" + (w.np ? "" : ' <span class="ipa">' + w.ipa + "</span> – " + esc(w.vi)) + ' <button class="loa" id="loa" aria-label="Nghe">🔊</button></p><p>' + esc(w.cau.replace(/[{}]/g, "")) + '<br><span class="ipa">' + esc(w.cauvi) + "</span></p>" + (w.np ? "<p>📘 " + esc(w.ghi) + "</p>" : "");
    $("fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '"><p><b>' + (ok ? "✔ Đúng rồi!" : "✘ Chưa đúng.") + "</b></p>" + g + '<p class="henlai">' + (r.nho ? "🎉 Câu này vào mục Đã nhớ!" : ok && !q.lai ? "Hẹn gặp lại " + (r.hen === 1 ? "ngày mai" : "sau " + r.hen + " ngày") + "." : ok ? "Mai mình hỏi lại câu này nhé." : q.lai ? "Không sao, mai mình ôn lại câu này." : "Lát nữa em làm lại câu này nhé.") + '</p></div><div class="tiep"><button class="nut" id="tiep">' + (vt + 1 < Q.length ? "Câu tiếp ▶" : "Xong ▶") + "</button></div>";
    if ($("loa")) { var noi = w.np ? w.cau.replace(/[{}]/g, "") : w.w; $("loa").onclick = function () { doc(noi); }; if (ok || q.l !== "nghe") doc(noi); }
    $("tiep").onclick = function () { vt++; if (vt < Q.length) ra(); else het(); };
    $("tiep").focus({ preventScroll: true }); $("tiep").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function het() {
    speechSynthesisTat(); ON.xong(lop);
    $("app").innerHTML = '<div class="box giua"><h2>Ôn xong rồi!</h2><div class="diem">' + dung + "/" + tong + "</div><p>" + (dung === tong ? "Đúng hết ngay lần đầu, giỏi quá!" : "Câu nào chưa đúng, mai mình hỏi lại. Sai rồi ôn lại là cách nhớ lâu nhất.") + "</p>" + (nhoMoi.length ? "<b>Vừa nhớ chắc</b><div class=\"on-lai\">" + nhoMoi.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" : "") + '</div><div id="thuan"></div><p class="giua"><button class="nut phu" id="ve">Xem sổ ôn</button></p>';
    $("ve").onclick = dau; veThu(); window.scrollTo(0, 0);
  }

  window.ON_MO = mo;
  var chon = +((/[?&]lop=(\d+)/.exec(location.search) || [])[1] || 0); if (!chon) try { chon = +localStorage.getItem("rua3c-lop") || 0; } catch (e) {}
  if (!window.NAP_SAN) mo(chon);
  window.addEventListener("pageshow", function (e) { if (e.persisted && !$("hoi")) mo(lop); });
})();

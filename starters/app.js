/* Khuôn chung cho mọi chủ đề Starters và Movers (trang movers/ cũng nạp file này).
   Mỗi trang chủ đề đặt window.BAI = {ma, ten, nhom:[[mã,tên]], tu:[…]} rồi nạp file này.
   Một từ: {w, ipa, vi, g: nhóm, pic, cau, cauvi, nhieu}
     pic   : {h:"cow"} hình trong hinh/ | {v:"car", c:"red"} đồ vật tô màu | {h:"duck", n:5} đếm số lượng
     cau   : câu có {từ cần điền}; cauvi: nghĩa câu; nhieu: 2 từ gây nhiễu chắc chắn SAI với câu đó
     dung / sai(x): câu đúng, câu sai cho dạng Đúng/Sai
   Tùy chọn: BAI.bo = tên bộ (mặc định "starters"); BAI.np = câu ngữ pháp, BAI.npmuc = mục ghi nhớ (xem bai.js)
     BAI.so = số câu một phiếu (mặc định 20); BAI.kho = từ của bài khác để lấy thêm phương án sai khi nhóm ít từ
     BAI.xepMax = số chữ cái tối đa của dạng xếp chữ (mặc định 9); BAI.be = true: trang cho bé lớp 1, có nút nghe câu hỏi và hiện nghĩa ở câu mẫu */
(function () {
  var B = window.BAI, W = B.tu, NP = B.np || [], N = B.so || 20, KEY = (B.bo || "starters") + "-" + B.ma;
  var khoa = function (w) { return w.id || w.w; };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tron = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var mot = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var tim = function (w, g) { return W.find(function (x) { return x.w === w && x.g === g; }) || { w: w }; };

  /* ---- hình ---- */
  var MAU = { red: "#e0312e", yellow: "#ffd21f", blue: "#2468d8", green: "#2f9e44", orange: "#fb8516", pink: "#ff8fc0", purple: "#8338c9", brown: "#8a5328", black: "#222", white: "#fff", grey: "#9aa0a8" };
  var VE = {
    car: '<path d="M12 62V48q0-7 8-8l10-2 12-15q3-4 8-4h22q5 0 8 4l11 15 9 3q8 2 8 9v12z" fill="@"/><path d="M39 38l9-11h11v11zM64 38V27h9l8 11z" fill="#dff1ff"/><circle cx="33" cy="63" r="10" fill="#444"/><circle cx="87" cy="63" r="10" fill="#444"/><circle cx="33" cy="63" r="4" fill="#ddd"/><circle cx="87" cy="63" r="4" fill="#ddd"/>',
    kite: '<path d="M60 4l27 32-27 36-27-36z" fill="@"/><path d="M60 4v68M33 36h54" fill="none"/><path d="M60 72q-10 7 0 12t-2 12" fill="none"/>',
    ball: '<circle cx="60" cy="48" r="38" fill="@"/><path d="M60 10q-28 38 0 76M60 10q28 38 0 76M22 48h76" fill="none"/>',
    boat: '<path d="M14 62h92l-14 24H30z" fill="@"/><path d="M58 8v54" fill="none"/><path d="M63 12l30 42H63z" fill="@"/><path d="M53 22v32H28z" fill="@"/>'
  };
  function hinh(p) {
    if (p.v) return '<div class="pic"><svg viewBox="0 0 120 100" stroke="#3a3f5c" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true">' + VE[p.v].replace(/@/g, MAU[p.c]) + "</svg></div>";
    var img = '<img src="hinh/' + p.h + '.svg" alt="" loading="lazy">';
    if (!p.n) return '<div class="pic">' + img + "</div>";
    return '<div class="pic dem' + (p.n < 5 ? " it" : "") + '">' + new Array(p.n + 1).join(img) + "</div>";
  }

  /* ---- đọc ---- */
  var coLoa = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window, cham = false;
  function doc(t) {
    if (!coLoa) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices(), g = function (l) { return v.find(function (x) { return x.lang.replace("_", "-").indexOf(l) === 0; }); };
    u.lang = "en-GB"; var chon = g("en-GB") || g("en"); if (chon) u.voice = chon;
    u.rate = cham ? 0.6 : 0.85; speechSynthesis.speak(u);
  }
  if (coLoa) speechSynthesis.getVoices();

  /* ---- lưu trên máy của bé ---- */
  function lay() { try { return JSON.parse(localStorage.getItem(KEY)) || { sai: {}, lan: [] }; } catch (e) { return { sai: {}, lan: [] }; } }
  function luu(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  var day = function (w) { return w.cau.replace(/[{}]/g, ""); };

  /* ---- khung trang ---- */
  $("app").innerHTML =
    '<div class="tabs"><button id="t1" class="on">🃏 Thẻ từ</button><button id="t2">✏️ Luyện tập</button><button id="cham" aria-pressed="false">🐢 Chậm</button></div>' +
    (coLoa ? "" : '<p class="luu">Trình duyệt này không đọc được tiếng. Em mở trang bằng Chrome hoặc Safari để có phần nghe nhé.</p>') +
    '<section id="the"></section><section id="luyen" hidden><div class="box giua" id="dau"></div><div class="box" id="hoi" hidden></div><div class="box giua" id="cuoi" hidden></div></section>';
  $("the").innerHTML = B.nhom.map(function (n) {
    return "<h2>" + esc(n[1]) + '</h2><div class="grid">' + W.filter(function (w) { return w.g === n[0]; }).map(function (w) {
      return '<button class="the" data-w="' + esc(w.w) + '">' + hinh(w.pic) + "<b>" + esc(w.w) + "</b><i>" + w.ipa + '</i><span class="vi">' + esc(w.vi) + "</span></button>";
    }).join("") + "</div>";
  }).join("") + (B.npmuc && B.npmuc.length ? "<h2>📘 Ngữ pháp và từ hay dùng</h2>" + B.npmuc.map(function (m) {
    return '<div class="box np"><b>' + esc(m.ten) + "</b><p>" + esc(m.ghi) + "</p>" + m.vd.map(function (v) { return '<p class="vd"><button class="loa" data-w="' + esc(v[0]) + '" aria-label="Nghe">🔊</button><span>' + esc(v[0]) + '<br><span class="ipa">' + esc(v[1]) + "</span></span></p>"; }).join("") + "</div>";
  }).join("") : "");
  $("the").onclick = function (e) { var b = e.target.closest("[data-w]"); if (b) doc(b.dataset.w); };
  function the(i) { $("the").hidden = i !== 1; $("luyen").hidden = i !== 2; $("t1").className = i === 1 ? "on" : ""; $("t2").className = i === 2 ? "on" : ""; if (i === 2 && $("hoi").hidden) moDau(); }
  $("t1").onclick = function () { the(1); }; $("t2").onclick = function () { the(2); };
  $("cham").onclick = function () { cham = !cham; this.className = cham ? "on" : ""; this.setAttribute("aria-pressed", cham); };

  function moDau() {
    var s = lay(), yeu = W.concat(NP).filter(function (w) { return s.sai[khoa(w)] > 0; });
    $("dau").innerHTML = "<h2>Phiếu luyện " + N + " câu</h2><p>Nghe chọn hình · Nhìn hình chọn từ · Đúng hay sai · Xếp chữ · Điền từ" + (NP.length ? " · Ngữ pháp" : "") + ".<br>Câu nào sai, lát nữa em được làm lại.</p>" +
      '<button class="nut" id="b1">Bắt đầu</button><button class="nut phu" id="b2"' + (yeu.length ? "" : " disabled") + ">Ôn " + (NP.length ? "câu" : "từ") + " hay sai" + (yeu.length ? " (" + yeu.length + ")" : "") + "</button>" +
      (s.lan.length ? '<p class="chan">Các lần trước: ' + s.lan.slice(-5).map(function (l) { return l.d + ": " + l.s + "/" + N; }).join(" · ") + "</p>" : "");
    $("dau").hidden = false; $("hoi").hidden = true; $("cuoi").hidden = true;
    $("b1").onclick = function () { batDau(W.concat(NP)); }; $("b2").onclick = function () { batDau(yeu); };
  }

  /* ---- phiếu ---- */
  var Q, vt, dung, sai, xong;
  function batDau(ds) {
    var loai = [], np = ds.filter(function (w) { return w.np; }), tv = ds.filter(function (w) { return !w.np; });
    var soNp = !tv.length ? N : np.length ? (N < 20 ? 2 : 5) : 0;   /* phiếu 20 câu: 5 câu ngữ pháp; phiếu 10 câu: 2 câu */
    (soNp === N ? [] : N < 20 ? [["nghe", coLoa ? (soNp ? 3 : 4) : 0], ["nhin", (soNp ? 2 : 3) + (coLoa ? 0 : 2)], ["ds", 1 + (coLoa ? 0 : soNp ? 1 : 2)], ["xep", 1], ["dien", 1]] : [["nghe", coLoa ? 5 : 0], ["nhin", coLoa ? 4 : 7], ["ds", coLoa ? 4 : 5], ["xep", 3], ["dien", coLoa ? 4 : 5]]).forEach(function (x) { for (var i = 0; i < x[1] - (soNp && x[1] && N >= 20 ? 1 : 0); i++) loai.push(x[0]); });
    while (loai.length > N - soNp) loai.shift();
    var lay1 = function (a, n) { var t = []; while (t.length < n) t = t.concat(tron(a)); return t.slice(0, n); };
    var tu = lay1(tv, loai.length);
    Q = tron(tron(loai).map(function (l, i) { return { w: tu[i], l: chonLoai(tu[i], l) }; }).concat(lay1(np, soNp).map(function (w) { return { w: w, l: "dien" }; })));
    vt = 0; dung = 0; sai = [];
    $("dau").hidden = true; $("cuoi").hidden = true; $("hoi").hidden = false;
    ra();
  }
  function khac(w, n) {
    var hop = function (x) { return x.w !== w.w && (w.doi ? w.doi.indexOf(x.w) >= 0 : (w.tranh || []).indexOf(x.w) < 0); };
    var a = tron(W.filter(function (x) { return x.g === w.g && hop(x); }));
    if (B.kho && a.length < n) a = a.concat(tron(B.kho.filter(function (x) { return x.g !== w.g && hop(x); })));
    return a.slice(0, n);
  }
  /* đổi dạng bài khi từ không hợp: cụm từ dài thì không xếp chữ, hoặc từ có danh sách dạng riêng */
  function hopLe(w, l) { return !(w.loai && w.loai.indexOf(l) < 0) && !(l === "xep" && (w.w.replace(/ /g, "").length > (B.xepMax || 9) || w.w.split(" ").length > 2)); }
  function chonLoai(w, l, bo) { return hopLe(w, l) ? l : mot(["nhin", "ds", "dien"].filter(function (x) { return x !== bo && hopLe(w, x); })); }

  function ra() {
    var q = Q[vt], w = q.w, lam = Q.slice(0, vt).filter(function (x) { return !x.lai; }).length;
    xong = false;
    var viec = { nghe: "Em nghe rồi chọn hình đúng", nhin: "Từ nào đúng với hình?", ds: "Câu này đúng hay sai với hình?", xep: "Bấm các chữ cái để xếp thành từ", dien: w.tv ? "📘 Từ hay dùng: chọn từ đúng cho câu" : w.np ? "📘 Ngữ pháp: chọn từ đúng cho câu" : "Chọn từ điền vào chỗ trống" }[q.l];
    var de = "", tl = "";
    if (q.l === "nghe") {
      de = '<div class="giua"><button class="nut" id="nghe">🔊 Nghe lại</button></div>';
      tl = '<div class="chon">' + tron(khac(w, 3).concat(w)).map(function (x) { return '<button data-w="' + esc(x.w) + '" aria-label="Hình">' + hinh(x.pic) + "</button>"; }).join("") + "</div>";
    } else if (q.l === "nhin") {
      de = hinh(w.pic);
      tl = '<div class="chon">' + tron(khac(w, 3).concat(w)).map(nutTu).join("") + "</div>";
    } else if (q.l === "ds") {
      q.that = Math.random() < 0.5;
      q.cau = q.that ? w.dung : w.sai(mot(khac(w, 9)));
      de = hinh(w.picds || w.pic) + '<div class="cau">' + esc(q.cau) + "</div>";
      tl = '<div class="chon"><button data-w="1">✔ Đúng</button><button data-w="0">✘ Sai</button></div>';
    } else if (q.l === "dien") {
      de = (w.cohinh ? hinh(w.pic) : "") + '<div class="cau">' + esc(w.cau).replace(/\{.+?\}/, '<span class="trong">&nbsp;</span>') + "</div>";
      tl = '<div class="chon ba">' + tron(w.nhieu.map(function (x) { return tim(x, w.g); }).concat(w)).map(nutTu).join("") + "</div>";
    } else {
      de = hinh(w.pic) + '<div class="cau">' + esc(w.vi) + "</div>";
      tl = '<div class="o" id="o"></div><div class="chu" id="chu"></div>';
    }
    if (B.be && (q.l === "ds" || q.l === "dien")) de += (w.np && q.l === "dien" ? '<p class="giua ipa">' + esc(w.cauvi) + "</p>" : "") + '<div class="giua"><button class="nut phu" id="docde">🔊 Nghe câu</button></div>';
    $("hoi").innerHTML = '<div class="dau"><span>' + (q.lai ? "🔁 Làm lại câu vừa sai" : "Câu " + (lam + 1) + "/" + N) + "</span><span>Đúng ngay: " + dung + '</span></div><div class="bar"><i style="width:' + lam / N * 100 + '%"></i></div><p class="viec">' + viec + '</p><div id="de">' + de + '</div><div id="tl">' + tl + '</div><div id="fb" aria-live="polite"></div>';
    if ($("docde")) $("docde").onclick = function () { doc(q.l === "ds" ? q.cau : w.cau.replace(/\{.+?\}/, "...")); };
    if (q.l === "nghe") { $("nghe").onclick = function () { doc(w.w); }; doc(w.w); }
    if (q.l === "xep") xepChu(w);
    else $("tl").onclick = function (e) {
      var b = e.target.closest("button"); if (!b || xong) return;
      var ok = b.dataset.w === (q.l === "ds" ? (q.that ? "1" : "0") : w.w);
      if (!ok) b.className = "no";
      [].forEach.call($("tl").querySelectorAll("button"), function (x) { if (q.l === "ds" ? (x.dataset.w === "1") === q.that : x.dataset.w === w.w) x.className = "ok"; });
      cham1(ok);
    };
  }
  function nutTu(x) { return '<button data-w="' + esc(x.w) + '">' + esc(x.w) + "</button>"; }

  function xepChu(w) {
    var goc = w.w.replace(/ /g, "").split(""), chu, dat = [];
    do { chu = tron(goc); } while (goc.length > 2 && chu.join("") === goc.join(""));
    function ve() {
      var k = 0;
      $("o").innerHTML = w.w.split("").map(function (c) { if (c === " ") return "<u></u>"; var d = dat[k]; return '<button data-k="' + k++ + '" aria-label="Ô chữ">' + (d === undefined ? "" : chu[d]) + "</button>"; }).join("");
      $("chu").innerHTML = chu.map(function (c, i) { return '<button data-i="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + c + "</button>"; }).join("");
    }
    $("chu").onclick = function (e) {
      var b = e.target.closest("button"); if (!b || xong || b.disabled) return;
      dat.push(+b.dataset.i); ve();
      if (dat.length === goc.length) cham1(dat.map(function (i) { return chu[i]; }).join("") === goc.join(""));
    };
    $("o").onclick = function (e) { var b = e.target.closest("button"); if (!b || xong || +b.dataset.k >= dat.length) return; dat.splice(+b.dataset.k, 1); ve(); };
    ve();
  }

  function cham1(ok) {
    xong = true;
    var q = Q[vt], w = q.w, s = lay();
    if (ok) { if (q.lai) s.sai[khoa(w)] = Math.max(0, (s.sai[khoa(w)] || 0) - 1); else dung++; }
    else {
      s.sai[khoa(w)] = (s.sai[khoa(w)] || 0) + 1;
      if (window.ON && /^tieng-anh-/.test(KEY)) ON.sai("a", /\d+/.exec(KEY)[0], khoa(w), w);   /* vào sổ Ôn hôm nay */
      if (sai.indexOf(w) < 0) sai.push(w);
      var l = mot(["nhin", "xep", "dien", "ds"].filter(function (x) { return x !== q.l && hopLe(w, x); })) || "dien";
      q.lan = (q.lan || 0) + 1;
      if (q.lan < 3) Q.splice(Math.min(vt + 3, Q.length), 0, { w: w, l: l, lai: true, lan: q.lan });
    }
    luu(s);
    var cauDung = q.l === "ds" ? w.dung : day(w), nghia = q.l === "ds" ? w.dungvi : w.cauvi;
    $("fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '"><p><b>' + (ok ? "Đúng rồi! 🎉" : "Chưa đúng. Đáp án:") + "</b> <b>" + esc(w.w) + "</b>" + (w.np ? "" : ' <span class="ipa">' + w.ipa + "</span> – " + esc(w.vi)) + ' <button class="loa" id="loa" aria-label="Nghe">🔊</button></p><p>' + (q.l === "ds" && !q.that ? "Câu đúng là: " : "") + esc(cauDung) + '<br><span class="ipa">' + esc(nghia) + "</span></p>" + (w.np ? "<p>📘 " + esc(w.ghi) + "</p>" : "") + (ok ? "" : (q.lan < 3 ? "<p>Lát nữa em làm lại " + (w.np ? "câu" : "từ") + " này nhé.</p>" : "<p>Em xem lại phần này ở mục Thẻ từ nhé.</p>")) + '</div><div class="tiep"><button class="nut" id="tiep">' + (vt + 1 < Q.length ? "Câu tiếp ▶" : "Xem điểm ▶") + "</button></div>";
    $("loa").onclick = function () { doc(w.np ? cauDung : w.w + ". " + cauDung); };
    $("tiep").onclick = function () { vt++; if (vt < Q.length) ra(); else het(); };
    $("tiep").focus({ preventScroll: true });
    $("tiep").scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (ok || q.l !== "nghe") doc(w.np ? cauDung : w.w);
  }

  function het() {
    var pt = Math.round(dung / N * 100), s = lay(), d = new Date();
    s.lan.push({ d: d.getDate() + "/" + (d.getMonth() + 1), s: dung }); s.lan = s.lan.slice(-20); luu(s);
    $("hoi").hidden = true; $("cuoi").hidden = false;
    $("cuoi").innerHTML = '<h2>Em làm xong rồi!</h2><div class="diem">' + dung + "/" + N + " · " + pt + "%</div><p>" + (pt >= 90 ? "Giỏi quá! 🌟" : pt >= 70 ? "Tốt lắm! Em ôn thêm vài từ nữa nhé." : "Cố lên! Em xem lại thẻ từ rồi làm phiếu mới nhé.") + "</p>" +
      (sai.length ? "<b>Cần ôn lại</b><div class=\"on-lai\">" + sai.map(function (w) { return "<span>" + esc(w.np ? day(w) : w.w + " – " + w.vi) + "</span>"; }).join("") + "</div>" : "") +
      '<button class="nut" id="b3">Làm phiếu mới</button><button class="nut phu" id="b4">Xem thẻ từ</button>';
    $("b3").onclick = moDau; $("b4").onclick = function () { the(1); moDau(); };
    if (B.chiLuyen) $("b4").hidden = true;
  }
  if (B.chiLuyen) { $("t1").hidden = true; the(2); }
})();

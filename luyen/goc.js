/* Trang chính của Góc luyện tập, dùng chung cho luyen/ (Tiếng Anh) và toan/ (Toán): thanh thú, chọn lớp, 3 nhóm thẻ, khu bài riêng, cất tiến độ.
   <body data-mon="english|math">. Thẻ lấy từ the.js. Lớp đã chọn nhớ ở "rua3c-lop" (chung với trang truyện, nuôi thú):
   chưa có khóa = lần đầu, "" = xem tất cả, "1".."12" = lớp. */
(function () {
  var MON = document.body.dataset.mon, GOC = "../", $ = function (i) { return document.getElementById(i); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var NHOM = { english: [["textbook", "📚 Học theo sách"], ["foundation", "🌱 Nền tảng & Đọc hiểu"], ["exam", "🏆 Luyện thi & Chứng chỉ"]], math: [["textbook", "📚 Học theo sách"], ["foundation", "🔎 Đọc truyện & Suy luận"], ["exam", "🏆 Luyện thi & Chứng chỉ"]] };
  var CAP = [["Tiểu học", [1, 2, 3, 4, 5]], ["THCS", [6, 7, 8, 9]], ["THPT", [10, 11, 12]]], TEN = MON === "math" ? "Toán" : "Tiếng Anh";
  var lay = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, ghi = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var lop, moLop;   /* lop: null = chưa chọn, 0 = tất cả, 1–12 */

  function docLop() { var v = lay("rua3c-lop"); lop = v === null ? null : /^([1-9]|1[0-2])$/.test(v) ? +v : 0; moLop = lop === null; }
  function chon(l) { lop = l; moLop = false; ghi("rua3c-lop", l ? String(l) : ""); ve(); $("lop").querySelector("button").focus({ preventScroll: true }); }

  /* ---- thẻ ---- */
  function hop(t) { return t.subject === MON && t.status === "active" && (!lop || t.grades.indexOf(lop) >= 0); }
  function link(t) { var u = lop ? t.url.replace("{lop}", lop) : t.urlAll; return u ? GOC + u : ""; }
  function khoang(g) { return "Lớp " + g[0] + (g.length > 1 ? " – " + g[g.length - 1] : ""); }
  function the(t, lon) {
    var u = lon ? GOC + t.url : link(t); if (!u) return "";
    return '<a class="g' + (lon ? " lon" : "") + '" href="' + esc(u) + '"><span class="ic" style="background:' + t.color + '">' + t.icon + "</span><span><b>" + esc(t.title) + "</b><small>" + esc(t.note) + "</small>" + (t.tag ? '<i class="tag">' + esc(t.tag) + "</i>" : lop ? "" : '<i class="tag">' + khoang(t.grades) + "</i>") + "</span></a>";
  }
  function luoiSach(ds) { return '<div class="sach">' + ds.map(function (t) { return '<a href="' + GOC + t.url + '"' + (t.grades[0] === lop ? ' class="on"' : "") + '><i style="background:' + t.color + '">' + t.icon + "</i>Lớp " + t.grades[0] + "</a>"; }).join("") + "</div>"; }
  function nhom(n) {
    var ds = THE.filter(function (t) { return hop(t) && !t.isTeacherPrivate && t.category === n[0]; }), h = "";
    if (n[0] === "textbook") {
      var sach = THE.filter(function (t) { return t.subject === MON && t.status === "active" && !t.isTeacherPrivate && t.category === "textbook" && t.grades.length === 1; });
      ds = ds.filter(function (t) { return t.grades.length > 1; });
      if (lop) h = sach.filter(function (t) { return t.grades[0] === lop; }).map(function (t) { return the(t, true); }).join("");
      else h = '<div class="hop"><p>' + TEN + " theo sách, em bấm vào lớp muốn xem</p>" + luoiSach(sach) + "</div>";
      h += ds.map(function (t) { return the(t); }).join("");
      if (lop) h += '<details class="khac"><summary>Xem ' + TEN + " các lớp khác</summary>" + luoiSach(sach) + "</details>";
    } else h = ds.map(function (t) { return the(t); }).join("");
    return h ? "<section><h2>" + n[1] + "</h2>" + h + "</section>" : "";
  }

  /* ---- bộ chọn lớp ---- */
  function veLop() {
    var b = $("lop");
    b.innerHTML = (lop === null ? '<h2 id="hoi">Em học lớp mấy?</h2>' : '<div class="dang"><span>' + (lop ? "Đang học: <b>Lớp " + lop + "</b>" : "Đang xem: <b>Tất cả các lớp</b>") + '</span><button id="doi" aria-expanded="' + moLop + '" aria-controls="bang">' + (moLop ? "Đóng" : lop ? "Đổi lớp" : "Chọn lớp") + "</button></div>") +
      '<div id="bang"' + (moLop ? "" : " hidden") + ">" + CAP.map(function (c) { return '<div class="cap"><span>' + c[0] + "</span><div>" + c[1].map(function (l) { return '<button data-l="' + l + '" aria-label="Lớp ' + l + '"' + (l === lop ? ' class="on" aria-pressed="true"' : "") + ">" + l + "</button>"; }).join("") + "</div></div>"; }).join("") + '<button class="het" data-l="0">Xem tất cả</button></div>';
    b.className = lop === null ? "lop dau" : "lop";
    if ($("doi")) $("doi").onclick = function () { moLop = !moLop; veLop(); $("doi").focus({ preventScroll: true }); };
    b.querySelectorAll("[data-l]").forEach(function (x) { x.onclick = function () { chon(+x.dataset.l); }; });
  }

  /* ---- khu bài riêng của lớp cô: chỉ hiện khi có bài hợp với lớp đang chọn ---- */
  function veRieng() {
    var ds = THE.filter(function (t) { return hop(t) && t.isTeacherPrivate; }), r = $("rieng"), dong = lay("rua3c-goc-co") === "0";
    r.hidden = $("toiRieng").hidden = !ds.length; if (!ds.length) return;
    r.innerHTML = '<details id="gocco"' + (dong ? "" : " open") + "><summary>👩‍🏫 Bài ôn riêng của lớp</summary><p>Dành cho học sinh của lớp ghi trên thẻ.</p>" + ds.map(function (t) { return the(t); }).join("") + "</details>";
    $("gocco").addEventListener("toggle", function () { ghi("rua3c-goc-co", this.open ? "1" : "0"); });
  }

  /* ---- thanh thú: phút học tính chung cho Tiếng Anh và Toán ---- */
  function veThu() {
    var a = $("thu"), t = null, s; try { t = THU.lay(); if (t && !VE.LOAI[t.loai]) t = null; } catch (e) {}
    a.href = GOC + "nuoi-thu/" + (lop ? "?lop=" + lop : "");
    if (!t) { a.className = "thanhthu"; a.innerHTML = '<i>🥚</i><span><b>Nuôi thú bằng việc học</b><small>Mỗi ngày học 5 phút là thú được ăn và lớn lên</small></span><em>Nhận trứng</em>'; return; }
    var n = THU.nay(t), giay = n[0] + n[1], phut = Math.floor(giay / 60), du = giay >= t.muc * 60, b = THU.bac(t);
    s = t.ke.length ? (b ? "Có món mới, vào cho ăn nhé!" : "Trứng sắp nở rồi, vào xem nhé!") : du ? "Đã học " + phut + " phút, đủ mục tiêu hôm nay ✔" : "Hôm nay " + phut + "/" + t.muc + " phút";
    a.className = "thanhthu" + (t.ke.length ? " co" : "");
    a.innerHTML = "<i>" + VE.thu({ loai: t.loai, bac: b, mac: t.mac }) + "</i><span><b>" + esc(b ? t.ten : "Trứng " + t.ten) + "</b><small>" + s + '</small><u><u style="width:' + Math.min(100, Math.round(giay / t.muc / 0.6)) + '%"></u></u></span><em>⭐ ' + THU.sao(t) + "</em>";
  }

  /* ---- Ôn hôm nay: chỉ hiện ở lớp đã mở phần ôn ---- */
  function veOn() {
    var a = $("onnay"), d; a.hidden = !lop || !ON.co(lop); if (a.hidden) return;
    ON.nhapCu(lop); d = ON.dem(lop); a.href = GOC + "on-hom-nay/?lop=" + lop;
    a.innerHTML = "<i>📒</i><span><b>Ôn hôm nay</b><small>" + (d.xong ? "Hôm nay ôn xong rồi ✔" : d.den ? "Có " + (d.moMoi ? "" : Math.min(d.den, ON.MOI) + " ") + "câu từng sai đang chờ em" : d.so ? "Chưa có câu nào tới hẹn" : "Câu nào làm sai sẽ tự vào đây để ôn lại") + "</small></span>" + (d.nho ? "<em>Đã nhớ " + d.nho + "</em>" : "");
  }

  /* ---- cất và lấy lại tiến độ ---- */
  function veCat() {
    $("cat").innerHTML = '<details><summary>💾 Cất và chuyển tiến độ</summary><p>Sao, thú và điểm chỉ nằm trên máy này. Cất một bản để không bị mất khi đổi máy, đổi trình duyệt hoặc xóa lịch sử web.</p>' +
      '<h3>Ở máy cũ: cất đi</h3><div class="hang"><button id="taiFile">Tải file</button><button id="layMa">Lấy mã để chép</button></div><div id="oMa" hidden><textarea id="ma" readonly rows="3" aria-label="Mã tiến độ"></textarea><button id="chep">Chép mã</button></div><p id="baoRa" role="status"></p>' +
      '<h3>Ở máy mới: lấy lại</h3><textarea id="dan" rows="3" aria-label="Dán mã tiến độ" placeholder="Dán mã RUA-… vào đây"></textarea><div class="hang"><button id="xemMa">Kiểm tra mã</button><label class="nut" for="chonFile">Chọn file đã tải</label><input type="file" id="chonFile" accept=".json,application/json,text/plain"></div><div id="ketQua" aria-live="polite"></div><div id="hoan"></div></details>';
    var bao = function (s) { $("baoRa").textContent = s; };
    var soBo = function () { return CAT.bo.length ? " Có " + CAT.bo.length + " phần dữ liệu đã hỏng từ trước nên không cất được." : ""; };
    var trong = function () { if (Object.keys(CAT.gom()).some(function (k) { return k !== "rua3c-lop"; })) return false; bao("Máy này chưa có tiến độ nào để cất. Em học một bài trước nhé."); return true; };
    $("taiFile").onclick = function () {
      if (trong()) return; var f = CAT.file(), a = document.createElement("a"), u = URL.createObjectURL(new Blob([f.chu], { type: "application/json" }));
      a.href = u; a.download = f.ten; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1e4);
      bao("Đã tải file " + f.ten + ". Nếu không thấy file (hay gặp khi mở trang trong Zalo, Facebook), em dùng “Lấy mã để chép”." + soBo());
    };
    $("layMa").onclick = function () { if (trong()) return; $("ma").value = CAT.ma(); $("oMa").hidden = false; $("chep").textContent = "Chép mã"; bao("Chép cả mã, tới dấu chấm cuối cùng, rồi gửi cho mình hoặc cho ba mẹ." + soBo()); };
    $("chep").onclick = function () {
      var m = $("ma"), ok = function () { $("chep").textContent = "Đã chép ✔"; }, tay = function () { m.focus(); m.select(); m.setSelectionRange(0, m.value.length); var r = false; try { r = document.execCommand("copy"); } catch (e) {} if (r) ok(); else bao("Trình duyệt không cho chép tự động. Em giữ vào ô mã, chọn tất cả rồi chép."); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.value).then(ok, tay); else tay();
    };
    $("xemMa").onclick = function () { soSanh(CAT.doc($("dan").value)); };
    $("chonFile").onchange = function () {
      var f = this.files[0], o = this; if (!f) return; var hong = function (s) { o.value = ""; soSanh({ loi: s }); };
      if (f.size > 6e6) return hong("File quá lớn, đây không phải file tiến độ của Góc luyện tập.");
      var r = new FileReader(); r.onload = function () { o.value = ""; soSanh(CAT.doc(r.result)); }; r.onerror = function () { hong("Không mở được file này. Em chọn lại nhé."); }; r.readAsText(f);
    };
    veHoan();
  }
  function bangTom(ten, t) {
    return '<div class="ben"><b>' + ten + "</b>" + (t.ban.length ? t.ban.map(function (p) { return "<span>" + p.vat + " " + p.sao + " ⭐" + (p.thu ? ", " + esc(p.thu) : "") + "</span>"; }).join("") : "<span>Chưa có sao, chưa có thú</span>") + "<span>" + t.bai + " bài đã làm</span></div>";
  }
  function soSanh(r) {
    var k = $("ketQua"); if (r.loi) { k.innerHTML = '<p class="loi">⚠️ ' + esc(r.loi) + " Tiến độ trên máy này không thay đổi.</p>"; return; }
    var cu = CAT.tom(CAT.gom()), m = CAT.tom(r.du), tong = function (t) { return t.ban.reduce(function (a, p) { return a + p.sao; }, 0); }, co = cu.ban.length || cu.bai;
    k.innerHTML = '<p class="on">✔ Bản cất dùng được' + (r.ngay ? ", cất ngày " + r.ngay.split("-").reverse().join("/") : "") + ".</p>" + '<div class="hai">' + bangTom("Trong bản cất", m) + bangTom("Trên máy này", cu) + "</div>" +
      (co ? '<p class="' + (tong(cu) > tong(m) || cu.bai > m.bai ? "loi" : "") + '">' + (tong(cu) > tong(m) || cu.bai > m.bai ? "⚠️ Máy này đang có nhiều hơn bản cất. " : "") + "Sao, thú và các bài có trong bản cất sẽ thay cho phần trên máy này. Bài nào bản cất không có thì giữ nguyên.</p>" : "") + '<div class="hang"><button id="dongY">' + (co ? "Thay bằng bản cất" : "Lấy lại tiến độ") + '</button><button id="thoi" class="phu">Thôi</button></div>';
    $("thoi").onclick = function () { k.innerHTML = ""; };
    $("dongY").onclick = function () { var ok = CAT.lay(r.du); lamMoi(); k.innerHTML = ok ? '<p class="on">✔ Đã lấy lại tiến độ. Em xem thú ở đầu trang nhé.</p>' : '<p class="loi">⚠️ Máy không còn chỗ lưu nên chưa lấy lại được. Tiến độ trên máy này vẫn giữ nguyên.</p>'; if (ok) $("dan").value = ""; };
  }
  function veHoan() {
    var cu = CAT.truoc(), h = $("hoan"); h.innerHTML = cu ? '<p>Lấy nhầm bản? <button id="hoanTac" class="phu">Quay về tiến độ trước đó</button></p>' : ""; if (!cu) return;
    $("hoanTac").onclick = function () { var ok = CAT.hoanTac(); lamMoi(); $("ketQua").innerHTML = ok ? '<p class="on">✔ Đã quay về tiến độ trước đó.</p>' : '<p class="loi">⚠️ Chưa quay về được, máy không còn chỗ lưu.</p>'; };
  }

  function ve() {
    veLop(); veThu(); veOn();
    $("nhom").innerHTML = lop === null ? "" : NHOM[MON].map(nhom).join(""); veRieng(); APP.ve(lop);
  }
  function lamMoi() { docLop(); ve(); veHoan(); }
  docLop(); ve(); veCat();
  $("toiRieng").onclick = function (e) { e.preventDefault(); $("gocco").open = true; $("rieng").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  /* quay lại từ bài học: cập nhật phút học, lớp */
  window.addEventListener("pageshow", function (e) { if (e.persisted) lamMoi(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { veThu(); veOn(); } });
})();

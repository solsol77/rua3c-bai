/* Truyện bé chọn đường đi – phần chạy truyện. Dùng lõi tro-choi/choi.js (sao, người chơi, tiếng), cảnh ở canh.js.
   Mỗi truyện: TRUYEN.push({ ma, ten, vi, bt, mau, ta, bia: ô tranh, noi: true = truyện Tiếng Anh, mọi lời viết "English|nghĩa" và đọc thành tiếng, dau: nút đầu, sao: [số lỗi tối đa để được 3 sao, 2 sao],
     manh: {mã: câu ghi sổ tay}, ket: {mã: {bt, ten, goi: gợi ý khi chưa tìm ra, sao: số sao cao nhất của cái kết này (mặc định 3)}}, nut: {mã: nút hoặc hàm(t) trả về nút} })
   t = {manh: [mã manh mối], da: {nút đã qua}}
   Nút: { tranh: [ô], hoi: hàm trả về câu hỏi, chon: [{chu, nghia, hinh, toi}] (ngã rẽ, không có đúng sai), hoiRe: lời ở ngã rẽ, toi: nút sau, manh: mã manh mối nhận được, ket: mã kết thúc }
   Ô: { canh: hàm vẽ, vat: [[hình, x, y, rộng, {lat, xoay, cd}]], dan: lời dẫn, loi: [[bên t/p/g, lời, nghĩa, đuôi bong bóng (px)]],
        cao: phần cảnh phải nhìn thấy dưới lời thoại, tính theo bề rộng ô (mặc định 0.44) }
   Câu hỏi: { viec, de, cau (câu tiếng Anh, bấm để nghe), minh (hình), goiy, giai (HTML), sai: ô tranh rẽ nhầm hoặc hàm(lựa chọn), roi: lời khi đúng }
     + ds: [{v, chu, hinh, svg}], dap   |   + xep: "bike"   |   + ve: hình SVG, de: đề toán, dai: true nếu đề là câu chữ dài  |  + so: "−5"   |   + ma: [{de, so, goiy, giai}] (mỗi kết quả là một chữ cái)
   Lưu ở người chơi của lõi: p.truyen[mã] = {ket: [mã kết thúc đã tìm ra], dang: chỗ đang đọc}. */
(function (C, K) {
  var $ = C.$, esc = C.esc, tron = C.tron, A = window.TRUYEN, S, t;
  /* truyện Tiếng Anh: mọi chữ là tiếng Anh, viết "English|nghĩa tiếng Việt"; nghĩa chỉ hiện khi em bấm nút Tiếng Việt */
  var dich = function (x) { if (!S.noi || !x) return x || ""; x = String(x).split("|"); return x[0] + (x[1] ? '<small class="nghia">' + x[1] + "</small>" : ""); };
  var anh = function (x) { return S.noi ? String(x || "").split("|")[0] : x || ""; };
  /* chữ trên nút */
  var CHU = { tiep: ["Tiếp ▶", "Next ▶"], lat: ["Lật trang ▶", "Turn the page ▶"], dung: ["Đúng rồi!", "Yes! Well done!|Đúng rồi!"], nga: ["Em chọn đường nào?", "Which way?|Em chọn đường nào?"], lai: ["↩ Thử lại", "↩ Try again"], hieu: ["Hiểu rồi, đi tiếp ▶", "OK, go on ▶"], nham: ["Rẽ nhầm mất rồi! Quay lại thử lần nữa nhé.", "Oops! Try again.|Rẽ nhầm mất rồi! Thử lại nhé."], giai: ["Cùng xem lời giải nhé", "Let's look at the answer.|Cùng xem đáp án nhé."], doctiep: ["Đọc tiếp chỗ dở ▶", "Go on reading ▶"], docdau: ["Đọc lại từ đầu", "Start again"], mo: ["Mở truyện ▶", "Open the story ▶"], tim: ["Đã tìm ra # cái kết", "Endings: #|Số cái kết đã tìm ra"], chua: ["Chưa tìm ra", "Not yet"], moi: [" (mới!)", " (new!)"], het: ["Em đã đọc hết mọi ngả của truyện!", "You found all the endings!|Em đã đọc hết mọi ngả của truyện!"], nhan: ["Nhận sao", "Get your stars"], ve: ["Về bìa truyện", "Back to the cover"], quay: ["↩ Quay lại ngã rẽ trước", "↩ Choose another way"], traloi: ["Trả lời", "OK"] };
  var ch = function (k) { return dich(CHU[k][S.noi ? 1 : 0]); };
  var hienNghia = function () { return !!C.p().hienNghia; };
  var nutNghia = function () { return S.noi ? '<button id="nghia" aria-pressed="false"></button>' : ""; };
  function noiNghia() {
    var v = function () { document.body.classList.toggle("annghia", !hienNghia()); $("nghia").textContent = hienNghia() ? "🇻🇳 Ẩn nghĩa" : "🇻🇳 Xem nghĩa"; $("nghia").setAttribute("aria-pressed", hienNghia()); };
    if (!$("nghia")) return; v(); $("nghia").onclick = function () { C.p().hienNghia = !hienNghia(); C.luu(); v(); };
  }
  var kho = function () { var p = C.p(); p.truyen = p.truyen || {}; return p.truyen[S.ma] = p.truyen[S.ma] || { ket: [], dang: null }; };
  var chep = function (x) { return JSON.parse(JSON.stringify(x)); };
  var tru = function (s) { return String(s).replace(/-/g, "−"); };
  var noi = function (s) { if (S.noi) C.doc(s); };

  /* đề dài thì chữ nhỏ lại cho vừa màn hình hẹp */
  var vua = function (de) { return String(de).replace(/<[^>]*>/g, "").length > 20 ? " vua" : ""; };

  function khung(o) {
    var c = '<div class="khung"><svg viewBox="0 0 400 300" aria-hidden="true">' + o.canh() + (o.vat || []).map(K.vat).join("") + (o.truoc ? o.truoc() : "") + '</svg><div class="tren2"' + (o.cao ? ' style="--cao:' + o.cao + '"' : "") + ">" + (o.dan ? "<" + (S.noi ? 'button data-doc="' + esc(anh(o.dan)) + '"' : "div") + ' class="dan">' + dich(o.dan) + "</" + (S.noi ? "button" : "div") + ">" : "");
    (o.loi || []).forEach(function (l) {
      var the = S.noi ? "button" : "p";
      c += "<" + the + ' class="bong ' + l[0] + '"' + (S.noi ? ' data-doc="' + esc(l[1]) + '"' : "") + (l[3] ? ' style="--duoi:' + l[3] + 'px"' : "") + ">" + (S.noi ? l[1].replace(/(\S+)$/, '<span class="lien">$1<span class="l">🔊</span></span>') : l[1]) + (l[2] ? '<small class="nghia">' + l[2] + "</small>" : "") + "</" + the + ">";
    });
    return c + "</div></div>";
  }
  var docO = function (o) { if (S.noi) noi([anh(o.dan)].concat((o.loi || []).map(function (l) { return l[1]; })).join(" ")); };
  var cuon = function (x) { var y = x.getBoundingClientRect().top + window.scrollY - 8; window.scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  function them(h, o) { var x = document.createElement("div"); x.innerHTML = h; x = x.firstElementChild; (o || $("trang")).appendChild(x); return x; }

  /* ---- bìa truyện ---- */
  function kets(co, moi) {
    return '<div class="kets">' + Object.keys(S.ket).map(function (k) { var c = co.indexOf(k) >= 0; return '<span class="' + (c ? "co" : "") + '"><b>' + (c ? S.ket[k].bt : "❔") + "</b>" + (c ? dich(S.ket[k].ten) + (k === moi ? ch("moi") : "") : ch("chua")) + "</span>"; }).join("") + "</div>";
  }
  function bia(x) {
    S = x; var k = kho(), n = k.ket.length, tong = Object.keys(S.ket).length;
    C.man(C.thanh(S.noi ? "" : S.ten, '<span class="thanhtruyen">' + nutNghia() + "</span>") + '<div class="biatruyen">' + khung(S.bia) + '<div class="box"><h2>' + S.ten + "</h2>" + (S.vi ? '<p class="giua nho nghia">' + S.vi + "</p>" : "") + '<p class="giua">' + dich(S.doan || S.ta) + '</p><div class="giua">' + (k.dang ? '<button class="nut" id="tiep">' + ch("doctiep") + '</button><button class="nut phu" id="dau">' + ch("docdau") + '</button>' : '<button class="nut" id="dau">' + ch("mo") + '</button>') + "</div><h3>" + ch("tim").replace("#", n + "/" + tong) + "</h3>" + kets(k.ket) + "</div></div>");
    C.noiLui(); noiNghia(); C.khiRoi(function () { document.body.classList.remove("annghia"); });
    $("dau").onclick = function () { t = { manh: [], da: {}, loi: 0, hoi: 0, re: null, lui: false }; di(S.dau); };
    if (k.dang) $("tiep").onclick = function () { t = chep(k.dang.t); di(k.dang.nut); };
  }
  C.BANG.truyen = function (tro) { bia(A.filter(function (x) { return x.ma === tro.truyen; })[0]); };
  A.forEach(function (x) { C.BANG[x.ma] = function () { bia(x); }; });

  /* ---- một trang truyện ---- */
  function di(ma) {
    var n = S.nut[ma], i = 0;
    kho().dang = { nut: ma, t: chep(t) }; C.luu();
    if (typeof n === "function") n = n(t);
    C.man(C.thanh(S.ten, '<span class="thanhtruyen">' + nutNghia() + (S.manh ? '<button id="sotay" aria-label="Sổ tay thám tử">📒 ' + t.manh.length + "/" + Object.keys(S.manh).length + "</button>" : "") + "</span>") + '<div id="trang"></div><p class="day2" id="day"></p>');
    C.noiLui(); noiNghia(); C.khiRoi(function () { document.body.classList.remove("annghia"); if (S.noi && C.coLoa) speechSynthesis.cancel(); });
    if ($("sotay")) $("sotay").onclick = function () {
      var x = $("so-mo"); if (x) return x.remove();
      x = document.createElement("div"); x.id = "so-mo"; x.className = "soi";
      x.innerHTML = "<b>Manh mối đã có</b>" + (t.manh.length ? "<ul>" + t.manh.map(function (m) { return "<li>" + S.manh[m] + "</li>"; }).join("") + "</ul>" : "Chưa có manh mối nào."); $("trang").parentNode.insertBefore(x, $("trang"));
      cuon(x);
    };
    $("trang").addEventListener("click", function (e) { var b = e.target.closest("[data-doc]"); if (b) noi(b.dataset.doc); });
    var nut = function (chu, f) { $("day").innerHTML = '<button class="nut" id="toi">' + chu + "</button>"; $("toi").onclick = f; };
    function o() {
      var x = them(khung(n.tranh[i])); docO(n.tranh[i]); if (i) cuon(x); i++;
      if (i < n.tranh.length) nut(ch("tiep"), o); else if (n.hoi) nut(ch("tiep"), hoi); else if (n.chon) nut(ch("tiep"), re); else xong();
    }
    function hoi() { $("day").innerHTML = ""; if (S.noi && C.coLoa) speechSynthesis.cancel(); t.hoi++; cauHoi(n.hoi(t), xong); }
    function xong() {
      if (n.manh && t.manh.indexOf(n.manh) < 0) { t.manh.push(n.manh); if ($("sotay")) $("sotay").textContent = "📒 " + t.manh.length + "/" + Object.keys(S.manh).length; }
      t.da[ma] = 1;
      if (n.ket) return ketThuc(n.ket);
      if (n.chon) return re();
      if (n.hoi) di(n.toi); else nut(ch("lat"), function () { di(n.toi); });
    }
    function re() {
      $("day").innerHTML = ""; t.da[ma] = 1;
      var ds = typeof n.chon === "function" ? n.chon(t) : n.chon, x = them('<div class="box nga"><h3>' + (n.hoiRe ? dich(n.hoiRe) : ch("nga")) + '</h3><div class="lua ' + (ds[0].hinh ? "doi" : "dai") + '">' + ds.map(function (c, j) { return '<button data-j="' + j + '">' + (c.hinh ? '<img src="' + K.duong_hinh(c.hinh) + '" alt="">' : "") + c.chu + (c.nghia ? '<small class="nghia">' + c.nghia + "</small>" : "") + "</button>"; }).join("") + "</div></div>");
      cuon(x);
      x.onclick = function (e) { var b = e.target.closest("[data-j]"); if (!b) return; var c = ds[+b.dataset.j]; t.re = null; t.re = { nut: ma, t: chep(t) }; C.keu("lat"); noi(c.chu); di(c.toi); };
    }
    o();
  }

  /* ---- câu hỏi: sai lần 1 truyện rẽ nhầm và có gợi ý, sai lần 2 xem lời giải rồi truyện đi tiếp ---- */
  function cauHoi(q, xong) {
    var lan = 0, h = them('<div class="box hoi"><p class="viec">' + dich(q.viec) + "</p>" + (q.ve || "") + (q.minh ? '<div class="minhhoa"><img src="' + K.duong_hinh(q.minh) + '" alt=""></div>' : "") + (q.cau ? '<button class="cautruyen" data-doc="' + esc(q.cau.replace(/_+/g, "…")) + '">' + esc(q.cau).replace(/_+/, '<span class="trongc" id="cho">&nbsp;</span>') + (q.cau.indexOf("_") < 0 ? ' <span class="l">🔊</span>' : "") + "</button>" : "") + '<div id="de2"></div><div id="tl2"></div><div id="ra2" aria-live="polite"></div></div>');
    cuon(h); if (q.cau && q.cau.indexOf("_") < 0) noi(q.cau);
    function dung(loi) {
      C.keu("dung"); $("ra2").innerHTML = '<div class="dungroi"><p><b>✔ ' + (loi || q.roi ? dich(loi || q.roi) : ch("dung")) + '</b></p><button class="nut" id="toi">' + ch("lat") + '</button></div>'; $("toi").onclick = xong; $("ra2").scrollIntoView({ block: "nearest" });
    }
    /* chua = {goiy, giai, sai}; lai = làm lại; hien = điền đáp án rồi đi tiếp */
    function sai(v, chua, lai, hien) {
      lan++; if (lan === 1) t.loi++; C.keu("sai");
      var o = typeof chua.sai === "function" ? chua.sai(v) : chua.sai, het = lan > 1;
      $("ra2").innerHTML = '<div class="renham">' + (o && !het ? khung(o) : "") + '<div class="goiy2"><p><b>' + ch(het ? "giai" : "nham") + "</b></p><p>" + dich(het ? chua.giai : chua.goiy) + '</p></div><p class="giua"><button class="nut" id="toi">' + ch(het ? "hieu" : "lai") + "</button></p></div>";
      if (o && !het) docO(o);
      cuon($("ra2")); $("toi").onclick = function () { $("ra2").innerHTML = ""; if (het) hien(); else { lai(); cuon(h); } };
    }

    if (q.ds) {
      var ds = q.giu ? q.ds : tron(q.ds);
      if (q.de) $("de2").innerHTML = '<div class="de' + (q.dai ? " loi" : vua(q.de)) + '">' + q.de + "</div>";
      $("tl2").innerHTML = '<div class="lua' + (ds[0].svg ? " doi" : ds.some(function (x) { return x.chu && x.chu.replace(/<[^>]+>/g, "").length > 11; }) ? " dai" : "") + '">' + ds.map(function (x) { return '<button data-v="' + esc(x.v) + '" aria-label="' + esc(x.ten || x.chu || x.v) + '">' + (x.hinh ? '<img src="' + K.duong_hinh(x.hinh) + '" alt="">' : "") + (x.svg || "") + (x.chu || "") + "</button>"; }).join("") + "</div>";
      var khoa = false; $("tl2").onclick = function (e) {
        var b = e.target.closest("[data-v]"), v; if (!b || khoa) return; v = b.dataset.v; khoa = true;
        if (v === q.dap) { b.className = "duoc"; if ($("cho")) $("cho").textContent = q.dap; if (q.noi) noi(q.noi); return dung(); }
        b.className = "bo"; sai(v, q, function () { khoa = false; }, xong);
      };
    } else if (q.xep) {
      var goc = q.xep.split(""), m, dat; do { m = tron(goc); } while (m.join("") === q.xep);
      var vx = function () {
        $("tl2").innerHTML = '<div class="xep" id="o">' + goc.map(function (c, k) { return '<button data-k="' + k + '" aria-label="Ô ' + (k + 1) + '" class="' + (dat[k] === undefined ? "rong" : "") + '">' + (dat[k] === undefined ? "" : m[dat[k]]) + "</button>"; }).join("") + '</div><div class="xep kho">' + m.map(function (c, i) { return '<button data-m="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + c + "</button>"; }).join("") + "</div>";
      }, mo = function () {
        dat = []; vx();
        $("tl2").onclick = function (e) {
          var b = e.target.closest("button"); if (!b) return;
          if (b.dataset.m !== undefined) dat.push(+b.dataset.m); else if (+b.dataset.k < dat.length) dat.splice(+b.dataset.k, 1); else return;
          C.keu("lat"); vx(); if (dat.length < goc.length) return;
          $("tl2").onclick = null; var v = dat.map(function (i) { return m[i]; }).join("");
          $("o").classList.add(v === q.xep ? "ok" : "no"); if (v === q.xep) { noi(q.xep); dung(); } else sai(v, q, mo, xong);
        };
      }; mo();
    } else soNhap();

    /* bàn phím số; q.ma = nhiều phép tính nối tiếp, mỗi kết quả là một chữ cái */
    function soNhap() {
      var buoc = 0, ds = q.ma || [q], chu = [], go;
      var chuCai = function (n) { return String.fromCharCode(64 + Number(n)); };
      function ve() {
        var c = ds[buoc]; go = "";
        $("de2").innerHTML = (q.ma ? '<div class="bangma">' + Array.apply(0, Array(26)).map(function (x, i) { return "<span><b>" + chuCai(i + 1) + "</b>" + (i + 1) + "</span>"; }).join("") + '</div><div class="chuma">' + ds.map(function (x, i) { return '<b class="' + (i === buoc ? "nay2" : "") + '">' + (chu[i] || "") + "</b>"; }).join("") + "</div>" : "") + '<div class="de' + ((q.dai === undefined ? c.de.length > 32 : q.dai) ? " loi" : vua(c.de)) + '">' + c.de + "</div>";
        $("tl2").innerHTML = '<output class="o-so" id="go" aria-label="Số đã gõ"></output><div class="so-phim">' + ["1", "2", "3", "4", "5", "6", "7", "8", "9", q.am ? "−" : "", "0", "⌫"].map(function (x) { return x ? '<button data-p="' + x + '"' + (x === "⌫" ? ' aria-label="Xóa"' : "") + ">" + x + "</button>" : "<i></i>"; }).join("") + '</div><p class="giua"><button class="nut" id="gui" disabled>Trả lời</button></p>';
        nghe();
      }
      function an(p) {
        if (p === "⌫") go = go.slice(0, -1); else if (p === "−") { if (!q.am) return; go = go[0] === "−" ? go.slice(1) : "−" + go; } else if (go.replace("−", "").length < 4) go += p;
        $("go").textContent = go; $("gui").disabled = !/\d/.test(go);
      }
      function gui() {
        if (!/\d/.test(go)) return; ngung(); var c = ds[buoc], v = go.replace("−", "-");
        if (Number(v) === Number(c.so)) return qua();
        sai(v, { goiy: c.goiy, giai: c.giai, sai: c.sai || q.sai }, function () { go = ""; $("go").textContent = ""; $("gui").disabled = true; nghe(); }, function () { lan = 0; qua(true); });
      }
      function qua(giup) {
        if (q.ma) { chu[buoc] = chuCai(ds[buoc].so); buoc++; lan = 0; if (buoc < ds.length) { if (!giup) C.keu("dung"); return ve(); } ve2(); }
        if (giup && !q.ma) return xong();
        $("go").textContent = tru(ds[ds.length - 1].so); dung();
      }
      function ve2() { [].forEach.call($("de2").querySelectorAll(".chuma b"), function (b, i) { b.textContent = chu[i]; b.className = ""; }); }
      var phim = function (e) { if (!$("go")) return ngung(); if (/^\d$/.test(e.key)) an(e.key); else if (e.key === "-") an("−"); else if (e.key === "Backspace") an("⌫"); else if (e.key === "Enter" && e.target.id !== "lui") { e.preventDefault(); gui(); } };
      function nghe() { ngung(); $("tl2").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; if (b.id === "gui") gui(); else an(b.dataset.p); }; document.addEventListener("keydown", phim); }
      function ngung() { $("tl2") && ($("tl2").onclick = null); document.removeEventListener("keydown", phim); }
      ve();
    }
  }

  /* ---- cái kết ---- */
  function ketThuc(ma) {
    var k = kho(), moi = k.ket.indexOf(ma) < 0, con, x, sao, cong = moi ? [[1, "Tìm ra cái kết mới"]] : [], lui = t.lui, re = t.re;
    if (moi) k.ket.push(ma); k.dang = null; C.luu();
    con = Object.keys(S.ket).filter(function (y) { return k.ket.indexOf(y) < 0; });
    sao = t.loi <= S.sao[0] ? 3 : t.loi <= S.sao[1] ? 2 : 1; sao = Math.min(sao, S.ket[ma].sao || 3);
    /* đọc lại từ ngã rẽ: chỉ có sao khi ra cái kết mới, để không cày sao bằng một trang cuối */
    var coSao = !lui || moi;
    $("day").innerHTML = ""; C.keu("thang");
    x = them('<div class="box giua"><h2>' + S.ket[ma].bt + " " + dich(S.ket[ma].ten) + "</h2><h3>" + ch("tim").replace("#", k.ket.length + "/" + Object.keys(S.ket).length) + "</h3>" + kets(k.ket, moi ? ma : "") + (con.length ? '<p class="nho">💡 ' + dich(S.ket[con[0]].goi) + "</p>" : "<p><b>" + ch("het") + "</b></p>") + "<div>" + (coSao ? '<button class="nut" id="nhan">' + ch("nhan") + '</button>' : '<button class="nut" id="nhan">' + ch("ve") + '</button>') + (re ? '<button class="nut phu" id="quay">' + ch("quay") + '</button>' : "") + "</div></div>");
    var truyen = S, nhan = function () { C.het(truyen.ma, lui ? 1 : sao, cong, { dem: lui ? "Cái kết mới: " + String(truyen.ket[ma].ten).split("|")[0] : t.loi ? "Rẽ nhầm " + t.loi + " lần" : "Không rẽ nhầm lần nào", choiLai: function () { bia(truyen); } }); };
    $("nhan").onclick = function () { if (coSao) nhan(); else bia(truyen); };
    if (re) $("quay").onclick = function () {
      /* chưa nhận sao mà quay lại thì cộng sao luôn, rồi mới về ngã rẽ */
      if (coSao) { nhan(); }
      t = chep(re.t); t.lui = true; S = truyen; di(re.nut);
    };
  }

  window.TRO = { ma: "truyen-" + window.TRUYEN_LOP, lop: window.TRUYEN_LOP, kieu: window.TRUYEN_LOP < 6 ? "be" : "lon", mon: window.TRUYEN_MON, goc: "../../", tu: [], muc: {}, tro: A.map(function (x) { return { ma: x.ma, ten: x.ten, bt: x.bt, mau: x.mau, ta: x.ta }; }), duoi: window.TRUYEN_DUOI };
  C.mo();
})(window.CHOI, window.CANH);

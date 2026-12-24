/* Trò với cặp từ và đoạn văn: nối cặp trên bảng (đường nối rẽ tối đa hai lần), săn bong bóng đồng nghĩa/trái nghĩa, điền đoạn văn.
   C.T.cap = các nhóm từ ở cap-tu.js đã lọc theo lớp: [mức, nhóm A, nhóm B trái nghĩa, nghĩa A, nghĩa B, số thứ tự các nhóm dễ lẫn], thêm phần tử thứ 6 là số thứ tự của chính nó. */
(function (C) {
  var $ = C.$, esc = C.esc, tron = C.tron;
  var hai = function (a) { return tron(a).slice(0, 2); }, mot = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  /* từ quá dài thì chữ trên ô bé khó đọc nên không đưa vào bảng */
  var vua = function (t) { return !/[^\s-]{12}/.test(t); };
  /* n cặp không lẫn nhau. dong = đồng nghĩa, ngược lại là trái nghĩa. Mỗi cặp: {a, b, ghi} */
  function layCap(n, dong) {
    var p = C.p(), id = function (g) { return (dong ? "=" : "≠") + g[6]; }, cao = Math.max.apply(0, C.T.cap.map(function (g) { return g[0]; })), ra = [];
    var ds = tron(C.T.cap.filter(function (g) { return dong ? g[1].length > 1 || g[2].length > 1 : g[2].length; }));
    var d = function (g) { return p.gan.lastIndexOf(id(g)) + (g[0] < cao ? 12 : 0); };
    ds.sort(function (x, y) { return d(x) - d(y); });
    ds.forEach(function (g0) {
      var g = g0.slice(); g[1] = g[1].filter(vua); g[2] = g[2].filter(vua); if (dong ? g[1].length < 2 && g[2].length < 2 : !g[1].length || !g[2].length) return;
      if (ra.length >= n || ra.some(function (x) { return x.g[5].indexOf(g[6]) >= 0 || g[5].indexOf(x.g[6]) >= 0; })) return;
      var c, k;
      if (dong) { k = g[1].length > 1 && (g[2].length < 2 || Math.random() < 0.6) ? 1 : 2; c = hai(g[k]); ra.push({ g: g, a: c[0], b: c[1], ghi: "<b>" + esc(c[0]) + " = " + esc(c[1]) + "</b>: " + esc(g[k + 2]) }); }
      else { c = [mot(g[1]), mot(g[2])]; ra.push({ g: g, a: c[0], b: c[1], ghi: "<b>" + esc(c[0]) + "</b> (" + esc(g[3]) + ") ≠ <b>" + esc(c[1]) + "</b> (" + esc(g[4]) + ")" }); }
    });
    ra.forEach(function (x) { C.vuaGap(id(x.g)); });
    return tron(ra);
  }
  C.layCap = layCap;

  /* 🧩 nối cặp: màn chọn kiểu */
  C.BANG.noicap = function (tro) {
    if (C.T.mon) return bangNoi(tro, "nghia", tro.ten);
    var L = C.T.lop, p = C.p(), k = C.T.ma + "/noicap-", kieu = [];
    kieu.push(L < 6 ? ["hinh", "🖼️", "Hình và từ", "Nối hình với tên của nó"] : ["nghia", "🇻🇳", "Từ và nghĩa", "Nối từ trong bài với nghĩa tiếng Việt"]);
    if (L > 2) kieu.push(["dong", "🟰", "Đồng nghĩa", "Nối hai từ có nghĩa giống nhau"]);
    kieu.push(["trai", "↔️", "Trái nghĩa", "Nối hai từ có nghĩa ngược nhau"]);
    if (L > 5) kieu.push(kieu.shift());
    C.man(C.thanh(tro.ten) + '<p class="viec giua">Chọn kiểu bảng</p><div class="tros">' + kieu.map(function (x) {
      var n = p.ky[k + x[0]] || 0; return '<button class="tro chinh" data-k="' + x[0] + '"><span class="bt" style="background:' + tro.mau + '">' + x[1] + "</span><span><b>" + x[2] + "</b><small>" + x[3] + '</small><span class="sm" aria-label="Cao nhất ' + n + ' sao">' + "★★★".slice(0, n) + "<i>" + "★★★".slice(n) + "</i></span></span></button>";
    }).join("") + '</div><div class="box nho"><b>Cách chơi:</b> bấm hai ô hợp thành một cặp. Hai ô chỉ biến mất khi có đường trống nối chúng, và đường đó rẽ không quá hai lần. Đường được đi vòng ra ngoài mép bảng.</div>');
    C.noiLui();
    [].forEach.call($("san").querySelectorAll("[data-k]"), function (b) { b.onclick = function () { bangNoi(tro, b.dataset.k, b.querySelector("b").textContent); }; });
  };
  function bangNoi(tro, kieu, ten) {
    var L = C.T.lop, W = 4, n = L < 3 ? 8 : L < 6 ? 10 : 12, cap, i;
    if (kieu === "hinh" || kieu === "nghia") {
      cap = C.bo(n, function (w) { return kieu === "hinh" ? w.h && w.w.length <= 22 : w.w.length <= 24 && w.vi.length <= 25 && vua(w.w); }).map(function (w) { return { w: w, a: w.w, b: w.vi, hinh: kieu === "hinh", ghi: C.ghiTu(w) }; });
    } else cap = layCap(n, kieu === "dong");
    n = cap.length;
    var H = Math.ceil(n * 2 / W), o = [], conLai = n, chon = -1, lo = 0, gy = 0, chuoi = 0, cho = false, hen, xong = [];
    cap.forEach(function (c, k) { o.push({ c: k, m: 0 }, { c: k, m: 1 }); }); o = tron(o); while (o.length < W * H) o.push(null);
    C.luu();
    var nhan = function (x) { var c = cap[x.c]; return x.m && c.hinh ? "Hình " + c.w.vi : x.m ? c.b : c.a; };
    C.man(C.thanh(ten, "") + '<p class="viec giua">' + ({ hinh: "Nối hình với từ", nghia: C.loi("noi", "Nối từ với nghĩa"), dong: "Nối hai từ cùng nghĩa", trai: "Nối hai từ trái nghĩa" })[kieu] + '</p><div class="noi" id="noi"></div><p class="ghinoi" id="ghinoi" aria-live="polite">Chưa nối cặp nào</p><p class="giua"><button class="goiy" id="goiy">💡 Chỉ một cặp</button></p>');
    C.noiLui(); C.khiRoi(function () { clearTimeout(hen); });
    /* cỡ chữ vừa ô để không ngắt giữa một từ */
    var do1 = document.createElement("canvas").getContext("2d"), co = function (t) {
      do1.font = "700 20px " + getComputedStyle(document.body).fontFamily;
      var r = ($("noi").clientWidth - 32) / W - 9, d = Math.max.apply(0, t.split(/[\s-]/).map(function (x) { return do1.measureText(x).width; }));
      return Math.max(9, Math.min(t.length > 14 ? 13 : 17, 20 * r / d)).toFixed(1);
    };
    function ve() {
      $("noi").innerHTML = o.map(function (x, k) {
        if (!x) return "<span></span>"; var t = nhan(x), c = cap[x.c];
        return '<button data-i="' + k + '" class="m' + (k * 7 + x.c * 3) % 4 + (k === chon ? " on" : "") + '" aria-label="' + esc(t) + '">' + (x.m && c.hinh ? C.hinh(c.w) : '<b style="font-size:' + co(t) + 'px">' + esc(t) + "</b>") + "</button>";
      }).join("") + '<svg id="day" aria-hidden="true"></svg>';
      $("phai").textContent = n - conLai + "/" + n;
    }
    /* đường nối ít lần rẽ nhất giữa hai ô, tính cả một vành trống quanh bảng; null nếu phải rẽ hơn hai lần */
    function duong(a, b) {
      var X = W + 2, Y = H + 2, vt = function (k) { return (Math.floor(k / W) + 1) * X + k % W + 1; }, trong = function (z) { var r = Math.floor(z / X), c = z % X; return r === 0 || c === 0 || r === Y - 1 || c === X - 1 || !o[(r - 1) * W + c - 1]; };
      var tu = vt(a), den = vt(b), truoc = {}, bac = {}, hang = [tu]; bac[tu] = 0;
      while (hang.length) {
        var z = hang.shift(); if (bac[z] > 2) break;
        for (var h = 0; h < 4; h++) {
          var dr = [0, 0, 1, -1][h], dc = [1, -1, 0, 0][h], r = Math.floor(z / X) + dr, c = z % X + dc;
          while (r >= 0 && c >= 0 && r < Y && c < X) {
            var q = r * X + c; if (q !== den && !trong(q)) break;
            if (bac[q] === undefined) { bac[q] = bac[z] + 1; truoc[q] = z; hang.push(q); }
            if (q === den) { var d = [q]; while (truoc[d[0]] !== undefined) d.unshift(truoc[d[0]]); return d.map(function (y) { return [Math.floor(y / X) - 1, y % X - 1]; }); }
            r += dr; c += dc;
          }
        }
      }
      return null;
    }
    function timCap() { for (var a = 0; a < o.length; a++) if (o[a]) for (var b = a + 1; b < o.length; b++) if (o[b] && o[b].c === o[a].c && duong(a, b)) return [a, b]; return null; }
    /* hết đường thì xáo các ô còn lại; lần cuối đặt hẳn một cặp cạnh nhau để chắc chắn có đường */
    function bao() {
      if (!conLai || timCap()) return false;
      var vt = [], con; o.forEach(function (x, k) { if (x) vt.push(k); });
      for (i = 0; i < 60; i++) { con = tron(vt.map(function (k) { return o[k]; })); vt.forEach(function (k, j) { o[k] = con[j]; }); if (timCap()) return true; }
      con.sort(function (x, y) { return x.c - y.c; }); o = con; while (o.length < W * H) o.push(null); return true;
    }
    function keDuong(d) {
      var s = $("noi").getBoundingClientRect(), nut = $("noi").children, x = [], y = [], k, e;
      for (k = 0; k < W; k++) { e = nut[k].getBoundingClientRect(); x[k] = e.left + e.width / 2 - s.left; }
      for (k = 0; k < H; k++) { e = nut[k * W].getBoundingClientRect(); y[k] = e.top + e.height / 2 - s.top; }
      x[-1] = y[-1] = 6; x[W] = s.width - 6; y[H] = s.height - 6;
      $("day").innerHTML = '<polyline points="' + d.map(function (q) { return x[q[1]] + "," + y[q[0]]; }).join(" ") + '"/>';
    }
    function noi(a, b, d) {
      var c = cap[o[a].c]; cho = true; chon = -1; conLai--; xong.push(c); C.keu("dung"); ve(); keDuong(d);
      [a, b].forEach(function (k) { $("noi").children[k].classList.add("xong"); });
      $("ghinoi").innerHTML = c.ghi + (c.w && c.w.src === "them" ? " ⚡" : ""); C.doc(kieu === "dong" || kieu === "trai" ? c.a + ". " + c.b : c.a);
      $("phai").textContent = n - conLai + "/" + n;
      hen = setTimeout(function () {
        o[a] = o[b] = null; cho = false; var xao = bao(); ve(); if (xao) $("ghinoi").innerHTML += "<br>🔀 Hết đường nối nên các ô vừa được xáo lại.";
        if (!conLai) het();
      }, 520);
    }
    function het() {
      var tru = lo + gy * 2, sao = tru <= 2 ? 3 : tru <= 6 ? 2 : 1, k = C.T.ma + "/noicap-" + kieu, p = C.p();
      $("goiy").hidden = true; $("noi").hidden = true; $("ghinoi").hidden = true;
      C.tiepTuc("<p class='d'>Dọn sạch bảng rồi!</p>" + xong.map(function (c) { return "<p class='g'>" + c.ghi + "</p>"; }).join(""), function () {
        p.ky[k] = Math.max(p.ky[k] || 0, sao);
        C.het(tro.ma, sao, C.suuTapTu(cap.filter(function (c) { return c.w; }).map(function (c) { return c.w; })), { dem: "Nối " + n + " cặp" + (lo ? ", nhầm " + lo + " lần" : ", không nhầm lần nào") + (gy ? ", nhờ chỉ " + gy + " cặp" : ""), huy: gy ? [] : ["noicap"], choiLai: function () { bangNoi(tro, kieu, ten); } });
      });
    }
    $("noi").onclick = function (e) {
      var b = e.target.closest("[data-i]"); if (!b || cho) return; var k = +b.dataset.i, x = o[k];
      if (chon < 0) { chon = k; C.keu("lat"); if (!(x.m && (kieu === "hinh" || kieu === "nghia"))) C.doc(nhan(x)); return ve(); }
      if (chon === k) { chon = -1; return ve(); }
      if (o[chon].c === x.c) {
        var d = duong(chon, k); if (d) return noi(chon, k, d);
        $("ghinoi").textContent = "Đúng cặp rồi nhưng đường nối đang bị chặn. Gỡ cặp khác trước nhé."; C.keu("lat"); chon = -1; return ve();
      }
      var w = cap[o[chon].c].w; if (w && w.src !== "them") { C.nhoSai(w.w, true); C.luu(); }
      lo++; C.keu("sai"); $("ghinoi").textContent = "“" + nhan(o[chon]) + "” và “" + nhan(x) + "” chưa phải một cặp."; chon = -1; ve(); $("noi").children[k].classList.add("rung");
    };
    $("goiy").onclick = function () { if (cho) return; var c = timCap(); if (!c) return; gy++; chon = -1; ve(); c.forEach(function (k) { $("noi").children[k].classList.add("chi"); }); };
    bao(); ve();
  }

  /* 🫧 săn bong bóng: 12 câu, 3 tim; mỗi câu ba bong bóng bay lên, bấm từ đồng nghĩa hoặc trái nghĩa của từ ở trên */
  C.BANG.bongbong = function (tro) {
    var L = C.T.lop, SO = 12, vt = 0, tim = 3, dung = 0, on = [], hen, dem, q, xong = true;
    var cau = [], ca = L < 3 ? layCap(12, false).map(function (c) { return [c, false]; }) : layCap(6, false).map(function (c) { return [c, false]; }).concat(layCap(6, true).map(function (c) { return [c, true]; }));
    while (ca.length < SO) ca.push(mot(ca)); ca = tron(ca).slice(0, SO); C.luu();
    var viec = L < 3 ? "Bấm bong bóng có từ trái nghĩa" : "Đọc kỹ: câu hỏi lúc thì cùng nghĩa, lúc thì trái nghĩa";
    C.man(C.thanh(tro.ten, "") + '<div class="box giua"><p class="to">' + viec + '</p><p class="nho">Có 12 câu và 3 trái tim. Bong bóng bay mất hoặc bấm nhầm thì mất một tim.</p><button class="nut" id="bd">Bắt đầu</button></div>');
    C.noiLui(); C.khiRoi(function () { clearTimeout(hen); clearTimeout(dem); });
    $("bd").onclick = function () { C.man(C.thanh(tro.ten, "") + '<div class="box san2"><p class="viec" id="viec"></p><p class="dich" id="dich"></p><p class="nho giua" id="nghia2" aria-live="polite"></p><div class="troi" id="troi"></div></div>'); C.noiLui(); C.khiRoi(function () { clearTimeout(hen); clearTimeout(dem); }); $("troi").onclick = bam; ra(); };
    function ra() {
      var c = ca[vt][0], dong = ca[vt][1], g = c.g, a = c.a, b = c.b, bay = [], T = C.T.cap;
      if (!dong && Math.random() < 0.5) { a = c.b; b = c.a; }
      /* bẫy: hỏi cùng nghĩa thì cho từ trái nghĩa và ngược lại */
      var nA = g[1].indexOf(a) >= 0 ? 1 : 2, kia = (dong ? g[3 - nA] : g[nA]).filter(function (x) { return x !== a && x !== b; });
      if (L > 2 && kia.length) bay.push(mot(kia));
      while (bay.length < 2) { var h = mot(T); if (h[6] !== g[6] && h[5].indexOf(g[6]) < 0 && g[5].indexOf(h[6]) < 0) { var w = mot(h[1].concat(h[2])); if (bay.indexOf(w) < 0) bay.push(w); } }
      q = { dap: b, ghi: c.ghi, tu: a, dong: dong }; xong = false;
      $("phai").textContent = "❤️❤️❤️".slice(0, tim * 2) + " " + (vt + 1) + "/" + SO;
      $("viec").innerHTML = dong ? 'Tìm từ <u class="cung2">CÙNG NGHĨA</u> với' : 'Tìm từ <u class="trai2">TRÁI NGHĨA</u> với'; $("dich").textContent = a; $("nghia2").textContent = L < 6 ? g[nA + 2] : "\u00a0";
      var giay = (L < 3 ? 13 : L < 6 ? 11 : 9) - vt * 0.25;
      $("troi").innerHTML = tron([b].concat(bay)).map(function (w, i) { return '<button data-w="' + esc(w) + '" style="left:' + (i * 33.33 + 0.6) + "%;animation-duration:" + giay + "s;animation-delay:" + [0, 0.35, 0.15][i] + 's"><b' + (w.length > 9 ? ' class="nho2"' : "") + ">" + esc(w) + "</b></button>"; }).join("");
      if (L < 6) C.doc(a);
      hen = setTimeout(function () { if (document.hidden) return ra(); cham(null); }, giay * 1000);
    }
    function bam(e) { var b = e.target.closest("button"); if (b && !xong) cham(b); }
    function cham(b) {
      if (xong) return; xong = true; clearTimeout(hen); var ok = b && b.dataset.w === q.dap;
      $("troi").classList.add("dung2"); [].forEach.call($("troi").children, function (x) { x.className = x.dataset.w === q.dap ? "ok" : x === b ? "no" : "mo2"; });
      if (ok) dung++; else { tim--; on.push(q.tu + (q.dong ? " = " : " ≠ ") + q.dap); }
      C.keu(ok ? "dung" : "sai"); C.doc(q.dap); $("nghia2").innerHTML = (ok ? "✔ " : b ? "✘ " : "⏰ ") + q.ghi; $("phai").textContent = "❤️❤️❤️".slice(0, tim * 2) + " " + (vt + 1) + "/" + SO; vt++;
      dem = setTimeout(function () { $("troi").classList.remove("dung2"); if (tim && vt < SO) ra(); else het(); }, ok ? 1100 : 2600);
    }
    function het() { C.het(tro.ma, dung >= 11 ? 3 : dung >= 9 ? 2 : dung >= 5 ? 1 : 0, [], { dem: "Bắt đúng " + dung + "/" + SO + " bong bóng", on: on, choiLai: function () { C.BANG.bongbong(tro); } }); }
  };

  /* 📄 điền đoạn văn: 4 chỗ trống, 5 từ. T.doan = [{src, ten, van, vi, thua}] */
  C.BANG.doan = function (tro) {
    var p = C.p(), ds = C.T.doan.slice(), d = function (x) { return p.gan.lastIndexOf("¶" + x.ten); };
    ds.sort(function (a, b) { return (a.src === b.src ? 0 : a.src === "bai" ? -1 : 1) + (d(a) - d(b)) * 9; });
    var D = ds[0], dap = [], go = [], nay = 0, lan = 0, dau = 0, khoa = []; C.vuaGap("¶" + D.ten); C.luu();
    D.van.replace(/\{(.+?)\}/g, function (_, x) { dap.push(x); });
    var tu = tron(dap.concat(D.thua)), k = -1;
    C.man(C.thanh(tro.ten, "") + '<div class="box"><h3>' + esc(D.ten) + '</h3><p class="van" id="van">' + esc(D.van).replace(/\{.+?\}/g, function () { k++; return '<button class="lo" data-o="' + k + '" aria-label="Chỗ trống ' + (k + 1) + '"></button>'; }) + '</p><p class="nho">Bấm một chỗ trống rồi chọn từ. Có một từ thừa.</p><div class="nhanh" id="kho">' + tu.map(function (w) { return '<button data-w="' + esc(w) + '">' + esc(w) + "</button>"; }).join("") + '</div><p class="nho" id="bao" aria-live="polite"></p><button class="nut" id="kt" disabled>Kiểm tra</button></div>');
    C.noiLui();
    function ve() {
      [].forEach.call($("van").querySelectorAll(".lo"), function (b, i) { b.textContent = go[i] || String(i + 1); b.className = "lo" + (khoa[i] ? " ok" : i === nay ? " on" : "") + (go[i] ? " day2" : ""); });
      [].forEach.call($("kho").children, function (b) { b.disabled = go.indexOf(b.dataset.w) >= 0; }); $("kt").disabled = dap.some(function (_, i) { return !go[i]; });
    }
    var ke = function () { nay = dap.findIndex(function (_, i) { return !go[i]; }); };
    $("van").onclick = function (e) { var b = e.target.closest(".lo"); if (!b || khoa[+b.dataset.o]) return; nay = +b.dataset.o; go[nay] = undefined; C.keu("lat"); ve(); };
    $("kho").onclick = function (e) { var b = e.target.closest("button"); if (!b || b.disabled || nay < 0) return; go[nay] = b.dataset.w; C.keu("lat"); ke(); ve(); };
    $("kt").onclick = function () {
      var dung = 0; lan++; dap.forEach(function (x, i) { khoa[i] = go[i] === x; if (khoa[i]) dung++; }); if (lan === 1) dau = dung;
      C.keu(dung === 4 ? "dung" : "sai");
      if (dung < 4 && lan < 3) { dap.forEach(function (_, i) { if (!khoa[i]) go[i] = undefined; }); $("bao").textContent = "Đúng " + dung + "/4. Thử lại các chỗ còn trống nhé."; ke(); return ve(); }
      go = dap.slice(); khoa = [1, 1, 1, 1]; ve(); $("kt").hidden = $("kho").hidden = true; $("bao").textContent = ""; $("van").onclick = null;
      C.doc(D.van.replace(/[{}]/g, ""));
      C.tiepTuc("<p class='d'>" + (dung === 4 ? "Đoạn văn hoàn chỉnh!" : "Đáp án đã điền ở trên.") + "</p><p class='g'>" + esc(D.vi) + "</p>", function () { C.het(tro.ma, dau === 4 ? 3 : dau >= 2 ? 2 : dung === 4 ? 1 : 0, [], { dem: "Lần đầu đúng " + dau + "/4 chỗ trống", choiLai: function () { C.BANG.doan(tro); } }); });
    };
    ve();
  };
})(window.CHOI);

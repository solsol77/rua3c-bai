/* Các trò có bảng riêng. Mỗi hàm C.BANG[mã](tro) tự vẽ và gọi C.het khi xong. Bộ từ lấy bằng C.bo: 4 từ trong bài + 1 từ ôn + 1 từ ngoài sách, thiếu thì bù. */
(function (C) {
  var $ = C.$, esc = C.esc, tron = C.tron;
  var suuTap = function (ds) { var c = []; ds.forEach(function (w) { if (w.src === "them" && C.suuTap(w.w) && !c.length) c.push([1, "Thêm từ “" + esc(w.w) + "” vào bộ sưu tập"]); }); return c; };
  var ghi = function (w) { return "<b>" + esc(w.w) + '</b> <span class="ipa">' + w.ipa + "</span> – " + esc(w.vi); };
  C.suuTapTu = suuTap; C.ghiTu = ghi;
  /* Nút qua màn kết quả, để người chơi kịp đọc bảng đã xong */
  var tiepTuc = C.tiepTuc = function (h, f) { var d = document.createElement("div"); d.className = "fb ok"; d.innerHTML = "<div>" + h + '<button class="nut" id="tiep">Xem sao ▶</button></div>'; $("san").appendChild(d); $("tiep").onclick = f; $("tiep").focus({ preventScroll: true }); };

  /* 🃏 lật thẻ: ghép hình với từ */
  C.BANG.latthe = function (tro) {
    var ds = C.bo(6, function (w) { return w.h; }), S = ds.length, the = tron(ds.map(function (w) { return { w: w, k: "h" }; }).concat(ds.map(function (w) { return { w: w, k: "t" }; }))), mo = [], xong = 0, lan = 0, hen;
    C.man(C.thanh(tro.ten, "0 lần lật") + '<p class="viec giua">Tìm cặp hình và từ (⚡ là từ ngoài sách)</p><div class="thes">' + the.map(function (t, i) { return '<button class="lat" data-i="' + i + '" aria-label="Thẻ úp"><span class="truoc">?</span><span class="sau">' + (t.k === "h" ? C.hinh(t.w) : "<b" + (t.w.w.length > 11 ? ' class="dai"' : "") + ">" + esc(t.w.w) + (t.w.src === "them" ? " ⚡" : "") + "</b>") + "</span></button>"; }).join("") + "</div>");
    C.noiLui(); C.khiRoi(function () { clearTimeout(hen); $("san").onclick = null; });
    $("san").onclick = function (e) {
      var b = e.target.closest(".lat"); if (!b || b.classList.contains("mo") || mo.length === 2) return;
      var t = the[+b.dataset.i]; b.classList.add("mo"); b.setAttribute("aria-label", t.k === "t" ? t.w.w : "Hình " + t.w.vi); mo.push([t, b]); C.keu("lat"); if (t.k === "t") C.doc(t.w.w);
      if (mo.length < 2) return;
      $("phai").textContent = ++lan + " lần lật";
      if (mo[0][0].w === mo[1][0].w) {
        mo.forEach(function (m) { m[1].classList.add("cap"); }); mo = []; xong++; C.keu("dung");
        if (xong === S) tiepTuc("<p class='d'>Đủ " + S + " cặp rồi!</p>" + ds.filter(function (w) { return w.src === "them"; }).map(function (w) { return "<p>⚡ " + ghi(w) + "</p>"; }).join(""), function () { C.het(tro.ma, lan <= S * 2 - 1 ? 3 : lan <= S * 2 + 4 ? 2 : 1, suuTap(ds), { dem: "Tìm đủ " + S + " cặp sau " + lan + " lần lật", choiLai: function () { C.BANG.latthe(tro); } }); });
      } else hen = setTimeout(function () { mo.forEach(function (m) { m[1].classList.remove("mo"); m[1].setAttribute("aria-label", "Thẻ úp"); }); mo = []; }, 900);
    };
  };

  /* 🔎 tìm từ trong bảng chữ 10 × 10: kéo ngang hoặc dọc, hoặc bấm chữ đầu rồi chữ cuối */
  C.BANG.timtu = function (tro) {
    var N = 10, ds = C.bo(6, function (w) { return w.h && w.ch.length > 2 && w.ch.length <= 10; }, function (a, b) { return a.ch.indexOf(b.ch) < 0 && b.ch.indexOf(a.ch) < 0; }), o, i, dem = function (s) { var n = 0, h = [], k, r; for (r = 0; r < N; r++) { h.push(o.slice(r * N, r * N + N).join("")); h.push(o.filter(function (_, x) { return x % N === r; }).join("")); } h.forEach(function (d) { for (k = d.indexOf(s); k >= 0; k = d.indexOf(s, k + 1)) n++; }); return n; };
    function xepBang() {
      o = new Array(N * N).fill("");
      return ds.slice().sort(function (a, b) { return b.ch.length - a.ch.length; }).every(function (w) {
        for (var t = 0; t < 80; t++) {
          var doc = Math.random() < 0.5, a = Math.floor(Math.random() * N), b = Math.floor(Math.random() * (N - w.ch.length + 1)), v = w.ch.split("").map(function (_, k) { return doc ? (b + k) * N + a : a * N + b + k; });
          if (v.every(function (x, k) { return !o[x] || o[x] === w.ch[k]; })) { v.forEach(function (x, k) { o[x] = w.ch[k]; }); return true; }
        }
        return false;
      }) && (o = o.map(function (c) { return c || "abcdefghiklmnoprstuwy"[Math.floor(Math.random() * 21)]; }), ds.every(function (w) { return dem(w.ch) === 1; }));
    }
    for (i = 0; i < 200 && !xepBang(); i++);
    var thay = [], gy = 0, dau = -1, keo = false, sang = [];
    C.man(C.thanh(tro.ten, "0/" + ds.length) + '<p class="viec giua">Kéo từ chữ đầu đến chữ cuối</p><div class="bangchu" id="bc">' + o.map(function (c, k) { return '<span data-k="' + k + '">' + c + "</span>"; }).join("") + '</div><div class="canTim">' + ds.map(function (w, k) { return '<span id="t' + k + '">' + C.hinh(w) + esc(w.w) + (w.src === "them" ? " ⚡" : "") + "</span>"; }).join("") + '</div><p class="giua"><button class="goiy" id="goiy">💡 Chỉ giúp một từ</button></p>');
    C.noiLui();
    var oc = $("bc").children;
    function duong(a, b) { var r = [], d = Math.floor(a / N) === Math.floor(b / N) ? 1 : a % N === b % N ? N : 0, x; if (!d) return [a]; for (x = Math.min(a, b); x <= Math.max(a, b); x += d) r.push(x); return a <= b ? r : r.reverse(); }
    function to(v) { sang.forEach(function (x) { oc[x].classList.remove("chon"); }); sang = v; v.forEach(function (x) { oc[x].classList.add("chon"); }); }
    function xet(v) {
      var s = v.map(function (x) { return o[x]; }).join(""), k = ds.findIndex(function (w) { return w.ch === s || w.ch === s.split("").reverse().join(""); });
      if (k < 0 || thay.indexOf(k) >= 0) return false; duoc(k, v); return true;
    }
    function duoc(k, v) {
      thay.push(k); v.forEach(function (x) { oc[x].classList.add("co"); }); $("t" + k).classList.add("co"); $("phai").textContent = thay.length + "/" + ds.length; C.keu("dung"); C.doc(ds[k].w);
      if (thay.length === ds.length) { $("goiy").hidden = true; tiepTuc("<p class='d'>Tìm đủ rồi!</p>" + ds.filter(function (w) { return w.src === "them"; }).map(function (w) { return "<p>⚡ " + ghi(w) + "</p>"; }).join(""), function () { C.het(tro.ma, gy === 0 ? 3 : gy < 3 ? 2 : 1, suuTap(ds), { dem: "Tìm đủ " + ds.length + " từ" + (gy ? ", nhờ chỉ giúp " + gy + " từ" : ""), choiLai: function () { C.BANG.timtu(tro); } }); }); }
    }
    var otai = function (e) { var x = document.elementFromPoint(e.clientX, e.clientY); return x && x.dataset && x.parentNode === $("bc") ? +x.dataset.k : -1; };
    $("bc").onpointerdown = function (e) {
      var k = otai(e); if (k < 0) return; e.preventDefault(); keo = true;
      if (dau >= 0 && dau !== k) { var v = duong(dau, k); dau = -1; if (v.length > 1 && xet(v)) { keo = false; return to([]); } }
      dau = k; to([k]);
    };
    $("bc").onpointermove = function (e) { if (!keo || dau < 0) return; var k = otai(e); if (k >= 0) to(duong(dau, k)); };
    $("bc").onpointerup = $("bc").onpointercancel = function () { if (!keo) return; keo = false; if (sang.length > 1) { if (!xet(sang)) C.keu("lat"); dau = -1; to([]); } };
    $("goiy").onclick = function () {
      var k = ds.findIndex(function (_, x) { return thay.indexOf(x) < 0; }), s = ds[k].ch, a, b; gy++;
      for (a = 0; a < N * N; a++) for (b = 1; b <= N; b += N - 1) { var v = s.split("").map(function (_, x) { return a + x * b; }); if (v[v.length - 1] < N * N && (b === N || Math.floor(a / N) === Math.floor(v[v.length - 1] / N)) && v.map(function (x) { return o[x]; }).join("") === s) return duoc(k, v); }
    };
  };

  /* bàn phím chung cho đoán từ và ô chữ */
  function banPhim() { return '<div class="phim" id="phim">' + ["qwertyuiop", "asdfghjkl", "+zxcvbnm-"].map(function (h) { return "<div>" + h.split("").map(function (c) { return c === "+" ? '<button data-p="ok" class="rong2">Xong</button>' : c === "-" ? '<button data-p="xoa" class="rong2" aria-label="Xóa">⌫</button>' : '<button data-p="' + c + '">' + c + "</button>"; }).join("") + "</div>"; }).join("") + "</div>"; }
  function noiPhim(f) {
    $("phim").onclick = function (e) { var b = e.target.closest("button"); if (b) f(b.dataset.p); };
    var g = function (e) { if (e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key === "Enter" ? "ok" : e.key === "Backspace" ? "xoa" : /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : ""; if (!k || (k === "ok" && e.target.tagName === "BUTTON" && !e.target.dataset.p)) return; e.preventDefault(); f(k); };
    document.addEventListener("keydown", g); C.khiRoi(function () { document.removeEventListener("keydown", g); });
  }

  /* 🕵️ đoán từ bí ẩn: 6 lượt; sau 2 lượt hiện định nghĩa, sau 4 lượt hiện nghĩa tiếng Việt */
  C.BANG.doantu = function (tro) {
    var r = Math.random(), src = r < 0.7 ? "bai" : r < 0.88 ? "on" : "them", duoc = function (x) { return /^[a-z]{4,9}$/.test(x.w) && x.dn; }, w = [src, "bai", "on", "them"].reduce(function (a, s) { return a || C.lay(s, 1, duoc)[0]; }, null), L = w.w.length, lan = 0, go = "", hetRoi = false;
    C.luu();
    C.man(C.thanh(tro.ten, "0/6") + '<p class="viec giua">' + (w.src === "them" ? "⚡ Từ ngoài sách, " : "") + "Từ có " + L + ' chữ cái</p><div class="doan6" id="luoi" style="--l:' + L + '">' + new Array(6 * L + 1).join("<span></span>") + '</div><p class="chu3"><i class="dung">A</i> đúng chỗ <i class="lech">A</i> có nhưng sai chỗ <i class="khong">A</i> không có</p><div id="gy" class="gys" aria-live="polite"></div>' + banPhim());
    C.noiLui();
    var o = $("luoi").children, bac = { khong: 1, lech: 2, dung: 3 };
    function ve() { for (var i = 0; i < L; i++) o[lan * L + i].textContent = go[i] || ""; }
    noiPhim(function (k) {
      if (hetRoi) return;
      if (k === "xoa") { go = go.slice(0, -1); return ve(); }
      if (k !== "ok") { if (go.length < L) { go += k; ve(); } return; }
      if (go.length < L) { $("luoi").classList.remove("rung"); void $("luoi").offsetWidth; $("luoi").classList.add("rung"); return; }
      var kq = [], con = w.w.split(""), i, j;
      for (i = 0; i < L; i++) if (go[i] === w.w[i]) { kq[i] = "dung"; con[i] = ""; }
      for (i = 0; i < L; i++) if (!kq[i]) { j = con.indexOf(go[i]); kq[i] = j >= 0 ? "lech" : "khong"; if (j >= 0) con[j] = ""; }
      for (i = 0; i < L; i++) { o[lan * L + i].className = kq[i]; var b = $("phim").querySelector('[data-p="' + go[i] + '"]'); if ((bac[b.className] || 0) < bac[kq[i]]) b.className = kq[i]; }
      lan++; $("phai").textContent = lan + "/6";
      var ok = go === w.w; go = "";
      if (ok || lan === 6) {
        hetRoi = true; C.nhoSai(w.w, !ok); C.keu(ok ? "dung" : "sai"); C.doc(w.w);
        tiepTuc("<p class='d'>" + (ok ? "Đoán ra rồi!" : "Từ bí ẩn là:") + "</p><p>" + ghi(w) + '</p><p class="g">' + esc(w.dn) + "</p>", function () { C.het(tro.ma, !ok ? 0 : lan <= 4 ? 3 : lan <= 5 ? 2 : 1, ok ? suuTap([w]) : [], { dem: ok ? "Đoán ra sau " + lan + " lượt" : "Từ bí ẩn là “" + w.w + "”", huy: ok && lan <= 3 ? ["tham"] : [], choiLai: function () { C.BANG.doantu(tro); } }); });
      } else { C.keu("lat"); $("gy").innerHTML = (lan >= 2 ? "<p>💡 " + esc(w.dn) + "</p>" : "<p>Gợi ý đầu tiên hiện sau 2 lượt.</p>") + (lan >= 4 ? "<p>💡 " + esc(w.vi) + ", bắt đầu bằng “" + w.w[0].toUpperCase() + "”</p>" : ""); }
    });
  };

  /* ✏️ ô chữ nhỏ: máy tự xếp 5–6 từ cắt nhau, rộng tối đa 10 ô, cao tối đa 8 ô để vừa màn điện thoại */
  function xepOChu(ds) {
    var tot = null;
    for (var t = 0; t < 120; t++) {
      var a = tron(ds), o = {}, dat = [], key = function (r, c) { return r + "," + c; };
      var vua = function (w, r, c, d) { /* số ô cắt nhau, hoặc -1 nếu không đặt được */
        var cat = 0, dr = d ? 1 : 0, dc = d ? 0 : 1, L = w.length; if (o[key(r - dr, c - dc)] || o[key(r + dr * L, c + dc * L)]) return -1;
        for (var i = 0; i < L; i++) { var x = r + dr * i, y = c + dc * i, h = o[key(x, y)]; if (h) { if (h !== w[i]) return -1; cat++; } else if (o[key(x + dc, y + dr)] || o[key(x - dc, y - dr)]) return -1; }
        return cat;
      };
      var ghi1 = function (w, r, c, d) { w.ch.split("").forEach(function (ch, i) { o[key(r + (d ? i : 0), c + (d ? 0 : i))] = ch; }); dat.push({ w: w, r: r, c: c, d: d }); };
      var khung = function (them) { var rs = [], cs = []; dat.concat(them || []).forEach(function (x) { var L = x.w.ch.length - 1; rs.push(x.r, x.r + (x.d ? L : 0)); cs.push(x.c, x.c + (x.d ? 0 : L)); }); return { r0: Math.min.apply(0, rs), c0: Math.min.apply(0, cs), h: Math.max.apply(0, rs) - Math.min.apply(0, rs) + 1, w: Math.max.apply(0, cs) - Math.min.apply(0, cs) + 1 }; };
      ghi1(a[0], 0, 0, 0);
      for (var vong = 0; vong < 2; vong++) a.slice(1).forEach(function (w) {
        if (dat.some(function (x) { return x.w === w; })) return; var ung = [];
        dat.forEach(function (x) { x.w.ch.split("").forEach(function (ch, i) { w.ch.split("").forEach(function (c2, j) { if (ch !== c2) return; var d = x.d ? 0 : 1, r = x.d ? x.r + i : x.r - j, c = x.d ? x.c - j : x.c + i, k, n = vua(w.ch, r, c, d); if (n > 0 && (k = khung([{ w: w, r: r, c: c, d: d }])).w <= 10 && k.h <= 8) ung.push([n, r, c, d]); }); }); });
        if (ung.length) { var u = tron(ung).sort(function (x, y) { return y[0] - x[0]; })[0]; ghi1(w, u[1], u[2], u[3]); }
      });
      if (!tot || dat.length > tot.dat.length) tot = { dat: dat, k: khung() }; if (dat.length === ds.length) break;
    }
    tot.dat.forEach(function (x) { x.r -= tot.k.r0; x.c -= tot.k.c0; }); return tot;
  }
  C.BANG.ochu = function (tro) {
    var X, t, i;
    for (t = 0; t < 12; t++) { X = xepOChu(C.bo(6, function (w) { return w.ch.length > 2 && w.ch.length <= 10 && w.dn; })); if (X.dat.length >= 5) break; }
    var dat = X.dat.sort(function (a, b) { return a.r - b.r || a.c - b.c; }), W = X.k.w, H = X.k.h, o = {}, so = {}, dem = 0, go = {}, chon = 0, vt = 0, gy = 0, lo = 0, xong = false;
    C.luu();
    dat.forEach(function (x) { var k = x.r * W + x.c; x.so = so[k] = so[k] || ++dem; x.o = x.w.ch.split("").map(function (ch, j) { var z = (x.r + (x.d ? j : 0)) * W + x.c + (x.d ? 0 : j); o[z] = ch; return z; }); });
    var h = ""; for (i = 0; i < W * H; i++) h += o[i] ? '<button data-o="' + i + '">' + (so[i] ? "<sup>" + so[i] + "</sup>" : "") + "<b></b></button>" : "<span></span>";
    C.man(C.thanh(tro.ten, "") + '<div class="ochu" id="oc" style="--w:' + W + '">' + h + '</div><div class="day"><div class="goichu"><button id="truoc" aria-label="Từ trước">‹</button><p id="goi" aria-live="polite"></p><button id="ke" aria-label="Từ sau">›</button><button id="goiy" aria-label="Mở một chữ">💡</button></div>' + banPhim() + "</div>");
    C.noiLui();
    var nut = function (z) { return $("oc").querySelector('[data-o="' + z + '"]'); };
    function ve() {
      var x = dat[chon];
      Object.keys(o).forEach(function (z) { z = +z; var b = nut(z); b.querySelector("b").textContent = go[z] || ""; b.className = (x.o.indexOf(z) >= 0 ? "tu " : "") + (x.o[vt] === z ? "nay " : "") + (dat.some(function (y) { return y.xong && y.o.indexOf(z) >= 0; }) ? "ok" : ""); b.setAttribute("aria-label", "Ô " + (go[z] || "trống")); });
      $("goi").innerHTML = "<b>" + x.so + (x.d ? " dọc" : " ngang") + "</b> (" + x.w.w.split(/[^a-zA-Z]+/).map(function (y) { return y.length; }).join(", ") + " chữ)" + (x.w.src === "them" ? " ⚡" : "") + ": " + esc(x.w.dn);
      $("phai").textContent = dat.filter(function (y) { return y.xong; }).length + "/" + dat.length;
    }
    function xet() {
      dat.forEach(function (x) { if (!x.xong && x.o.every(function (z) { return go[z] === o[z]; })) { x.xong = true; C.keu("dung"); C.doc(x.w.w); } });
      var x = dat[chon]; if (!x.xong && x.o.every(function (z) { return go[z]; })) { lo++; C.keu("sai"); $("oc").classList.remove("rung"); void $("oc").offsetWidth; $("oc").classList.add("rung"); }
      if (x.xong) { var k = dat.findIndex(function (y) { return !y.xong; }); if (k >= 0) { chon = k; vt = trong(); } }
      ve();
      if (!xong && dat.every(function (y) { return y.xong; })) { xong = true; $("goiy").hidden = true; tiepTuc("<p class='d'>Giải xong ô chữ!</p>" + dat.map(function (y) { return "<p class='g'>" + (y.w.src === "them" ? "⚡ " : "") + ghi(y.w) + "</p>"; }).join(""), function () { C.het(tro.ma, gy + lo <= 1 ? 3 : gy + lo <= 5 ? 2 : 1, suuTap(dat.map(function (y) { return y.w; })), { dem: "Giải " + dat.length + " từ" + (gy ? ", mở " + gy + " chữ" : ", không cần gợi ý"), huy: gy ? [] : ["ochu"], choiLai: function () { C.BANG.ochu(tro); } }); }); }
    }
    var trong = function () { var k = dat[chon].o.findIndex(function (z) { return !go[z]; }); return Math.max(k, 0); };
    var khoa = function (z) { return dat.some(function (y) { return y.xong && y.o.indexOf(z) >= 0; }); };
    var doi = function (n) { chon = (chon + n + dat.length) % dat.length; vt = trong(); ve(); };
    $("truoc").onclick = function () { doi(-1); }; $("ke").onclick = function () { doi(1); };
    $("oc").onclick = function (e) { var b = e.target.closest("[data-o]"); if (!b) return; var z = +b.dataset.o, cac = dat.map(function (x, k) { return k; }).filter(function (k) { return dat[k].o.indexOf(z) >= 0; }); chon = cac.length > 1 && cac[0] === chon && dat[chon].o[vt] === z ? cac[1] : cac.indexOf(chon) >= 0 ? chon : cac[0]; vt = dat[chon].o.indexOf(z); ve(); };
    $("goiy").onclick = function () { var x = dat[chon], z = x.o.find(function (y) { return go[y] !== o[y]; }); if (z === undefined) return; gy++; go[z] = o[z]; vt = Math.min(x.o.indexOf(z) + 1, x.o.length - 1); xet(); };
    noiPhim(function (k) {
      if (xong) return; var x = dat[chon], z = x.o[vt];
      if (k === "ok") return doi(1);
      if (k === "xoa") { if (go[z] && !khoa(z)) delete go[z]; else if (vt) { vt--; if (!khoa(x.o[vt])) delete go[x.o[vt]]; } return ve(); }
      if (!khoa(z)) go[z] = k;
      if (vt < x.o.length - 1) vt++;
      xet();
    });
    ve();
  };

  /* 🔗 ghép từ với định nghĩa */
  C.BANG.ghep = function (tro) {
    var ds = C.bo(6, function (w) { return w.dn; }), S = ds.length, dn = tron(ds), chon = null, xong = 0, lo = 0, on = [];
    C.man(C.thanh(tro.ten, "0/" + S) + '<p class="viec giua">Chọn một từ, rồi chọn định nghĩa của từ đó.</p><div class="cotTu">' + tron(ds).map(function (w) { return '<button data-t="' + esc(w.w) + '">' + esc(w.w) + (w.src === "them" ? " ⚡" : "") + "</button>"; }).join("") + '</div><div class="cotDn">' + dn.map(function (w) { return '<button data-d="' + esc(w.w) + '">' + esc(w.dn) + "</button>"; }).join("") + "</div>");
    C.noiLui(); C.khiRoi(function () { $("san").onclick = null; });
    $("san").onclick = function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.t) { if (chon) chon.classList.remove("on"); chon = b; b.classList.add("on"); C.doc(b.dataset.t); return; }
      if (!b.dataset.d || !chon) return;
      if (b.dataset.d === chon.dataset.t) {
        var w = ds.find(function (x) { return x.w === b.dataset.d; }); C.keu("dung"); chon.disabled = b.disabled = true; chon.className = b.className = "ok"; b.innerHTML = "<b>" + esc(w.w) + "</b> (" + esc(w.vi) + "): " + esc(w.dn); chon = null; $("phai").textContent = ++xong + "/" + S;
        if (xong === S) tiepTuc("<p class='d'>Ghép đủ rồi!</p>", function () { C.het(tro.ma, lo <= 1 ? 3 : lo <= 3 ? 2 : 1, suuTap(ds), { dem: lo ? "Ghép đủ " + S + " cặp, nhầm " + lo + " lần" : "Ghép đủ " + S + " cặp, không nhầm lần nào", on: on, choiLai: function () { C.BANG.ghep(tro); } }); });
      } else { lo++; var s = chon.dataset.t, t = ds.find(function (x) { return x.w === s; }), d = s + " – " + t.vi; if (on.indexOf(d) < 0) on.push(d); if (t.src !== "them") C.nhoSai(s, true); C.luu(); C.keu("sai"); b.classList.remove("rung"); void b.offsetWidth; b.classList.add("rung"); }
    };
  };

  /* ⏱ thử thách tính giờ: hai lựa chọn, sai mất 3 giây; đồng hồ dừng khi rời trang */
  C.BANG.giay = function (tro) {
    var tongSo = C.T.giay || 60, het = tongSo, diem = 0, chuoi = 0, sai = [], lucCu, dong, xong = false, k = C.T.ma + "/giay-kl", ky = C.p().ky[k] || 0, truoc = "";
    C.man(C.thanh(tro.ten, "") + '<div class="box giua"><p class="to">' + tongSo + ' giây, đúng càng nhiều càng tốt</p><p class="nho">Đúng 3 câu liền thì mỗi câu được 2 điểm. Sai mất 3 giây.</p><p>Kỷ lục của bạn: <b>' + ky + '</b> điểm</p><button class="nut" id="bd">Bắt đầu</button></div>');
    C.noiLui(); C.khiRoi(function () { clearInterval(dong); });
    $("bd").onclick = function () {
      C.man(C.thanh(tro.ten, "0 điểm") + '<div class="bar gio"><i id="gio" style="width:100%"></i></div><div class="box cauhoi"><p class="so1" id="con"></p><p class="viec" id="viec"></p><div id="de"></div><div id="tl"></div></div>');
      C.noiLui(); C.khiRoi(function () { clearInterval(dong); });
      lucCu = Date.now();
      dong = setInterval(function () { var n = Date.now(); if (!document.hidden) het -= Math.min(n - lucCu, 500) / 1000; lucCu = n; if (het <= 0) return dung(); $("gio").style.width = Math.max(0, het / tongSo * 100) + "%"; $("con").textContent = Math.ceil(het) + " giây" + (chuoi >= 3 ? " · 🔥 điểm gấp đôi" : ""); }, 100);
      ra();
    };
    function ra() {
      var q, r = Math.random(), T = C.T, w, x, coOn = T.tu.some(function (y) { return y.src === "on"; }), coThem = T.tu.some(function (y) { return y.src === "them"; });
      do {
        if (r < 0.35 && T.nhanh.length) { w = T.nhanh[Math.floor(Math.random() * T.nhanh.length)]; q = { viec: "Chọn từ đúng cho chỗ trống", de: w[0], a: w[1], b: w[2 + Math.floor(Math.random() * (w.length - 2))], on: w[0].replace("___", w[1]) }; }
        else {
          var src = Math.random(), ds = T.tu.filter(function (y) { return y.dn && y.src === (src < 0.7 || (src < 0.9 && !coOn) || !coThem ? "bai" : src < 0.9 ? "on" : "them"); }); w = ds[Math.floor(Math.random() * ds.length)]; x = C.khac(w, 1, function (y) { return y.dn; })[0];
          q = !x ? { de: truoc } : { viec: C.loi("giay", "Chọn từ đúng nghĩa"), de: r < 0.65 ? w.vi : w.dn, a: w.w, b: x.w, on: w.w + " – " + w.vi, w: w };
        }
      } while (q.de === truoc); truoc = q.de;
      $("viec").textContent = q.viec; $("de").innerHTML = '<p class="dn">' + esc(q.de) + "</p>"; $("tl").innerHTML = '<div class="chon">' + tron([q.a, q.b]).map(function (y) { return '<button data-w="' + esc(y) + '">' + esc(y) + "</button>"; }).join("") + "</div>";
      $("tl").onclick = function (e) {
        var b = e.target.closest("button"); if (!b || xong) return; var ok = b.dataset.w === q.a; $("tl").onclick = null; C.keu(ok ? "dung" : "sai");
        if (ok) { chuoi++; diem += chuoi > 3 ? 2 : 1; } else { chuoi = 0; het -= 3; if (sai.indexOf(q.on) < 0) sai.push(q.on); b.className = "no"; }
        if (q.w && q.w.src !== "them") C.nhoSai(q.w.w, !ok);
        [].forEach.call($("tl").querySelectorAll("button"), function (y) { if (y.dataset.w === q.a) y.className = "ok"; });
        $("phai").textContent = diem + " điểm"; setTimeout(function () { if (!xong && $("viec")) ra(); }, ok ? 180 : 900);
      };
    }
    function dung() {
      if (xong) return; xong = true; clearInterval(dong); var p = C.p(), moi = diem > ky; if (moi) p.ky[k] = diem;
      C.het(tro.ma, diem >= tongSo / 3 ? 3 : diem >= tongSo / 5 ? 2 : diem >= tongSo / 12 ? 1 : 0, moi && ky ? [[1, "Phá kỷ lục cũ " + ky + " điểm"]] : [], { dem: diem + " điểm" + (moi ? ", kỷ lục mới!" : ". Kỷ lục: " + ky), on: sai.slice(0, 8), huy: diem >= tongSo / 3 ? ["nhanh"] : [], choiLai: function () { C.BANG.giay(tro); } });
    }
  };
})(window.CHOI);

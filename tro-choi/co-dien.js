/* Trò kinh điển vẽ trên canvas: bắn trứng, xếp gạch, cóc bắn trứng, đào vàng, heo ăn trái cây, cắt trái cây, hứng trứng, súng giác hút, cá mập gõ chữ, rắn ăn chữ.
   Sân rộng 360 đơn vị, cao H tùy màn hình. Mỗi trò trả về {buoc(giây), ve(), cham(x, y, kiểu), phim(tên)}; C.G giữ trò đang chạy.
   Lớp 1–2: vật trong sân là hình, đề là từ. Lớp 3–5: đổi qua lại. Lớp 6 trở lên: vật là từ, đề là nghĩa hoặc định nghĩa. */
(function (C) {
  var $ = C.$, esc = C.esc, tron = C.tron, W = 360, PI = Math.PI;
  var MAU = ["#ffd166", "#8ecbff", "#a8e6a1", "#ffb3c7", "#d3bdff", "#ffc49b", "#9de8dd"], mot = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var lop = function () { return C.T.mon ? 9 : C.T.lop; };   /* Toán: luôn hiện chữ như lớp 6 trở lên */
  var TOC = [["Chậm", 0.7], ["Vừa", 1], ["Nhanh", 1.4]];
  var g, H, nh;   /* bút vẽ, chiều cao sân, vật trong sân là hình? */

  /* ---- vẽ ---- */
  var anh = {}, laAnh = function (h) { if (!anh[h]) { anh[h] = new Image(); anh[h].src = h; } return anh[h]; };
  function hinh(w, x, y, s) {
    var i = laAnh(w.h), n = w.n || 1, k = n === 1 ? 1 : n < 5 ? 2 : 3, a = s / k, r = Math.ceil(n / k);
    if (!i.complete || !i.naturalWidth) return;
    var tl = i.naturalWidth / i.naturalHeight, rw = tl > 1 ? a : a * tl, rh = tl > 1 ? a / tl : a;
    for (var j = 0; j < n; j++) g.drawImage(i, x - s / 2 + (j % k) * a + (a - rw) / 2 + (j >= (r - 1) * k ? (r * k - n) * a / 2 : 0), y - r * a / 2 + Math.floor(j / k) * a + (a - rh) / 2, rw, rh);
  }
  var nho = {}, PHONG = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  function chu(t, x, y, rong, cao, to, mau) {
    var k = [t, rong, cao, to].join("|"), c = nho[k], s, d;
    if (!c) {
      for (s = to; s > 7; s -= 0.5) {
        g.font = "700 " + s + "px " + PHONG; d = [""];
        t.split(" ").forEach(function (w) { var u = (d[d.length - 1] + " " + w).trim(); if (d[d.length - 1] && g.measureText(u).width > rong) d.push(w); else d[d.length - 1] = u; });
        if (d.length * s * 1.12 <= cao && d.every(function (z) { return g.measureText(z).width <= rong; })) break;
      }
      c = nho[k] = [s, d];
    }
    g.font = "700 " + c[0] + "px " + PHONG; g.fillStyle = mau || "#17304a"; g.textAlign = "center"; g.textBaseline = "middle";
    c[1].forEach(function (z, i) { g.fillText(z, x, y + (i - (c[1].length - 1) / 2) * c[0] * 1.12); });
    return c[0];
  }
  var tronTo = function (x, y, r, mau, vien) { g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fillStyle = mau; g.fill(); if (vien) { g.strokeStyle = vien; g.lineWidth = 2; g.stroke(); } };
  var hop = function (x, y, w, h, r, mau, vien) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = mau; g.fill(); if (vien) { g.strokeStyle = vien; g.lineWidth = 2; g.stroke(); } };
  var nen = function (a, b) { var d = g.createLinearGradient(0, 0, 0, H); d.addColorStop(0, a); d.addColorStop(1, b); g.fillStyle = d; g.fillRect(0, 0, W, H); };
  function trung(x, y, r, mau) { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, r * 0.94, r, 0, 0, 2 * PI); g.fillStyle = mau; g.fill(); g.strokeStyle = "rgba(23,48,74,.35)"; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.ellipse(-r * 0.4, -r * 0.6, r * 0.22, r * 0.12, -0.6, 0, 2 * PI); g.fillStyle = "rgba(255,255,255,.75)"; g.fill(); g.restore(); }
  function da(x, y, r) { g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * PI / 4 + 0.3, k = r * (i % 2 ? 0.94 : 0.82); g[i ? "lineTo" : "moveTo"](x + k * Math.cos(a), y + k * Math.sin(a)); } g.closePath(); g.fillStyle = "#97a1ad"; g.fill(); g.strokeStyle = "#5e6874"; g.lineWidth = 2; g.stroke(); }
  /* nhãn trên vật: hình hoặc từ */
  function nhan(w, x, y, rong, cao, to) { if (nh) hinh(w, x, y, Math.min(rong, cao)); else chu(w.w, x, y, rong, cao, to || 16); }

  /* ---- từ và đề ---- */
  function layTu(n, dai, ca) {
    var L = lop(); nh = L < 3 || (L < 6 && Math.random() < 0.5); if (L > 5) nh = false;
    var du = function (d, t) { return function (w) { return (L > 5 || w.h) && (nh || (w.w.length <= t && !new RegExp("[^\\s]{" + (d + 1) + "}").test(w.w))); }; };
    var a = C.bo(n, du(dai, ca)); if (a.length < Math.min(n, 5)) a = C.bo(n, du(dai + 3, ca + 8));
    C.luu(); a.forEach(function (w) { if (w.h) laAnh(w.h); }); return a;
  }
  /* ---- khó dần theo 3 cấp: bắn trứng, đào vàng ----
     Tiếng Anh: cấp 1 từ trong bài, từ ngắn trước; cấp 2 thêm từ dài và từ bài trước; cấp 3 thêm từ ngoài sách, lớp 6 trở lên hỏi bằng định nghĩa.
     Toán: cấp 1 phép tính của bài; cấp 2 các đáp án sát nhau; cấp 3 thêm phép tính của chương trước (T.tuKho). */
  var lanNhau = function (a, b) { return a === b || C.lan(a, b) || !!(a.gt && a.gt === b.gt); };
  function tuCap(cap, n, dai, ca, giu) {
    var T = C.T, L = lop(), p = C.p(), ra = [], tr = giu ? nh : L < 3 || (L < 6 && Math.random() < 0.5); nh = tr && L < 6;
    var hop1 = function (d, t) { return function (w) { return (L > 5 || w.h) && (nh || (w.w.length <= t && !new RegExp("[^\\s]{" + (d + 1) + "}").test(w.w))); }; };
    var kho = T.mon && cap > 2 && T.tuKho ? T.tuKho() : T.tu, ds = kho.filter(hop1(dai, ca)); if (ds.length < Math.max(n, 8)) ds = kho.filter(hop1(dai + 3, ca + 8));
    var gan = function (w) { return p.gan.lastIndexOf(w.w); }, lay = function (a, k) { a.forEach(function (x) { if (k > 0 && ra.length < n && !ra.some(function (y) { return lanNhau(x, y); })) { ra.push(x); k--; } }); };
    ds = tron(ds);
    if (T.mon) {
      if (cap > 1 && ds.length) {
        var bai = ds.filter(function (w) { return w.src === "bai"; }), g0 = bai[0], so = function (w) { return +w.gt.slice(1); }, xa = function (w) { return w.gt && g0.gt && w.gt[0] === g0.gt[0] ? Math.abs(so(w) - so(g0)) : w.loai === g0.loai ? 1e14 : 1e15; };
        lay(ds.filter(function (w) { return w.src === "on"; }), Math.floor(n / 3)); lay(bai.sort(function (a, b) { return xa(a) - xa(b); }), n);
      }
    } else {
      ds.sort(function (a, b) { return gan(a) - gan(b); });
      var nguon = function (s) { return ds.filter(function (w) { return w.src === s; }); }, b = nguon("bai"), on = nguon("on"), them = nguon("them"), giua = b.map(function (w) { return w.w.length; }).sort(function (x, y) { return x - y; })[b.length >> 1], d = b.filter(function (w) { return w.w.length >= giua; });
      if (cap < 2) lay(b.filter(function (w) { return w.w.length <= giua; }), n); else if (cap < 3) { lay(on, Math.ceil(n / 3)); lay(d, Math.ceil(n / 2)); lay(them, 1); } else { lay(them, Math.ceil(n / 2)); lay(on, Math.ceil(n / 3)); lay(d, n); }
      lay(b, n); lay(on, n); lay(them, n);
    }
    lay(ds, n); ra.forEach(function (w) { C.vuaGap(w.w); if (w.h) laAnh(w.h); }); C.luu(); return ra;
  }
  /* tổng thời gian chơi các trò trong ngày, chỉ lưu trên máy: quá 10 phút vào thẳng cấp 2, quá 20 phút cấp 3 và nhắc nghỉ mắt */
  var homNay = function () { var d = new Date(); return d.getFullYear() * 1e4 + d.getMonth() * 100 + d.getDate(); }, dangDem = 0;
  var daChoi = function () { var c = C.p().choi; return c && c.n === homNay() ? c.s : 0; };
  var demGio = function (d, luon) { dangDem += d; if (dangDem < 5 && !luon) return; C.p().choi = { n: homNay(), s: Math.round(daChoi() + dangDem) }; dangDem = 0; C.luu(); };
  var capDau = function () { var s = daChoi(); return s > 1200 ? 3 : s > 600 ? 2 : 1; };
  var nghiMat = function () { return daChoi() > 1200 ? "👀 Hôm nay em chơi " + Math.round(daChoi() / 60) + " phút rồi. Nhìn ra xa, đứng dậy đi lại một lúc rồi hãy chơi tiếp nhé." : ""; };
  function bien(a, b) { hop(W / 2 - 128, H / 2 - 46, 256, 92, 18, "rgba(255,255,255,.95)", "#ffc531"); chu(a, W / 2, H / 2 - (b ? 15 : 0), 236, 36, 26, "#c2510a"); if (b) chu(b, W / 2, H / 2 + 20, 236, 40, 15); }
  var TENCAP = ["", "Từ trong bài", "Từ dài hơn, có từ bài trước", "Có từ ngoài sách"], tenCap = function (c) { return C.T.mon ? ["", "Phép tính trong bài", "Các đáp án sát nhau", C.T.tuKho && C.T.coTruoc ? "Thêm bài của chương trước" : "Các đáp án rất sát nhau"][c] : TENCAP[c]; };

  /* cap: trò có cấp thì cấp 3 luôn hỏi bằng định nghĩa (lớp 6 trở lên) */
  function de(w, viec, cap) {
    var L = lop(), t;
    if (nh) t = '<b class="tu2">' + esc(w.w) + "</b>";
    else if (L < 6) t = C.hinh(w) + "<b>" + esc(w.vi) + "</b>";
    else t = "<b" + (w.dn && !C.T.mon && Math.random() < (cap ? [0, 0.1, 0.5, 1][cap] : 0.4) ? ' class="dn2">' + esc(w.dn) : ">" + esc(w.vi)) + "</b>";
    $("cau2").innerHTML = "<small>" + viec + "</small>" + t; if (nh) C.doc(w.w);
  }
  var bao = function (t, ok) { var b = $("bao2"); if (b) { b.innerHTML = t; b.className = "bao2 " + (ok ? "ok" : "no"); } };
  var ghi = function (w) { return C.ghiTu(w); };

  /* ---- khung chung: màn hướng dẫn rồi sân chơi ---- */
  function mo(tro, o) {
    var p = C.p(), L = C.T.lop; if (p.toc === undefined) p.toc = L < 3 ? 0 : 1;
    C.man(C.thanh(tro.ten) + '<div class="box giua"><p class="bt3">' + tro.bt + '</p><p class="to">' + o.viec + '</p><p class="nho">' + o.cach + "</p>" + (nghiMat() ? '<p class="nho nghimat">' + nghiMat() + "</p>" : "") + (o.cap && capDau() > 1 ? '<p class="nho">Hôm nay em chơi nhiều rồi nên vào thẳng <b>cấp ' + capDau() + "</b>, lượt chơi ngắn hơn.</p>" : "") + '<p class="nho">Tốc độ</p><div class="nhanh chon1 toc">' + TOC.map(function (t, i) { return '<button data-t="' + i + '" class="' + (p.toc === i ? "on" : "") + '" aria-pressed="' + (p.toc === i) + '">' + t[0] + "</button>"; }).join("") + "</div>" + (o.chon ? '<p class="nho">' + o.chon.ten + '</p><div class="nhanh chon1 toc">' + o.chon.ds.map(function (t, i) { var c = (p[o.chon.khoa] || 0) === i; return '<button data-g="' + i + '" class="' + (c ? "on" : "") + '" aria-pressed="' + c + '">' + t + "</button>"; }).join("") + "</div>" : "") + '<button class="nut" id="bd">Bắt đầu</button></div>');
    C.noiLui();
    [].forEach.call($("san").querySelectorAll("[data-t],[data-g]"), function (b) { b.onclick = function () { if (b.dataset.t) p.toc = +b.dataset.t; else p[o.chon.khoa] = +b.dataset.g; C.luu(); [].forEach.call(b.parentNode.children, function (x) { x.className = x === b ? "on" : ""; x.setAttribute("aria-pressed", x === b); }); }; });
    $("bd").onclick = function () { batDau(tro, o); };
  }
  function batDau(tro, o) {
    var ma, cu = 0, dung = false, xong = false, sai = {}, gap = [];
    C.man(C.thanh(tro.ten, "") + '<div class="hang2"><div class="cau2" id="cau2" aria-live="polite"></div><button id="nghi" class="nghi" aria-label="Tạm dừng">⏸</button></div><div class="khung2"><canvas id="cv" tabindex="0" aria-label="Sân chơi"></canvas></div>' + (o.nut || "") + '<p class="bao2" id="bao2" aria-live="polite"></p>');
    C.noiLui();
    var cv = $("cv"), rong = cv.parentNode.clientWidth, cho = window.innerHeight - 212 - (o.cao || (o.nut ? 56 : 0)), k;
    H = rong < 420 ? Math.max(o.thap || (o.nut ? 370 : 420), Math.min(470, cho * W / rong)) : 470; k = rong < 420 ? rong / W : Math.min(rong / W, Math.max(cho, 340) / H);
    var dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * k * dpr; cv.height = H * k * dpr; cv.style.width = W * k + "px"; cv.style.height = H * k + "px"; g = cv.getContext("2d"); g.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
    var tt = {
      toc: TOC[C.p().toc][1],
      phai: function (t) { if ($("phai")) $("phai").textContent = t; },
      dung: function (w) { C.keu("dung"); if (gap.indexOf(w) < 0) gap.push(w); if (w.src !== "them" && !sai[w.w]) C.nhoSai(w.w, false); bao("✔ " + ghi(w), true); if (!nh) C.doc(w.w); },
      sai: function (w, t) { C.keu("sai"); sai[w.w] = w; if (w.src !== "them") C.nhoSai(w.w, true); C.luu(); bao("✘ " + t, false); },
      het: function (sao, dem) {
        if (xong) return; xong = G.xong = true; cancelAnimationFrame(ma); demGio(0, true);
        setTimeout(function () { if (!$("cv")) return; C.het(tro.ma, sao, C.suuTapTu(gap), { dem: dem, nhac: nghiMat(), on: Object.keys(sai).map(function (w) { return w + " – " + sai[w].vi; }), choiLai: function () { batDau(tro, o); } }); }, 700);
      }
    };
    var G = C.G = o.tao(tt), toado = function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    /* bước cố định tối đa 1/30 giây để máy chậm không bị nhảy cóc */
    var quay = function (t) { ma = requestAnimationFrame(quay); var d = Math.min((t - (cu || t)) / 1000, 0.1); cu = t; if (!dung && !xong && !document.hidden) demGio(d); if (!dung && !xong && !document.hidden) while (d > 0 && !xong) { G.buoc(Math.min(d, 1 / 30)); d -= 1 / 30; } G.ve(); if (dung) { g.fillStyle = "rgba(10,16,40,.6)"; g.fillRect(0, 0, W, H); chu("Đang nghỉ. Bấm ▶ để chơi tiếp", W / 2, H / 2, 260, 80, 20, "#fff"); } };
    ma = requestAnimationFrame(quay);
    var gui = function (kieu) { return function (e) { if (dung || xong) return; e.preventDefault(); var q = toado(e); if (G.cham) G.cham(q[0], q[1], kieu); }; };
    cv.onpointerdown = function (e) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} gui("xuong")(e); }; cv.onpointermove = gui("di"); cv.onpointerup = gui("len");
    $("nghi").onclick = function () { dung = !dung; this.textContent = dung ? "▶" : "⏸"; this.setAttribute("aria-label", dung ? "Chơi tiếp" : "Tạm dừng"); };
    [].forEach.call($("san").querySelectorAll("[data-p]"), function (b) { b.onpointerdown = function (e) { e.preventDefault(); if (!dung && !xong) G.phim(b.dataset.p); }; });
    var ban = function (e) { if (G.go && e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) { if (!dung && !xong) { e.preventDefault(); G.go(e.key); } return; } var t = { ArrowLeft: "trai", ArrowRight: "phai", ArrowUp: "len", ArrowDown: "xuong", " ": "ban" }[e.key]; if (!t || dung || xong || !G.phim || (t === "ban" && e.target.tagName === "BUTTON")) return; e.preventDefault(); G.phim(t); };
    document.addEventListener("keydown", ban);
    C.khiRoi(function () { if (!xong) demGio(0, true); xong = true; cancelAnimationFrame(ma); document.removeEventListener("keydown", ban); C.G = null; });
    window.scrollTo(0, o.cao && document.documentElement.scrollHeight > window.innerHeight + 4 ? $(window.innerHeight < 640 ? "cau2" : "phai").getBoundingClientRect().top + window.pageYOffset - 6 : 0);   /* máy nhỏ: nhường chỗ cho bàn phím */
  }
  /* vật rơi, mảnh nổ cho vui mắt */
  function hieuUng() {
    var ds = [];
    return { no: function (x, y, mau) { for (var i = 0; i < 9; i++) ds.push({ x: x, y: y, vx: Math.cos(i * 0.7) * 110, vy: Math.sin(i * 0.7) * 110 - 40, t: 0.55, mau: mau, r: 5 }); }, roi: function (x, y, mau, r) { ds.push({ x: x, y: y, vx: 0, vy: 0, t: 1.1, mau: mau, r: r }); },
      buoc: function (d) { ds = ds.filter(function (v) { v.vy += 520 * d; v.x += v.vx * d; v.y += v.vy * d; return (v.t -= d) > 0; }); }, ve: function () { ds.forEach(function (v) { g.globalAlpha = Math.min(1, v.t * 2); tronTo(v.x, v.y, v.r, v.mau); }); g.globalAlpha = 1; } };
  }

  /* 🥚 bắn trứng: bắn trúng quả hợp với đề thì cả chùm cùng từ vỡ, quả mất chỗ bám rơi theo; vỡ hết thì lên cấp. Heo đứng cạnh nạp trứng */
  C.BANG.bantrung = function (tro) {
    mo(tro, { cap: true, viec: "Bắn quả trứng hợp với đề bài", cach: "Heo nạp trứng, em kéo trên sân để ngắm rồi nhấc tay để bắn. Trứng dội được vào hai bên tường. Bắn nhầm thì có thêm một hòn đá, nhầm 4 lần thì heo đẩy thêm một hàng trứng xuống. Vỡ hết trứng thì lên cấp khó hơn.", tao: function (tt) {
      var R = 32, CAO = 55, X0 = W / 2, Y0 = H - 34, cap = capDau(), man = 1, SOMAN = 4 - cap, tu, o, le = 0, goc = 0, dan = null, dem = 0, lo = 0, loMan = 0, lien = 0, vo, tong, nay, ngam = false, hu = hieuUng(), het = false, cho = 0, nap = 0, nhay = 0, gian = 0, truot = 0, gio = 0;
      var kx = function (r, c) { return R + 2 + c * 64 + ((r + le) % 2 ? 30 : 0); }, ky = function (r) { return R + 3 + r * CAO; }, k = function (r, c) { return r + "," + c; }, ds = function () { return Object.keys(o).map(function (z) { var a = z.split(","); return { k: z, r: +a[0], c: +a[1], q: o[z] }; }); };
      var ke = function (r, c) { var d = (r + le) % 2 ? 1 : 0; return [[r, c - 1], [r, c + 1], [r - 1, c - 1 + d], [r - 1, c + d], [r + 1, c - 1 + d], [r + 1, c + d]]; };
      var them = function (r) { for (var c = 0; c < 5; c++) { var gan = [o[k(r, c - 1)], o[k(r - 1, c)], o[k(r + 1, c)]].filter(function (x) { return x && x !== "da"; }); o[k(r, c)] = gan.length && Math.random() < 0.36 ? mot(gan) : mot(tu); tong++; } };
      function vaoMan() { o = {}; le = 0; vo = tong = loMan = 0; nay = null; if (C.T.mon) C.T.moi(); tu = tuCap(cap, 6, 8, 16); for (var r = 0, n = cap > 2 && H > 430 ? 5 : 4; r < n; r++) them(r); }
      /* quả bị chạm đầu tiên khi bắn theo góc a (0 = thẳng lên) */
      function duong(a, moi) {
        var x = X0, y = Y0, vx = Math.sin(a), vy = -Math.cos(a), d = ds().map(function (z) { return [kx(z.r, z.c), ky(z.r), z]; }), i, j;
        for (i = 0; i < 400; i++) { x += vx * 5; y += vy * 5; if (x < R * 0.6) { x = R * 1.2 - x; vx = -vx; } if (x > W - R * 0.6) { x = 2 * (W - R * 0.6) - x; vx = -vx; } if (moi && i % 4 === 0) moi(x, y); for (j = 0; j < d.length; j++) if (Math.hypot(d[j][0] - x, d[j][1] - y) < R * 1.45) return { z: d[j][2], x: x, y: y, i: i }; if (y < 0) return null; }
        return null;
      }
      function toi() { var m = {}; for (var a = -1.25; a <= 1.25; a += 0.025) { var q = duong(a); if (q && q.z.q !== "da") (m[q.z.q.w] = m[q.z.q.w] || []).push(a); } return m; }
      function quaMan() {
        if (man >= SOMAN) { het = true; nhay = 9; return tt.het(lo <= SOMAN + 1 ? 3 : lo <= 2 * SOMAN + 3 ? 2 : 1, "Vỡ hết trứng cả " + (SOMAN > 1 ? SOMAN + " màn" : "màn") + ", nhầm " + lo + " lần"); }
        /* nhầm nhiều thì màn sau lùi một cấp */
        man++; cap = loMan >= 5 ? Math.max(1, cap - 1) : Math.min(3, cap + 1); cho = 2; nhay = 2.2; C.keu("thang");
      }
      function chon() {
        var con = ds().filter(function (z) { return z.q !== "da"; }); if (!con.length) return quaMan();
        var m = toi(), w = Object.keys(m); if (nay && m[nay.w]) return;
        var cu = nay; nay = w.length ? tu.find(function (t) { return t.w === mot(w); }) || mot(con).q : mot(con).q; if (w.length && !m[nay.w]) nay = tu.find(function (t) { return t.w === w[0]; });
        if (nay !== cu) de(nay, nh ? "Bắn hình của từ" : C.loi("ban", "Bắn từ có nghĩa"), cap);
      }
      function rot() { var giu = {}, h = ds().filter(function (z) { return z.r === 0; }); h.forEach(function (z) { giu[z.k] = 1; }); while (h.length) { var z = h.pop(); ke(z.r, z.c).forEach(function (a) { var q = k(a[0], a[1]); if (o[q] && !giu[q]) { giu[q] = 1; h.push({ r: a[0], c: a[1] }); } }); } ds().forEach(function (z) { if (!giu[z.k]) { hu.roi(kx(z.r, z.c), ky(z.r), z.q === "da" ? "#97a1ad" : MAU[tu.indexOf(z.q)], R * 0.8); if (z.q !== "da") vo++; delete o[z.k]; } }); }
      function trung1(q) {
        var z = q.z; if (z.q === "da") { hu.no(kx(z.r, z.c), ky(z.r), "#97a1ad"); delete o[z.k]; C.keu("lat"); rot(); return chon(); }
        if (z.q === nay) {
          var h = [z], co = {}; co[z.k] = 1; while (h.length) { var y = h.pop(); hu.no(kx(y.r, y.c), ky(y.r), MAU[tu.indexOf(nay)]); delete o[y.k]; vo++; ke(y.r, y.c).forEach(function (a) { var e = k(a[0], a[1]); if (o[e] === nay && !co[e]) { co[e] = 1; h.push({ r: a[0], c: a[1], k: e }); } }); }
          tt.dung(nay); if (++lien >= 3) { nhay = 2; gian = 0; } rot(); nay = null; return chon();
        }
        lo++; loMan++; lien = 0; nhay = 0; gian = 1; tt.sai(nay, "Đó là " + ghi(z.q)); var tot = null; ke(z.r, z.c).forEach(function (a) { if (a[0] < 0 || a[1] < 0 || a[1] > 4 || o[k(a[0], a[1])]) return; var d = Math.hypot(kx(a[0], a[1]) - q.x, ky(a[0]) - q.y); if (!tot || d < tot[0]) tot = [d, a]; }); if (tot) o[k(tot[1][0], tot[1][1])] = "da";
        if (loMan % 4 === 0) { var m = {}; ds().forEach(function (z) { m[k(z.r + 1, z.c)] = z.q; }); o = m; le = 1 - le; them(0); truot = CAO; gian = 2; bao("🐷 Heo đẩy thêm một hàng trứng xuống!", false); }
        if (ds().some(function (z) { return ky(z.r) + R > Y0 - R; })) { het = true; return tt.het(man > 1 ? Math.min(2, man - 1) : vo >= tong / 2 ? 1 : 0, "Trứng xuống tới nơi rồi" + (man > 1 ? ". Em qua được " + (man - 1) + " màn" : ". Vỡ được " + vo + " quả")); }
        chon();
      }
      function ban() { if (dan || het || cho > 0) return; var q = duong(goc); dan = { x: X0, y: Y0, vx: Math.sin(goc), vy: -Math.cos(goc), q: q, i: 0 }; nap = 0; C.keu("ban"); }
      /* heo: thân tròn, đầu của matThu; nhảy múa khi trúng liên tiếp, đỏ mặt khi bé bắn nhầm */
      function heo() {
        var x = 58, y = Y0 + 8, m = nhay > 0, nhun = m ? Math.abs(Math.sin(gio * 9)) * 12 : 0, tay = m ? Math.sin(gio * 9) : 0, e = function (a, b, rx, ry, xo) { g.beginPath(); g.ellipse(a, b, rx, ry, xo || 0, 0, 2 * PI); g.fillStyle = "#ffb3c4"; g.fill(); g.strokeStyle = "#d9748f"; g.lineWidth = 1.5; g.stroke(); };
        g.save(); g.translate(x + (gian > 0 ? Math.sin(gio * 45) * 1.5 : 0), y - nhun); if (m) g.rotate(Math.sin(gio * 9) * 0.16);
        e(-8, 21, 5, 6); e(8, 21, 5, 6); if (m) { e(-20, -2 - tay * 6, 5, 11, 0.9); e(20, -2 + tay * 6, 5, 11, -0.9); } else { e(-17, 8, 4, 10, 0.5); e(18, 4, 4, 11, -1.1); } e(0, 8, 18, 15); matThu("heo", 0, -17, 40);
        if (gian > 0) { g.strokeStyle = "#8c2130"; g.lineWidth = 2.5; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(s * 2.5, -22); g.lineTo(s * 11, -26); g.stroke(); }); chu("💢", 24, -34, 24, 24, 15); } g.restore();
        if (m) chu("♪", x + 34, y - 34 + Math.sin(gio * 7) * 5, 20, 24, 20, "#c2510a"), chu("♫", x - 34, y - 30 - Math.sin(gio * 7) * 5, 20, 24, 18, "#0a7d5a");
        /* giỏ trứng dưới chân heo */
        g.save(); g.translate(20, Y0 + 24); trung(-6, -9, 7, "#fff"); trung(6, -9, 7, "#fff"); trung(0, -13, 7, "#fff"); hop(-15, -8, 30, 15, 6, "#c98b4a", "#7d4f22"); g.restore();
      }
      vaoMan(); chon();
      return { buoc: function (d) {
          hu.buoc(d); gio += d; nhay -= d; gian -= d; truot = Math.max(0, truot - 130 * d); tt.phai("🥚 " + ds().filter(function (z) { return z.q !== "da"; }).length + " · Cấp " + cap);
          if (cho > 0) { cho -= d; if (cho <= 0) { vaoMan(); truot = CAO * 2; chon(); } return; }
          if (!dan) { nap = Math.min(1, nap + d * 3); return; } dem += d * 150 * (0.7 + 0.3 * tt.toc); while (dem > 1 && dan) { dem--; dan.i++; dan.x += dan.vx * 5; dan.y += dan.vy * 5; if (dan.x < R * 0.6) { dan.x = R * 1.2 - dan.x; dan.vx = -dan.vx; } if (dan.x > W - R * 0.6) { dan.x = 2 * (W - R * 0.6) - dan.x; dan.vx = -dan.vx; } if (dan.q ? dan.i > dan.q.i : dan.y < 0) { var q = dan.q; dan = null; if (q) trung1(q); } }
        },
        ve: function () {
          nen("#cfeeff", "#f4fbe9"); ds().forEach(function (z) { var x = kx(z.r, z.c), y = ky(z.r) - truot; if (z.q === "da") return da(x, y, R - 3); trung(x, y, R, MAU[tu.indexOf(z.q)]); nhan(z.q, x, y, nh ? 46 : 55, nh ? 46 : 38); }); hu.ve();
          if (!dan && !het && cho <= 0) duong(goc, function (x, y) { if (y < Y0 - 30) tronTo(x, y, 3, "rgba(232,89,12,.65)"); });
          heo(); g.save(); g.translate(X0, Y0 + 12); g.rotate(goc); hop(-13, -46, 26, 50, 9, "#7a5230", "#4e3218"); g.restore(); tronTo(X0, Y0 + 14, 24, "#a4703f", "#4e3218");
          if (dan) trung(dan.x, dan.y, 15, "#fff"); else { var a = X0 + Math.sin(goc) * 38, b = Y0 + 12 - Math.cos(goc) * 38; trung(80 + (a - 80) * nap, Y0 + (b - Y0) * nap - Math.sin(nap * PI) * 34, 14, "#fff"); }
          if (cho > 0) bien(loMan >= 5 ? "Làm lại cho chắc nhé" : "Qua màn!", "Màn " + man + "/" + SOMAN + " · Cấp " + cap + ": " + tenCap(cap));
        },
        cham: function (x, y, t) { if (t === "xuong") ngam = true; if (!ngam) return; if (y < Y0 - 8) goc = Math.max(-1.25, Math.min(1.25, Math.atan2(x - X0, Y0 - y))); if (t === "len") { ngam = false; if (y < Y0 - 8) ban(); } },
        phim: function (t) { if (t === "trai") goc = Math.max(-1.25, goc - 0.06); if (t === "phai") goc = Math.min(1.25, goc + 0.06); if (t === "ban" || t === "len") ban(); },
        thu: function () { return { goc: toi(), nay: nay, dan: dan, cho: cho > 0, lo: lo, cap: cap, man: man, tu: tu, ban: function (a) { goc = a; ban(); } }; } };
    } });
  };

  /* 🧱 xếp gạch: gạch rơi, đưa vào cột có nghĩa hợp; nhầm thì thành đá chồng cao lên */
  C.BANG.xepgach = function (tro) {
    mo(tro, { viec: "Đưa viên gạch vào đúng cột", cach: "Bấm vào cột để chuyển gạch sang đó, bấm lần nữa vào cột ấy để thả nhanh. Đúng thì gạch khớp và một viên đá mất đi. Nhầm thì gạch hóa đá. Cột nào cao 5 viên đá là hết lượt.",
      nut: '<div class="nut2"><button data-p="trai" aria-label="Sang trái">◀</button><button data-p="xuong" aria-label="Thả nhanh">⤓ Thả</button><button data-p="phai" aria-label="Sang phải">▶</button></div>', tao: function (tt) {
      var COT = 3, B = W / COT, HG = 42, HD = 66, SO = 16, tu = layTu(9, 13, 22), hang = [], cot = [], n = 0, lo = 0, v, hu = hieuUng(), truoc = -1, het = false;
      var moi = function () { if (!hang.length) hang = tron(tu); for (var i = 0; i < hang.length; i++) if (!cot.some(function (c) { return c && c.w === hang[i]; }) && (!v || v.w !== hang[i])) return hang.splice(i, 1)[0]; hang = tron(tu); for (i = 0; i < hang.length; i++) if (!cot.some(function (c) { return c && c.w === hang[i]; })) return hang.splice(i, 1)[0]; };
      for (var i = 0; i < COT; i++) cot[i] = { w: moi(), da: 0, t: 0 };
      var dinh = function (c) { return H - HD - cot[c].da * 34 - HG; };
      function tha() { if (n >= SO) { het = true; v = null; return tt.het(lo <= 1 ? 3 : lo <= 4 ? 2 : 1, "Xếp " + SO + " viên gạch, nhầm " + lo + " viên"); } n++; var k; do { k = Math.floor(Math.random() * COT); } while (k === truoc && Math.random() < 0.7); truoc = k; v = { w: cot[k].w, c: 1, x: B, y: -HG, nhanh: false }; if (nh || lop() > 5) C.doc(v.w.w); tt.phai("🧱 " + n + "/" + SO); }
      $("cau2").innerHTML = "<small>" + (nh ? "Hình đang rơi là từ nào?" : C.loi("gach", "Từ đang rơi hợp với cột nào?")) + "</small>"; $("cau2").classList.add("gon");
      function cham() {
        var c = cot[v.c]; if (c.w === v.w) { tt.dung(v.w); hu.no(v.c * B + B / 2, H - HD - 10, "#ffc531"); if (c.da) c.da--; c.w = null; c.w = moi(); c.t = 0.4; }
        else { lo++; tt.sai(v.w, ghi(v.w)); c.da++; if (c.da >= 5 || dinh(v.c) < 20) { het = true; v = null; return tt.het(n - lo >= 8 ? 1 : 0, "Đá chồng cao quá rồi. Xếp đúng " + (n - lo) + " viên"); } }
        tha();
      }
      tha();
      return { buoc: function (d) { hu.buoc(d); cot.forEach(function (c) { c.t = Math.max(0, c.t - d); }); if (!v || het) return; v.x += (v.c * B - v.x) * Math.min(1, d * 16); v.y += (v.nhanh ? 900 : (H - HD) / 7 * tt.toc * (1 + n * 0.02)) * d; if (v.y >= dinh(v.c)) { v.y = dinh(v.c); cham(); } },
        ve: function () {
          nen("#2b3270", "#5661b8"); for (var c = 0; c < COT; c++) {
            if (v && v.c === c) { g.fillStyle = "rgba(255,255,255,.1)"; g.fillRect(c * B, 0, B, H); }
            hop(c * B + 3, H - HD + 3, B - 6, HD - 6, 10, cot[c].t ? "#8fe3b0" : "#fff"); var w = cot[c].w; if (nh || lop() > 5) chu(nh ? w.w : w.vi, c * B + B / 2, H - HD / 2, B - 16, HD - 14, 16); else hinh(w, c * B + B / 2, H - HD / 2, 52);
            for (var i = 0; i < cot[c].da; i++) { hop(c * B + 4, H - HD - 34 * (i + 1) + 2, B - 8, 31, 6, "#8b94a3", "#5e6874"); g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(c * B + 14, H - HD - 34 * (i + 1) + 9, 34, 5); }
            if (c) { g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(c * B - 1, 0, 2, H - HD); }
          }
          if (v) { hop(v.x + 5, v.y, B - 10, HG, 9, "#ffc531", "#b97e00"); nhan(v.w, v.x + B / 2, v.y + HG / 2, B - 18, HG - 4, 18); } hu.ve();
        },
        cham: function (x, y, t) { if (t !== "xuong" || !v) return; var c = Math.max(0, Math.min(COT - 1, Math.floor(x / B))); if (c === v.c) v.nhanh = true; else if (!v.nhanh) v.c = c; },
        phim: function (t) { if (!v || v.nhanh) return; if (t === "trai") v.c = Math.max(0, v.c - 1); if (t === "phai") v.c = Math.min(COT - 1, v.c + 1); if (t === "xuong" || t === "ban") v.nhanh = true; },
        thu: function () { return { v: v, cot: cot, lo: lo }; } };
    } });
  };

  /* 🐸 cóc bắn trứng: chuỗi trứng bò quanh ao về phía hang */
  C.BANG.coc = function (tro) {
    mo(tro, { viec: "Giúp cóc chặn chuỗi trứng", cach: "Chuỗi trứng bò quanh ao về phía hang. Bấm vào quả hợp với đề bài để cóc bắn. Đúng thì trứng vỡ và chuỗi lùi lại. Nhầm thì chuỗi vọt lên.", tao: function (tt) {
      var D = 56, M = 31, tu = layTu(6, 7, 13), day = [], pt = [], ds = [], dau, v = 9 * tt.toc, lo = 0, vo = 0, nay, goc = 0, dan = null, X0 = W / 2, Y0 = H / 2, hu = hieuUng(), het = false, SO = C.T.lop < 3 ? 14 : 20, luoi = 0, i;
      /* đường đi: một vòng quanh sân, bo góc */
      (function () { var r = 44, a = M, b = W - M, t = M, d = H - M, them = function (x, y) { pt.push([x, y]); }, thang = function (x1, y1, x2, y2) { var n = Math.round(Math.hypot(x2 - x1, y2 - y1)); for (var k = 0; k < n; k++) them(x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n); }, cung = function (x, y, g1) { var n = Math.round(r * PI / 2); for (var k = 0; k < n; k++) them(x + r * Math.cos(g1 + PI / 2 * k / n), y + r * Math.sin(g1 + PI / 2 * k / n)); };
        thang(a - 60, t, b - r, t); cung(b - r, t + r, -PI / 2); thang(b, t + r, b, d - r); cung(b - r, d - r, 0); thang(b - r, d, a + r, d); cung(a + r, d - r, PI / 2); thang(a, d - r, a, t + 74); })();
      var DAI = pt.length, vt = function (s) { return pt[Math.max(0, Math.min(DAI - 1, Math.round(s)))]; };
      for (i = 0; i < SO; i++) day.push(i && Math.random() < 0.3 ? day[i - 1] : mot(tu)); dau = Math.min(DAI * 0.42, SO * D * 0.7); day.forEach(function (w, i) { ds.push({ w: w, s: dau - i * D - 200 }); });
      var hien = function () { return ds.filter(function (b) { return b.s > 55; }); };
      function chon() { if (!ds.length) { het = true; return tt.het(lo <= 2 ? 3 : lo <= 5 ? 2 : 1, "Phá hết chuỗi trứng, nhầm " + lo + " lần"); } var c = ds.filter(function (b, i) { return dau - i * D > 60; }), cu = nay; if (!c.length) { dau += D * 2; c = [ds[0]]; } nay = mot(c).w; if (nay !== cu || lop() < 6) de(nay, nh ? "Bắn hình của từ" : C.loi("ban", "Bắn từ có nghĩa")); }
      function trung1(b) {
        if (b.w === nay) { var j = ds.indexOf(b), a = j, z = j; while (a > 0 && ds[a - 1].w === nay) a--; while (z < ds.length - 1 && ds[z + 1].w === nay) z++; for (var i = a; i <= z; i++) { var p = vt(ds[i].s); hu.no(p[0], p[1], MAU[tu.indexOf(nay)]); } vo += z - a + 1; ds.splice(a, z - a + 1); dau -= D * (z - a + 1); tt.dung(nay); chon(); }
        else { lo++; dau += D * 0.9; tt.sai(nay, "Đó là " + ghi(b.w)); }
      }
      function ban(x, y) { if (dan || het) return; goc = Math.atan2(y - Y0, x - X0); dan = { x: X0, y: Y0, vx: Math.cos(goc), vy: Math.sin(goc) }; luoi = 0.2; C.keu("ban"); }
      chon();
      return { buoc: function (d) {
          hu.buoc(d); luoi = Math.max(0, luoi - d); if (het) return; dau += v * d; tt.phai("🥚 " + ds.length);
          ds.forEach(function (b, i) { var m = dau - i * D, e = m - b.s; b.s += Math.sign(e) * Math.min(Math.abs(e), 320 * d); });
          if (ds.length && ds[0].s > DAI - 12) { het = true; return tt.het(vo >= SO / 2 ? 1 : 0, "Trứng lăn vào hang mất rồi. Phá được " + vo + "/" + SO + " quả"); }
          if (dan) for (var k = 0; k < 4 && dan; k++) { dan.x += dan.vx * 150 * d; dan.y += dan.vy * 150 * d; var gan = null, dd = D * 0.62; hien().forEach(function (b) { var p = vt(b.s), q = Math.hypot(p[0] - dan.x, p[1] - dan.y); if (q < dd) { dd = q; gan = b; } }); if (gan) { dan = null; trung1(gan); } else if (dan.x < 0 || dan.x > W || dan.y < 0 || dan.y > H) dan = null; }
        },
        ve: function () {
          nen("#cdeebb", "#9fd68d"); g.beginPath(); pt.forEach(function (p, i) { if (i % 6 === 0) g[i ? "lineTo" : "moveTo"](p[0], p[1]); }); g.strokeStyle = "#e5d2a4"; g.lineWidth = D + 2; g.lineJoin = "round"; g.lineCap = "round"; g.stroke();
          g.beginPath(); g.ellipse(X0, Y0, 84, Math.min(96, H / 2 - 88), 0, 0, 2 * PI); g.fillStyle = "#7cc7ee"; g.fill(); g.strokeStyle = "#5aa9d3"; g.lineWidth = 3; g.stroke();
          var h = pt[DAI - 1]; tronTo(h[0], h[1] - 6, 27, "#4a3423", "#2d1f14");
          ds.filter(function (b) { return b.s > 5; }).reverse().forEach(function (b) { var p = vt(b.s); trung(p[0], p[1], D / 2, MAU[tu.indexOf(b.w)]); nhan(b.w, p[0], p[1], nh ? 42 : 52, nh ? 42 : 34, 15); }); hu.ve();
          g.save(); g.translate(X0, Y0); g.beginPath(); g.ellipse(0, 6, 46, 34, 0, 0, 2 * PI); g.fillStyle = "#4fa85a"; g.fill(); g.rotate(goc + PI / 2);
          [[-24, 14], [24, 14]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], q[1], 11, 18, q[0] / 60, 0, 2 * PI); g.fillStyle = "#2f7d3c"; g.fill(); });
          g.beginPath(); g.ellipse(0, 0, 27, 31, 0, 0, 2 * PI); g.fillStyle = "#6cc36b"; g.fill(); g.strokeStyle = "#2f7d3c"; g.lineWidth = 2; g.stroke(); [[-13, -21], [13, -21]].forEach(function (q) { tronTo(q[0], q[1], 9, "#fff", "#2f7d3c"); tronTo(q[0], q[1] - 3, 4, "#17304a"); }); [[-9, 8], [8, 2], [2, 16]].forEach(function (q) { tronTo(q[0], q[1], 3.5, "#4fa85a"); });
          tronTo(0, -28, luoi ? 9 : 5, "#c2413a"); g.restore(); if (dan) trung(dan.x, dan.y, 11, "#fff");
        },
        cham: function (x, y, t) { if (t === "xuong") { if (Math.hypot(x - X0, y - Y0) > 20) ban(x, y); } else goc = dan ? goc : Math.atan2(y - Y0, x - X0); },
        phim: function (t) { if (t === "trai") goc -= 0.12; if (t === "phai") goc += 0.12; if (t === "ban") ban(X0 + Math.cos(goc) * 100, Y0 + Math.sin(goc) * 100); },
        thu: function () { return { ds: hien(), nay: nay, dan: dan, lo: lo, vt: vt, dau: dau, dai: DAI, v: v }; } };
    } });
  };

  /* ⛏️ đào vàng: móc đung đưa, bấm để thả; chộp đúng cục vàng có từ hợp với đề. Cục ⚡ mang câu khó, đúng thì được laser 3 lần thả */
  C.BANG.daovang = function (tro) {
    mo(tro, { cap: true, viec: "Chộp đúng cục vàng", cach: "Móc đung đưa qua lại. Bấm vào sân để thả móc đúng lúc. Trả lời đúng câu khó ⚡ thì được đèn laser chiếu đường trong 3 lần thả. Tránh giày cũ, bãi phân và con sâu. Đào đúng 5 cục thì lên cấp. Kim cương cho thêm 5 giây.", tao: function (tt) {
      var cap = capDau(), cap0 = cap, gio0 = [0, 180, 140, 100][cap], tu, gio = gio0, X0 = W / 2, Y0 = 50, t = 0, goc = 0, day = 26, tthai = "dua", bat = null, diem = 0, lo = 0, dungCap = 0, saiCap = 0, nay, hang = [], vat = [], GOC = [-58, -29, 0, 29, 58], hu = hieuUng(), kc = null, soKc = 0, het = false, R = 31, bay = [], laser = 0, kho = false, denKho = 3, cho = 0, xuong = false, lau = 0, sau = null, dong = 0, luotBay = 0;
      var hopLe = function (w, i) { return !vat.some(function (x, j) { return x && x.w && j !== i && lanNhau(x.w, w); }); };
      var con = function (i) { for (var l = 0; l < 2; l++) { for (var j = hang.length - 1; j >= 0; j--) if (hopLe(hang[j], i)) return hang.splice(j, 1)[0]; hang = tron(tu); } return null; };
      /* vật cản có nằm ngang đường móc tới cục vàng không */
      var chan = function (b, v) { var dx = v.x - X0, dy = v.y - Y0, l = Math.hypot(dx, dy), doc = ((b.x - X0) * dx + (b.y - Y0) * dy) / l; return doc > 0 && doc < l && Math.abs((b.x - X0) * dy - (b.y - Y0) * dx) / l < 22; };
      /* mỗi cục một hướng riêng nên không cục nào che kín cục khác */
      function dat(i, w, tia) { var tot = null; for (var k = 0; k < 60; k++) { var a = (GOC[i] + (Math.random() - 0.5) * 6) * PI / 180, xa = Math.min((W / 2 - R - 2) / Math.abs(Math.sin(a)), (H - Y0 - R - 4) / Math.cos(a)), d = 128 + Math.random() * Math.max(0, xa - 128), x = X0 + Math.sin(a) * d, y = Y0 + Math.cos(a) * d, m = 999; vat.concat(bay).forEach(function (v) { if (v && v.i !== i && v.y > 0) m = Math.min(m, Math.hypot(v.x - x, v.y - y) + (v.b ? 14 : 0)); }); if (!tot || m > tot.m) tot = { x: x, y: y, m: m }; if (m > R * 2 + 6 && k > 3) break; } vat[i] = { w: w, x: w ? tot.x : -99, y: w ? tot.y : -99, i: i, tia: tia }; bay = bay.filter(function (b) { return !chan(b, vat[i]) && Math.hypot(b.x - vat[i].x, b.y - vat[i].y) > R + 15; }); }
      function ngoc() { if (soKc > 5) return; for (var k = 0; k < 40; k++) { var x = 30 + Math.random() * (W - 60), y = 130 + Math.random() * (H - 160); if (vat.concat(bay).every(function (v) { return Math.hypot(v.x - x, v.y - y) > R + 18; })) { kc = { x: x, y: y, kc: true }; soKc++; return; } } }
      /* giày cũ, bãi phân, con sâu: nằm xen giữa, không chắn đường tới cục vàng nào */
      function thaBay() { if (bay.length > 1) return; var b = ["giay", "phan", "sau"][luotBay++ % 3]; for (var k = 0; k < 60; k++) { var v = { b: b, x: 24 + Math.random() * (W - 48), y: 125 + Math.random() * (H - 150), l: Math.random() * 6 }; if (vat.every(function (q) { return Math.hypot(q.x - v.x, q.y - v.y) > R + 19 && !chan(v, q); }) && bay.every(function (q) { return Math.hypot(q.x - v.x, q.y - v.y) > 60; }) && (!kc || Math.hypot(kc.x - v.x, kc.y - v.y) > 38)) { bay.push(v); return; } } }
      function chon() {
        var c = vat.filter(function (v) { return v.w && v.w !== nay; }); kho = false; vat.forEach(function (v) { v.tia = false; });
        if (denKho <= 0 && !laser) {
          /* câu khó: 3 cục vàng ⚡ mang từ khó hơn một cấp, đề hỏi một trong ba cục đó */
          var cu = vat.map(function (v) { return v; }), o = tron([0, 1, 2, 3, 4].filter(function (i) { return vat[i]; })).slice(0, 3), ds = tuCap(Math.min(3, cap + 1), 8, 9, 18, true); if (T1.moi) ds = ds.slice(0, 5);
          o.forEach(function (i) { vat[i] = { i: i, w: null, x: -99, y: -99 }; }); o.forEach(function (i) { var w = ds.find(function (w) { return w !== nay && hopLe(w, i); }); if (w) dat(i, w, true); });
          c = vat.filter(function (v) { return v.tia; }); if (c.length > 1) { denKho = 3; kho = true; hu.no(X0, Y0 + 20, "#ffe45c"); } else { vat = cu; vat.forEach(function (v) { v.tia = false; }); c = vat.filter(function (v) { return v.w && v.w !== nay; }); denKho = 2; }
        }
        nay = mot(c).w; de(nay, (kho ? "⚡ Câu khó, thưởng laser: " : "") + (nh ? "Đào hình của từ" : C.loi("dao", "Đào từ có nghĩa")), kho ? Math.max(cap, 3) : cap);
      }
      function vaoCap() { if (C.T.mon) C.T.moi(); tu = tuCap(cap, 10, 9, 18); hang = []; vat = []; bay = []; kc = null; dungCap = saiCap = 0; nay = null; for (var i = 0, so = Math.min(5, tu.length - 1); i < so; i++) dat(i, con(i)); chon(); ngoc(); thaBay(); thaBay(); }
      function doiCap(c) { xuong = c < cap; cap = c; cho = 1.8; if (!xuong) C.keu("thang"); }
      /* đưa vật về tới nơi */
      function veToi() {
        var b = bat; bat = null; day = 26; tthai = "dua"; if (!b) return;
        if (b.kc) { gio += 5; C.keu("thang"); bao("💎 Thêm 5 giây!", true); if (Math.random() < 0.6) ngoc(); return; }
        if (b.b === "giay") { bao("👢 Chiếc giày cũ, nặng ơi là nặng!", false); return; }
        if (b.b === "phan") { tthai = "lau"; lau = 2.4; return; }
        if (b.b) return;
        if (b.w === nay) {
          diem++; dungCap++; denKho--; var thuong = kho; tt.dung(nay); hu.no(X0, Y0, "#ffc531"); dat(b.i, null); dat(b.i, con(b.i)); if (thuong) { laser = 3; bao("🔦 Giỏi quá! Có laser cho 3 lần thả", true); }
          if (dungCap >= 5 && cap < 3) return doiCap(cap + 1); chon(); if (diem % 2) thaBay();
        } else { dat(b.i, b.w); if (saiCap >= 3) { saiCap = 0; if (cap > 1) return doiCap(cap - 1); } if (kho) { denKho = 2; chon(); } }
      }
      var T1 = C.T; vaoCap();
      return { buoc: function (d) {
          hu.buoc(d); dong += d; if (het) return; if (sau && (sau.t += d) > 1.3) sau = null; if (cho > 0) { cho -= d; if (cho <= 0) vaoCap(); return; }
          gio -= d; tt.phai("💰 " + diem + " · Cấp " + cap + " · " + Math.max(0, Math.ceil(gio)) + "s");
          if (gio <= 0 && tthai === "dua") { het = true; return tt.het(diem >= gio0 / 13 ? 3 : diem >= gio0 / 20 ? 2 : diem >= gio0 / 36 ? 1 : 0, "Đào được " + diem + " cục vàng, nhầm " + lo + " lần" + (cap > cap0 ? ", lên tới cấp " + cap : "")); }
          if (tthai === "lau") { if ((lau -= d) <= 0) { tthai = "dua"; bao("✨ Móc sạch rồi, đào tiếp thôi!", true); } return; }
          if (tthai === "dua") { t += d * 1.25 * tt.toc; goc = Math.sin(t) * 1.2; return; }
          if (tthai === "tha") {
            for (var k = 0; k < 3; k++) {
              day += 125 * d; var x = X0 + Math.sin(goc) * day, y = Y0 + Math.cos(goc) * day, tr = trung2(x, y);
              if (tr) {
                bat = tr; tthai = "keo"; C.keu("lat"); if (tr.w && tr.w !== nay) { lo++; saiCap++; tt.sai(nay, "Đó là " + ghi(tr.w)); }
                if (tr.kc) kc = null; if (tr.b) bay = bay.filter(function (q) { return q !== tr; });
                if (tr.b === "sau") { sau = { x: tr.x, y: tr.y, t: 0 }; bat = null; C.keu("sai"); bao(C.T.lop < 3 ? "🐛 Ú òa! Bạn sâu trốn dưới đất" : "🐛 Oái! Đụng trúng con sâu rồi", false); } if (tr.b === "phan") bao("💩 Ôi, móc dính bẩn rồi! Chờ rùa lau sạch nhé", false); return;
              }
              if (x < 6 || x > W - 6 || y > H - 6) { tthai = "keo"; return; }
            }
            return;
          }
          day -= (bat ? (bat.kc ? 330 : bat.b === "giay" ? 85 : bat.b ? 260 : bat.w === nay ? 250 : 120) : 420) * d; if (bat) { bat.x = X0 + Math.sin(goc) * day; bat.y = Y0 + Math.cos(goc) * day; }
          if (day <= 26) veToi();
        },
        ve: function () {
          nen("#8a5a34", "#4d2f1b"); g.fillStyle = "#bfe8ff"; g.fillRect(0, 0, W, 58); g.fillStyle = "#6fbf5a"; g.fillRect(0, 54, W, 9); [[40, 180], [320, 130], [210, 300], [90, 350], [300, 390]].forEach(function (q) { tronTo(q[0], q[1], 7, "rgba(0,0,0,.14)"); });
          var i = laAnh((C.T.goc || "../") + "starters/hinh/turtle.svg"); if (i.complete && i.naturalWidth) g.drawImage(i, X0 - 66, 6, 50, 50); hop(X0 - 13, 28, 26, 22, 5, "#c2413a", "#7c231f"); tronTo(X0, 39, 6, "#ffd166", "#7c231f");
          var x = X0 + Math.sin(goc) * day, y = Y0 + Math.cos(goc) * day, nham = null;
          if ((laser && tthai === "dua" && cho <= 0) || tthai === "tha" && laserNay) { var a = x, b = y; for (var n = 0; n < 200 && !nham && a > 6 && a < W - 6 && b < H - 6; n++) { a += Math.sin(goc) * 3; b += Math.cos(goc) * 3; nham = trung2(a, b); } g.lineCap = "round"; [[7, "rgba(255,60,60,.25)"], [2.5, "#ff4545"]].forEach(function (q) { g.strokeStyle = q[1]; g.lineWidth = q[0]; g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.stroke(); }); tronTo(a, b, 5, "#ffd0d0", "#ff4545"); }
          for (n = 0; n < laser; n++) hop(X0 + 26 + n * 13, 34, 9, 15, 3, "#ff5a5a", "#8c211b");
          g.strokeStyle = "#f3e3c3"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(x, y); g.stroke();
          vat.forEach(function (v) { if (!v.w) return; g.beginPath(); for (var a = 0; a < 10; a++) { var q = a * PI / 5, r = R * (a % 2 ? 1.03 : 0.92); g[a ? "lineTo" : "moveTo"](v.x + r * Math.cos(q) * 1.06, v.y + r * Math.sin(q)); } g.closePath(); g.fillStyle = v.tia ? "#fff27a" : "#ffcf3f"; g.fill(); g.strokeStyle = v === nham ? "#ff4545" : v.tia ? "#7a3cff" : "#a87500"; g.lineWidth = v === nham || v.tia ? 3.5 : 2; g.stroke(); nhan(v.w, v.x, v.y, nh ? 44 : 57, nh ? 44 : 38); if (v.tia) { tronTo(v.x + 24, v.y - 24, 10, "#7a3cff"); g.beginPath(); [[2, -8], [-5, 1], [-1, 1], [-2, 8], [5, -2], [1, -2]].forEach(function (p, j) { g[j ? "lineTo" : "moveTo"](v.x + 24 + p[0], v.y - 24 + p[1]); }); g.closePath(); g.fillStyle = "#ffe45c"; g.fill(); } });
          bay.concat(bat && bat.b ? bat : []).forEach(function (b) { if (b.b === "giay") veGiay(b.x, b.y); else if (b.b === "phan") phan(b.x, b.y); else veSau(b.x, b.y, 0.62, dong + b.l, false); });
          var kv = kc || (bat && bat.kc ? bat : null); if (kv) { g.beginPath(); g.moveTo(kv.x - 13, kv.y - 5); g.lineTo(kv.x - 7, kv.y - 12); g.lineTo(kv.x + 7, kv.y - 12); g.lineTo(kv.x + 13, kv.y - 5); g.lineTo(kv.x, kv.y + 13); g.closePath(); g.fillStyle = "#9be9ff"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); }
          g.save(); g.translate(x, y); g.rotate(-goc); g.strokeStyle = "#e9eef5"; g.lineWidth = 4; g.lineCap = "round"; var m = bat ? 0.5 : 1; [-1, 1].forEach(function (q) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(q * 14 * m, 3, q * 9 * m, 16); g.stroke(); });
          if (tthai === "lau") { [[-7, 8, 5], [6, 12, 6], [0, 3, 4]].forEach(function (q) { tronTo(q[0], q[1], q[2] * Math.min(1, lau), "#8a5a2b"); }); var kh = Math.sin(dong * 14) * 9; hop(-11 + kh, 2, 22, 13, 4, "#e8f7ff", "#7fb4d6"); } g.restore(); hu.ve();
          /* sâu trồi lên hù một cái rồi chui xuống */
          if (sau) { var p = Math.sin(Math.min(1, sau.t / 1.3) * PI); veSau(Math.max(70, Math.min(W - 70, sau.x)), Math.min(H - 70, sau.y) + 20 - p * 20, 0.6 + p * 1.7, dong * 2, true); }
          if (cho > 0) bien(xuong ? "Quay lại cấp " + cap : "Lên cấp " + cap + "!", tenCap(cap));
        },
        cham: function (x, y, t) { if (t === "xuong" && tthai === "dua" && gio > 0 && cho <= 0) { tthai = "tha"; laserNay = laser > 0; if (laser) laser--; C.keu("ban"); } },
        phim: function (t) { if (t === "ban" || t === "xuong") this.cham(0, 0, "xuong"); },
        thu: function () { return { vat: vat, nay: nay, goc: goc, tthai: cho > 0 ? "cho" : tthai, diem: diem, lo: lo, X0: X0, Y0: Y0, kc: kc, R: R, gio: gio, bay: bay, laser: laser, kho: kho, cap: cap, tu: tu, sau: sau }; } };
      var laserNay;
      function trung2(x, y) { return vat.concat(kc || [], bay).find(function (v) { return Math.hypot(v.x - x, v.y - y) < (v.kc ? 17 : v.b ? 16 : R - 1); }); }
    } });
  };
  function veGiay(x, y) { g.save(); g.translate(x, y); g.rotate(-0.25); g.beginPath(); g.moveTo(-14, -17); g.lineTo(3, -17); g.lineTo(4, -2); g.quadraticCurveTo(20, 0, 20, 11); g.lineTo(-15, 11); g.closePath(); g.fillStyle = "#7b8a5a"; g.fill(); g.strokeStyle = "#39421f"; g.lineWidth = 2; g.stroke(); hop(-17, 10, 39, 6, 2, "#39421f"); g.strokeStyle = "#e9e2c0"; g.lineWidth = 1.8; [-10, -4].forEach(function (a) { g.beginPath(); g.moveTo(-3, a); g.lineTo(6, a + 3); g.stroke(); }); hop(-11, 1, 9, 7, 1, "#b8925a", "#39421f"); g.restore(); }
  /* con sâu; hu = đang hù: lớp 1–2 cười ngộ nghĩnh, lớp lớn há miệng */
  function veSau(x, y, s, t, hu) {
    var be = C.T.lop < 3, M = be ? ["#a5dc6b", "#5d9a2c"] : ["#c7d65a", "#6d7a1f"]; g.save(); g.translate(x, y); g.scale(s, s);
    for (var i = 5; i > 0; i--) tronTo(hu ? Math.sin(t * 4 + i) * 5 : -4 + i * 8 - 12, hu ? 8 + i * 9 : 5 + Math.sin(t * 5 + i * 1.1) * 4, 10 - i * 0.7, M[0], M[1]);
    var q = hu ? 0 : -14, h = hu ? -4 : Math.sin(t * 5) * 3; tronTo(q, h, hu ? 18 : 12, M[0], M[1]); var k = hu ? 1.5 : 1;
    [-1, 1].forEach(function (z) { g.beginPath(); g.moveTo(q + z * 5 * k, h - 9 * k); g.lineTo(q + z * 9 * k, h - 17 * k); g.strokeStyle = M[1]; g.lineWidth = 2; g.stroke(); tronTo(q + z * 9 * k, h - 17 * k, 2.6, M[1]); tronTo(q + z * 5 * k, h - 2 * k, 4 * k, "#fff", M[1]); tronTo(q + z * 5 * k, h - 1.5 * k, 1.9 * k, "#222"); if (be) tronTo(q + z * 8 * k, h + 4 * k, 2 * k, "#ffb0b8"); });
    g.beginPath(); if (hu && !be) { g.ellipse(q, h + 9, 8, 7, 0, 0, 2 * PI); g.fillStyle = "#7c1f2b"; g.fill(); g.fillStyle = "#fff"; [-1, 1].forEach(function (z) { g.beginPath(); g.moveTo(q + z * 5 - 3, h + 3); g.lineTo(q + z * 5 + 3, h + 3); g.lineTo(q + z * 5, h + 9); g.closePath(); g.fill(); }); } else { g.arc(q, h + 3 * k, 4 * k, 0.2, PI - 0.2); g.strokeStyle = "#4a3a1c"; g.lineWidth = 2; g.stroke(); }
    g.restore();
  }

  /* trái cây, rau củ mang nhãn từ hoặc hình: dùng cho trò heo và trò cắt trái cây */
  var traiCay = function () { return tron(["apple", "banana", "carrot", "coconut", "grapes", "lemon", "mango", "onion", "orange", "pear", "pineapple", "potato", "tomato", "watermelon"]).map(function (t) { return laAnh((C.T.goc || "../") + "starters/hinh/" + t + ".svg"); }); };
  function veTrai(q, mo1) {
    g.globalAlpha = mo1; g.save(); g.translate(q.x, q.y); g.rotate(Math.sin(q.l + q.y / 40) * 0.12);
    if (q.a.complete && q.a.naturalWidth) g.drawImage(q.a, -37, nh ? -78 : -64, 74, 74); g.restore();
    if (nh) { hop(q.x - 27, q.y - 24, 54, 54, 14, "rgba(255,255,255,.94)", "#d6e4ee"); hinh(q.w, q.x, q.y + 3, 44); }
    else { g.font = "700 18px " + PHONG; var r = Math.max(44, Math.min(108, g.measureText(q.w.w).width + 16)); hop(q.x - r / 2, q.y - 14, r, 36, 11, "rgba(255,255,255,.95)", "#d6e4ee"); chu(q.w.w, q.x, q.y + 5, r - 8, 33, 18); }
    g.globalAlpha = 1;
  }

  /* 🐷 heo ăn trái cây: bụng heo hiện đề, đưa heo tới dưới trái mang đáp án khớp, né trái sai */
  C.BANG.heo = function (tro) {
    mo(tro, { viec: "Cho heo ăn đúng món trong bụng", cach: "Nhìn bụng heo xem heo đang thèm gì. Kéo ngón tay sang trái, sang phải để heo hứng đúng trái cây, rau củ. Ăn nhầm hoặc để rơi mất món đúng thì mất một tim.", tao: function (tt) {
      var tu = layTu(9, 10, 18), QUA = traiCay();
      var SO = C.T.lop < 3 ? 10 : 12, MIENG = H - 122, x = W / 2, toi = x, buoc = 0, hang = [], n = 0, no = 0, lo = 0, tim = 5, nay, roi = [], nghi = 0, vui = 0, buon = 0, qua = 0, het = false, hu = hieuUng();
      function luot() {
        if (n >= SO) { het = true; return tt.het(lo <= 1 ? 3 : lo <= 3 ? 2 : 1, "Heo ăn đúng " + no + "/" + SO + " món"); }
        n++; if (!hang.length) hang = tron(tu.filter(function (w) { return w !== nay; })); nay = hang.pop();
        var ds = tron(tron(tu.filter(function (w) { return w !== nay; })).slice(0, 2).concat(nay)), tre = tron([0, 55, 110]);
        roi = ds.map(function (w, i) { return { w: w, x: 60 + i * 120, y: -30 - tre[i], a: QUA[qua++ % QUA.length], l: Math.random() * 6 }; });
        de({ w: nay.w, vi: nay.vi, h: nay.h, n: nay.n }, nh ? "Heo thèm hình của từ" : C.loi("heo", "Heo thèm từ có nghĩa"));
      }
      function hong(t) { lo++; tim--; buon = 0.9; tt.sai(nay, t); if (tim <= 0) { het = true; return tt.het(no >= SO / 2 ? 1 : 0, "Heo đau bụng rồi. Ăn đúng " + no + "/" + SO + " món"); } roi = []; nghi = 1.1; }
      luot();
      return { buoc: function (d) {
          hu.buoc(d); vui = Math.max(0, vui - d); buon = Math.max(0, buon - d); if (het) return; tt.phai("❤️".repeat(tim) + " " + n + "/" + SO);
          var dx = Math.max(-520 * d, Math.min(520 * d, toi - x)); x += dx; buoc += Math.abs(dx) * 0.09;
          if (!roi.length) { nghi -= d; if (nghi <= 0) luot(); return; }
          var v = (MIENG + 30) / 6.2 * tt.toc * (1 + n * 0.02);
          for (var i = 0; i < roi.length; i++) {
            var q = roi[i], cu = q.y; q.y += v * d;
            if (cu < MIENG && q.y >= MIENG) {
              if (Math.abs(q.x - x) < 46) {
                if (q.w === nay) { no++; vui = 0.9; tt.dung(nay); hu.no(q.x, MIENG, "#ff9ab5"); roi = []; nghi = 0.9; } else hong("Đó là " + ghi(q.w) + ". Heo cần " + ghi(nay));
                return;
              }
              if (q.w === nay) return hong("Rơi mất rồi: " + ghi(nay));
            }
          }
          roi = roi.filter(function (q) { return q.y < H + 40; });
        },
        ve: function () {
          nen("#c9ecff", "#eefadb"); g.fillStyle = "#8fd07a"; g.fillRect(0, H - 34, W, 34); g.fillStyle = "#79bd64"; g.fillRect(0, H - 34, W, 5);
          for (var i = 0; i < 9; i++) tronTo(i * 45, -6, 30, i % 2 ? "#5fae58" : "#6fbf66");
          var gan = roi.some(function (q) { return q.y > MIENG - 95 && q.y < MIENG && Math.abs(q.x - x) < 46; });
          var Y = H - 62, k = 1 + no * 0.008 + (vui ? Math.sin(vui * 14) * 0.03 : 0), nhun = Math.abs(Math.sin(buoc)) * 3, da = "#ffb3c4", vien = "#d9748f", bau = function (a, b, rx, ry, mau, v, xoay) { g.beginPath(); g.ellipse(a, b, rx, ry, xoay || 0, 0, 2 * PI); g.fillStyle = mau; g.fill(); if (v) { g.strokeStyle = v; g.lineWidth = 2; g.stroke(); } };
          g.save(); g.translate(x, Y - nhun);
          [-1, 1].forEach(function (s) { bau(s * 26, 49 + (Math.sin(buoc + s) > 0 ? nhun : -nhun * 0.3), 14, 10, "#f08ca6", vien); bau(s * 58 * k, 2, 10, 18, da, vien, -s * 0.5); });
          bau(0, 0, 60 * k, 50 * k, da, vien); bau(0, 4, 53 * k, 40 * k, "#fff6f8", "#f6c3cf");
          /* đầu */
          [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(s * 12, -84); g.lineTo(s * 36, -92); g.lineTo(s * 31, -64); g.closePath(); g.fillStyle = "#f08ca6"; g.fill(); g.strokeStyle = vien; g.lineWidth = 2; g.stroke(); });
          bau(0, -58, 36, 30, da, vien); [-1, 1].forEach(function (s) { bau(s * 25, -50, 6, 4, "#ff8fa9"); if (vui) { g.beginPath(); g.arc(s * 14, -66, 5, PI, 0); g.strokeStyle = "#5a2f3b"; g.lineWidth = 2.5; g.stroke(); } else tronTo(s * 14, -67, 4, "#5a2f3b"); });
          bau(0, -56, 13, 9, "#f794ad", vien); tronTo(-5, -56, 2.3, "#a84b64"); tronTo(5, -56, 2.3, "#a84b64");
          if (gan) bau(0, -39, 11, 8, "#8f2f45"); else { g.beginPath(); g.arc(0, buon ? -34 : -43, 7, buon ? PI : 0, buon ? 0 : PI); g.strokeStyle = "#8f2f45"; g.lineWidth = 2.5; g.stroke(); }
          /* đề trong bụng */
          if (nh) chu(nay.w, 0, 5, 92, 56, 24); else if (lop() < 6) hinh(nay, 0, 4, 60); else chu(nay.vi, 0, 5, 90, 56, 21);
          g.restore();
          roi.forEach(function (q) { veTrai(q, q.y > MIENG ? 0.35 : 1); }); hu.ve();
        },
        cham: function (a) { toi = Math.max(48, Math.min(W - 48, a)); },
        phim: function (t) { if (t === "trai") toi = Math.max(60, Math.round((toi - 60) / 120 - 0.51) * 120 + 60); if (t === "phai") toi = Math.min(300, Math.round((toi - 60) / 120 + 0.51) * 120 + 60); },
        thu: function () { return { roi: roi, nay: nay, lo: lo, tu: tu, M: MIENG }; } };
    } });
  };

  /* 🍉 cắt trái cây: vuốt qua trái mang đáp án khớp với đề, né trái sai, đừng để trái đúng rơi mất.
     Toán có thêm kiểu cắt hết đáp án sai, chừa đáp án đúng. Chương có TRO.cauCat() thì đề là câu hỏi có hình, đáp án sai đi theo từng câu. */
  /* đáp án sai sát với số đúng, để không đoán được bằng mắt */
  function deHoi(d, viec) { $("cau2").className = "cau2 cocau"; $("cau2").innerHTML = "<small>" + viec + "</small><b>" + d.de + "</b>" + (d.hinh ? '<div class="hinhde">' + d.hinh + "</div>" : ""); }
  var saiGan = function (t) { if (!/^\d+$/.test(t.replace(/\s/g, ""))) return []; var n = +t.replace(/\s/g, ""), r = [n - 1, n + 1, n - 2, n + 2]; if (n > 19) r.push(n - 10, n + 10); return tron(r.filter(function (x) { return x >= 0; })).map(function (x) { return String(x).replace(/\B(?=(\d{3})+$)/g, x > 999 ? " " : ""); }); };
  C.BANG.cattrai = function (tro) {
    var hoi = !!C.T.cauCat, toan = !!C.T.mon;
    mo(tro, { viec: hoi ? "Cắt hết trái mang đáp án sai" : toan ? "Cắt trái cây theo đáp án" : "Cắt đúng trái cây hợp với đề", cao: hoi ? 100 : 0, thap: hoi ? 320 : 0,
      chon: toan && !hoi ? { ten: "Kiểu chơi", khoa: "catkieu", ds: ["Cắt đáp án sai", "Cắt đáp án đúng"] } : null,
      cach: hoi ? "Vuốt ngón tay ngang qua trái mang đáp án sai để cắt đôi. Chừa lại trái mang đáp án đúng. Cắt nhầm trái đúng hoặc để sót trái sai thì mất một tim." : toan ? "Vuốt ngón tay ngang qua trái để cắt đôi. Kiểu “Cắt đáp án sai”: cắt hết các trái sai, chừa lại trái đúng. Kiểu “Cắt đáp án đúng”: chỉ cắt trái đúng. Cắt nhầm hoặc để sót thì mất một tim." : "Trái cây rơi từ trên xuống. Vuốt ngón tay ngang qua trái đúng để cắt đôi. Có lượt tới hai trái đúng, nhớ cắt đủ. Cắt nhầm hoặc để rơi mất trái đúng thì mất một tim.", tao: function (tt) {
      var L = C.T.lop, tu = layTu(9, 10, 18), QUA = traiCay(), boSai = hoi || (toan && !C.p().catkieu), SO = L < 3 || boSai ? 10 : 12, lau = hoi ? 17 : toan ? (L < 3 ? 8.5 : L < 8 ? 10 : 13) : L < 3 ? 8.5 : 7.5, roi = [], manh = [], vet = [], hang = [], nay, n = 0, dung = 0, lo = 0, tim = 5, nghi = 0, mien = 0, qua = 0, nhan1 = false, dai = 0, gio = 0, het = false, hu = hieuUng();
      function luot() {
        if (n >= SO) { het = true; return tt.het(lo <= 1 ? 3 : lo <= 3 ? 2 : 1, "Cắt đúng " + dung + " trái, nhầm hoặc để " + (boSai ? "sót " : "rơi ") + lo + " lần"); }
        n++; if (boSai) return luotSai(); if (!hang.length) hang = tron(tu.filter(function (w) { return w !== nay; })); nay = hang.pop();
        var so = L < 3 ? 3 : n < 4 ? 4 : 5, hai = n > 2 && Math.random() < 0.4, ds = tron(tron(tu.filter(function (w) { return w !== nay; })).slice(0, so - (hai ? 2 : 1)).concat(nay, hai ? nay : [])), cot = tron([0, 1, 2]).concat(tron([0, 1, 2]));
        roi = ds.map(function (w, i) { return { w: w, x: 60 + cot[i] * 120, y: -30 - (i % 3) * 38 - Math.floor(i / 3) * 215, a: QUA[qua++ % QUA.length], l: Math.random() * 6 }; });
        de({ w: nay.w, vi: nay.vi, h: nay.h, n: nay.n }, nh ? "Cắt hình của từ" : C.loi("cat", "Cắt từ có nghĩa"));
      }
      function luotSai() {
        var so = L < 3 ? 2 : 3, sai, ds, cot = tron([0, 1, 2]).concat(tron([0, 1, 2])), co = {};
        if (hoi) { ds = C.T.cauCat(); nay = { w: ds.dap, vi: ds.chu, src: "bai" }; sai = tron(ds.sai || saiGan(ds.dap)); }
        else { if (!hang.length) hang = tron(tu.filter(function (w) { return w !== nay; })); nay = hang.pop(); sai = saiGan(nay.w).slice(0, 2).concat(tron(tu.filter(function (w) { return w !== nay; })).map(function (w) { return w.w; })); }
        co[nay.w] = 1; sai = sai.filter(function (t) { if (co[t]) return false; co[t] = 1; return true; }).slice(0, so).map(function (t) { return { w: t, vi: "", src: "bai" }; });
        roi = tron(sai.concat(nay)).map(function (w, i) { return { w: w, x: 60 + cot[i] * 120, y: -30 - (i % 3) * 34 - Math.floor(i / 3) * 190, a: QUA[qua++ % QUA.length], l: Math.random() * 6 }; });
        if (hoi) { deHoi(ds, "Cắt các đáp án sai"); } else de(nay, "Cắt các đáp án sai của");
      }
      var nenCat = function (q) { return (q.w === nay) !== boSai; }, con = function () { return roi.some(nenCat); };
      function hong(t) { lo++; tim--; mien = 0.6; tt.sai(nay, t); if (tim <= 0) { het = true; tt.het(n - 1 >= SO / 2 ? 1 : 0, "Hết tim rồi. Cắt đúng " + dung + " trái"); } }
      function cat(q, goc) {
        if (!nenCat(q) && mien > 0) return; roi.splice(roi.indexOf(q), 1); [-1, 1].forEach(function (s) { manh.push({ a: q.a, x: q.x, y: q.y + (nh ? -41 : -27), g: goc, s: s, t: 1, sai: !nenCat(q) }); }); hu.no(q.x, q.y - 20, nenCat(q) ? "#ff6b8a" : "#97a1ad");
        if (!nenCat(q)) { if (!boSai) return hong("Đó là " + ghi(q.w)); hong("Trái này đúng mà, phải chừa lại: " + ghi(nay)); if (!het) xongLuot(); return; } dung++; if (con()) return C.keu("ban"); tt.dung(nay); xongLuot();
      }
      function xongLuot() { roi.forEach(function (q) { q.bo = true; }); nghi = boSai ? 1.5 : 0.9; }
      /* đoạn vuốt a→b chạm trái nào thì cắt trái đó */
      function vuot(a, b) {
        var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, goc = Math.atan2(dy, dx);
        roi.slice().forEach(function (q) { if (q.bo || het || q.y < 4) return; var qy = q.y - 14, t = l2 ? Math.max(0, Math.min(1, ((q.x - a[0]) * dx + (qy - a[1]) * dy) / l2)) : 0; if (Math.hypot(a[0] + t * dx - q.x, a[1] + t * dy - qy) < 32) cat(q, goc); });
      }
      luot();
      return { buoc: function (d) {
          hu.buoc(d); gio += d; mien = Math.max(0, mien - d); vet = vet.filter(function (p) { return gio - p[2] < 0.16; });
          manh = manh.filter(function (m) { m.t -= d; m.x += m.s * -Math.sin(m.g) * 70 * d; m.y += (m.s * Math.cos(m.g) * 50 + (1 - m.t) * 330) * d; return m.t > 0; });
          if (het) return; tt.phai("❤️".repeat(tim) + " " + n + "/" + SO);
          var v = H / lau * tt.toc * (1 + n * 0.015), rot = null; roi.forEach(function (q) { q.y += (q.bo ? (boSai && q.w === nay ? 60 : 420) : v) * d; if (q.y > H + 20) { if (nenCat(q) && !q.bo) rot = q; q.y = 1e4; } }); roi = roi.filter(function (q) { return q.y < 1e4; });
          if (rot) { hong((boSai ? "Còn sót đáp án sai. " : "Rơi mất rồi: ") + ghi(nay)); if (!het && (boSai || !con())) xongLuot(); }
          if (nghi > 0 && !het) { nghi -= d; if (nghi <= 0) luot(); }
        },
        ve: function () {
          nen("#5b4b9a", "#f7a98b"); tronTo(290, H - 74, 34, "#ffe3a3"); [[60, 100, "#8a5f93"], [220, 120, "#79528a"], [370, 95, "#8a5f93"]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], H + 40, 150, q[1], 0, 0, 2 * PI); g.fillStyle = q[2]; g.fill(); });
          roi.forEach(function (q) { var o = boSai && q.bo && q.w === nay; if (o) tronTo(q.x, q.y - 18, 54, "rgba(143,227,176,.75)", "#fff"); veTrai(q, q.bo && !o ? 0.35 : 1); });
          manh.forEach(function (m) { if (!m.a.complete || !m.a.naturalWidth) return; g.save(); g.globalAlpha = Math.min(1, m.t * 1.6) * (m.sai ? 0.6 : 1); g.translate(m.x, m.y); g.rotate(m.g + m.s * (1 - m.t) * 0.9); g.beginPath(); g.rect(-60, m.s > 0 ? 0 : -60, 120, 60); g.clip(); g.rotate(-m.g); g.drawImage(m.a, -37, -37, 74, 74); g.restore(); }); hu.ve();
          for (var i = 1; i < vet.length; i++) { g.beginPath(); g.moveTo(vet[i - 1][0], vet[i - 1][1]); g.lineTo(vet[i][0], vet[i][1]); g.lineCap = "round"; g.lineWidth = 2 + 9 * i / vet.length; g.strokeStyle = "rgba(255,255,255,.85)"; g.stroke(); }
        },
        cham: function (x, y, t) {
          if (t === "xuong") { nhan1 = true; dai = 0; vet = [[x, y, gio]]; return; } if (!nhan1) return; var p = vet[vet.length - 1] || [x, y, gio], l = Math.hypot(x - p[0], y - p[1]); dai += l;
          if (t === "len") { nhan1 = false; if (dai < 10) vuot([x, y], [x + 1, y]); return; }   /* chạm nhẹ một cái cũng cắt được */
          if (l < 3) return; vet.push([x, y, gio]); if (dai >= 10) vuot(p, [x, y]);
        },
        thu: function () { return { roi: roi, nay: nay, lo: lo, nenCat: nenCat, boSai: boSai }; } };
    } });
  };

  /* câu hỏi lần lượt cho trò hứng trứng, súng giác hút: mỗi lần gọi thì hiện đề mới, trả về {nay: đáp án đúng, sai: [đáp án sai]} */
  function nguonCau(hoi, toan) {
    var tu = hoi ? [] : layTu(9, 10, 18), hang = [], nay;
    return function (viecHinh, viecTu, viecHoi) {
      var d, sai, co = {}; if (hoi) { d = C.T.cauCat(); nay = { w: d.dap, vi: d.chu, src: "bai" }; sai = d.sai || saiGan(d.dap); }
      else { if (!hang.length) hang = tron(tu.filter(function (w) { return w !== nay; })); nay = hang.pop(); sai = toan ? saiGan(nay.w) : []; if (sai.length < 3) sai = sai.concat(tu.filter(function (w) { return w !== nay; })); }
      co[nay.w] = 1; sai = sai.map(function (t) { return typeof t === "string" ? { w: t, vi: "", src: "bai" } : t; }).filter(function (w) { if (co[w.w]) return false; co[w.w] = 1; return true; });
      if (hoi) deHoi(d, viecHoi); else de({ w: nay.w, vi: nay.vi, h: nay.h, n: nay.n }, nh ? viecHinh : viecTu); return { nay: nay, sai: sai };
    };
  }

  /* 🐔 hứng trứng: đàn gà trên cành lần lượt đẻ trứng mang đáp án, thỉnh thoảng rơi phân; kéo rổ hứng trứng đúng, né trứng sai và phân */
  C.BANG.hungtrung = function (tro) {
    var hoi = !!C.T.cauCat, toan = !!C.T.mon;
    mo(tro, { viec: "Hứng đúng quả trứng", cao: hoi ? 100 : 0, thap: hoi ? 320 : 0, cach: "Đàn gà trên cành đẻ trứng, mỗi quả mang một đáp án. Kéo ngón tay sang trái, sang phải để đưa rổ tới hứng quả đúng, quả sai thì né ra. Coi chừng có con ị bậy! Hứng nhầm, dính phân gà hoặc để vỡ quả đúng thì mất một tim.", tao: function (tt) {
      var L = C.T.lop, cau = nguonCau(hoi, toan), SO = 10, lau = hoi ? 9 : toan ? (L < 3 ? 6 : L < 8 ? 7 : 8.5) : 5.5, cho0 = hoi ? 4 : toan ? (L < 3 ? 1.5 : L < 8 ? 2.5 : 5) : 0.8, CANH = 74, RO = H - 62, GA = [[45, "#f6f1e4"], [135, "#d98a4a"], [225, "#a65a3a"], [315, "#f2c14e"]], roi = [], tui = [], sai = [], vo = [], nay, n = 0, dung = 0, lo = 0, tim = 5, cho = 0, nghi = 0, x = W / 2, toi = x, sap = null, truoc = -1, ban = 0, nay1 = 0, gio = 0, het = false, hu = hieuUng();
      function luot() {
        if (n >= SO) { het = true; return tt.het(lo <= 1 ? 3 : lo <= 3 ? 2 : 1, "Hứng được " + dung + "/" + SO + " quả trứng đúng"); }
        n++; var c = cau("Hứng hình của từ", C.loi("hung", "Hứng từ có nghĩa"), "Hứng đáp án đúng"); nay = c.nay; sai = c.sai;
        tui = []; cho = cho0; sap = null;
      }
      /* mỗi túi có đúng một quả đúng, hai quả sai, thỉnh thoảng một bãi phân */
      function lay() { if (!tui.length) { tui = tron([nay].concat(tron(sai).slice(0, 2), n > 1 && Math.random() < 0.45 ? "phan" : [])); } return tui.pop(); }
      function doi() { roi.forEach(function (q) { q.bo = true; }); sap = null; nghi = 0.9; }
      function hong(t) { lo++; tim--; tt.sai(nay, t); if (tim <= 0) { het = true; tt.het(dung >= SO / 2 ? 1 : 0, "Hết tim rồi. Hứng được " + dung + "/" + SO + " quả trứng đúng"); } }
      luot();
      return { buoc: function (d) {
          hu.buoc(d); gio += d; ban = Math.max(0, ban - d); nay1 = Math.max(0, nay1 - d); vo.forEach(function (v) { v.t -= d; }); vo = vo.filter(function (v) { return v.t > 0; });
          if (het) return; tt.phai("❤️".repeat(tim) + " " + n + "/" + SO); x += Math.max(-560 * d, Math.min(560 * d, toi - x));
          var v = (RO - CANH) / lau * tt.toc * (1 + n * 0.015);
          if (nghi > 0) { nghi -= d; if (nghi <= 0) luot(); }
          else if (sap) { sap.t -= d; if (sap.t <= 0) { roi.push({ w: sap.w, x: GA[sap.i][0], y: CANH + 26, l: Math.random() * 6 }); C.keu("lat"); sap = null; cho = lau * 0.33 / tt.toc; } }
          else if ((cho -= d) <= 0) { var i; do { i = Math.floor(Math.random() * 4); } while (i === truoc); truoc = i; sap = { i: i, w: lay(), t: 0.55 }; }
          for (var j = 0; j < roi.length; j++) {
            var q = roi[j], cu = q.y; q.y += (q.bo ? 420 : v) * d; if (q.bo || q.xong) continue;
            if (cu < RO && q.y >= RO && Math.abs(q.x - x) < 44) {
              roi.splice(j, 1);
              if (q.w === "phan") { ban = 2; hong("Ối, phân gà rơi vào rổ!"); }
              else if (q.w === nay) { dung++; nay1 = 0.4; tt.dung(nay); hu.no(q.x, RO, "#ffe08a"); doi(); }
              else hong((q.w.vi ? "Đó là " + ghi(q.w) : "Quả này sai rồi") + ". Tìm tiếp quả đúng nhé");
              return;
            }
            if (q.y > H - 26) { q.xong = true; if (q.w !== "phan") vo.push({ x: q.x, t: 1.4 }); else vo.push({ x: q.x, t: 1.4, ban: true }); if (q.w === nay) { hong("Vỡ mất rồi: " + ghi(nay)); if (!het) doi(); return; } }
          }
          roi = roi.filter(function (q) { return !q.xong && q.y < H + 60; });
        },
        ve: function () {
          nen("#bfe9ff", "#f3fbe0"); g.fillStyle = "#8fd07a"; g.fillRect(0, H - 28, W, 28); g.fillStyle = "#79bd64"; g.fillRect(0, H - 28, W, 4);
          for (var i = 0; i < 10; i++) tronTo(i * 42 - 6, i % 2 ? 2 : -8, 30, i % 2 ? "#6fbf66" : "#5fae58"); g.fillStyle = "#8a5a34"; g.fillRect(0, CANH, W, 11); g.fillStyle = "#a4703f"; g.fillRect(0, CANH, W, 4); [[88, 1], [182, -1], [272, 1]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], CANH + 14, 13, 6, 0.5 * q[1], 0, 2 * PI); g.fillStyle = "#6fbf66"; g.fill(); });
          vo.forEach(function (v) { g.globalAlpha = Math.min(1, v.t * 2); g.beginPath(); g.ellipse(v.x, H - 16, 26, 8, 0, 0, 2 * PI); g.fillStyle = v.ban ? "#7a5230" : "#fffdf5"; g.fill(); if (!v.ban) { g.beginPath(); g.ellipse(v.x, H - 18, 11, 6, 0, 0, 2 * PI); g.fillStyle = "#ffb928"; g.fill(); } g.globalAlpha = 1; });
          roi.forEach(function (q) { g.globalAlpha = q.bo ? 0.3 : 1; if (q.w === "phan") phan(q.x, q.y); else trungGa(q); g.globalAlpha = 1; });
          GA.forEach(function (a, i) { var s = sap && sap.i === i; gaMai(a[0], CANH + (s ? Math.sin(sap.t * 40) * 1.5 + 3 : Math.sin(gio * 2 + i * 1.7) * 1), a[1], i % 2 ? 1 : -1, s, s && sap.w === "phan"); });
          /* rổ */
          var y = RO + (nay1 ? Math.sin(nay1 * 20) * 3 : 0); g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, 46, 10, 0, 0, 2 * PI); g.fillStyle = "#6b4423"; g.fill(); for (i = 0; i < Math.min(dung, 5); i++) { g.beginPath(); g.ellipse(-28 + i * 14, -2 - (i % 2) * 3, 9, 11, 0, 0, 2 * PI); g.fillStyle = "#fff6e0"; g.fill(); g.strokeStyle = "#d9c39a"; g.lineWidth = 1.2; g.stroke(); }
          g.beginPath(); g.moveTo(-46, 0); g.quadraticCurveTo(-40, 34, -28, 38); g.lineTo(28, 38); g.quadraticCurveTo(40, 34, 46, 0); g.quadraticCurveTo(0, 18, -46, 0); g.closePath(); g.fillStyle = "#d6a15c"; g.fill(); g.strokeStyle = "#94632c"; g.lineWidth = 2.5; g.stroke(); g.lineWidth = 1.5; [-26, -9, 9, 26].forEach(function (a) { g.beginPath(); g.moveTo(a, 9); g.lineTo(a * 0.72, 37); g.stroke(); }); g.beginPath(); g.moveTo(-42, 13); g.quadraticCurveTo(0, 32, 42, 13); g.moveTo(-36, 25); g.quadraticCurveTo(0, 42, 36, 25); g.stroke(); if (ban) { g.globalAlpha = Math.min(1, ban); phan(0, -8); } g.restore(); hu.ve();
        },
        cham: function (a) { toi = Math.max(40, Math.min(W - 40, a)); },
        phim: function (t) { var c = Math.round((toi - 45) / 90); if (t === "trai") toi = 45 + Math.max(0, c - 1) * 90; if (t === "phai") toi = 45 + Math.min(3, c + 1) * 90; },
        thu: function () { return { roi: roi, nay: nay, lo: lo, x: x, RO: RO, GA: GA }; } };
    } });
  };
  function gaMai(x, y, mau, h, ran, phan1) {
    var v = "#6b4a34"; g.save(); g.translate(x, y); g.scale(h, 1); g.lineWidth = 2; g.strokeStyle = "#e08a1e"; [-6, 6].forEach(function (a) { g.beginPath(); g.moveTo(a, -6); g.lineTo(a, 2); g.lineTo(a + 5, 3); g.stroke(); });
    g.strokeStyle = v; g.fillStyle = mau; g.beginPath(); g.moveTo(-14, -22); g.quadraticCurveTo(-36, -30, -31, -46); g.quadraticCurveTo(-22, -40, -10, -34); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(-1, -20, 24, ran ? 14 : 16, -0.1, 0, 2 * PI); g.fill(); g.stroke(); tronTo(17, -34, 11, mau, v); g.beginPath(); g.ellipse(14, -26, 9, 9, 0, 0, 2 * PI); g.fillStyle = mau; g.fill();
    [[11, -45], [17, -47], [22, -44]].forEach(function (q) { tronTo(q[0], q[1], 4, "#e0453a"); }); g.beginPath(); g.moveTo(27, -36); g.lineTo(36, -32); g.lineTo(27, -29); g.closePath(); g.fillStyle = "#ffb020"; g.fill(); tronTo(26, -26, 3.2, "#e0453a");
    if (ran) { g.strokeStyle = "#2b1d14"; g.lineWidth = 2; g.beginPath(); g.moveTo(17, -38); g.lineTo(22, -35); g.lineTo(17, -33); g.stroke(); } else tronTo(20, -36, 2.4, "#2b1d14");
    g.beginPath(); g.ellipse(-5, -19, 12, 8, 0.25, 0, 2 * PI); g.fillStyle = "rgba(80,40,10,.18)"; g.fill(); if (phan1) chu("💨", -34, -14, 24, 20, 14); g.restore();
  }
  function phan(x, y) { [[0, 9, 19, 9], [0, -1, 14, 8], [1, -10, 8, 7]].forEach(function (q) { g.beginPath(); g.ellipse(x + q[0], y + q[1], q[2], q[3], 0, 0, 2 * PI); g.fillStyle = "#8a5a2b"; g.fill(); g.strokeStyle = "#5e3a17"; g.lineWidth = 1.5; g.stroke(); }); tronTo(x - 5, y + 1, 3.4, "#fff"); tronTo(x + 5, y + 1, 3.4, "#fff"); tronTo(x - 5, y + 2, 1.6, "#222"); tronTo(x + 5, y + 2, 1.6, "#222"); }
  function trungGa(q) {
    g.save(); g.translate(q.x, q.y); g.rotate(Math.sin(q.l + q.y / 30) * 0.1); g.beginPath(); g.moveTo(0, -38); g.bezierCurveTo(24, -38, 34, -6, 34, 6); g.bezierCurveTo(34, 26, 18, 36, 0, 36); g.bezierCurveTo(-18, 36, -34, 26, -34, 6); g.bezierCurveTo(-34, -6, -24, -38, 0, -38); g.closePath(); g.fillStyle = "#fff3dc"; g.fill(); g.strokeStyle = "#cfae7a"; g.lineWidth = 2; g.stroke(); g.beginPath(); g.ellipse(-12, -20, 5, 9, 0.5, 0, 2 * PI); g.fillStyle = "rgba(255,255,255,.9)"; g.fill(); g.restore();
    if (nh) return hinh(q.w, q.x, q.y + 4, 46); g.font = "700 18px " + PHONG; var r = Math.min(100, g.measureText(q.w.w).width + 14), tx = Math.max(r / 2 + 3, Math.min(W - r / 2 - 3, q.x)); if (r > 62) hop(tx - r / 2, q.y - 13, r, 36, 10, "#fffdf6", "#cfae7a"); chu(q.w.w, r > 62 ? tx : q.x, q.y + 5, r > 62 ? r - 8 : 60, 33, 18);
  }

  /* 🔫 súng giác hút: con vật thay nhau ló đầu ở cửa sổ mang đáp án; bắn đúng con mang đáp án đúng, giác hút dính vào mặt.
     Lâu lâu bà chủ hoặc ông chủ nhà ló ra: bắn trúng thì mất tim và bị rượt chạy rơi dép */
  C.BANG.bansung = function (tro) {
    var hoi = !!C.T.cauCat, toan = !!C.T.mon;
    mo(tro, { viec: "Bắn con vật mang đáp án đúng", cao: hoi ? 100 : 0, thap: hoi ? 320 : 0, cach: "Các con vật thay nhau ló đầu ra cửa sổ. Chạm vào con mang đáp án đúng để bắn giác hút dính vào mặt nó. Đừng bắn bà chủ, ông chủ nhà kẻo bị rượt chạy rơi dép! Bắn nhầm, hoặc để con đúng trốn mất " + (toan ? "ba" : "hai") + " lần thì mất một tim.", tao: function (tt) {
      var L = C.T.lop, cau = nguonCau(hoi, toan), SO = 10, D = hoi ? 4.2 : toan ? (L < 3 ? 3.2 : 3.4) : L < 3 ? 3 : 2.6, cho0 = hoi ? 3 : toan ? (L < 3 ? 1 : L < 8 ? 2 : 4) : 0.4, HG = (H - 86) / 2, SUNG = H - 14;
      var O = [0, 1, 2, 3, 4, 5].map(function (i) { return { x: 62 + (i % 3) * 118, y: 8 + Math.floor(i / 3) * (HG + 4), h: HG - 6 }; }), DV = ["bear", "chicken", "frog", "koala", "lion", "panda", "heo", "meo", "cho", "tho"], thu = [], tui = [], dan = [], tren = [], nay, sai, n = 0, dung = 0, lo = 0, tim = 5, cho = 0, nghi = 0, tron1 = 0, goc = 0, giat = 0, ruot = null, truoc = "", gio = 0, het = false, hu = hieuUng(); DV.slice(0, 6).forEach(function (t) { laAnh((C.T.goc || "../") + "starters/hinh/" + t + ".svg"); });
      function luot() {
        if (n >= SO) { het = true; return tt.het(lo <= 1 ? 3 : lo <= 3 ? 2 : 1, "Bắn trúng " + dung + "/" + SO + " con mang đáp án đúng"); }
        n++; var c = cau("Bắn hình của từ", C.loi("ban", "Bắn từ có nghĩa"), "Bắn đáp án đúng"); nay = c.nay; sai = c.sai; tui = []; cho = cho0; tron1 = 0; thu = [];
      }
      function lay() {
        if (!tui.length) tui = tron([nay].concat(tron(sai).slice(0, 3), n > 1 && Math.random() < 0.5 ? mot(["ba", "ong"]) : []));
        for (var i = tui.length - 1; i >= 0; i--) if (!thu.some(function (q) { return q.w === tui[i] || (q.chu && /^(ba|ong)$/.test(tui[i])); })) return tui.splice(i, 1)[0]; return null;
      }
      function doi() { thu.forEach(function (q) { q.t = Math.max(q.t, q.D); q.bo = true; }); nghi = 1.3; }
      function hong(t) { lo++; tim--; tt.sai(nay, t); if (tim <= 0) { het = true; var ketThuc = function () { tt.het(dung >= SO / 2 ? 1 : 0, "Hết tim rồi. Bắn trúng " + dung + "/" + SO + " con"); }; if (ruot) setTimeout(ketThuc, 1500); else ketThuc(); } }
      function ban(x, y) { if (het || dan.length || ruot || nghi > 0 || y > H - 74) return; goc = Math.atan2(x - W / 2, SUNG - y); giat = 0.15; C.keu("ban"); dan.push({ x: x, y: y, t: 0, D: 0.16 }); }
      function trung1(q) {
        var c = thu.find(function (c) { var o = O[c.o]; return !c.bo && !c.dinh && c.up > 0.5 && Math.abs(q.x - o.x) < 54 && q.y > o.y - 4 && q.y < o.y + o.h + 6; });
        if (!c) { tren.push({ x: q.x, y: q.y, t: 1 }); return; }
        c.dinh = 1.1; hu.no(O[c.o].x, O[c.o].y + O[c.o].h * 0.4, "#fff");
        if (c.chu) { ruot = { t: 2.6, ai: c.w }; return hong(c.w === "ba" ? "Trúng bà chủ nhà rồi! Chạy thôi, rơi cả dép!" : "Trúng ông chủ nhà rồi! Chạy thôi, rơi cả dép!"); }
        if (c.w === nay) { dung++; tt.dung(nay); doi(); } else hong((c.w.vi ? "Đó là " + ghi(c.w) : "Con này sai rồi") + ". Tìm con khác nhé");
      }
      luot();
      return { buoc: function (d) {
          hu.buoc(d); gio += d; giat = Math.max(0, giat - d); if (ruot && (ruot.t -= d) <= 0) ruot = null;
          tren.forEach(function (q) { q.t -= d; }); tren = tren.filter(function (q) { return q.t > 0; }); dan.slice().forEach(function (q) { q.t += d; if (q.t >= q.D) { dan.splice(dan.indexOf(q), 1); if (!het) trung1(q); } });
          var toc = d * tt.toc * (1 + n * 0.015), troi = false;
          thu.forEach(function (c) { if (c.dinh) { c.dinh -= d; if (c.dinh <= 0) { c.dinh = 0; c.t = Math.max(c.t, c.D); c.bo = true; } } else if (!ruot || c.bo) c.t += toc; c.up = c.t < 0.25 ? c.t * 4 : c.t < c.D ? 1 : 1 - (c.t - c.D) * 4; if (c.dinh) c.up = 1; if (c.up <= 0 && c.w === nay && !c.bo) troi = true; });
          thu = thu.filter(function (c) { return c.t < 0.25 || c.up > 0; }); if (het) return; tt.phai("❤️".repeat(tim) + " " + n + "/" + SO); if (ruot) return;
          if (troi && ++tron1 > (toan ? 2 : 1)) { hong("Nó trốn mất rồi: " + ghi(nay)); if (!het) doi(); return; }
          if (nghi > 0) { nghi -= d; if (nghi <= 0) luot(); return; }
          if ((cho -= toc) <= 0 && thu.length < (L < 3 ? 2 : 3)) { var w = lay(); if (w === null) { cho = 0.4; return; } var cu = w === "ba" || w === "ong", trong = tron([0, 1, 2, 3, 4, 5]).filter(function (i) { return !thu.some(function (c) { return c.o === i; }) && i !== truoc; }); truoc = trong[0]; var dv = tron(DV).find(function (a) { return !thu.some(function (c) { return c.dv === a; }); }); thu.push({ w: w, chu: cu, dv: dv, o: truoc, t: 0, up: 0, D: cu ? D * 0.75 : D, dinh: 0 }); cho = D * 0.22; }
        },
        ve: function () {
          nen("#f3d9a8", "#e9c07f"); g.strokeStyle = "rgba(150,95,40,.22)"; g.lineWidth = 1.5; for (var y = 0; y < H - 74; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.fillStyle = "#8fd07a"; g.fillRect(0, H - 74, W, 74); g.fillStyle = "#79bd64"; g.fillRect(0, H - 74, W, 5);
          O.forEach(function (o, i) {
            hop(o.x - 55, o.y - 3, 110, o.h + 6, 9, "#a4703f", "#7a4f27"); hop(o.x - 50, o.y + 2, 100, o.h - 4, 6, "#3b3154"); [-1, 1].forEach(function (q) { g.beginPath(); g.moveTo(o.x + q * 50, o.y + 3); g.lineTo(o.x + q * 14, o.y + 3); g.quadraticCurveTo(o.x + q * 40, o.y + 14, o.x + q * 50, o.y + 40); g.closePath(); g.fillStyle = "#e8788a"; g.fill(); }); var c = thu.find(function (c) { return c.o === i; });
            if (c) {
              g.save(); g.beginPath(); g.rect(o.x - 55, o.y + 2, 110, o.h + 2); g.clip(); var hs = nh ? 56 : 36, s = Math.min(94, o.h - hs - 2), dy = (1 - c.up) * o.h, X = o.x + (c.dinh ? Math.sin(c.dinh * 45) * 2.5 : 0), Yd = o.y + o.h + 2 - (c.chu ? 36 : hs) - s / 2 + dy + Math.sin(gio * 3 + i) * 1.5;
              if (c.chu) chuNha(c.w, X, Yd + 6, s / 82, c.dinh); else matThu(c.dv, X, Yd, s);
              if (c.dinh) giacHut(X, Yd + s * 0.06, 1, Math.sin(c.dinh * 45) * 0.25);
              if (!c.chu) { var yb = o.y + o.h - 2 - hs + dy; hop(o.x - 51, yb, 102, hs, 9, c.bo && c.w === nay ? "#8fe3b0" : "#fffdf6", "#b98a4e"); if (nh) hinh(c.w, o.x, yb + 28, 50); else chu(c.w.w, o.x, yb + 19, 92, 33, 18); }
              g.restore();
            }
          });
          tren.forEach(function (q) { g.globalAlpha = Math.min(1, q.t * 2); giacHut(q.x, q.y, 0.9, Math.sin(q.t * 30) * 0.15); g.globalAlpha = 1; });
          if (ruot) { var k = 1 - ruot.t / 2.6, xr = W + 40 - k * (W + 190), nhun = Math.abs(Math.sin(gio * 16)) * 5, r = laAnh((C.T.goc || "../") + "starters/hinh/turtle.svg"); if (r.complete && r.naturalWidth) g.drawImage(r, xr - 25, H - 62 - nhun, 50, 50);
            [0, 1].forEach(function (i) { var tk = k - 0.18 - i * 0.16; if (tk < 0) return; var xd = W + 40 - (0.18 + i * 0.16) * (W + 190) + 14, yd = H - 14 - Math.max(0, Math.sin(Math.min(1, tk * 5) * PI)) * 34; g.save(); g.translate(xd, yd); g.rotate(Math.min(1, tk * 5) * 6.3 + i); g.beginPath(); g.ellipse(0, 0, 11, 5, 0, 0, 2 * PI); g.fillStyle = "#3d8fd6"; g.fill(); g.strokeStyle = "#1f5c92"; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.moveTo(-3, -4); g.lineTo(5, 0); g.lineTo(-3, 4); g.strokeStyle = "#ffd166"; g.lineWidth = 2; g.stroke(); g.restore(); });
            g.save(); g.translate(xr + 86, H - 46 - nhun); g.strokeStyle = "#5a3a22"; g.lineWidth = 5; g.lineCap = "round"; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(s * 7, 26); g.lineTo(s * 7 + Math.sin(gio * 16) * s * 9, 40); g.stroke(); }); g.lineWidth = 4; g.beginPath(); g.moveTo(-14, 16); g.lineTo(-38, -18 + nhun); g.stroke(); g.fillStyle = "#e6b34a"; g.beginPath(); g.moveTo(-34, -14 + nhun); g.lineTo(-52, -24 + nhun); g.lineTo(-40, -36 + nhun); g.closePath(); g.fill(); g.restore(); chuNha(ruot.ai, xr + 86, H - 42 - nhun, 0.62, 0, true); }
          else {
            /* súng đồ chơi sọc màu */
            g.save(); g.translate(W / 2, SUNG); g.rotate(goc); g.translate(0, giat * 50); hop(-12, -58, 24, 58, 7, "#ff8a3d", "#a84a10"); ["#fff", "#fff", "#fff"].forEach(function (m, i) { g.fillStyle = m; g.fillRect(-11, -48 + i * 15, 22, 6); }); if (!dan.length) giacHut(0, -66, 0.8, 0); g.restore(); tronTo(W / 2, SUNG + 6, 24, "#4a7fd0", "#28508f"); tronTo(W / 2, SUNG + 2, 7, "#ffd166", "#a87500");
          }
          dan.forEach(function (q) { var k = q.t / q.D, x0 = W / 2 + Math.sin(goc) * 60, y0 = SUNG - Math.cos(goc) * 60; g.save(); g.translate(x0 + (q.x - x0) * k, y0 + (q.y - y0) * k); g.rotate(goc); giacHut(0, 0, 1.25 - k * 0.3, 0); g.restore(); }); hu.ve();
        },
        cham: function (x, y, t) { if (t === "xuong") ban(x, y); else if (!dan.length && !ruot) goc = Math.max(-1.3, Math.min(1.3, Math.atan2(x - W / 2, SUNG - y))); },
        thu: function () { return { thu: thu, nay: nay, lo: lo, O: O, ranh: !dan.length && !ruot && nghi <= 0 }; } };
    } });
  };
  /* giác hút bồn cầu: chỏm cao su đỏ, cán gỗ */
  function giacHut(x, y, k, xoay) { g.save(); g.translate(x, y); g.rotate(xoay); g.scale(k, k); hop(-3.5, 4, 7, 32, 3, "#d9a55e", "#8f6228"); g.beginPath(); g.moveTo(-15, 2); g.quadraticCurveTo(-14, -15, 0, -16); g.quadraticCurveTo(14, -15, 15, 2); g.quadraticCurveTo(8, 12, 0, 12); g.quadraticCurveTo(-8, 12, -15, 2); g.closePath(); g.fillStyle = "#d8453c"; g.fill(); g.strokeStyle = "#8c211b"; g.lineWidth = 2; g.stroke(); g.beginPath(); g.ellipse(-5, -8, 3, 5, 0.6, 0, 2 * PI); g.fillStyle = "rgba(255,255,255,.5)"; g.fill(); g.restore(); }
  function matThu(k, x, y, s) {
    var i = anh[(C.T.goc || "../") + "starters/hinh/" + k + ".svg"]; if (i) { if (i.complete && i.naturalWidth) g.drawImage(i, x - s / 2, y - s / 2, s, s); return; }
    var M = { heo: ["#ffb3c4", "#d9748f"], meo: ["#f6b04a", "#a8691a"], cho: ["#d9a066", "#87552a"], tho: ["#f4f1f5", "#a79fb0"] }[k], e = function (a, b, rx, ry, m, xo) { g.beginPath(); g.ellipse(a, b, rx, ry, xo || 0, 0, 2 * PI); g.fillStyle = m; g.fill(); g.strokeStyle = M[1]; g.lineWidth = 2; g.stroke(); }; g.save(); g.translate(x, y); g.scale(s / 82, s / 82);
    [-1, 1].forEach(function (q) { if (k === "tho") { e(q * 14, -30, 8, 22, M[0], q * 0.15); e(q * 14, -28, 3, 14, "#ffb3c4", q * 0.15); } else if (k === "cho") e(q * 33, -2, 10, 22, M[1], q * -0.25); else { g.beginPath(); g.moveTo(q * 10, -28); g.lineTo(q * 34, -38); g.lineTo(q * 34, -8); g.closePath(); g.fillStyle = M[0]; g.fill(); g.strokeStyle = M[1]; g.lineWidth = 2; g.stroke(); } });
    e(0, 6, 34, 30, M[0]); [-1, 1].forEach(function (q) { tronTo(q * 13, -2, 4.5, "#2b1d14"); tronTo(q * 13 + 1.5, -3.5, 1.5, "#fff"); }); if (k === "heo") { e(0, 13, 13, 9, "#f794ad"); tronTo(-5, 13, 2.4, "#a84b64"); tronTo(5, 13, 2.4, "#a84b64"); } else { e(0, 17, 14, 10, "#fff8ee"); tronTo(0, 11, 4.5, k === "tho" ? "#ff8fa9" : "#3a2618"); g.strokeStyle = M[1]; g.lineWidth = 1.5; if (k !== "cho") [-1, 1].forEach(function (q) { [0, 6].forEach(function (d) { g.beginPath(); g.moveTo(q * 16, 14 + d); g.lineTo(q * 38, 11 + d * 1.6); g.stroke(); }); }); }
    g.beginPath(); g.arc(0, 24, 6, 0.2, PI - 0.2); g.strokeStyle = "#5a2f3b"; g.lineWidth = 2; g.stroke(); g.restore();
  }
  /* bà chủ tròn trịa cuốn lô tóc, ông chủ gầy đeo kính; gian = đang giận */
  function chuNha(ai, x, y, k, dau, gian) {
    var e = function (a, b, rx, ry, m, v) { g.beginPath(); g.ellipse(a, b, rx, ry, 0, 0, 2 * PI); g.fillStyle = m; g.fill(); if (v) { g.strokeStyle = v; g.lineWidth = 2; g.stroke(); } }; gian = gian || dau; g.save(); g.translate(x, y); g.scale(k, k);
    if (ai === "ba") { e(0, 48, 44, 26, "#b35fc0", "#7a3787"); [[-24, -24], [0, -35], [24, -24], [-36, -4], [36, -4]].forEach(function (q) { e(q[0], q[1], 11, 9, "#ff8ab8", "#b8447a"); }); e(0, 0, 35, 31, "#ffdcc2", "#c08a68"); [-1, 1].forEach(function (s) { e(s * 21, 10, 7, 5, "#ffb0a0"); tronTo(s * 35, 12, 4, "#ffd166", "#a87500"); }); }
    else { e(0, 48, 20, 26, "#5b8f6a", "#32573d"); e(-21, 2, 5, 8, "#f2cfae", "#b08560"); e(21, 2, 5, 8, "#f2cfae", "#b08560"); e(0, 2, 20, 36, "#f7d8ba", "#b08560"); [-1, 1].forEach(function (s) { g.beginPath(); g.ellipse(s * 19, -16, 4, 8, s * 0.3, 0, 2 * PI); g.fillStyle = "#c9c9cf"; g.fill(); }); }
    [-1, 1].forEach(function (s) { var a = s * (ai === "ba" ? 13 : 9); tronTo(a, -3, ai === "ba" ? 4.2 : 3.5, "#2b1d14"); if (ai === "ong") { g.beginPath(); g.arc(a, -3, 7.5, 0, 2 * PI); g.strokeStyle = "#444"; g.lineWidth = 2; g.stroke(); } g.beginPath(); g.moveTo(a - s * 6, gian ? -10 : -14); g.lineTo(a + s * 7, gian ? -17 : -13); g.strokeStyle = "#6b4a34"; g.lineWidth = 3; g.stroke(); });
    if (ai === "ong") { g.beginPath(); g.moveTo(-10, 17); g.quadraticCurveTo(0, 10, 10, 17); g.strokeStyle = "#9a9aa2"; g.lineWidth = 4; g.stroke(); } if (gian) e(0, ai === "ba" ? 19 : 25, 8, 6, "#8f2f35"); else { g.beginPath(); g.arc(0, ai === "ba" ? 13 : 20, 7, 0.2, PI - 0.2); g.strokeStyle = "#b8444a"; g.lineWidth = 2.5; g.stroke(); } g.restore();
  }

  /* 🦈 cá mập gõ chữ: cá mập mang từ bơi tới, gõ đủ chữ thì hạ được. o.go nhận phím từ bàn phím thật, phím trên màn hình gửi qua phim("k:a") */
  /* Toán: chỉ gõ chữ số, dấu trừ, dấu phẩy; ký hiệu và đơn vị còn lại hiện sẵn */
  C.goSo = function (w) { var k = (w.w.replace(/-/g, "−").match(/[−\d,]/g) || []).join(""); return /\d/.test(k) && k.length < 9 && !/\/x|cos² x/.test(w.w) ? k : ""; };
  C.BANG.camap = function (tro) {
    var so = !!C.T.mon, phimH = (so ? (C.T.lop < 5 ? ["12345", "67890"] : ["12345−", "67890,"]) : ["qwertyuiop", "asdfghjkl", "zxcvbnm"]).map(function (h) { return "<div>" + h.split("").map(function (c) { return '<button data-p="k:' + c + '">' + c + "</button>"; }).join("") + "</div>"; }).join("");
    var kt = function (w) { return so ? C.goSo(w) : w.ch; };
    mo(tro, { viec: so ? "Gõ đáp án để hạ cá mập" : "Gõ đúng từ để hạ cá mập", cach: "Cá mập mang " + (so ? "đề toán" : "từ") + " bơi về phía rùa. Gõ xong trước khi cá tới phao thì cá chìm. Để cá tới phao thì mất một tim. Chạm vào con cá nào để gõ con đó trước. Gõ trượt hai lần thì có gợi ý.",
      chon: so ? null : { ten: "Kiểu gõ", khoa: "cago", ds: ["Nhìn từ", "Nhìn nghĩa (khó)"] }, cao: so ? 111 : 162, thap: 270, nut: '<div class="phimgo">' + phimH + "</div>", tao: function (tt) {
      var L = C.T.lop, be = L < 3, nho2 = so || C.p().cago === 1, SO = be || so ? 10 : L < 6 ? 12 : 15, LAN = 4, TREN = 38, CL = (H - TREN) / LAN, PHAO = 74, ca = [], hang = [], ds, ra = 0, ha = 0, lo = 0, tim = 3, cho = 0, dich = null, tren = null, rua = H / 2, dan = [], het = false, hu = hieuUng(), song = 0, lac = 0;
      nh = false; var loc = function (d, t) { return function (w) { var k = kt(w); return k.length > (so ? 0 : 1) && k.length <= d && (so || w.w.length <= t) && (so || L > 5 || w.h); }; };
      ds = C.bo(SO, loc(be ? 7 : 10, 12)); if (!so && ds.length < 6) ds = C.bo(SO, loc(14, 18)); C.luu(); ds.forEach(function (w) { if (w.h) laAnh(w.h); });
      var toi = function () { return dich || ca.filter(function (c) { return !c.chim; }).sort(function (a, b) { return a.x - b.x; })[0] || null; };
      function hien() { var c = toi(); if (c === tren) return; tren = c; if (c) $("cau2").innerHTML = (c.w.h && L < 6 ? C.hinh(c.w) : "") + "<b>" + esc(c.w.vi) + "</b>"; }
      function tha() {
        if (!hang.length) hang = tron(ds.filter(function (w) { return !ca.some(function (c) { return c.w === w; }); })); var w = hang.pop(), l = tron([0, 1, 2, 3]).find(function (i) { return !ca.some(function (c) { return c.l === i && !c.chim; }); });
        ra++; ca.push({ w: w, k: kt(w), i: 0, truot: 0, l: l, y: TREN + CL * (l + 0.5), x: W, t: ((so ? (be ? 13 : L < 6 ? 17 : L < 8 ? 20 : 26) : be ? 15 : 13) + kt(w).length * (so ? 1.1 : be ? 1.4 : 1.6)) / tt.toc, p: Math.random() * 6 });
      }
      function go(c) {
        if (het) return; c = c.toLowerCase(); if (so) c = c === "-" ? "−" : c === "." ? "," : c; if (!(so ? /[−\d,]/ : /[a-z]/).test(c)) return;
        var con = ca.filter(function (x) { return !x.chim && x.x < W - 20; }).sort(function (a, b) { return a.x - b.x; }), d = dich || (nho2 ? con[0] : con.find(function (x) { return x.k[0] === c; })), g1 = d || con[0]; if (!g1) return;
        if (!d || d.k[d.i] !== c) { g1.truot++; lac = 0.3; C.keu("lat"); return; }
        dich = d; d.i++; d.truot = 0; dan.push({ x: 40, y: rua, c: d }); hien();
        if (d.i === d.k.length) { d.chim = 0.01; dich = null; ha++; tt.dung(d.w); hu.no(d.x + 60, d.y, "#ffd166"); hien(); xet(); } else C.keu("ban");
      }
      function xet() { if (!het && ra >= SO && !ca.some(function (c) { return !c.chim; })) { het = true; tt.het(lo === 0 ? 3 : lo === 1 ? 2 : 1, "Hạ " + ha + "/" + SO + " cá mập"); } }
      tha(); hien();
      return { go: go, buoc: function (d) {
          hu.buoc(d); song += d; lac = Math.max(0, lac - d); dan = dan.filter(function (q) { var tx = q.c.x + 20, dx = tx - q.x, dy = q.c.y - q.y, r = Math.hypot(dx, dy); if (r < 700 * d + 8) return false; q.x += dx / r * 700 * d; q.y += dy / r * 700 * d; return true; });
          ca.forEach(function (c) { if (c.chim) c.chim += d; }); ca = ca.filter(function (c) { return c.chim < 1.1 || !c.chim; });
          if (het) return; tt.phai("❤️".repeat(tim) + " " + Math.min(ha + lo + 1, SO) + "/" + SO);
          ca.slice().forEach(function (c) {
            if (c.chim || het) return; c.x -= (c.x > W - 128 ? 190 : (W - 128 - PHAO) / c.t) * d;
            if (c.x <= PHAO) { lo++; tim--; if (dich === c) dich = null; ca.splice(ca.indexOf(c), 1); hu.no(PHAO, c.y, "#ff8f85"); tt.sai(c.w, "Cá mập tới rồi: " + ghi(c.w)); if (tim <= 0) { het = true; return tt.het(ha >= SO / 2 ? 1 : 0, "Hạ được " + ha + "/" + SO + " cá mập"); } hien(); xet(); }
          });
          if (het) return; cho -= d; var con = ca.filter(function (c) { return !c.chim; }), nhieu = ha + lo < 3 ? 1 : be || so || ha + lo < 9 ? 2 : 3;
          if (ra < SO && con.length < nhieu && (cho <= 0 || !con.length)) { tha(); cho = (so ? 9 : be ? 6 : 6.5) / tt.toc; } hien();
          var t = toi(); rua += ((t ? t.y : H / 2) - rua) * Math.min(1, d * 5);
        },
        ve: function () {
          nen("#8fdcf5", "#1f7fb8"); g.fillStyle = "rgba(255,255,255,.16)"; for (var i = 0; i < 12; i++) { g.beginPath(); g.ellipse((i * 97 + 400 - song * 9 * (1 + i % 3)) % (W + 80) + (((i * 97 + 400 - song * 9 * (1 + i % 3)) % (W + 80)) < -40 ? W + 80 : 0), TREN + 16 + i * (H - TREN - 20) / 12, 26, 3, 0, 0, 2 * PI); g.fill(); }
          for (i = 0; i < 9; i++) tronTo(PHAO - 8, TREN + 12 + i * (H - TREN - 12) / 8.6 + Math.sin(song * 2 + i) * 2, 7, i % 2 ? "#fff" : "#ff6b5e", "#9c3b33");
          var r = laAnh((C.T.goc || "../") + "starters/hinh/turtle.svg"); g.save(); g.translate(32, rua + Math.sin(song * 3) * 2); hop(-28, 14, 54, 10, 5, "#b9824e", "#7a5230"); if (r.complete && r.naturalWidth) { g.scale(-1, 1); g.drawImage(r, -24, -30, 50, 50); } g.restore();
          var t = toi();
          ca.forEach(function (c) {
            var y = c.y + Math.sin(song * 2.4 + c.p) * 3, o = c === t && !c.chim, m = o ? "#5d7fa3" : "#7391ad", v = "#34506c", f = Math.sin(song * 7 + c.p) * 5; g.save(); g.translate(c.x, y); if (c.chim) { g.globalAlpha = Math.max(0, 1 - c.chim); g.translate(0, c.chim * 26); g.translate(60, 0); g.rotate(c.chim * 0.9); g.scale(1, -1); g.translate(-60, 0); }
            g.lineWidth = 2; g.strokeStyle = v; g.fillStyle = m;
            g.beginPath(); g.moveTo(104, 0); g.lineTo(130, -20 + f); g.lineTo(121, 0); g.lineTo(130, 17 + f); g.closePath(); g.fill(); g.stroke();
            g.beginPath(); g.moveTo(52, -17); g.quadraticCurveTo(64, -29, 80, -31); g.quadraticCurveTo(76, -20, 84, -13); g.closePath(); g.fill(); g.stroke();
            g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(30, -25, 66, -21); g.quadraticCurveTo(100, -17, 112, 0); g.quadraticCurveTo(90, 23, 50, 23); g.quadraticCurveTo(18, 23, 0, 2); g.closePath(); g.fill(); g.stroke();
            g.beginPath(); g.moveTo(5, 7); g.lineTo(21, 9); g.lineTo(17, 17); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 1.2; g.stroke();
            if (c.chim) chu("×", 20, -5, 20, 20, 18, "#17304a"); else { tronTo(20, -6, 4.5, "#fff"); tronTo(19, -6, 2.4, "#17304a"); }
            if (!c.chim) { hop(28, -14, 82, 30, 9, o ? "#fff3c4" : "rgba(255,255,255,.93)", o ? "#f5a800" : ""); if (!nho2) chu(c.w.w, 69, 2, 78, 28, 17); else if (c.w.h && L < 6 && !so) hinh(c.w, 69, 1, 28); else chu(c.w.vi, 69, 2, 78, 28, 16); }
            g.restore();
          });
          dan.forEach(function (q) { tronTo(q.x, q.y, 6, "#a4703f", "#4e3218"); }); hu.ve();
          /* dòng chữ đang gõ */
          g.fillStyle = "#12324a"; g.fillRect(0, 0, W, TREN - 4); if (t) {
            var hienW = so ? t.w.w.replace(/-/g, "−") : t.w.w.replace(/[^a-z]/gi, "").length === t.k.length ? t.w.w : t.k, n = hienW.length, b = Math.min(24, (W - 24) / n), x = W / 2 - (n - 1) * b / 2 + (lac ? Math.sin(lac * 50) * 4 : 0), j = 0;
            hienW.split("").forEach(function (h, i) { var la = (so ? /[−\d,]/ : /[a-z]/i).test(h), k = la ? j++ : -1, s = !la || k < t.i || !nho2 || (k === t.i && t.truot >= 2) || (be && k === 0) ? h : "_"; g.font = "700 " + Math.min(23, b * 1.35) + "px " + PHONG; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = k >= 0 && k < t.i ? "#7ee2a8" : k === t.i ? "#ffd166" : "#e8f4ff"; g.fillText(s, x + i * b, TREN / 2 - 1); if (k === t.i) g.fillRect(x + i * b - b * 0.4, TREN - 9, b * 0.8, 3); });
          }
        },
        cham: function (a, b, t) { if (t !== "xuong") return; var c = ca.find(function (c) { return !c.chim && a > c.x - 10 && a < c.x + 132 && Math.abs(b - c.y) < CL / 2; }); if (c && c !== dich) { if (dich) dich.i = 0; dich = c; hien(); } },
        phim: function (t) { if (t.indexOf("k:") === 0) go(t.slice(2)); },
        thu: function () { return { ca: ca, toi: toi(), lo: lo, ds: ds, go: go, ra: ra }; } };
    } });
  };

  /* 🐍 rắn ăn chữ: ăn lần lượt các chữ cái để ghép thành từ; đi xuyên được qua mép sân */
  C.BANG.ran = function (tro) {
    mo(tro, { viec: "Cho rắn ăn chữ để ghép thành từ", cach: "Vuốt trên sân hoặc bấm mũi tên để rẽ. Ăn các chữ theo đúng thứ tự. Ăn sai chữ hoặc cắn vào mình thì mất một tim. Rắn đi xuyên được qua mép sân.",
      nut: '<div class="nut2"><button data-p="trai" aria-label="Trái">◀</button><button data-p="len" aria-label="Lên">▲</button><button data-p="xuong" aria-label="Xuống">▼</button><button data-p="phai" aria-label="Phải">▶</button></div>', tao: function (tt) {
      var L = C.T.lop, CO = 11, S = W / CO, HA = Math.floor(H / S), dy = (H - HA * S) / 2, SO = L < 3 ? 3 : 4, ds, than, huong = [1, 0], cho = [], dem = 0, vt = 0, an = 0, tim = 3, lo = 0, chuCai = [], w, x0, y0, het = false, nhay = 0;
      nh = false; ds = C.bo(SO, function (z) { return (L > 5 || z.h) && z.ch.length > 2 && z.ch.length <= (L < 3 ? 6 : 9) && !/\s/.test(z.w); }); if (ds.length < SO) ds = ds.concat(C.bo(SO, function (z) { return z.ch.length > 2 && z.ch.length <= 12 && ds.indexOf(z) < 0; })).slice(0, SO); C.luu(); ds.forEach(function (z) { if (z.h) laAnh(z.h); });
      than = [[4, 5], [3, 5], [2, 5]];
      var trong = function () { for (var i = 0; i < 300; i++) { var a = [Math.floor(Math.random() * CO), Math.floor(Math.random() * HA)]; if (than.concat(chuCai.map(function (c) { return c.o; })).every(function (b) { return b[0] !== a[0] || b[1] !== a[1]; }) && Math.abs(a[0] - than[0][0]) + Math.abs(a[1] - than[0][1]) > 2) return a; } return [0, 0]; };
      function rai() { chuCai = []; var c = w.ch[an], co = [c], n = L < 3 ? 2 : 3; while (co.length < n + 1) { var k = Math.random() < 0.5 ? mot(w.ch.split("")) : "abcdefghiklmnoprstuvwy"[Math.floor(Math.random() * 22)]; if (co.indexOf(k) < 0) co.push(k); else if (Math.random() < 0.3) { k = "aeiourstln"[Math.floor(Math.random() * 10)]; if (co.indexOf(k) < 0) co.push(k); } } co.forEach(function (k) { chuCai.push({ c: k, o: trong() }); }); }
      function hoi() { $("cau2").innerHTML = (w.h && L < 6 ? C.hinh(w) : "") + "<b>" + esc(w.vi) + '</b><span class="oran">' + w.ch.split("").map(function (c, i) { return '<i class="' + (i < an ? "co" : "") + '">' + (i < an || L < 3 || i === 0 ? c : "_") + "</i>"; }).join("") + "</span>"; }
      function tuMoi() { if (vt >= ds.length) { het = true; return tt.het(lo === 0 ? 3 : 2, "Ghép xong " + ds.length + " từ, còn " + tim + " tim"); } w = ds[vt]; an = 0; than = than.slice(0, 3); rai(); hoi(); if (L < 6) C.doc(w.w); }
      function mat(t) { tim--; lo++; nhay = 1; tt.sai(w, t); if (tim <= 0) { het = true; tt.het(vt >= 2 ? 1 : 0, "Hết tim. Ghép được " + vt + "/" + ds.length + " từ"); } }
      function di() {
        if (cho.length) huong = cho.shift(); var h = [(than[0][0] + huong[0] + CO) % CO, (than[0][1] + huong[1] + HA) % HA], j = than.slice(0, -1).findIndex(function (b) { return b[0] === h[0] && b[1] === h[1]; });
        if (j > 0) { than = than.slice(0, 3); return mat("Rắn cắn vào mình rồi, đi vòng rộng hơn nhé"); }
        than.unshift(h); var i = chuCai.findIndex(function (c) { return c.o[0] === h[0] && c.o[1] === h[1]; }); if (i < 0) { than.pop(); return; }
        var c = chuCai[i].c; if (c === w.ch[an]) { an++; C.keu("lat"); hoi(); if (an === w.ch.length) { tt.dung(w); vt++; tuMoi(); } else rai(); } else { than.pop(); chuCai.splice(i, 1); mat("Chữ cần ăn là “" + w.ch[an] + "”"); }
      }
      var re = function (h) { var c = cho[cho.length - 1] || huong; if (cho.length < 2 && c[0] * h[0] + c[1] * h[1] === 0) cho.push(h); };
      tuMoi();
      return { buoc: function (d) { nhay = Math.max(0, nhay - d); if (het) return; tt.phai("❤️❤️❤️".slice(0, tim * 2) + " " + Math.min(vt + 1, ds.length) + "/" + ds.length); dem += d * 3.4 * tt.toc; if (dem >= 1) { dem--; di(); } },
        ve: function () {
          nen("#dff5c8", "#c5e8a6"); g.fillStyle = "rgba(90,150,60,.12)"; for (var r = 0; r < HA; r++) for (var c = r % 2; c < CO; c += 2) g.fillRect(c * S, dy + r * S, S, S);
          var o = function (b) { return [(b[0] + 0.5) * S, dy + (b[1] + 0.5) * S]; };
          chuCai.forEach(function (k) { var p = o(k.o); tronTo(p[0], p[1], S * 0.46, "#ffc531", "#b97e00"); chu(k.c, p[0], p[1] + 1, S, S, 22); });
          than.slice().reverse().forEach(function (b, i) { var p = o(b), t = than.length - 1 - i; hop(p[0] - S * 0.45, p[1] - S * 0.45, S * 0.9, S * 0.9, t ? 9 : 14, nhay && Math.floor(nhay * 8) % 2 ? "#ff8f85" : t ? (t % 2 ? "#3d9b57" : "#4fb56b") : "#2a7a41"); if (!t) { var n = [-huong[1], huong[0]]; [-1, 1].forEach(function (q) { var x = p[0] + huong[0] * 5 + n[0] * q * 7, y = p[1] + huong[1] * 5 + n[1] * q * 7; tronTo(x, y, 4.5, "#fff"); tronTo(x + huong[0], y + huong[1], 2.2, "#17304a"); }); } else if (t <= an) chu(w.ch[t - 1], p[0], p[1] + 1, S, S, 17, "#fff"); });
        },
        cham: function (x, y, t) { if (t === "xuong") { x0 = x; y0 = y; } else if (x0 !== undefined && Math.max(Math.abs(x - x0), Math.abs(y - y0)) > 22) { re(Math.abs(x - x0) > Math.abs(y - y0) ? [Math.sign(x - x0), 0] : [0, Math.sign(y - y0)]); x0 = x; y0 = y; } if (t === "len") x0 = undefined; },
        phim: function (t) { var h = { trai: [-1, 0], phai: [1, 0], len: [0, -1], xuong: [0, 1] }[t]; if (h) re(h); },
        thu: function () { return { than: than, chu: chuCai, can: w.ch[an], CO: CO, HA: HA, huong: huong, tim: tim, vt: vt, w: w, lo: lo }; } };
    } });
  };
})(window.CHOI);

/* Khuôn chung của mảng Toán (toan/lop-N): viết công thức, vẽ hình, vẽ câu hỏi, trang thẻ ghi nhớ và phiếu 10 câu.
   Trò chơi (choi-toan.js) cũng dùng lại phần câu hỏi ở đây.
   Mỗi lớp có muc-luc.js đặt window.TOAN_LOP = {lop, chuong: [{bt, ten, phu, san: true nếu đã soạn}]};
   mỗi chương có cN.js gọi TOAN.chuong(N, {
     bai: ["tên bài", …],
     the: [{b: số thứ tự bài (từ 0), ten, ghi: HTML, hinh, vd: [HTML]}],
     dang: [{id, b, kho: true nếu là câu khó (chỉ ra làm câu bất ngờ trong trò chơi), tao: hàm trả về một câu với số mới}],
     cap: hàm trả về [[kết quả, đề ngắn, loại (để đáp án sai cùng loại)]] cho các trò bắn trứng, nối cặp… (chữ thường, không HTML) })
   Một câu: {k: kiểu, viec: lời dặn, de: HTML, hinh, dap, giai: HTML}
     k "chon": thêm nhieu: [3 đáp án sai]; giu: true thì không xáo thứ tự (truyền ds = đủ các lựa chọn)
     k "so"  : bé tự bấm số; dap là chuỗi, vd "15", "-3", "2,5"
     k "ds"  : dap là true/false
     k "ds4" : y: [[HTML, true/false], … 4 ý]
     k "xep" : ds: các số theo thứ tự đúng
     k "buoc": buoc: [HTML từng dòng], dap: dòng sai (từ 0) */
window.TOAN = (function () {
  var A = { CH: {} };
  var esc = A.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ng = A.ng = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };          /* số nguyên ngẫu nhiên từ a đến b */
  var mot = A.mot = function (a) { return a[ng(0, a.length - 1)]; };
  var tron = A.tron = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = ng(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* số khác 0 trong khoảng */
  A.nk = function (a, b) { var n; do { n = ng(a, b); } while (!n); return n; };
  A.so = function (n) { return String(n).replace("-", "−").replace(".", ",").replace(/^(−?)(\d{4,})/, function (_, d, s) { return d + s.replace(/\B(?=(\d{3})+$)/g, "\u00a0"); }); };   /* 12 345,6 */
  A.ng1 = function (n) { return n < 0 ? "(" + A.so(n) + ")" : A.so(n); };                              /* số âm thì đóng ngoặc */
  /* 3 đáp án sai: lấy lần lượt các ứng viên khác nhau và khác đáp án */
  A.sai = function (dap, ds, n) { var r = []; ds.forEach(function (x) { x = String(x); if (r.length < (n || 3) && x !== String(dap) && r.indexOf(x) < 0) r.push(x); }); return r; };

  /* ---- công thức: chữ trong $…$; \f{tử}{mẫu}, \r{căn}, \lim{dưới}, \bar{gạch trên}, \vec{vectơ}, ^ mũ, _ chỉ số ---- */
  var HAM = ["sin", "cos", "tan", "cot", "ln", "log", "max", "min"];
  function nhom(s, i) {   /* đọc {…} hoặc một ký tự; trả về [bên trong, vị trí sau] */
    if (s[i] !== "{") return [s[i], i + 1];
    var d = 1, j = i + 1; while (d && j < s.length) { if (s[j] === "{") d++; if (s[j] === "}") d--; j++; }
    return [s.slice(i + 1, j - 1), j];
  }
  function tex(s) {
    var r = "", i = 0, g, h, m;
    while (i < s.length) {
      var c = s[i];
      if (c === "\\") {
        m = /^\\([a-z]+)/.exec(s.slice(i)); i += m[0].length;
        if (m[1] === "f") { g = nhom(s, i); h = nhom(s, g[1]); i = h[1]; r += '<span class="ps"><span>' + tex(g[0]) + "</span><span>" + tex(h[0]) + "</span></span>"; }
        else if (m[1] === "r") { g = nhom(s, i); i = g[1]; r += '<span class="can">√<span>' + tex(g[0]) + "</span></span>"; }
        else if (m[1] === "lim") { g = nhom(s, i); i = g[1]; r += '<span class="lim"><span>lim</span><span>' + tex(g[0]) + "</span></span>"; }
        else if (m[1] === "bar" || m[1] === "vec") { g = nhom(s, i); i = g[1]; r += '<span class="' + (m[1] === "bar" ? "gtr" : "vec") + '">' + tex(g[0]) + "</span>"; }
        else throw new Error("Lệnh lạ: " + m[0]);
      }
      else if (c === "_" && s[(g = nhom(s, i + 1))[1]] === "^") { h = nhom(s, g[1] + 1); i = h[1]; r += '<span class="tds"><sup>' + tex(h[0]) + "</sup><sub>" + tex(g[0]) + "</sub></span>"; }
      else if (c === "^" || c === "_") { g = nhom(s, i + 1); i = g[1]; r += c === "^" ? "<sup>" + tex(g[0]) + "</sup>" : "<sub>" + tex(g[0]) + "</sub>"; }
      else if (/[a-zA-Z]/.test(c)) { m = /^[a-zA-Z]+/.exec(s.slice(i))[0]; i += m.length; r += HAM.indexOf(m) >= 0 ? m : "<i>" + m + "</i>"; }
      else { i++; r += { "-": "−", "*": "·", "<": "&lt;", ">": "&gt;", "'": "′", " ": "&nbsp;" }[c] || c; }
    }
    return r;
  }
  var M = A.M = function (s) { return String(s).replace(/\$([^$]+)\$/g, function (_, t) { return '<span class="ct">' + tex(t) + "</span>"; }); };
  A.chu = function (h) { var d = document.createElement("div"); d.innerHTML = String(h).replace(/<\/span><span>/g, " / "); return d.textContent.replace(/\s+/g, " ").trim(); };

  /* đa thức [hệ số bậc cao → thấp] thành chữ kiểu $…$ */
  A.dt = function (hs, x) {
    var n = hs.length - 1, r = ""; x = x || "x";
    hs.forEach(function (h, i) { if (!h) return; var b = n - i, t = Math.abs(h), s = b && t === 1 ? "" : A.so(t); r += (h < 0 ? (r ? " - " : "-") : r ? " + " : "") + s + (b ? x + (b > 1 ? "^" + b : "") : ""); });
    return r || "0";
  };
  A.tri = function (hs, x) { return hs.reduce(function (t, h) { return t * x + h; }, 0); };

  /* ---- hình ---- */
  var svg = A.svg = function (w, h, t, nhan) { return '<svg class="hv" viewBox="0 0 ' + w + " " + h + '" style="max-width:' + w * 1.25 + 'px" role="img" aria-label="' + esc(nhan || "Hình vẽ") + '">' + t + "</svg>"; };
  var chu = function (x, y, t, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + (c ? ' class="' + c + '"' : "") + ">" + t + "</text>"; };
  /* khung 10 chấm: a chấm vàng rồi b chấm xanh; gach = số chấm cuối bị gạch bớt */
  A.khung10 = function (a, b, gach) {
    var t = "", s = a + (b || 0), K = s > 10 ? 2 : 1;
    for (var k = 0; k < K; k++) for (var i = 0; i < 10; i++) {
      var x = k * 142 + (i % 5) * 26 + 2, y = Math.floor(i / 5) * 26 + 2, n = k * 10 + i;
      t += '<rect x="' + x + '" y="' + y + '" width="26" height="26" class="o1"/>';
      if (n < s) { t += '<circle cx="' + (x + 13) + '" cy="' + (y + 13) + '" r="9.5" class="' + (n < a ? "c1" : "c2") + '"/>'; if (gach && n >= s - gach) t += '<path d="M' + (x + 4) + " " + (y + 22) + "L" + (x + 22) + " " + (y + 4) + '" class="gach"/>'; }
    }
    return svg(K * 142 - 8, 56, t, gach ? "Có " + s + " chấm tròn, gạch bớt " + gach + " chấm" : b ? a + " chấm vàng và " + b + " chấm xanh" : a + " chấm tròn");
  };
  /* sơ đồ đoạn thẳng nhiều hơn, ít hơn: ten1 có a; ten2 có a + d (d âm là ít hơn) */
  A.soDo = function (ten1, a, ten2, d, dv) {
    var L = 170, g = 46, l2 = d > 0 ? L + g : L - g, x0 = 62, t = "";
    var doan = function (y, l) { return '<path d="M' + x0 + " " + y + "h" + l + "M" + x0 + " " + (y - 5) + "v10M" + (x0 + l) + " " + (y - 5) + 'v10" class="net"/>'; };
    t += '<text x="4" y="41">' + ten1 + '</text><text x="4" y="89">' + ten2 + "</text>" + doan(36, L) + doan(84, l2) + chu(x0 + L / 2, 22, a + " " + dv);
    t += '<path d="M' + (x0 + Math.min(L, l2)) + " 36V" + 84 + '" class="dut"/>' + '<text x="' + (x0 + Math.min(L, l2) + 7) + '" y="' + (d > 0 ? 72 : 60) + '" class="nho1">' + Math.abs(d) + " " + dv + "</text>" + chu(x0 + l2 / 2, 108, "? " + dv, "do1");
    return svg(320, 116, t, "Sơ đồ đoạn thẳng: " + ten1 + " có " + a + ", " + ten2 + (d > 0 ? " nhiều hơn " : " ít hơn ") + Math.abs(d));
  };
  /* trục số từ a đến b; hien = các số được ghi, diem = {số: tên điểm} */
  A.trucSo = function (a, b, hien, diem) {
    var u = 300 / (b - a), X = function (n) { return 16 + (n - a) * u; }, t = '<path d="M2 34H334M327 29l7 5-7 5" class="net"/>';
    for (var n = a; n <= b; n++) { t += '<path d="M' + X(n) + ' 29v10" class="net"/>'; if (hien.indexOf(n) >= 0) t += chu(X(n), 56, A.so(n)); if (diem && diem[n]) t += '<circle cx="' + X(n) + '" cy="34" r="5" class="dd"/>' + chu(X(n), 19, diem[n], "do1"); }
    return svg(338, 64, t, "Trục số");
  };
  /* đồ thị: f là danh sách [hàm số, lớp nét]; o = {x: [từ, đến], y: [từ, đến], dung: [tiệm cận đứng], ngang, cham: [[x, y]]} */
  A.doThi = function (f, o) {
    var W = 240, H = 220, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], X = function (x) { return +((x - x0) / (x1 - x0) * W).toFixed(1); }, Y = function (y) { return +(H - (y - y0) / (y1 - y0) * H).toFixed(1); }, t = "", i;
    for (i = Math.ceil(x0); i <= x1; i++) t += '<path d="M' + X(i) + ' 0V220" class="luoi"/>';
    for (i = Math.ceil(y0); i <= y1; i++) t += '<path d="M0 ' + Y(i) + 'H240" class="luoi"/>';
    t += '<path d="M0 ' + Y(0) + "H238M232 " + (Y(0) - 4) + "l6 4-6 4M" + X(0) + " 220V2M" + (X(0) - 4) + ' 8l4-6 4 6" class="net"/>' + chu(233, Y(0) + 17, "x", "nho1") + chu(X(0) - 9, 12, "y", "nho1") + chu(X(0) - 7, Y(0) + 14, "O", "nho1");
    for (i = Math.ceil(x0 + 0.4); i < x1 - 0.6; i++) if (i) t += chu(X(i), Y(0) + 14, A.so(i), "so1");
    for (i = Math.ceil(y0 + 0.4); i < y1 - 0.6; i++) if (i) t += '<text x="' + (X(0) + 4) + '" y="' + (Y(i) + 4) + '" class="so1">' + A.so(i) + "</text>";
    (o.dung || []).forEach(function (a) { t += '<path d="M' + X(a) + ' 0V220" class="dut"/>'; });
    if (o.ngang !== undefined) t += '<path d="M0 ' + Y(o.ngang) + 'H240" class="dut"/>';
    var d = "", ve = false, truoc;
    for (i = 0; i <= 480; i++) { var x = x0 + (x1 - x0) * i / 480, y = f(x), ngoai = !isFinite(y) || y < y0 - 3 || y > y1 + 3 || (ve && Math.abs(y - truoc) > (y1 - y0)); if (ngoai) { ve = false; continue; } d += (ve ? "L" : "M") + X(x) + " " + Y(y); ve = true; truoc = y; }
    t += '<path d="' + d + '" class="dothi"/>';
    (o.cham || []).forEach(function (p) { t += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4" class="dd"/>'; });
    return svg(W, H, t, "Đồ thị hàm số");
  };
  /* bảng biến thiên: x = các mốc; dau = dấu f' giữa các mốc; gt = giá trị tại vô cực và các mốc */
  A.bbt = function (x, dau, gt) {
    var n = x.length, c = 78, W = 58 + (n + 1) * c, X = function (i) { return 58 + c * (i + 0.5); }, t = '<path d="M1 1H' + (W - 1) + "V145H1ZM1 34H" + W + "M1 66H" + W + 'M52 1V145" class="net"/>' + chu(26, 23, "x", "ng1") + chu(26, 55, "f′(x)", "ng1") + chu(26, 111, "f(x)", "ng1"), i;
    var ds = ["−∞"].concat(x.map(A.so), ["+∞"]), cao = function (i) { return i === 0 ? dau[0] === "-" : dau[i - 1] === "+"; };
    for (i = 0; i < n + 2; i++) { t += chu(X(i) - c / 2 + (i === 0 ? 20 : i === n + 1 ? -20 : 0), 23, ds[i]); }
    var P = function (i) { return X(i) - c / 2 + (i === 0 ? 20 : i === n + 1 ? -20 : 0); };
    for (i = 0; i < n + 1; i++) {
      t += chu((P(i) + P(i + 1)) / 2, 56, dau[i] === "+" ? "+" : "−"); if (i) t += chu(P(i), 55, "0");
      var y1 = cao(i) ? 90 : 128, y2 = cao(i + 1) ? 90 : 128, a = P(i) + 19, b = P(i + 1) - 19, s = y2 > y1 ? 1 : -1;
      t += '<path d="M' + a + " " + (y1 + s * 3) + "L" + b + " " + (y2 - s * 8) + "M" + (b - 8) + " " + (y2 - s * 8 - (s > 0 ? 6 : -6)) + "L" + b + " " + (y2 - s * 8) + "l-9 " + (s > 0 ? -1 : 1) + '" class="net"/>';
    }
    for (i = 0; i < n + 2; i++) t += chu(P(i), cao(i) ? 86 : 138, typeof gt[i] === "number" ? A.so(gt[i]) : gt[i]);
    return svg(W, 146, t, "Bảng biến thiên");
  };

  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  /* ---- vẽ một câu vào ô đề và ô trả lời, gọi xong(đúng?) một lần ---- */
  var VIEC = { chon: "Chọn đáp án đúng", so: "Bấm số để trả lời", ds: "Đúng hay sai?", ds4: "Mỗi ý đúng hay sai?", xep: "Bấm lần lượt từ bé đến lớn", buoc: "Bấm vào dòng bị sai" };
  A.viec = function (q) { return q.viec || VIEC[q.k]; };
  A.ve = function (q, de, tl, xong) {
    de.innerHTML = '<div class="dt">' + M(q.de) + "</div>" + (q.hinh ? '<div class="hinhde">' + q.hinh + "</div>" : "");
    /* lớp 1, 2 chưa đọc nhanh: máy nào có giọng tiếng Việt thì thêm nút đọc đề */
    var giong = (window.TOAN_LOP || {}).lop < 3 && "speechSynthesis" in window && speechSynthesis.getVoices().filter(function (v) { return /^vi/i.test(v.lang); })[0];
    if (giong) {
      de.insertAdjacentHTML("beforeend", '<p class="giua"><button class="nghede" type="button">🔊 Nghe đề</button></p>');
      de.querySelector(".nghede").onclick = function () { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(A.chu(M(q.de)).replace(/ \+ /g, " cộng ").replace(/ − /g, " trừ ").replace(/ × /g, " nhân ").replace(/ : /g, " chia ").replace(/ = \?/, " bằng mấy").replace(/ = /g, " bằng ").replace(/ \? /, " so với ")); u.voice = giong; u.lang = giong.lang; u.rate = 0.9; speechSynthesis.speak(u); };
    }
    var het = function (ok) { tl.onclick = null; xong(ok); };
    var chon = function (dap) {
      tl.onclick = function (e) {
        var b = e.target.closest("button[data-w]"); if (!b) return; var ok = b.dataset.w === dap; if (!ok) b.classList.add("no");
        [].forEach.call(tl.querySelectorAll("button"), function (x) { if (x.dataset.w === dap) x.classList.add("ok"); }); het(ok);
      };
    };
    if (q.k === "chon") {
      var ds = q.giu ? q.ds : tron([q.dap].concat(q.nhieu)), dai = ds.some(function (x) { var t = A.chu(M(x)); return t.length > (/\$/.test(x) && !/\\f/.test(x) ? 10 : 14) || (/^[\d ]+$/.test(t) && t.length > 9); });
      tl.innerHTML = '<div class="chon' + (dai ? " mot" : ds.length === 3 ? " ba" : "") + '">' + ds.map(function (x, i) { return '<button data-w="' + i + '">' + M(x) + "</button>"; }).join("") + "</div>";
      chon(String(ds.indexOf(q.dap)));
    } else if (q.k === "ds") {
      tl.innerHTML = '<div class="chon"><button data-w="1">✔ Đúng</button><button data-w="0">✘ Sai</button></div>'; chon(q.dap ? "1" : "0");
    } else if (q.k === "buoc") {
      tl.innerHTML = '<div class="chon mot buoc">' + q.buoc.map(function (x, i) { return '<button data-w="' + i + '">' + M(x) + "</button>"; }).join("") + "</div>"; chon(String(q.dap));
    } else if (q.k === "ds4") {
      var tra = [];
      tl.innerHTML = q.y.map(function (x, i) { return '<div class="y4" data-y="' + i + '"><p>' + "abcd"[i] + ") " + M(x[0]) + '</p><button data-v="1">Đúng</button><button data-v="0">Sai</button></div>'; }).join("") + '<button class="nut" id="nop" disabled>Trả lời</button>';
      tl.onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return;
        if (b.dataset.v) { var h = b.parentNode; tra[+h.dataset.y] = b.dataset.v === "1"; [].forEach.call(h.querySelectorAll("button"), function (x) { x.classList.toggle("on", x === b); }); tl.querySelector("#nop").disabled = q.y.some(function (_, i) { return tra[i] === undefined; }); return; }
        if (b.id !== "nop" || b.disabled) return; b.remove(); var ok = true;
        q.y.forEach(function (x, i) { var h = tl.querySelectorAll(".y4")[i]; h.classList.add(tra[i] === x[1] ? "ok" : "no"); if (tra[i] !== x[1]) ok = false; }); het(ok);
      };
    } else if (q.k === "xep") {
      var m = tron(q.ds), dat = []; if (m.join() === q.ds.join()) m.reverse();
      var veXep = function () {
        tl.innerHTML = '<div class="xep o3">' + q.ds.map(function (_, k) { return '<button data-k="' + k + '" aria-label="Ô ' + (k + 1) + '"' + (dat[k] === undefined ? ' class="rong"' : "") + ">" + (dat[k] === undefined ? "" : A.so(m[dat[k]])) + "</button>"; }).join("") + '</div><div class="xep kho">' + m.map(function (x, i) { return '<button data-m="' + i + '"' + (dat.indexOf(i) >= 0 ? " disabled" : "") + ">" + A.so(x) + "</button>"; }).join("") + "</div>";
      };
      veXep();
      tl.onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return;
        if (b.dataset.m) dat.push(+b.dataset.m); else if (+b.dataset.k < dat.length) dat.splice(+b.dataset.k, 1); else return;
        veXep(); if (dat.length === m.length) { var ok = dat.every(function (d, i) { return m[d] === q.ds[i]; }); tl.querySelector(".o3").classList.add(ok ? "ok" : "no"); het(ok); }
      };
    } else {   /* so: bàn phím số trên trang, khỏi bật bàn phím điện thoại */
      var go = "", lop = (window.TOAN_LOP || {}).lop || 6;
      tl.innerHTML = '<div class="kqua"><span id="go" aria-live="polite">?</span>' + (q.dv ? "<small>" + q.dv + "</small>" : "") + '</div><div class="phimso">' + "1 2 3 4 5 6 7 8 9".split(" ").concat(lop < 6 ? [] : ["−"], ["0"], lop < 5 ? [] : [","]).map(function (x) { return '<button data-p="' + x + '">' + x + "</button>"; }).join("") + '<button data-p="xoa" aria-label="Xóa">⌫</button><button data-p="nop" class="nop">Trả lời</button></div>';
      var hien = function () { tl.querySelector("#go").textContent = go || "?"; };
      var bam = function (p) {
        if (p === "xoa") go = go.slice(0, -1); else if (p === "−") go = go[0] === "−" ? go.slice(1) : "−" + go;
        else if (p === "nop") { if (!/\d/.test(go)) return; document.removeEventListener("keydown", phim); var so = function (s) { return parseFloat(String(s).replace("−", "-").replace(",", ".")); }, ok = so(go) === so(q.dap); tl.querySelector(".kqua").classList.add(ok ? "ok" : "no"); tl.querySelector(".phimso").remove(); return het(ok); }
        else if (go.replace(/\D/g, "").length < 10 && !(p === "," && (go.indexOf(",") >= 0 || !/\d/.test(go)))) go += p;
        hien();
      };
      var phim = function (e) { if (!tl.isConnected || !tl.querySelector(".phimso")) return document.removeEventListener("keydown", phim); var p = /^\d$/.test(e.key) ? e.key : { Backspace: "xoa", Enter: "nop", "-": lop < 6 ? "" : "−", ",": lop < 5 ? "" : ",", ".": lop < 5 ? "" : "," }[e.key]; if (p) { e.preventDefault(); bam(p); } };
      document.addEventListener("keydown", phim);
      tl.onclick = function (e) { var b = e.target.closest("[data-p]"); if (b) { b.blur(); bam(b.dataset.p); } };
    }
  };
  /* đáp án bằng chữ để hiện ở lời giải */
  A.dapChu = function (q) {
    return q.k === "ds" ? (q.dap ? "Đúng" : "Sai") : q.k === "ds4" ? q.y.map(function (x, i) { return "abcd"[i] + ") " + (x[1] ? "Đúng" : "Sai"); }).join(", ") : q.k === "xep" ? q.ds.map(A.so).join("; ") : q.k === "buoc" ? "Dòng " + (q.dap + 1) : q.k === "so" ? A.so(q.dap) + (q.dv ? " " + q.dv : "") : M(q.dap);
  };

  A.chuong = function (n, nd) { A.CH[n] = nd; };
  /* nạp một chương; chương ôn tập ({gop: [số chương]}) thì ghép dạng câu và cặp trò chơi của các chương đó */
  A.nap = function (c, xong) {
    var L = TOAN_LOP, C = L.chuong[c - 1], ds = C.gop || [c], con = ds.length;
    ds.forEach(function (n) {
      var s = document.createElement("script"); s.src = "c" + n + ".js"; s.onload = function () {
        if (--con) return; if (!C.gop) return xong(A.CH[c]);
        var cap = ds.filter(function (n) { return A.CH[n].cap; });
        xong({ gop: true, bai: ds.map(function (n) { return L.chuong[n - 1].ten; }), the: [], dang: [].concat.apply([], ds.map(function (n, i) { return A.CH[n].dang.map(function (d) { return { id: n + "." + d.id, b: i, kho: d.kho, tao: d.tao }; }); })), cap: cap.length ? function () { return [].concat.apply([], cap.map(function (n) { return tron(A.CH[n].cap()).slice(0, 40); })); } : null });
      }; document.body.appendChild(s);
    });
  };
  /* tạo một câu của một dạng, tránh trùng các câu đã ra trong phiếu */
  A.tao = function (d, da) { var q, k, i = 0; do { q = d.tao(); k = q.de + (q.hinh || "") + (q.buoc || q.ds || "") + (q.y || ""); } while (da && da.indexOf(k) >= 0 && ++i < 30); if (da) da.push(k); q.d = d; return q; };

  /* ---- trang của một lớp: danh sách chương, hoặc một chương (?c=N) ---- */
  A.trang = function () {
    var L = TOAN_LOP, c = +((/[?&]c=(\d+)/.exec(location.search) || [])[1] || 0), C = L.chuong[c - 1], $ = function (id) { return document.getElementById(id); };
    var tua = function (t, p) { $("tenbai").innerHTML = t; $("phubai").innerHTML = p; };
    if (!C || !C.san) {
      tua("Toán lớp " + L.lop, "Chọn " + (L.lop < 6 ? "chủ đề" : "chương") + " muốn học"); $("lui").href = "../"; $("lui").textContent = "← Chọn lớp khác";
      $("app").innerHTML = '<div class="dsch">' + L.chuong.map(function (x, i) { var t = '<span class="ic1">' + x.bt + "</span><span><b>" + (x.gop && L.lop > 5 ? "" : (i + 1) + ". ") + x.ten + "</b><small>" + (x.san ? x.phu || (x.gop ? "Câu hỏi trộn từ các " + (L.lop < 6 ? "chủ đề" : "chương") + " đã học" : "Thẻ ghi nhớ · phiếu 10 câu · trò chơi") : "Đang soạn") + "</small></span>"; return x.san ? '<a href="?c=' + (i + 1) + '">' + t + "</a>" : "<div>" + t + "</div>"; }).join("") + "</div>";
      return;
    }
    document.title = C.ten + " – Toán lớp " + L.lop; tua(C.bt + " " + C.ten, "Toán lớp " + L.lop + " · " + (C.phu || "câu hỏi trộn nhiều " + (L.lop < 6 ? "chủ đề" : "chương")));
    A.nap(c, function (B) { mot1(L, c, B, $); });
  };
  function mot1(L, c, B, $) {
    var da, N = 10, KEY = "toan-" + L.lop + "-c" + c, bai = -1, Q, vt, dung, sai, em = L.lop < 10 ? "em" : "bạn", Em = L.lop < 10 ? "Em" : "Bạn";
    var lay = function () { try { return JSON.parse(localStorage.getItem(KEY)) || { sai: {}, lan: [] }; } catch (e) { return { sai: {}, lan: [] }; } }, luu = function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
    $("app").innerHTML = '<a class="nutchoi" href="tro-choi.html?c=' + c + '">🎮 Chơi trò chơi, tích sao</a><div class="tabs"><button id="t1" class="on">📒 Ghi nhớ</button><button id="t2">✏️ Luyện tập</button></div><section id="the"></section><section id="luyen" hidden><div class="box giua" id="dau"></div><div class="box" id="hoi" hidden></div><div class="box giua" id="cuoi" hidden></div></section>';
    $("the").innerHTML = B.bai.map(function (t, i) { return "<h2>" + t + "</h2>" + B.the.filter(function (x) { return x.b === i; }).map(function (x) { return '<div class="box np"><b>' + x.ten + "</b><p>" + M(x.ghi) + "</p>" + (x.hinh ? '<div class="hinhde">' + x.hinh + "</div>" : "") + (x.vd || []).map(function (v) { return '<p class="vd1">' + M(v) + "</p>"; }).join("") + "</div>"; }).join("") + '<p class="giua"><button class="nut phu" data-b="' + i + '">✏️ Luyện bài này</button></p>'; }).join("");
    $("the").onclick = function (e) { var b = e.target.closest("[data-b]"); if (b) { bai = +b.dataset.b; tab(2); batDau(dang()); } };
    var lam = function () { document.body.classList.toggle("danglam", !$("luyen").hidden && !$("hoi").hidden); };   /* đang làm phiếu thì thu gọn đầu trang */
    var tab = function (i) { $("the").hidden = i !== 1; $("luyen").hidden = i !== 2; $("t1").className = i === 1 ? "on" : ""; $("t2").className = i === 2 ? "on" : ""; if (i === 2 && $("hoi").hidden) moDau(); lam(); window.scrollTo(0, 0); };
    $("t1").onclick = function () { tab(1); }; $("t2").onclick = function () { tab(2); };
    if (B.gop) { $("t1").hidden = true; tab(2); }
    var dang = function () { return B.dang.filter(function (d) { return bai < 0 ? true : d.b === bai; }); };
    function moDau() {
      var s = lay(), yeu = B.dang.filter(function (d) { return s.sai[d.id] > 0; });
      $("dau").innerHTML = "<h2>Phiếu luyện " + N + " câu</h2><p>Mỗi lần bấm là một phiếu mới với số khác.<br>Câu nào sai, lát nữa " + em + " được làm một câu tương tự.</p>" +
        '<div class="locbai"><button data-b="-1">Cả ' + (L.lop < 6 ? "chủ đề" : "chương") + "</button>" + B.bai.map(function (t, i) { return '<button data-b="' + i + '">' + t + "</button>"; }).join("") + '</div><button class="nut" id="b1">Bắt đầu</button><button class="nut phu" id="b2"' + (yeu.length ? "" : " disabled") + ">Ôn dạng hay sai" + (yeu.length ? " (" + yeu.length + ")" : "") + "</button>" +
        (s.lan.length ? '<p class="chan">Các lần trước: ' + s.lan.slice(-5).map(function (l) { return l.d + ": " + l.s + "/" + N; }).join(" · ") + "</p>" : "");
      var to = function () { [].forEach.call($("dau").querySelectorAll("[data-b]"), function (b) { b.classList.toggle("on", +b.dataset.b === bai); b.setAttribute("aria-pressed", +b.dataset.b === bai); }); }; to();
      $("dau").onclick = function (e) { var b = e.target.closest("[data-b]"); if (b) { bai = +b.dataset.b; to(); } };
      $("dau").hidden = false; $("hoi").hidden = true; $("cuoi").hidden = true;
      $("b1").onclick = function () { batDau(dang()); }; $("b2").onclick = function () { batDau(yeu); };
    }
    function batDau(ds) {
      /* đi hết các dạng rồi mới lặp lại; câu khó để về cuối phiếu, nhiều nhất 2 câu */
      var th = ds.filter(function (d) { return !d.kho; }), kho = tron(ds.filter(function (d) { return d.kho; })).slice(0, 2), r = []; if (!th.length) th = ds, kho = [];
      while (r.length < N - kho.length) r = r.concat(tron(th)); da = [];
      Q = r.slice(0, N - kho.length).concat(kho).map(function (d) { return { q: A.tao(d, da) }; }); vt = 0; dung = 0; sai = {};
      $("dau").hidden = true; $("cuoi").hidden = true; $("hoi").hidden = false; lam(); ra(ds);
    }
    function ra(ds) {
      var x = Q[vt], q = x.q, lam = Q.slice(0, vt).filter(function (y) { return !y.lai; }).length;
      $("hoi").innerHTML = '<div class="dau"><span>' + (x.lai ? "🔁 Câu tương tự câu vừa sai" : "Câu " + (lam + 1) + "/" + N) + (q.d.kho ? " · ⭐ Câu khó" : "") + "</span><span>Đúng ngay: " + dung + '</span></div><div class="bar"><i style="width:' + lam / N * 100 + '%"></i></div><p class="viec">' + A.viec(q) + '</p><div id="de"></div><div id="tl"></div><div id="fb" aria-live="polite"></div>';
      A.ve(q, $("de"), $("tl"), function (ok) {
        var s = lay(), id = q.d.id;
        if (!x.lai) { if (ok) dung++; else { sai[id] = q.d; Q.push({ q: A.tao(q.d, da), lai: true }); } }
        if (ok) { if (s.sai[id] && !--s.sai[id]) delete s.sai[id]; } else { s.sai[id] = Math.min(3, (s.sai[id] || 0) + 2); if (window.ON) ON.sai("t", L.lop, ON.khoaToan(c, id)); } luu(s);
        $("fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "✔ Đúng rồi!" : "✘ Chưa đúng. Đáp án: " + A.dapChu(q)) + "</b><div class=\"giai\">" + M(q.giai) + '</div><div class="tiep"><button class="nut" id="tiep">' + (vt + 1 < Q.length ? "Tiếp ▶" : "Xem kết quả ▶") + "</button></div></div>";
        $("tiep").onclick = function () { vt++; if (vt < Q.length) { ra(ds); $("hoi").scrollIntoView({ block: "start" }); } else cuoi(ds); }; $("tiep").focus({ preventScroll: true }); $("fb").scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
    function cuoi(ds) {
      var s = lay(), d = new Date(), k = Object.keys(sai); s.lan.push({ d: d.getDate() + "/" + (d.getMonth() + 1), s: dung }); s.lan = s.lan.slice(-20); luu(s);
      var b = {}; k.forEach(function (i) { b[sai[i].b] = 1; });
      $("hoi").hidden = true; $("cuoi").hidden = false; lam();
      $("cuoi").innerHTML = '<p class="diem">' + dung + "/" + N + "</p><p>" + (dung === N ? "Tuyệt vời, đúng hết ngay lần đầu!" : dung >= 8 ? Em + " làm rất tốt!" : dung >= 5 ? "Khá rồi, luyện thêm một phiếu nữa nhé!" : "Xem lại phần Ghi nhớ rồi thử phiếu mới nhé!") + "</p>" + (k.length ? '<p class="chan">Nên xem lại</p><div class="on-lai">' + Object.keys(b).map(function (i) { return "<span>" + B.bai[i] + "</span>"; }).join("") + "</div>" : "") + '<button class="nut" id="lai">Phiếu mới</button><button class="nut phu" id="ve">Chọn bài khác</button>';
      $("lai").onclick = function () { batDau(ds); }; $("ve").onclick = moDau; window.scrollTo(0, 0);
    }
  }
  return A;
})();

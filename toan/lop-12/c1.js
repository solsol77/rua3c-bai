/* Lớp 12, chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số */
(function (A) {
  var ng = A.ng, nk = A.nk, mot = A.mot, tron = A.tron, sai = A.sai, so = A.so, dt = A.dt, tri = A.tri, abs = Math.abs;
  var VC = "∞", khoang = function (a, b) { return "(" + a + "; " + b + ")"; };
  /* hàm bậc ba có hai cực trị nguyên p < q: y' = 3k(x − p)(x − q), hệ số nguyên */
  var bac3 = function (k, m) {
    var p, q; m = m || 4; do { p = ng(-m, m - 1); q = ng(p + 1, m); } while ((q - p) % 2 || q - p > 4); k = k || mot([1, 1, -1]); var d = ng(-5, 5), f = [k, -3 * k * (p + q) / 2, 3 * k * p * q, d];
    return { k: k, p: p, q: q, f: f, df: [3 * k, -3 * k * (p + q), 3 * k * p * q], cd: k > 0 ? p : q, ct: k > 0 ? q : p };
  };
  var gdao = function (h) { return "$y' = " + dt(h.df) + "$; $y' = 0$ khi $x = " + h.p + "$ hoặc $x = " + h.q + "$.<br>"; };
  var bang = function (h) { return A.bbt([h.p, h.q], h.k > 0 ? "+-+" : "-+-", [h.k > 0 ? "−∞" : "+∞", tri(h.f, h.p), tri(h.f, h.q), h.k > 0 ? "+∞" : "−∞"]); };
  /* phân thức bậc nhất (ax + b)/(cx + d) có tiệm cận nguyên x = m, y = n, hệ số c = 1 */
  var pt = function () { var m = nk(-5, 5), n = nk(-4, 4), b; do { b = ng(-6, 6); } while (b === -m * n); return { m: m, n: n, b: b, D: -n * m - b, tu: [n, b], mau: [1, -m] }; };
  var fr = function (h) { return "\\f{" + dt(h.tu) + "}{" + dt(h.mau) + "}"; };
  var nhan = function (x0) { return x0 ? "(x" + (x0 > 0 ? " - " : " + ") + abs(x0) + ")" : "x"; };
  var ps = function (a, b) { var g = function (x, y) { return y ? g(y, x % y) : abs(x); }, d = g(a, b); a /= d; b /= d; if (b < 0) { a = -a; b = -b; } return b === 1 ? "$" + a + "$" : "$" + (a < 0 ? "-" : "") + "\\f{" + abs(a) + "}{" + b + "}$"; };
  var tien = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, " "); };

  A.chuong(1, {
    bai: ["Đơn điệu và cực trị", "Giá trị lớn nhất, nhỏ nhất", "Đường tiệm cận", "Khảo sát, nhận dạng đồ thị", "Bài toán thực tế"],
    the: [
      { b: 0, ten: "Dấu của đạo hàm", ghi: "Trên khoảng K: $f'(x) > 0$ thì hàm số đồng biến, $f'(x) < 0$ thì hàm số nghịch biến.<br>$f'(x) ≥ 0$ và chỉ bằng 0 tại hữu hạn điểm thì vẫn đồng biến.", vd: ["$y = x^3 - 3x^2$ có $y' = 3x^2 - 6x$, âm khi $0 < x < 2$ nên nghịch biến trên $(0; 2)$."] },
      { b: 0, ten: "Điểm cực trị", ghi: "$f'$ đổi dấu từ + sang − khi qua $x_0$: $x_0$ là điểm <b>cực đại</b>. Đổi từ − sang +: điểm <b>cực tiểu</b>.<br>$f'(x_0) = 0$ mà không đổi dấu thì $x_0$ không phải cực trị.", hinh: A.bbt([0, 2], "+-+", ["−∞", 0, -4, "+∞"]), vd: ["Hàm số $y = x^3 - 3x^2$: cực đại tại $x = 0$, $y = 0$; cực tiểu tại $x = 2$, $y = -4$."] },
      { b: 1, ten: "Tìm max, min trên đoạn [a; b]", ghi: "1. Tính $y'$, tìm các điểm trong khoảng $(a; b)$ có $y' = 0$ hoặc không có đạo hàm.<br>2. Tính giá trị tại các điểm đó và tại $a$, $b$.<br>3. So sánh. Số lớn nhất là max, nhỏ nhất là min.", vd: ["$y = x^3 - 3x$ trên $[0; 2]$: $y(0) = 0$, $y(1) = -2$, $y(2) = 2$. Max bằng 2, min bằng −2."] },
      { b: 1, ten: "Trên khoảng thì lập bảng biến thiên", ghi: "Khoảng không có hai đầu mút nên phải xét cả giới hạn. Hàm số có thể không có max hoặc min.", vd: ["$y = x + \\f{4}{x}$ trên $(0; +∞)$: min bằng 4 tại $x = 2$, không có max."] },
      { b: 2, ten: "Tiệm cận đứng, tiệm cận ngang", ghi: "Tiệm cận đứng $x = x_0$: ít nhất một giới hạn một bên của $y$ khi $x → x_0$ là $±∞$.<br>Tiệm cận ngang $y = y_0$: $\\lim{x→+∞} y = y_0$ hoặc $\\lim{x→-∞} y = y_0$.", vd: ["$y = \\f{ax + b}{cx + d}$: tiệm cận đứng $x = -\\f{d}{c}$, tiệm cận ngang $y = \\f{a}{c}$."] },
      { b: 2, ten: "Tiệm cận xiên", ghi: "Đường thẳng $y = ax + b$ ($a ≠ 0$) là tiệm cận xiên nếu $y - (ax + b) → 0$ khi $x → +∞$ hoặc $x → -∞$. Với phân thức, chia tử cho mẫu để tách ra.", vd: ["$y = \\f{x^2 + x + 1}{x - 1} = x + 2 + \\f{3}{x - 1}$: tiệm cận xiên $y = x + 2$."] },
      { b: 3, ten: "Đồ thị hàm bậc ba", ghi: "$a > 0$: nhánh phải đi lên. $a < 0$: nhánh phải đi xuống.<br>Tâm đối xứng là điểm có $y'' = 0$, tức $x = -\\f{b}{3a}$.", hinh: A.doThi(function (x) { return x * x * x - 3 * x; }, { x: [-3, 3], y: [-3.5, 3.5], cham: [[-1, 2], [1, -2], [0, 0]] }), vd: ["$y = x^3 - 3x$: cực trị tại $x = ±1$, tâm đối xứng là gốc O."] },
      { b: 3, ten: "Đồ thị hàm phân thức", ghi: "Tâm đối xứng là giao điểm hai tiệm cận.", hinh: A.doThi(function (x) { return (x + 1) / (x - 1); }, { x: [-4, 5], y: [-4, 5], dung: [1], ngang: 1 }), vd: ["$y = \\f{x + 1}{x - 1}$: tiệm cận $x = 1$, $y = 1$, tâm đối xứng $(1; 1)$."] },
      { b: 4, ten: "Các bước giải bài toán tối ưu", ghi: "1. Đặt ẩn $x$ và <b>điều kiện</b> của $x$.<br>2. Viết đại lượng cần tối ưu theo $x$.<br>3. Tìm max hoặc min trên miền điều kiện.<br>4. Trả lời đúng điều đề hỏi, kèm đơn vị." }
    ],
    dang: [
      { id: "dondieu", b: 0, tao: function () {
        var h = bac3(), db = Math.random() < 0.5, trong = db !== h.k > 0, giua = khoang(so(h.p), so(h.q)), trai = khoang("−" + VC, so(h.p)), phai = khoang(so(h.q), "+" + VC);
        return { k: "chon", de: "Hàm số $y = " + dt(h.f) + "$ " + (db ? "đồng" : "nghịch") + " biến trên khoảng nào?", dap: trong ? giua : mot([trai, phai]), nhieu: trong ? [trai, phai, khoang(so(h.p), "+" + VC)] : [giua, khoang(so(h.p), "+" + VC), khoang("−" + VC, so(h.q))], giai: gdao(h) + "$y'$ " + (h.k > 0 ? "âm" : "dương") + " trong khoảng " + giua + " và " + (h.k > 0 ? "dương" : "âm") + " ở hai phía ngoài." };
      } },
      { id: "cuctri", b: 0, tao: function () { var h = bac3(), cd = Math.random() < 0.5; return { k: "so", viec: "Bấm số để trả lời", de: "Hàm số $y = " + dt(h.f) + "$ đạt cực " + (cd ? "đại" : "tiểu") + " tại $x$ bằng bao nhiêu?", dap: String(cd ? h.cd : h.ct), giai: gdao(h) + "Qua $x = " + (cd ? h.cd : h.ct) + "$, $y'$ đổi dấu từ " + (cd ? "+ sang −" : "− sang +") + " nên đó là điểm cực " + (cd ? "đại" : "tiểu") + "." }; } },
      { id: "docbbt", b: 0, tao: function () { var h = bac3(), cd = Math.random() < 0.5, x = cd ? h.cd : h.ct, y = tri(h.f, x), x2 = cd ? h.ct : h.cd, y2 = tri(h.f, x2); return { k: "chon", de: "Cho bảng biến thiên. Giá trị cực " + (cd ? "đại" : "tiểu") + " của hàm số là", hinh: bang(h), dap: so(y), nhieu: sai(so(y), [y2, x, x2, y + 1, y - 1].map(so)), giai: "Hàm số đạt cực " + (cd ? "đại" : "tiểu") + " tại $x = " + x + "$ (đây là <b>điểm</b>), còn <b>giá trị</b> là $y = " + y + "$." }; } },
      { id: "demcuctri", b: 0, tao: function () {
        var x = tron([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), m = tron(mot([[1, 1, 2], [1, 2, 3], [2, 2, 1], [1, 1, 3], [2, 4, 1], [1, 2, 2]])), le = x.filter(function (_, i) { return m[i] % 2; });
        return { k: "so", de: "Hàm số $y = f(x)$ có $f'(x) = " + x.map(function (a, i) { return nhan(a) + (m[i] > 1 ? "^" + m[i] : ""); }).join("") + "$ với mọi $x ∈ ℝ$. Hàm số có bao nhiêu điểm cực trị?", dap: String(le.length), giai: "Chỉ đổi dấu qua nghiệm bội <b>lẻ</b>: " + le.map(function (a) { return "$x = " + a + "$"; }).join(", ") + ". Nghiệm bội chẵn không cho cực trị.<br>Vậy có <b>" + le.length + "</b> điểm cực trị." };
      } },
      { id: "buoccuctri", b: 0, tao: function () {
        var h = bac3(1), k = ng(0, 2), df = h.df.slice(), p = h.p, q = h.q, dung = h.p + h.q === 0; if (k === 0 && dung) k = 1;
        var b1 = k === 0 ? "$y' = " + dt([3, h.f[1], h.f[2]]) + "$" : "$y' = " + dt(df) + "$";
        if (k === 0) return { k: "buoc", de: "Bài giải tìm cực trị của $y = " + dt(h.f) + "$. Dòng nào sai?", buoc: ["Tập xác định: $ℝ$", b1, "Lập bảng xét dấu $y'$ rồi kết luận"], dap: 1, giai: "$(" + dt([h.f[1], 0, 0]) + ")' = " + dt([2 * h.f[1], 0]) + "$, bài giải quên nhân với số mũ 2.<br>Đúng là $y' = " + dt(df) + "$." };
        if (k === 1) { var s = p === 0 || q === 0 || p === -q; var pp = s ? p - 1 : -p, qq = s ? q : -q; return { k: "buoc", de: "Bài giải tìm cực trị của $y = " + dt(h.f) + "$. Dòng nào sai?", buoc: [b1, "$y' = 0$ khi $x = " + Math.min(pp, qq) + "$ hoặc $x = " + Math.max(pp, qq) + "$", "$y'$ đổi dấu khi qua hai nghiệm đó nên hàm số có hai điểm cực trị"], dap: 1, giai: "Giải $" + dt(df) + " = 0$ được $x = " + p + "$ hoặc $x = " + q + "$." }; }
        return { k: "buoc", de: "Bài giải tìm cực trị của $y = " + dt(h.f) + "$. Dòng nào sai?", buoc: [b1, "$y' = 0$ khi $x = " + p + "$ hoặc $x = " + q + "$", "$y'$ đổi dấu từ + sang − khi qua $x = " + p + "$", "Vậy hàm số đạt cực tiểu tại $x = " + p + "$"], dap: 3, giai: "Đổi dấu từ + sang − là điểm <b>cực đại</b>. Vậy cực đại tại $x = " + p + "$, cực tiểu tại $x = " + q + "$." };
      } },

      { id: "maxmin", b: 1, tao: function () {
        var h, a, b, v = 0; do { h = bac3(null, 3); a = ng(h.p - 1, h.q - 1); b = ng(a + 2, h.q + 1); } while ((!(h.p > a && h.p < b) && !(h.q > a && h.q < b)) && ++v < 200);
        var mx = Math.random() < 0.5, ds = [a, b].concat([h.p, h.q].filter(function (x) { return x > a && x < b; })).sort(function (x, y) { return x - y; }), gt = ds.map(function (x) { return tri(h.f, x); }), kq = Math[mx ? "max" : "min"].apply(0, gt);
        return { k: "so", de: "Tìm giá trị " + (mx ? "lớn" : "nhỏ") + " nhất của hàm số $y = " + dt(h.f) + "$ trên đoạn $[" + a + "; " + b + "]$.", dap: String(kq), giai: gdao(h) + ds.map(function (x, i) { return "$y(" + x + ") = " + gt[i] + "$"; }).join(", ") + ".<br>Giá trị " + (mx ? "lớn" : "nhỏ") + " nhất là <b>" + so(kq) + "</b>." };
      } },
      { id: "xcongk", b: 1, tao: function () { var k = ng(2, 9), c = ng(-6, 6); return { k: "chon", de: "Giá trị nhỏ nhất của $y = x + \\f{" + k * k + "}{x}" + (c ? (c < 0 ? " - " : " + ") + abs(c) : "") + "$ trên khoảng $(0; +∞)$ là", dap: so(2 * k + c), nhieu: sai(so(2 * k + c), [k, k * k + 1 + c, 2 * k * k + c, 2 * k - c, 2 * k + c + 1, k + c].map(so)), giai: "$y' = 1 - \\f{" + k * k + "}{x^2} = 0$ khi $x = " + k + "$ (vì $x > 0$).<br>Qua $x = " + k + "$, $y'$ đổi dấu từ − sang + nên min bằng $y(" + k + ") = " + (2 * k + c) + "$." }; } },
      { id: "ptdoan", b: 1, tao: function () {
        var h, a, b; do { h = pt(); } while (abs(h.m) > 4); if (Math.random() < 0.5) { a = h.m + 1; b = a + mot([1, 2]); } else { b = h.m - 1; a = b - mot([1, 2]); }
        var mx = Math.random() < 0.5, tang = h.D > 0, x = mx === tang ? b : a, x2 = x === a ? b : a, T = function (x) { return h.n * x + h.b; }, kq = ps(T(x), x - h.m), ds = sai(kq, [ps(T(x2), x2 - h.m), "$" + h.n + "$", ps(-T(x), x - h.m), "$" + h.m + "$", "$" + (h.n + 7) + "$", "$" + (h.n - 8) + "$"]);
        return { k: "chon", de: "Giá trị " + (mx ? "lớn" : "nhỏ") + " nhất của $y = " + fr(h) + "$ trên đoạn $[" + a + "; " + b + "]$ là", dap: kq, nhieu: ds, giai: "$y' = \\f{" + h.D + "}{" + nhan(h.m) + "^2}$ " + (tang ? "&gt; 0 nên hàm số đồng biến" : "&lt; 0 nên hàm số nghịch biến") + " trên đoạn này.<br>Vậy giá trị " + (mx ? "lớn" : "nhỏ") + " nhất đạt tại $x = " + x + "$ và bằng " + kq + "." };
      } },
      { id: "canmax", b: 1, kho: true, tao: function () { var k = ng(2, 9), c = ng(-5, 5); return { k: "so", de: "Giá trị lớn nhất của hàm số $y = \\r{" + k * k + " - x^2}" + (c ? (c < 0 ? " - " : " + ") + abs(c) : "") + "$ bằng bao nhiêu?", dap: String(k + c), giai: "Tập xác định $[-" + k + "; " + k + "]$. $y' = \\f{-x}{\\r{" + k * k + " - x^2}} = 0$ khi $x = 0$.<br>$y(0) = " + (k + c) + "$, $y(±" + k + ") = " + c + "$. Vậy max bằng <b>" + so(k + c) + "</b>." }; } },

      { id: "tcd", b: 2, tao: function () { var h = pt(), x = "$x = " + h.m + "$"; return { k: "chon", de: "Tiệm cận đứng của đồ thị hàm số $y = " + fr(h) + "$ là đường thẳng", dap: x, nhieu: sai(x, ["$x = " + -h.m + "$", "$y = " + h.n + "$", "$x = " + h.n + "$", "$y = " + h.m + "$", "$x = " + (h.m + 1) + "$"]), giai: "Mẫu bằng 0 khi $x = " + h.m + "$, lúc đó tử bằng " + so(-h.D) + ", khác 0. Vậy tiệm cận đứng là " + x + "." }; } },
      { id: "tcn", b: 2, tao: function () { var c = mot([1, 2, 3, -1, -2]), n = nk(-4, 4), a = c * n, b = nk(-7, 7), d = nk(-7, 7); if (a * d === b * c) b++; if (!b) b = 9; var y = "$y = " + n + "$"; return { k: "chon", de: "Tiệm cận ngang của đồ thị hàm số $y = \\f{" + dt([a, b]) + "}{" + dt([c, d]) + "}$ là đường thẳng", dap: y, nhieu: sai(y, ["$y = " + -n + "$", "$x = " + n + "$", "$y = " + a + "$", "$y = " + (n + 1) + "$", "$y = " + (n - 1) + "$", "$y = " + (n + 2) + "$"]), giai: "$\\lim{x→±∞} y$ bằng tỉ số hệ số của $x$: " + ps(a, 1) + " chia " + ps(c, 1) + " được <b>" + so(n) + "</b>." }; } },
      { id: "tcx", b: 2, tao: function () {
        var a = mot([1, 1, 2, -1, 3]), b = nk(-5, 5), m = nk(-4, 4), r = nk(-6, 6), y = "$y = " + dt([a, b]) + "$", tu = [a, b - a * m, r - b * m];
        return { k: "chon", de: "Tiệm cận xiên của đồ thị hàm số $y = \\f{" + dt(tu) + "}{" + dt([1, -m]) + "}$ là đường thẳng", dap: y, nhieu: sai(y, ["$y = " + dt([a, -b]) + "$", "$y = " + dt([a, b - a * m]) + "$", "$y = " + dt([-a, b]) + "$", "$y = " + dt([a, b + 1]) + "$", "$y = " + dt([a, b - 1]) + "$"]), giai: "Chia tử cho mẫu: $y = " + dt([a, b]) + (r < 0 ? " - " : " + ") + "\\f{" + abs(r) + "}{" + dt([1, -m]) + "}$. Phân số còn lại tiến về 0 khi $x → ±∞$, nên tiệm cận xiên là " + y + "." };
      } },
      { id: "demtc", b: 2, tao: function () {
        var a = nk(-5, 5), b; do { b = nk(-5, 5); } while (b === a); var rut = Math.random() < 0.5, c; do { c = nk(-6, 6); } while (c === a || c === b); if (rut) c = a;
        var mau = [1, -(a + b), a * b];
        return { k: "so", de: "Đồ thị hàm số $y = \\f{" + dt([1, -c]) + "}{" + dt(mau) + "}$ có tất cả bao nhiêu đường tiệm cận đứng và ngang?", dap: rut ? "2" : "3", giai: "Mẫu bằng 0 khi $x = " + a + "$ hoặc $x = " + b + "$.<br>" + (rut ? "Tử cũng bằng 0 tại $x = " + a + "$, rút gọn còn $y = \\f{1}{" + dt([1, -b]) + "}$ nên chỉ có một tiệm cận đứng $x = " + b + "$." : "Tử khác 0 tại hai điểm đó nên có hai tiệm cận đứng.") + "<br>Bậc tử nhỏ hơn bậc mẫu nên có tiệm cận ngang $y = 0$. Tổng cộng <b>" + (rut ? 2 : 3) + "</b>." };
      } },

      { id: "nhandang", b: 3, tao: function () {
        var h, f, x, y, v; for (v = 0; v < 400; v++) { h = bac3(null, 2); h.f[3] = ng(-3, 3); if (h.q - h.p !== 2) continue; y = [tri(h.f, h.p), tri(h.f, h.q)]; if (Math.max(abs(y[0]), abs(y[1])) <= 4) break; }
        f = h.f; x = [-4, 4]; var Q = "$y = " + dt(f) + "$", ds = sai(Q, ["$y = " + dt([-f[0], -f[1], -f[2], f[3]]) + "$", "$y = " + dt([f[0], -f[1], f[2], f[3]]) + "$", "$y = " + dt([f[0], f[1], f[2], f[3] ? -f[3] : 2]) + "$", "$y = " + dt([f[0], f[1], f[2], f[3] + 2]) + "$", "$y = " + dt([-f[0], f[1], -f[2], f[3]]) + "$", "$y = " + dt([f[0], f[1], f[2], f[3] - 1]) + "$", "$y = " + dt([f[0], f[1], f[2], f[3] - 2]) + "$"]);
        return { k: "chon", de: "Đồ thị sau là của hàm số nào?", hinh: A.doThi(function (t) { return tri(f, t); }, { x: x, y: [-5, 5], cham: [[h.p, y[0]], [h.q, y[1]]] }), dap: Q, nhieu: ds, giai: "Nhánh phải đi " + (h.k > 0 ? "lên nên $a > 0$" : "xuống nên $a < 0$") + ". Hai điểm cực trị $(" + h.p + "; " + y[0] + ")$ và $(" + h.q + "; " + y[1] + ")$, đồ thị cắt trục tung tại $y = " + f[3] + "$. Thay vào chỉ có " + Q + " hợp." };
      } },
      { id: "nhandangpt", b: 3, tao: function () {
        var h; do { h = pt(); } while (abs(h.m) > 2 || abs(h.n) > 2 || abs(h.D) > 4); var Q = "$y = " + fr(h) + "$", K = function (n, b, m) { return b === -m * n ? null : "$y = " + fr({ tu: [n, b], mau: [1, -m] }) + "$"; };
        var ds = sai(Q, [K(h.n, h.b, -h.m), K(-h.n, h.b, h.m), K(h.n, 2 * -h.n * h.m - h.b, h.m), K(-h.n, -h.b, -h.m), K(h.n + 3, h.b, h.m), K(h.n - 3, h.b, h.m), K(h.n, h.b, h.m > 0 ? -3 : 3)].filter(Boolean));
        return { k: "chon", de: "Đồ thị sau là của hàm số nào?", hinh: A.doThi(function (t) { return (h.n * t + h.b) / (t - h.m); }, { x: [-5, 5], y: [-5, 5], dung: [h.m], ngang: h.n }), dap: Q, nhieu: ds, giai: "Tiệm cận đứng $x = " + h.m + "$, tiệm cận ngang $y = " + h.n + "$. Đồ thị đi " + (h.D > 0 ? "lên (đồng biến)" : "xuống (nghịch biến)") + " trên từng khoảng, cắt trục tung tại " + ps(h.b, -h.m) + "." };
      } },
      { id: "tam", b: 3, tao: function () {
        if (Math.random() < 0.5) { var h = pt(), t = khoang(so(h.m), so(h.n)); return { k: "chon", de: "Tâm đối xứng của đồ thị hàm số $y = " + fr(h) + "$ là điểm", dap: t, nhieu: sai(t, [khoang(so(-h.m), so(h.n)), khoang(so(h.n), so(h.m)), khoang(so(h.m), so(-h.n)), khoang(so(-h.m), so(-h.n)), khoang(so(h.m + 1), so(h.n)), khoang(so(h.m), so(h.n + 1))]), giai: "Tâm đối xứng là giao điểm của tiệm cận đứng $x = " + h.m + "$ và tiệm cận ngang $y = " + h.n + "$." }; }
        var g = bac3(), x = (g.p + g.q) / 2, y = tri(g.f, x), d = khoang(so(x), so(y)); return { k: "chon", de: "Tâm đối xứng của đồ thị hàm số $y = " + dt(g.f) + "$ là điểm", dap: d, nhieu: sai(d, [khoang(so(g.p), so(tri(g.f, g.p))), khoang(so(-x), so(y)), khoang(so(x), so(-y)), khoang(so(g.q), so(tri(g.f, g.q))), khoang(so(x + 1), so(y))]), giai: "$y'' = " + dt([6 * g.k, -3 * g.k * (g.p + g.q)]) + " = 0$ khi $x = " + x + "$, $y = " + y + "$. Đó cũng là trung điểm của hai điểm cực trị." };
      } },
      { id: "bon", b: 3, tao: function () {
        var h = bac3(null, 3), ycd = tri(h.f, h.cd), yct = tri(h.f, h.ct), m = ng(yct - 2, ycd + 2), so3 = m > yct && m < ycd, B = function () { return Math.random() < 0.5; }, a = B(), b = B(), c = B(), t = mot([1, -1, 2]), n = m === yct || m === ycd ? 2 : so3 ? 3 : 1, d = B(), n2 = d ? n : mot([1, 2, 3].filter(function (x) { return x !== n; }));
        var db = h.k > 0 ? "nghịch" : "đồng", nguoc = h.k > 0 ? "đồng" : "nghịch";
        return { k: "ds4", de: "Cho hàm số $y = " + dt(h.f) + "$.", y: [["Hàm số " + (a ? db : nguoc) + " biến trên khoảng $(" + h.p + "; " + h.q + ")$.", a], ["Điểm cực đại của hàm số là $x = " + (b ? h.cd : h.ct) + "$.", b], ["Giá trị cực tiểu của hàm số bằng " + so(c ? yct : yct + t) + ".", c], ["Đường thẳng $y = " + m + "$ cắt đồ thị tại đúng " + n2 + " điểm.", d]], giai: gdao(h) + "Cực đại $(" + h.cd + "; " + ycd + ")$, cực tiểu $(" + h.ct + "; " + yct + ")$; hàm số " + db + " biến trên $(" + h.p + "; " + h.q + ")$.<br>" + so(m) + (so3 ? " nằm giữa" : n === 2 ? " bằng một trong hai giá trị" : " nằm ngoài khoảng giữa") + " cực tiểu và cực đại nên có " + n + " giao điểm." };
      } },
      { id: "thamso", b: 3, kho: true, tao: function () { var h = bac3(null, 3), g = h.f.slice(); g[3] = 0; var y1 = tri(g, h.ct), y2 = tri(g, h.cd); return { k: "so", de: "Có bao nhiêu số nguyên $m$ để phương trình $" + dt(g) + " = m$ có ba nghiệm phân biệt?", dap: String(y2 - y1 - 1), giai: "Hàm số $y = " + dt(g) + "$ có giá trị cực tiểu " + so(y1) + ", giá trị cực đại " + so(y2) + ".<br>Có ba nghiệm khi $" + y1 + " < m < " + y2 + "$: <b>" + (y2 - y1 - 1) + "</b> số nguyên." }; } },

      { id: "hop", b: 4, tao: function () { var x = ng(1, 6), a = 6 * x, tt = Math.random() < 0.5, V = 16 * x * x * x; return { k: "so", dv: tt ? "cm³" : "cm", de: "Tấm bìa hình vuông cạnh " + a + " cm. Cắt ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (cm) rồi gập thành hộp không nắp. " + (tt ? "Thể tích lớn nhất của hộp là bao nhiêu?" : "Tìm $x$ để thể tích hộp lớn nhất."), dap: String(tt ? V : x), giai: "$V = x(" + a + " - 2x)^2$ với $0 < x < " + a / 2 + "$.<br>$V' = (" + a + " - 2x)(" + a + " - 6x) = 0$ khi $x = " + x + "$ (nhận).<br>Thể tích lớn nhất: " + x + " · " + 4 * x + "² = " + tien(V) + " cm³." }; } },
      { id: "rao", b: 4, tao: function () { var x = ng(5, 40), l = 4 * x; return { k: "so", dv: "m²", de: "Bác nông dân có " + l + " m lưới để rào một mảnh vườn hình chữ nhật sát bờ sông (cạnh dọc bờ sông không cần rào). Diện tích lớn nhất rào được là bao nhiêu?", dap: String(2 * x * x), giai: "Gọi $x$ (m) là cạnh vuông góc với bờ sông, $0 < x < " + l / 2 + "$. $S = x(" + l + " - 2x)$.<br>$S' = " + l + " - 4x = 0$ khi $x = " + x + "$. Diện tích lớn nhất: " + x + " · " + 2 * x + " = <b>" + tien(2 * x * x) + "</b> m²." }; } },
      { id: "vantoc", b: 4, tao: function () { var t = ng(2, 8), v = 3 * t * t, hoiT = Math.random() < 0.5; return { k: "so", dv: hoiT ? "giây" : "m/s", de: "Một vật chuyển động với quãng đường $s = -t^3 + " + 3 * t + "t^2$ (mét), $t$ tính bằng giây, $0 ≤ t ≤ " + 2 * t + "$. " + (hoiT ? "Vận tốc lớn nhất ở giây thứ mấy ($t$ bằng bao nhiêu)?" : "Vận tốc lớn nhất của vật là bao nhiêu?"), dap: String(hoiT ? t : v), giai: "$v = s' = -3t^2 + " + 6 * t + "t$; $v' = -6t + " + 6 * t + " = 0$ khi $t = " + t + "$.<br>Vận tốc lớn nhất là $v(" + t + ") = " + v + "$ m/s." }; } },
      { id: "loinhuan", b: 4, tao: function () { var q = ng(10, 40) , c = ng(10, 40), p = 2 * q + c, F = ng(1, 9) * 10; return { k: "so", dv: "sản phẩm", de: "Mỗi ngày xưởng làm $x$ sản phẩm, bán hết với giá $" + p + " - x$ (nghìn đồng) một sản phẩm. Chi phí mỗi ngày là $" + c + "x + " + F + "$ (nghìn đồng). Làm bao nhiêu sản phẩm thì lãi nhiều nhất?", dap: String(q), giai: "Lãi $L = x(" + p + " - x) - (" + c + "x + " + F + ") = -x^2 + " + 2 * q + "x - " + F + "$.<br>$L' = -2x + " + 2 * q + " = 0$ khi $x = " + q + "$." }; } },
      { id: "bekhongnap", b: 4, kho: true, tao: function () { var a = 2 * ng(1, 6), V = a * a * a / 2; return { k: "so", dv: "dm", de: "Làm bể không nắp, đáy hình vuông cạnh $x$ (dm), thể tích " + tien(V) + " dm³. Tìm $x$ để tốn ít kính nhất.", dap: String(a), giai: "Chiều cao $h = \\f{" + V + "}{x^2}$. Diện tích kính $S = x^2 + 4xh = x^2 + \\f{" + 4 * V + "}{x}$.<br>$S' = 2x - \\f{" + 4 * V + "}{x^2} = 0$ khi $x^3 = " + 2 * V + "$, tức $x = " + a + "$." }; } }
    ],
    cap: function () {
      var r = [], i, mu = function (s) { return s.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/-/g, "−"); }, w = function (h) { return mu(dt(h)).replace(/ /g, "\u00a0"); };
      for (i = 0; i < 12; i++) { var b = nk(-5, 5); r.push([w([2, b]), "(" + mu(dt([1, b, 0])) + ")′", "dh"]); }
      for (i = 0; i < 12; i++) { var c = nk(-4, 4), d = nk(-7, 7); r.push([w([3, 2 * c, 0]), "(" + mu(dt([1, c, 0, 0])) + ")′", "dh"]); r.push([w([3, 0, d]), "(" + mu(dt([1, 0, d, 0])) + ")′", "dh"]); }
      for (i = 0; i < 14; i++) { var h = pt(), t = "(" + mu(dt(h.tu)).replace(/ /g, "") + ") / (" + mu(dt(h.mau)).replace(/ /g, "") + ")"; r.push(["x = " + so(h.m), "TCĐ: " + t, "td"]); r.push(["y = " + so(h.n), "TCN: " + t, "tn"]); }
      return r;
    }
  });
})(window.TOAN);

/* Lớp 7, chương VII: Biểu thức đại số và đa thức một biến */
{
const { d, S, Ch, Gi, DS, dung, dt, dtc, tri, ng, nk, mot, tron, ti } = TOAN.D;
const da = (n, m) => { const h = [nk(-m, m)]; for (let i = 0; i < n; i++) h.push(ng(-m, m)); return h; }, D = h => "$" + dt(h) + "$";
const cong = (a, b, k) => { const n = Math.max(a.length, b.length), r = []; for (let i = 0; i < n; i++) r.push((a[a.length - n + i] || 0) + (k || 1) * (b[b.length - n + i] || 0)); while (r.length > 1 && !r[0]) r.shift(); return r; };
const nhan = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
const doi = h => { const r = h.slice(), i = ng(0, r.length - 1); r[i] = r[i] ? -r[i] : ng(1, 3); return r; }, sai = (h, them) => (them || []).concat([doi(h), doi(h), cong(h, [1]), cong(h, [1, 0]), cong(h, [-2])]).map(D);
/* biểu thức với số thay vào */
const N = x => x < 0 ? "(" + ti(x) + ")" : ti(x);
TOAN.chuong(7, {
  bai: ["Biểu thức đại số", "Đa thức một biến", "Cộng, trừ đa thức", "Nhân đa thức", "Chia đa thức"],
  the: [
    { b: 0, ten: "Tính giá trị biểu thức", ghi: "Thay số vào chữ, số âm thì đóng ngoặc, rồi tính.", vd: ["$x = -2$ thì $3x^2 + x = 3 * (-2)^2 + (-2) = 10$"] },
    { b: 1, ten: "Đa thức một biến", ghi: "Tổng của những đơn thức cùng một biến. <b>Bậc</b> là số mũ cao nhất (sau thu gọn). Hệ số của lũy thừa cao nhất là <b>hệ số cao nhất</b>, số không có biến là <b>hệ số tự do</b>.", vd: ["$-4x^3 + x - 7$: bậc 3, hệ số cao nhất −4, hệ số tự do −7"] },
    { b: 1, ten: "Nghiệm", ghi: "a là nghiệm của $P(x)$ nếu $P(a) = 0$.", vd: ["$P(x) = 2x - 6$ có nghiệm $x = 3$"] },
    { b: 2, ten: "Cộng, trừ", ghi: "Cộng, trừ các hạng tử <b>cùng bậc</b>. Trừ một đa thức thì đổi dấu mọi hạng tử của nó.", vd: ["$(2x + 1) - (x - 3) = 2x + 1 - x + 3 = x + 4$"] },
    { b: 3, ten: "Nhân", ghi: "Nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng lại.", vd: ["$(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$"] },
    { b: 4, ten: "Chia", ghi: "Chia đơn thức: hệ số chia hệ số, số mũ trừ số mũ. Chia đa thức cho đa thức thì đặt tính chia, lấy hạng tử bậc cao nhất chia trước." }
  ],
  dang: [
    d("lapbt", 0, () => { const a = ng(3, 9), b = ng(2, 9), [t, r, s] = mot([["Mua x quyển vở giá " + a + " nghìn đồng một quyển và " + b + " cái bút giá y nghìn đồng một cái", "$" + a + "x + " + b + "y$", ["$" + b + "x + " + a + "y$", "$" + (a + b) + "xy$", "$" + a + "x - " + b + "y$"]], ["Chu vi hình chữ nhật có dài x, rộng " + b, "$2(x + " + b + ")$", ["$x + " + b + "$", "$" + b + "x$", "$2x + " + b + "$"]], ["Quãng đường đi được trong x giờ với vận tốc " + a * 5 + " km/h", "$" + a * 5 + "x$", ["$x + " + a * 5 + "$", "$" + a * 5 + " : x$", "$" + a * 5 + " - x$"]], ["Diện tích hình vuông cạnh x bớt đi " + b, "$x^2 - " + b + "$", ["$4x - " + b + "$", "$2x - " + b + "$", "$(x - " + b + ")^2$"]]]); return Ch(t + ". Biểu thức là", r, s, "Viết phép tính với chữ y như với số: <b>" + r + "</b>."); }),
    d("giatri", 0, () => { const h = da(2, 5), x = nk(-4, 4), v = tri(h, x); return S("Tính giá trị của " + D(h) + " tại $x = " + x + "$", v, "Thay x = " + ti(x) + ": x² = " + x * x + ". Kết quả <b>" + ti(v) + "</b>."); }),
    d("giatri2", 0, () => { const a = nk(-5, 5), b = nk(-5, 5), x = nk(-5, 5), y = nk(-5, 5), v = a * x + b * y; return S("Tính giá trị của $" + dt([a, 0]) + (b < 0 ? " - " : " + ") + (Math.abs(b) > 1 ? Math.abs(b) : "") + "y$ tại $x = " + x + "$, $y = " + y + "$", v, N(a) + " · " + N(x) + " + " + N(b) + " · " + N(y) + " = " + ti(a * x) + " + " + N(b * y) + " = <b>" + ti(v) + "</b>."); }),
    d("bac", 1, () => { const n = ng(2, 5), h = da(n, 6), k = ng(0, 2), z = tron(h.map((c, i) => [c, n - i]).filter(t => t[0])), viet = z.map(([c, b], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (Math.abs(c) > 1 || !b ? Math.abs(c) : "") + (b ? "x" + (b > 1 ? "^" + b : "") : "")).join(""); return S("Đa thức $" + viet + "$ có " + ["bậc", "hệ số cao nhất", "hệ số tự do"][k] + " là bao nhiêu?", [n, h[0], h[n]][k], ["Số mũ cao nhất là <b>" + n + "</b>.", "Hệ số của $x^" + n + "$ là <b>" + ti(h[0]) + "</b>.", h[n] ? "Số hạng không có x là <b>" + ti(h[n]) + "</b>." : "Không có số hạng tự do nên bằng <b>0</b>."][k]); }),
    d("nghiem", 1, () => { const a = nk(-5, 5), x = nk(-8, 8); return S("Tìm nghiệm của đa thức " + D([a, -a * x]), x, D([a, -a * x]) + " = 0 nên x = " + ti(a * x) + " : " + N(a) + " = <b>" + ti(x) + "</b>."); }),
    d("langhiem", 1, () => { const p = nk(-4, 4), q = nk(-4, 4), h = [1, -p - q, p * q], c = Math.random() < .5, x = c ? p : mot([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter(t => t !== p && t !== q)); return DS("$x = " + x + "$ là nghiệm của " + D(h), c, "Thay vào được " + ti(tri(h, x)) + (c ? " nên là nghiệm." : ", khác 0 nên không là nghiệm.")); }),
    d("thugon", 1, () => { const b = ng(1, 3), a = nk(-8, 8), c = nk(-8, 8), e = nk(-8, 8), r = a + c + e, X = k => k ? (k === 1 ? "" : k === -1 ? "-" : k) + "x" + (b > 1 ? "^" + b : "") : "0", h = k => (k < 0 ? " - " : " + ") + X(Math.abs(k)); return Ch("Thu gọn $" + X(a) + h(c) + h(e) + "$", "$" + X(r) + "$", [r + 1, -r || 2, r - 2, r + 3].map(k => "$" + X(k) + "$"), "Cộng các hệ số: " + ti(a) + " + " + N(c) + " + " + N(e) + " = " + ti(r) + ", giữ nguyên phần biến."); }),
    d("cong", 2, () => { const a = da(2, 6), b = da(ng(1, 2), 6), r = cong(a, b); return Ch("(" + D(a) + ") + (" + D(b) + ") = ?", D(r), sai(r, [cong(a, b, -1)]), "Cộng các hạng tử cùng bậc: <b>" + D(r) + "</b>."); }),
    d("tru", 2, () => { const a = da(2, 6), b = da(ng(1, 2), 6), r = cong(a, b, -1), s = cong(a, b); return Ch("(" + D(a) + ") − (" + D(b) + ") = ?", D(r), sai(r, [s]), "Đổi dấu mọi hạng tử của đa thức sau rồi cộng hạng tử cùng bậc: <b>" + D(r) + "</b>."); }),
    d("nhandon", 3, () => { const k = nk(-4, 4), n = ng(1, 2), b = da(ng(1, 2), 5), t = [k].concat(Array(n).fill(0)), r = nhan(t, b); return Ch(D(t) + " · (" + D(b) + ") = ?", D(r), sai(r), "Nhân " + D(t) + " với từng hạng tử: <b>" + D(r) + "</b>."); }),
    d("nhanda", 3, () => { const a = [ng(1, 3), nk(-6, 6)], b = [ng(1, 2), nk(-6, 6)], r = nhan(a, b); return Ch("(" + D(a) + ")(" + D(b) + ") = ?", D(r), sai(r, [[r[0], 0, r[2]], [r[0], -r[1], r[2]]]), D([a[0] * b[0], 0, 0]) + ", rồi " + D([a[0] * b[1], 0]) + " và " + D([a[1] * b[0], 0]) + ", cuối cùng " + ti(a[1] * b[1]) + ". Cộng lại: <b>" + D(r) + "</b>."); }),
    d("chiadon", 4, () => { const k = mot([2, 3, 4, 5, -2, -3]), n = ng(1, 2), q = da(2, 5), t = [k].concat(Array(n).fill(0)), p = nhan(t, q); return Ch("(" + D(p) + ") : (" + D(t) + ") = ?", D(q), sai(q), "Chia từng hạng tử cho " + D(t) + ": <b>" + D(q) + "</b>."); }),
    d("chiada", 4, () => { const b = [1, nk(-5, 5)], q = [ng(1, 3), nk(-6, 6)], p = nhan(b, q); return Ch("(" + D(p) + ") : (" + D(b) + ") = ?", D(q), sai(q, [[q[0], -q[1]]]), "Thử lại: (" + D(b) + ")(" + D(q) + ") = " + D(p) + "."); }),
    d("sodu", 4, () => { const b = [1, nk(-4, 4)], q = [ng(1, 2), nk(-5, 5)], r = nk(-9, 9), p = cong(nhan(b, q), [r]); return S("Phép chia (" + D(p) + ") cho (" + D(b) + ") có số dư là bao nhiêu?", r, "Thương là " + D(q) + ", số dư là <b>" + ti(r) + "</b>. Có thể thử: thay x = " + ti(-b[1]) + " vào đa thức bị chia cũng được " + ti(r) + "."); }, true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 60; i++) { const a = nk(-6, 6), x = nk(-9, 9); r.push(["x = " + ti(x), "Nghiệm của " + dtc([a, -a * x]), "n"]); const h = [ng(1, 3), ng(-5, 5)], y = ng(-5, 5); r.push([ti(tri(h, y)), dtc(h) + " tại x = " + ti(y), "g"]); } return r; }
});
}

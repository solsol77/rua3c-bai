/* Lớp 8, chương I: Đa thức */
{
const { d, S, Ch, Gi, dung, gon2, nhan2, dt2, mu, ng, nk, mot, tron, ti } = TOAN.D;
const D = p => "$" + dt2(p) + "$", dn = (m, k) => { let a, b; do { a = ng(0, k || 3); b = ng(0, k || 3); } while (!(a + b)); return [nk(-(m || 6), m || 6), a, b]; }, N = x => x < 0 ? "(" + ti(x) + ")" : ti(x);
const da = (n, m) => { let p; do { p = gon2(Array.from({ length: n }, () => { const [a, b] = mot([[2, 0], [1, 1], [0, 2], [1, 0], [0, 1], [0, 0]]); return [nk(-(m || 5), m || 5), a, b]; })); } while (p.length < n); return p; };
const sai = (p, them) => { const r = (them || []).map(D); for (let i = 0; i < 6; i++) { const q = p.map(t => t.slice()), j = ng(0, q.length - 1); if (i % 2) q[j][0] = -q[j][0]; else q[j][0] += q[j][0] === -1 ? -1 : 1; r.push(D(q)); } return r; };
const tru = p => p.map(t => [-t[0], t[1], t[2]]), tinh = (p, x, y) => p.reduce((s, [c, a, b]) => s + c * Math.pow(x, a) * Math.pow(y, b), 0);
const bien = (a, b) => (a ? "x" + (a > 1 ? mu("", a) : "") : "") + (b ? "y" + (b > 1 ? mu("", b) : "") : "");
TOAN.chuong(1, {
  bai: ["Đơn thức", "Đa thức", "Cộng, trừ đa thức", "Nhân đa thức", "Chia đa thức cho đơn thức"],
  the: [
    { b: 0, ten: "Đơn thức", ghi: "Gồm một số, một biến hoặc tích của số và biến. Đơn thức thu gọn có <b>hệ số</b> và <b>phần biến</b>. <b>Bậc</b> là tổng số mũ các biến.", vd: ["$-3x^2y$: hệ số −3, phần biến $x^2y$, bậc 3"] },
    { b: 0, ten: "Đơn thức đồng dạng", ghi: "Hệ số khác 0 và có <b>cùng phần biến</b>. Cộng trừ thì cộng trừ hệ số, giữ nguyên phần biến.", vd: ["$5x^2y - 8x^2y = -3x^2y$"] },
    { b: 1, ten: "Đa thức", ghi: "Tổng của những đơn thức. Thu gọn là cộng hết các hạng tử đồng dạng. Bậc của đa thức thu gọn là bậc cao nhất của các hạng tử.", vd: ["$x^2y^2 - 3x^3 + 1$ có bậc 4"] },
    { b: 2, ten: "Cộng, trừ", ghi: "Bỏ ngoặc rồi thu gọn. Trước ngoặc có dấu “−” thì đổi dấu mọi hạng tử bên trong." },
    { b: 3, ten: "Nhân", ghi: "Nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các kết quả.", vd: ["$(x + y)(x - 2y) = x^2 - 2xy + xy - 2y^2 = x^2 - xy - 2y^2$"] },
    { b: 4, ten: "Chia cho đơn thức", ghi: "Chia từng hạng tử cho đơn thức rồi cộng lại. Hệ số chia hệ số, cùng biến thì trừ số mũ.", vd: ["$(6x^3y - 4x^2) : 2x^2 = 3xy - 2$"] }
  ],
  dang: [
    d("hesobac", 0, () => { const t = dn(9, 4), k = Math.random() < .5; return S((k ? "Bậc" : "Hệ số") + " của đơn thức " + D([t]) + " là bao nhiêu?", k ? t[1] + t[2] : t[0], k ? "Cộng số mũ các biến: " + t[1] + " + " + t[2] + " = <b>" + (t[1] + t[2]) + "</b>." : "Phần số đứng trước là <b>" + ti(t[0]) + "</b>."); }),
    d("thugondt", 0, () => { const s = dn(5, 2), t = dn(5, 2), r = [s[0] * t[0], s[1] + t[1], s[2] + t[2]]; return Ch("Thu gọn " + D([s]) + " · " + (t[0] < 0 ? "(" + D([t]) + ")" : D([t])), D([r]), [D([[s[0] + t[0] || 7, r[1], r[2]]]), D([[r[0], r[1] + 1, r[2]]]), D([[-r[0], r[1], r[2]]]), D([[r[0], r[1], r[2] + 1]])], "Nhân hệ số với hệ số, cộng số mũ của cùng một biến: <b>" + D([r]) + "</b>."); }),
    d("dongdang", 0, () => { const t = dn(8, 3), u = [nk(-9, 9), t[1], t[2]], s = [[t[0], t[2], t[1]], [t[0], t[1] + 1, t[2]], [t[0], t[1], t[2] + 1], [t[0], t[1] + 1, t[2] + 1]].filter(x => x[1] !== t[1] || x[2] !== t[2]); return Ch("Đơn thức nào đồng dạng với " + D([t]) + "?", D([u]), s.map(x => D([x])), "Phải có cùng phần biến " + D([[1, t[1], t[2]]]) + "."); }),
    d("congdd", 0, () => { const t = dn(8, 2), b = nk(-9, 9), c = nk(-9, 9), r = t[0] + b + c, X = k => D(k ? [[k, t[1], t[2]]] : []); return Ch("$" + dt2([[t[0], t[1], t[2]], [b, t[1], t[2]], [c, t[1], t[2]]]) + "$ = ?", X(r), [X(r + 1), X(-r || 3), X(t[0] + b - c), X(r - 2)], "Cộng hệ số: " + ti(t[0]) + " + " + N(b) + " + " + N(c) + " = " + ti(r) + "."); }),
    d("bacdt", 1, () => { const p = gon2([dn(6, 3), dn(6, 3), dn(6, 2), [nk(-9, 9), 0, 0]]), b = p[0][1] + p[0][2]; return S("Bậc của đa thức $" + dt2(tron(p)) + "$ là bao nhiêu?", b, "Hạng tử bậc cao nhất là " + D([p[0]]) + ", bậc <b>" + b + "</b>."); }),
    d("giatri", 1, () => { const p = da(ng(2, 3), 4), x = nk(-3, 3), y = nk(-3, 3), v = tinh(p, x, y); return S("Tính giá trị của " + D(p) + " tại $x = " + x + "$, $y = " + y + "$", v, "Thay x = " + ti(x) + ", y = " + ti(y) + ": " + p.map(t => N(tinh([t], x, y))).join(" + ") + " = <b>" + ti(v) + "</b>."); }),
    d("cong", 2, () => { const a = da(3), b = da(2), r = gon2(a.concat(b)); return Ch("$(" + dt2(a) + ") + (" + dt2(b) + ")$ = ?", D(r), sai(r, [gon2(a.concat(tru(b)))]), "Bỏ ngoặc, giữ nguyên dấu rồi thu gọn: <b>" + D(r) + "</b>."); }),
    d("tru", 2, () => { const a = da(3), b = da(2), r = gon2(a.concat(tru(b))); return Ch("$(" + dt2(a) + ") - (" + dt2(b) + ")$ = ?", D(r), sai(r, [gon2(a.concat(b))]), "Đổi dấu mọi hạng tử trong ngoặc sau rồi thu gọn: <b>" + D(r) + "</b>."); }),
    d("nhandon", 3, () => { const t = [nk(-4, 4), ng(0, 2), 1], a = da(ng(2, 3)), r = nhan2([t], a); return Ch("$" + dt2([t]) + "(" + dt2(a) + ")$ = ?", D(r), sai(r), "Nhân " + D([t]) + " với từng hạng tử: <b>" + D(r) + "</b>."); }),
    d("nhanda", 3, () => { const p = [[1, 1, 0], [nk(-4, 4), 0, 1]], q = [[ng(1, 3), 1, 0], [nk(-4, 4), 0, 1]], r = nhan2(p, q); return Ch("$(" + dt2(p) + ")(" + dt2(q) + ")$ = ?", D(r), sai(r, [[[r[0][0], 2, 0], [p[1][0] * q[1][0], 0, 2]]]), "Nhân từng hạng tử với từng hạng tử rồi thu gọn: <b>" + D(r) + "</b>."); }),
    d("chiadon", 4, () => { const s = [mot([2, 3, 4, 5, -2, -3]), ng(1, 3), ng(0, 2)], r = dn(6, 3), t = [s[0] * r[0], s[1] + r[1], s[2] + r[2]]; return Ch("$" + dt2([t]) + " : (" + dt2([s]) + ")$ = ?", D([r]), [D([[-r[0], r[1], r[2]]]), D([[r[0], r[1] + 1, r[2]]]), D([[t[0], r[1], r[2]]]), D([[r[0], r[1], r[2] + 1]])], "Hệ số: " + ti(t[0]) + " : " + N(s[0]) + " = " + ti(r[0]) + "; cùng biến thì trừ số mũ. Kết quả <b>" + D([r]) + "</b>."); }),
    d("chiada", 4, () => { const s = [mot([2, 3, 4, 5, -2]), ng(1, 2), ng(0, 1)], r = da(ng(2, 3)), t = nhan2([s], r); return Ch("$(" + dt2(t) + ") : (" + dt2([s]) + ")$ = ?", D(r), sai(r), "Chia từng hạng tử cho " + D([s]) + ": <b>" + D(r) + "</b>."); }),
    d("chiahet", 4, () => { const a = ng(2, 6); return S("Tìm số tự nhiên $n$ lớn nhất để $" + dt2([[ng(2, 9), a, ng(3, 6)]]) + "$ chia hết cho $x^n$", a, "Số mũ của x ở đơn thức bị chia phải không bé hơn n, nên n lớn nhất là <b>" + a + "</b>."); }, true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 60; i++) { const a = nk(-9, 9), b = nk(-9, 9), t = dn(1, 2), v = bien(t[1], t[2]), w = k => (k === 1 ? "" : k === -1 ? "−" : ti(k)) + v; if (a + b) r.push([w(a + b), w(a) + (b < 0 ? " − " : " + ") + w(Math.abs(b)), "c"]); const m = ng(1, 3), n = ng(1, 3), x = nk(-5, 5), y = ng(2, 5); r.push([ti(x * y) + "x" + mu("", m + n), (x === 1 ? "" : x === -1 ? "−" : ti(x)) + bien(m, 0) + " · " + y + bien(n, 0), "n"]); } return r; }
});
}

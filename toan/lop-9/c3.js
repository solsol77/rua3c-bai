/* Lớp 9, chương III: Căn bậc hai và căn bậc ba */
{
const { d, S, Ch, Gi, dung, dt, can, canc, rutcan, ps, rg, ss, ng, nk, mot, tron, ti } = TOAN.D;
const R = n => "\\r{" + n + "}", K = (k, n) => (k === 1 ? "" : k === -1 ? "-" : k) + R(n), P = [2, 3, 5, 6, 7], T = (a, k, n) => "$" + (a ? a + (k < 0 ? " - " : " + ") + K(Math.abs(k), n) : K(k, n)) + "$";
TOAN.chuong(3, {
  bai: ["Căn bậc hai, căn thức bậc hai", "Khai căn với phép nhân, phép chia", "Biến đổi và rút gọn", "Căn bậc ba"],
  the: [
    { b: 0, ten: "Căn bậc hai", ghi: "Số dương a có hai căn bậc hai là $\\r{a}$ và $-\\r{a}$. $\\r{A}$ xác định khi $A ≥ 0$.<br>$\\r{A^2} = |A|$.", vd: ["Căn bậc hai của 9 là 3 và −3; $\\r{(-5)^2} = 5$"] },
    { b: 1, ten: "Nhân, chia căn", ghi: "$\\r{A} * \\r{B} = \\r{AB}$ (A, B ≥ 0); $\\f{\\r{A}}{\\r{B}} = \\r{\\f{A}{B}}$ (A ≥ 0, B &gt; 0).<br>Không có quy tắc $\\r{A + B} = \\r{A} + \\r{B}$." },
    { b: 2, ten: "Đưa thừa số ra ngoài", ghi: "$\\r{A^2B} = |A|\\r{B}$. Chỉ cộng trừ được các căn <b>cùng biểu thức dưới dấu căn</b>.", vd: ["$\\r{12} + \\r{27} = 2\\r{3} + 3\\r{3} = 5\\r{3}$"] },
    { b: 2, ten: "Trục căn thức ở mẫu", ghi: "$\\f{A}{\\r{B}} = \\f{A\\r{B}}{B}$; mẫu là tổng, hiệu thì nhân với biểu thức liên hợp.", vd: ["$\\f{1}{\\r{3} - 1} = \\f{\\r{3} + 1}{2}$"] },
    { b: 3, ten: "Căn bậc ba", ghi: "Căn bậc ba của a là số x sao cho $x^3 = a$. Mỗi số thực có đúng một căn bậc ba; số âm có căn bậc ba là số âm.", vd: ["Căn bậc ba của −8 là −2"] }
  ],
  dang: [
    d("cbh", 0, () => { const n = ng(2, 20); return Ch("Các căn bậc hai của " + n * n + " là", n + " và −" + n, [String(n), "−" + n, n * n + " và −" + n * n], n + "² = (−" + n + ")² = " + n * n + "."); }),
    d("binhphuong", 0, () => { const a = nk(-20, 20); return S("$\\r{(" + a + ")^2} = ?$", Math.abs(a), "Bằng |" + ti(a) + "| = <b>" + Math.abs(a) + "</b>."); }),
    d("xacdinh", 0, () => { const a = nk(-4, 4), x = nk(-8, 8), D = o => "$x " + o + "$"; return Ch("$" + R(dt([a, -a * x])) + "$ xác định khi", D((a > 0 ? "≥ " : "≤ ") + x), [D((a > 0 ? "≤ " : "≥ ") + x), D((a > 0 ? "> " : "< ") + x), D((a > 0 ? "≥ " : "≤ ") + -x)], "Cần $" + dt([a, -a * x]) + " ≥ 0$" + (a > 0 ? "." : ", chia cho số âm thì đổi chiều.")); }),
    d("hdt", 0, () => { const a = ng(2, 5), n = mot([2, 3, 5]), be = a * a < n, r = be ? "$" + R(n) + " - " + a + "$" : "$" + a + " - " + R(n) + "$", s = be ? "$" + a + " - " + R(n) + "$" : "$" + R(n) + " - " + a + "$"; return Ch("$\\r{(" + a + " - " + R(n) + ")^2}$ = ?", r, [s, "$" + a + " + " + R(n) + "$", "$" + (a * a - n) + "$"], "Bằng |" + a + " − √" + n + "|. Vì " + a + (be ? " &lt; " : " &gt; ") + "√" + n + " nên kết quả là <b>" + r + "</b>."); }),
    d("nhancan", 1, () => { const n = mot(P), a = ng(1, 5), b = ng(1, 5); return S("$" + R(n * a * a) + " * " + R(n * b * b) + " = ?$", n * a * b, "$" + R(n * a * a * n * b * b) + " = " + n * a * b + "$."); }),
    d("chiacan", 1, () => { const n = mot(P), k = ng(2, 9); return S("$\\f{" + R(n * k * k) + "}{" + R(n) + "} = ?$", k, "$" + R("\\f{" + n * k * k + "}{" + n + "}") + " = " + R(k * k) + " = " + k + "$."); }),
    dung("dscan", 1, [["$\\r{9 + 16} = 3 + 4$", false, "$\\r{25} = 5$, khác 7."], ["$\\r{9 * 16} = 3 * 4$", true, "Khai căn một tích thì khai từng thừa số."], ["$\\r{x^2} = x$ với mọi x", false, "$\\r{x^2} = |x|$."], ["$\\r{a} * \\r{a} = a$ với a ≥ 0", true, "$(\\r{a})^2 = a$."], ["$2\\r{3} = \\r{6}$", false, "$2\\r{3} = \\r{12}$."]]),
    d("rangoai", 2, () => { const n = mot(P), k = ng(2, 9); return Ch("Đưa thừa số ra ngoài dấu căn: $" + R(n * k * k) + "$", can(k, n), ["$" + K(k * k, n) + "$", "$" + K(n, k) + "$", "$" + K(k + 1, n) + "$", "$" + K(k, n + 1) + "$"], n * k * k + " = " + k * k + " · " + n + "."); }),
    d("conggon", 2, () => { const n = mot([2, 3, 5]), [a, b, c] = [ng(2, 6), ng(2, 6), ng(1, 5)], r = a + b - c; return Ch("Rút gọn $" + R(n * a * a) + " + " + R(n * b * b) + " - " + K(c, n) + "$", can(r, n), ["$" + K(r + 1, n) + "$", "$" + K(a + b + c, n) + "$", "$" + R(n * (a * a + b * b)) + "$", "$" + K(r + 2, n) + "$"], "$" + K(a, n) + " + " + K(b, n) + " - " + K(c, n) + "$ = <b>" + can(r, n) + "</b>."); }),
    d("truccan", 2, () => { const n = mot([2, 3, 5, 7]), k = ng(2, 6); return Ch("Trục căn thức ở mẫu: $\\f{" + n * k + "}{" + R(n) + "}$", can(k, n), ["$" + R(n) + "$", "$" + K(n * k, n) + "$", "$" + K(k + 1, n) + "$", "$" + k + "$"], "$\\f{" + n * k + R(n) + "}{" + n + "}$ = <b>" + can(k, n) + "</b>."); }),
    d("lienhop", 2, () => { const [n, a] = mot([[3, 1], [5, 2], [2, 1], [5, 1], [7, 2], [6, 2], [7, 1], [10, 3]]), k = n - a * a, m = Math.random() < .5; return Ch("Trục căn thức ở mẫu: $\\f{" + k + "}{" + R(n) + (m ? " - " : " + ") + a + "}$", "$" + R(n) + (m ? " + " : " - ") + a + "$", ["$" + R(n) + (m ? " - " : " + ") + a + "$", "$" + a + (m ? " - " : " + ") + "2" + R(n) + "$", "$" + k + R(n) + "$"], "Nhân cả tử và mẫu với $" + R(n) + (m ? " + " : " - ") + a + "$; mẫu bằng " + n + " − " + a * a + " = " + k + "."); }),
    d("bpcan", 2, () => { const a = nk(-4, 4), n = mot([2, 3, 5]); return Ch("Khai triển $(" + a + " + " + R(n) + ")^2$", T(a * a + n, 2 * a, n), ["$" + (a * a + n) + "$", T(a * a + n, a, n), T(a * a + n, -2 * a, n)], "$A^2 + 2AB + B^2$ = " + a * a + " + 2 · (" + ti(a) + ")√" + n + " + " + n + "."); }),
    d("ptcan", 2, () => { const a = nk(-9, 9), k = ng(1, 9); return S("Giải phương trình $" + R(dt([1, a])) + " = " + k + "$. x = ?", k * k - a, "Bình phương: $" + dt([1, a]) + " = " + k * k + "$ nên x = <b>" + ti(k * k - a) + "</b>."); }),
    d("cbb", 3, () => { const n = nk(-10, 10), k = Math.random() < .3; return k ? S("Căn bậc ba của " + ti(n * n * n / 1000) + " là", n / 10, "(" + ti(n / 10) + ")³ = " + ti(n * n * n / 1000) + ".") : S("Căn bậc ba của " + ti(n * n * n) + " là", n, "(" + ti(n) + ")³ = " + ti(n * n * n) + "."); }),
    d("cbbtinh", 3, () => { const a = nk(-6, 6), b = nk(-6, 6); return S("Căn bậc ba của " + ti(a * a * a) + " cộng căn bậc ba của " + ti(b * b * b) + " bằng", a + b, ti(a) + " + " + (b < 0 ? "(" + ti(b) + ")" : b) + " = <b>" + ti(a + b) + "</b>."); }),
    d("canhkhoi", 3, () => { const a = ng(2, 12); return S("Hộp hình lập phương có thể tích " + ti(a * a * a) + " dm³. Cạnh hộp dài bao nhiêu đề-xi-mét?", a, "Cạnh là căn bậc ba của " + ti(a * a * a) + ": <b>" + a + "</b> dm.", { dv: "dm" }); })
  ],
  cap: () => { const r = []; P.forEach(n => { for (let k = 2; k < 8; k++) r.push([canc(k, n), "√" + n * k * k, "c"]); }); for (let i = -9; i < 10; i++) if (i) r.push([ti(i), "Căn bậc ba của " + ti(i * i * i), "b"]); return r; }
});
}

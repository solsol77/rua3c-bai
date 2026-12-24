/* Lớp 6, chương VI: Phân số (có tử, mẫu nguyên) */
{
const { d, S, Ch, Gi, chps, pst, ssps, rutgon, ps, rg, gon, tinhps, pstg, ng, nk, mot, tron, ti, ucln, bcnn } = TOAN.D;
const am = (lo, hi) => { const [a, b] = pstg(lo, hi); return [Math.random() < .5 ? -a : a, b]; };
const cd = o => { let a, b, c, e; do { [a, b] = am(2, 12); [c, e] = am(2, 12); } while (bcnn(b, e) > 60 || (a > 0 && c > 0) || a * e === (o === "-" ? 1 : -1) * c * b); return [a, b, o, c, e]; };
const v = (x, y) => y === 1 ? String(x).replace("-", "−") : (x < 0 ? "−" : "") + Math.abs(x) + "/" + y;
TOAN.chuong(6, {
  bai: ["Mở rộng phân số. Phân số bằng nhau", "So sánh phân số. Hỗn số dương", "Cộng, trừ phân số", "Nhân, chia phân số", "Hai bài toán về phân số"],
  the: [
    { b: 0, ten: "Phân số", ghi: "$\\f{a}{b}$ với a, b là số nguyên, b ≠ 0. Hai phân số $\\f{a}{b} = \\f{c}{d}$ khi $a * d = b * c$.", vd: ["$\\f{-2}{3} = \\f{4}{-6}$ vì $(-2) * (-6) = 3 * 4$"] },
    { b: 0, ten: "Đưa về mẫu dương, rút gọn", ghi: "Nhân cả tử và mẫu với −1 để mẫu dương. Chia cả tử và mẫu cho ƯCLN để được phân số tối giản.", vd: ["$\\f{12}{-18} = \\f{-12}{18} = \\f{-2}{3}$"] },
    { b: 1, ten: "So sánh", ghi: "Quy đồng về cùng <b>mẫu dương</b> rồi so sánh tử số.", vd: ["$\\f{-3}{4} < \\f{-2}{3}$ vì $\\f{-9}{12} < \\f{-8}{12}$"] },
    { b: 2, ten: "Cộng, trừ", ghi: "Quy đồng cùng mẫu dương, cộng (trừ) các tử. Cộng tử là cộng số nguyên: cùng dấu hút, khác dấu đẩy.", vd: ["$\\f{-2}{3} + \\f{1}{2} = \\f{-4}{6} + \\f{3}{6} = \\f{-1}{6}$"] },
    { b: 3, ten: "Nhân, chia", ghi: "Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với phân số nghịch đảo của số chia.", vd: ["$\\f{-2}{3} : \\f{4}{5} = \\f{-2}{3} * \\f{5}{4} = \\f{-5}{6}$"] },
    { b: 4, ten: "Hai bài toán", ghi: "Tìm $\\f{m}{n}$ <b>của b</b>: lấy $b * \\f{m}{n}$.<br>Tìm một số biết $\\f{m}{n}$ <b>của nó bằng a</b>: lấy $a : \\f{m}{n}$." }
  ],
  dang: [
    d("bang", 0, () => { const [a, b] = am(2, 9), k = nk(-6, 6), t = Math.random() < .5, A = k === 1 ? 2 : k; return S("Tìm $x$, biết $\\f{" + a + "}{" + b + "} = \\f{" + (t ? "x" : a * A) + "}{" + (t ? b * A : "x") + "}$", t ? a * A : b * A, "Mẫu và tử cùng nhân với " + ti(A) + ": x = <b>" + ti(t ? a * A : b * A) + "</b>."); }),
    rutgon("rutgon", 0, () => [...am(2, 12), ng(2, 12)]),
    d("maduong", 0, () => { const [a, b] = pstg(2, 12), D = "$\\f{-" + a + "}{" + b + "}$"; return Ch("Phân số nào bằng $\\f{" + a + "}{-" + b + "}$?", D, ["$\\f{-" + a + "}{-" + b + "}$", "$\\f{" + a + "}{" + b + "}$", "$\\f{" + b + "}{-" + a + "}$", "$\\f{-" + b + "}{" + a + "}$"], "Nhân cả tử và mẫu với −1: <b>" + D + "</b>."); }),
    ssps("ss", 1, () => { let a, b, c, e; do { [a, b] = am(2, 12); [c, e] = am(2, 12); } while (b === e && a === c || bcnn(b, e) > 72 || a > 0 && c > 0); return [a, b, c, e]; }),
    chps("honso", 1, () => { const [a, b] = pstg(2, 9), n = ng(1, 8); return ["Đổi hỗn số $" + n + "\\f{" + a + "}{" + b + "}$ thành phân số", [n * b + a, b], [[n * a + b, b], [n + a, b], [n * b + a + 1, b]], n + " · " + b + " + " + a + " = " + (n * b + a) + ", giữ mẫu " + b + "."]; }, { nguyen: true }),
    d("xepps", 1, () => { const b = mot([5, 7, 9, 11]), s = tron([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3), l = Math.random() < .5, m = Math[l ? "max" : "min"](...s); return Ch("Số " + (l ? "lớn" : "bé") + " nhất trong ba số " + s.map(x => ps(x, b)).join("; ") + " là", ps(m, b), s.filter(x => x !== m).map(x => ps(x, b)), "Cùng mẫu dương " + b + ", so sánh các tử: " + s.slice().sort((x, y) => x - y).map(ti).join(" &lt; ") + "."); }),
    pst("cong", 2, () => cd("+")), pst("tru", 2, () => cd("-")),
    chps("timx", 2, () => { const [a, b, , c, e] = cd("+"), t = Math.random() < .5, r = tinhps(a, b, t ? "-" : "+", c, e); return ["Tìm $x$, biết $x$ " + (t ? "+ " : "− ") + (c < 0 ? "(" + ps(c, e) + ")" : ps(c, e)) + " = " + ps(a, b), r, [tinhps(a, b, t ? "+" : "-", c, e), gon(-r[0], r[1])], "Chuyển sang: x = " + ps(a, b) + (t ? " − " : " + ") + (c < 0 ? "(" + ps(c, e) + ")" : ps(c, e)) + " = <b>" + rg(...r) + "</b>."]; }),
    pst("nhan", 3, () => [...am(2, 10), "*", ...am(2, 10)]), pst("chia", 3, () => { let x, y; do { x = am(2, 10); y = am(2, 10); } while (x.join() === y.join()); return [...x, "/", ...y]; }),
    chps("hoply", 3, () => { const [a, b] = am(3, 13), [c, e] = pstg(3, 11); const A = a < 0 ? "(" + ps(a, b) + ")" : ps(a, b); return [ps(a, b) + " · " + ps(c, e) + " + " + A + " · " + ps(e - c, e) + " = ?", [a, b], [[a * c, b * e], [2 * a, b], [a, 2 * b]], "Đặt " + ps(a, b) + " làm thừa số chung: " + ps(a, b) + " · (" + ps(c, e) + " + " + ps(e - c, e) + ") = " + ps(a, b) + " · 1 = <b>" + ps(a, b) + "</b>."]; }),
    d("cua", 4, () => { const [a, b] = pstg(2, 9), k = ng(3, 20); return S(ps(a, b) + " của " + b * k + " là bao nhiêu?", a * k, b * k + " · " + ps(a, b) + " = <b>" + a * k + "</b>."); }),
    d("nguoc", 4, () => { const [a, b] = pstg(2, 9), k = ng(3, 20); return S("Tìm một số, biết " + ps(a, b) + " của số đó bằng " + a * k, b * k, a * k + " : " + ps(a, b) + " = " + a * k + " · " + rg(b, a) + " = <b>" + b * k + "</b>."); }),
    d("sach", 4, () => { const [a, b] = pstg(3, 6), k = ng(8, 30); return S("Bạn Rùa đọc một quyển truyện dày " + b * k + " trang, đã đọc " + ps(a, b) + " quyển. Còn lại bao nhiêu trang chưa đọc?", (b - a) * k, "Đã đọc " + b * k + " · " + ps(a, b) + " = " + a * k + " (trang). Còn " + b * k + " − " + a * k + " = <b>" + (b - a) * k + "</b> (trang).", { dv: "trang" }); }),
    d("sach2", 4, () => { const [a, b] = pstg(3, 7), k = ng(8, 25); return S("Bạn Sóc đọc được " + ps(a, b) + " quyển truyện thì còn " + (b - a) * k + " trang. Quyển truyện dày bao nhiêu trang?", b * k, "Phần còn lại là 1 − " + ps(a, b) + " = " + ps(b - a, b) + " quyển, ứng với " + (b - a) * k + " trang. Cả quyển: " + (b - a) * k + " : " + ps(b - a, b) + " = <b>" + b * k + "</b> (trang).", { dv: "trang" }); }, true)
  ],
  cap: () => Array.from({ length: 70 }, () => mot([() => { const x = cd(mot(["+", "-"])), r = tinhps(...x); return [v(...r), v(x[0], x[1]) + " " + (x[2] === "-" ? "−" : "+") + " " + (x[3] < 0 ? "(" + v(x[3], x[4]) + ")" : v(x[3], x[4])), "c"]; }, () => { const [a, b] = am(2, 9), k = ng(2, 9); return [v(a, b), "rút gọn " + v(a * k, b * k), "r"]; }, () => { const x = [...am(2, 7), "*", ...am(2, 7)], r = tinhps(...x); return [v(...r), v(x[0], x[1]) + " · " + (x[3] < 0 ? "(" + v(x[3], x[4]) + ")" : v(x[3], x[4])), "n"]; }])())
});
}

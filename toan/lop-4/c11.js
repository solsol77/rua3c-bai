/* Lớp 4, chủ đề 11: Phép cộng, phép trừ phân số */
{
const { d, S, Ch, chps, pst, pstg, ps, rg, tinhps, phan, ucln, ng, mot, ti } = TOAN.D;
const cung = p => () => { const m = ng(3, 15), a = ng(1, m - 1), b = p === "+" ? ng(1, m) : ng(1, a); return p === "-" && a === b ? [m - 1, m, "-", 1, m] : [a, m, p, b, m]; };
const khac = p => () => { for (;;) { const m = ng(2, 6), k = ng(2, 5), a = ng(1, m - 1), c = ng(1, m * k - 1); let x = [a, m, p, c, m * k]; if (Math.random() < .5) x = [c, m * k, p, a, m]; if (ucln(x[0], x[1]) > 1 || ucln(x[3], x[4]) > 1) continue; if (p === "+" || x[0] / x[1] > x[3] / x[4]) return x; } };
const nguyen = () => { const [a, b] = pstg(2, 8), n = ng(1, 5); return mot([[n, 1, "+", a, b], [n, 1, "-", a, b], [a, b, "+", n, 1]]); };
const f = ([a, b, o, c, e]) => { const r = tinhps(a, b, o, c, e), v = (x, y) => y === 1 ? String(x) : x + "/" + y; return [v(...r), v(a, b) + (o === "-" ? " − " : " + ") + v(c, e), o]; };
TOAN.chuong(11, {
  bai: ["Cộng phân số", "Trừ phân số", "Bài toán"],
  the: [
    { b: 0, ten: "Cộng cùng mẫu số", ghi: "Cộng hai tử số, <b>giữ nguyên mẫu số</b>. Không cộng hai mẫu với nhau.", hinh: phan(5, 3), vd: ["$\\f{1}{5} + \\f{2}{5} = \\f{3}{5}$"] },
    { b: 0, ten: "Cộng khác mẫu số", ghi: "Quy đồng mẫu số rồi cộng, xong nhớ rút gọn.", vd: ["$\\f{1}{2} + \\f{1}{4} = \\f{2}{4} + \\f{1}{4} = \\f{3}{4}$"] },
    { b: 1, ten: "Trừ phân số", ghi: "Cùng mẫu thì trừ hai tử số, giữ nguyên mẫu. Khác mẫu thì quy đồng trước.", vd: ["$\\f{5}{6} - \\f{1}{3} = \\f{5}{6} - \\f{2}{6} = \\f{3}{6} = \\f{1}{2}$"] },
    { b: 1, ten: "Có số tự nhiên", ghi: "Viết số tự nhiên thành phân số cùng mẫu rồi tính.", vd: ["1 − $\\f{2}{7}$ = $\\f{7}{7} - \\f{2}{7} = \\f{5}{7}$"] }
  ],
  dang: [
    pst("congcung", 0, cung("+")), pst("congkhac", 0, khac("+")), pst("nguyen", 0, nguyen), pst("trucung", 1, cung("-")), pst("trukhac", 1, khac("-")),
    d("thieu", 1, () => { const m = ng(5, 15), a = ng(1, m - 2), b = ng(1, m - 1 - a); return S(ps(a, m) + " + $\\f{?}{" + m + "}$ = " + ps(a + b, m) + ". Số thay cho dấu ? là số nào?", b, "Lấy " + ps(a + b, m) + " − " + ps(a, m) + " = $\\f{" + b + "}{" + m + "}$ nên dấu ? là <b>" + b + "</b>."); }),
    chps("conlai", 2, () => { const m = ng(5, 12), a = ng(1, m - 2); return ["Bể đầy nước, đã dùng " + ps(a, m) + " bể. Hỏi còn lại mấy phần bể nước?", [m - a, m], [[a, m], [m - a - 1, m], [m - a, a], [m, a]], "Cả bể là 1 = " + ps(m, m) + ". Còn lại: " + ps(m, m) + " − " + ps(a, m) + " = <b>" + rg(m - a, m) + "</b> (bể)."]; }),
    chps("haingay", 2, () => { const [a, m, , c, e] = (() => { let x; do { x = khac("+")(); } while (x[0] / x[1] + x[3] / x[4] >= 1); return x; })(), r = tinhps(a, m, "+", c, e); return ["Ngày đầu sửa được " + ps(a, m) + " con đường, ngày sau sửa được " + ps(c, e) + " con đường. Cả hai ngày sửa được mấy phần con đường?", r, [[a + c, m + e], [r[1] - r[0], r[1]], [r[0] + 1, r[1]]], "Cộng hai phân số: " + ps(a, m) + " + " + ps(c, e) + " = <b>" + rg(...r) + "</b> (con đường)."]; }),
    chps("hon", 2, () => { const [a, m, , c, e] = khac("-")(), r = tinhps(a, m, "-", c, e); return ["Sợi dây đỏ dài " + ps(a, m) + " m, sợi dây xanh dài " + ps(c, e) + " m. Sợi đỏ dài hơn sợi xanh bao nhiêu mét?", r, [[Math.abs(a - c) || 1, Math.max(m, e)], [r[0] + 1, r[1]], tinhps(a, m, "+", c, e)], ps(a, m) + " − " + ps(c, e) + " = <b>" + rg(...r) + "</b> (m)."]; }),
    chps("baso", 2, () => { const m = ng(7, 15), a = ng(1, 5), b = ng(1, 5), c = ng(1, a + b - 1); return [ps(a, m) + " + " + ps(b, m) + " − " + ps(c, m) + " = ?", [a + b - c, m], [[a + b + c, m], [a + b - c, 3 * m], [a + b - c + 1, m]], "Cùng mẫu số nên tính trên tử: " + a + " + " + b + " − " + c + " = " + (a + b - c) + ". Kết quả <b>" + rg(a + b - c, m) + "</b>."]; }, { kho: true })
  ],
  cap: () => Array.from({ length: 60 }, () => f(mot([cung("+"), cung("-"), khac("+"), khac("-")])()))
});
}

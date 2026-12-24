/* Lớp 5, chủ đề 1: Ôn tập và bổ sung */
{
const { d, S, Ch, chps, pst, ssps, pstg, rutgon, ps, rg, tinhps, tinh, hang, lamtron, hai2, ng, mot, tron, ti, ucln, bcnn } = TOAN.D;
const n7 = () => ng(1000000, 9999999), khac = o => { let a, b, c, e; do { [a, b] = pstg(3, 9); [c, e] = pstg(3, 9); } while (b === e || a / b <= c / e); return [a, b, o, c, e]; };
const hs = (n, a, b) => "$" + n + "\\f{" + a + "}{" + b + "}$";
const tp = () => { const m = mot([10, 100, 1000]); let a; do { a = ng(1, m * 2); } while (a % 10 === 0); return [a, m]; };
const f = (a, b, o, c, e) => { const r = tinhps(a, b, o, c, e), v = (x, y) => y === 1 ? String(x) : x + "/" + y; return [v(...r), v(a, b) + " " + o + " " + v(c, e), o]; };
TOAN.chuong(1, {
  bai: ["Số tự nhiên và các phép tính", "Phân số. Phân số thập phân", "Cộng, trừ, nhân, chia phân số", "Hỗn số"],
  the: [
    { b: 0, ten: "Thứ tự tính", ghi: "Trong ngoặc trước; nhân, chia trước; cộng, trừ sau; cùng loại thì từ trái sang phải." },
    { b: 1, ten: "Phân số thập phân", ghi: "Phân số có mẫu số là 10, 100, 1 000…", vd: ["$\\f{3}{5} = \\f{3 * 2}{5 * 2} = \\f{6}{10}$", "$\\f{7}{25} = \\f{28}{100}$"] },
    { b: 2, ten: "Cộng, trừ khác mẫu số", ghi: "Quy đồng mẫu số. Khi không thấy mẫu chung nhỏ thì lấy tích hai mẫu.", vd: ["$\\f{2}{3} + \\f{1}{4} = \\f{8}{12} + \\f{3}{12} = \\f{11}{12}$"] },
    { b: 3, ten: "Hỗn số", ghi: "Hỗn số gồm phần nguyên và phần phân số (bé hơn 1). Đổi ra phân số: phần nguyên nhân mẫu, cộng tử.", vd: ["$2\\f{1}{4} = \\f{2 * 4 + 1}{4} = \\f{9}{4}$"] }
  ],
  dang: [
    hang("hang", 0, n7), lamtron("lamtron", 0, n7, [4, 5]), tinh("nhan", 0, () => [ng(120, 980), "*", ng(12, 99)]), tinh("chia", 0, () => { const b = ng(12, 60); return [b * ng(30, 400), "/", b]; }),
    hai2("bt", 0, () => mot([() => [ng(500, 2000), "+", ng(20, 90), "*", ng(12, 40)], () => { const c = ng(12, 30); return [ng(2000, 5000), "-", c * ng(20, 60), "/", c]; }, () => [ng(20, 90), "+", ng(20, 90), "*", ng(12, 30), 1]])()),
    rutgon("rutgon", 1, () => [...pstg(3, 12), ng(2, 9)]), ssps("ss", 1, () => { let a, b, c, e; do { [a, b] = pstg(3, 9); [c, e] = pstg(3, 9); } while (b === e); return [a, b, c, e]; }),
    d("doitp", 1, () => { const [b, m] = mot([[5, 10], [2, 10], [4, 100], [25, 100], [20, 100], [50, 100], [125, 1000], [8, 1000]]), k = m / b; let a; do { a = ng(1, b + 3); } while (ucln(a, b) > 1); return S("Viết thành phân số thập phân: " + ps(a, b) + " = $\\f{?}{" + m + "}$. Số thay cho dấu ? là số nào?", a * k, "Nhân cả tử và mẫu với " + k + ": " + a + " × " + k + " = <b>" + a * k + "</b>."); }),
    d("chontp", 1, () => { const [a, m] = tp(); return Ch("Phân số nào là phân số thập phân?", ps(a, m), tron([3, 7, 12, 15, 30, 25, 110, 210]).slice(0, 3).map(x => ps(ng(1, x - 1), x)), "Phân số thập phân có mẫu số là 10, 100, 1 000…"); }),
    pst("cong", 2, () => khac("+")), pst("tru", 2, () => khac("-")), pst("nhanps", 2, () => [...pstg(2, 9, 2), "*", ...pstg(2, 9, 2)]), pst("chiaps", 2, () => { const a = pstg(2, 9, 2); let b; do { b = pstg(2, 9, 2); } while (a.join() === b.join()); return [...a, "/", ...b]; }),
    chps("hsps", 3, () => { const [a, b] = pstg(2, 9), n = ng(1, 6); return ["Đổi hỗn số " + hs(n, a, b) + " thành phân số", [n * b + a, b], [[n * a + b, b], [n + a, b], [n * b, a], [n * b + a + 1, b]], n + " × " + b + " + " + a + " = " + (n * b + a) + ", giữ nguyên mẫu số: <b>" + ps(n * b + a, b) + "</b>."]; }, { nguyen: true }),
    d("pshs", 3, () => { const [a, b] = pstg(3, 9), n = ng(1, 6), D = hs(n, a, b); return Ch("Đổi phân số " + ps(n * b + a, b) + " thành hỗn số", D, [hs(n + 1, a, b), a === n ? hs(n, b - a, b === 2 * a ? b + 1 : b) : hs(a, n < b ? n : 1, b), hs(n, a, b + 1), hs(n + 2, a, b)], n * b + a + " : " + b + " được " + n + " dư " + a + ": <b>" + D + "</b>."); }),
    d("hstp", 3, () => { const n = ng(1, 9), a = ng(1, 9); return S(hs(n, a, 10) + " bằng bao nhiêu phần mười?", n * 10 + a, n + " là " + n * 10 + " phần mười, thêm " + a + " phần mười: <b>" + (n * 10 + a) + "</b> phần mười."); })
  ],
  cap: () => Array.from({ length: 60 }, () => mot([() => f(...khac("+")), () => f(...khac("-")), () => { const [a, b] = pstg(2, 9), k = ng(2, 9); return [a + "/" + b, "rút gọn " + a * k + "/" + b * k, "r"]; }, () => { const [a, b] = pstg(2, 9), n = ng(1, 5); return [n * b + a + "/" + b, n + " và " + a + "/" + b, "+"]; }])())
});
}

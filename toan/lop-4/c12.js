/* Lớp 4, chủ đề 12: Phép nhân, phép chia phân số */
{
const { d, S, Ch, chps, pst, pstg, ps, rg, tinhps, ng, mot, ti } = TOAN.D;
const p2 = () => pstg(2, 9, 2), nh = () => [...p2(), "*", ...p2()], ch = () => { let a, b; do { a = p2(); b = p2(); } while (a.join() === b.join()); return [...a, "/", ...b]; }, ngu = () => { const a = p2(), n = ng(2, 9); return mot([[...a, "*", n, 1], [n, 1, "*", ...a], [...a, "/", n, 1], [n, 1, "/", ...a]]); };
const f = ([a, b, o, c, e]) => { const r = tinhps(a, b, o, c, e), v = (x, y) => y === 1 ? String(x) : x + "/" + y; return [v(...r), v(a, b) + (o === "*" ? " × " : " : ") + v(c, e), o]; };
TOAN.chuong(12, {
  bai: ["Nhân phân số", "Chia phân số", "Tìm phân số của một số"],
  the: [
    { b: 0, ten: "Nhân phân số", ghi: "Tử nhân tử, mẫu nhân mẫu. <b>Không cần quy đồng.</b>", vd: ["$\\f{2}{3}$ × $\\f{4}{5}$ = $\\f{8}{15}$", "3 × $\\f{2}{7}$ = $\\f{6}{7}$"] },
    { b: 1, ten: "Chia phân số", ghi: "Lấy phân số thứ nhất nhân với phân số thứ hai <b>đảo ngược</b>.", vd: ["$\\f{2}{3}$ : $\\f{4}{5}$ = $\\f{2}{3}$ × $\\f{5}{4}$ = $\\f{10}{12} = \\f{5}{6}$"] },
    { b: 2, ten: "Phân số của một số", ghi: "Lấy số đó nhân với phân số.", vd: ["$\\f{2}{3}$ của 12 là 12 × $\\f{2}{3}$ = <b>8</b>"] }
  ],
  dang: [
    pst("nhan", 0, nh), pst("nguyen", 0, ngu), pst("chia", 1, ch),
    chps("dao", 1, () => { const [a, b] = pstg(3, 12); return ["Phân số đảo ngược của " + ps(a, b) + " là", [b, a], [[a, b], [b, a + 1], [b - a, a], [b + 1, a]], "Đổi chỗ tử số và mẫu số: <b>" + rg(b, a) + "</b>."]; }),
    chps("dientich", 0, () => { const [a, b] = pstg(2, 9), [c, e] = pstg(2, 9); return ["Hình chữ nhật dài " + ps(a, b) + " m, rộng " + ps(c, e) + " m. Diện tích là bao nhiêu mét vuông?", [a * c, b * e], [[a * e + c * b, b * e], [2 * (a * e + c * b), b * e], [a * e, b * c]], "Dài nhân rộng: " + ps(a, b) + " × " + ps(c, e) + " = <b>" + rg(a * c, b * e) + "</b> (m²)."]; }),
    chps("timx", 1, () => { const [a, b] = p2(), [c, e] = p2(), r = [a * e, b * c]; return [ps(c, e) + " × ? = " + ps(a, b), r, [[a * c, b * e], [b * c, a * e], [a * e + 1, b * c]], "Lấy tích chia cho thừa số đã biết: " + ps(a, b) + " : " + ps(c, e) + " = <b>" + rg(...r) + "</b>."]; }),
    d("cuaso", 2, () => { const [a, b] = pstg(2, 9), k = ng(2, 20), v = mot(["kg", "m", "l", "học sinh"]); return S(ps(a, b) + " của " + b * k + " " + v + " là bao nhiêu?", a * k, b * k + " × " + ps(a, b) + ": lấy " + b * k + " : " + b + " × " + a + " = <b>" + a * k + "</b> (" + v + ").", { dv: v === "học sinh" ? "bạn" : v }); }),
    d("conlai", 2, () => { const [a, b] = pstg(3, 8), k = ng(3, 20); return S("Quyển truyện có " + b * k + " trang. An đã đọc " + ps(a, b) + " số trang. Hỏi còn bao nhiêu trang chưa đọc?", b * k - a * k, "Đã đọc: " + b * k + " × " + ps(a, b) + " = " + a * k + " (trang). Còn lại: " + b * k + " − " + a * k + " = <b>" + (b - a) * k + "</b> (trang).", { dv: "trang" }); }),
    d("chuvi", 2, () => { const [a, b] = pstg(2, 6), k = ng(3, 12); return S("Hình chữ nhật có chiều dài " + b * k + " cm, chiều rộng bằng " + ps(a, b) + " chiều dài. Tính chu vi", 2 * (a + b) * k, "Chiều rộng: " + b * k + " × " + ps(a, b) + " = " + a * k + " (cm). Chu vi: (" + b * k + " + " + a * k + ") × 2 = <b>" + 2 * (a + b) * k + "</b> (cm).", { dv: "cm" }); }),
    chps("hop", 1, () => { const [a, b] = pstg(2, 6), [c, e] = pstg(2, 5), n = ng(2, 5), r = tinhps(a * c, b * e, "*", n, 1); return [ps(a, b) + " × " + ps(c, e) + " × " + n + " = ?", r, [[a * c, b * e], [a * c + n, b * e], [a * c, b * e * n]], "Tử: " + a + " × " + c + " × " + n + "; mẫu: " + b + " × " + e + ". Rút gọn được <b>" + rg(...r) + "</b>."]; }, { kho: true })
  ],
  cap: () => Array.from({ length: 60 }, () => f(mot([nh, ch, ngu])()))
});
}

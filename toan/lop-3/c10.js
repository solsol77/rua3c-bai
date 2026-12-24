/* Lớp 3, chủ đề 10: Cộng, trừ, nhân, chia trong phạm vi 10 000 */
{
const { d, S, tinh, thieu, dst, ss, capn, ng, mot, loi, hai2, pt, ti } = TOAN.D;
const c = () => { const a = ng(1050, 8500); return [a, "+", ng(150, 9999 - a)]; }, t = () => { const a = ng(2000, 9999); return [a, "-", ng(500, a - 200)]; }, nh = () => { const b = ng(2, 7); return [ng(1001, Math.floor(9999 / b)), "*", b]; }, ch = () => { const b = ng(2, 9); return [ng(Math.ceil(1000 / b), Math.floor(9999 / b)) * b, "/", b]; };
const tr = () => { const a = ng(1, 8), b = ng(1, 9 - a); return mot([[a * 1000, "+", b * 1000], [(a + b) * 1000, "-", b * 1000], [ng(1, 4) * 1000, "*", 2], [ng(1, 4) * 2000, "/", 2]]); };
TOAN.chuong(10, {
  bai: ["Cộng, trừ", "Nhân", "Chia", "Biểu thức và bài toán"],
  the: [
    { b: 0, ten: "Cộng, trừ số có bốn chữ số", ghi: "Đặt thẳng cột, tính từ phải sang trái, nhớ như với số có ba chữ số.", vd: ["3 475 + 2 618 = <b>6 093</b>", "6 093 − 2 618 = <b>3 475</b>"] },
    { b: 1, ten: "Nhân với số có một chữ số", ghi: "Nhân từng hàng từ phải sang trái, có nhớ thì cộng thêm.", vd: ["1 426 × 3 = <b>4 278</b>"] },
    { b: 2, ten: "Chia cho số có một chữ số", ghi: "Chia từ trái sang phải. Lượt nào không chia được thì viết 0 ở thương.", vd: ["4 218 : 6 = <b>703</b>"] },
    { b: 3, ten: "Bài toán hai bước", ghi: "Đọc xem đề hỏi gì, còn thiếu số nào thì tính số đó trước." }
  ],
  dang: [
    tinh("cong", 0, c), tinh("tru", 0, t), dst("ds", 0, () => mot([c, t])()), thieu("tim", 0, () => mot([() => { const a = ng(10, 60) * 100; return [a, "+", ng(5, 30) * 100]; }, () => { const a = ng(50, 99) * 100; return [a, "-", ng(5, 40) * 100]; }])()), tinh("tron", 0, tr, { so: true }),
    tinh("nhan", 1, nh), dst("dsnhan", 1, nh), loi("vannhan", 1, () => { const [a, , b] = nh(); return ["Một vòng hồ dài " + ti(a) + " m. Chạy " + b + " vòng thì được bao nhiêu mét?", a, "*", b, "m"]; }),
    tinh("chia", 2, ch), dst("dschia", 2, ch), loi("vanchia", 2, () => { const [a, , b] = ch(); return ["Chia đều " + ti(a) + " cây giống cho " + b + " xã. Hỏi mỗi xã nhận bao nhiêu cây giống?", a, "/", b, "cây"]; }),
    hai2("bt", 3, () => mot([() => { const b = ng(2, 5); return [ng(1000, 5000), "+", ng(101, 900), "*", b]; }, () => { const b = ng(2, 5), q = ng(110, 900); return [ng(1000, 5000), "-", q * b, "/", b]; }, () => [ng(500, 1200), "+", ng(300, 900), "*", ng(2, 4), 1]])()),
    d("haibuoc", 3, () => { const a = ng(400, 1500), k = ng(2, 4); return S("Kho A có " + ti(a) + " kg thóc, kho B có gấp " + k + " lần kho A. Hỏi cả hai kho có bao nhiêu ki-lô-gam thóc?", a * (k + 1), "Kho B: " + ti(a) + " × " + k + " = " + ti(a * k) + " (kg). Cả hai kho: " + ti(a) + " + " + ti(a * k) + " = <b>" + ti(a * (k + 1)) + "</b> (kg).", { dv: "kg" }); }),
    d("rutve", 3, () => { const n = ng(3, 8), m = ng(105, 900), k = ng(2, 9); return n === k ? S(n + " xe chở " + ti(n * m) + " kg. Một xe chở bao nhiêu ki-lô-gam?", m, ti(n * m) + " : " + n + " = <b>" + ti(m) + "</b> (kg).", { dv: "kg" }) : S(n + " xe như nhau chở " + ti(n * m) + " kg hàng. Hỏi " + k + " xe như thế chở bao nhiêu ki-lô-gam hàng?", k * m, "Một xe: " + ti(n * m) + " : " + n + " = " + ti(m) + " (kg). " + k + " xe: " + ti(m) + " × " + k + " = <b>" + ti(k * m) + "</b> (kg).", { dv: "kg" }); }, true)
  ],
  cap: () => capn(60, () => mot([c, t, tr, tr, nh, ch])())
});
}

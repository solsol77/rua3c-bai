/* Lớp 3, chủ đề 4: Phép nhân, phép chia trong phạm vi 100 */
{
const { d, S, Ch, tinh, thieu, dst, ss, capn, ng, mot, loi, pt, tron, hai } = TOAN.D;
const nh = () => { const b = ng(2, 7), a = ng(11, Math.floor(99 / b)); return [a, "*", b]; }, ch = () => { const [a, , b] = nh(); return [a * b, "/", b]; }, du = () => { const b = ng(2, 9), q = ng(2, 10), r = ng(1, b - 1); return [b * q + r, b, q, r]; };
TOAN.chuong(4, {
  bai: ["Nhân số có hai chữ số", "Gấp lên, giảm đi một số lần", "Chia hết, chia có dư", "Chia số có hai chữ số"],
  the: [
    { b: 0, ten: "Nhân từ hàng đơn vị", ghi: "Nhân từng hàng từ phải sang trái, nhớ sang hàng chục nếu được từ 10 trở lên.", vd: ["26 × 3: 3 × 6 = 18, viết 8 nhớ 1; 3 × 2 = 6, thêm 1 là 7. Kết quả <b>78</b>"] },
    { b: 1, ten: "Gấp và giảm", ghi: "Gấp một số lên nhiều lần thì <b>nhân</b>. Giảm một số đi nhiều lần thì <b>chia</b>.", vd: ["Gấp 6 lên 4 lần: 6 × 4 = 24", "Giảm 24 đi 4 lần: 24 : 4 = 6"] },
    { b: 1, ten: "Hơn đơn vị khác với gấp lần", ghi: "Nhiều hơn 3 thì cộng 3. Gấp 3 lần thì nhân 3." },
    { b: 2, ten: "Phép chia có dư", ghi: "Số dư luôn <b>bé hơn số chia</b>.", vd: ["17 : 5 = 3 (dư 2) vì 5 × 3 + 2 = 17"] },
    { b: 3, ten: "Chia từ trái sang phải", ghi: "Chia hàng chục trước, còn dư thì gộp với hàng đơn vị.", vd: ["72 : 3: 7 chia 3 được 2 dư 1; 12 chia 3 được 4. Kết quả <b>24</b>"] }
  ],
  dang: [
    tinh("nhan", 0, nh), dst("dsnhan", 0, nh), tinh("tronchuc", 0, () => { const a = ng(1, 4); return [a * 10, "*", ng(2, Math.floor(9 / a))]; }),
    loi("van", 0, () => { const [a, , b] = nh(); return ["Mỗi thùng có " + a + " chai nước. Hỏi " + b + " thùng như thế có bao nhiêu chai nước?", a, "*", b, "chai"]; }),
    loi("gap", 1, () => { const a = ng(3, 15), k = ng(2, 6), [x, y] = hai(); return [x + " có " + a + " viên bi. Số bi của " + y + " gấp " + k + " lần số bi của " + x + ". Hỏi " + y + " có bao nhiêu viên bi?", a, "*", k, "viên"]; }),
    loi("giam", 1, () => { const a = ng(3, 12), k = ng(2, 6); return ["Mẹ có " + a * k + " quả cam, sau khi bán thì số cam giảm đi " + k + " lần. Hỏi mẹ còn bao nhiêu quả cam?", a * k, "/", k, "quả"]; }),
    d("maylan", 1, () => { const b = ng(2, 9), k = ng(2, 9); return S("Số " + b * k + " gấp mấy lần số " + b + "?", k, "Lấy số lớn chia số bé: " + b * k + " : " + b + " = <b>" + k + "</b> (lần).", { dv: "lần" }); }),
    d("honlan", 1, () => { const a = ng(4, 12), k = ng(2, 6), g = Math.random() < .5; return Ch((g ? "Gấp " + a + " lên " + k + " lần" : "Số lớn hơn " + a + " là " + k + " đơn vị") + " thì được số nào?", g ? a * k : a + k, [g ? a + k : a * k, a * k + k, Math.abs(a - k) || 1], g ? "Gấp lên thì nhân: " + pt(a, "*", k) + " = <b>" + a * k + "</b>." : "Hơn thì cộng: " + pt(a, "+", k) + " = <b>" + (a + k) + "</b>."); }),
    d("du", 2, () => { const [a, b, q, r] = du(), t = Math.random() < .5; return S("Phép chia " + a + " : " + b + " có " + (t ? "thương" : "số dư") + " là mấy?", t ? q : r, b + " × " + q + " = " + b * q + ", " + a + " − " + b * q + " = " + r + ". Vậy " + a + " : " + b + " = " + q + " (dư " + r + ")."); }),
    d("chondu", 2, () => { const [a, b, q, r] = du(), t = (q, r) => q + " (dư " + r + ")"; return Ch(a + " : " + b + " bằng bao nhiêu?", t(q, r), [t(q - 1, r + b), t(q + 1, r), t(q, r === 1 ? 2 : r - 1), t(q - 1, r)], "Vì " + b + " × " + q + " + " + r + " = " + a + ". Nhớ số dư phải bé hơn " + b + "."); }),
    d("sodu", 2, () => { const b = ng(3, 9); return S("Trong phép chia có dư, số chia là " + b + " thì số dư lớn nhất có thể là mấy?", b - 1, "Số dư bé hơn số chia nên lớn nhất là " + b + " − 1 = <b>" + (b - 1) + "</b>."); }),
    d("xehang", 2, () => { const [a, b, q] = du(); return S("Mỗi thuyền chở nhiều nhất " + b + " người. Cần ít nhất mấy thuyền để chở hết " + a + " người?", q + 1, a + " : " + b + " = " + q + " (dư " + (a - b * q) + "). Số người dư vẫn cần thêm 1 thuyền: " + q + " + 1 = <b>" + (q + 1) + "</b>.", { dv: "thuyền" }); }, true),
    tinh("chia", 3, ch), dst("dschia", 3, ch), thieu("tim", 3, ch), loi("vanchia", 3, () => { const [a, , b] = ch(); return ["Chia đều " + a + " quyển vở cho " + b + " nhóm. Hỏi mỗi nhóm được bao nhiêu quyển vở?", a, "/", b, "quyển"]; })
  ],
  cap: () => capn(50, () => mot([nh, ch])())
});
}

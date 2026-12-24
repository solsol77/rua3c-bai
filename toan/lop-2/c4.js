/* Lớp 2, chủ đề 4: Phép cộng, phép trừ (có nhớ) trong phạm vi 100 */
{
const { d, S, tinh, thieu, ss, dst, cap, ng, mot, pt, soDo, hai, DO, gtinh, bt } = TOAN.D;
const c1 = () => { const x = ng(2, 9); return [ng(1, 8) * 10 + x, "+", ng(11 - x, 9)]; }, c2 = () => { const x = ng(1, 9), y = ng(10 - x, 9), a = ng(1, 7), b = ng(1, 8 - a); return [a * 10 + x, "+", b * 10 + y]; };
const t1 = () => { const x = ng(0, 8); return [ng(2, 9) * 10 + x, "-", ng(x + 1, 9)]; }, t2 = () => { const x = ng(0, 8), a = ng(3, 9), b = ng(1, a - 2); return [a * 10 + x, "-", b * 10 + ng(x + 1, 9)]; };
TOAN.chuong(4, {
  bai: ["Cộng (có nhớ)", "Trừ (có nhớ)", "Bài toán"],
  the: [
    { b: 0, ten: "Cộng có nhớ", ghi: "Cộng hàng đơn vị được từ 10 trở lên thì viết đơn vị, nhớ 1 sang hàng chục.", vd: ["47 + 25: 7 + 5 = 12, viết 2 nhớ 1<br>4 + 2 = 6, thêm 1 là 7. Kết quả <b>72</b>"] },
    { b: 1, ten: "Trừ có nhớ", ghi: "Đơn vị không đủ trừ thì mượn 1 chục, rồi trả lại 1 vào hàng chục của số trừ.", vd: ["52 − 27: 12 − 7 = 5, nhớ 1<br>2 thêm 1 là 3, 5 − 3 = 2. Kết quả <b>25</b>"] },
    { b: 2, ten: "Nhiều hơn, ít hơn", ghi: "Tìm số lớn thì cộng, tìm số bé thì trừ. Vẽ sơ đồ để thấy rõ.", hinh: soDo("Gà", 35, "Vịt", 17, "con") }
  ],
  dang: [
    tinh("cong1", 0, c1), tinh("cong2", 0, c2), dst("dscong", 0, c2), thieu("thieucong", 0, c1),
    tinh("tru1", 1, t1), tinh("tru2", 1, t2), dst("dstru", 1, t2), thieu("thieutru", 1, t1),
    ss("ss", 1, () => { const [a, o, b] = mot([c2, t2])(), v = o === "+" ? a + b : a - b, c = v + mot([0, 1, -1, 10, -10]); return [pt(a, o, b), v, String(c), c]; }),
    d("van", 2, () => { const c = Math.random() < .5, [a, o, b] = c ? c2() : t2(), v = mot(DO), [x] = hai(); return S("Cửa hàng của " + x + " có " + a + " " + v + (c ? ", nhập thêm " : ", đã bán ") + b + " " + v + ". Hỏi cửa hàng " + (c ? "có tất cả" : "còn lại") + " bao nhiêu " + v + "?", c ? a + b : a - b, gtinh(a, o, b), { dv: v }); }),
    d("sodo", 2, () => { const c = Math.random() < .5, [a, o, b] = c ? c2() : t2(), [x, y] = hai(); return S(x + " hái được " + a + " bông hoa. " + y + " hái " + (c ? "nhiều hơn " : "ít hơn ") + x + " " + b + " bông. Hỏi " + y + " hái được bao nhiêu bông hoa?", c ? a + b : a - b, gtinh(a, o, b), { dv: "bông", hinh: soDo(x, a, y, c ? b : -b, "bông") }); }),
    d("ba", 2, () => { const [a, , b] = c2(), c = ng(5, 30); return S(a + " + " + b + " − " + c + " = ?", a + b - c, "Tính từ trái sang phải: " + a + " + " + b + " = " + (a + b) + "; " + (a + b) + " − " + c + " = <b>" + (a + b - c) + "</b>."); }),
    d("nguoc", 2, () => { const a = ng(20, 60), b = ng(12, 38), [x, y] = hai(); return S(x + " có " + (a + b) + " viên bi, nhiều hơn " + y + " " + b + " viên. Hỏi " + y + " có bao nhiêu viên bi?", a, x + " nhiều hơn " + y + ", tức là " + y + " ít hơn " + x + ", nên ta trừ: " + (a + b) + " − " + b + " = <b>" + a + "</b>.", { dv: "viên" }); }, true)
  ],
  cap: () => cap(Array.from({ length: 50 }, () => mot([c1, c2, t1, t2])()))
});
}

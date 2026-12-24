/* Lớp 1, chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100 */
{
const { d, S, Ch, tinh, thieu, ss, dst, cap, ng, mot, pt, ti, hai } = TOAN.D;
const c2 = () => { const a = ng(1, 8), b = ng(1, 9 - a), x = ng(0, 9), y = ng(0, 9 - x); return [a * 10 + x, "+", b * 10 + y]; }, c1 = () => { const x = ng(0, 8); return [ng(1, 9) * 10 + x, "+", ng(1, 9 - x)]; };
const t2 = () => { const a = ng(2, 9), b = ng(1, a), x = ng(0, 9), y = ng(0, x); return [a * 10 + x, "-", b * 10 + y]; }, t1 = () => { const x = ng(1, 9); return [ng(1, 9) * 10 + x, "-", ng(1, x)]; };
const DO = ["quả trứng", "con gà", "cái kẹo", "bông hoa", "quyển truyện", "cây rau"];
TOAN.chuong(8, {
  bai: ["Cộng với số có một chữ số", "Cộng số có hai chữ số", "Trừ", "Bài toán có lời văn"],
  the: [
    { b: 0, ten: "Đặt thẳng cột", ghi: "Hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục. Tính từ hàng đơn vị trước.", vd: ["43 + 5: 3 + 5 = 8, hạ 4. Kết quả <b>48</b>"] },
    { b: 1, ten: "Cộng hai số có hai chữ số", ghi: "Cộng đơn vị với đơn vị, chục với chục.", vd: ["34 + 25: 4 + 5 = 9, 3 + 2 = 5. Kết quả <b>59</b>"] },
    { b: 2, ten: "Trừ hai số có hai chữ số", ghi: "Trừ đơn vị cho đơn vị, chục cho chục.", vd: ["68 − 23: 8 − 3 = 5, 6 − 2 = 4. Kết quả <b>45</b>"] },
    { b: 3, ten: "Viết phép tính", ghi: "“Có tất cả”, “thêm” thì cộng. “Còn lại”, “bớt”, “cho đi” thì trừ." }
  ],
  dang: [
    tinh("cong1", 0, c1), tinh("tronchuc", 0, () => { const a = ng(1, 8); return [a * 10, "+", ng(1, 9 - a) * 10]; }), tinh("cong2", 1, c2), dst("dscong", 1, c2), thieu("thieu", 1, () => { const a = ng(1, 7) * 10; return [a, "+", ng(1, 9 - a / 10) * 10]; }),
    tinh("tru1", 2, t1), tinh("tru2", 2, t2), dst("dstru", 2, t2), ss("ss", 2, () => { const [a, o, b] = mot([c2, t2])(), v = o === "+" ? a + b : a - b, c = Math.max(0, v + mot([0, 1, -1, 10, -10])); return [pt(a, o, b), v, ti(c), c]; }),
    d("them", 3, () => { const [a, , b] = c2(), v = mot(DO), [x, y] = hai(); return S(x + " có " + a + " " + v + ", " + y + " có " + b + " " + v + ". Hỏi hai bạn có tất cả bao nhiêu " + v + "?", a + b, "Có tất cả thì cộng: " + pt(a, "+", b) + " = <b>" + (a + b) + "</b>.", { dv: v }); }),
    d("bot", 3, () => { const [a, , b] = t2(), v = mot(DO), [x] = hai(); return S(x + " có " + a + " " + v + ", " + x + " cho bạn " + b + " " + v + ". Hỏi " + x + " còn lại bao nhiêu " + v + "?", a - b, "Còn lại thì trừ: " + pt(a, "-", b) + " = <b>" + (a - b) + "</b>.", { dv: v }); }),
    d("ba", 3, () => { const a = ng(2, 5) * 10, b = ng(1, 3) * 10, c = ng(1, 4) * 10; return S(a + " + " + b + " − " + c + " = ?", a + b - c, "Tính từ trái sang phải: " + a + " + " + b + " = " + (a + b) + ", rồi " + (a + b) + " − " + c + " = <b>" + (a + b - c) + "</b>."); }, true)
  ],
  cap: () => cap(Array.from({ length: 50 }, () => mot([c1, c2, t1, t2])()))
});
}

/* Lớp 3, chủ đề 12: Cộng, trừ trong phạm vi 100 000 */
{
const { d, S, tinh, thieu, dst, ss, capn, ng, mot, loi, hai2, pt, ti } = TOAN.D;
const c = () => { const a = ng(10500, 80000); return [a, "+", ng(1500, 99999 - a)]; }, t = () => { const a = ng(20000, 99999); return [a, "-", ng(3000, a - 1000)]; };
const tr = () => { const a = ng(1, 8), b = ng(1, 9 - a), u = mot([10000, 1000]); return Math.random() < .5 ? [a * u, "+", b * u] : [(a + b) * u, "-", b * u]; };
TOAN.chuong(12, {
  bai: ["Phép cộng", "Phép trừ", "Biểu thức và bài toán"],
  the: [
    { b: 0, ten: "Cộng", ghi: "Đặt thẳng cột từng hàng, cộng từ phải sang trái, nhớ sang hàng bên trái.", vd: ["36 472 + 25 819 = <b>62 291</b>"] },
    { b: 1, ten: "Trừ", ghi: "Trừ từ phải sang trái. Thử lại bằng phép cộng: hiệu + số trừ = số bị trừ.", vd: ["62 291 − 25 819 = <b>36 472</b>"] },
    { b: 2, ten: "Nhẩm số tròn nghìn", ghi: "Coi nghìn là đơn vị đếm.", vd: ["45 000 + 20 000: 45 nghìn + 20 nghìn = 65 nghìn"] }
  ],
  dang: [
    tinh("cong", 0, c), dst("dscong", 0, c), tinh("tron", 0, tr, { so: true }), loi("vancong", 0, () => { const [a, , b] = c(); return ["Xã A có " + ti(a) + " người, xã B có " + ti(b) + " người. Hỏi cả hai xã có bao nhiêu người?", a, "+", b, "người"]; }),
    tinh("tru", 1, t), dst("dstru", 1, t), thieu("tim", 1, () => mot([() => { const a = ng(10, 60) * 1000; return [a, "+", ng(5, 30) * 1000]; }, () => { const a = ng(50, 99) * 1000; return [a, "-", ng(5, 40) * 1000]; }])()), ss("ss", 1, () => { const [a, o, b] = tr(), v = o === "+" ? a + b : a - b, w = v + mot([0, 1, -1, 1000, -1000]); return [pt(a, o, b), v, ti(w), w]; }),
    loi("vantru", 1, () => { const [a, , b] = t(); return ["Kho có " + ti(a) + " kg xi măng, đã xuất " + ti(b) + " kg. Hỏi kho còn lại bao nhiêu ki-lô-gam?", a, "-", b, "kg"]; }),
    hai2("bt", 2, () => mot([() => [ng(40, 90) * 1000, "-", ng(5, 30) * 1000, "+", ng(1, 9) * 1000], () => [ng(60, 90) * 1000, "-", ng(5, 20) * 1000, "+", ng(5, 30) * 1000, 2], () => [ng(20, 50) * 1000, "+", ng(2, 9) * 1000, "*", ng(2, 5)]])()),
    d("haibuoc", 2, () => { const a = ng(120, 300) * 100, b = ng(20, 90) * 100; return S("Buổi sáng có " + ti(a) + " lượt khách, buổi chiều nhiều hơn buổi sáng " + ti(b) + " lượt. Hỏi cả ngày có bao nhiêu lượt khách?", 2 * a + b, "Buổi chiều: " + ti(a) + " + " + ti(b) + " = " + ti(a + b) + ". Cả ngày: " + ti(a) + " + " + ti(a + b) + " = <b>" + ti(2 * a + b) + "</b>.", { dv: "lượt" }); })
  ],
  cap: () => capn(60, () => mot([tr, tr, tr, c, t])())
});
}

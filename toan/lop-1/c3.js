/* Lớp 1, chủ đề 3: Phép cộng, phép trừ trong phạm vi 10 */
{
const { d, S, Ch, tinh, thieu, ss, dst, cap, ng, mot, tron, dem, khung10, pt, hai, gtinh } = TOAN.D;
const cong = () => { const s = ng(2, 10), a = ng(0, s); return [a, "+", s - a]; }, tru = () => { const a = ng(1, 10), b = ng(0, a); return [a, "-", b]; };
const VAT = [["apple", "quả táo"], ["duck", "con vịt"], ["fish", "con cá"], ["star", "ngôi sao"], ["carrot", "củ cà rốt"]];
TOAN.chuong(3, {
  bai: ["Phép cộng", "Phép trừ", "Cộng, trừ và bài toán"],
  the: [
    { b: 0, ten: "Gộp lại thì cộng", ghi: "Gộp hai nhóm vào nhau, ta làm phép cộng.", hinh: khung10(3, 2), vd: ["3 + 2 = <b>5</b>"] },
    { b: 0, ten: "Cộng với 0", ghi: "Số nào cộng với 0 cũng bằng chính số đó.", vd: ["6 + 0 = 6"] },
    { b: 1, ten: "Bớt đi thì trừ", ghi: "Lấy bớt ra, ta làm phép trừ.", hinh: khung10(7, 0, 3), vd: ["7 − 3 = <b>4</b>"] },
    { b: 1, ten: "Trừ đi 0, trừ hết", ghi: "Trừ đi 0 thì giữ nguyên. Hai số bằng nhau trừ nhau thì hết, còn 0.", vd: ["8 − 0 = 8", "5 − 5 = 0"] },
    { b: 2, ten: "Cộng và trừ là bạn của nhau", ghi: "Từ 4 + 3 = 7, em biết luôn hai phép trừ:", vd: ["7 − 3 = 4", "7 − 4 = 3"] }
  ],
  dang: [
    tinh("cong", 0, cong), dst("dscong", 0, cong),
    d("hinhcong", 0, () => { const a = ng(1, 5), b = ng(1, 5); return S("Có tất cả bao nhiêu chấm tròn?", a + b, a + " chấm vàng gộp với " + b + " chấm xanh: " + pt(a, "+", b) + " = <b>" + (a + b) + "</b>.", { hinh: khung10(a, b) }); }),
    thieu("thieucong", 0, () => { const a = ng(1, 8), b = ng(1, 10 - a); return [a, "+", b]; }),
    tinh("tru", 1, tru), dst("dstru", 1, tru),
    d("hinhtru", 1, () => { const a = ng(3, 10), b = ng(1, a - 1); return S("Còn lại mấy chấm chưa gạch?", a - b, "Có " + a + " chấm, gạch " + b + " chấm: " + pt(a, "-", b) + " = <b>" + (a - b) + "</b>.", { hinh: khung10(a, 0, b) }); }),
    thieu("thieutru", 1, () => { const a = ng(3, 10), b = ng(1, a - 1); return [a, "-", b]; }),
    d("them", 2, () => { const a = ng(1, 7), b = ng(1, 10 - a), v = mot(VAT); return S("Có " + a + " " + v[1] + ", thêm " + b + " " + v[1] + " nữa. Có tất cả mấy " + v[1] + "?", a + b, "Thêm vào thì cộng: " + pt(a, "+", b) + " = <b>" + (a + b) + "</b>.", { hinh: dem(a, v[0]) }); }),
    d("bot", 2, () => { const a = ng(3, 10), b = ng(1, a - 1), v = mot(VAT.slice(1)), [x] = hai(); return S("Có " + a + " " + v[1] + ", bớt đi " + b + " " + v[1] + ". Còn lại mấy " + v[1] + "?", a - b, "Bớt đi thì trừ: " + pt(a, "-", b) + " = <b>" + (a - b) + "</b>.", { hinh: dem(a, v[0]) }); }),
    ss("ss", 2, () => { const f = mot([cong, tru]), [a, o, b] = f(), v = o === "+" ? a + b : a - b, c = Math.max(0, Math.min(10, v + ng(-1, 1))); return [pt(a, o, b), v, String(c), c]; }),
    d("ba", 2, () => { const a = ng(1, 5), b = ng(1, 4), c = ng(1, a + b); return S(a + " + " + b + " − " + c + " = ?", a + b - c, "Tính từ trái sang phải: " + a + " + " + b + " = " + (a + b) + ", rồi " + (a + b) + " − " + c + " = <b>" + (a + b - c) + "</b>."); }, true)
  ],
  cap: () => { const r = []; for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) { if (a + b <= 10) r.push([a, "+", b]); if (a >= b) r.push([a, "-", b]); } return cap(r); }
});
}

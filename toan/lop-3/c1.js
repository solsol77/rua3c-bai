/* Lớp 3, chủ đề 1: Ôn tập và bổ sung */
{
const { d, S, tinh, thieu, ss, xep, cap, ng, mot, tongcs, loi, docso, phan, hai } = TOAN.D;
const n3 = () => ng(100, 999), c = () => { const a = ng(105, 700); return [a, "+", ng(50, 999 - a)]; }, t = () => { const a = ng(300, 999); return [a, "-", ng(50, a - 50)]; };
const nh = () => [ng(2, 5), "*", ng(1, 10)], ch = () => { const b = ng(2, 5); return [b * ng(1, 10), "/", b]; };
TOAN.chuong(1, {
  bai: ["Các số đến 1 000", "Cộng, trừ. Tìm số chưa biết", "Bảng nhân, bảng chia 2, 3, 4, 5"],
  the: [
    { b: 0, ten: "Cấu tạo số", ghi: "Mỗi số có ba chữ số gồm trăm, chục, đơn vị.", vd: ["536 = 500 + 30 + 6"] },
    { b: 1, ten: "Tìm thành phần chưa biết", ghi: "Số hạng = tổng − số hạng kia. Số bị trừ = hiệu + số trừ. Số trừ = số bị trừ − hiệu.", vd: ["? + 25 = 60 → 60 − 25 = <b>35</b>", "? − 25 = 60 → 60 + 25 = <b>85</b>"] },
    { b: 2, ten: "Bảng nhân 3", ghi: "3, 6, 9, 12, 15, 18, 21, 24, 27, 30 (đếm thêm 3)" },
    { b: 2, ten: "Bảng nhân 4", ghi: "4, 8, 12, 16, 20, 24, 28, 32, 36, 40 (gấp đôi bảng 2)" },
    { b: 2, ten: "Từ nhân sang chia", ghi: "Biết 4 × 7 = 28 thì có 28 : 4 = 7 và 28 : 7 = 4." }
  ],
  dang: [
    docso("doc", 0, n3), tongcs("tong", 0, n3), ss("ss", 0, () => { const a = n3(), b = Math.max(100, Math.min(999, a + mot([0, 1, -1, 10, -10, 90, -90]))); return [String(a), a, String(b), b, "So từng hàng từ trái sang phải."]; }), xep("xep", 0, n3),
    tinh("cong", 1, c), tinh("tru", 1, t), thieu("tim", 1, () => mot([() => { const a = ng(15, 60); return [a, "+", ng(10, 40)]; }, () => { const a = ng(40, 99); return [a, "-", ng(10, a - 10)]; }])()),
    loi("van", 1, () => { const [a, o, b] = mot([c, t])(); return ["Buổi sáng cửa hàng bán " + a + " kg gạo, buổi chiều bán " + (o === "+" ? "nhiều hơn " : "ít hơn ") + "buổi sáng " + b + " kg. Hỏi buổi chiều bán bao nhiêu ki-lô-gam gạo?", a, o, b, "kg"]; }),
    tinh("nhan", 2, nh, { so: true }), tinh("chia", 2, ch, { so: true }), thieu("timnc", 2, () => mot([nh, ch])()),
    loi("vannc", 2, () => { const k = ng(2, 5), n = ng(3, 10), [x] = hai(); return Math.random() < .5 ? ["Mỗi hộp có " + k + " cái bánh. Hỏi " + n + " hộp như thế có bao nhiêu cái bánh?", k, "*", n, "cái"] : [x + " xếp đều " + k * n + " quyển vở vào " + k + " ngăn. Hỏi mỗi ngăn có mấy quyển vở?", k * n, "/", k, "quyển"]; }),
    d("mot", 2, () => { const k = ng(2, 5), n = ng(2, 6); return S("Chia " + k * n + " cái kẹo thành " + k + " phần bằng nhau. Một phần có mấy cái kẹo?", n, "Lấy " + k * n + " : " + k + " = <b>" + n + "</b> (cái).", { dv: "cái", hinh: phan(k * n, n) }); }, true)
  ],
  cap: () => { const r = []; for (let k = 2; k < 6; k++) for (let n = 1; n < 11; n++) r.push([k, "*", n], [k * n, "/", k]); return cap(r); }
});
}

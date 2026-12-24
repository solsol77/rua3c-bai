/* Lớp 4, chủ đề 8: Phép nhân và phép chia */
{
const { d, S, Ch, tinh, dst, thieu, capn, loi, ss, ng, mot, tron, ti, pt } = TOAN.D;
const n1 = () => { const b = ng(3, 9); return [ng(10200, 99000), "*", b]; }, n2 = () => [ng(23, 480), "*", ng(12, 89)], c1 = () => { const b = ng(3, 9); return [ng(12000, 90000) * b, "/", b]; }, c2 = () => { const b = ng(12, 60); return [ng(12, 400) * b, "/", b]; };
const m = () => { const k = mot([10, 100, 1000]), a = ng(12, 980); return Math.random() < .5 ? [a, "*", k] : [a * k, "/", k]; }, tr = () => { const a = ng(2, 9), b = ng(2, 9), u = mot([10, 100]); return mot([[a * 10, "*", b * u], [a * b * u * 10, "/", b * u]]); };
TOAN.chuong(8, {
  bai: ["Nhân, chia với số có một chữ số. Nhân, chia với 10, 100, 1 000", "Tính chất của phép nhân", "Nhân với số có hai chữ số", "Chia cho số có hai chữ số", "Trung bình cộng. Rút về đơn vị"],
  the: [
    { b: 0, ten: "Nhân, chia với 10, 100, 1 000", ghi: "Nhân thì viết thêm 1, 2, 3 chữ số 0 vào bên phải. Chia thì bỏ bớt.", vd: ["35 × 100 = <b>3 500</b>", "47 000 : 1 000 = <b>47</b>"] },
    { b: 1, ten: "Các tính chất", ghi: "Giao hoán: a × b = b × a. Kết hợp: (a × b) × c = a × (b × c). Phân phối: a × (b + c) = a × b + a × c.", vd: ["25 × 37 × 4 = (25 × 4) × 37 = <b>3 700</b>", "18 × 7 + 18 × 3 = 18 × 10 = <b>180</b>"] },
    { b: 2, ten: "Nhân với số có hai chữ số", ghi: "Nhân với đơn vị, nhân với chục (tích riêng thứ hai lùi vào một cột) rồi cộng lại.", vd: ["36 × 23 = 36 × 3 + 36 × 20 = 108 + 720 = <b>828</b>"] },
    { b: 3, ten: "Chia cho số có hai chữ số", ghi: "Ước lượng: che bớt chữ số cuối của số chia và số bị chia để đoán thương, rồi thử lại.", vd: ["179 : 64: nghĩ 17 : 6 được 2; 64 × 2 = 128, dư 51"] },
    { b: 4, ten: "Trung bình cộng", ghi: "Cộng tất cả rồi chia cho số các số.", vd: ["Trung bình cộng của 12, 15, 18: (12 + 15 + 18) : 3 = <b>15</b>"] }
  ],
  dang: [
    tinh("nhan1", 0, n1), tinh("chia1", 0, c1), tinh("muoi", 0, m, { so: true }), dst("dsmuoi", 0, m),
    d("nhanh", 1, () => { const [a, b] = mot([[25, 4], [50, 2], [5, 20], [125, 8], [4, 25], [20, 5]]), x = ng(11, 97); return S(a + " × " + x + " × " + b + " = ?", a * b * x, "Nhóm hai số tròn: (" + a + " × " + b + ") × " + x + " = " + ti(a * b) + " × " + x + " = <b>" + ti(a * b * x) + "</b>."); }),
    d("phanphoi", 1, () => { const a = ng(12, 98), s = mot([10, 100]), b = ng(2, s - 2), k = Math.random() < .5; return k ? S(a + " × " + b + " + " + a + " × " + (s - b) + " = ?", a * s, a + " × (" + b + " + " + (s - b) + ") = " + a + " × " + s + " = <b>" + ti(a * s) + "</b>.") : S(a + " × " + (s + b % 9 + 1) + " − " + a + " × " + (b % 9 + 1) + " = ?", a * s, a + " × (" + (s + b % 9 + 1) + " − " + (b % 9 + 1) + ") = " + a + " × " + s + " = <b>" + ti(a * s) + "</b>."); }),
    d("tinhchat", 1, () => { const a = ng(12, 99), b = ng(12, 99), c = ng(3, 9); return mot([() => S(a + " × " + b + " = " + b + " × ?", a, "Đổi chỗ hai thừa số thì tích không đổi."), () => S("(" + a + " × " + b + ") × " + c + " = " + a + " × (" + b + " × ?)", c, "Nhóm lại các thừa số thì tích không đổi."), () => S(a + " × (" + b + " + " + c + ") = " + a + " × " + b + " + " + a + " × ?", c, "Nhân một số với một tổng: nhân với từng số hạng rồi cộng lại.")])(); }),
    tinh("nhan2", 2, n2), dst("dsnhan2", 2, n2), tinh("nhan2tron", 2, tr), loi("vannhan", 2, () => { const a = ng(25, 240), b = ng(12, 60); return ["Mỗi thùng có " + a + " gói mì. Hỏi " + b + " thùng có bao nhiêu gói mì?", a, "*", b, "gói"]; }),
    tinh("chia2", 3, c2), thieu("tim", 3, () => { const b = ng(12, 40); return [ng(12, 60), "*", b]; }),
    d("du", 3, () => { const b = ng(12, 49), q = ng(6, 60), r = ng(1, b - 1), t = Math.random() < .5; return S("Phép chia " + ti(b * q + r) + " : " + b + " có " + (t ? "thương" : "số dư") + " là bao nhiêu?", t ? q : r, b + " × " + q + " = " + ti(b * q) + ", còn dư " + r + ". Vậy thương " + q + ", dư " + r + "."); }),
    loi("vanchia", 3, () => { const b = ng(12, 36), q = ng(12, 60); return ["Xếp đều " + ti(b * q) + " học sinh vào " + b + " hàng. Hỏi mỗi hàng có bao nhiêu học sinh?", b * q, "/", b, "bạn"]; }),
    d("tbc", 4, () => { const n = ng(2, 5), tb = ng(12, 80), v = []; let s = 0; for (let i = 0; i < n - 1; i++) { const x = tb + ng(-9, 9); v.push(x); s += x; } v.push(tb * n - s); return v[n - 1] < 1 ? S("Trung bình cộng của " + tb + " và " + (tb + 4) + " là bao nhiêu?", tb + 2, "(" + tb + " + " + (tb + 4) + ") : 2 = <b>" + (tb + 2) + "</b>.") : S("Trung bình cộng của " + v.join(", ") + " là bao nhiêu?", tb, "(" + v.join(" + ") + ") : " + n + " = " + tb * n + " : " + n + " = <b>" + tb + "</b>."); }),
    d("rutve", 4, () => { const n = ng(3, 9), g = ng(12, 60) * (Math.random() < .5 ? 100 : 1), k = n + ng(1, 8); return S(n + " hộp như nhau có " + ti(n * g) + " viên. Hỏi " + k + " hộp như thế có bao nhiêu viên?", k * g, "Một hộp: " + ti(n * g) + " : " + n + " = " + ti(g) + ". " + k + " hộp: " + ti(g) + " × " + k + " = <b>" + ti(k * g) + "</b> (viên).", { dv: "viên" }); }),
    d("timso", 4, () => { const a = ng(20, 50), b = ng(20, 50), tb = ng(Math.ceil((a + b) / 3) + 5, 60); return S("Trung bình cộng của ba số là " + tb + ". Hai số là " + a + " và " + b + ". Tìm số còn lại", 3 * tb - a - b, "Tổng ba số: " + tb + " × 3 = " + 3 * tb + ". Số còn lại: " + 3 * tb + " − " + a + " − " + b + " = <b>" + (3 * tb - a - b) + "</b>."); }, true)
  ],
  cap: () => capn(60, () => mot([m, tr, () => [ng(11, 40), "*", 11], () => [ng(12, 60), "*", ng(2, 9)], () => { const b = ng(12, 30); return [b * ng(2, 9), "/", b]; }])()).filter(x => x[0].length < 9)
});
}

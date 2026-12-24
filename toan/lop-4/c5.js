/* Lớp 4, chủ đề 5: Phép cộng và phép trừ */
{
const { d, S, Ch, tinh, dst, thieu, capn, loi, ng, mot, tron, ti, hai, DS, gtinh } = TOAN.D;
const c = () => { const a = ng(100000, 800000); return [a, "+", ng(20000, 999999 - a)]; }, t = () => { const a = ng(200000, 999999); return [a, "-", ng(30000, a - 10000)]; };
const tr = () => { const a = ng(1, 8), b = ng(1, 9 - a), u = mot([10000, 100000]); return Math.random() < .5 ? [a * u, "+", b * u] : [(a + b) * u, "-", b * u]; };
const thuan = () => { const u = mot([100, 1000]), a = ng(1, u / 10 - 1) * mot([1, 1, 10]) % u || 37, b = ng(11, 99) * (u / 100) + (u > 100 ? ng(1, 9) : 0); return [a, u - a, b]; };
const doan = (T, H) => TOAN.svg(310, 120, TOAN.D.chuS(4, 35, "Số lớn", "nho1", "start") + TOAN.D.chuS(4, 80, "Số bé", "nho1", "start") + TOAN.D.net("M66 30h150M66 25v10M216 25v10M66 75h100M66 70v10M166 70v10") + TOAN.D.net("M166 30v45", "dut") + TOAN.D.chuS(191, 60, ti(H), "do1") + TOAN.D.chuS(262, 58, "Tổng " + ti(T), "nho1"), "Sơ đồ tổng và hiệu");
TOAN.chuong(5, {
  bai: ["Cộng, trừ số có nhiều chữ số", "Tính chất của phép cộng", "Tìm hai số biết tổng và hiệu"],
  the: [
    { b: 0, ten: "Đặt tính", ghi: "Thẳng hàng với thẳng hàng, tính từ phải sang trái, nhớ sang hàng bên trái." },
    { b: 1, ten: "Giao hoán và kết hợp", ghi: "Đổi chỗ các số hạng hoặc nhóm lại thì tổng không đổi. Tìm cặp số cộng tròn trăm, tròn nghìn để tính nhanh.", vd: ["36 + 58 + 64 = (36 + 64) + 58 = 100 + 58 = <b>158</b>"] },
    { b: 2, ten: "Tổng và hiệu", ghi: "Số lớn = (tổng + hiệu) : 2. Số bé = (tổng − hiệu) : 2.", hinh: doan(20, 4), vd: ["Tổng 20, hiệu 4: số lớn (20 + 4) : 2 = <b>12</b>, số bé 20 − 12 = <b>8</b>"] }
  ],
  dang: [
    tinh("cong", 0, c), tinh("tru", 0, t), dst("ds", 0, () => mot([c, t])()), thieu("tim", 0, tr), loi("van", 0, () => { const [a, o, b] = mot([c, t])(); return ["Năm trước tỉnh A trồng " + ti(a) + " cây, năm nay trồng " + (o === "+" ? "nhiều hơn " : "ít hơn ") + ti(b) + " cây. Hỏi năm nay tỉnh A trồng bao nhiêu cây?", a, o, b, "cây"]; }),
    d("thuantien", 1, () => { const [a, b, x] = thuan(); return S(ti(a) + " + " + ti(x) + " + " + ti(b) + " = ?", a + b + x, "Nhóm hai số tròn: (" + ti(a) + " + " + ti(b) + ") + " + ti(x) + " = " + ti(a + b) + " + " + ti(x) + " = <b>" + ti(a + b + x) + "</b>."); }),
    d("bonso", 1, () => { const [a, b] = thuan(), u = a + b, x = ng(1, 9) * u / 10 + (u > 100 ? 50 : 5); return S([a, x, b, u - x].map(ti).join(" + ") + " = ?", 2 * u, "(" + ti(a) + " + " + ti(b) + ") + (" + ti(x) + " + " + ti(u - x) + ") = " + ti(u) + " + " + ti(u) + " = <b>" + ti(2 * u) + "</b>."); }),
    d("tinhchat", 1, () => { const a = ng(100, 999), b = ng(100, 999), x = ng(100, 999), k = Math.random() < .5; return k ? S(a + " + " + b + " = " + b + " + ?", a, "Đổi chỗ hai số hạng thì tổng không đổi.") : S("(" + a + " + " + b + ") + " + x + " = " + a + " + (" + b + " + ?)", x, "Nhóm lại các số hạng thì tổng không đổi."); }),
    d("bobot", 1, () => { const a = ng(200, 900), k = ng(1, 9), n = mot([100, 200, 300]) - k; return S(a + " + " + n + " = ?", a + n, n + " = " + (n + k) + " − " + k + ". Lấy " + a + " + " + (n + k) + " = " + (a + n + k) + ", bớt " + k + " được <b>" + (a + n) + "</b>."); }),
    d("tonghieu", 2, () => { const b = ng(10, 200), h = ng(4, 60), l = b + h, T = l + b, k = Math.random() < .5; return S("Hai số có tổng là " + T + " và hiệu là " + h + ". Tìm số " + (k ? "lớn" : "bé"), k ? l : b, k ? "Số lớn: (" + T + " + " + h + ") : 2 = <b>" + l + "</b>." : "Số bé: (" + T + " − " + h + ") : 2 = <b>" + b + "</b>.", { hinh: doan(T, h) }); }),
    d("vanth", 2, () => { const b = ng(12, 45), h = ng(3, 20), l = b + h, [x, y] = hai(), k = Math.random() < .5; return S(x + " và " + y + " có tất cả " + (l + b) + " con tem. " + x + " có nhiều hơn " + y + " " + h + " con. Hỏi " + (k ? x : y) + " có bao nhiêu con tem?", k ? l : b, (k ? "Số lớn: (" + (l + b) + " + " + h : "Số bé: (" + (l + b) + " − " + h) + ") : 2 = <b>" + (k ? l : b) + "</b>.", { dv: "con" }); }),
    d("cvth", 2, () => { const r = ng(5, 30), h = ng(2, 15), D = r + h; return S("Hình chữ nhật có chu vi " + 2 * (D + r) + " cm, chiều dài hơn chiều rộng " + h + " cm. Chiều rộng là bao nhiêu xăng-ti-mét?", r, "Dài + rộng = " + 2 * (D + r) + " : 2 = " + (D + r) + ". Rộng = (" + (D + r) + " − " + h + ") : 2 = <b>" + r + "</b> (cm).", { dv: "cm" }); }, true)
  ],
  cap: () => capn(60, () => mot([tr, tr, () => { const a = ng(11, 89); return [a, "+", 100 - a + mot([0, 100])]; }, () => [ng(2, 9) * 100, "-", ng(11, 99)]])())
});
}

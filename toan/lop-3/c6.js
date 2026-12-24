/* Lớp 3, chủ đề 6: Phép nhân, phép chia trong phạm vi 1 000 */
{
const { d, S, Ch, tinh, thieu, dst, capn, ng, mot, loi, hai2, hai } = TOAN.D;
const nh = () => { const b = ng(2, 8); return [ng(101, Math.floor(999 / b)), "*", b]; }, ch = () => { const b = ng(2, 9); return [ng(Math.ceil(100 / b), Math.floor(999 / b)) * b, "/", b]; };
const nho = () => { const b = ng(2, 5); return [ng(10, Math.floor(90 / b)), b]; };
TOAN.chuong(6, {
  bai: ["Nhân số có ba chữ số", "Chia số có ba chữ số", "Biểu thức số", "Bài toán"],
  the: [
    { b: 0, ten: "Nhân số có ba chữ số", ghi: "Nhân lần lượt đơn vị, chục, trăm; nhớ sang hàng bên trái.", vd: ["127 × 3 = <b>381</b>"] },
    { b: 1, ten: "Chia số có ba chữ số", ghi: "Chia từ hàng trăm. Hàng trăm bé hơn số chia thì lấy cả trăm và chục.", vd: ["245 : 5: 24 chia 5 được 4 dư 4; 45 chia 5 được 9. Kết quả <b>49</b>"] },
    { b: 2, ten: "Thứ tự tính", ghi: "Có ngoặc: trong ngoặc trước. Không ngoặc: nhân, chia trước; cộng, trừ sau. Cùng loại thì từ trái sang phải.", vd: ["20 + 5 × 3 = 20 + 15 = <b>35</b>", "(20 + 5) × 3 = 25 × 3 = <b>75</b>"] },
    { b: 3, ten: "So sánh gấp mấy lần", ghi: "Lấy số lớn chia số bé.", vd: ["24 gấp 24 : 6 = 4 lần 6"] }
  ],
  dang: [
    tinh("nhan", 0, nh), dst("dsnhan", 0, nh), loi("vannhan", 0, () => { const [a, , b] = nh(); return ["Mỗi chuyến xe chở " + a + " kg hàng. Hỏi " + b + " chuyến như thế chở bao nhiêu ki-lô-gam hàng?", a, "*", b, "kg"]; }),
    tinh("chia", 1, ch), dst("dschia", 1, ch), thieu("tim", 1, ch), loi("vanchia", 1, () => { const [a, , b] = ch(); return ["Đóng đều " + a + " quả trứng vào " + b + " thùng. Hỏi mỗi thùng có bao nhiêu quả trứng?", a, "/", b, "quả"]; }),
    hai2("bt1", 2, () => mot([() => { const [a, b] = nho(); return [ng(10, 99), "+", a, "*", b]; }, () => { const [a, b] = nho(); return [a * b + ng(5, 90), "-", a, "*", b]; }, () => { const [a, b] = nho(); return [ng(10, 99), "+", a * b, "/", b]; }])()),
    hai2("bt2", 2, () => mot([() => { const b = ng(2, 5), a = ng(5, 30); return [a, "+", ng(5, 30), "*", b, 1]; }, () => { const c = ng(2, 6), q = ng(4, 15), a = ng(5, c * q - 2); return [a, "+", c * q - a, "/", c, 1]; }, () => { const a = ng(30, 80), b = ng(5, 25); return [a, "-", b, "*", ng(2, 4), 1]; }, () => { const a = ng(50, 99), b = ng(20, 45); return [a, "-", b, "-", ng(3, 15), 2]; }])()),
    hai2("trai", 2, () => mot([() => { const a = ng(50, 200), b = ng(20, 49); return [a, "-", b, "+", ng(10, 90)]; }, () => { const c = ng(2, 6), b = ng(2, 6); return [c * ng(2, 9), "/", c, "*", b]; }])()),
    d("gapmay", 3, () => { const b = ng(3, 9), k = ng(3, 9), [x, y] = hai(); return S(x + " hái được " + b * k + " quả, " + y + " hái được " + b + " quả. Số quả của " + x + " gấp mấy lần số quả của " + y + "?", k, b * k + " : " + b + " = <b>" + k + "</b> (lần).", { dv: "lần" }); }),
    d("haibuoc", 3, () => { const a = ng(12, 60), k = ng(2, 5); return S("Ngày đầu cửa hàng bán " + a + " kg đường, ngày sau bán gấp " + k + " lần ngày đầu. Hỏi cả hai ngày bán bao nhiêu ki-lô-gam đường?", a * (k + 1), "Ngày sau: " + a + " × " + k + " = " + a * k + " (kg). Cả hai ngày: " + a + " + " + a * k + " = <b>" + a * (k + 1) + "</b> (kg).", { dv: "kg" }); }),
    d("conlai", 3, () => { const k = ng(3, 6), n = ng(12, 60); return S("Kho có " + k * n + " bao gạo, đã chuyển đi $\\f{1}{" + k + "}$ số bao. Hỏi kho còn lại bao nhiêu bao gạo?", k * n - n, "Đã chuyển: " + k * n + " : " + k + " = " + n + " (bao). Còn lại: " + k * n + " − " + n + " = <b>" + (k * n - n) + "</b> (bao).", { dv: "bao" }); }, true)
  ],
  cap: () => capn(50, () => mot([nh, ch])())
});
}

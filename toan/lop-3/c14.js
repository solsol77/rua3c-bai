/* Lớp 3, chủ đề 14: Nhân, chia trong phạm vi 100 000 */
{
const { d, S, tinh, thieu, dst, capn, ng, mot, loi, hai2, ti } = TOAN.D;
const nh = () => { const b = ng(2, 7); return [ng(10001, Math.floor(99999 / b)), "*", b]; }, ch = () => { const b = ng(2, 9); return [ng(Math.ceil(10000 / b), Math.floor(99999 / b)) * b, "/", b]; };
const tr = () => { const b = ng(2, 9), a = ng(2, 9); return Math.random() < .5 ? [a * 1000, "*", b] : [a * b * 1000, "/", b]; };
TOAN.chuong(14, {
  bai: ["Nhân số có năm chữ số", "Chia số có năm chữ số", "Biểu thức và bài toán"],
  the: [
    { b: 0, ten: "Nhân", ghi: "Nhân từng hàng từ phải sang trái, nhớ sang hàng bên trái.", vd: ["21 415 × 3 = <b>64 245</b>"] },
    { b: 1, ten: "Chia", ghi: "Chia từ trái sang phải, mỗi lần hạ một chữ số.", vd: ["37 648 : 4 = <b>9 412</b>"] },
    { b: 1, ten: "Nhẩm số tròn nghìn", ghi: "Tính với số nghìn rồi viết thêm ba chữ số 0.", vd: ["7 000 × 6: 7 × 6 = 42 → 42 000", "42 000 : 6: 42 : 6 = 7 → 7 000"] }
  ],
  dang: [
    tinh("nhan", 0, nh), dst("dsnhan", 0, nh), tinh("tron", 0, tr, { so: true }), loi("vannhan", 0, () => { const [a, , b] = nh(); return ["Mỗi tháng xưởng may được " + ti(a) + " cái áo. Hỏi " + b + " tháng như thế may được bao nhiêu cái áo?", a, "*", b, "cái"]; }),
    tinh("chia", 1, ch), dst("dschia", 1, ch), thieu("tim", 1, tr), loi("vanchia", 1, () => { const [a, , b] = ch(); return ["Quãng đường " + ti(a) + " m chia đều cho " + b + " đội sửa. Hỏi mỗi đội sửa bao nhiêu mét?", a, "/", b, "m"]; }),
    hai2("bt", 2, () => mot([() => { const b = ng(2, 5); return [ng(10, 50) * 1000, "+", ng(2, 9) * 1000, "*", b]; }, () => { const b = ng(2, 6), q = ng(2, 9) * 1000; return [ng(40, 90) * 1000, "-", q * b, "/", b]; }, () => [ng(5, 9) * 1000, "+", ng(2, 9) * 1000, "*", ng(2, 5), 1]])()),
    d("rutve", 2, () => { const n = ng(3, 6), m = ng(15, 80) * 100, k = ng(7, 9); return S(n + " thùng sơn hết " + ti(n * m) + " g bột màu. Hỏi " + k + " thùng như thế hết bao nhiêu gam bột màu?", k * m, "Một thùng: " + ti(n * m) + " : " + n + " = " + ti(m) + " (g). " + k + " thùng: " + ti(m) + " × " + k + " = <b>" + ti(k * m) + "</b> (g).", { dv: "g" }); }),
    d("conlai", 2, () => { const b = ng(3, 6), a = ng(5, 12) * 1000, t = b * a + ng(1, 9) * 1000; return S("Kho có " + ti(t) + " viên gạch. " + b + " xe chở đi, mỗi xe " + ti(a) + " viên. Hỏi kho còn lại bao nhiêu viên gạch?", t - a * b, b + " xe chở: " + ti(a) + " × " + b + " = " + ti(a * b) + ". Còn lại: " + ti(t) + " − " + ti(a * b) + " = <b>" + ti(t - a * b) + "</b> (viên).", { dv: "viên" }); })
  ],
  cap: () => capn(60, () => mot([tr, tr, tr, nh, ch])())
});
}

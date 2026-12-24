/* Lớp 2, chủ đề 12: Phép cộng, phép trừ trong phạm vi 1000 */
{
const { d, S, tinh, thieu, ss, dst, cap, ng, mot, pt, soDo, hai, gtinh, ti } = TOAN.D;
const cs = n => [n % 10, Math.floor(n / 10) % 10, Math.floor(n / 100)], nho = (a, b) => (a % 10 + b % 10 > 9 ? 1 : 0) + (a % 100 + b % 100 > 99 ? 1 : 0);
const sinh = k => { let a, b; do { a = ng(110, 850); b = ng(20, 999 - a); } while (nho(a, b) !== k); return [a, b]; };
const cong = k => () => { const [a, b] = sinh(k); return [a, "+", b]; }, tru = k => () => { const [a, b] = sinh(k); return [a + b, "-", b]; };
const DO = ["quyển sách", "cây giống", "viên gạch", "quả trứng", "chai nước"];
TOAN.chuong(12, {
  bai: ["Cộng, trừ không nhớ", "Cộng (có nhớ)", "Trừ (có nhớ)", "Bài toán"],
  the: [
    { b: 0, ten: "Tính theo từng hàng", ghi: "Đặt thẳng cột trăm, chục, đơn vị. Tính từ hàng đơn vị sang trái.", vd: ["432 + 156 = <b>588</b>", "588 − 156 = <b>432</b>"] },
    { b: 1, ten: "Cộng có nhớ", ghi: "Hàng nào cộng được từ 10 trở lên thì nhớ 1 sang hàng bên trái.", vd: ["347 + 129: 7 + 9 = 16, viết 6 nhớ 1. Kết quả <b>476</b>"] },
    { b: 2, ten: "Trừ có nhớ", ghi: "Hàng nào không đủ trừ thì mượn 1 của hàng bên trái, nhớ trả lại.", vd: ["476 − 129: 16 − 9 = 7, nhớ 1. Kết quả <b>347</b>"] }
  ],
  dang: [
    tinh("khongnho", 0, () => mot([cong(0), tru(0)])()), tinh("trontram", 0, () => { const a = ng(1, 8), b = ng(1, 9 - a); return Math.random() < .5 ? [a * 100, "+", b * 100] : [(a + b) * 100, "-", b * 100]; }), dst("ds0", 0, () => mot([cong(0), tru(0)])()),
    tinh("cong", 1, cong(1)), dst("dscong", 1, cong(1)), thieu("thieucong", 1, () => { const a = ng(2, 7) * 100; return [a, "+", ng(1, 9 - a / 100) * 100]; }),
    tinh("tru", 2, tru(1)), dst("dstru", 2, tru(1)), ss("ss", 2, () => { const [a, o, b] = mot([cong(1), tru(1)])(), v = o === "+" ? a + b : a - b, c = v + mot([0, 1, -1, 10, -10]); return [pt(a, o, b), v, String(c), c]; }),
    d("van", 3, () => { const c = Math.random() < .5, [a, o, b] = (c ? cong(1) : tru(1))(), v = mot(DO); return S("Trong kho có " + a + " " + v + ", " + (c ? "nhập thêm " : "lấy ra ") + b + " " + v + ". Hỏi trong kho " + (c ? "có tất cả" : "còn lại") + " bao nhiêu " + v + "?", c ? a + b : a - b, gtinh(a, o, b), { dv: v.split(" ")[0] }); }),
    d("sodo", 3, () => { const c = Math.random() < .5, [a, o, b] = (c ? cong(0) : tru(0))(); return S("Trường A có " + a + " học sinh. Trường B có " + (c ? "nhiều hơn " : "ít hơn ") + "trường A " + b + " học sinh. Hỏi trường B có bao nhiêu học sinh?", c ? a + b : a - b, gtinh(a, o, b), { dv: "bạn", hinh: soDo("Trường A", a, "Trường B", c ? b : -b, "bạn").replace(/>Trường ([AB])</g, ">$1<") }); }),
    tinh("haiho", 3, () => mot([cong(2), tru(2)])(), { kho: true })
  ],
  cap: () => cap(Array.from({ length: 50 }, () => mot([cong(0), cong(1), tru(0), tru(1)])()))
});
}

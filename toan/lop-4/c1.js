/* Lớp 4, chủ đề 1: Ôn tập và bổ sung */
{
const { d, S, Ch, tinh, thieu, dst, capn, ss, docso, lamtron, tongcs, hai2, loi, ng, mot, tron, ti, DS } = TOAN.D;
const n5 = () => ng(10000, 99999), c = () => { const a = ng(10500, 80000); return [a, "+", ng(1500, 99999 - a)]; }, t = () => { const a = ng(20000, 99999); return [a, "-", ng(3000, a - 1000)]; }, nh = () => { const b = ng(3, 8); return [ng(1200, Math.floor(99999 / b)), "*", b]; }, ch = () => { const b = ng(3, 9); return [ng(Math.ceil(1000 / b), Math.floor(99999 / b)) * b, "/", b]; };
const tr = () => { const b = ng(2, 9), a = ng(2, 9); return mot([[a * 1000, "*", b], [a * b * 1000, "/", b], [a * 1000, "+", b * 1000], [(a + b) * 1000, "-", b * 1000]]); };
TOAN.chuong(1, {
  bai: ["Các số đến 100 000", "Bốn phép tính", "Số chẵn, số lẻ", "Biểu thức chứa chữ", "Bài toán ba bước"],
  the: [
    { b: 0, ten: "Hàng và giá trị", ghi: "Từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.", vd: ["61 034 = 60 000 + 1 000 + 30 + 4"] },
    { b: 1, ten: "Thứ tự tính", ghi: "Trong ngoặc trước, rồi nhân chia, rồi cộng trừ." },
    { b: 2, ten: "Số chẵn, số lẻ", ghi: "Số chẵn tận cùng là 0, 2, 4, 6, 8. Số lẻ tận cùng là 1, 3, 5, 7, 9. Hai số chẵn (hoặc lẻ) liền nhau hơn kém nhau 2." },
    { b: 3, ten: "Biểu thức chứa chữ", ghi: "Thay chữ bằng số rồi tính.", vd: ["Với a = 5 thì 12 + a × 2 = 12 + 10 = <b>22</b>"] }
  ],
  dang: [
    docso("doc", 0, n5), tongcs("tong", 0, n5), lamtron("lamtron", 0, n5, [3, 4]), ss("ss", 0, () => { const a = n5(), b = a + mot([0, 1, -1, 900, -900, 1000]); return [ti(a), a, ti(b), b, "So từng hàng từ trái sang phải."]; }),
    tinh("cong", 1, c), tinh("tru", 1, t), tinh("nhan", 1, nh), tinh("chia", 1, ch), thieu("tim", 1, tr), dst("ds", 1, () => mot([c, t, nh])()),
    d("chanle", 2, () => { const l = Math.random() < .5, x = ng(100, 4999) * 2 + (l ? 1 : 0); return Ch("Số nào là số " + (l ? "lẻ" : "chẵn") + "?", ti(x), [0, 1, 2].map(() => ti(ng(100, 4999) * 2 + (l ? 0 : 1))), "Nhìn chữ số tận cùng: " + ti(x) + " tận cùng là " + x % 10 + "."); }),
    d("lientiep", 2, () => { const l = Math.random() < .5, x = ng(50, 900) * 2 + (l ? 1 : 0), s = Math.random() < .5; return S("Số " + (l ? "lẻ" : "chẵn") + " liền " + (s ? "sau" : "trước") + " của " + ti(x) + " là số nào?", s ? x + 2 : x - 2, "Hai số " + (l ? "lẻ" : "chẵn") + " liền nhau hơn kém nhau 2 đơn vị: <b>" + ti(s ? x + 2 : x - 2) + "</b>."); }),
    d("demchan", 2, () => { const a = ng(1, 20) * 2, n = ng(3, 9); return S("Từ " + a + " đến " + (a + 2 * n) + " có bao nhiêu số chẵn?", n + 1, "Hai số chẵn liền nhau cách nhau 2: (" + (a + 2 * n) + " − " + a + ") : 2 + 1 = <b>" + (n + 1) + "</b>."); }, true),
    d("chu", 3, () => { const a = ng(2, 9), k = ng(2, 9), m = ng(20, 90), f = mot([[m + " + $a$ × " + k, m + a * k, m + " + " + a + " × " + k + " = " + m + " + " + a * k], [m + " − $a$ × " + 2, m - 2 * a, m + " − " + a + " × 2 = " + m + " − " + 2 * a], ["(" + m + " + $a$) × 3", (m + a) * 3, "(" + m + " + " + a + ") × 3 = " + (m + a) + " × 3"]]); return S("Tính giá trị của " + f[0] + " với $a$ = " + a, f[1], "Thay $a$ = " + a + ": " + f[2] + " = <b>" + f[1] + "</b>."); }),
    d("chuvi", 3, () => { const b = ng(3, 20), a = b + ng(2, 15); return S("Chu vi hình chữ nhật là P = ($a$ + $b$) × 2. Tính P khi $a$ = " + a + " cm, $b$ = " + b + " cm", 2 * (a + b), "P = (" + a + " + " + b + ") × 2 = <b>" + 2 * (a + b) + "</b> (cm).", { dv: "cm" }); }),
    d("babuoc", 4, () => { const a = ng(12, 40) * 10, k = ng(2, 4), b = ng(2, 9) * 10; return S("Đội 1 trồng " + a + " cây. Đội 2 trồng gấp " + k + " lần đội 1. Đội 3 trồng ít hơn đội 2 là " + b + " cây. Hỏi cả ba đội trồng bao nhiêu cây?", a + a * k + a * k - b, "Đội 2: " + a + " × " + k + " = " + a * k + ". Đội 3: " + a * k + " − " + b + " = " + (a * k - b) + ". Cả ba đội: " + a + " + " + a * k + " + " + (a * k - b) + " = <b>" + ti(a + 2 * a * k - b) + "</b> (cây).", { dv: "cây" }); }),
    d("muahang", 4, () => { const v = ng(6, 15) * 1000, n = ng(3, 6), b = ng(4, 9) * 1000, m = ng(2, 4); return S("Mua " + n + " quyển vở giá " + ti(v) + " đồng một quyển và " + m + " cái bút giá " + ti(b) + " đồng một cái. Hết tất cả bao nhiêu đồng?", v * n + b * m, "Vở: " + ti(v * n) + ". Bút: " + ti(b * m) + ". Tất cả: <b>" + ti(v * n + b * m) + "</b> (đồng).", { dv: "đồng" }); })
  ],
  cap: () => capn(60, () => mot([tr, tr, tr, c, t])())
});
}

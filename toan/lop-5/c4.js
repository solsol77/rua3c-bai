/* Lớp 5, chủ đề 4: Các phép tính với số thập phân */
{
const { d, S, Ch, tinh, thieu, dst, ss, capn, loi, hai2, ng, mot, ti, tron6, pt, tinhra } = TOAN.D;
const t = (lo, hi, k) => { const p = Math.pow(10, k); let n; do { n = ng(lo * p, hi * p); } while (n % 10 === 0); return n / p; };
const c = () => [t(1, 60, ng(1, 2)), "+", t(1, 40, ng(1, 2))], tr = () => { let a, b; do { a = t(5, 90, ng(1, 2)); b = t(1, 60, ng(1, 2)); } while (a <= b); return [a, "-", b]; };
const n1 = () => [t(1, 30, ng(1, 2)), "*", ng(2, 9)], n2 = () => [t(1, 20, ng(1, 2)), "*", t(1, 9, 1)], c1 = () => { const b = ng(2, 9), q = t(1, 20, ng(1, 2)); return [tron6(b * q), "/", b]; }, c2 = () => { const b = t(1, 9, 1), q = mot([ng(2, 30), t(1, 9, 1)]); return [tron6(b * q), "/", b]; };
const nhe = () => { const k = mot([10, 100, 1000]), x = t(1, 90, ng(1, 3)); return mot([[x, "*", k], [tron6(ng(2, 999) / 10), "/", mot([10, 100])], [t(1, 90, 1), "*", mot([.1, .01])]]); };
TOAN.chuong(4, {
  bai: ["Cộng, trừ số thập phân", "Nhân số thập phân", "Chia số thập phân", "Nhân, chia với 10, 100, 0,1, 0,01", "Bài toán"],
  the: [
    { b: 0, ten: "Cộng, trừ", ghi: "Đặt <b>dấu phẩy thẳng cột</b>. Thiếu chữ số thì coi là 0.", vd: ["12,5 + 3,78 = 12,50 + 3,78 = <b>16,28</b>"] },
    { b: 1, ten: "Nhân", ghi: "Nhân như số tự nhiên. Đếm xem cả hai thừa số có mấy chữ số sau dấu phẩy thì tách bấy nhiêu ở tích.", vd: ["2,4 × 1,3: 24 × 13 = 312 → <b>3,12</b>"] },
    { b: 2, ten: "Chia cho số thập phân", ghi: "Nhân cả hai số với 10 (hoặc 100) để số chia thành số tự nhiên rồi chia.", vd: ["7,5 : 0,5 = 75 : 5 = <b>15</b>"] },
    { b: 3, ten: "Tính nhẩm", ghi: "Nhân với 10, 100: dời dấu phẩy sang phải 1, 2 chữ số. Chia cho 10, 100 (hay nhân với 0,1; 0,01): dời sang trái.", vd: ["3,45 × 10 = 34,5", "3,45 : 10 = 0,345"] }
  ],
  dang: [
    tinh("cong", 0, c), tinh("tru", 0, tr), dst("ds", 0, () => mot([c, tr])()), thieu("tim", 0, () => mot([c, tr])()), tinh("nhan1", 1, n1), tinh("nhan2", 1, n2), tinh("chia1", 2, c1), tinh("chia2", 2, c2), thieu("timnc", 2, () => mot([n1, c1])()),
    tinh("nham", 3, nhe), d("nhamchia", 3, () => { const x = t(1, 40, 1), k = mot([.1, .01, .5, .25]), n = 1 / k; return S(ti(x) + " : " + ti(k) + " = ?", tron6(x * n), "Chia cho " + ti(k) + " chính là nhân với " + n + ": " + ti(x) + " × " + n + " = <b>" + ti(x * n) + "</b>."); }),
    ss("ss", 3, () => { const x = t(1, 60, 1), [a, b] = mot([[["*", 10], ["*", 100]], [["/", 10], ["*", .1]], [["/", 100], ["*", .1]], [["*", 1.2], ["*", .9]]]); return [pt(x, ...a), tinhra(x, ...a), pt(x, ...b), tinhra(x, ...b)]; }),
    loi("van", 4, () => { const x = mot([["Một can dầu nặng ", " kg. Hỏi ", " can như thế nặng bao nhiêu ki-lô-gam?", "kg"], ["Mỗi bộ quần áo may hết ", " m vải. Hỏi ", " bộ may hết bao nhiêu mét vải?", "m"]]), [a, , b] = n1(); return [x[0] + ti(a) + x[1] + b + x[2], a, "*", b, x[3]]; }),
    loi("vanchia", 4, () => { const [a, , b] = c1(); return ["Sợi dây dài " + ti(a) + " m cắt thành " + b + " đoạn bằng nhau. Hỏi mỗi đoạn dài bao nhiêu mét?", a, "/", b, "m"]; }),
    d("haibuoc", 4, () => { const a = t(5, 30, 1), b = t(1, 5, 1); return S("Ngày đầu bán " + ti(a) + " tạ gạo, ngày sau bán ít hơn ngày đầu " + ti(b) + " tạ. Cả hai ngày bán bao nhiêu tạ gạo?", tron6(2 * a - b), "Ngày sau: " + ti(a) + " − " + ti(b) + " = " + ti(a - b) + ". Cả hai ngày: " + ti(a) + " + " + ti(a - b) + " = <b>" + ti(2 * a - b) + "</b> (tạ).", { dv: "tạ" }); }),
    d("thuantien", 4, () => { const a = t(1, 20, 1), x = ng(1, 9) / 10 + ng(1, 5); return mot([() => S(ti(a) + " × " + ti(x) + " + " + ti(a) + " × " + ti(tron6(10 - x)) + " = ?", tron6(a * 10), ti(a) + " × (" + ti(x) + " + " + ti(10 - x) + ") = " + ti(a) + " × 10 = <b>" + ti(a * 10) + "</b>."), () => S("4 × " + ti(a) + " × 2,5 = ?", tron6(a * 10), "(4 × 2,5) × " + ti(a) + " = 10 × " + ti(a) + " = <b>" + ti(a * 10) + "</b>."), () => S(ti(x) + " + " + ti(a) + " + " + ti(tron6(10 - x)) + " = ?", tron6(a + 10), "(" + ti(x) + " + " + ti(10 - x) + ") + " + ti(a) + " = 10 + " + ti(a) + " = <b>" + ti(a + 10) + "</b>.")])(); }, true)
  ],
  cap: () => capn(60, () => mot([nhe, () => [ng(1, 90) / 10, "+", ng(1, 90) / 10], () => [ng(50, 99) / 10, "-", ng(1, 45) / 10], () => [ng(2, 9) / 10, "*", ng(2, 9)], () => { const b = ng(2, 9); return [b * ng(2, 9) / 10, "/", b]; }])()).filter(x => x[0].length < 8)
});
}

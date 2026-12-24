/* Lớp 2, chủ đề 8: Phép nhân, phép chia (bảng 2 và 5) */
{
const { d, S, Ch, tinh, thieu, ss, dst, cap, ng, mot, tron, pt, dem, hai } = TOAN.D;
const B = () => mot([2, 5]), n1 = () => [B(), "*", ng(1, 10)], c1 = () => { const b = B(); return [b * ng(1, 10), "/", b]; };
const DV = [["xe đạp", "bánh xe", 2, "mỗi xe có 2 bánh"], ["con gà", "cái chân", 2, "mỗi con có 2 chân"], ["bàn tay", "ngón tay", 5, "mỗi bàn tay có 5 ngón"], ["đĩa", "quả cam", 5, "mỗi đĩa có 5 quả"], ["hộp", "cái bánh", 5, "mỗi hộp có 5 cái"], ["túi", "viên bi", 2, "mỗi túi có 2 viên"]];
const nhom = (n, k) => TOAN.svg(Math.min(n, 5) * 58 + 4, Math.ceil(n / 5) * 50, Array.from({ length: n }, (_, i) => { const x = (i % 5) * 58 + 4, y = Math.floor(i / 5) * 50 + 3; return '<rect x="' + x + '" y="' + y + '" width="50" height="42" rx="12" class="o1"/>' + Array.from({ length: k }, (_, j) => '<circle cx="' + (k === 2 ? x + 16 + j * 18 : x + [14, 36, 25, 14, 36][j]) + '" cy="' + (k === 2 ? y + 21 : y + [12, 12, 21, 30, 30][j]) + '" r="5" class="c1"/>').join(""); }).join(""), n + " nhóm, mỗi nhóm " + k + " chấm");
TOAN.chuong(8, {
  bai: ["Phép nhân", "Bảng nhân 2, bảng nhân 5", "Phép chia", "Bảng chia 2, bảng chia 5"],
  the: [
    { b: 0, ten: "Phép nhân là cộng nhiều lần", ghi: "Có 4 nhóm, mỗi nhóm 5 chấm:", hinh: nhom(4, 5), vd: ["5 + 5 + 5 + 5 = 20, viết gọn 5 × 4 = <b>20</b>"] },
    { b: 0, ten: "Thừa số, tích", ghi: "Trong 5 × 4 = 20 thì 5 và 4 là <b>thừa số</b>, 20 là <b>tích</b>." },
    { b: 1, ten: "Bảng nhân 2, 5", ghi: "Bảng 2 đếm thêm 2: 2, 4, 6, 8, 10… Bảng 5 đếm thêm 5: 5, 10, 15, 20… Kết quả bảng 5 luôn có đuôi 0 hoặc 5." },
    { b: 2, ten: "Phép chia", ghi: "Chia đều 10 cái kẹo cho 5 bạn, mỗi bạn được 2 cái: 10 : 5 = 2.", vd: ["10 là số bị chia, 5 là số chia, 2 là thương"] },
    { b: 3, ten: "Từ nhân sang chia", ghi: "Biết 5 × 7 = 35 thì có ngay 35 : 5 = 7 và 35 : 7 = 5." }
  ],
  dang: [
    d("hinh", 0, () => { const n = ng(2, 10), k = B(); return S("Có tất cả bao nhiêu chấm?", n * k, "Có " + n + " nhóm, mỗi nhóm " + k + " chấm: " + k + " × " + n + " = <b>" + n * k + "</b>.", { hinh: nhom(n, k) }); }),
    d("tong", 0, () => { const a = ng(2, 9), n = ng(3, 5); return Ch("Viết " + Array(n).fill(a).join(" + ") + " thành phép nhân", pt(a, "*", n), [pt(a, "*", n + 1), pt(a, "+", n), pt(n - 1, "*", a), pt(a, "*", n - 1)], a + " được lấy " + n + " lần: <b>" + pt(a, "*", n) + "</b>."); }),
    d("tennhan", 0, () => { const k = B(), n = ng(2, 9), t = Math.random() < .5; return Ch("Trong phép tính " + pt(k, "*", n) + " = " + k * n + ", số " + (t ? k * n : k) + " gọi là gì?", t ? "Tích" : "Thừa số", [t ? "Thừa số" : "Tích", "Tổng", "Số hạng"], "Hai số nhân với nhau là thừa số, kết quả là tích."); }),
    tinh("nhan", 1, n1, { so: true }), dst("dsnhan", 1, n1), thieu("thieunhan", 1, n1),
    d("vannhan", 1, () => { const v = mot(DV), n = ng(2, 10); return S("Có " + n + " " + v[0] + ", " + v[3] + ". Hỏi có tất cả bao nhiêu " + v[1] + "?", n * v[2], v[2] + " được lấy " + n + " lần: " + pt(v[2], "*", n) + " = <b>" + n * v[2] + "</b>."); }),
    d("chiadeu", 2, () => { const k = B(), n = ng(2, 10), [x] = hai(); return S("Chia đều " + n * k + " cái kẹo cho " + k + " bạn. Mỗi bạn được mấy cái?", n, "Chia đều thì làm phép chia: " + n * k + " : " + k + " = <b>" + n + "</b>.", { dv: "cái" }); }),
    d("tenchia", 2, () => { const k = B(), n = ng(3, 9), x = mot([["Số bị chia", n * k], ["Số chia", k], ["Thương", n]]); return n === k ? Ch("Trong " + n * k + " : " + k + " = " + n + ", số " + n * k + " gọi là gì?", "Số bị chia", ["Số chia", "Thương", "Tích"], "Số đứng đầu là số bị chia.") : Ch("Trong phép tính " + n * k + " : " + k + " = " + n + ", số " + x[1] + " gọi là gì?", x[0], ["Số bị chia", "Số chia", "Thương", "Tích"].filter(y => y !== x[0]), "Thứ tự là: số bị chia : số chia = thương."); }),
    d("nhansangchia", 2, () => { const k = B(), n = ng(2, 10); return Ch("Từ " + pt(k, "*", n) + " = " + k * n + ", phép chia nào đúng?", k * n + " : " + k + " = " + n, [k * n + " : " + k + " = " + (n + 1), k * n + " : " + n + " = " + (k + 1), k * n + " : " + k + " = " + (n - 1 || 3)], "Lấy tích chia cho thừa số này thì được thừa số kia."); }),
    tinh("chia", 3, c1, { so: true }), dst("dschia", 3, c1), thieu("thieuchia", 3, c1),
    ss("ss", 3, () => { const [a, o, b] = mot([n1, c1])(), v = o === "*" ? a * b : a / b, w = Math.max(1, v + mot([0, 1, -1])); return [pt(a, o, b), v, String(w), w]; }),
    d("haibuoc", 3, () => { const k = B(), n = ng(2, 9), c = ng(1, 9); return S(pt(k, "*", n) + " + " + c + " = ?", k * n + c, "Nhân trước: " + pt(k, "*", n) + " = " + k * n + ", rồi " + k * n + " + " + c + " = <b>" + (k * n + c) + "</b>."); }, true)
  ],
  cap: () => { const r = []; [2, 5].forEach(k => { for (let n = 1; n <= 10; n++) r.push([k, "*", n], [k * n, "/", k]); }); return cap(r); }
});
}

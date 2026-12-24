/* Lớp 3, chủ đề 2: Bảng nhân, bảng chia */
{
const { d, S, Ch, tinh, thieu, dst, ss, cap, ng, mot, loi, phan, pt, tron, ps } = TOAN.D;
const nh = () => [ng(6, 9), "*", ng(1, 10)], ch = () => { const b = ng(6, 9); return [b * ng(1, 10), "/", b]; };
const hang = k => Array.from({ length: 10 }, (_, i) => k * (i + 1)).join(", ");
TOAN.chuong(2, {
  bai: ["Bảng nhân 6, 7, 8, 9", "Bảng chia 6, 7, 8, 9", "Một phần mấy"],
  the: [
    { b: 0, ten: "Bảng nhân 6 và 7", ghi: "Bảng 6: " + hang(6) + ".<br>Bảng 7: " + hang(7) + "." },
    { b: 0, ten: "Bảng nhân 8 và 9", ghi: "Bảng 8: " + hang(8) + ".<br>Bảng 9: " + hang(9) + "." },
    { b: 0, ten: "Mẹo bảng 9", ghi: "Cộng hai chữ số của kết quả luôn được 9.", vd: ["9 × 7 = 63 và 6 + 3 = 9"] },
    { b: 0, ten: "Đổi chỗ thừa số", ghi: "Đổi chỗ hai thừa số thì tích không đổi. Quên 8 × 3 thì nhớ 3 × 8 = 24." },
    { b: 1, ten: "Tìm nhanh phép chia", ghi: "Nghĩ xem số chia nhân mấy thì ra số bị chia.", vd: ["56 : 8: vì 8 × 7 = 56 nên 56 : 8 = <b>7</b>"] },
    { b: 2, ten: "Một phần mấy", ghi: "Chia đều thành 4 phần, lấy 1 phần là $\\f{1}{4}$.", hinh: phan(4, 1), vd: ["$\\f{1}{4}$ của 12 là 12 : 4 = <b>3</b>"] }
  ],
  dang: [
    tinh("nhan", 0, nh, { so: true }), dst("dsnhan", 0, nh), thieu("thieunhan", 0, nh),
    loi("vannhan", 0, () => { const [a, , b] = nh(), v = mot([["Mỗi tuần có 7 ngày", "ngày", 7, "tuần"], ["Mỗi con bọ rùa có 6 chân", "chân", 6, "con"], ["Mỗi con nhện có 8 chân", "chân", 8, "con"], ["Mỗi khay có 9 quả trứng", "quả", 9, "khay"]]); return [v[0] + ". Hỏi " + (b + 1) + " " + v[3] + " có bao nhiêu " + v[1] + "?", v[2], "*", b + 1, v[1]]; }),
    d("dem", 0, () => { const k = ng(6, 9), a = ng(1, 6), t = [0, 1, 2, 3, 4].map(i => k * (a + i)), j = ng(1, 4); return S(t.map((x, i) => i === j ? "?" : x).join("; "), t[j], "Đếm thêm " + k + ": " + t.join(", ") + ".", { viec: "Tìm số còn thiếu" }); }),
    tinh("chia", 1, ch, { so: true }), dst("dschia", 1, ch), thieu("thieuchia", 1, ch),
    loi("vanchia", 1, () => { const [a, , b] = ch(), v = mot([["quả cam", "đĩa", "quả"], ["học sinh", "hàng", "bạn"], ["bông hoa", "lọ", "bông"]]); return Math.random() < .5 ? ["Có " + a + " " + v[0] + " xếp đều vào " + b + " " + v[1] + ". Hỏi mỗi " + v[1] + " có mấy " + v[0] + "?", a, "/", b, v[2]] : ["Có " + a + " " + v[0] + ", xếp mỗi " + v[1] + " " + b + " " + v[2] + ". Hỏi xếp được mấy " + v[1] + "?", a, "/", b, v[1]]; }),
    ss("ss", 1, () => { const [a, , b] = nh(), [c, , e] = mot([nh, () => [b, "*", a]])(); return [pt(a, "*", b), a * b, pt(c, "*", e), c * e]; }),
    d("tomau", 2, () => { const n = ng(2, 9); return Ch("Đã tô màu một phần mấy hình?", "$\\f{1}{" + n + "}$", tron([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== n)).map(x => "$\\f{1}{" + x + "}$"), "Hình chia đều " + n + " phần, tô 1 phần: tô <b>$\\f{1}{" + n + "}$</b> hình.", { hinh: phan(n, 1) }); }),
    d("motphan", 2, () => { const k = ng(2, 9), n = ng(2, 10), v = mot([["cm", "sợi dây dài"], ["kg", "bao gạo nặng"], ["phút", "quãng thời gian"]]); return S("$\\f{1}{" + k + "}$ của " + k * n + " " + v[0] + " là bao nhiêu?", n, "Lấy số đó chia cho " + k + ": " + k * n + " : " + k + " = <b>" + n + "</b> (" + v[0] + ").", { dv: v[0] }); }),
    d("banduoc", 2, () => { const k = ng(3, 9), n = ng(3, 9); return S("Cửa hàng có " + k * n + " chiếc xe, đã bán $\\f{1}{" + k + "}$ số xe. Hỏi còn lại bao nhiêu chiếc xe?", k * n - n, "Đã bán: " + k * n + " : " + k + " = " + n + " (chiếc). Còn lại: " + k * n + " − " + n + " = <b>" + (k * n - n) + "</b> (chiếc).", { dv: "chiếc" }); }, true)
  ],
  cap: () => { const r = []; for (let k = 6; k < 10; k++) for (let n = 1; n < 11; n++) r.push([k, "*", n], [k * n, "/", k]); return cap(r); }
});
}

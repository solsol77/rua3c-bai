/* Lớp 1, chủ đề 9: Thời gian. Giờ và lịch */
{
const { d, S, Ch, ng, mot, tron, dongHo } = TOAN.D;
const T = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"], hoa = s => s[0].toUpperCase() + s.slice(1);
const VIEC = [["ăn sáng", 6, "sáng"], ["vào lớp học buổi sáng", 7, "sáng"], ["ăn trưa", 11, "trưa"], ["đi ngủ buổi tối", 9, "tối"], ["ăn tối", 6, "tối"]];
TOAN.chuong(9, {
  bai: ["Xem giờ đúng", "Các ngày trong tuần"],
  the: [
    { b: 0, ten: "Giờ đúng", ghi: "Kim dài chỉ số 12. Kim ngắn chỉ số nào thì là bấy nhiêu giờ.", hinh: dongHo(3, 0), vd: ["Đồng hồ chỉ <b>3 giờ</b>."] },
    { b: 1, ten: "Một tuần có 7 ngày", ghi: "Thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật. Hết Chủ nhật lại đến thứ Hai." }
  ],
  dang: [
    d("gio", 0, () => { const h = ng(1, 12); return S("Đồng hồ chỉ mấy giờ?", h, "Kim dài chỉ số 12, kim ngắn chỉ số " + h + ": <b>" + h + " giờ</b>.", { dv: "giờ", hinh: dongHo(h, 0) }); }),
    d("chongio", 0, () => { const h = ng(1, 11); return Ch("Đồng hồ chỉ mấy giờ?", h + " giờ", tron([12, h + 1, h > 1 ? h - 1 : 3, h + 2 > 12 ? 5 : h + 2]).filter(x => x !== h).map(x => x + " giờ"), "Nhìn kim ngắn: chỉ số " + h + ". Kim dài chỉ số 12 là giờ đúng.", { hinh: dongHo(h, 0) }); }),
    d("kim", 0, () => { const h = ng(1, 12), n = Math.random() < .5; return S("Lúc " + h + " giờ, kim " + (n ? "ngắn" : "dài") + " chỉ vào số mấy?", n ? h : 12, n ? "Kim ngắn chỉ giờ: số <b>" + h + "</b>." : "Giờ đúng thì kim dài luôn chỉ số <b>12</b>."); }),
    d("saugio", 0, () => { const h = ng(1, 8), k = ng(1, 4); return S("Bây giờ là " + h + " giờ. " + k + " giờ nữa là mấy giờ?", h + k, "Đếm thêm " + k + " giờ: " + h + " + " + k + " = <b>" + (h + k) + "</b> (giờ).", { dv: "giờ", hinh: dongHo(h, 0) }); }),
    d("homsau", 1, () => { const i = ng(0, 6), k = mot([1, -1]), j = (i + k + 7) % 7; return Ch("Hôm nay là " + T[i] + ". " + (k > 0 ? "Ngày mai" : "Hôm qua") + " là thứ mấy?", hoa(T[j]), tron(T.filter((_, x) => x !== j)).map(hoa), (k > 0 ? "Ngay sau " : "Ngay trước ") + T[i] + " là <b>" + T[j] + "</b>."); }),
    d("bayngay", 1, () => { const x = mot([["Một tuần có mấy ngày?", 7, "Từ thứ Hai đến Chủ nhật có <b>7</b> ngày."], ["Từ thứ Hai đến thứ Sáu có mấy ngày?", 5, "Hai, Ba, Tư, Năm, Sáu: <b>5</b> ngày."], ["Thứ Bảy và Chủ nhật là mấy ngày?", 2, "Hai ngày cuối tuần."], ["Hai tuần có mấy ngày?", 14, "7 + 7 = <b>14</b> ngày."]]); return S(x[0], x[1], x[2], { dv: "ngày" }); }),
    d("ngay", 1, () => { const n = ng(2, 22), i = ng(0, 6), k = ng(1, 5); return Ch("Hôm nay là " + T[i] + ", ngày " + n + ". Vậy " + T[(i + k) % 7] + " tới là ngày mấy?", "Ngày " + (n + k), ["Ngày " + (n + k + 1), "Ngày " + (n + k - 1), "Ngày " + (n + 7)], "Đếm tiếp " + k + " ngày: " + n + " + " + k + " = <b>" + (n + k) + "</b>."); }, true)
  ],
  cap: () => { const r = []; for (let h = 1; h < 11; h++) for (let k = 1; h + k <= 12 && k < 5; k++) r.push([h + k + " giờ", h + " giờ, thêm " + k + " giờ", "g"]); T.forEach((x, i) => { r.push([hoa(T[(i + 1) % 7]), "ngày sau " + x, "t"], [hoa(T[(i + 6) % 7]), "ngày trước " + x, "t"]); }); return r; }
});
}

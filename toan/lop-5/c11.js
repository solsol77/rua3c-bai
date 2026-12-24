/* Lớp 5, chủ đề 11: Một số yếu tố thống kê và xác suất */
{
const { d, S, Ch, Gi, quat, chps, ng, mot, tron, ti, ps, rg } = TOAN.D;
const CH = [["Môn thể thao yêu thích", ["Bóng đá", "Cầu lông", "Bơi", "Cờ vua"]], ["Cách đến trường", ["Đi bộ", "Xe đạp", "Xe máy", "Xe buýt"]], ["Loại quả bán được", ["Cam", "Xoài", "Dưa", "Ổi"]]];
const bo = () => { const c = mot(CH), v = mot([[40, 30, 20, 10], [50, 25, 15, 10], [45, 30, 20, 5], [35, 30, 25, 10], [60, 20, 15, 5]]), t = tron(v); return { c, t, h: quat(c[1].map((x, i) => [x, t[i]])) }; };
TOAN.chuong(11, {
  bai: ["Biểu đồ hình quạt tròn", "Tỉ số của số lần lặp lại một sự kiện"],
  the: [
    { b: 0, ten: "Biểu đồ hình quạt tròn", ghi: "Cả hình tròn là 100%. Phần nào càng rộng thì chiếm tỉ số phần trăm càng lớn.", hinh: quat([["Bóng đá", 50], ["Bơi", 30], ["Cờ vua", 20]]) },
    { b: 0, ten: "Tính số lượng", ghi: "Lấy tổng nhân với số phần trăm rồi chia 100.", vd: ["Có 40 bạn, 30% thích bơi: 40 × 30 : 100 = <b>12</b> bạn"] },
    { b: 1, ten: "Tỉ số lặp lại", ghi: "Tỉ số giữa số lần sự kiện xảy ra và tổng số lần thực hiện.", vd: ["Gieo 20 lần, mặt 6 chấm ra 3 lần: tỉ số $\\f{3}{20}$"] }
  ],
  dang: [
    d("doc", 0, () => { const { c, t, h } = bo(), i = ng(0, 3); return S(c[0] + ": “" + c[1][i] + "” chiếm bao nhiêu phần trăm?", t[i], "Nhìn phần cùng màu với “" + c[1][i] + "”: <b>" + t[i] + "%</b>.", { dv: "%", hinh: h }); }),
    d("nhat", 0, () => { const { c, t, h } = bo(), l = Math.random() < .5, k = t.indexOf(Math[l ? "max" : "min"](...t)); return Gi(c[0] + ": loại nào " + (l ? "nhiều" : "ít") + " nhất?", c[1], c[1][k], "Phần " + (l ? "rộng" : "hẹp") + " nhất là " + c[1][k] + " (" + t[k] + "%).", { hinh: h }); }),
    d("soluong", 0, () => { const { c, t, h } = bo(), n = mot([100, 200, 300, 400, 500]), i = ng(0, 3); return S(c[0] + " của " + n + " phiếu trả lời. Có bao nhiêu phiếu ghi “" + c[1][i] + "”?", n * t[i] / 100, n + " × " + t[i] + " : 100 = <b>" + n * t[i] / 100 + "</b> (phiếu).", { dv: "phiếu", hinh: h }); }),
    d("tong2", 0, () => { const { c, t, h } = bo(), i = ng(0, 3), j = (i + ng(1, 3)) % 4; return S(c[0] + ": “" + c[1][i] + "” và “" + c[1][j] + "” chiếm tất cả bao nhiêu phần trăm?", t[i] + t[j], t[i] + "% + " + t[j] + "% = <b>" + (t[i] + t[j]) + "%</b>.", { dv: "%", hinh: h }); }),
    d("thieu", 0, () => { const a = ng(4, 9) * 5, b = ng(2, 6) * 5; return S("Biểu đồ hình quạt tròn có ba phần: phần thứ nhất " + a + "%, phần thứ hai " + b + "%. Phần còn lại chiếm bao nhiêu phần trăm?", 100 - a - b, "Cả hình tròn là 100%: 100 − " + a + " − " + b + " = <b>" + (100 - a - b) + "</b> (%).", { dv: "%" }); }),
    chps("tiso", 1, () => { const n = mot([10, 15, 20, 25, 30, 40]), k = ng(2, n - 3), v = mot([["Tung đồng xu", "mặt ngửa"], ["Lấy bóng trong hộp", "bóng đỏ"], ["Gieo xúc xắc", "mặt có số chấm lẻ"]]); return [v[0] + " " + n + " lần, có " + k + " lần được " + v[1] + ". Tỉ số của số lần được " + v[1] + " và tổng số lần là", [k, n], [[n - k, n], [k, n - k], [n, k]], "Số lần xảy ra chia tổng số lần: " + ps(k, n) + (rg(k, n) === ps(k, n) ? "" : " = <b>" + rg(k, n) + "</b>") + "."]; }),
    chps("bang", 1, () => { const v = Array.from({ length: 6 }, () => ng(1, 9)), n = v.reduce((a, b) => a + b), i = ng(0, 5); return ["Gieo xúc xắc, số lần ra 1, 2, 3, 4, 5, 6 chấm lần lượt là " + v.join(", ") + ". Tỉ số của số lần ra " + (i + 1) + " chấm và tổng số lần gieo là", [v[i], n], [[v[(i + 1) % 6], n + 1], [n - v[i], n], [v[i], n - v[i]]], "Tổng số lần: " + v.join(" + ") + " = " + n + ". Tỉ số: " + ps(v[i], n) + "."]; }),
    d("nguoc", 1, () => { const n = mot([20, 40, 60, 100]), k = ng(3, n / 2); return S("Tung đồng xu " + n + " lần, mặt sấp ra " + k + " lần. Hỏi mặt ngửa ra mấy lần?", n - k, n + " − " + k + " = <b>" + (n - k) + "</b> (lần).", { dv: "lần" }); })
  ],
  cap: () => { const r = []; for (let i = 0; i < 50; i++) { const p = ng(1, 9) * 10, n = ng(2, 20) * 10; r.push([ti(p * n / 100) + " bạn", p + "% của " + n + " bạn", "a"]); } return r; }
});
}

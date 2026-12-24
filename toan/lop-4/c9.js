/* Lớp 4, chủ đề 9: Làm quen với yếu tố thống kê, xác suất */
{
const { d, S, Ch, Gi, cot, ng, mot, tron } = TOAN.D;
const NG = ["T2", "T3", "T4", "T5", "T6"], tao = () => { let v; do { v = NG.map(() => ng(1, 9)); } while (new Set(v).size < 5); return v; }, H = v => cot(NG.map((x, i) => [x, v[i]]), 10, "quyển"), T = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu"], hoa = s => s[0].toUpperCase() + s.slice(1);
TOAN.chuong(9, {
  bai: ["Dãy số liệu thống kê", "Biểu đồ cột", "Số lần xuất hiện của một sự kiện"],
  the: [
    { b: 0, ten: "Dãy số liệu", ghi: "Ghi lại các số liệu theo thứ tự. Có thể tìm số lớn nhất, bé nhất, trung bình cộng.", vd: ["Chiều cao (cm): 132, 128, 135, 130. Số thứ hai là 128, lớn nhất là 135."] },
    { b: 1, ten: "Biểu đồ cột", ghi: "Cột càng cao thì số liệu càng lớn. Số ghi trên đầu cột là số liệu của cột đó.", hinh: H([3, 7, 5, 8, 2]) },
    { b: 2, ten: "Số lần xuất hiện", ghi: "Gieo xúc xắc nhiều lần và ghi lại, ta đếm được mỗi mặt xuất hiện mấy lần." }
  ],
  dang: [
    d("day", 0, () => { const v = Array.from({ length: 5 }, () => ng(120, 145)), i = ng(0, 4); return S("Chiều cao (cm) của 5 bạn: " + v.join(", ") + ". Số thứ " + ["nhất", "hai", "ba", "tư", "năm"][i] + " trong dãy là số nào?", v[i], "Đếm từ trái sang: <b>" + v[i] + "</b>."); }),
    d("lonbe", 0, () => { const v = Array.from({ length: 5 }, () => ng(20, 45)), l = Math.random() < .5, k = Math[l ? "max" : "min"](...v); return S("Cân nặng (kg) của 5 bạn: " + v.join(", ") + ". Bạn " + (l ? "nặng" : "nhẹ") + " nhất nặng bao nhiêu ki-lô-gam?", k, (l ? "Lớn" : "Bé") + " nhất trong dãy là <b>" + k + "</b>.", { dv: "kg" }); }),
    d("tb", 0, () => { const tb = ng(20, 40), a = ng(1, 5), b = ng(1, 5), v = tron([tb - a, tb + a, tb - b, tb + b]); return S("Tính trung bình cộng của dãy số liệu " + v.join(", "), tb, "(" + v.join(" + ") + ") : 4 = " + 4 * tb + " : 4 = <b>" + tb + "</b>."); }),
    d("doc", 1, () => { const v = tao(), i = ng(0, 4); return S("Biểu đồ cho biết số sách thư viện cho mượn. " + hoa(T[i]) + " cho mượn bao nhiêu quyển?", v[i], "Cột " + NG[i] + " ghi số <b>" + v[i] + "</b>.", { dv: "quyển", hinh: H(v) }); }),
    d("nhat", 1, () => { const v = tao(), l = Math.random() < .5, k = v.indexOf(Math[l ? "max" : "min"](...v)); return Ch("Ngày nào thư viện cho mượn " + (l ? "nhiều" : "ít") + " sách nhất?", hoa(T[k]), tron(T.filter((_, i) => i !== k)).map(hoa), "Cột " + (l ? "cao" : "thấp") + " nhất là " + NG[k] + ".", { hinh: H(v) }); }),
    d("hon", 1, () => { const v = tao(); let i = ng(0, 4), j = (i + ng(1, 4)) % 5; if (v[i] < v[j]) [i, j] = [j, i]; return S(hoa(T[i]) + " cho mượn nhiều hơn " + T[j] + " bao nhiêu quyển?", v[i] - v[j], v[i] + " − " + v[j] + " = <b>" + (v[i] - v[j]) + "</b> (quyển).", { dv: "quyển", hinh: H(v) }); }),
    d("tong", 1, () => { const v = tao(), s = v.reduce((a, b) => a + b); return S("Cả 5 ngày thư viện cho mượn bao nhiêu quyển sách?", s, v.join(" + ") + " = <b>" + s + "</b> (quyển).", { dv: "quyển", hinh: H(v) }); }),
    d("demmat", 2, () => { const v = Array.from({ length: 10 }, () => ng(1, 6)), m = mot(v), n = v.filter(x => x === m).length; return S("Gieo xúc xắc 10 lần được số chấm: " + v.join(", ") + ". Mặt " + m + " chấm xuất hiện mấy lần?", n, "Đếm các số " + m + " trong dãy: <b>" + n + "</b> lần.", { dv: "lần" }); }),
    d("dongxu", 2, () => { const n = ng(12, 30), s = ng(4, n - 4); return S("Tung đồng xu " + n + " lần thấy mặt sấp xuất hiện " + s + " lần. Mặt ngửa xuất hiện mấy lần?", n - s, "Mỗi lần chỉ có sấp hoặc ngửa: " + n + " − " + s + " = <b>" + (n - s) + "</b> (lần).", { dv: "lần" }); }),
    d("chan", 2, () => { const v = Array.from({ length: 10 }, () => ng(1, 6)), c = Math.random() < .5, n = v.filter(x => (x % 2 === 0) === c).length; return S("Gieo xúc xắc 10 lần được số chấm: " + v.join(", ") + ". Số chấm là số " + (c ? "chẵn" : "lẻ") + " xuất hiện mấy lần?", n, "Đếm các số " + (c ? "2, 4, 6" : "1, 3, 5") + ": <b>" + n + "</b> lần.", { dv: "lần" }); })
  ]
});
}

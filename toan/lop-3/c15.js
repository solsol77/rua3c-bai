/* Lớp 3, chủ đề 15: Làm quen với yếu tố thống kê, xác suất */
{
const { d, S, Ch, Gi, bangSo, ng, mot, tron, svg } = TOAN.D;
const CH = [["Số sách đã đọc", ["Lớp 3A", "Lớp 3B", "Lớp 3C", "Lớp 3D"], "quyển"], ["Số cây đã trồng", ["Tổ 1", "Tổ 2", "Tổ 3", "Tổ 4"], "cây"], ["Số xe đạp đã bán", ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4"], "chiếc"]];
const bs = () => { const c = mot(CH); let v; do { v = c[1].map(() => ng(12, 60)); } while (new Set(v).size < 4); return { c, v, h: bangSo([[""].concat(c[1]), [c[0]].concat(v)]) }; };
const MAU = [["đỏ", "q3"], ["xanh", "q0"], ["vàng", "q1"]], bong = n => svg(300, 40, tron([].concat.apply([], n.map((k, i) => Array(k).fill(MAU[i][1])))).map((c, i) => '<circle cx="' + (20 + i * 36) + '" cy="20" r="15" class="' + c + '"/>').join(""), "Các quả bóng trong hộp");
TOAN.chuong(15, {
  bai: ["Bảng số liệu", "Khả năng xảy ra của một sự kiện"],
  the: [
    { b: 0, ten: "Đọc bảng số liệu", ghi: "Tìm đúng mục cần hỏi rồi dóng sang số liệu của mục đó.", hinh: bangSo([["", "Tổ 1", "Tổ 2", "Tổ 3"], ["Số cây", 15, 20, 18]]), vd: ["Tổ 2 trồng <b>20</b> cây"] },
    { b: 1, ten: "Có mấy khả năng?", ghi: "Hộp có bóng đỏ và bóng xanh, lấy một quả thì có <b>2 khả năng</b>: được đỏ hoặc được xanh. Gieo xúc xắc có 6 khả năng." }
  ],
  dang: [
    d("doc", 0, () => { const { c, v, h } = bs(), i = ng(0, 3); return S(c[0] + " của " + c[1][i].replace(/^./, x => x.toLowerCase()) + " là bao nhiêu?", v[i], "Tìm trong bảng, " + c[1][i] + ": <b>" + v[i] + "</b>.", { dv: c[2], hinh: h }); }),
    d("nhat", 0, () => { const { c, v, h } = bs(), l = Math.random() < .5, k = v.indexOf(Math[l ? "max" : "min"](...v)); return Gi("Mục nào có số liệu " + (l ? "lớn" : "bé") + " nhất?", c[1], c[1][k], "So sánh " + v.join(", ") + ": " + (l ? "lớn" : "bé") + " nhất là " + v[k] + ".", { hinh: h }); }),
    d("hieu", 0, () => { const { c, v, h } = bs(); let i = ng(0, 3), j = (i + ng(1, 3)) % 4; if (v[i] < v[j]) [i, j] = [j, i]; return S(c[1][i] + " nhiều hơn " + c[1][j].replace(/^./, x => x.toLowerCase()) + " bao nhiêu " + c[2] + "?", v[i] - v[j], v[i] + " − " + v[j] + " = <b>" + (v[i] - v[j]) + "</b>.", { dv: c[2], hinh: h }); }),
    d("tong", 0, () => { const { c, v, h } = bs(), s = v.reduce((a, b) => a + b); return S("Có tất cả bao nhiêu " + c[2] + "?", s, v.join(" + ") + " = <b>" + s + "</b>.", { dv: c[2], hinh: h }); }),
    d("khanang", 1, () => { const n = mot([[3, 2, 0], [2, 2, 3], [5, 0, 0], [1, 4, 2], [0, 3, 3], [2, 1, 1]]), k = n.filter(Boolean).length; return S("Nhắm mắt lấy 1 quả bóng. Có mấy khả năng về màu của quả bóng?", k, "Trong hộp có " + k + " màu: " + n.map((x, i) => x ? MAU[i][0] : "").filter(Boolean).join(", ") + " nên có <b>" + k + "</b> khả năng.", { hinh: bong(n) }); }),
    d("cothe", 1, () => { const v = mot([["Gieo một con xúc xắc thì có mấy khả năng về số chấm?", 6, "Số chấm có thể là 1, 2, 3, 4, 5, 6."], ["Tung một đồng xu thì có mấy khả năng?", 2, "Mặt sấp hoặc mặt ngửa."], ["Rút một thẻ trong các thẻ số 1, 2, 3, 4 thì có mấy khả năng?", 4, "Được 1, 2, 3 hoặc 4."], ["Rút một thẻ trong các thẻ số 5, 6, 7 thì có mấy khả năng?", 3, "Được 5, 6 hoặc 7."], ["Gieo xúc xắc, có mấy khả năng được số chấm lớn hơn 4?", 2, "Được 5 chấm hoặc 6 chấm."], ["Gieo xúc xắc, có mấy khả năng được số chấm là số chẵn?", 3, "Được 2, 4 hoặc 6 chấm."]]); return S(v[0], v[1], v[2]); }),
    d("dung", 1, () => { const n = mot([[3, 2, 0], [0, 3, 3], [2, 0, 4], [2, 2, 2]]), i = ng(0, 2), c = n[i] > 0; return Gi("Lấy 1 quả bóng trong hộp. “Lấy được bóng " + MAU[i][0] + "” có thể xảy ra không?", ["Có thể", "Không thể"], c ? "Có thể" : "Không thể", c ? "Trong hộp có bóng " + MAU[i][0] + " nên có thể lấy được." : "Trong hộp không có bóng " + MAU[i][0] + ".", { hinh: bong(n) }); })
  ]
});
}

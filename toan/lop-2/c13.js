/* Lớp 2, chủ đề 13: Làm quen với yếu tố thống kê, xác suất */
{
const { d, S, Ch, Gi, ng, mot, tron, svg, chuS } = TOAN.D;
const VAT = [["apple", "Táo"], ["banana", "Chuối"], ["orange", "Cam"], ["pear", "Lê"], ["mango", "Xoài"], ["lemon", "Chanh"]], K = ["Chắc chắn", "Có thể", "Không thể"];
const tao = () => { const v = tron(VAT).slice(0, 3), n = tron([1, 2, 3, 4, 5, 6]).slice(0, 3); return v.map((x, i) => [x[0], x[1], n[i]]); };
const tranh = (ds, u) => svg(320, ds.length * 46 + 4, ds.map((x, i) => chuS(4, 30 + i * 46, x[1], "nho1", "start") + '<path d="M58 ' + (i * 46 + 46) + 'H316" class="luoi"/>' + Array.from({ length: x[2] }, (_, j) => '<image href="../../starters/hinh/' + x[0] + '.svg" x="' + (62 + j * 42) + '" y="' + (6 + i * 46) + '" width="36" height="36"/>').join("")).join(""), "Biểu đồ tranh: " + ds.map(x => x[1] + " " + x[2]).join(", "));
const hop = (a, b) => svg(300, 64, '<rect x="2" y="4" width="296" height="56" rx="12" class="o1"/>' + tron(Array(a).fill("q3").concat(Array(b).fill("q0"))).map((c, i) => '<circle cx="' + (30 + i * 38) + '" cy="32" r="15" class="' + c + '"/>').join(""), a + " bóng đỏ, " + b + " bóng xanh");
TOAN.chuong(13, {
  bai: ["Biểu đồ tranh", "Chắc chắn, có thể, không thể"],
  the: [
    { b: 0, ten: "Đọc biểu đồ tranh", ghi: "Mỗi hình là 1 quả. Đếm số hình ở mỗi hàng rồi so sánh.", hinh: tranh([["apple", "Táo", 4], ["banana", "Chuối", 2]]), vd: ["Táo nhiều hơn chuối 4 − 2 = 2 quả"] },
    { b: 1, ten: "Ba khả năng", ghi: "Trong hộp chỉ có bóng đỏ thì lấy ra <b>chắc chắn</b> là bóng đỏ, <b>không thể</b> là bóng xanh. Hộp có cả hai màu thì <b>có thể</b> đỏ, có thể xanh.", hinh: hop(4, 2) }
  ],
  dang: [
    d("doc", 0, () => { const t = tao(), k = ng(0, 2); return S("Có bao nhiêu quả " + t[k][1].toLowerCase() + "?", t[k][2], "Đếm hàng " + t[k][1] + ": <b>" + t[k][2] + "</b> quả.", { dv: "quả", hinh: tranh(t) }); }),
    d("nhat", 0, () => { const t = tao(), n = Math.random() < .5, k = t.slice().sort((a, b) => n ? b[2] - a[2] : a[2] - b[2])[0]; return Gi("Loại quả nào " + (n ? "nhiều" : "ít") + " nhất?", t.map(x => x[1]), k[1], t.map(x => x[1] + " " + x[2] + " quả").join(", ") + ".", { hinh: tranh(t) }); }),
    d("hon", 0, () => { const t = tao().sort((a, b) => b[2] - a[2]), i = ng(0, 1), a = t[i], b = t[i + 1]; return S(a[1] + " nhiều hơn " + b[1].toLowerCase() + " mấy quả?", a[2] - b[2], a[2] + " − " + b[2] + " = <b>" + (a[2] - b[2]) + "</b> (quả).", { dv: "quả", hinh: tranh(tron(t)) }); }),
    d("tong", 0, () => { const t = tao(), s = t.reduce((a, x) => a + x[2], 0); return S("Có tất cả bao nhiêu quả?", s, t.map(x => x[2]).join(" + ") + " = <b>" + s + "</b> (quả).", { dv: "quả", hinh: tranh(t) }); }),
    d("bong", 1, () => { const [a, b] = mot([[5, 0], [6, 0], [3, 3], [2, 4], [4, 2], [0, 5]]), m = mot(["đỏ", "xanh"]), n = m === "đỏ" ? a : b, k = n === a + b ? 0 : n ? 1 : 2; return Gi("Nhắm mắt lấy 1 quả bóng. Quả bóng đó … có màu " + m + ".", K, K[k], "Trong hộp có " + a + " bóng đỏ và " + b + " bóng xanh" + (k === 0 ? ", quả nào cũng " + m : k === 2 ? ", không có quả nào " + m : ", nên có lúc được " + m + ", có lúc không") + ". Chọn <b>" + K[k].toLowerCase() + "</b>.", { hinh: hop(a, b), viec: "Chọn từ điền vào chỗ trống" }); }),
    d("doisong", 1, () => { const v = mot([["Ngày mai … trời mưa.", 1], ["Mặt trời … mọc ở phía đông.", 0], ["Con cá … biết bay lên mặt trăng.", 2], ["Gieo xúc xắc … được mặt 7 chấm.", 2], ["Gieo xúc xắc … được mặt 3 chấm.", 1], ["Sau thứ Hai … là thứ Ba.", 0], ["Tung đồng xu … được mặt sấp.", 1], ["Tháng 4 … có 31 ngày.", 2], ["Đội bóng của lớp em … thắng trận tới.", 1], ["Gieo xúc xắc … được số chấm bé hơn 7.", 0]]); return Gi(v[0], K, K[v[1]], ["Điều này lúc nào cũng đúng.", "Có lúc xảy ra, có lúc không.", "Điều này không bao giờ xảy ra."][v[1]] + " Chọn <b>" + K[v[1]].toLowerCase() + "</b>.", { viec: "Chọn từ điền vào chỗ trống" }); })
  ]
});
}

/* Lớp 10, chương V: Các số đặc trưng của mẫu số liệu không ghép nhóm */
{
const { d, S, Ch, Gi, bangSo, bang, dung, lamtron, ng, nk, mot, tron, ti } = TOAN.D;
const X = (a, b) => a - b, tong = a => a.reduce((s, x) => s + x, 0), tv = a => { const n = a.length, h = n >> 1; return n % 2 ? a[h] : (a[h - 1] + a[h]) / 2; };
const mau = (n, a, b) => Array.from({ length: n }, () => ng(a, b)), TP = a => { const s = a.slice().sort(X), h = s.length >> 1; return [tv(s.slice(0, h)), tv(s), tv(s.slice(-h))]; };
/* mẫu có trung bình nguyên */
const mtb = n => { let a; do { a = mau(n, 3, 15); } while (tong(a) % n); return a; };
TOAN.chuong(5, {
  bai: ["Số gần đúng và sai số", "Các số đặc trưng đo xu thế trung tâm", "Các số đặc trưng đo độ phân tán"],
  the: [
    { b: 0, ten: "Sai số", ghi: "Sai số tuyệt đối $Δ_a = |\\bar{a} - a|$ với $\\bar{a}$ là số đúng, a là số gần đúng. Viết $\\bar{a} = a ± d$ nghĩa là số đúng nằm trong [a − d; a + d].<br>Sai số tương đối $δ_a = \\f{Δ_a}{|a|}$, càng nhỏ thì đo càng chính xác." },
    { b: 1, ten: "Trung bình, trung vị, mốt", ghi: "Trung bình: tổng chia cho n. Trung vị: số đứng giữa khi <b>đã xếp thứ tự</b> (n chẵn: trung bình hai số giữa). Mốt: giá trị xuất hiện nhiều nhất." },
    { b: 1, ten: "Tứ phân vị", ghi: "$Q_2$ là trung vị. $Q_1$ là trung vị nửa dưới, $Q_3$ là trung vị nửa trên (n lẻ thì bỏ $Q_2$ ra khỏi hai nửa)." },
    { b: 2, ten: "Khoảng biến thiên, khoảng tứ phân vị", ghi: "R = lớn nhất − bé nhất. $Δ_Q = Q_3 - Q_1$.<br>Giá trị bất thường: nhỏ hơn $Q_1 - 1,5Δ_Q$ hoặc lớn hơn $Q_3 + 1,5Δ_Q$." },
    { b: 2, ten: "Phương sai, độ lệch chuẩn", ghi: "$s^2 = \\f{(x_1 - \\bar{x})^2 + … + (x_n - \\bar{x})^2}{n}$; $s = \\r{s^2}$. Càng lớn thì số liệu càng phân tán." }
  ],
  dang: [
    d("saiso", 0, () => { const a = ng(20, 99) / 10, e = ng(1, 9) / 100 * mot([1, -1]), b = Math.round((a + e) * 100) / 100; return S("Số đúng là " + ti(b) + ", dùng số gần đúng " + ti(a) + ". Sai số tuyệt đối là bao nhiêu?", Math.abs(e), "|" + ti(b) + " − " + ti(a) + "| = <b>" + ti(Math.abs(e)) + "</b>."); }),
    d("khoangdung", 0, () => { const a = ng(20, 90), k = ng(1, 5) / 10; return Ch("Đo chiều dài được " + a + " ± " + ti(k) + " (cm). Chiều dài đúng nằm trong đoạn", "[" + ti(a - k) + "; " + ti(a + k) + "]", ["[" + a + "; " + ti(a + k) + "]", "[" + ti(a - 2 * k) + "; " + ti(a + 2 * k) + "]", "[" + ti(a - k) + "; " + a + "]"], "Từ a − d đến a + d."); }),
    d("tuongdoi", 0, () => { const a = mot([20, 25, 40, 50, 100, 200]), k = mot([1, 2, 4]) / 10, p = Math.round(k / a * 1e5) / 1e3; return S("Đo được " + a + " ± " + ti(k) + " (m). Sai số tương đối không vượt quá bao nhiêu phần trăm?", p, ti(k) + " : " + a + " · 100% = <b>" + ti(p) + "%</b>.", { dv: "%" }); }),
    d("quytron", 0, () => { const a = ng(10000, 999999) / 1000, k = mot([1, 2]), r = Math.round(a * Math.pow(10, k) + 1e-9) / Math.pow(10, k); return S("Làm tròn số " + ti(a) + " đến hàng phần " + (k === 1 ? "mười" : "trăm"), r, "Xét chữ số ngay sau hàng phần " + (k === 1 ? "mười" : "trăm") + ": từ 5 trở lên thì cộng thêm 1 đơn vị vào hàng làm tròn. Được <b>" + ti(r) + "</b>."); }),
    d("trungbinh", 1, () => { const a = mtb(ng(5, 7)); return S("Tìm số trung bình của mẫu số liệu: " + a.join("; "), tong(a) / a.length, tong(a) + " : " + a.length + " = <b>" + tong(a) / a.length + "</b>."); }),
    d("trungvi", 1, () => { const a = mau(ng(5, 9), 1, 20), s = a.slice().sort(X); return S("Tìm trung vị của mẫu số liệu: " + a.join("; "), tv(s), "Xếp thứ tự: " + s.join("; ") + ". Trung vị là <b>" + ti(tv(s)) + "</b>."); }),
    d("mot", 1, () => { const m = ng(3, 12), a = tron([m, m, m].concat(tron([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].filter(x => x !== m)).slice(0, 5))); return S("Tìm mốt của mẫu số liệu: " + a.join("; "), m, "Giá trị " + m + " xuất hiện nhiều nhất (3 lần)."); }),
    d("tuphanvi", 1, () => { const a = mau(ng(7, 10), 1, 20), Q = TP(a), k = mot([0, 2]), s = a.slice().sort(X); return S("Tìm tứ phân vị $Q_" + (k + 1) + "$ của mẫu số liệu: " + a.join("; "), Q[k], "Xếp thứ tự: " + s.join("; ") + ". Trung vị nửa " + (k ? "trên" : "dưới") + " là <b>" + ti(Q[k]) + "</b>."); }),
    d("bangts", 1, () => { let f, t; do { f = mau(4, 1, 6); t = 5 * f[0] + 6 * f[1] + 7 * f[2] + 8 * f[3]; } while (t * 10 % tong(f)); return S("Tính điểm trung bình theo bảng tần số", t / tong(f), "(5 · " + f[0] + " + 6 · " + f[1] + " + 7 · " + f[2] + " + 8 · " + f[3] + ") : " + tong(f) + " = <b>" + ti(t / tong(f)) + "</b>.", { hinh: bangSo([["Điểm", 5, 6, 7, 8], ["Tần số"].concat(f)]) }); }),
    d("bienthien", 2, () => { const a = mau(ng(6, 9), 1, 40), m = Math.max(...a), n = Math.min(...a); return S("Tìm khoảng biến thiên của mẫu số liệu: " + a.join("; "), m - n, m + " − " + n + " = <b>" + (m - n) + "</b>."); }),
    d("dq", 2, () => { const a = mau(ng(7, 10), 1, 20), Q = TP(a), s = a.slice().sort(X); return S("Tìm khoảng tứ phân vị của mẫu số liệu: " + a.join("; "), Q[2] - Q[0], "Xếp thứ tự: " + s.join("; ") + ". $Q_3 - Q_1$ = " + ti(Q[2]) + " − " + ti(Q[0]) + " = <b>" + ti(Q[2] - Q[0]) + "</b>."); }),
    d("phuongsai", 2, () => { const m = ng(4, 12), [e, ps] = mot([[[-2, -1, 0, 1, 2], 2], [[-3, -1, 0, 1, 3], 4], [[-4, -2, 0, 2, 4], 8], [[-1, -1, 0, 1, 1], .8], [[-3, -1, 1, 3], 5], [[-2, -2, 2, 2], 4], [[-3, -3, 3, 3], 9], [[-6, -2, 0, 2, 6], 16]]), a = tron(e.map(x => x + m)), l = Number.isInteger(Math.sqrt(ps)) && Math.random() < .6; return S("Tính " + (l ? "độ lệch chuẩn" : "phương sai") + " của mẫu số liệu: " + a.join("; "), l ? Math.sqrt(ps) : ps, "Trung bình " + m + ". Phương sai: " + tong(e.map(x => x * x)) + " : " + e.length + " = " + ti(ps) + (l ? ", độ lệch chuẩn <b>" + Math.sqrt(ps) + "</b>." : ".")); }),
    d("batthuong", 2, () => { const a = ng(10, 20), q = 2 * ng(1, 4), l = Math.random() < .5, x = l ? a - 1.5 * q : a + q + 1.5 * q; return S("Mẫu số liệu có $Q_1 = " + a + "$, $Q_3 = " + (a + q) + "$. Giá trị " + (l ? "nhỏ" : "lớn") + " hơn bao nhiêu thì coi là bất thường?", x, "$Δ_Q = " + q + "$. " + (l ? a + " − 1,5 · " + q : a + q + " + 1,5 · " + q) + " = <b>" + ti(x) + "</b>."); }),
    dung("dspt", 2, [["Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh số trung bình.", true, "Đó là ý nghĩa của độ lệch chuẩn."], ["Trung vị ít bị ảnh hưởng bởi giá trị bất thường hơn số trung bình.", true, "Trung vị chỉ phụ thuộc vị trí."], ["Phương sai có thể là số âm.", false, "Là trung bình của các bình phương."], ["Mẫu số liệu luôn có đúng một mốt.", false, "Có thể có nhiều mốt hoặc không có mốt."]])
  ],
  cap: () => { const r = []; for (let i = 0; i < 50; i++) { const a = mau(3, 1, 30), s = a.slice().sort(X); r.push([ti(s[1]), "Trung vị: " + a.join("; "), "v"], [ti(s[2] - s[0]), "Biến thiên: " + a.join("; "), "b"]); } return r; }
});
}

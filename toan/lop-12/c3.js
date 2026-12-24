/* Lớp 12, chương III: Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm */
{
const { d, S, Ch, Gi, bangSo, bang, dung, ng, mot, tron, ti } = TOAN.D;
const tong = f => f.reduce((x, y) => x + y, 0), gon = x => Math.round(x * 1e4) / 1e4, dep = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;
/* mẫu ghép nhóm: a đầu mút đầu, w độ dài nhóm, f tần số */
const bo = (dk, k) => { for (let i = 0; i < 20000; i++) { const a = mot([0, 10, 20, 40, 150]), w = mot([2, 4, 5, 10]), f = Array.from({ length: k || 4 }, () => ng(2, 12)), m = { a, w, f, n: tong(f) }; m.N = f.map((_, j) => "[" + (a + j * w) + "; " + (a + (j + 1) * w) + ")"); m.g = f.map((_, j) => a + (j + .5) * w); m.tb = tong(f.map((x, j) => x * m.g[j])) / m.n; m.s2 = tong(f.map((x, j) => x * (m.g[j] - m.tb) * (m.g[j] - m.tb))) / m.n; if (dk(m)) { m.h = bangSo([["Nhóm"].concat(m.N), ["Tần số"].concat(f)]); return m; } } throw new Error("không tìm được mẫu"); };
const pv = (m, r) => { const t = m.n * r; let c = 0, j = 0; while (c + m.f[j] < t - 1e-9) c += m.f[j++]; return { j, c, t, v: m.a + j * m.w + (t - c) / m.f[j] * m.w }; };
const viet = (m, p) => (m.a + p.j * m.w) + " + \\f{" + ti(p.t) + " - " + p.c + "}{" + m.f[p.j] + "} * " + m.w + " = " + ti(gon(p.v));
/* các bảng tần số cân đối: trung bình nguyên hoặc gọn, phương sai gọn */
const canDoi = () => bo(m => dep(m.tb) && dep(m.s2));
TOAN.chuong(3, {
  bai: ["Khoảng biến thiên và khoảng tứ phân vị", "Phương sai và độ lệch chuẩn"],
  the: [
    { b: 0, ten: "Khoảng biến thiên", ghi: "R = đầu mút phải của nhóm cuối có số liệu − đầu mút trái của nhóm đầu có số liệu." },
    { b: 0, ten: "Khoảng tứ phân vị", ghi: "$Δ_Q = Q_3 - Q_1$, với $Q_1$, $Q_3$ tính theo công thức của mẫu ghép nhóm:<br>$Q_1 = a + \\f{\\f{n}{4} - C}{m} * (b - a)$; $Q_3$ thay $\\f{n}{4}$ bằng $\\f{3n}{4}$.<br>Đo độ phân tán của 50% số liệu ở giữa, ít bị ảnh hưởng bởi giá trị bất thường." },
    { b: 1, ten: "Phương sai, độ lệch chuẩn", ghi: "$s^2 = \\f{1}{n}[m_1(x_1 - \\bar{x})^2 + … + m_k(x_k - \\bar{x})^2]$, $x_i$ là giá trị đại diện.<br>$s = \\r{s^2}$. s càng nhỏ thì số liệu càng <b>đồng đều</b>." }
  ],
  dang: [
    d("bienthien", 0, () => { const m = bo(() => true, 5); return S("Tính khoảng biến thiên của mẫu số liệu ghép nhóm", 5 * m.w, (m.a + 5 * m.w) + " − " + m.a + " = <b>" + 5 * m.w + "</b>.", { hinh: m.h }); }),
    d("bienthien0", 0, () => { const m = bo(() => true, 5), k = Math.random() < .5; m.f[k ? 0 : 4] = 0; return S("Tính khoảng biến thiên của mẫu số liệu ghép nhóm", 4 * m.w, "Nhóm " + m.N[k ? 0 : 4] + " không có số liệu nên không tính: " + (m.a + (k ? 5 : 4) * m.w) + " − " + (m.a + (k ? m.w : 0)) + " = <b>" + 4 * m.w + "</b>.", { hinh: bangSo([["Nhóm"].concat(m.N), ["Tần số"].concat(m.f)]) }); }),
    d("tuphanvi", 0, () => { const k = mot([1, 3]), m = bo(m => dep(pv(m, k / 4).v)), p = pv(m, k / 4); return S("Tính tứ phân vị $Q_" + k + "$ của mẫu số liệu ghép nhóm", gon(p.v), "Nhóm chứa $Q_" + k + "$: " + m.N[p.j] + ". $Q_" + k + " = " + viet(m, p) + "$.", { hinh: m.h }); }),
    d("nhomq", 0, () => { const k = mot([1, 3]), m = bo(m => { const p = pv(m, k / 4); return p.c + m.f[p.j] > p.t + 1e-9; }), p = pv(m, k / 4); return Ch("Nhóm nào chứa tứ phân vị $Q_" + k + "$?", m.N[p.j], m.N.filter((_, i) => i !== p.j), (k === 1 ? "n : 4" : "3n : 4") + " = " + ti(p.t) + ". Cộng dồn đến nhóm " + m.N[p.j] + " được " + (p.c + m.f[p.j]) + ".", { hinh: m.h }); }),
    d("deltaq", 0, () => { const m = bo(m => dep(pv(m, .25).v) && dep(pv(m, .75).v)), p = pv(m, .25), q = pv(m, .75); return S("Tính khoảng tứ phân vị của mẫu số liệu ghép nhóm", gon(q.v - p.v), "$Q_1 = " + viet(m, p) + "$<br>$Q_3 = " + viet(m, q) + "$<br>$Δ_Q$ = <b>" + ti(gon(q.v - p.v)) + "</b>.", { hinh: m.h }); }),
    d("trungbinh", 1, () => { const m = canDoi(); return S("Tính số trung bình của mẫu số liệu ghép nhóm", gon(m.tb), "(" + m.f.map((x, j) => x + " · " + ti(m.g[j])).join(" + ") + ") : " + m.n + " = <b>" + ti(gon(m.tb)) + "</b>.", { hinh: m.h }); }),
    d("phuongsai", 1, () => { const m = canDoi(); return S("Mẫu số liệu ghép nhóm có số trung bình " + ti(gon(m.tb)) + ". Tính phương sai", gon(m.s2), "[" + m.f.map((x, j) => x + " · (" + ti(m.g[j]) + " − " + ti(gon(m.tb)) + ")²").join(" + ") + "] : " + m.n + " = <b>" + ti(gon(m.s2)) + "</b>.", { hinh: m.h }); }),
    d("dolech", 1, () => { const s = ng(2, 30) / mot([1, 2, 10]), k = Math.random() < .5; return S(k ? "Mẫu số liệu có phương sai " + ti(gon(s * s)) + ". Tính độ lệch chuẩn" : "Mẫu số liệu có độ lệch chuẩn " + ti(s) + ". Tính phương sai", k ? s : gon(s * s), k ? "$s = \\r{" + ti(gon(s * s)) + "}$ = <b>" + ti(s) + "</b>." : ti(s) + "² = <b>" + ti(gon(s * s)) + "</b>."); }),
    d("sosanh", 1, () => { const a = ng(10, 40) / 10, b = a + ng(3, 20) / 10, d1 = Math.random() < .5; return Gi("Điểm trung bình hai lớp bằng nhau. Độ lệch chuẩn của lớp A là " + ti(d1 ? a : b) + ", lớp B là " + ti(d1 ? b : a) + ". Lớp nào có điểm đồng đều hơn?", ["Lớp A", "Lớp B", "Như nhau"], d1 ? "Lớp A" : "Lớp B", "Độ lệch chuẩn nhỏ hơn thì số liệu đồng đều hơn."); }),
    dung("dspt", 1, [["Độ lệch chuẩn có cùng đơn vị với số liệu.", true, "Phương sai có đơn vị bình phương, lấy căn thì về đơn vị ban đầu."], ["Khoảng tứ phân vị bị ảnh hưởng nhiều bởi giá trị bất thường.", false, "Nó chỉ dùng 50% số liệu ở giữa nên ít bị ảnh hưởng."], ["Phương sai càng lớn thì số liệu càng phân tán.", true, "Đó là ý nghĩa của phương sai."], ["Khoảng biến thiên của mẫu ghép nhóm luôn bằng khoảng biến thiên của mẫu gốc.", false, "Nó chỉ xấp xỉ khoảng biến thiên của mẫu gốc."]]),
    bang("chonso", 1, [["Số nào đo mức độ phân tán của mẫu số liệu?", "Độ lệch chuẩn", ["Trung vị", "Mốt", "Số trung bình"], "Ba số còn lại đo xu thế trung tâm."], ["Khoảng tứ phân vị của mẫu số liệu là", "$Q_3 - Q_1$", ["$Q_2 - Q_1$", "$Q_3 - Q_2$", "$Q_3 + Q_1$"], "Theo định nghĩa."], ["Phương sai của mẫu số liệu bằng 0 khi", "Các số liệu bằng nhau", ["Số trung bình bằng 0", "Mốt bằng số trung bình", "Trung vị bằng 0"], "Khi đó mọi độ lệch đều bằng 0."]])
  ],
  cap: () => { const r = []; for (let s = 2; s < 21; s++) r.push([ti(s), "Phương sai " + s * s + ", tìm s", "l"], [ti(s * s), "Độ lệch chuẩn " + s + ", s² = ?", "p"]); for (let i = 0; i < 30; i++) { const a = ng(10, 40), b = a + ng(3, 20); r.push([ti(b - a), "Q₁ = " + a + ", Q₃ = " + b + ", tìm Δ", "q"]); } return r; }
});
}

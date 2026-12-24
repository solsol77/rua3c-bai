/* Lớp 11, chương III: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm */
{
const { d, S, Ch, Gi, bangSo, bang, dung, ng, mot, tron, ti } = TOAN.D;
const tong = f => f.reduce((x, y) => x + y, 0), tru = (a, b) => ti(a) + " − " + ti(b), gon = x => Math.round(x * 1e4) / 1e4, dep = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;
/* mẫu ghép nhóm: a đầu mút đầu, w độ dài nhóm, f tần số */
const bo = dk => { for (let i = 0; i < 5000; i++) { const a = mot([0, 10, 20, 40, 150]), w = mot([4, 5, 10]), f = Array.from({ length: 5 }, () => ng(2, 12)), m = { a, w, f, n: tong(f) }; m.N = f.map((_, j) => "[" + (a + j * w) + "; " + (a + (j + 1) * w) + ")"); m.g = f.map((_, j) => a + (j + .5) * w); if (dk(m)) { m.h = bangSo([["Nhóm"].concat(m.N), ["Tần số"].concat(f)]); return m; } } throw new Error("không tìm được mẫu"); };
const pv = (m, r) => { const t = m.n * r; let c = 0, j = 0; while (c + m.f[j] < t - 1e-9) c += m.f[j++]; return { j, c, t, v: m.a + j * m.w + (t - c) / m.f[j] * m.w }; };
const mode = m => { const x = Math.max(...m.f), j = m.f.indexOf(x), l = m.f[j - 1] || 0, r = m.f[j + 1] || 0; return { j, l, r, x, v: m.a + j * m.w + (x - l) / (2 * x - l - r) * m.w, mot: m.f.filter(y => y === x).length === 1 }; };
TOAN.chuong(3, {
  bai: ["Mẫu số liệu ghép nhóm", "Các số đặc trưng đo xu thế trung tâm"],
  the: [
    { b: 0, ten: "Mẫu số liệu ghép nhóm", ghi: "Nhóm [a; b) có độ dài b − a, giá trị đại diện là $\\f{a + b}{2}$. Tần số của nhóm là số số liệu thuộc nhóm." },
    { b: 1, ten: "Số trung bình", ghi: "$\\bar{x} = \\f{m_1x_1 + … + m_kx_k}{n}$ với $x_i$ là giá trị đại diện, $m_i$ là tần số." },
    { b: 1, ten: "Trung vị, tứ phân vị", ghi: "Tìm nhóm [a; b) chứa $M_e$, C là tổng tần số các nhóm trước, m là tần số nhóm đó:<br>$M_e = a + \\f{\\f{n}{2} - C}{m} * (b - a)$.<br>$Q_1$, $Q_3$: thay $\\f{n}{2}$ bằng $\\f{n}{4}$, $\\f{3n}{4}$." },
    { b: 1, ten: "Mốt", ghi: "Nhóm [a; b) có tần số lớn nhất $m_j$:<br>$M_o = a + \\f{d_1}{d_1 + d_2} * (b - a)$<br>với $d_1 = m_j - m_{j-1}$, $d_2 = m_j - m_{j+1}$." }
  ],
  dang: [
    d("daidien", 0, () => { const m = bo(() => true), j = ng(0, 4); return S("Giá trị đại diện của nhóm " + m.N[j] + " là bao nhiêu?", m.g[j], "(" + (m.a + j * m.w) + " + " + (m.a + (j + 1) * m.w) + ") : 2 = <b>" + ti(m.g[j]) + "</b>."); }),
    d("comau", 0, () => { const m = bo(() => true); return S("Tìm cỡ mẫu n của mẫu số liệu ghép nhóm", m.n, m.f.join(" + ") + " = <b>" + m.n + "</b>.", { hinh: m.h }); }),
    d("thuoc", 0, () => { const m = bo(() => true), j = ng(1, 4), x = m.a + j * m.w + mot([0, 0, 1, 2]); return Ch("Giá trị " + x + " thuộc nhóm nào?", m.N[j], m.N.filter((_, i) => i !== j).reverse(), "Nhóm [a; b) lấy a, không lấy b.", { hinh: m.h }); }),
    d("itnhat", 0, () => { const m = bo(() => true), j = ng(1, 3), l = Math.random() < .5, t = tong(l ? m.f.slice(j) : m.f.slice(0, j)); return S("Có bao nhiêu số liệu " + (l ? "từ " + (m.a + j * m.w) + " trở lên" : "nhỏ hơn " + (m.a + j * m.w)) + "?", t, (l ? m.f.slice(j) : m.f.slice(0, j)).join(" + ") + " = <b>" + t + "</b>.", { hinh: m.h }); }),
    d("trungbinh", 1, () => { const tb = m => tong(m.f.map((x, j) => x * m.g[j])) / m.n, m = bo(m => dep(tb(m) * 10)); return S("Tính số trung bình của mẫu số liệu ghép nhóm", gon(tb(m)), "(" + m.f.map((x, j) => x + " · " + ti(m.g[j])).join(" + ") + ") : " + m.n + " = <b>" + ti(gon(tb(m))) + "</b>.", { hinh: m.h }); }),
    d("nhomtv", 1, () => { const m = bo(m => { const p = pv(m, .5); return p.c + m.f[p.j] > p.t; }), p = pv(m, .5); return Ch("Trung vị của mẫu số liệu thuộc nhóm nào?", m.N[p.j], m.N.filter((_, i) => i !== p.j), "n : 2 = " + ti(m.n / 2) + ". Cộng dồn tần số đến nhóm " + m.N[p.j] + " được " + (p.c + m.f[p.j]) + ", nhóm trước mới được " + p.c + ".", { hinh: m.h }); }),
    d("trungvi", 1, () => { const m = bo(m => dep(pv(m, .5).v)), p = pv(m, .5); return S("Tính trung vị của mẫu số liệu ghép nhóm", gon(p.v), "Nhóm chứa trung vị: " + m.N[p.j] + ". $M_e = " + (m.a + p.j * m.w) + " + \\f{" + ti(p.t) + " - " + p.c + "}{" + m.f[p.j] + "} * " + m.w + "$ = <b>" + ti(gon(p.v)) + "</b>.", { hinh: m.h }); }),
    d("tuphanvi", 1, () => { const k = mot([1, 3]), m = bo(m => dep(pv(m, k / 4).v)), p = pv(m, k / 4); return S("Tính tứ phân vị $Q_" + k + "$ của mẫu số liệu ghép nhóm", gon(p.v), "Nhóm chứa $Q_" + k + "$: " + m.N[p.j] + ". $Q_" + k + " = " + (m.a + p.j * m.w) + " + \\f{" + ti(p.t) + " - " + p.c + "}{" + m.f[p.j] + "} * " + m.w + "$ = <b>" + ti(gon(p.v)) + "</b>.", { hinh: m.h }); }),
    d("mot", 1, () => { const m = bo(m => { const o = mode(m); return o.mot && dep(o.v); }), o = mode(m); return S("Tính mốt của mẫu số liệu ghép nhóm", gon(o.v), "Nhóm có tần số lớn nhất: " + m.N[o.j] + ". $M_o = " + (m.a + o.j * m.w) + " + \\f{" + (o.x - o.l) + "}{" + (o.x - o.l) + " + " + (o.x - o.r) + "} * " + m.w + "$ = <b>" + ti(gon(o.v)) + "</b>.", { hinh: m.h }); }),
    d("nhommot", 1, () => { const m = bo(m => mode(m).mot), o = mode(m); return Ch("Nhóm nào chứa mốt của mẫu số liệu?", m.N[o.j], m.N.filter((_, i) => i !== o.j), "Nhóm có tần số lớn nhất là " + o.x + ".", { hinh: m.h }); }),
    bang("ynghia", 1, [["Số nào chia mẫu số liệu thành hai phần, mỗi phần khoảng 50% số liệu?", "Trung vị", ["Mốt", "Số trung bình", "Tứ phân vị Q₁"], "Đó là ý nghĩa của trung vị."], ["Khoảng 25% số liệu nhỏ hơn số nào?", "Tứ phân vị Q₁", ["Trung vị", "Tứ phân vị Q₃", "Mốt"], "Q₁ là tứ phân vị thứ nhất."], ["Số nào xấp xỉ giá trị xuất hiện nhiều nhất?", "Mốt", ["Trung vị", "Số trung bình", "Tứ phân vị Q₃"], "Mốt đại diện cho các số liệu có tần số lớn nhất."]])
  ],
  cap: () => { const r = []; for (let i = 0; i < 60; i++) { const a = ng(0, 30) * 5, w = mot([2, 4, 5, 10]); r.push([ti(a + w / 2), "Đại diện nhóm [" + a + "; " + (a + w) + ")", "d"]); } return r; }
});
}

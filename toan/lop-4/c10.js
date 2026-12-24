/* Lớp 4, chủ đề 10: Phân số */
{
const { d, S, Ch, chps, rutgon, ssps, pstg, phan, ps, rg, gon, bcnn, ucln, ng, mot, tron, DS } = TOAN.D;
TOAN.chuong(10, {
  bai: ["Khái niệm phân số", "Phân số và phép chia", "Phân số bằng nhau. Rút gọn", "Quy đồng mẫu số", "So sánh phân số"],
  the: [
    { b: 0, ten: "Tử số, mẫu số", ghi: "Mẫu số cho biết chia thành mấy phần bằng nhau. Tử số cho biết lấy mấy phần.", hinh: phan(5, 3), vd: ["Đã tô $\\f{3}{5}$ hình"] },
    { b: 1, ten: "Phép chia viết thành phân số", ghi: "Số bị chia là tử số, số chia là mẫu số.", vd: ["3 : 4 = $\\f{3}{4}$", "6 = $\\f{6}{1}$"] },
    { b: 2, ten: "Tính chất cơ bản", ghi: "Nhân hoặc chia cả tử và mẫu với cùng một số khác 0 thì được phân số bằng nó.", vd: ["$\\f{2}{3} = \\f{2 * 4}{3 * 4} = \\f{8}{12}$", "Rút gọn: $\\f{12}{18} = \\f{2}{3}$ (chia cả hai cho 6)"] },
    { b: 3, ten: "Quy đồng mẫu số", ghi: "Biến các phân số thành cùng mẫu. Lớp 4 chọn mẫu chung là mẫu lớn khi mẫu lớn chia hết cho mẫu bé.", vd: ["$\\f{1}{3}$ và $\\f{5}{6}$: $\\f{1}{3} = \\f{2}{6}$"] },
    { b: 4, ten: "So sánh", ghi: "Cùng mẫu thì so tử. Cùng tử thì mẫu nào bé hơn phân số đó lớn hơn. So với 1: tử lớn hơn mẫu thì lớn hơn 1.", vd: ["$\\f{3}{7}$ &lt; $\\f{5}{7}$", "$\\f{2}{5}$ &gt; $\\f{2}{9}$"] }
  ],
  dang: [
    chps("hinh", 0, () => { const n = ng(3, 10), k = ng(1, n - 1); return ["Đã tô màu mấy phần hình?", [k, n], [[n - k, n], [k, n - k], [k, n + 1], [k + 1, n]], "Hình chia đều " + n + " phần, tô " + k + " phần: <b>" + ps(k, n) + "</b>.", phan(n, k)]; }, { nguyen: true }),
    d("tumau", 0, () => { const [a, b] = pstg(3, 20), t = Math.random() < .5; return S((t ? "Tử số" : "Mẫu số") + " của phân số " + ps(a, b) + " là số nào?", t ? a : b, "Số trên gạch ngang là tử số, số dưới là mẫu số."); }),
    chps("thuong", 1, () => { const [a, b] = pstg(3, 15); return ["Viết phép chia " + a + " : " + b + " thành phân số", [a, b], [[b, a], [a + 1, b], [a, b + 1]], "Số bị chia làm tử số, số chia làm mẫu số: <b>" + ps(a, b) + "</b>."]; }, { nguyen: true }),
    chps("chiadeu", 1, () => { const [a, b] = pstg(3, 9); return ["Chia đều " + a + " cái bánh cho " + b + " bạn. Mỗi bạn được mấy phần cái bánh?", [a, b], [[b, a], [1, b], [a, a + b]], a + " : " + b + " = <b>" + ps(a, b) + "</b> (cái bánh)."]; }, { nguyen: true }),
    d("bangnhau", 2, () => { const [a, b] = pstg(2, 9), k = ng(2, 9), t = Math.random() < .5; return t ? S(ps(a, b) + " = $\\f{?}{" + b * k + "}$. Số thay cho dấu ? là số nào?", a * k, "Mẫu nhân " + k + " thì tử cũng nhân " + k + ": " + a + " × " + k + " = <b>" + a * k + "</b>.") : S(ps(a * k, b * k) + " = $\\f{" + a + "}{?}$. Số thay cho dấu ? là số nào?", b, "Tử chia " + k + " thì mẫu cũng chia " + k + ": " + b * k + " : " + k + " = <b>" + b + "</b>."); }),
    rutgon("rutgon", 2, () => [...pstg(2, 12), ng(2, 9)]),
    d("toigian", 2, () => { const [a, b] = pstg(4, 15), s = []; while (s.length < 3) { const [x, y] = pstg(2, 7), k = ng(2, 4), t = ps(x * k, y * k); if (s.indexOf(t) < 0) s.push(t); } return Ch("Phân số nào là phân số tối giản?", ps(a, b), s, ps(a, b) + " không có số nào (trừ 1) cùng chia hết cả tử và mẫu."); }),
    d("quydong", 3, () => { const [a, b] = pstg(2, 6), k = ng(2, 5), m = b * k; let c; do { c = ng(1, m - 1); } while (ucln(c, m) > 1); return Ch("Quy đồng mẫu số " + ps(a, b) + " và " + ps(c, m) + ". Phân số " + ps(a, b) + " được viết thành", ps(a * k, m), [ps(a, m), ps(a + k, m), ps(a * k + 1, m), ps(a * m, m)], "Mẫu chung là " + m + ". " + m + " : " + b + " = " + k + " nên nhân cả tử và mẫu với " + k + ": <b>" + ps(a * k, m) + "</b>."); }),
    d("mauchung", 3, () => { const b = ng(2, 9), k = ng(2, 6); return S("Mẫu số chung bé nhất của hai phân số có mẫu số " + b + " và " + b * k + " là số nào?", b * k, b * k + " chia hết cho " + b + " nên mẫu số chung bé nhất là <b>" + b * k + "</b>."); }),
    ssps("sscung", 4, () => { const m = ng(4, 15); return [ng(1, m), m, ng(1, m), m]; }), ssps("sstu", 4, () => { const a = ng(1, 8); return [a, ng(a + 1, 15), a, ng(a + 1, 15)]; }), ssps("ss", 4, () => { const [a, b] = pstg(2, 6), k = ng(2, 4), c = Math.max(1, Math.min(b * k - 1, a * k + mot([0, 1, -1, 2]))); return [a, b, c, b * k]; }),
    d("so1", 4, () => { const b = ng(3, 12), a = mot([b, b + ng(1, 5), ng(1, b - 1)]); return TOAN.D.Gi("Phân số " + ps(a, b) + " so với 1 thì thế nào?", ["Bé hơn 1", "Bằng 1", "Lớn hơn 1"], a < b ? "Bé hơn 1" : a === b ? "Bằng 1" : "Lớn hơn 1", "So tử số " + a + " với mẫu số " + b + "."); })
  ],
  cap: () => { const r = []; for (let i = 0; i < 50; i++) { const [a, b] = pstg(2, 9), k = ng(2, 9); r.push([a + "/" + b, "rút gọn " + a * k + "/" + b * k, "r"]); } return r; }
});
}

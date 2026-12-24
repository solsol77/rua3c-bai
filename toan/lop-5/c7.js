/* Lớp 5, chủ đề 7: Tỉ số và các bài toán liên quan */
{
const { d, S, Ch, chps, svg, net, chuS, ng, mot, ti, tron6, ps, rg, pstg, hai } = TOAN.D;
const T = x => ti(tron6(x));
/* sơ đồ tổng tỉ, hiệu tỉ: a phần và b phần */
const sd = (a, b, t) => { const u = Math.min(34, 210 / Math.max(a, b)), v = (y, n) => net("M62 " + y + "h" + n * u + Array.from({ length: n + 1 }, (_, i) => "M" + (62 + i * u) + " " + (y - 5) + "v10").join("")); return svg(300, 84, chuS(4, 27, "Số bé", "nho1", "start") + chuS(4, 63, "Số lớn", "nho1", "start") + v(22, a) + v(58, b) + chuS(284, 82, t, "do1", "end"), "Sơ đồ số phần"); };
const pc = () => { const k = mot([10, 20, 25, 30, 40, 50, 60, 75, 80, 5, 15, 12, 35]), n = mot([20, 40, 60, 80, 100, 120, 200, 300, 400, 500]); return [k, n, k * n / 100]; };
TOAN.chuong(7, {
  bai: ["Tỉ số. Tỉ lệ bản đồ", "Tỉ số phần trăm", "Tổng và tỉ số, hiệu và tỉ số", "Bài toán về tỉ số phần trăm"],
  the: [
    { b: 0, ten: "Tỉ số", ghi: "Tỉ số của a và b là a : b hay $\\f{a}{b}$. Nhớ đúng thứ tự.", vd: ["Có 3 bạn nam, 5 bạn nữ: tỉ số của số nam và số nữ là $\\f{3}{5}$"] },
    { b: 0, ten: "Tỉ lệ bản đồ", ghi: "Tỉ lệ 1 : 1 000 nghĩa là 1 cm trên bản đồ ứng với 1 000 cm thật.", vd: ["5 cm trên bản đồ 1 : 1 000 là 5 000 cm = 50 m"] },
    { b: 1, ten: "Tìm tỉ số phần trăm", ghi: "Chia hai số, lấy thương nhân 100 rồi viết thêm %.", vd: ["12 và 40: 12 : 40 = 0,3 = <b>30%</b>"] },
    { b: 2, ten: "Tổng và tỉ số", ghi: "Vẽ sơ đồ, tìm tổng số phần bằng nhau, tìm giá trị một phần rồi nhân lên. Biết hiệu thì dùng <b>hiệu số phần</b>.", hinh: sd(2, 3, "Tổng 50"), vd: ["2 + 3 = 5 phần; một phần 50 : 5 = 10; số bé 20, số lớn 30"] },
    { b: 3, ten: "Phần trăm của một số", ghi: "Muốn tìm 30% của 200, lấy 200 × 30 : 100. Muốn tìm một số biết 30% của nó là 60, lấy 60 × 100 : 30.", vd: ["30% của 200 là <b>60</b>", "Số có 30% bằng 60 là <b>200</b>"] }
  ],
  dang: [
    chps("tiso", 0, () => { const [a, b] = pstg(3, 12), k = ng(1, 3), v = mot([["bạn nam", "bạn nữ"], ["quả cam", "quả táo"], ["con gà", "con vịt"]]); return ["Có " + a * k + " " + v[0] + " và " + b * k + " " + v[1] + ". Tỉ số của số " + v[0] + " và số " + v[1] + " là", [a, b], [[b, a], [a, a + b], [b, a + b]], "Viết số " + v[0] + " làm tử số: " + ps(a * k, b * k) + (k > 1 ? " = <b>" + ps(a, b) + "</b>" : "") + "."]; }),
    d("bando", 0, () => { const t = mot([1000, 5000, 10000, 100000]), a = ng(2, 9), km = t === 100000, r = a * t / (km ? 100000 : 100); return S("Trên bản đồ tỉ lệ 1 : " + ti(t) + ", quãng đường dài " + a + " cm. Độ dài thật là bao nhiêu " + (km ? "ki-lô-mét" : "mét") + "?", r, a + " × " + ti(t) + " = " + ti(a * t) + " (cm) = <b>" + ti(r) + (km ? " km" : " m") + "</b>.", { dv: km ? "km" : "m" }); }),
    d("bando2", 0, () => { const t = mot([1000, 500, 2000]), a = ng(2, 12); return S("Sân trường dài " + a * t / 100 + " m. Trên bản đồ tỉ lệ 1 : " + ti(t) + " thì sân dài bao nhiêu xăng-ti-mét?", a, a * t / 100 + " m = " + ti(a * t) + " cm. " + ti(a * t) + " : " + ti(t) + " = <b>" + a + "</b> (cm).", { dv: "cm" }); }),
    d("tptram", 1, () => { let x; do { x = mot([ng(1, 99) / 100, ng(1, 9) / 10, ng(101, 150) / 100, ng(11, 999) / 1000]); } while (Math.random() < 0); return Math.random() < .5 ? S(T(x) + " = ? %", tron6(x * 100), "Nhân với 100: <b>" + T(x * 100) + "%</b>.", { dv: "%" }) : S(T(x * 100) + "% viết thành số thập phân là", x, "Chia cho 100: <b>" + T(x) + "</b>."); }),
    d("timpt", 1, () => { const [k, n, a] = pc(); return a % 1 ? S("Tỉ số phần trăm của 3 và 4 là bao nhiêu?", 75, "3 : 4 = 0,75 = <b>75%</b>.", { dv: "%" }) : S("Tỉ số phần trăm của " + a + " và " + n + " là bao nhiêu?", k, a + " : " + n + " = " + T(a / n) + " = <b>" + k + "%</b>.", { dv: "%" }); }),
    d("lophoc", 1, () => { const n = mot([20, 25, 40, 50]), k = mot([20, 40, 60, 80, 52, 36].filter(x => n * x % 100 === 0)); return S("Lớp có " + n + " học sinh, trong đó có " + n * k / 100 + " bạn nữ. Số bạn nữ chiếm bao nhiêu phần trăm số học sinh cả lớp?", k, n * k / 100 + " : " + n + " = " + T(k / 100) + " = <b>" + k + "%</b>.", { dv: "%" }); }),
    d("tongti", 2, () => { const [a, b] = pstg(2, 7), u = ng(3, 25), l = Math.random() < .5; return S("Tổng hai số là " + (a + b) * u + ", tỉ số của hai số là " + ps(a, b) + ". Tìm số " + (l ? "lớn" : "bé"), (l ? b : a) * u, "Tổng số phần: " + a + " + " + b + " = " + (a + b) + ". Một phần: " + (a + b) * u + " : " + (a + b) + " = " + u + ". Số " + (l ? "lớn" : "bé") + ": " + u + " × " + (l ? b : a) + " = <b>" + (l ? b : a) * u + "</b>.", { hinh: sd(a, b, "Tổng " + (a + b) * u) }); }),
    d("hieuti", 2, () => { const [a, b] = pstg(2, 7), u = ng(3, 25), l = Math.random() < .5, h = (b - a) * u; return S("Hiệu hai số là " + h + ", tỉ số của hai số là " + ps(a, b) + ". Tìm số " + (l ? "lớn" : "bé"), (l ? b : a) * u, "Hiệu số phần: " + b + " − " + a + " = " + (b - a) + ". Một phần: " + h + " : " + (b - a) + " = " + u + ". Số " + (l ? "lớn" : "bé") + ": " + u + " × " + (l ? b : a) + " = <b>" + (l ? b : a) * u + "</b>.", { hinh: sd(a, b, "Hiệu " + h) }); }),
    d("vantt", 2, () => { const [a, b] = pstg(2, 5), u = ng(4, 15), [x, y] = hai(); return S(x + " và " + y + " có tất cả " + (a + b) * u + " quyển truyện. Số truyện của " + x + " bằng " + ps(a, b) + " số truyện của " + y + ". Hỏi " + x + " có bao nhiêu quyển?", a * u, "Tổng số phần " + (a + b) + ", một phần " + u + " quyển. " + x + " có " + u + " × " + a + " = <b>" + a * u + "</b> (quyển).", { dv: "quyển" }); }),
    d("cua", 3, () => { const [k, n, a] = pc(); return S(k + "% của " + n + " là bao nhiêu?", a, n + " × " + k + " : 100 = <b>" + T(a) + "</b>."); }),
    d("nguoc", 3, () => { const [k, n, a] = pc(); return S("Tìm một số, biết " + k + "% của số đó là " + T(a), n, T(a) + " × 100 : " + k + " = <b>" + n + "</b>."); }),
    d("giamgia", 3, () => { const g = ng(5, 40) * 10000, k = mot([10, 20, 25, 30, 50]); return S("Chiếc áo giá " + ti(g) + " đồng, được giảm giá " + k + "%. Giá sau khi giảm là bao nhiêu đồng?", g - g * k / 100, "Số tiền giảm: " + ti(g) + " × " + k + " : 100 = " + ti(g * k / 100) + " (đồng). Còn lại: <b>" + ti(g - g * k / 100) + "</b> (đồng).", { dv: "đồng" }); }),
    d("laisuat", 3, () => { const g = ng(1, 20) * 1000000, k = ng(4, 8); return S("Gửi tiết kiệm " + ti(g) + " đồng, lãi suất " + k + "% một năm. Sau một năm tiền lãi là bao nhiêu đồng?", g * k / 100, ti(g) + " × " + k + " : 100 = <b>" + ti(g * k / 100) + "</b> (đồng).", { dv: "đồng" }); }, true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 50; i++) { const [k, n, a] = pc(); r.push([T(a), k + "% của " + n, "a"], [k + "%", "0," + String(k).padStart(2, "0").replace(/0$/, ""), "b"]); } return r; }
});
}

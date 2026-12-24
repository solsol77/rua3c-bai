/* Lớp 5, chủ đề 8: Thể tích. Đơn vị đo thể tích */
{
const { d, S, Ch, Gi, doi, doi2, ssdv, tinhdv, bang, ng, mot, ti, tron6, svg } = TOAN.D;
/* khối ghép từ a × b × c hình lập phương nhỏ */
const kh = (a, b, c) => { const u = 26, k = 11; let t = ""; const o = (x, y, cl, p) => '<path transform="translate(' + x + " " + y + ')" d="' + p + '" class="' + cl + '"/>'; const X = 6, Y = b * k + 6; for (let j = 0; j < c; j++) for (let i = 0; i < a; i++) t += o(X + i * u, Y + j * u, "c1", "M0 0h26v26h-26z"); for (let m = 0; m < b; m++) for (let i = 0; i < a; i++) t += o(X + i * u + m * k, Y - m * k, "q1v", "M0 0l11-11h26l-11 11z"); for (let m = 0; m < b; m++) for (let j = 0; j < c; j++) t += o(X + a * u + m * k, Y - m * k + j * u, "c2", "M0 0l11-11v26l-11 11z"); return svg(a * u + b * k + 12, c * u + b * k + 12, t, "Khối ghép từ các hình lập phương nhỏ"); };
const DV = [["dm³", "cm³", 1000, 40], ["m³", "dm³", 1000, 40]];
TOAN.chuong(8, {
  bai: ["Thể tích của một hình", "Xăng-ti-mét khối, đề-xi-mét khối, mét khối"],
  the: [
    { b: 0, ten: "Thể tích", ghi: "Thể tích là phần không gian mà vật chiếm chỗ. Đếm số khối lập phương nhỏ để so sánh.", hinh: kh(3, 2, 2), vd: ["Mỗi lớp có 3 × 2 = 6 khối, 2 lớp là <b>12</b> khối"] },
    { b: 1, ten: "cm³, dm³, m³", ghi: "Hai đơn vị liền nhau gấp kém nhau <b>1 000</b> lần. 1 dm³ = 1 lít.", vd: ["1 dm³ = 1 000 cm³", "1 m³ = 1 000 dm³ = 1 000 000 cm³"] }
  ],
  dang: [
    d("dem", 0, () => { const a = ng(2, 5), b = ng(1, 4), c = ng(1, 4); return S("Hình khối đặc này ghép từ bao nhiêu hình lập phương nhỏ?", a * b * c, "Mỗi lớp có " + a + " × " + b + " = " + a * b + " khối, có " + c + " lớp: <b>" + a * b * c + "</b> khối.", { hinh: kh(a, b, c) }); }),
    d("thetich", 0, () => { const a = ng(2, 5), b = ng(2, 4), c = ng(1, 4); return S("Mỗi hình lập phương nhỏ có thể tích 1 cm³. Thể tích hình này là bao nhiêu?", a * b * c, a + " × " + b + " × " + c + " = <b>" + a * b * c + "</b> (cm³).", { dv: "cm³", hinh: kh(a, b, c) }); }),
    d("chenh", 0, () => { const a = ng(3, 5), b = ng(2, 3), c = ng(2, 4), k = ng(1, 5); return S("Lấy đi " + k + " khối lập phương nhỏ khỏi hình này thì còn lại bao nhiêu khối?", a * b * c - k, a + " × " + b + " × " + c + " − " + k + " = <b>" + (a * b * c - k) + "</b>.", { hinh: kh(a, b, c) }); }),
    doi("doi", 1, DV), ssdv("ss", 1, [["dm³", "cm³", 1000, 9], ["m³", "dm³", 1000, 9]]), tinhdv("tinh", 1, ["cm³", "dm³", "m³"], () => mot([[ng(12, 90) / 10, "+", ng(12, 90) / 10], [ng(100, 300), "-", ng(20, 90)], [ng(12, 50), "*", ng(2, 9)], [ng(3, 30) * 4, "/", 4]])),
    d("tp1", 1, () => { const [u, v] = mot(DV), x = mot([ng(1, 9) / 10, ng(11, 99) / 100, ng(11, 99) / 10]); return S(ti(x) + " " + u + " = ? " + v, tron6(x * 1000), "Nhân với 1 000: <b>" + ti(x * 1000) + " " + v + "</b>.", { dv: v }); }),
    d("tp2", 1, () => { const [u, v] = mot(DV), a = ng(1, 9), b = ng(1, 99) * 10; return S(a + " " + u + " " + b + " " + v + " = ? " + u, a + b / 1000, b + " " + v + " = " + ti(b / 1000) + " " + u + ". Kết quả <b>" + ti(a + b / 1000) + " " + u + "</b>.", { dv: u }); }),
    d("lit", 1, () => { const a = ng(2, 9), k = Math.random() < .5; return k ? S("Bể chứa " + a + " m³ nước. Đó là bao nhiêu lít?", a * 1000, "1 m³ = 1 000 dm³ = 1 000 l nên " + a + " m³ = <b>" + ti(a * 1000) + " l</b>.", { dv: "l" }) : S("Chai nước 1,5 l có thể tích bao nhiêu xăng-ti-mét khối nếu có " + a + " chai như thế?", 1500 * a, "1,5 l = 1 500 cm³. " + a + " chai: <b>" + ti(1500 * a) + "</b> cm³.", { dv: "cm³" }); }),
    bang("uoc", 1, [["Thể tích viên xúc xắc khoảng bao nhiêu?", "1 cm³", ["1 dm³", "1 m³", "100 dm³"], "Xúc xắc có cạnh khoảng 1 cm."], ["Thể tích thùng xe tải khoảng bao nhiêu?", "20 m³", ["20 cm³", "20 dm³", "2 cm³"], "Thùng xe tải rất lớn nên đo bằng m³."], ["Hộp sữa 1 lít có thể tích bằng bao nhiêu?", "1 dm³", ["1 cm³", "1 m³", "10 cm³"], "1 lít = 1 dm³."], ["Thể tích phòng học khoảng bao nhiêu?", "150 m³", ["150 dm³", "150 cm³", "15 dm³"], "Phòng học đo bằng m³."]])
  ],
  cap: () => { const r = []; for (let n = 1; n < 10; n++) r.push([ti(n * 1000) + " cm³", n + " dm³", "a"], [ti(n * 1000) + " dm³", n + " m³", "b"], [n * 100 + " cm³", "0," + n + " dm³", "a"], [n * 100 + " dm³", "0," + n + " m³", "b"], [n + " l", n + " dm³ bằng mấy lít", "c"]); return r; }
});
}

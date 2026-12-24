/* Lớp 1, chủ đề 7: Độ dài và đo độ dài */
{
const { d, S, Ch, Gi, tinh, capn, ng, mot, tron, svg, thuoc, chuS } = TOAN.D;
const thanh = ds => svg(300, ds.length * 34, ds.map((x, i) => chuS(6, i * 34 + 22, x[0], "ten1", "start") + '<rect x="30" y="' + (i * 34 + 8) + '" width="' + x[1] * 24 + '" height="18" rx="6" class="c' + (i % 2 + 1) + '"/>').join(""), "Các thanh dài ngắn");
TOAN.chuong(7, {
  bai: ["Dài hơn, ngắn hơn", "Xăng-ti-mét"],
  the: [
    { b: 0, ten: "So sánh độ dài", ghi: "Đặt một đầu bằng nhau. Đầu kia của vật nào nhô ra xa hơn thì vật đó dài hơn.", hinh: thanh([["A", 9], ["B", 6]]), vd: ["Thanh A dài hơn thanh B."] },
    { b: 1, ten: "Đo bằng thước", ghi: "Đặt một đầu của vật vào vạch 0. Đầu kia chỉ số nào thì vật dài bấy nhiêu xăng-ti-mét (cm).", hinh: thuoc(10, 0, 6), vd: ["Thanh dài <b>6 cm</b>."] }
  ],
  dang: [
    d("dai", 0, () => { const [a, b, c] = tron([4, 5, 6, 7, 8, 9, 10]), t = [["A", a], ["B", b], ["C", c]], l = Math.random() < .5, k = Math[l ? "max" : "min"](a, b, c); return Gi("Thanh nào " + (l ? "dài" : "ngắn") + " nhất?", ["A", "B", "C"], t.find(x => x[1] === k)[0], "Ba thanh có đầu bên trái bằng nhau, nhìn đầu bên phải để so.", { hinh: thanh(t) }); }),
    d("oke", 0, () => { const a = ng(3, 9), u = 26; return S("Bút chì dài bằng mấy ô vuông?", a, "Đếm số ô vuông dưới bút chì: <b>" + a + "</b> ô.", { hinh: svg(290, 60, '<rect x="6" y="8" width="' + a * u + '" height="14" rx="6" class="c1"/>' + Array.from({ length: a }, (_, i) => '<rect x="' + (6 + i * u) + '" y="28" width="' + u + '" height="' + u + '" class="o1"/>').join(""), "Bút chì và các ô vuông") }); }),
    d("thuoc", 1, () => { const n = ng(2, 10); return S("Thanh màu vàng dài bao nhiêu xăng-ti-mét?", n, "Một đầu ở vạch 0, đầu kia ở vạch " + n + ": dài <b>" + n + " cm</b>.", { dv: "cm", hinh: thuoc(10, 0, n) }); }),
    d("thuoc2", 1, () => { const a = ng(1, 4), n = ng(2, 10 - a); return S("Thanh màu vàng dài bao nhiêu xăng-ti-mét?", n, "Bắt đầu ở vạch " + a + " chứ không phải vạch 0. Đếm số khoảng: " + (a + n) + " − " + a + " = <b>" + n + "</b> (cm).", { dv: "cm", hinh: thuoc(10, a, a + n) }); }, true),
    d("uoc", 1, () => { const v = mot([["bút chì mới", 18, 2, 90], ["gang tay của em", 12, 1, 70], ["cục tẩy", 4, 40, 90], ["quyển vở (chiều dài)", 24, 3, 99], ["que diêm", 5, 50, 80]]); return Ch("Độ dài nào hợp với " + v[0] + "?", v[1] + " cm", [v[2] + " cm", v[3] + " cm"], "1 cm chỉ bằng bề ngang ngón tay út. " + v[0][0].toUpperCase() + v[0].slice(1) + " dài khoảng <b>" + v[1] + " cm</b>."); }),
    d("congcm", 1, () => { const a = ng(2, 7), b = ng(1, 10 - a), c = Math.random() < .5; return S(c ? a + " cm + " + b + " cm = ? cm" : a + b + " cm − " + b + " cm = ? cm", c ? a + b : a, "Tính như số bình thường rồi viết thêm cm.", { dv: "cm" }); })
  ],
  cap: () => Array.from({ length: 40 }, () => { const a = ng(1, 9), b = ng(1, 9); return a + b <= 18 && Math.random() < .5 ? [a + b + " cm", a + " cm + " + b + " cm", "c"] : [a + " cm", a + b + " cm − " + b + " cm", "t"]; })
});
}

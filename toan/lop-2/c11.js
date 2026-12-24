/* Lớp 2, chủ đề 11: Độ dài và đơn vị đo độ dài. Tiền Việt Nam */
{
const { d, S, Ch, Gi, ss, ng, mot, tron, ti, svg, chuS, hai } = TOAN.D;
const DV = { cm: 1, dm: 10, m: 100 }, doi = () => mot([["dm", "cm", 10, 9], ["m", "dm", 10, 9], ["m", "cm", 100, 9]]);
const to = ds => svg(Math.min(ds.length, 3) * 92 + 4, Math.ceil(ds.length / 3) * 48 + 2, ds.map((x, i) => '<rect x="' + (4 + (i % 3) * 92) + '" y="' + (4 + Math.floor(i / 3) * 48) + '" width="84" height="38" rx="5" class="' + { 100: "q2", 200: "q3", 500: "q1", 1000: "q4" }[x] + '"/>' + chuS(46 + (i % 3) * 92, 28 + Math.floor(i / 3) * 48, ti(x) + " đ", "qc")).join(""), "Các thẻ tiền " + ds.join(", ") + " đồng");
TOAN.chuong(11, {
  bai: ["Đề-xi-mét, mét, ki-lô-mét", "Tiền Việt Nam"],
  the: [
    { b: 0, ten: "Các đơn vị đo độ dài", ghi: "Mỗi bậc sau gấp lên:", vd: ["1 dm = 10 cm", "1 m = 10 dm = 100 cm", "1 km = 1 000 m"] },
    { b: 0, ten: "Ước lượng", ghi: "Gang tay người lớn dài khoảng 2 dm. Cửa ra vào cao khoảng 2 m. Quãng đường đi thì đo bằng km." },
    { b: 1, ten: "Đồng", ghi: "Đồng là đơn vị tiền Việt Nam. 1 000 đồng đổi được 10 tờ 100 đồng, hoặc 5 tờ 200 đồng, hoặc 2 tờ 500 đồng.", hinh: to([100, 200, 500, 1000]) }
  ],
  dang: [
    d("doi", 0, () => { const [a, b, k, m] = doi(), n = ng(1, m); return S(n + " " + a + " = ? " + b, n * k, "1 " + a + " = " + k + " " + b + " nên " + n + " " + a + " = <b>" + n * k + " " + b + "</b>.", { dv: b }); }),
    d("doinguoc", 0, () => { const [a, b, k, m] = doi(), n = ng(1, m); return S(n * k + " " + b + " = ? " + a, n, k + " " + b + " = 1 " + a + " nên " + n * k + " " + b + " = <b>" + n + " " + a + "</b>.", { dv: a }); }),
    d("doihai", 0, () => { const m = ng(1, 8), n = ng(1, 9); return S(m + " dm " + n + " cm = ? cm", m * 10 + n, m + " dm = " + m * 10 + " cm, thêm " + n + " cm là <b>" + (m * 10 + n) + " cm</b>.", { dv: "cm" }); }),
    ss("ss", 0, () => { const [a, b, k, m] = doi(), n = ng(1, m), x = Math.max(1, n * k + mot([0, 0, 5, -5, k, -k])); return [n + " " + a, n * k, x + " " + b, x, "Đổi về cùng đơn vị: " + n + " " + a + " = " + n * k + " " + b + "."]; }),
    d("uoc", 0, () => { const v = mot([["Bút chì mới dài khoảng 18", "cm"], ["Cửa ra vào cao khoảng 2", "m"], ["Từ nhà lên thành phố xa khoảng 30", "km"], ["Cây dừa cao khoảng 9", "m"], ["Bàn học dài khoảng 12", "dm"], ["Quyển sách dài khoảng 24", "cm"], ["Xe máy đi một giờ được khoảng 40", "km"], ["Sân trường dài khoảng 60", "m"]]); return Gi(v[0] + " …", ["cm", "dm", "m", "km"], v[1], v[0] + " <b>" + v[1] + "</b>.", { viec: "Chọn đơn vị hợp lí" }); }),
    d("tinh", 0, () => { const u = mot(["km", "m", "dm"]), a = ng(12, 60), b = ng(5, 35), c = Math.random() < .5; return S(c ? a + " " + u + " + " + b + " " + u + " = ? " + u : a + b + " " + u + " − " + b + " " + u + " = ? " + u, c ? a + b : a, "Tính như số bình thường, viết thêm " + u + ".", { dv: u }); }),
    d("quangduong", 0, () => { const a = ng(15, 45), b = ng(12, 40); return S("Từ nhà đến chợ dài " + a + " km, từ chợ đến bến xe dài " + b + " km. Đi từ nhà qua chợ đến bến xe thì đi bao nhiêu ki-lô-mét?", a + b, a + " + " + b + " = <b>" + (a + b) + "</b> (km).", { dv: "km" }); }),
    d("demtien", 1, () => { let t; do { t = Array.from({ length: ng(2, 5) }, () => mot([100, 200, 200, 500])); } while (t.reduce((a, b) => a + b) > 1000); const s = t.reduce((a, b) => a + b); return S("Có tất cả bao nhiêu đồng?", s, "Cộng lại: " + t.join(" + ") + " = <b>" + ti(s) + "</b> (đồng).", { dv: "đồng", hinh: to(t) }); }),
    d("doitien", 1, () => { const [a, b] = mot([[1000, 100], [1000, 200], [1000, 500], [500, 100], [200, 100]]); return S("Đổi 1 tờ " + ti(a) + " đồng được mấy tờ " + b + " đồng?", a / b, Array(a / b).fill(b).join(" + ") + " = " + ti(a) + " nên đổi được <b>" + a / b + "</b> tờ.", { dv: "tờ" }); }),
    d("tralai", 1, () => { const g = ng(2, 9) * 100, [x] = hai(); return S(x + " mua một nhãn vở giá " + g + " đồng, đưa cô bán hàng 1 000 đồng. Cô trả lại bao nhiêu đồng?", 1000 - g, "10 trăm − " + g / 100 + " trăm = " + (10 - g / 100) + " trăm: <b>" + (1000 - g) + "</b> đồng.", { dv: "đồng" }); })
  ],
  cap: () => { const r = []; for (let n = 1; n <= 9; n++) r.push([n * 10 + " cm", n + " dm", "c"], [n * 100 + " cm", n + " m", "c"], [n * 10 + " dm", n + " m bằng mấy dm", "d"]); return r; }
});
}

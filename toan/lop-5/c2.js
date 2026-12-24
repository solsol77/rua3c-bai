/* Lớp 5, chủ đề 2: Số thập phân */
{
const { d, S, Ch, ss, ng, mot, tron, ti, tron6, doc, ps, X } = TOAN.D;
const tp = (k, max) => { let n; const p = Math.pow(10, k || ng(1, 3)); do { n = ng(1, (max || 60) * p); } while (n % 10 === 0); return n / p; };
const docTP = x => { const [a, b] = String(x).split("."); return doc(+a) + " phẩy " + (/^0/.test(b) || b.length > 2 && +b < 100 ? b.split("").map(c => doc(+c)).join(" ") : doc(+b)); };
const HG = ["phần mười", "phần trăm", "phần nghìn"], DV = [["m", "cm", 100], ["m", "dm", 10], ["km", "m", 1000], ["kg", "g", 1000], ["tấn", "kg", 1000], ["dm", "cm", 10], ["m²", "dm²", 100], ["cm²", "mm²", 100]];
const lt = (x, k) => Math.round(tron6(x * Math.pow(10, k))) / Math.pow(10, k);
TOAN.chuong(2, {
  bai: ["Khái niệm số thập phân", "So sánh số thập phân", "Viết số đo dưới dạng số thập phân", "Làm tròn số thập phân"],
  the: [
    { b: 0, ten: "Phần nguyên, phần thập phân", ghi: "Bên trái dấu phẩy là phần nguyên, bên phải là phần thập phân: phần mười, phần trăm, phần nghìn.", vd: ["$\\f{3}{10}$ = 0,3 &nbsp; $\\f{7}{100}$ = 0,07 &nbsp; $\\f{45}{1000}$ = 0,045", "12,58: mười hai phẩy năm mươi tám"] },
    { b: 0, ten: "Số 0 ở cuối", ghi: "Thêm hay bỏ số 0 ở tận cùng bên phải phần thập phân thì giá trị không đổi.", vd: ["0,5 = 0,50 = 0,500"] },
    { b: 1, ten: "So sánh", ghi: "So phần nguyên trước. Bằng nhau thì so phần mười, rồi phần trăm… <b>Không</b> phải số nào dài hơn thì lớn hơn.", vd: ["3,4 &gt; 3,28 vì 4 phần mười lớn hơn 2 phần mười"] },
    { b: 2, ten: "Số đo", ghi: "Đổi phần lẻ thành phân số thập phân rồi viết số thập phân.", vd: ["3 m 5 cm = $3\\f{5}{100}$ m = <b>3,05 m</b>", "2 km 40 m = <b>2,04 km</b>"] },
    { b: 3, ten: "Làm tròn", ghi: "Nhìn chữ số ngay sau hàng cần làm tròn: dưới 5 thì bỏ, từ 5 trở lên thì thêm 1.", vd: ["4,372 đến hàng phần mười: 4,4", "4,372 đến số tự nhiên gần nhất: 4"] }
  ],
  dang: [
    d("psstp", 0, () => { const k = ng(1, 3), p = Math.pow(10, k); let a; do { a = ng(1, p * 3); } while (a % 10 === 0); return S("Viết " + ps(a, p) + " thành số thập phân", a / p, "Mẫu số có " + k + " chữ số 0 nên phần thập phân có " + k + " chữ số: <b>" + ti(a / p) + "</b>."); }),
    d("hang", 0, () => { const x = tp(3, 90), i = ng(0, 2), b = String(x).split(".")[1]; return S("Chữ số hàng " + HG[i] + " của số " + ti(x) + " là mấy?", +b[i], "Sau dấu phẩy lần lượt là phần mười, phần trăm, phần nghìn: chữ số <b>" + b[i] + "</b>."); }),
    d("doc", 0, () => { const x = tp(ng(1, 2), 99), c = String(x).split("."), k = Math.pow(10, c[1].length); return Ch("Số thập phân “" + docTP(x) + "” viết thế nào?", x, [x * 10, x / 10, +c[0] + 1 + (+c[1]) / k, +(c[0] + "." + "0" + c[1])].map(tron6), "Phần nguyên " + c[0] + ", phần thập phân " + c[1] + ": <b>" + ti(x) + "</b>."); }),
    d("gom", 0, () => { const a = ng(1, 40), b = ng(1, 9), c = ng(1, 9); return S("Số gồm " + a + " đơn vị, " + b + " phần mười và " + c + " phần trăm là số nào?", tron6(a + b / 10 + c / 100), "Viết phần nguyên " + a + ", rồi " + b + " và " + c + " sau dấu phẩy: <b>" + ti(a + b / 10 + c / 100) + "</b>."); }),
    ss("ss", 1, () => { const x = tp(2, 20), y = mot([tron6(x + .1), Math.floor(x * 10) / 10, tron6(Math.floor(x) + ng(1, 9) / 10), tron6(x + .005), tron6(Math.floor(x * 10) / 10 + .009)]); return [ti(x), x, ti(y), y, "So phần nguyên, rồi phần mười, phần trăm, phần nghìn. Chỗ thiếu thì coi là 0."]; }),
    d("xep", 1, () => { const n = ng(0, 30), s = []; while (s.length < 4) { const x = tron6(n + mot([ng(1, 9) / 10, ng(11, 99) / 100])); if (s.indexOf(x) < 0) s.push(x); } return X("Xếp các số từ bé đến lớn", s, "Phần nguyên bằng nhau nên so phần mười, rồi phần trăm."); }),
    d("giua", 1, () => { const n = ng(1, 30); return S("Tìm số tự nhiên $x$, biết " + ti(tron6(n - ng(1, 9) / 10)) + " < $x$ < " + ti(tron6(n + ng(1, 9) / 10)), n, "Số tự nhiên nằm giữa hai số đó là <b>" + n + "</b>."); }),
    d("sodo", 2, () => { const [u, v, k] = mot(DV), a = ng(1, 20); let b; do { b = ng(1, k - 1); } while (k > 10 && b % 10 === 0 && Math.random() < .7); return S(a + " " + u + " " + b + " " + v + " = ? " + u, tron6(a + b / k), "1 " + u + " = " + ti(k) + " " + v + " nên " + b + " " + v + " = " + ps(b, k) + " " + u + " = " + ti(b / k) + " " + u + ". Kết quả <b>" + ti(a + b / k) + " " + u + "</b>.", { dv: u }); }),
    d("sodo2", 2, () => { const [u, v, k] = mot(DV); let b; do { b = ng(1, k * 5); } while (b % k === 0); return S(ti(b) + " " + v + " = ? " + u, tron6(b / k), ti(b) + " " + v + " = " + ps(b, k) + " " + u + " = <b>" + ti(b / k) + " " + u + "</b>.", { dv: u }); }),
    d("sodo3", 2, () => { const [u, v, k] = mot(DV), x = tp(ng(1, String(k).length - 1), 9); return S(ti(x) + " " + u + " = ? " + v, tron6(x * k), "1 " + u + " = " + ti(k) + " " + v + " nên " + ti(x) + " " + u + " = <b>" + ti(x * k) + " " + v + "</b>.", { dv: v }); }),
    d("lamtron", 3, () => { const x = tp(3, 50), k = ng(0, 2), r = lt(x, k), u = Math.pow(10, -k), H = ["số tự nhiên gần nhất", "hàng phần mười", "hàng phần trăm"][k]; return Ch("Làm tròn " + ti(x) + " đến " + H, r, [r > x ? r - u : r + u, r + 2 * u, Math.max(0, r - 2 * u), k ? lt(x, k - 1) : lt(x, 1)].map(tron6), "Nhìn chữ số ngay sau: " + String(x.toFixed(3)).split(".")[1][k] + (r > x ? " (từ 5 trở lên) nên thêm 1." : " (bé hơn 5) nên giữ nguyên.") + " Kết quả <b>" + ti(r) + "</b>."); }),
    d("xx", 3, () => { const n = ng(3, 40), l = Math.random() < .5; return S("Số thập phân " + (l ? "lớn" : "bé") + " nhất có một chữ số ở phần thập phân mà làm tròn đến số tự nhiên gần nhất được " + n + " là số nào?", l ? n + .4 : n - .5, "Các số từ " + ti(n - .5) + " đến " + ti(n + .4) + " (một chữ số sau dấu phẩy) làm tròn được " + n + "."); }, true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 25; i++) { const a = ng(1, 99), b = ng(1, 9); if (a % 10) r.push([ti(a / 100), a + " phần trăm", "a"], [ti(a / 10), a + " phần mười", "a"]); r.push([ti(b + a / 100), b + " m " + a + " cm = mấy m", "b"]); } return r; }
});
}

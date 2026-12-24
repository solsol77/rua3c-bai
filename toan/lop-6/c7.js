/* Lớp 6, chương VII: Số thập phân */
{
const { d, S, Ch, Gi, X, ss, ng, nk, mot, tron, ti, tron6, pt, ps, tinhra } = TOAN.D, abs = Math.abs;
const tp = (max, k) => { const p = Math.pow(10, k || ng(1, 2)); let n; do { n = ng(2, max * p); } while (n % 10 === 0); return n / p; }, am = (m, k) => (Math.random() < .55 ? -1 : 1) * tp(m, k), N = x => x < 0 ? "(" + ti(x) + ")" : ti(x);
const lt = (x, k) => (x < 0 ? -1 : 1) * Math.round(tron6(abs(x) * Math.pow(10, k))) / Math.pow(10, k);
/* lời giải cộng hai số có dấu theo hút, đẩy */
const hd = (a, b) => { const s = tron6(a + b), l = abs(a) > abs(b) ? a : b, n = l === a ? b : a; return a < 0 === b < 0 ? "Cùng dấu thì hút: " + ti(abs(a)) + " + " + ti(abs(b)) + " = " + ti(abs(s)) + ", giữ dấu chung. Kết quả <b>" + ti(s) + "</b>." : s ? "Khác dấu thì đẩy: " + ti(abs(l)) + " − " + ti(abs(n)) + " = " + ti(abs(s)) + ", giữ dấu của số to hơn khi bỏ dấu. Kết quả <b>" + ti(s) + "</b>." : "Hai số đối nhau đẩy hết: <b>0</b>."; };
const cd = () => { let a, b; do { a = am(20); b = am(20); } while (a > 0 && b > 0 || a === -b); return [a, b]; };
TOAN.chuong(7, {
  bai: ["Số thập phân", "Tính toán với số thập phân", "Làm tròn và ước lượng", "Tỉ số và tỉ số phần trăm"],
  the: [
    { b: 0, ten: "Số thập phân âm", ghi: "Phân số thập phân âm viết thành số thập phân âm. Hai số đối nhau chỉ khác dấu.", vd: ["$\\f{-37}{100}$ = −0,37", "Số đối của −2,5 là 2,5"] },
    { b: 0, ten: "So sánh", ghi: "Số âm bé hơn 0, bé hơn số dương. Hai số âm: số nào to hơn khi bỏ dấu thì bé hơn.", vd: ["−3,2 &lt; −3,15 vì 3,2 &gt; 3,15"] },
    { b: 1, ten: "Cộng, trừ", ghi: "Như số nguyên: <b>cùng dấu hút, khác dấu đẩy</b>. Hai dấu liền nhau gộp trước.", vd: ["−2,5 − 1,3 = −3,8", "−2,5 + 1,3 = −1,2"] },
    { b: 1, ten: "Nhân, chia", ghi: "Tính phần số rồi xét dấu: cùng dấu ra dương, khác dấu ra âm.", vd: ["(−1,2) · 0,5 = −0,6"] },
    { b: 2, ten: "Làm tròn", ghi: "Nhìn chữ số ngay bên phải hàng làm tròn: dưới 5 bỏ đi, từ 5 trở lên cộng thêm 1.", vd: ["−3,276 đến hàng phần mười: −3,3"] },
    { b: 3, ten: "Tỉ số phần trăm", ghi: "Tỉ số phần trăm của a và b là $\\f{a}{b} * 100%$. Tìm m% của a: $a * \\f{m}{100}$. Tìm số biết m% của nó là a: $a : \\f{m}{100}$." }
  ],
  dang: [
    d("viet", 0, () => { const k = ng(1, 3), p = Math.pow(10, k); let a; do { a = nk(-p * 2, p * 2); } while (a % 10 === 0); return S("Viết " + ps(a, p) + " dưới dạng số thập phân", tron6(a / p), "Mẫu có " + k + " chữ số 0 nên phần thập phân có " + k + " chữ số: <b>" + ti(a / p) + "</b>."); }),
    d("doi", 0, () => { const x = am(30); return Ch("Số đối của " + ti(x) + " là", -x, [x, tron6(-x * 10), 0], "Đổi dấu: <b>" + ti(-x) + "</b>."); }),
    ss("ss", 0, () => { const a = am(9, 2), b = mot([tron6(a + .1), lt(a, 1), -a, tron6(a - .01), tron6(a - .1)]); return [ti(a), a, ti(b), b, a < 0 && b < 0 ? "Bỏ dấu trừ ra so: " + ti(-a) + " và " + ti(-b) + ". Với số âm thì ngược lại." : "So phần nguyên, rồi từng hàng sau dấu phẩy; số âm bé hơn số dương."]; }),
    d("xep", 0, () => { const s = []; while (s.length < 4) { const x = am(4, 1); if (s.indexOf(x) < 0) s.push(x); } return X("Xếp các số theo thứ tự tăng dần", s, "Số âm đứng trước. Trong các số âm, số to hơn khi bỏ dấu thì bé hơn."); }),
    d("cong", 1, () => { const [a, b] = cd(), k = Math.random() < .5; return S(k && b < 0 || b >= 0 ? ti(a) + (b < 0 ? " − " : " + ") + ti(abs(b)) + " = ?" : ti(a) + " + " + N(b) + " = ?", tron6(a + b), hd(a, b)); }),
    d("truam", 1, () => { const a = am(15), b = -tp(15), r = tron6(a - b); return Ch(ti(a) + " − " + N(b) + " = ?", r, [tron6(a + b), tron6(-r), tron6(-a - b), tron6(r + 1)], "Gộp “− (−” thành “+”: " + ti(a) + " + " + ti(-b) + ". " + hd(a, -b)); }),
    d("nhan", 1, () => { const a = am(9, 1), b = am(6, 1), r = tron6(a * b); return S(pt(a, "*", b) + " = ?", r, ti(abs(a)) + " · " + ti(abs(b)) + " = " + ti(abs(r)) + ". " + (r < 0 ? "Khác dấu nên kết quả âm" : "Cùng dấu nên kết quả dương") + ": <b>" + ti(r) + "</b>."); }),
    d("chia", 1, () => { const b = am(6, 1), q = nk(-12, 12), a = tron6(b * q); return S(pt(a, "/", b) + " = ?", q, ti(abs(a)) + " : " + ti(abs(b)) + " = " + abs(q) + ". " + (q < 0 ? "Khác dấu nên kết quả âm" : "Cùng dấu nên kết quả dương") + ": <b>" + ti(q) + "</b>."); }),
    d("hoply", 1, () => { const a = am(12, 1), x = tp(9, 1); return mot([() => S(ti(a) + " · " + ti(x) + " + " + N(a) + " · " + ti(tron6(10 - x)) + " = ?", tron6(a * 10), "Đặt thừa số chung: " + N(a) + " · (" + ti(x) + " + " + ti(10 - x) + ") = " + N(a) + " · 10 = <b>" + ti(a * 10) + "</b>."), () => S("2,5 · " + N(a) + " · 4 = ?", tron6(a * 10), "(2,5 · 4) · " + N(a) + " = <b>" + ti(a * 10) + "</b>.")])(); }),
    d("lamtron", 2, () => { const x = (Math.random() < .4 ? -1 : 1) * ng(1001, 60000) / 1000, k = ng(0, 2), r = lt(x, k), u = Math.pow(10, -k); return Ch("Làm tròn " + ti(x) + " đến hàng " + ["đơn vị", "phần mười", "phần trăm"][k], r, [abs(r) > abs(x) ? r - Math.sign(x) * u : r + Math.sign(x) * u, k ? lt(x, k - 1) : lt(x, 1), r + 2 * u, r - 2 * u].map(tron6), "Nhìn chữ số ngay bên phải hàng đó: " + (abs(r) > abs(x) ? "từ 5 trở lên nên cộng thêm 1." : "bé hơn 5 nên giữ nguyên.") + " Kết quả <b>" + ti(r) + "</b>."); }),
    d("uocluong", 2, () => { const a = ng(2, 9) * 10 + mot([-1, 1]) * ng(1, 4) / 10, b = ng(3, 9) + mot([-1, 1]) * ng(1, 3) / 10, A = Math.round(a), B = Math.round(b); return Ch("Kết quả nào gần đúng nhất với " + ti(a) + " · " + ti(b) + "?", A * B, [A * B * 10, Math.round(A * B / 10), A * (B + 3), A + B].map(ti), "Làm tròn trước: " + A + " · " + B + " = <b>" + A * B + "</b>."); }),
    d("tptram", 3, () => { const n = mot([20, 25, 40, 50, 80, 200]), k = mot([5, 10, 15, 20, 30, 35, 45, 60, 75, 85].filter(x => n * x % 100 === 0)); return S("Tỉ số phần trăm của " + n * k / 100 + " và " + n + " là bao nhiêu?", k, n * k / 100 + " : " + n + " · 100% = <b>" + k + "%</b>.", { dv: "%" }); }),
    d("cua", 3, () => { const k = mot([5, 10, 15, 20, 25, 35, 40, 60, 75, 80]), n = mot([40, 60, 80, 120, 200, 240, 300, 500]); return Math.random() < .5 ? S(k + "% của " + n + " là bao nhiêu?", n * k / 100, n + " · " + ps(k, 100) + " = <b>" + ti(n * k / 100) + "</b>.") : S("Tìm một số, biết " + k + "% của số đó bằng " + ti(n * k / 100), n, ti(n * k / 100) + " : " + ps(k, 100) + " = <b>" + n + "</b>."); }),
    d("giam", 3, () => { const g = ng(4, 40) * 10000, k = mot([10, 15, 20, 25, 30, 40]), t = Math.random() < .4; return S("Một món hàng giá " + ti(g) + " đồng, " + (t ? "tăng" : "giảm") + " giá " + k + "%. Giá mới là bao nhiêu đồng?", g + (t ? 1 : -1) * g * k / 100, k + "% của " + ti(g) + " là " + ti(g * k / 100) + ". Giá mới <b>" + ti(g + (t ? 1 : -1) * g * k / 100) + "</b> đồng.", { dv: "đồng" }); }),
    d("mua", 3, () => { const g = ng(4, 30) * 10000, k = mot([10, 20, 25, 40, 50]); return S("Sau khi giảm giá " + k + "%, đôi giày còn " + ti(g * (100 - k) / 100) + " đồng. Giá ban đầu là bao nhiêu đồng?", g, "Giá sau giảm bằng " + (100 - k) + "% giá ban đầu: " + ti(g * (100 - k) / 100) + " : " + ps(100 - k, 100) + " = <b>" + ti(g) + "</b> (đồng).", { dv: "đồng" }); }, true)
  ],
  cap: () => Array.from({ length: 60 }, () => mot([() => { const a = nk(-90, 90) / 10, b = ng(1, 90) / 10; return [ti(a - b), ti(a) + " − " + ti(b), "c"]; }, () => { const a = -ng(11, 99) / 10, b = ng(11, 99) / 10; return [ti(a + b), ti(a) + " + " + ti(b), "c"]; }, () => { const a = nk(-9, 9) / 10, b = nk(-9, 9); return [ti(a * b), pt(a, "*", b), "n"]; }])())
});
}

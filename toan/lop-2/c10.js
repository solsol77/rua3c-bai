/* Lớp 2, chủ đề 10: Các số trong phạm vi 1000 */
{
const { d, S, Ch, ss, xep, ng, mot, tron, ti } = TOAN.D;
const M = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const doc = n => { if (n === 1000) return "một nghìn"; const t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, v = n % 10; let s = M[t] + " trăm"; if (!c && !v) return s; if (!c) return s + " linh " + M[v]; s += c === 1 ? " mười" : " " + M[c] + " mươi"; return s + (v === 0 ? "" : v === 1 && c > 1 ? " mốt" : v === 5 ? " lăm" : v === 4 && c > 1 ? " tư" : " " + M[v]); };
const g = n => ti(n) + " gồm " + Math.floor(n / 100) + " trăm, " + Math.floor(n / 10) % 10 + " chục, " + n % 10 + " đơn vị.";
const o = n => { let x = 4, t = ""; const a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10; for (let i = 0; i < a; i++) { t += '<rect x="' + (4 + (i % 3) * 46) + '" y="' + (4 + Math.floor(i / 3) * 46) + '" width="40" height="40" class="c1"/>' + TOAN.D.chuS(24 + (i % 3) * 46, 29 + Math.floor(i / 3) * 46, "100", "qc"); } x = Math.min(a, 3) * 46 + 12; for (let i = 0; i < b; i++) t += '<rect x="' + (x + i * 12) + '" y="4" width="8" height="40" class="c2"/>'; x += b * 12 + 6; for (let i = 0; i < c; i++) t += '<rect x="' + (x + (i % 3) * 13) + '" y="' + (4 + Math.floor(i / 3) * 13) + '" width="9" height="9" class="q3"/>'; return TOAN.svg(320, Math.ceil(a / 3) * 46 + 6, t, a + " trăm, " + b + " chục, " + c + " đơn vị"); };
TOAN.chuong(10, {
  bai: ["Trăm, chục, đơn vị", "Đọc, viết số có ba chữ số", "So sánh, thứ tự"],
  the: [
    { b: 0, ten: "Trăm, nghìn", ghi: "10 chục là 1 trăm. 10 trăm là 1 nghìn.", hinh: o(235), vd: ["235 = 200 + 30 + 5"] },
    { b: 1, ten: "Đọc số có 0 ở giữa", ghi: "Hàng chục là 0 thì đọc “linh”.", vd: ["405: bốn trăm linh năm", "450: bốn trăm năm mươi"] },
    { b: 2, ten: "So sánh", ghi: "So số trăm trước, rồi đến số chục, rồi đến số đơn vị.", vd: ["521 &gt; 498 vì 5 trăm lớn hơn 4 trăm", "367 &lt; 371 vì cùng 3 trăm, 6 chục bé hơn 7 chục"] }
  ],
  dang: [
    d("hinh", 0, () => { const n = ng(1, 5) * 100 + ng(0, 9) * 10 + ng(1, 9); return S("Hình vẽ biểu diễn số nào?", n, "Ô vuông to là 100, thanh là 10, ô nhỏ là 1. " + g(n), { hinh: o(n) }); }),
    d("gom", 0, () => { const n = ng(101, 999); return S("Số gồm " + Math.floor(n / 100) + " trăm, " + Math.floor(n / 10) % 10 + " chục và " + n % 10 + " đơn vị là số nào?", n, "Viết lần lượt trăm, chục, đơn vị: <b>" + n + "</b>."); }),
    d("chuso", 0, () => { const n = ng(102, 987), k = ng(0, 2); return S("Số " + n + " có chữ số hàng " + ["đơn vị", "chục", "trăm"][k] + " là mấy?", Math.floor(n / Math.pow(10, k)) % 10, g(n)); }),
    d("tong", 0, () => { const n = ng(1, 9) * 100 + ng(1, 9) * 10 + ng(1, 9), a = Math.floor(n / 100) * 100, b = Math.floor(n / 10) % 10 * 10, c = n % 10, k = ng(0, 2); return S(n + " = " + [a, b, c].map((x, i) => i === k ? "?" : x).join(" + "), [a, b, c][k], g(n)); }),
    d("doc", 1, () => { const n = mot([ng(101, 999), ng(1, 9) * 100 + ng(1, 9), ng(1, 9) * 100 + ng(1, 9) * 10]), t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, v = n % 10; return Ch("Số " + n + " đọc là gì?", doc(n), tron([t * 100 + v * 10 + c, (c || 1) * 100 + t * 10 + v, n + 10, n + 1, n - 10, n - 1].filter(x => x !== n && x < 1000)).map(doc), "Số " + n + " đọc là <b>" + doc(n) + "</b>."); }),
    d("viet", 1, () => { const n = mot([ng(101, 999), ng(1, 9) * 100 + ng(1, 9)]); return S("Số “" + doc(n) + "” viết thế nào?", n, g(n)); }),
    ss("ss", 2, () => { const a = ng(100, 999), b = mot([ng(100, 999), Math.min(999, Math.max(100, a + mot([-10, 10, 1, -1, 9, -9, 0])))]); return [String(a), a, String(b), b, "So từng hàng từ trái sang phải: trăm, chục, đơn vị."]; }),
    xep("xep", 2, () => ng(100, 999), "So số trăm trước, rồi số chục, rồi số đơn vị."),
    d("lien", 2, () => { const n = mot([ng(101, 998), ng(2, 9) * 100, ng(1, 9) * 100 + 99]), s = Math.random() < .5; return S("Số liền " + (s ? "sau" : "trước") + " của " + n + " là số nào?", s ? n + 1 : n - 1, (s ? "Thêm" : "Bớt") + " 1 được <b>" + ti(s ? n + 1 : n - 1) + "</b>."); }),
    d("day", 2, () => { const b = mot([1, 10, 100, 50]), a = b === 100 ? ng(1, 5) * 100 : b === 50 ? ng(2, 14) * 50 : ng(10, 90) * 10, t = [0, 1, 2, 3, 4].map(i => a + i * b), k = ng(2, 4); return S(t.map((x, i) => i === k ? "?" : ti(x)).join("; "), t[k], "Mỗi số hơn số trước " + b + " đơn vị.", { viec: "Tìm số còn thiếu" }); }),
    d("ghep", 2, () => { const t = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), l = Math.random() < .5, s = t.slice().sort((a, b) => l ? b - a : a - b).join(""); return S("Số " + (l ? "lớn" : "bé") + " nhất có ba chữ số ghép từ các thẻ " + t.join(", ") + " là số nào?", +s, "Xếp các chữ số từ " + (l ? "lớn đến bé" : "bé đến lớn") + ": <b>" + s + "</b>."); }, true)
  ],
  cap: () => Array.from({ length: 45 }, () => { const n = ng(101, 999), a = Math.floor(n / 100) * 100, b = Math.floor(n / 10) % 10 * 10, c = n % 10; return [String(n), [a, b, c].filter(Boolean).join(" + "), "s"]; })
});
}

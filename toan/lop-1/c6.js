/* Lớp 1, chủ đề 6: Các số đến 100 */
{
const { d, S, Ch, ss, xep, ng, mot, tron, ti, svg } = TOAN.D;
const M = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const doc = n => { const c = Math.floor(n / 10), v = n % 10; if (n === 100) return "một trăm"; const D = v === 0 ? "" : v === 1 && c > 1 ? " mốt" : v === 5 ? " lăm" : v === 4 && c > 1 ? " tư" : " " + M[v]; return (c === 1 ? "mười" : M[c] + " mươi") + D; };
const que = n => { const c = Math.floor(n / 10), v = n % 10; let t = ""; for (let i = 0; i < c; i++) t += '<rect x="' + (4 + i * 24) + '" y="4" width="18" height="62" rx="4" class="c1"/><text x="' + (13 + i * 24) + '" y="40" text-anchor="middle" class="so1">10</text>'; for (let i = 0; i < v; i++) t += '<rect x="' + (14 + c * 24 + i * 9) + '" y="4" width="5" height="62" rx="2" class="c2"/>'; return svg(Math.max(120, 24 + c * 24 + v * 9), 70, t, c + " bó một chục và " + v + " que lẻ"); };
const g = n => "Số " + n + " gồm " + Math.floor(n / 10) + " chục và " + n % 10 + " đơn vị.";
TOAN.chuong(6, {
  bai: ["Chục và đơn vị", "Đọc, viết số", "So sánh, thứ tự"],
  the: [
    { b: 0, ten: "Chục và đơn vị", ghi: "10 đơn vị là 1 chục. Số bên trái là số chục, số bên phải là số đơn vị.", hinh: que(34), vd: ["34 gồm <b>3</b> chục và <b>4</b> đơn vị"] },
    { b: 1, ten: "Những số dễ đọc nhầm", ghi: "Các số có đuôi 1, 4, 5 đọc hơi khác:", vd: ["21: hai mươi mốt", "15: mười lăm, 45: bốn mươi lăm", "64: sáu mươi tư"] },
    { b: 2, ten: "So sánh số có hai chữ số", ghi: "So số chục trước. Số chục bằng nhau thì so số đơn vị.", vd: ["52 &gt; 49 vì 5 chục lớn hơn 4 chục", "36 &lt; 38 vì cùng 3 chục, 6 bé hơn 8"] }
  ],
  dang: [
    d("que", 0, () => { const n = ng(11, 59); return S("Có bao nhiêu que tính?", n, g(n) + " Có <b>" + n + "</b> que.", { hinh: que(n) }); }),
    d("gom", 0, () => { const c = ng(1, 9), v = ng(0, 9); return S("Số gồm " + c + " chục và " + v + " đơn vị là số nào?", c * 10 + v, "Viết " + c + " ở hàng chục, " + v + " ở hàng đơn vị: <b>" + (c * 10 + v) + "</b>."); }),
    d("hang", 0, () => { const n = ng(12, 98), c = Math.random() < .5; return S("Số " + n + " có mấy " + (c ? "chục" : "đơn vị") + "?", c ? Math.floor(n / 10) : n % 10, g(n), { viec: "Nhìn chữ số rồi trả lời" }); }),
    d("doc", 1, () => { const n = ng(11, 99), r = Math.floor(n / 10) + 10 * (n % 10); return Ch("Số " + n + " đọc là gì?", doc(n), tron([r, n + 1, n - 1, n + 10, n - 10].filter(x => x > 10 && x < 100 && x !== n)).map(doc), "Số " + n + " đọc là <b>" + doc(n) + "</b>."); }),
    d("viet", 1, () => { const n = ng(11, 100); return S("Số “" + doc(n) + "” viết thế nào?", n, n === 100 ? "Một trăm viết là <b>100</b>." : g(n)); }),
    ss("ss", 2, () => { const a = ng(10, 99), b = mot([ng(10, 99), Math.min(99, Math.max(10, a + ng(-5, 5)))]), ca = Math.floor(a / 10), cb = Math.floor(b / 10); return [ti(a), a, ti(b), b, ca !== cb ? "So số chục: " + ca + " chục và " + cb + " chục." : "Số chục bằng nhau, so số đơn vị: " + a % 10 + " và " + b % 10 + "."]; }),
    d("lien", 2, () => { const n = ng(11, 98), s = Math.random() < .5; return S("Số liền " + (s ? "sau" : "trước") + " của " + n + " là số nào?", s ? n + 1 : n - 1, s ? "Đếm thêm 1: " + n + ", " + (n + 1) + "." : "Đếm lùi 1: " + n + ", " + (n - 1) + "."); }),
    xep("xep", 2, () => ng(10, 99), "So số chục trước, số chục bằng nhau thì so số đơn vị."),
    d("day", 2, () => { const b = mot([1, 2, 5, 10]), a = b === 10 ? ng(1, 5) * 10 : b === 5 ? ng(1, 12) * 5 : ng(10, 80), t = [0, 1, 2, 3, 4].map(i => a + i * b), k = ng(2, 4); return S(t.map((x, i) => i === k ? "?" : x).join(", "), t[k], "Mỗi số hơn số trước " + b + " đơn vị.", { viec: "Tìm số còn thiếu" }); }),
    d("ghep", 2, () => { const [a, b, c] = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]), l = Math.random() < .5, t = [a, b, c].sort((x, y) => l ? y - x : x - y); return S("Từ ba thẻ số " + [a, b, c].join(", ") + ", ghép được số có hai chữ số " + (l ? "lớn" : "bé") + " nhất là số nào?", t[0] * 10 + t[1], "Chọn chữ số " + (l ? "lớn" : "bé") + " nhất làm hàng chục, " + (l ? "lớn" : "bé") + " thứ hai làm hàng đơn vị: <b>" + t[0] + t[1] + "</b>."); }, true)
  ],
  cap: () => Array.from({ length: 45 }, () => { const n = ng(11, 99); return mot([[ti(n), Math.floor(n / 10) + " chục " + n % 10 + " đơn vị", "s"], [ti(n), doc(n), "s"]]); })
});
}

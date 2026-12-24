/* Lớp 3, chủ đề 8: Các số đến 10 000 */
{
const { d, S, Ch, ss, xep, ng, mot, tron, ti, docso, hang, tongcs, lamtron, lien, day } = TOAN.D;
const n4 = () => ng(1000, 9999), LM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
TOAN.chuong(8, {
  bai: ["Đọc, viết số có bốn chữ số", "So sánh, thứ tự", "Làm quen với chữ số La Mã", "Làm tròn số"],
  the: [
    { b: 0, ten: "Hàng nghìn", ghi: "Số có bốn chữ số gồm nghìn, trăm, chục, đơn vị. Đọc hết hàng nghìn rồi đọc ba chữ số sau.", vd: ["4 052 = 4 000 + 50 + 2", "4 052: bốn nghìn không trăm năm mươi hai"] },
    { b: 1, ten: "So sánh", ghi: "Nhiều chữ số hơn thì lớn hơn. Bằng số chữ số thì so từng hàng từ trái sang." },
    { b: 2, ten: "Chữ số La Mã", ghi: "I = 1, V = 5, X = 10. Chữ nhỏ đứng <b>sau</b> thì cộng, đứng <b>trước</b> thì trừ.", vd: ["VI = 5 + 1 = 6", "IV = 5 − 1 = 4", "XIX = 10 + 9 = 19"] },
    { b: 3, ten: "Làm tròn", ghi: "Làm tròn đến hàng chục thì nhìn chữ số đơn vị; đến hàng trăm thì nhìn chữ số chục. Dưới 5 giữ nguyên, từ 5 trở lên thêm 1.", vd: ["1 283 làm tròn đến hàng chục: 1 280", "1 283 làm tròn đến hàng trăm: 1 300"] }
  ],
  dang: [
    docso("doc", 0, n4), hang("hang", 0, n4), tongcs("tong", 0, n4),
    ss("ss", 1, () => { const a = n4(), b = Math.max(900, Math.min(10000, a + mot([0, 1, -1, 100, -100, 90, -90, 1000]))); return [ti(a), a, ti(b), b, "So từng hàng từ trái sang phải; số nhiều chữ số hơn thì lớn hơn."]; }), xep("xep", 1, n4), lien("lien", 1, () => mot([n4(), ng(2, 9) * 1000, ng(1, 9) * 1000 + 999])), day("day", 1, [1, 10, 100, 1000], u => u === 1000 ? ng(1, 5) * 1000 : ng(10, 90) * 100 + (u === 1 ? ng(1, 90) : 0)),
    d("docla", 2, () => { const n = ng(1, 20); return S("Số La Mã " + LM[n] + " là số mấy?", n, "X là 10, V là 5, I là 1; chữ nhỏ đứng trước thì trừ, đứng sau thì cộng: " + LM[n] + " = <b>" + n + "</b>."); }),
    d("vietla", 2, () => { const n = ng(3, 20); return Ch("Số " + n + " viết bằng chữ số La Mã là gì?", LM[n], tron([n - 1, n + 1, n - 2, n + 2, n > 10 ? n - 10 : n + 10].filter(x => x > 0 && x < 21)).map(x => LM[x]), n + " viết là <b>" + LM[n] + "</b>."); }),
    lamtron("lamtron", 3, () => n4(), [1, 2]),
    d("ghep", 1, () => { const t = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).concat(0), l = Math.random() < .5; let s = t.slice().sort((a, b) => l ? b - a : a - b); if (!l) s = [s[1], 0, s[2], s[3]]; return S("Số " + (l ? "lớn" : "bé") + " nhất có bốn chữ số khác nhau ghép từ " + tron(t).join(", ") + " là số nào?", +s.join(""), l ? "Xếp các chữ số từ lớn đến bé: <b>" + ti(+s.join("")) + "</b>." : "Số 0 không đứng đầu nên chọn chữ số bé nhất khác 0 đứng đầu, rồi đến 0: <b>" + ti(+s.join("")) + "</b>."); }, true)
  ],
  cap: () => { const r = []; for (let n = 1; n <= 20; n++) r.push([LM[n], "số " + n, "l"]); for (let i = 0; i < 25; i++) { const n = ng(1, 9), t = ng(1, 9), c = ng(1, 9); r.push([ti(n * 1000 + t * 100 + c), ti(n * 1000) + " + " + t * 100 + " + " + c, "s"], [ti(n * 1000 + t * 10 + c), ti(n * 1000) + " + " + t * 10 + " + " + c, "s"]); } return r; }
});
}

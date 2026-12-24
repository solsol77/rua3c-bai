/* Lớp 4, chủ đề 3: Số có nhiều chữ số */
{
const { d, S, Ch, Gi, ss, xep, docso, hang, tongcs, lamtron, lien, day, bang, ng, mot, ti, TENH } = TOAN.D;
const n6 = () => ng(100000, 999999), n8 = () => mot([ng(1000000, 9999999), ng(10000000, 99999999), ng(100000000, 999999999)]), n = () => mot([n6, n8])();
TOAN.chuong(3, {
  bai: ["Số có sáu chữ số. Lớp triệu", "Hàng và lớp", "So sánh, thứ tự", "Làm tròn đến hàng trăm nghìn"],
  the: [
    { b: 0, ten: "Triệu", ghi: "10 trăm nghìn là 1 triệu. 1 triệu viết là 1 000 000.", vd: ["7 205 318: bảy triệu hai trăm linh năm nghìn ba trăm mười tám"] },
    { b: 1, ten: "Hàng và lớp", ghi: "Cứ 3 hàng là một lớp, tính từ phải sang.", vd: ["Lớp đơn vị: đơn vị, chục, trăm", "Lớp nghìn: nghìn, chục nghìn, trăm nghìn", "Lớp triệu: triệu, chục triệu, trăm triệu"] },
    { b: 2, ten: "Dãy số tự nhiên", ghi: "Bắt đầu từ 0, kéo dài mãi, không có số lớn nhất. Hai số liền nhau hơn kém nhau 1." },
    { b: 3, ten: "Làm tròn đến hàng trăm nghìn", ghi: "Nhìn chữ số hàng chục nghìn: dưới 5 giữ nguyên, từ 5 trở lên thêm 1.", vd: ["2 365 000 → 2 400 000"] }
  ],
  dang: [
    docso("doc6", 0, n6), docso("doc8", 0, () => ng(1, 999) * 1000000 + ng(0, 999) * 1000), tongcs("tong", 0, n6), d("trieu", 0, () => { const a = ng(2, 900); return S(a + " triệu viết là số nào?", a * 1000000, "Viết " + a + " rồi thêm 6 chữ số 0: <b>" + ti(a * 1000000) + "</b>."); }),
    hang("hang", 1, n), d("lop", 1, () => { const x = n8(), s = String(x), k = ng(0, s.length - 1), L = ["Lớp đơn vị", "Lớp nghìn", "Lớp triệu"], l = Math.floor(k / 3); return Gi("Trong số " + ti(x) + ", chữ số hàng " + TENH[k] + " thuộc lớp nào?", L, L[l], "Hàng " + TENH[k] + " thuộc <b>" + L[l].toLowerCase() + "</b>."); }),
    ss("ss", 2, () => { const a = n(), b = a + mot([0, 1, -1, 10000, -10000, 90000]); return [ti(a), a, ti(b), b, "Số nhiều chữ số hơn thì lớn hơn. Bằng nhau thì so từng hàng từ trái sang."]; }), xep("xep", 2, n6), lien("lien", 2, () => mot([n8(), ng(2, 9) * 1000000, ng(1, 9) * 100000 + 99999])), day("day", 2, [1000, 10000, 100000, 1000000], u => ng(1, 9) * u * 10),
    lamtron("lamtron", 3, n8, [5]), lamtron("lamtron2", 3, n6, [3, 4]),
    bang("lon", 2, [["Số lớn nhất có sáu chữ số là số nào?", "999 999", ["100 000", "900 000", "1 000 000"], "Sáu chữ số đều là 9."], ["Số bé nhất có bảy chữ số là số nào?", "1 000 000", ["999 999", "1 111 111", "1 000 001"], "Đó là 1 triệu."], ["Số tự nhiên bé nhất là số nào?", "0", ["1", "10", "Không có"], "Dãy số tự nhiên bắt đầu từ 0."], ["Số tự nhiên lớn nhất là số nào?", "Không có", ["999 999 999", "1 tỉ", "9"], "Thêm 1 vào số nào cũng được số lớn hơn nên không có số lớn nhất."], ["1 tỉ bằng bao nhiêu triệu?", "1 000 triệu", ["100 triệu", "10 triệu", "10 000 triệu"], "1 000 triệu gọi là 1 tỉ."]])
  ],
  cap: () => { const r = []; for (let i = 0; i < 40; i++) { const a = ng(1, 9), b = ng(1, 9); r.push([ti(a * 100000 + b * 1000), a + " trăm nghìn " + b + " nghìn", "a"], [ti(a * 1000000 + b * 100000), a + " triệu " + b + " trăm nghìn", "b"]); } return r; }
});
}

/* Lớp 3, chủ đề 11: Các số đến 100 000 */
{
const { ss, xep, ng, mot, ti, docso, hang, tongcs, lamtron, lien, day, bang } = TOAN.D;
const n5 = () => ng(10000, 99999);
TOAN.chuong(11, {
  bai: ["Đọc, viết số có năm chữ số", "So sánh, thứ tự", "Làm tròn đến hàng nghìn, hàng chục nghìn"],
  the: [
    { b: 0, ten: "Hàng chục nghìn", ghi: "10 nghìn là 1 chục nghìn. 100 000 đọc là một trăm nghìn.", vd: ["35 208 = 30 000 + 5 000 + 200 + 8", "35 208: ba mươi lăm nghìn hai trăm linh tám"] },
    { b: 1, ten: "So sánh", ghi: "Đếm số chữ số trước. Bằng nhau thì so từ hàng chục nghìn trở xuống.", vd: ["9 999 &lt; 10 000", "47 215 &gt; 46 998"] },
    { b: 2, ten: "Làm tròn", ghi: "Đến hàng nghìn thì nhìn chữ số hàng trăm. Đến hàng chục nghìn thì nhìn chữ số hàng nghìn.", vd: ["47 615 làm tròn đến hàng nghìn: 48 000", "47 615 làm tròn đến hàng chục nghìn: 50 000"] }
  ],
  dang: [
    docso("doc", 0, n5), hang("hang", 0, n5), tongcs("tong", 0, n5), tongcs("tong0", 0, () => ng(1, 9) * 10000 + ng(0, 9) * 1000 + ng(1, 99)),
    ss("ss", 1, () => { const a = n5(), b = Math.max(9000, Math.min(100000, a + mot([0, 1, -1, 1000, -1000, 900, -900, 10000]))); return [ti(a), a, ti(b), b, "Số nhiều chữ số hơn thì lớn hơn; bằng nhau thì so từng hàng từ trái sang phải."]; }), xep("xep", 1, n5), lien("lien", 1, () => mot([n5(), ng(2, 9) * 10000, ng(1, 9) * 10000 + 9999])), day("day", 1, [10, 100, 1000, 10000], u => u === 10000 ? ng(1, 5) * 10000 : ng(20, 90) * 1000),
    lamtron("lamtron", 2, n5, [3, 4]), lamtron("lamtron2", 2, n5, [1, 2]),
    bang("dacbiet", 1, [["Số lớn nhất có năm chữ số là số nào?", "99 999", ["90 000", "10 000", "100 000"], "Năm chữ số đều là 9: 99 999."], ["Số bé nhất có năm chữ số là số nào?", "10 000", ["11 111", "9 999", "10 001"], "Đó là 10 000."], ["Số liền sau của 99 999 là số nào?", "100 000", ["99 998", "10 000", "99 990"], "99 999 + 1 = 100 000."], ["Số lớn nhất có năm chữ số khác nhau là số nào?", "98 765", ["99 999", "98 764", "97 865"], "Lấy các chữ số lớn nhất, xếp giảm dần: 98 765."], ["Số bé nhất có năm chữ số khác nhau là số nào?", "10 234", ["10 000", "12 345", "10 324"], "Số 0 không đứng đầu: 10 234."]], true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 45; i++) { const a = ng(1, 9) * 10000, b = ng(1, 9) * 1000, c = ng(1, 9) * mot([1, 10, 100]); r.push([ti(a + b + c), ti(a) + " + " + ti(b) + " + " + c, "s"]); } return r; }
});
}

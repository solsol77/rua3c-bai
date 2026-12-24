/* Lớp 4, chủ đề 2: Góc và đơn vị đo góc */
{
const { d, S, Ch, Gi, dung, ng, mot, tron, svg, net, chuS } = TOAN.D;
const LOAI = ["Góc nhọn", "Góc vuông", "Góc tù", "Góc bẹt"], loai = x => LOAI[x < 90 ? 0 : x === 90 ? 1 : x < 180 ? 2 : 3];
const P = (r, x) => (150 + r * Math.cos(x * Math.PI / 180)).toFixed(1) + " " + (150 - r * Math.sin(x * Math.PI / 180)).toFixed(1);
const goc = (x, q) => { q = q || 0; return svg(300, 170, net("M150 150L" + P(110, q) + "M150 150L" + P(110, q + x)) + (x === 90 ? net("M" + P(16, q) + "L" + P(22.6, q + 45) + "L" + P(16, q + 90), "dogoc") : net("M" + P(26, q) + "A26 26 0 0 0 " + P(26, q + x), "dogoc")) + '<circle cx="150" cy="150" r="3.5" class="dd"/>', "Một góc"); };
const thuoc = x => { let t = '<path d="M32 150A118 118 0 0 1 268 150Z" class="thuoc"/>'; for (let a = 0; a <= 180; a += 10) { t += net("M" + P(118, a) + "L" + P(a % 30 ? 111 : 106, a)); if (a % 30 === 0) t += chuS(...P(93, a).split(" "), a, "so1"); } return svg(300, 170, t + net("M150 150L" + P(128, 0) + "M150 150L" + P(128, x), "dothi") + '<circle cx="150" cy="150" r="4" class="dd"/>' + chuS(292, 166, "A", "ten1") + chuS(...P(140, x).split(" "), "B", "ten1") + chuS(150, 167, "O", "ten1"), "Thước đo góc"); };
TOAN.chuong(2, {
  bai: ["Đo góc, đơn vị đo góc", "Góc nhọn, góc tù, góc bẹt"],
  the: [
    { b: 0, ten: "Đo góc bằng thước", ghi: "Tâm thước trùng đỉnh góc, một cạnh nằm trên vạch 0. Cạnh kia chỉ số nào thì góc bấy nhiêu độ (°).", hinh: thuoc(60), vd: ["Góc đỉnh O; cạnh OA, OB bằng <b>60°</b>"] },
    { b: 1, ten: "Các loại góc", ghi: "Góc nhọn <b>bé hơn 90°</b>. Góc vuông <b>bằng 90°</b>. Góc tù <b>lớn hơn 90°, bé hơn 180°</b>. Góc bẹt <b>bằng 180°</b>." },
    { b: 1, ten: "Góc bẹt", ghi: "Hai cạnh nằm trên một đường thẳng. Góc bẹt bằng hai góc vuông.", hinh: goc(180) }
  ],
  dang: [
    d("do", 0, () => { const x = ng(2, 17) * 10; return S("Góc đỉnh O; cạnh OA, OB bằng bao nhiêu độ?", x, "OA nằm trên vạch 0, OB chỉ vạch " + x + ": góc bằng <b>" + x + "°</b>.", { dv: "độ", hinh: thuoc(x) }); }),
    d("chondo", 0, () => { const x = ng(2, 16) * 10; return Ch("Góc này bằng bao nhiêu độ?", x + "°", tron([180 - x === x ? 60 : 180 - x, x + 10, x - 10, x + 20]).map(y => y + "°"), "Bắt đầu từ vạch 0 bên cạnh OA, đọc đến cạnh OB: <b>" + x + "°</b>.", { hinh: thuoc(x) }); }),
    d("kimgio", 0, () => { const h = mot([1, 2, 3, 4, 5, 6]); return S("Lúc " + h + " giờ, góc bé nhất giữa hai kim đồng hồ bằng bao nhiêu độ?", 30 * h, "Hai số liền nhau trên mặt đồng hồ cách nhau 30°. " + h + " × 30° = <b>" + 30 * h + "°</b>.", { dv: "độ", hinh: TOAN.D.dongHo(h, 0) }); }),
    d("loaihinh", 1, () => { const x = mot([40, 60, 75, 90, 90, 110, 130, 150, 180]), q = x === 180 ? 0 : mot([0, 0, 10]); return Gi("Góc này là góc gì?", LOAI, loai(x), "So với góc vuông (90°): góc này " + (x < 90 ? "bé hơn" : x === 90 ? "bằng" : x < 180 ? "lớn hơn, chưa đến 180°" : "bằng hai góc vuông") + " nên là <b>" + loai(x).toLowerCase() + "</b>.", { hinh: goc(x, q) }); }),
    d("loaiso", 1, () => { const x = mot([ng(10, 89), 90, ng(91, 179), ng(91, 179), ng(10, 89), 180]); return Gi("Góc " + x + "° là góc gì?", LOAI, loai(x), "Nhọn &lt; 90°, vuông = 90°, tù từ trên 90° đến dưới 180°, bẹt = 180°."); }),
    d("chongoc", 1, () => { const k = mot([0, 2]), x = k ? ng(95, 175) : ng(10, 85); return Ch("Số đo nào là của " + LOAI[k].toLowerCase() + "?", x + "°", k ? [ng(20, 85) + "°", "90°", "180°"] : [ng(95, 170) + "°", "90°", "180°"], k ? "Góc tù lớn hơn 90° và bé hơn 180°." : "Góc nhọn bé hơn 90°."); }),
    dung("dssai", 1, [["Góc nhọn bé hơn góc vuông.", true, "Góc nhọn bé hơn 90°."], ["Góc tù bé hơn góc vuông.", false, "Góc tù lớn hơn góc vuông."], ["Góc bẹt bằng hai góc vuông.", true, "180° = 90° + 90°."], ["Góc tù lớn hơn góc bẹt.", false, "Góc tù bé hơn 180°."], ["Hình vuông có 4 góc vuông.", true, "Bốn góc đều bằng 90°."], ["Một hình tam giác có thể có góc tù.", true, "Có hình tam giác có một góc tù."], ["Góc 89° là góc vuông.", false, "Góc vuông phải đúng 90°."], ["Lúc 6 giờ hai kim đồng hồ tạo thành góc bẹt.", true, "Hai kim nằm trên một đường thẳng, góc 180°."]]),
    d("conlai", 1, () => { const x = ng(3, 15) * 10; return S("Góc bẹt được chia thành hai góc, một góc bằng " + x + "°. Góc còn lại bằng bao nhiêu độ?", 180 - x, "180 − " + x + " = <b>" + (180 - x) + "</b> (độ).", { dv: "độ" }); }, true)
  ],
  cap: () => { const r = []; for (let h = 1; h < 6; h++) r.push([30 * h + "°", "hai kim lúc " + h + " giờ", "d"]); for (let x = 10; x < 180; x += 10) if (x % 30) r.push([180 - x + "°", "góc bẹt bớt đi " + x + "°", "d"]); return r; }
});
}

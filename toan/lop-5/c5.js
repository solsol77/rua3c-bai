/* Lớp 5, chủ đề 5: Một số hình phẳng. Chu vi và diện tích */
{
const { d, S, Ch, Gi, ve, bang, dung, ng, mot, tron, ti, tron6 } = TOAN.D;
const tg = (a, h) => ve(240, 150, { A: [95, 22], B: [25, 125], C: [215, 125], H: [95, 125] }, "AB BC CA", { dut: "AH", vuong: ["AHC"], nhan: [[165, 143, a], [118, 85, h]] });
const th = (a, b, h) => ve(250, 155, { A: [80, 25], B: [165, 25], C: [225, 125], D: [25, 125], H: [80, 125] }, "AB BC CD DA", { dut: "AH", vuong: ["AHC"], nhan: [[122, 18, a], [140, 145, b], [103, 82, h]] });
const ht = (t, dk) => ve(180, 160, { O: [90, 80], A: [30, 80], B: [150, 80] }, dk ? "AB" : "OB", { tron: [["O", 60]], ten: false, nhan: dk ? [[90, 70, t]] : [[122, 70, t]], them: '<circle cx="90" cy="80" r="3.5" class="dd"/>' });
const LT = { "Tam giác nhọn": [[90, 20], [30, 125], [190, 125]], "Tam giác vuông": [[40, 20], [40, 125], [190, 125]], "Tam giác tù": [[20, 30], [90, 125], [215, 125]], "Tam giác đều": [[110, 20], [50, 124], [170, 124]] };
const T = x => ti(tron6(x));
TOAN.chuong(5, {
  bai: ["Hình tam giác", "Hình thang", "Hình tròn"],
  the: [
    { b: 0, ten: "Diện tích hình tam giác", ghi: "Đáy nhân chiều cao rồi chia 2. Chiều cao vuông góc với đáy.", hinh: tg("a", "h"), vd: ["$S = \\f{a * h}{2}$. Đáy 8 cm, cao 5 cm: 8 × 5 : 2 = <b>20</b> (cm²)"] },
    { b: 1, ten: "Diện tích hình thang", ghi: "Tổng hai đáy nhân chiều cao rồi chia 2.", hinh: th("a", "b", "h"), vd: ["$S = \\f{(a + b) * h}{2}$"] },
    { b: 2, ten: "Chu vi, diện tích hình tròn", ghi: "Chu vi = đường kính × 3,14 = bán kính × 2 × 3,14. Diện tích = bán kính × bán kính × 3,14.", hinh: ht("r"), vd: ["$r$ = 2 cm: chu vi 2 × 2 × 3,14 = <b>12,56</b> (cm), diện tích 2 × 2 × 3,14 = <b>12,56</b> (cm²)"] }
  ],
  dang: [
    d("loaitg", 0, () => { const k = mot(Object.keys(LT)), p = LT[k]; return Ch("Đây là hình tam giác gì?", k, Object.keys(LT).filter(x => x !== k), { "Tam giác nhọn": "Ba góc đều nhọn, ba cạnh không bằng nhau.", "Tam giác vuông": "Có một góc vuông.", "Tam giác tù": "Có một góc tù.", "Tam giác đều": "Ba cạnh bằng nhau, ba góc bằng 60°." }[k], { hinh: ve(240, 150, { A: p[0], B: p[1], C: p[2] }, "AB BC CA", k === "Tam giác vuông" ? { vuong: ["ABC"] } : k === "Tam giác đều" ? { canh: [["AB", "5 cm"], ["BC", "5 cm"], ["CA", "5 cm"]] } : {}) }); }),
    d("dttg", 0, () => { const a = ng(3, 20), h = ng(2, 15); return S("Tính diện tích hình tam giác ABC", a * h / 2, "Đáy nhân cao chia 2: " + a + " × " + h + " : 2 = <b>" + T(a * h / 2) + "</b> (cm²).", { dv: "cm²", hinh: tg(a + " cm", h + " cm") }); }),
    d("dttp", 0, () => { const a = ng(11, 80) / 10, h = ng(2, 9) * 2; return S("Hình tam giác có đáy " + T(a) + " m, chiều cao " + h + " m. Diện tích là bao nhiêu mét vuông?", tron6(a * h / 2), T(a) + " × " + h + " : 2 = <b>" + T(a * h / 2) + "</b> (m²).", { dv: "m²" }); }),
    d("caotg", 0, () => { const a = ng(4, 20), h = ng(3, 15) * 2; return S("Hình tam giác có diện tích " + a * h / 2 + " cm², đáy " + a + " cm. Chiều cao là bao nhiêu xăng-ti-mét?", h, "Lấy diện tích nhân 2 rồi chia đáy: " + a * h / 2 + " × 2 : " + a + " = <b>" + h + "</b> (cm).", { dv: "cm" }); }, true),
    d("dtth", 1, () => { const a = ng(3, 12), b = a + ng(2, 10), h = ng(2, 12); return S("Tính diện tích hình thang ABCD", (a + b) * h / 2, "(" + a + " + " + b + ") × " + h + " : 2 = <b>" + T((a + b) * h / 2) + "</b> (cm²).", { dv: "cm²", hinh: th(a + " cm", b + " cm", h + " cm") }); }),
    dung("dsth", 1, [["Hình thang có một cặp cạnh đối diện song song.", true, "Hai cạnh song song gọi là hai đáy."], ["Hình thang vuông có một cạnh bên vuông góc với hai đáy.", true, "Đó là đặc điểm của hình thang vuông."], ["Chiều cao hình thang là độ dài cạnh bên.", false, "Chiều cao vuông góc với hai đáy; cạnh bên thường nghiêng."], ["Muốn tính diện tích hình thang chỉ cần biết một đáy và chiều cao.", false, "Phải biết cả hai đáy."], ["Diện tích hình tam giác bằng nửa tích của đáy và chiều cao.", true, "S = a × h : 2."]]),
    d("ruongth", 1, () => { const a = ng(10, 30), b = a + ng(5, 20), h = ng(5, 20) * 2; return S("Thửa ruộng hình thang có hai đáy " + a + " m và " + b + " m, chiều cao " + h + " m. Diện tích là bao nhiêu mét vuông?", (a + b) * h / 2, "(" + a + " + " + b + ") × " + h + " : 2 = <b>" + ti((a + b) * h / 2) + "</b> (m²).", { dv: "m²" }); }),
    d("cvtron", 2, () => { const r = ng(1, 20), k = Math.random() < .5; return S("Tính chu vi hình tròn (lấy số pi là 3,14)", tron6((k ? r : 2 * r) * 3.14), (k ? "Đường kính × 3,14: " + r : "Bán kính × 2 × 3,14: " + r + " × 2") + " × 3,14 = <b>" + T((k ? r : 2 * r) * 3.14) + "</b> (cm).", { dv: "cm", hinh: ht(r + " cm", k) }); }),
    d("dttron", 2, () => { const r = ng(1, 10), k = Math.random() < .3; return S("Tính diện tích hình tròn (lấy số pi là 3,14)", tron6(r * r * 3.14), (k ? "Bán kính: " + 2 * r + " : 2 = " + r + " (cm). " : "") + r + " × " + r + " × 3,14 = <b>" + T(r * r * 3.14) + "</b> (cm²).", { dv: "cm²", hinh: ht((k ? 2 * r : r) + " cm", k) }); }),
    d("banhxe", 2, () => { const dk = ng(5, 9) / 10, n = mot([10, 100]); return S("Bánh xe có đường kính " + T(dk) + " m. Bánh xe lăn " + n + " vòng thì đi được bao nhiêu mét?", tron6(dk * 3.14 * n), "Một vòng bằng chu vi: " + T(dk) + " × 3,14 = " + T(dk * 3.14) + " (m). " + n + " vòng: <b>" + T(dk * 3.14 * n) + "</b> (m).", { dv: "m" }); }),
    d("bktucv", 2, () => { const r = ng(2, 15); return S("Hình tròn có chu vi " + T(2 * r * 3.14) + " cm. Bán kính là bao nhiêu xăng-ti-mét?", r, T(2 * r * 3.14) + " : 3,14 : 2 = <b>" + r + "</b> (cm).", { dv: "cm" }); }, true)
  ],
  cap: () => { const r = []; for (let i = 0; i < 25; i++) { const a = ng(2, 12), h = ng(2, 12); r.push([T(a * h / 2), "S tam giác đáy " + a + ", cao " + h, "t"]); } for (let x = 1; x < 11; x++) r.push([T(6.28 * x), "Chu vi tròn bán kính " + x, "c"], [T(3.14 * x), "Chu vi tròn đg. kính " + x, "c"]); return r; }
});
}

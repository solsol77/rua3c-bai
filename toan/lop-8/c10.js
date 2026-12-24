/* Lớp 8, chương X: Một số hình khối trong thực tiễn */
{
const { d, S, Ch, Gi, khoi, bang, svg, net, chuS, ng, mot, tron, ti } = TOAN.D;
const C4 = (a, h) => khoi("chop", [a, h]), C3 = (a, h) => svg(180, 150, net("M22 105L82 14L150 105L70 130ZM82 14L70 130") + net("M22 105H150", "khuat") + (h ? net("M82 14V112", "dogoc") + chuS(94, 80, h, "do1") : "") + chuS(38, 130, a, "nho1"), "Hình chóp tam giác đều");
TOAN.chuong(10, {
  bai: ["Hình chóp tam giác đều", "Hình chóp tứ giác đều"],
  the: [
    { b: 0, ten: "Hình chóp tam giác đều", ghi: "Đáy là tam giác đều, ba mặt bên là tam giác cân bằng nhau chung đỉnh. Có 4 mặt, 6 cạnh.", hinh: C3("a", "h") },
    { b: 1, ten: "Hình chóp tứ giác đều", ghi: "Đáy là hình vuông, bốn mặt bên là tam giác cân bằng nhau. Có 5 mặt, 8 cạnh.", hinh: C4("a", "h") },
    { b: 0, ten: "Công thức", ghi: "Diện tích xung quanh = <b>nửa chu vi đáy × trung đoạn</b>: $S_{xq} = p * d$.<br>Thể tích: $V = \\f{1}{3} S * h$.", vd: ["Chóp tứ giác đều cạnh đáy 6 cm, trung đoạn 5 cm: nửa chu vi 12 cm, $S_{xq}$ = 12 · 5 = <b>60</b> cm²"] }
  ],
  dang: [
    bang("dem", 0, [["Hình chóp tam giác đều có bao nhiêu mặt?", "4", ["3", "5", "6"], "1 mặt đáy và 3 mặt bên."], ["Hình chóp tam giác đều có bao nhiêu cạnh?", "6", ["3", "4", "8"], "3 cạnh đáy và 3 cạnh bên."], ["Đáy của hình chóp tam giác đều là hình gì?", "Tam giác đều", ["Tam giác vuông", "Hình vuông", "Tam giác tù"], "Theo định nghĩa."], ["Các mặt bên của hình chóp đều là hình gì?", "Tam giác cân", ["Hình chữ nhật", "Hình vuông", "Hình thang"], "Các cạnh bên bằng nhau."]]),
    bang("dem4", 1, [["Hình chóp tứ giác đều có bao nhiêu mặt?", "5", ["4", "6", "8"], "1 mặt đáy và 4 mặt bên."], ["Hình chóp tứ giác đều có bao nhiêu cạnh?", "8", ["4", "5", "12"], "4 cạnh đáy và 4 cạnh bên."], ["Đáy của hình chóp tứ giác đều là hình gì?", "Hình vuông", ["Hình thoi", "Hình thang", "Tam giác đều"], "Theo định nghĩa."], ["Trung đoạn của hình chóp đều là", "Đường cao của mặt bên kẻ từ đỉnh chóp", ["Chiều cao hình chóp", "Cạnh bên", "Nửa cạnh đáy"], "Trung đoạn nằm trên mặt bên."]]),
    d("sxq3", 0, () => { const a = ng(2, 12) * 2, t = ng(4, 15); return S("Hình chóp tam giác đều có cạnh đáy " + a + " cm, trung đoạn " + t + " cm. Tính diện tích xung quanh", 3 * a / 2 * t, "Nửa chu vi đáy: 3 · " + a + " : 2 = " + 3 * a / 2 + ". " + 3 * a / 2 + " · " + t + " = <b>" + 3 * a / 2 * t + "</b> (cm²).", { dv: "cm²", hinh: C3(a + " cm") }); }),
    d("v3", 0, () => { const s = ng(5, 40), h = ng(2, 8) * 3; return S("Hình chóp tam giác đều có diện tích đáy " + s + " cm², chiều cao " + h + " cm. Tính thể tích", s * h / 3, s + " · " + h + " : 3 = <b>" + s * h / 3 + "</b> (cm³).", { dv: "cm³" }); }),
    d("sxq4", 1, () => { const a = ng(3, 16), t = ng(4, 15); return S("Hình chóp tứ giác đều có cạnh đáy " + a + " cm, trung đoạn " + t + " cm. Tính diện tích xung quanh", 2 * a * t, "Nửa chu vi đáy: 4 · " + a + " : 2 = " + 2 * a + ". " + 2 * a + " · " + t + " = <b>" + 2 * a * t + "</b> (cm²).", { dv: "cm²", hinh: C4(a + " cm") }); }),
    d("v4", 1, () => { const a = ng(3, 12), h = ng(2, 8) * 3; return S("Hình chóp tứ giác đều có cạnh đáy " + a + " cm, chiều cao " + h + " cm. Tính thể tích", a * a * h / 3, "Đáy: " + a + "² = " + a * a + " (cm²). " + a * a + " · " + h + " : 3 = <b>" + ti(a * a * h / 3) + "</b> (cm³).", { dv: "cm³", hinh: C4(a + " cm", h + " cm") }); }),
    d("stp4", 1, () => { const a = ng(3, 12), t = ng(4, 12); return S("Hình chóp tứ giác đều có cạnh đáy " + a + " cm, trung đoạn " + t + " cm. Tính diện tích toàn phần", 2 * a * t + a * a, "Xung quanh " + 2 * a * t + " cm², đáy " + a * a + " cm². Tổng <b>" + (2 * a * t + a * a) + "</b> (cm²).", { dv: "cm²" }); }),
    d("caov", 1, () => { const a = ng(3, 10), h = ng(3, 15); return S("Hình chóp tứ giác đều có cạnh đáy " + a * 3 + " cm, thể tích " + ti(3 * a * a * h) + " cm³. Chiều cao là bao nhiêu xăng-ti-mét?", h, "h = 3V : S = 3 · " + ti(3 * a * a * h) + " : " + 9 * a * a + " = <b>" + h + "</b> (cm).", { dv: "cm" }); }, true),
    d("trungdoan", 1, () => { const [a, h, t] = mot([[6, 4, 5], [16, 6, 10], [12, 8, 10], [10, 12, 13], [18, 12, 15]]); return S("Hình chóp tứ giác đều có cạnh đáy " + a + " cm, chiều cao " + h + " cm. Trung đoạn dài bao nhiêu xăng-ti-mét?", t, "Trung đoạn là cạnh huyền của tam giác vuông có hai cạnh " + h + " và " + a / 2 + ": " + h + "² + " + a / 2 + "² = " + t * t + " nên dài <b>" + t + "</b> cm.", { dv: "cm" }); }, true),
    d("leu", 1, () => { const a = ng(2, 5), h = 3; return S("Lều trại hình chóp tứ giác đều cạnh đáy " + a + " m, cao " + h + " m. Thể tích khoảng không trong lều là bao nhiêu mét khối?", a * a, a + "² · 3 : 3 = <b>" + a * a + "</b> (m³).", { dv: "m³" }); })
  ],
  cap: () => { const r = []; for (let i = 0; i < 40; i++) { const s = ng(4, 30), h = ng(1, 5) * 3, a = ng(3, 15), t = ng(3, 10); r.push([ti(s * h / 3), "V chóp: S = " + s + ", h = " + h, "v"], [ti(2 * a * t), "Sxq chóp 4: a " + a + ", d " + t, "s"]); } return r; }
});
}

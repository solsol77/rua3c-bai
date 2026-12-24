/* Lớp 9, chương X: Một số hình khối trong thực tiễn */
{
const { d, S, Ch, Gi, khoi, bang, ucln, ng, mot, tron, ti } = TOAN.D;
const pi = (a, b) => { const g = ucln(a, b || 1); a /= g; b = (b || 1) / g; return "$" + (b === 1 ? (a === 1 ? "" : a) + "π" : "\\f{" + a + "π}{" + b + "}") + "$"; };
const P3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [8, 15, 17], [12, 9, 15]], PI = " Kết quả bằng bao nhiêu lần π?";
TOAN.chuong(10, {
  bai: ["Hình trụ và hình nón", "Hình cầu"],
  the: [
    { b: 0, ten: "Hình trụ", ghi: "$S_{xq} = 2πRh$; $V = πR^2h$.", hinh: khoi("tru", ["R", "h"]) },
    { b: 0, ten: "Hình nón", ghi: "Đường sinh $l$, $l^2 = R^2 + h^2$.<br>$S_{xq} = πRl$; $V = \\f{1}{3}πR^2h$.", hinh: khoi("non", ["R", "h", "l"]) },
    { b: 1, ten: "Hình cầu", ghi: "Diện tích mặt cầu $S = 4πR^2$; thể tích $V = \\f{4}{3}πR^3$.", hinh: khoi("cau", ["R"]) }
  ],
  dang: [
    d("sxqtru", 0, () => { const r = ng(2, 12), h = ng(3, 20); return S("Tính diện tích xung quanh hình trụ có R = " + r + " cm, h = " + h + " cm." + PI, 2 * r * h, "$2πRh$ = 2 · " + r + " · " + h + "π = <b>" + 2 * r * h + "</b>π (cm²).", { hinh: khoi("tru", [r, h]) }); }),
    d("vtru", 0, () => { const r = ng(2, 10), h = ng(3, 15); return S("Tính thể tích hình trụ có R = " + r + " cm, h = " + h + " cm." + PI, r * r * h, "$πR^2h$ = " + r * r + " · " + h + "π = <b>" + ti(r * r * h) + "</b>π (cm³).", { hinh: khoi("tru", [r, h]) }); }),
    d("stptru", 0, () => { const r = ng(2, 10), h = ng(3, 12); return S("Tính diện tích toàn phần hình trụ có R = " + r + " cm, h = " + h + " cm." + PI, 2 * r * h + 2 * r * r, "Xung quanh " + 2 * r * h + "π, hai đáy " + 2 * r * r + "π. Tổng <b>" + (2 * r * h + 2 * r * r) + "</b>π (cm²)."); }),
    d("sinh", 0, () => { const p = mot(P3); return S("Hình nón có R = " + p[0] + " cm, h = " + p[1] + " cm. Đường sinh dài bao nhiêu xăng-ti-mét?", p[2], p[0] + "² + " + p[1] + "² = " + p[2] * p[2] + " nên l = <b>" + p[2] + "</b> cm.", { dv: "cm", hinh: khoi("non", [p[0], p[1], "l"]) }); }),
    d("sxqnon", 0, () => { const p = mot(P3), k = Math.random() < .5; return S("Tính diện tích xung quanh hình nón có R = " + p[0] + " cm, " + (k ? "đường sinh " + p[2] : "h = " + p[1]) + " cm." + PI, p[0] * p[2], (k ? "" : "l² = " + p[0] + "² + " + p[1] + "² nên l = " + p[2] + ". ") + "$πRl$ = <b>" + p[0] * p[2] + "</b>π (cm²)."); }),
    d("vnon", 0, () => { const r = ng(2, 9), h = 3 * ng(1, 5); return S("Tính thể tích hình nón có R = " + r + " cm, h = " + h + " cm." + PI, r * r * h / 3, "$\\f{1}{3}πR^2h$ = " + r * r + " · " + h + " : 3 π = <b>" + r * r * h / 3 + "</b>π (cm³).", { hinh: khoi("non", [r, h]) }); }),
    d("nhan", 0, () => { const r = ng(3, 5), h = ng(8, 15); return S("Hộp sữa hình trụ bán kính đáy " + r + " cm, cao " + h + " cm. Nhãn giấy quấn kín mặt xung quanh có diện tích bao nhiêu xăng-ti-mét vuông? (π ≈ 3,14)", 2 * 3.14 * r * h, "2 · 3,14 · " + r + " · " + h + " = <b>" + ti(6.28 * r * h) + "</b> (cm²).", { dv: "cm²" }); }),
    d("trunon", 0, () => { const v = ng(3, 40); return S("Hình trụ và hình nón có cùng đáy và chiều cao. Thể tích hình nón là " + v + " cm³. Thể tích hình trụ là bao nhiêu?", 3 * v, "Hình trụ gấp 3 lần hình nón: <b>" + 3 * v + "</b> cm³.", { dv: "cm³" }); }),
    d("scau", 1, () => { const r = ng(1, 15); return S("Tính diện tích mặt cầu bán kính " + r + " cm." + PI, 4 * r * r, "$4πR^2$ = 4 · " + r * r + "π = <b>" + ti(4 * r * r) + "</b>π (cm²).", { hinh: khoi("cau", [r]) }); }),
    d("vcau", 1, () => { const r = ng(1, 9); return Ch("Thể tích hình cầu bán kính " + r + " cm là", pi(4 * r * r * r, 3).replace(/.$/, "$ cm³"), [pi(4 * r * r, 1), pi(4 * r * r * r, 1), pi(r * r * r, 3), pi(4 * r * r, 3), pi(8 * r * r * r, 3)].map(x => x.replace(/.$/, "$ cm³")).filter(x => x !== pi(4 * r * r * r, 3).replace(/.$/, "$ cm³")), "$\\f{4}{3}πR^3 = \\f{4}{3} * " + r * r * r + "π$ = <b>" + pi(4 * r * r * r, 3) + "</b> (cm³)."); }),
    d("bkcau", 1, () => { const r = ng(2, 12); return S("Mặt cầu có diện tích " + ti(4 * r * r) + "π cm². Bán kính là bao nhiêu xăng-ti-mét?", r, "R² = " + ti(4 * r * r) + " : 4 = " + r * r + " nên R = <b>" + r + "</b> cm.", { dv: "cm" }); }),
    d("lonbong", 1, () => { const r = ng(3, 5), n = ng(2, 4); return S("Hộp hình trụ vừa khít " + n + " quả bóng bán kính " + r + " cm xếp chồng lên nhau. Chiều cao hộp là bao nhiêu xăng-ti-mét?", 2 * r * n, "Mỗi quả cao 2 · " + r + " = " + 2 * r + " (cm). " + n + " quả: <b>" + 2 * r * n + "</b> cm.", { dv: "cm" }); }),
    bang("nhandang", 1, [["Quay hình chữ nhật một vòng quanh một cạnh được hình gì?", "Hình trụ", ["Hình nón", "Hình cầu", "Hình lập phương"], "Hai cạnh vuông góc với trục quay tạo hai đáy."], ["Quay tam giác vuông một vòng quanh một cạnh góc vuông được hình gì?", "Hình nón", ["Hình trụ", "Hình cầu", "Hình chóp"], "Cạnh huyền tạo mặt xung quanh."], ["Quay nửa hình tròn một vòng quanh đường kính được hình gì?", "Hình cầu", ["Hình trụ", "Hình nón", "Hình tròn"], "Nửa đường tròn tạo mặt cầu."], ["Mặt phẳng cắt hình cầu thì phần chung là hình gì?", "Hình tròn", ["Hình vuông", "Hình elip", "Hình quạt"], "Mọi mặt cắt của hình cầu là hình tròn."]])
  ],
  cap: () => { const r = []; for (let i = 0; i < 30; i++) { const R = ng(1, 9), h = ng(2, 12); r.push([ti(R * R * h) + "π", "V trụ: R = " + R + ", h = " + h, "v"], [ti(2 * R * h) + "π", "Sxq trụ: R = " + R + ", h = " + h, "s"]); } for (let R = 1; R < 13; R++) r.push([ti(4 * R * R) + "π", "S mặt cầu R = " + R, "c"]); return r; }
});
}

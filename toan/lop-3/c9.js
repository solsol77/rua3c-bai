/* Lớp 3, chủ đề 9: Chu vi, diện tích một số hình phẳng */
{
const { d, S, Ch, Gi, cn, vuong, ve, svg, ng, mot, tron, tinhdv } = TOAN.D;
const tg = (a, b, c) => ve(220, 150, { A: [80, 20], B: [20, 125], C: [195, 125] }, "AB BC CA", { canh: [["AB", a + " cm"], ["BC", b + " cm"], ["CA", c + " cm"]] });
const o = (r, c, bo) => { const u = 26; let t = "", n = 0; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { if (bo && i === 0 && j >= c - bo) continue; n++; t += '<rect x="' + (2 + j * u) + '" y="' + (2 + i * u) + '" width="' + u + '" height="' + u + '" class="c1"/>'; } return [svg(c * u + 4, r * u + 4, t, "Hình gồm " + n + " ô vuông"), n]; };
TOAN.chuong(9, {
  bai: ["Chu vi", "Diện tích. Xăng-ti-mét vuông", "Diện tích hình chữ nhật, hình vuông"],
  the: [
    { b: 0, ten: "Chu vi", ghi: "Chu vi là độ dài đường bao quanh hình.", hinh: cn(8, 5, "8 cm", "5 cm"), vd: ["Hình chữ nhật: (dài + rộng) × 2 = (8 + 5) × 2 = <b>26</b> (cm)", "Hình vuông: cạnh × 4"] },
    { b: 1, ten: "Diện tích", ghi: "Diện tích là phần bề mặt hình chiếm chỗ. Ô vuông cạnh 1 cm có diện tích <b>1 cm²</b>.", hinh: o(2, 4)[0], vd: ["Hình này gồm 8 ô, diện tích <b>8 cm²</b>"] },
    { b: 2, ten: "Công thức diện tích", ghi: "Hình chữ nhật: dài × rộng. Hình vuông: cạnh × cạnh (hai cạnh cùng đơn vị đo).", vd: ["Chữ nhật dài 8 cm, rộng 5 cm: 8 × 5 = <b>40</b> (cm²)"] }
  ],
  dang: [
    d("cvtg", 0, () => { const a = ng(5, 15), b = ng(8, 18), c = ng(Math.abs(a - b) + 2, a + b - 2); return S("Tính chu vi hình tam giác", a + b + c, "Cộng ba cạnh: " + a + " + " + b + " + " + c + " = <b>" + (a + b + c) + "</b> (cm).", { dv: "cm", hinh: tg(a, b, c) }); }),
    d("cvcn", 0, () => { const b = ng(3, 15), a = b + ng(2, 12); return S("Tính chu vi hình chữ nhật", 2 * (a + b), "(" + a + " + " + b + ") × 2 = " + (a + b) + " × 2 = <b>" + 2 * (a + b) + "</b> (cm).", { dv: "cm", hinh: cn(a, b, a + " cm", b + " cm") }); }),
    d("cvhv", 0, () => { const a = ng(3, 40); return S("Tính chu vi hình vuông", 4 * a, a + " × 4 = <b>" + 4 * a + "</b> (cm).", { dv: "cm", hinh: vuong(a + " cm") }); }),
    d("canhtucv", 0, () => { const a = ng(4, 30); return S("Hình vuông có chu vi " + 4 * a + " cm. Cạnh hình vuông dài bao nhiêu xăng-ti-mét?", a, "Lấy chu vi chia 4: " + 4 * a + " : 4 = <b>" + a + "</b> (cm).", { dv: "cm" }); }),
    d("demo", 1, () => { const r = ng(2, 4), c = ng(3, 7), [h, n] = o(r, c, Math.random() < .6 ? ng(1, c - 1) : 0); return S("Mỗi ô vuông là 1 cm². Hình này có diện tích bao nhiêu?", n, "Đếm số ô vuông: <b>" + n + "</b> ô, diện tích " + n + " cm².", { dv: "cm²", hinh: h }); }),
    tinhdv("tinhdt", 1, ["cm²"], () => mot([[ng(20, 90), "+", ng(10, 90)], [ng(60, 99), "-", ng(10, 50)], [ng(5, 25), "*", ng(2, 4)], [ng(3, 20) * 3, "/", 3]])),
    d("donvi", 1, () => { const v = mot([["Chu vi hình vuông cạnh 5 cm là 20", "cm"], ["Diện tích hình vuông cạnh 5 cm là 25", "cm²"], ["Chiều dài quyển vở là 24", "cm"], ["Diện tích tờ lịch bỏ túi là 48", "cm²"]]); return Gi(v[0] + " …", ["cm", "cm²"], v[1], "Độ dài, chu vi đo bằng cm. Diện tích đo bằng cm².", { viec: "Chọn đơn vị đúng" }); }),
    d("dtcn", 2, () => { const b = ng(2, 9), a = b + ng(1, 12); return S("Tính diện tích hình chữ nhật", a * b, "Dài nhân rộng: " + a + " × " + b + " = <b>" + a * b + "</b> (cm²).", { dv: "cm²", hinh: cn(a, b, a + " cm", b + " cm") }); }),
    d("dthv", 2, () => { const a = ng(2, 9); return S("Tính diện tích hình vuông", a * a, "Cạnh nhân cạnh: " + a + " × " + a + " = <b>" + a * a + "</b> (cm²).", { dv: "cm²", hinh: vuong(a + " cm") }); }),
    d("lanlon", 2, () => { const b = ng(2, 8), a = b + ng(2, 6), k = Math.random() < .5; return Ch("Hình chữ nhật dài " + a + " cm, rộng " + b + " cm có " + (k ? "chu vi" : "diện tích") + " là bao nhiêu?", k ? 2 * (a + b) + " cm" : a * b + " cm²", k ? [a * b + " cm", a + b + " cm", 2 * (a + b) + 2 + " cm"] : [2 * (a + b) + " cm²", a + b + " cm²", a * b + a + " cm²"], k ? "Chu vi: (" + a + " + " + b + ") × 2 = <b>" + 2 * (a + b) + " cm</b>." : "Diện tích: " + a + " × " + b + " = <b>" + a * b + " cm²</b>."); }),
    d("ghep", 2, () => { const a = ng(3, 7), b = ng(2, 5), c = ng(2, 5); return S("Hình ghép từ hai hình chữ nhật: hình thứ nhất dài " + (a + 2) + " cm, rộng " + b + " cm; hình thứ hai dài " + a + " cm, rộng " + c + " cm. Diện tích cả hình là bao nhiêu?", (a + 2) * b + a * c, (a + 2) + " × " + b + " = " + (a + 2) * b + "; " + a + " × " + c + " = " + a * c + ". Cộng lại: <b>" + ((a + 2) * b + a * c) + "</b> (cm²).", { dv: "cm²" }); }, true)
  ],
  cap: () => { const r = []; for (let a = 2; a < 10; a++) { r.push([4 * a + " cm", "Chu vi hình vuông cạnh " + a, "c"], [a * a + " cm²", "Diện tích h. vuông cạnh " + a, "d"]); for (let b = 2; b < a; b++) r.push([a * b + " cm²", "Dài " + a + ", rộng " + b + ", diện tích", "d"], [2 * (a + b) + " cm", "Dài " + a + ", rộng " + b + ", chu vi", "c"]); } return r.filter(x => x[1].length < 26); }
});
}

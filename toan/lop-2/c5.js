/* Lớp 2, chủ đề 5: Làm quen với hình phẳng */
{
const { d, S, Ch, Gi, DS, bang, ng, mot, tron, svg, ve, net } = TOAN.D;
const LOAI = { "Đoạn thẳng": svg(200, 40, net("M30 20H170") + '<circle cx="30" cy="20" r="4" class="dd"/><circle cx="170" cy="20" r="4" class="dd"/>', "Hình vẽ"), "Đường thẳng": svg(200, 40, net("M0 20H200"), "Hình vẽ"), "Đường cong": svg(200, 60, net("M10 40Q60-20 110 30T195 20"), "Hình vẽ"), "Đường gấp khúc": svg(200, 70, net("M10 55L70 12L120 58L190 14"), "Hình vẽ") };
/* đường gấp khúc n đoạn, ghi độ dài */
const gap = ds => { const T = "ABCDE", p = {}; let x = 20; p.A = [x, 80]; ds.forEach((l, i) => { x += 60; p[T[i + 1]] = [x, i % 2 ? 80 : 30]; }); return ve(x + 30, 112, p, ds.map((_, i) => T[i] + T[i + 1]).join(" "), { cham: true, canh: ds.map((l, i) => [T[i] + T[i + 1], l + " cm"]) }); };
const HINH = { tg: ["M10 60L60 10L100 60z", "M15 12L95 25L40 62z"], tu: ["M10 12h80v45h-80z", "M20 10L95 18L80 60L8 50z", "M28 12h45l22 45h-90z"], khac: ["M50 6L95 32L78 64H22L5 32z"] };
const nhieu = ds => svg(ds.length * 110, 72, ds.map((k, i) => '<path transform="translate(' + (i * 110 + 4) + ' 2)" d="' + mot(HINH[k]) + '" class="' + mot(["c1", "c2", "q2", "q3"]) + '"/>').join(""), "Nhiều hình");
TOAN.chuong(5, {
  bai: ["Điểm, đoạn thẳng, đường thẳng, đường cong", "Đường gấp khúc. Độ dài đường gấp khúc", "Hình tứ giác"],
  the: [
    { b: 0, ten: "Đoạn thẳng và đường thẳng", ghi: "Đoạn thẳng có hai đầu mút. Đường thẳng kéo dài mãi về hai phía.", hinh: LOAI["Đoạn thẳng"] + LOAI["Đường thẳng"] },
    { b: 0, ten: "Ba điểm thẳng hàng", ghi: "Ba điểm cùng nằm trên một đường thẳng thì gọi là ba điểm thẳng hàng." },
    { b: 1, ten: "Độ dài đường gấp khúc", ghi: "Bằng tổng độ dài các đoạn thẳng của nó.", hinh: gap([3, 4, 2]), vd: ["3 + 4 + 2 = <b>9</b> (cm)"] },
    { b: 2, ten: "Hình tứ giác", ghi: "Hình tứ giác có <b>4 cạnh</b>, 4 đỉnh. Hình vuông, hình chữ nhật cũng là hình tứ giác.", hinh: nhieu(["tu", "tu", "tu"]) }
  ],
  dang: [
    d("loai", 0, () => { const k = mot(Object.keys(LOAI)); return Ch("Đây là hình gì?", k, Object.keys(LOAI).filter(x => x !== k), "Đoạn thẳng có hai đầu mút, đường thẳng kéo dài hai phía, đường cong thì uốn lượn, đường gấp khúc gồm nhiều đoạn thẳng nối nhau. Hình này là <b>" + k.toLowerCase() + "</b>.", { hinh: LOAI[k] }); }),
    d("hang", 0, () => { const a = tron(["A", "B", "C", "D"]), p = {}; p[a[0]] = [25, 60]; p[a[1]] = [105, 60]; p[a[2]] = [195, 60]; p[a[3]] = [mot([70, 150]), 18]; const t = x => x.slice().sort().join(", "), dg = t(a.slice(0, 3)); return Ch("Ba điểm nào thẳng hàng?", dg, [[0, 1, 3], [0, 2, 3], [1, 2, 3]].map(i => t(i.map(j => a[j]))), "Ba điểm <b>" + dg + "</b> cùng nằm trên một đường thẳng.", { hinh: svgHang(p, a) }); }),
    d("demdoan", 0, () => { const n = ng(3, 5), T = "MNPQR".slice(0, n), p = {}; T.split("").forEach((c, i) => p[c] = [25 + i * 170 / (n - 1), 25]); return S("Nối hai điểm bất kỳ trong " + n + " điểm thẳng hàng này thì được mấy đoạn thẳng?", n * (n - 1) / 2, "Đếm từ từng điểm sang bên phải: " + Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(" + ") + " = <b>" + n * (n - 1) / 2 + "</b>.", { hinh: svgHang(p, T.split(""), T[0] + T[n - 1]) }); }, true),
    d("sodoan", 1, () => { const n = ng(2, 4); return S("Đường gấp khúc này gồm mấy đoạn thẳng?", n, "Đếm các đoạn nối liền nhau: <b>" + n + "</b> đoạn.", { hinh: gap(Array.from({ length: n }, () => ng(2, 9))) }); }),
    d("dai", 1, () => { const t = Array.from({ length: ng(2, 4) }, () => ng(2, 15)), s = t.reduce((a, b) => a + b); return S("Tính độ dài đường gấp khúc", s, "Cộng độ dài các đoạn: " + t.join(" + ") + " = <b>" + s + "</b> (cm).", { dv: "cm", hinh: gap(t) }); }),
    d("daicon", 1, () => { const a = ng(5, 20), b = ng(5, 20); return S("Đường gấp khúc ABC dài " + (a + b) + " cm, đoạn AB dài " + a + " cm. Đoạn BC dài bao nhiêu xăng-ti-mét?", b, a + b + " − " + a + " = <b>" + b + "</b> (cm).", { dv: "cm" }); }),
    d("latugiac", 2, () => { const k = mot(["tg", "tu", "tu", "khac"]), n = { tg: 3, tu: 4, khac: 5 }[k]; return DS("Hình này là hình tứ giác.", k === "tu", "Hình này có " + n + " cạnh" + (k === "tu" ? " nên là hình tứ giác." : ", hình tứ giác phải có 4 cạnh."), { hinh: nhieu([k]) }); }),
    d("demtu", 2, () => { const t = tron(["tu", "tu", "tg", "khac", "tg", "tu"]).slice(0, 4), n = t.filter(x => x === "tu").length; return S("Có mấy hình tứ giác?", n, "Đếm hình có 4 cạnh: <b>" + n + "</b> hình.", { hinh: nhieu(t) }); }),
    d("canh", 2, () => { const v = mot([["hình tứ giác", 4], ["hình tam giác", 3], ["hình vuông", 4], ["hình chữ nhật", 4]]); return S("Một " + v[0] + " có mấy cạnh?", v[1], v[0][0].toUpperCase() + v[0].slice(1) + " có <b>" + v[1] + "</b> cạnh."); })
  ]
});
function svgHang(p, a, doan) { return ve(220, 80, p, doan || a[0] + a[2], { cham: true }); }
}

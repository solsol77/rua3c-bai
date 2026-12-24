/* Lớp 1, chủ đề 2: Làm quen với một số hình phẳng */
{
const { d, S, Ch, ng, mot, tron, svg } = TOAN.D;
const T = ["hình vuông", "hình tròn", "hình tam giác", "hình chữ nhật"];
/* một hình ở ô (x, y) rộng 54, xoay nhẹ cho quen mắt */
const ve = (k, x, y, c, xoay) => { const s = ['<rect x="7" y="7" width="38" height="38"/>', '<circle cx="26" cy="26" r="21"/>', '<path d="M26 5L48 44H4z"/>', '<rect x="2" y="13" width="50" height="26"/>'][k]; return '<g transform="translate(' + x + " " + y + ') rotate(' + (k === 1 ? 0 : xoay || 0) + ' 26 26)" class="' + c + '">' + s + "</g>"; };
const MAU = ["c1", "c2", "q2", "q3", "q4"], mothinh = k => svg(70, 66, ve(k, 9, 7, mot(MAU), mot([0, 0, 15, -20])), "Một hình");
const nhom = ds => svg(300, Math.ceil(ds.length / 5) * 60, ds.map((k, i) => ve(k, (i % 5) * 60 + 3, Math.floor(i / 5) * 60 + 3, mot(MAU), k === 3 ? mot([0, 90]) : mot([0, 0, 12]))).join(""), "Nhiều hình");
const VAT = [["cái đĩa tròn", 1], ["mặt đồng hồ tròn", 1], ["bánh xe", 1], ["viên gạch bông vuông", 0], ["cái khăn tay vuông", 0], ["lá cờ đỏ sao vàng (phần nền)", 3], ["cánh cửa ra vào", 3], ["tờ giấy viết", 3], ["miếng bánh ú cắt ba góc", 2], ["biển báo ba góc", 2], ["đồng xu", 1]];
TOAN.chuong(2, {
  bai: ["Nhận biết hình", "Đếm hình, xếp hình"],
  the: [
    { b: 0, ten: "Hình vuông và hình chữ nhật", ghi: "Hình vuông có bốn cạnh dài bằng nhau. Hình chữ nhật có hai cạnh dài và hai cạnh ngắn.", hinh: nhom([0, 3]) },
    { b: 0, ten: "Hình tròn và hình tam giác", ghi: "Hình tròn không có góc. Hình tam giác có ba cạnh, ba góc.", hinh: nhom([1, 2]) },
    { b: 1, ten: "Đếm cho khỏi sót", ghi: "Chọn một loại hình, đếm hết loại đó từ trái sang phải rồi mới sang loại khác." }
  ],
  dang: [
    d("ten", 0, () => { const k = ng(0, 3); return Ch("Đây là hình gì?", T[k], T.filter((_, i) => i !== k), "Đây là <b>" + T[k] + "</b>.", { hinh: mothinh(k) }); }),
    d("vat", 0, () => { const v = mot(VAT); return Ch(v[0][0].toUpperCase() + v[0].slice(1) + " có dạng hình gì?", T[v[1]], T.filter((_, i) => i !== v[1]), v[0][0].toUpperCase() + v[0].slice(1) + " có dạng <b>" + T[v[1]] + "</b>."); }),
    d("canh", 0, () => { const k = mot([0, 2, 3]); return S(T[k][0].toUpperCase() + T[k].slice(1) + " có mấy cạnh?", k === 2 ? 3 : 4, "Đếm từng cạnh: có <b>" + (k === 2 ? 3 : 4) + "</b> cạnh.", { hinh: mothinh(k) }); }),
    d("dem", 1, () => { const n = ng(6, 10), ds = Array.from({ length: n }, () => ng(0, 3)), k = mot(ds), c = ds.filter(x => x === k).length; return S("Có mấy " + T[k] + "?", c, "Đếm riêng " + T[k] + ": có <b>" + c + "</b> hình.", { hinh: nhom(ds) }); }),
    d("tatca", 1, () => { const n = ng(4, 10); return S("Có tất cả mấy hình?", n, "Đếm hết mọi hình: có <b>" + n + "</b> hình.", { hinh: nhom(Array.from({ length: n }, () => ng(0, 3))) }); }),
    d("quyluat", 1, () => { const [a, b, c] = tron([0, 1, 2, 3]), m = mot([[a, b], [a, b, c], [a, a, b]]), t = [], n = ng(5, 7); for (let i = 0; i <= n; i++) t.push(m[i % m.length]); const k = t.pop(); return Ch("Hình tiếp theo là hình gì?", T[k], T.filter((_, i) => i !== k), "Các hình lặp lại theo nhóm: " + m.map(x => T[x].replace("hình ", "")).join(", ") + ". Tiếp theo là <b>" + T[k] + "</b>.", { hinh: svg(t.length * 46, 46, t.map((k, i) => '<g transform="translate(' + i * 46 + ' 0) scale(.8)">' + ve(k, 3, 3, MAU[k]) + "</g>").join(""), "Dãy hình") }); })
  ]
});
}

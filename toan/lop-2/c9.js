/* Lớp 2, chủ đề 9: Làm quen với hình khối */
{
const { d, S, Ch, ng, mot, tron, khoi, svg } = TOAN.D;
const K = { "khối trụ": "tru", "khối cầu": "cau", "khối lập phương": "lapphuong", "khối hộp chữ nhật": "hop" }, TEN = Object.keys(K), hoa = s => s[0].toUpperCase() + s.slice(1);
const VAT = [["lon sữa", 0], ["ống nước", 0], ["cây nến tròn dài", 0], ["cuộn giấy", 0], ["quả bóng đá", 1], ["viên bi ve", 1], ["quả địa cầu", 1], ["con xúc xắc", 2], ["khối ru-bích", 2], ["hộp sữa giấy", 3], ["viên gạch", 3], ["tủ lạnh", 3]];
const nho = k => ['<path d="M8 12v34a18 6 0 0 0 36 0v-34" class="c2"/><ellipse cx="26" cy="12" rx="18" ry="6" class="c1"/>', '<circle cx="26" cy="30" r="20" class="q3"/>', '<path d="M6 20h30v30H6z" class="c1"/><path d="M6 20l10-10h30l-10 10zM36 20l10-10v30l-10 10z" class="c1"/>', '<path d="M2 26h38v24H2z" class="q2"/><path d="M2 26l10-10h38l-10 10zM40 26l10-10v24l-10 10z" class="q2"/>'][k];
const nhom = ds => svg(280, Math.ceil(ds.length / 5) * 60, ds.map((k, i) => '<g transform="translate(' + (i % 5) * 56 + " " + Math.floor(i / 5) * 60 + ')">' + nho(k) + "</g>").join(""), "Nhiều hình khối");
TOAN.chuong(9, {
  bai: ["Khối trụ, khối cầu"],
  the: [
    { b: 0, ten: "Khối trụ", ghi: "Hai đầu là hình tròn, thân cong đều, như lon sữa. Đặt nằm thì lăn được.", hinh: khoi("tru") },
    { b: 0, ten: "Khối cầu", ghi: "Tròn xoe, lăn được về mọi phía, như quả bóng đá.", hinh: khoi("cau") }
  ],
  dang: [
    d("ten", 0, () => { const k = mot(TEN); return Ch("Đây là khối gì?", k, TEN.filter(x => x !== k), "Đây là <b>" + k + "</b>.", { hinh: khoi(K[k]) }); }),
    d("vat", 0, () => { const v = mot(VAT); return Ch(hoa(v[0]) + " có dạng khối gì?", TEN[v[1]], TEN.filter((_, i) => i !== v[1]), hoa(v[0]) + " có dạng <b>" + TEN[v[1]] + "</b>."); }),
    d("chonvat", 0, () => { const k = ng(0, 3), a = mot(VAT.filter(v => v[1] === k)); return Ch("Vật nào có dạng " + TEN[k] + "?", hoa(a[0]), tron([0, 1, 2, 3].filter(i => i !== k)).map(i => hoa(mot(VAT.filter(v => v[1] === i))[0])), hoa(a[0]) + " có dạng <b>" + TEN[k] + "</b>."); }),
    d("dem", 0, () => { const ds = Array.from({ length: ng(6, 10) }, () => ng(0, 3)), k = mot(ds), n = ds.filter(x => x === k).length; return S("Có mấy " + TEN[k] + "?", n, "Đếm riêng " + TEN[k] + ": <b>" + n + "</b> khối.", { hinh: nhom(ds) }); }),
    d("quyluat", 0, () => { const [a, b, c] = tron([0, 1, 2, 3]), m = mot([[a, b], [a, b, c], [a, b, b]]), t = Array.from({ length: ng(5, 6) }, (_, i) => m[i % m.length]), k = t.pop(); return Ch("Khối tiếp theo là khối nào?", TEN[k], TEN.filter((_, i) => i !== k), "Các khối lặp lại theo nhóm: " + m.map(i => TEN[i].replace("khối ", "")).join(", ") + ".", { hinh: nhom(t) }); }),
    d("lan", 0, () => { const v = mot([["Khối nào lăn được về mọi phía?", 1, "Khối cầu tròn đều nên lăn được về mọi phía."], ["Khối nào có hai đầu là hình tròn bằng nhau?", 0, "Khối trụ có hai mặt đáy là hình tròn."], ["Khối nào có tất cả các mặt là hình vuông?", 2, "Khối lập phương có 6 mặt đều là hình vuông."], ["Khối nào không có mặt phẳng nào?", 1, "Khối cầu cong đều, không có mặt phẳng."]]); return Ch(v[0], TEN[v[1]], TEN.filter((_, i) => i !== v[1]), v[2]); })
  ]
});
}

/* Lớp 1, chủ đề 4: Làm quen với một số hình khối, vị trí */
{
const { d, S, Ch, Gi, bang, ng, mot, tron, khoi, svg } = TOAN.D;
const K = ["khối lập phương", "khối hộp chữ nhật"], H = k => khoi(k ? "hop" : "lapphuong");
const VAT = [["con xúc xắc", 0], ["khối ru-bích", 0], ["viên đá lạnh vuông vức", 0], ["viên gạch xây nhà", 1], ["hộp sữa", 1], ["hộp đựng giày", 1], ["tủ lạnh", 1], ["quyển từ điển dày", 1]];
/* chồng khối lập phương: cot[i] = số khối ở cột i */
const chong = cot => { let t = ""; const m = Math.max(...cot), u = 34; cot.forEach((c, i) => { for (let j = 0; j < c; j++) t += '<rect x="' + (4 + i * u) + '" y="' + (4 + (m - 1 - j) * u) + '" width="' + u + '" height="' + u + '" class="c2"/>'; }); return svg(cot.length * u + 8, m * u + 8, t, "Các khối lập phương nhìn từ phía trước"); };
const CON = ["dog", "cat", "duck", "rabbit", "monkey", "bear"], TEN = { dog: "Con chó", cat: "Con mèo", duck: "Con vịt", rabbit: "Con thỏ", monkey: "Con khỉ", bear: "Con gấu" };
const anh = (k, x, y) => '<image href="../../starters/hinh/' + k + '.svg" x="' + x + '" y="' + y + '" width="46" height="46"/>';
TOAN.chuong(4, {
  bai: ["Khối lập phương, khối hộp chữ nhật", "Vị trí trong không gian"],
  the: [
    { b: 0, ten: "Khối lập phương", ghi: "Các mặt đều là hình vuông, như con xúc xắc.", hinh: H(0) },
    { b: 0, ten: "Khối hộp chữ nhật", ghi: "Có mặt là hình chữ nhật, như hộp sữa, viên gạch.", hinh: H(1) },
    { b: 1, ten: "Trái, phải, trên, dưới, ở giữa", ghi: "Tay em cầm bút thường là tay phải. Nhìn vào hình, bên phía tay phải của em là bên phải." }
  ],
  dang: [
    d("ten", 0, () => { const k = ng(0, 1); return Gi("Đây là khối gì?", K, K[k], "Đây là <b>" + K[k] + "</b>.", { hinh: H(k) }); }),
    d("vat", 0, () => { const v = mot(VAT); return Gi(v[0][0].toUpperCase() + v[0].slice(1) + " có dạng khối gì?", K, K[v[1]], v[0][0].toUpperCase() + v[0].slice(1) + " có dạng <b>" + K[v[1]] + "</b>."); }),
    d("mat", 0, () => S("Khối " + mot(["lập phương", "hộp chữ nhật"]) + " có mấy mặt?", 6, "Trước, sau, trái, phải, trên, dưới: có <b>6</b> mặt.")),
    d("dem", 0, () => { const c = Array.from({ length: ng(2, 4) }, () => ng(1, 3)), s = c.reduce((a, b) => a + b); return S("Có bao nhiêu khối lập phương?", s, "Đếm theo từng cột: " + c.join(" + ") + " = <b>" + s + "</b>.", { hinh: chong(c) }); }),
    d("traiphai", 1, () => { const [a, b, c] = tron(CON), h = svg(180, 56, anh(a, 6, 5) + anh(b, 66, 5) + anh(c, 126, 5), "Ba con vật đứng thành hàng"), q = ng(0, 2), D = [["ở bên trái cùng", a], ["ở giữa", b], ["ở bên phải cùng", c]][q]; return Ch("Con vật nào đứng " + D[0] + "?", TEN[D[1]], [a, b, c].filter(x => x !== D[1]).map(x => TEN[x]), "Từ trái sang phải: " + [a, b, c].map(x => TEN[x].toLowerCase()).join(", ") + ".", { hinh: h }); }),
    d("tren", 1, () => { const [a, b] = tron(CON), h = svg(90, 112, anh(a, 22, 0) + TOAN.D.net("M8 50h74") + anh(b, 22, 58) + TOAN.D.net("M8 108h74"), "Kệ có hai tầng"), t = Math.random() < .5; return Ch("Con vật nào ở tầng " + (t ? "trên" : "dưới") + "?", TEN[t ? a : b], [TEN[t ? b : a]], TEN[a] + " ở trên, " + TEN[b].toLowerCase() + " ở dưới.", { hinh: h }); }),
    d("thutu", 1, () => { const t = tron(CON).slice(0, 5), i = ng(0, 4), D = ["nhất", "hai", "ba", "tư", "năm"]; return Ch("Từ trái sang phải, con vật thứ " + D[i] + " là con nào?", TEN[t[i]], tron(t.filter((_, j) => j !== i)).map(x => TEN[x]), "Đếm từ bên trái: " + t.map(x => TEN[x].toLowerCase()).join(", ") + ".", { hinh: svg(270, 56, t.map((x, j) => anh(x, 4 + j * 54, 5)).join(""), "Năm con vật đứng thành hàng") }); })
  ]
});
}

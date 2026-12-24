/* Lớp 1, chủ đề 1: Các số từ 0 đến 10 */
{
const { d, S, Ch, Gi, ss, xep, bang, ng, mot, tron, ti, dem, gt } = TOAN.D;
const VAT = [["apple", "quả táo"], ["duck", "con vịt"], ["fish", "con cá"], ["star", "ngôi sao"], ["flower", "bông hoa"], ["carrot", "củ cà rốt"], ["ball", "quả bóng"], ["egg", "quả trứng"]].filter(x => !/flower|ball/.test(x[0]));
const CHU = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
TOAN.chuong(1, {
  bai: ["Đếm và viết số", "Nhiều hơn, ít hơn, bằng nhau", "So sánh số, thứ tự", "Mấy và mấy"],
  the: [
    { b: 0, ten: "Đếm", ghi: "Chỉ tay vào từng vật, mỗi vật đếm một lần. Số cuối cùng là số lượng.", hinh: dem(7, "apple"), vd: ["Có <b>7</b> quả táo."] },
    { b: 0, ten: "Số 0", ghi: "Không có vật nào thì ghi số <b>0</b>." },
    { b: 1, ten: "Nối từng cặp", ghi: "Nối mỗi vật bên này với một vật bên kia. Bên nào còn thừa thì bên đó <b>nhiều hơn</b>." },
    { b: 2, ten: "Dấu &gt;, &lt;, =", ghi: "Miệng rộng của dấu luôn quay về phía số lớn hơn.", vd: ["5 &gt; 3 đọc là: năm lớn hơn ba", "2 &lt; 6 đọc là: hai bé hơn sáu", "4 = 4 đọc là: bốn bằng bốn"] },
    { b: 2, ten: "Thứ tự các số", ghi: "Đếm từ bé đến lớn:", vd: ["0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10"] },
    { b: 3, ten: "Mấy và mấy", ghi: "Một số có thể tách thành hai phần.", vd: ["5 gồm 2 và 3", "7 gồm 6 và 1"] }
  ],
  dang: [
    d("dem", 0, () => { const n = ng(1, 10), v = mot(VAT); return S("Có bao nhiêu " + v[1] + "?", n, "Đếm từng " + v[1].split(" ")[0] + " một: có <b>" + n + "</b> " + v[1] + ".", { hinh: dem(n, v[0]) }); }),
    d("docso", 0, () => { const n = ng(0, 10); return Ch("Số " + n + " đọc là gì?", CHU[n], tron(CHU.filter((_, i) => i !== n)), "Số " + n + " đọc là <b>" + CHU[n] + "</b>."); }),
    d("chonso", 0, () => { const n = ng(2, 10), v = mot(VAT); return Ch("Chọn số đúng với hình", n, tron([n - 1, n + 1, n - 2, n + 2].filter(x => x > 0 && x < 11)), "Đếm được <b>" + n + "</b> " + v[1] + ".", { hinh: dem(n, v[0]) }); }),
    d("nhieuhon", 1, () => { const a = ng(2, 6), k = ng(-1, 1), b = a + k * (a > 3 ? ng(1, 2) : 1), [u, v] = tron(VAT).slice(0, 2); const D = [u[1], v[1], "Bằng nhau"]; return Gi("Số " + u[1] + " và số " + v[1] + ", bên nào nhiều hơn?", D.map(x => x[0].toUpperCase() + x.slice(1)), (x => x[0].toUpperCase() + x.slice(1))(D[a > b ? 0 : a < b ? 1 : 2]), "Có " + a + " " + u[1] + " và " + b + " " + v[1] + ".", { hinh: dem(a, u[0], 6) + dem(b, v[0], 6) }); }),
    ss("ss", 2, () => { const a = ng(0, 10), b = Math.random() < .2 ? a : ng(0, 10); return [ti(a), a, ti(b), b, "Khi đếm từ 0 đến 10, số nào đứng sau thì lớn hơn. Miệng rộng của dấu quay về số lớn."]; }),
    d("lientruoc", 2, () => { const n = ng(1, 9), s = Math.random() < .5; return S("Số nào đứng ngay " + (s ? "sau" : "trước") + " số " + n + "?", s ? n + 1 : n - 1, "Đếm: " + (n - 1) + ", " + n + ", " + (n + 1) + "."); }),
    d("daythieu", 2, () => { const a = ng(0, 7), k = ng(1, 2), t = [0, 1, 2, 3].map(i => a + i); return S(t.map((x, i) => i === k ? "?" : x).join(", "), t[k], "Đếm lần lượt: " + t.join(", ") + ".", { viec: "Tìm số còn thiếu" }); }),
    xep("xep", 2, () => ng(0, 10), "Đếm từ 0, số nào đọc trước thì bé hơn."),
    d("lonnhat", 2, () => { const t = tron([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4), l = Math.random() < .5, k = Math[l ? "max" : "min"](...t); return Ch("Số nào " + (l ? "lớn" : "bé") + " nhất trong các số " + t.join(", ") + "?", k, t.filter(x => x !== k), "Xếp từ bé đến lớn: " + t.slice().sort((a, b) => a - b).join(", ") + "."); }),
    d("mayvamay", 3, () => { const n = ng(3, 10), a = ng(1, n - 1); return S(n + " gồm " + a + " và mấy?", n - a, "Có " + n + ", tách ra " + a + " thì còn " + (n - a) + ".", { hinh: TOAN.khung10(a, n - a) }); })
  ],
  cap: () => { const r = []; for (let n = 0; n <= 10; n++) { r.push([ti(n), "số " + CHU[n], "s"]); if (n && n < 10) r.push([ti(n), "đứng giữa " + (n - 1) + " và " + (n + 1), "s"]); } return r; }
});
}

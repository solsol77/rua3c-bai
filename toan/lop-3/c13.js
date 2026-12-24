/* Lớp 3, chủ đề 13: Xem đồng hồ. Tháng – năm. Tiền Việt Nam */
{
const { d, S, Ch, xemgio, dongHo, gp, ng, mot, tron, ti, svg, chuS, doi } = TOAN.D;
const T30 = [4, 6, 9, 11], TIEN = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
const to = ds => svg(Math.min(ds.length, 3) * 92 + 4, Math.ceil(ds.length / 3) * 48 + 2, ds.map((x, i) => '<rect x="' + (4 + (i % 3) * 92) + '" y="' + (4 + Math.floor(i / 3) * 48) + '" width="84" height="38" rx="5" class="q' + TIEN.indexOf(x) % 5 + '"/>' + chuS(46 + (i % 3) * 92, 28 + Math.floor(i / 3) * 48, ti(x) + " đ", "qc")).join(""), "Các thẻ tiền");
TOAN.chuong(13, {
  bai: ["Xem đồng hồ chính xác đến từng phút", "Tháng, năm", "Tiền Việt Nam"],
  the: [
    { b: 0, ten: "Đọc phút", ghi: "Từ số này sang số kia là 5 phút, mỗi vạch nhỏ là 1 phút.", hinh: dongHo(8, 23), vd: ["Kim dài qua số 4 (20 phút) thêm 3 vạch: 8 giờ <b>23</b> phút"] },
    { b: 0, ten: "Đọc giờ kém", ghi: "Kim dài qua số 6 thì có thể đọc kém.", vd: ["8 giờ 50 phút = 9 giờ kém 10 phút"] },
    { b: 1, ten: "Một năm", ghi: "Một năm có 12 tháng. Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; các tháng còn lại có 31 ngày." },
    { b: 2, ten: "Các tờ tiền", ghi: "Tính tiền giống tính số tròn nghìn.", hinh: to(TIEN), vd: ["20 000 đồng + 5 000 đồng = 25 000 đồng"] }
  ],
  dang: [
    xemgio("gio5", 0, () => [ng(1, 12), ng(0, 11) * 5]), xemgio("gio1", 0, () => [ng(1, 12), ng(1, 59)]),
    d("kem", 0, () => { const h = ng(1, 11), k = mot([5, 10, 15, 20, 25]); return Ch(gp(h, 60 - k) + " còn gọi là gì?", h + 1 + " giờ kém " + k + " phút", [h + " giờ kém " + k + " phút", h + 1 + " giờ kém " + (60 - k) + " phút", h + 1 + " giờ " + k + " phút"], "Còn " + k + " phút nữa là đến " + (h + 1) + " giờ, nên là <b>" + (h + 1) + " giờ kém " + k + " phút</b>."); }),
    d("baolau", 0, () => { const h = ng(6, 10), a = ng(0, 6) * 5, k = ng(2, 5) * 5; return S("Lan bắt đầu tập đàn lúc " + gp(h, a) + ", xong lúc " + gp(h, a + k) + ". Lan tập bao nhiêu phút?", k, a + k + " − " + a + " = <b>" + k + "</b> (phút).", { dv: "phút" }); }),
    d("thang", 1, () => { const t = ng(1, 12); return t === 2 ? S("Năm không nhuận, tháng 2 có bao nhiêu ngày?", 28, "Tháng 2 có 28 ngày, năm nhuận có 29 ngày.", { dv: "ngày" }) : S("Tháng " + t + " có bao nhiêu ngày?", T30.indexOf(t) >= 0 ? 30 : 31, "Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; còn lại 31 ngày.", { dv: "ngày" }); }),
    doi("doinam", 1, [["năm", "tháng", 12, 6], ["ngày", "giờ", 24, 4], ["giờ", "phút", 60, 6], ["tuần", "ngày", 7, 9]]),
    d("cachngay", 1, () => { const t = mot([4, 6, 9, 11]), a = ng(20, 28), k = ng(5, 14), n = a + k - 30; return n > 0 ? S("Từ ngày " + a + " tháng " + t + ", thêm " + k + " ngày nữa là ngày mấy tháng " + (t + 1) + "?", n, "Tháng " + t + " có 30 ngày. " + a + " + " + k + " = " + (a + k) + ", bớt 30 còn <b>" + n + "</b>.") : S("Từ ngày " + a + " tháng " + t + ", thêm " + k + " ngày nữa là ngày mấy?", a + k, a + " + " + k + " = <b>" + (a + k) + "</b>."); }, true),
    d("demtien", 2, () => { let t, s; do { t = Array.from({ length: ng(2, 5) }, () => mot(TIEN)); s = t.reduce((a, b) => a + b); } while (s > 100000); return S("Có tất cả bao nhiêu đồng?", s, t.map(ti).join(" + ") + " = <b>" + ti(s) + "</b> (đồng).", { dv: "đồng", hinh: to(t) }); }),
    d("tralai", 2, () => { const D = mot([20000, 50000, 100000]), g = ng(3, D / 1000 - 2) * 1000; return S("Mẹ mua bó rau và quả bí hết " + ti(g) + " đồng, đưa " + ti(D) + " đồng. Cô bán hàng trả lại bao nhiêu đồng?", D - g, ti(D) + " − " + ti(g) + " = <b>" + ti(D - g) + "</b> (đồng).", { dv: "đồng" }); }),
    d("muanhieu", 2, () => { const g = ng(3, 15) * 1000, n = ng(2, 6); return S("Mỗi quyển vở giá " + ti(g) + " đồng. Mua " + n + " quyển hết bao nhiêu đồng?", g * n, ti(g) + " × " + n + " = <b>" + ti(g * n) + "</b> (đồng).", { dv: "đồng" }); }),
    d("doito", 2, () => { const [a, b] = mot([[10000, 5000], [10000, 2000], [20000, 5000], [50000, 10000], [100000, 20000], [100000, 50000], [10000, 1000], [20000, 2000], [100000, 10000]]); return S("Đổi 1 tờ " + ti(a) + " đồng được mấy tờ " + ti(b) + " đồng?", a / b, "Lấy " + a / 1000 + " : " + b / 1000 + " = <b>" + a / b + "</b> (tờ).", { dv: "tờ" }); })
  ],
  cap: () => { const r = []; for (let h = 1; h < 12; h++) [5, 10, 15, 20, 25].forEach(k => r.push([h + ":" + (60 - k), h + 1 + " giờ kém " + k + " phút", "k"])); return r; }
});
}

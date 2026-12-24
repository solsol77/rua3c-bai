/* Lớp 2, chủ đề 6: Ngày – giờ, giờ – phút, ngày – tháng */
{
const { d, S, Ch, Gi, bang, ng, mot, tron, dongHo } = TOAN.D;
const P = [0, 15, 30], BUOI = h => h < 11 ? "sáng" : h < 13 ? "trưa" : h < 19 ? "chiều" : h < 22 ? "tối" : "đêm", ngay = { 1: 31, 2: 28, 3: 31, 4: 30, 5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31 };
const T = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"], g = (h, m) => h + " giờ" + (m ? " " + m + " phút" : "");
/* tờ lịch tháng: bd = thứ của ngày 1 (0 = Chủ nhật), n ngày */
const lich = (bd, n) => { let s = "<tr>" + ["Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "CN"].map(x => "<td><b>" + x + "</b></td>").join("") + "</tr>", o = Array((bd + 6) % 7).fill(""); for (let i = 1; i <= n; i++) o.push(i); while (o.length % 7) o.push(""); for (let i = 0; i < o.length; i += 7) s += "<tr>" + o.slice(i, i + 7).map(x => "<td>" + x + "</td>").join("") + "</tr>"; return '<table class="bs lich">' + s + "</table>"; };
TOAN.chuong(6, {
  bai: ["Một ngày có 24 giờ", "Giờ, phút", "Ngày, tháng"],
  the: [
    { b: 0, ten: "Buổi chiều, buổi tối", ghi: "Một ngày có 24 giờ. Sau 12 giờ trưa, lấy số giờ cộng thêm 12.", vd: ["1 giờ chiều = 13 giờ", "8 giờ tối = 20 giờ"] },
    { b: 1, ten: "Xem phút", ghi: "1 giờ = 60 phút. Kim dài chỉ số 3 là 15 phút, chỉ số 6 là 30 phút (giờ rưỡi).", hinh: dongHo(7, 30), vd: ["7 giờ 30 phút, còn gọi là 7 giờ rưỡi"] },
    { b: 2, ten: "Tháng có bao nhiêu ngày", ghi: "Nắm tay lại: tháng rơi vào đốt nhô lên có 31 ngày, tháng rơi vào chỗ lõm có 30 ngày. Riêng tháng 2 có 28 hoặc 29 ngày." }
  ],
  dang: [
    d("sang24", 0, () => { const h = ng(13, 23); return S((h - 12) + " giờ " + BUOI(h) + " còn gọi là mấy giờ?", h, "Sau 12 giờ trưa thì cộng thêm 12: " + (h - 12) + " + 12 = <b>" + h + "</b> (giờ).", { dv: "giờ" }); }),
    d("ve12", 0, () => { const h = ng(13, 23), b = BUOI(h); return Ch(h + " giờ là mấy giờ?", (h - 12) + " giờ " + b, [(h - 12) + " giờ sáng", (h - 11) + " giờ " + b, (h - 13 || 12) + " giờ " + b], h + " − 12 = " + (h - 12) + ": đó là <b>" + (h - 12) + " giờ " + b + "</b>."); }),
    d("mayh", 0, () => { const x = mot([["Một ngày có bao nhiêu giờ?", 24, "Một ngày có <b>24</b> giờ.", "giờ"], ["Một giờ có bao nhiêu phút?", 60, "1 giờ = <b>60</b> phút.", "phút"], ["Nửa giờ là bao nhiêu phút?", 30, "Nửa của 60 phút là <b>30</b> phút.", "phút"]]); return S(x[0], x[1], x[2], { dv: x[3] }); }),
    d("xem", 1, () => { const h = ng(1, 12), m = mot(P), dg = g(h, m); return Ch("Đồng hồ chỉ mấy giờ?", dg, tron(P.filter(x => x !== m).map(x => g(h, x)).concat(g(h % 12 + 1, m), g(m / 5 || 12, h % 12 * 5 % 60 ? 15 : 0))), "Kim ngắn " + (m ? "vừa qua số " : "chỉ số ") + h + ", kim dài chỉ số " + (m / 5 || 12) + (m ? " là " + m + " phút" : "") + ": <b>" + dg + "</b>.", { hinh: dongHo(h, m) }); }),
    d("phut", 1, () => { const m = mot([15, 30, 0]), h = ng(1, 11); return S("Lúc " + g(h, m) + ", kim dài chỉ vào số mấy?", m / 5 || 12, m ? "Đếm 5, 10, 15… theo các số: " + m + " phút là ở số <b>" + m / 5 + "</b>." : "Giờ đúng thì kim dài chỉ số <b>12</b>."); }),
    d("sauphut", 1, () => { const h = ng(6, 10), a = mot([0, 15]), k = mot([15, 30]), m = a + k; return Ch("Bây giờ là " + g(h, a) + ". " + k + " phút nữa là mấy giờ?", g(h, m), [g(h, a || 45), g(h + 1, m), g(h, m === 30 ? 45 : 30), g(h, 50)], a + " phút + " + k + " phút = " + m + " phút. Vậy là <b>" + g(h, m) + "</b>.", { hinh: dongHo(h, a) }); }),
    d("songay", 2, () => { const t = ng(1, 12); return t === 2 ? Ch("Tháng 2 có bao nhiêu ngày?", "28 hoặc 29 ngày", ["30 ngày", "31 ngày", "30 hoặc 31 ngày"], "Tháng 2 là tháng ngắn nhất, có <b>28 hoặc 29</b> ngày.") : S("Tháng " + t + " có bao nhiêu ngày?", ngay[t], "Các tháng 4, 6, 9, 11 có 30 ngày. Các tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày.", { dv: "ngày" }); }),
    d("thu", 2, () => { const bd = ng(0, 6), n = ng(3, 28), t = T[(bd + n - 1) % 7]; return Ch("Ngày " + n + " của tháng này là thứ mấy?", t, tron(T.filter(x => x !== t)), "Tìm số " + n + " trong tờ lịch rồi nhìn lên đầu cột: <b>" + t + "</b>.", { hinh: lich(bd, mot([30, 31])) }); }),
    d("demthu", 2, () => { const bd = ng(0, 6), n = mot([30, 31]), k = ng(1, 6); let c = [], i; for (i = 1; i <= n; i++) if ((bd + i - 1) % 7 === k) c.push(i); return S("Tháng này có mấy ngày " + T[k].toLowerCase().replace(/(hai|ba|tư|năm|sáu|bảy)$/, x => x[0].toUpperCase() + x.slice(1)) + "?", c.length, "Đó là các ngày " + c.join(", ") + ": <b>" + c.length + "</b> ngày.", { hinh: lich(bd, n) }); }),
    d("tuansau", 2, () => { const n = ng(2, 21); return S("Thứ Hai tuần này là ngày " + n + ". Thứ Hai tuần sau là ngày mấy?", n + 7, "Một tuần có 7 ngày: " + n + " + 7 = <b>" + (n + 7) + "</b>."); }, true)
  ],
  cap: () => { const r = []; for (let h = 13; h < 24; h++) r.push([h + " giờ", h - 12 + " giờ " + BUOI(h), "g"]); for (let h = 1; h < 12; h++) r.push([h + ":30", h + " giờ rưỡi", "p"]); return r; }
});
}

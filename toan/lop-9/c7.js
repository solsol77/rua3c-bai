/* Lớp 9, chương VII: Tần số và tần số tương đối */
{
const { d, S, Ch, Gi, bangSo, cot, quat, bang, dung, ng, mot, tron, ti } = TOAN.D;
const bo = () => { const n = mot([20, 25, 40, 50]), v = [6, 7, 8, 9, 10], f = v.map(() => 1); let c = n - 5; while (c--) f[ng(0, 4)]++; return { n, v, f, h: bangSo([["Điểm"].concat(v), ["Tần số"].concat(f)]) }; };
const nhom = () => { const a = mot([150, 40, 0]), w = mot([5, 10]), n = mot([20, 25, 40, 50]), f = [1, 1, 1, 1]; let c = n - 4; while (c--) f[ng(0, 3)]++; const N = f.map((_, i) => "[" + (a + i * w) + "; " + (a + i * w + w) + ")"); return { a, w, n, f, N, h: bangSo([["Nhóm"].concat(N), ["Tần số"].concat(f)]) }; };
TOAN.chuong(7, {
  bai: ["Bảng tần số, biểu đồ tần số", "Tần số tương đối", "Tần số ghép nhóm"],
  the: [
    { b: 0, ten: "Tần số", ghi: "Số lần xuất hiện của một giá trị trong mẫu dữ liệu. Tổng các tần số bằng cỡ mẫu n." },
    { b: 1, ten: "Tần số tương đối", ghi: "$f = \\f{m}{n} * 100%$, với m là tần số của giá trị. Tổng các tần số tương đối bằng 100%.", vd: ["Giá trị xuất hiện 8 lần trong 40 lần: 8 : 40 = <b>20%</b>"] },
    { b: 1, ten: "Vẽ hình quạt tròn", ghi: "Tần số tương đối f% ứng với góc $f * 3,6°$." },
    { b: 2, ten: "Nhóm số liệu", ghi: "Nhóm [a; b) gồm các giá trị từ a đến <b>nhỏ hơn</b> b. Tần số của nhóm là số giá trị thuộc nhóm." }
  ],
  dang: [
    d("demts", 0, () => { const n = ng(12, 16), s = Array.from({ length: n }, () => ng(6, 10)), x = mot(s), k = s.filter(y => y === x).length; return S("Điểm kiểm tra: " + s.join("; ") + ". Tần số của điểm " + x + " là bao nhiêu?", k, "Đếm số lần xuất hiện của " + x + ": <b>" + k + "</b>."); }),
    d("comau", 0, () => { const b = bo(); return S("Bảng tần số điểm kiểm tra của một lớp. Lớp có bao nhiêu học sinh?", b.n, "Cộng các tần số: " + b.f.join(" + ") + " = <b>" + b.n + "</b>.", { hinh: b.h }); }),
    d("tbinh", 0, () => { const b = bo(), t = b.v.reduce((s, x, i) => s + x * b.f[i], 0); return S("Tính điểm trung bình của lớp theo bảng tần số", t / b.n, "(" + b.v.map((x, i) => x + " · " + b.f[i]).join(" + ") + ") : " + b.n + " = " + t + " : " + b.n + " = <b>" + ti(t / b.n) + "</b>.", { hinh: b.h }); }),
    d("trentu", 0, () => { const b = bo(), i = ng(1, 3), t = b.f.slice(i).reduce((x, y) => x + y); return S("Có bao nhiêu học sinh đạt từ " + b.v[i] + " điểm trở lên?", t, b.f.slice(i).join(" + ") + " = <b>" + t + "</b>.", { hinh: cot(b.v.map((x, j) => [String(x), b.f[j]])) }); }),
    d("tstd", 1, () => { const b = bo(), i = ng(0, 4); return S("Tần số tương đối của điểm " + b.v[i] + " là bao nhiêu phần trăm?", b.f[i] / b.n * 100, "Cỡ mẫu " + b.n + ". " + b.f[i] + " : " + b.n + " · 100% = <b>" + ti(b.f[i] / b.n * 100) + "%</b>.", { dv: "%", hinh: b.h }); }),
    d("nguoc", 1, () => { const n = mot([20, 40, 50, 200, 300]), k = mot([10, 15, 20, 25, 30, 35, 40].filter(x => n * x % 100 === 0)); return S("Khảo sát " + n + " người, tần số tương đối của lựa chọn “Rất hài lòng” là " + k + "%. Có bao nhiêu người chọn “Rất hài lòng”?", n * k / 100, n + " · " + k + "% = <b>" + n * k / 100 + "</b> (người).", { dv: "người" }); }),
    d("goc", 1, () => { const f = mot([5, 10, 15, 20, 25, 30, 35, 40, 45, 60]); return S("Tần số tương đối " + f + "% ứng với hình quạt có góc bao nhiêu độ?", f * 3.6, f + " · 3,6° = <b>" + ti(f * 3.6) + "°</b>.", { dv: "°" }); }),
    d("thieu", 1, () => { const a = ng(2, 7) * 5, b = ng(2, 6) * 5, c = ng(1, 4) * 5; return S("Bảng tần số tương đối có bốn giá trị, ba giá trị đầu là " + a + "%, " + b + "%, " + c + "%. Giá trị còn lại có tần số tương đối bao nhiêu phần trăm?", 100 - a - b - c, "Tổng bằng 100%: 100 − " + a + " − " + b + " − " + c + " = <b>" + (100 - a - b - c) + "</b> (%).", { dv: "%" }); }),
    d("thuocnhom", 2, () => { const h = nhom(), i = ng(0, 3), x = mot([h.a + i * h.w, h.a + i * h.w + ng(1, h.w - 1)]); return Ch("Giá trị " + x + " thuộc nhóm nào?", h.N[i], h.N.filter((_, j) => j !== i), "Nhóm [a; b) lấy a, không lấy b.", { hinh: h.h }); }),
    d("tsnhom", 2, () => { const h = nhom(), i = ng(0, 3); return S("Tần số tương đối của nhóm " + h.N[i] + " là bao nhiêu phần trăm?", h.f[i] / h.n * 100, "Cỡ mẫu " + h.n + ". " + h.f[i] + " : " + h.n + " · 100% = <b>" + ti(h.f[i] / h.n * 100) + "%</b>.", { dv: "%", hinh: h.h }); }),
    d("demnhom", 2, () => { const s = Array.from({ length: 10 }, () => ng(150, 169)), a = mot([150, 155, 160, 165]), k = s.filter(x => x >= a && x < a + 5).length; return S("Chiều cao (cm): " + s.join("; ") + ". Tần số của nhóm [" + a + "; " + (a + 5) + ") là bao nhiêu?", k, "Đếm các số từ " + a + " đến bé hơn " + (a + 5) + ": <b>" + k + "</b>."); }),
    dung("dsts", 1, [["Tổng các tần số tương đối bằng 100%.", true, "Vì tổng các tần số bằng cỡ mẫu."], ["Tần số tương đối có thể lớn hơn 100%.", false, "Tần số không lớn hơn cỡ mẫu."], ["Tổng các tần số bằng cỡ mẫu.", true, "Mỗi dữ liệu được đếm đúng một lần."], ["Giá trị 160 thuộc nhóm [155; 160).", false, "Nhóm này chỉ lấy đến nhỏ hơn 160."]])
  ],
  cap: () => { const r = []; [20, 25, 40, 50, 200].forEach(n => { for (let i = 0; i < 10; i++) { const m = ng(1, n / 2); r.push([ti(m / n * 100) + "%", "Tần số " + m + ", cỡ mẫu " + n, "t"]); } }); return r; }
});
}

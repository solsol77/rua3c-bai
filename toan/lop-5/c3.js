/* Lớp 5, chủ đề 3: Một số đơn vị đo diện tích */
{
const { d, S, Ch, Gi, doi, ssdv, bang, ng, mot, ti, tron6 } = TOAN.D;
const DT = [["ha", "m²", 10000, 40], ["km²", "ha", 100, 90], ["km²", "m²", 1000000, 9], ["m²", "dm²", 100, 90], ["dm²", "cm²", 100, 90], ["m²", "cm²", 10000, 40]];
TOAN.chuong(3, {
  bai: ["Héc-ta. Ki-lô-mét vuông", "Đổi đơn vị diện tích có số thập phân", "Bài toán"],
  the: [
    { b: 0, ten: "Héc-ta (ha)", ghi: "Dùng đo ruộng, vườn. 1 ha là diện tích hình vuông cạnh 100 m.", vd: ["1 ha = 10 000 m²"] },
    { b: 0, ten: "Ki-lô-mét vuông (km²)", ghi: "Dùng đo tỉnh, thành phố. 1 km² là diện tích hình vuông cạnh 1 km.", vd: ["1 km² = 100 ha = 1 000 000 m²"] },
    { b: 1, ten: "Hai chữ số cho mỗi bậc", ghi: "mm², cm², dm², m²: mỗi bậc hơn kém nhau 100 lần nên dấu phẩy chuyển 2 chữ số.", vd: ["3 m² 25 dm² = 3,25 m²", "0,7 ha = 7 000 m²"] }
  ],
  dang: [
    doi("doi", 0, DT.slice(0, 3)), doi("doi2", 0, DT.slice(3)), ssdv("ss", 0, [["ha", "m²", 10000, 9], ["km²", "ha", 100, 20]]),
    bang("chon", 0, [["Diện tích một thành phố khoảng bao nhiêu?", "3 000 km²", ["3 000 m²", "3 000 cm²", "3 ha"], "Thành phố rất rộng nên đo bằng km²."], ["Diện tích một phòng học khoảng bao nhiêu?", "50 m²", ["50 km²", "50 ha", "50 cm²"], "Phòng học khoảng 50 m²."], ["Diện tích một khu rừng khoảng bao nhiêu?", "200 ha", ["200 cm²", "200 dm²", "2 m²"], "Rừng thường đo bằng héc-ta."], ["Diện tích một trang vở khoảng bao nhiêu?", "400 cm²", ["400 m²", "400 ha", "4 km²"], "Trang vở khoảng 17 cm × 24 cm."], ["Đơn vị nào lớn nhất?", "km²", ["ha", "m²", "dm²"], "1 km² = 100 ha."]]),
    d("tp1", 1, () => { const [u, v, k] = mot(DT.filter(x => x[2] < 1e6)), x = mot([ng(1, 9) / 10, ng(11, 99) / 100, ng(11, 99) / 10]); return S(ti(x) + " " + u + " = ? " + v, tron6(x * k), "1 " + u + " = " + ti(k) + " " + v + " nên " + ti(x) + " " + u + " = <b>" + ti(x * k) + " " + v + "</b>.", { dv: v }); }),
    d("tp2", 1, () => { const [u, v, k] = mot(DT.filter(x => x[2] === 100)), a = ng(1, 30), b = ng(1, 99); return S(a + " " + u + " " + b + " " + v + " = ? " + u, tron6(a + b / 100), b + " " + v + " = " + ti(b / 100) + " " + u + ". Kết quả <b>" + ti(a + b / 100) + " " + u + "</b>.", { dv: u }); }),
    d("tp3", 1, () => { const x = ng(1, 95) * 100; return S(ti(x) + " m² = ? ha", x / 10000, "1 ha = 10 000 m² nên chia cho 10 000: <b>" + ti(x / 10000) + " ha</b>.", { dv: "ha" }); }),
    d("ruong", 2, () => { const a = ng(2, 9) * 100, b = ng(1, 5) * 100; return S("Khu đất hình chữ nhật dài " + a + " m, rộng " + b + " m. Diện tích bằng bao nhiêu héc-ta?", a * b / 10000, a + " × " + b + " = " + ti(a * b) + " (m²) = <b>" + ti(a * b / 10000) + "</b> (ha).", { dv: "ha" }); }),
    d("thoc", 2, () => { const h = ng(2, 9), n = ng(5, 8); return S("Cánh đồng rộng " + h + " ha, mỗi héc-ta thu được " + n + " tấn thóc. Cả cánh đồng thu được bao nhiêu tấn thóc?", h * n, n + " × " + h + " = <b>" + h * n + "</b> (tấn).", { dv: "tấn" }); }),
    d("thocm", 2, () => { const a = ng(4, 20) * 10, b = ng(3, 9) * 10, k = ng(5, 8) * 10; return S("Thửa ruộng dài " + a + " m, rộng " + b + " m. Cứ 100 m² thu được " + k + " kg thóc. Cả thửa ruộng thu được bao nhiêu ki-lô-gam thóc?", a * b / 100 * k, "Diện tích: " + ti(a * b) + " m², gấp 100 m² là " + ti(a * b / 100) + " lần. Thu được: " + k + " × " + ti(a * b / 100) + " = <b>" + ti(a * b / 100 * k) + "</b> (kg).", { dv: "kg" }); })
  ],
  cap: () => { const r = []; for (let n = 1; n < 10; n++) r.push([ti(n * 10000) + " m²", n + " ha", "a"], [n * 100 + " ha", n + " km²", "b"], [n * 1000 + " m²", "0," + n + " ha", "a"], [n * 10 + " ha", "0," + n + " km²", "b"]); return r.map(x => [x[0].replace(/^(\d)000 /, "$1\u00a0000 "), x[1], x[2]]); }
});
}

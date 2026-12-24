/* Lớp 3, chủ đề 5: Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ */
{
const { d, S, Ch, Gi, doi, doi2, ssdv, tinhdv, bang, ng, mot, svg, net, chuS, ti } = TOAN.D;
const nk = t => { const Y = v => 150 - v * 2.6; let r = '<rect x="34" y="8" width="20" height="150" rx="10" class="o1"/><rect x="40" y="' + Y(t) + '" width="8" height="' + (166 - Y(t)) + '" class="gachdo"/><circle cx="44" cy="168" r="14" class="gachdo"/>'; for (let v = 0; v <= 50; v += 5) r += net("M56 " + Y(v) + "h" + (v % 10 ? 6 : 11)) + (v % 10 ? "" : chuS(72, Y(v) + 5, v, "nho1", "start")); return svg(120, 186, r + chuS(92, 18, "°C", "nho1", "start"), "Nhiệt kế"); };
const V = [["mm", "độ dài"], ["g", "khối lượng"], ["ml", "dung tích"], ["°C", "nhiệt độ"]];
TOAN.chuong(5, {
  bai: ["Mi-li-mét", "Gam", "Mi-li-lít", "Nhiệt độ"],
  the: [
    { b: 0, ten: "Mi-li-mét (mm)", ghi: "Mỗi vạch nhỏ trên thước là 1 mm.", vd: ["1 cm = 10 mm", "1 m = 1 000 mm"] },
    { b: 1, ten: "Gam (g)", ghi: "Dùng để cân các vật nhẹ.", vd: ["1 kg = 1 000 g"] },
    { b: 2, ten: "Mi-li-lít (ml)", ghi: "Dùng để đo lượng nước ít, như lọ thuốc, hộp sữa.", vd: ["1 l = 1 000 ml"] },
    { b: 3, ten: "Độ C (°C)", ghi: "Nhiệt kế đo nhiệt độ. Người khỏe mạnh khoảng 37 °C. Nước đóng băng ở 0 °C, sôi ở 100 °C.", hinh: nk(30) }
  ],
  dang: [
    doi("doimm", 0, [["cm", "mm", 10, 30], ["dm", "mm", 100, 9]]), doi2("doi2mm", 0, [["cm", "mm", 10, 9]]), ssdv("ssmm", 0, [["cm", "mm", 10, 20], ["dm", "mm", 100, 9]]), tinhdv("tinhmm", 0, ["mm"], () => mot([[ng(20, 60), "+", ng(10, 40)], [ng(60, 99), "-", ng(10, 50)], [ng(5, 20), "*", ng(2, 4)]])),
    d("cang", 1, () => { const a = ng(1, 9) * 100, b = mot([1, 2, 3]) * 1000, k = Math.random() < .5; return k ? S(ti(b) + " g = ? kg", b / 1000, "1 000 g = 1 kg nên " + ti(b) + " g = <b>" + b / 1000 + " kg</b>.", { dv: "kg" }) : S("Một gói bột nặng " + a + " g. Cần thêm bao nhiêu gam nữa thì đủ 1 kg?", 1000 - a, "1 kg = 1 000 g. 1 000 − " + a + " = <b>" + (1000 - a) + "</b> (g).", { dv: "g" }); }),
    tinhdv("tinhg", 1, ["g"], () => { const a = ng(120, 500); return mot([[a, "+", ng(50, 400)], [a, "-", ng(20, 100)], [ng(30, 99), "*", ng(2, 5)], [ng(2, 9) * 40, "/", 4]]); }),
    bang("uoc", 1, [["Quả trứng gà nặng khoảng bao nhiêu?", "50 g", ["50 kg", "5 g", "5 kg"], "Quả trứng gà nặng khoảng 50 g."], ["Quả dưa hấu nặng khoảng bao nhiêu?", "3 kg", ["3 g", "30 g", "300 kg"], "Quả dưa hấu nặng vài ki-lô-gam."], ["Một hộp sữa nhỏ đựng khoảng bao nhiêu?", "180 ml", ["180 l", "18 l", "1 ml"], "Hộp sữa nhỏ thường đựng 110 ml hoặc 180 ml."], ["Một xô nước đựng khoảng bao nhiêu?", "10 l", ["10 ml", "100 ml", "1 ml"], "Xô nước đựng khoảng 10 lít."], ["Cục tẩy nặng khoảng bao nhiêu?", "20 g", ["20 kg", "2 kg", "900 g"], "Cục tẩy rất nhẹ, chỉ vài chục gam."], ["Con kiến dài khoảng bao nhiêu?", "5 mm", ["5 cm", "5 dm", "5 m"], "Con kiến chỉ dài vài mi-li-mét."], ["Bạn học sinh lớp 3 nặng khoảng bao nhiêu?", "28 kg", ["28 g", "280 g", "280 kg"], "Khoảng 25 đến 30 kg."], ["Thìa cà phê đựng khoảng bao nhiêu nước?", "5 ml", ["5 l", "50 l", "1 l"], "Một thìa cà phê khoảng 5 ml."]]),
    d("doiml", 2, () => { const a = ng(1, 9) * 100; return S("Bình 1 l đang có " + a + " ml nước. Cần đổ thêm bao nhiêu mi-li-lít nữa thì đầy?", 1000 - a, "1 l = 1 000 ml. 1 000 − " + a + " = <b>" + (1000 - a) + "</b> (ml).", { dv: "ml" }); }),
    tinhdv("tinhml", 2, ["ml"], () => { const a = ng(120, 500); return mot([[a, "+", ng(50, 400)], [a, "-", ng(20, 100)], [ng(30, 99), "*", ng(2, 5)]]); }),
    ssdv("ssml", 2, [["l", "ml", 1000, 5], ["kg", "g", 1000, 5]]),
    d("nhietke", 3, () => { const t = ng(2, 9) * 5; return S("Nhiệt kế chỉ bao nhiêu độ C?", t, "Mỗi vạch là 5 °C. Cột đỏ dừng ở <b>" + t + " °C</b>.", { dv: "°C", hinh: nk(t) }); }),
    d("hon", 3, () => { const a = ng(18, 30), k = ng(3, 9), x = Math.random() < .5; return S("Buổi sáng " + a + " °C. Buổi trưa " + (x ? "tăng" : "tăng") + " thêm " + k + " °C. Hỏi buổi trưa bao nhiêu độ C?", a + k, a + " + " + k + " = <b>" + (a + k) + "</b> (°C).", { dv: "°C" }); }),
    bang("nhietdo", 3, [["Nhiệt độ cơ thể người khỏe mạnh khoảng bao nhiêu?", "37 °C", ["27 °C", "47 °C", "100 °C"], "Người khỏe mạnh khoảng 37 °C."], ["Nước sôi ở bao nhiêu độ C?", "100 °C", ["0 °C", "37 °C", "50 °C"], "Nước sôi ở 100 °C."], ["Nước đóng băng ở bao nhiêu độ C?", "0 °C", ["100 °C", "37 °C", "20 °C"], "Nước đóng băng ở 0 °C."], ["Ngày hè nắng nóng nhiệt độ khoảng bao nhiêu?", "38 °C", ["8 °C", "80 °C", "0 °C"], "Ngày nắng nóng thường trên 35 °C."]])
  ],
  cap: () => { const r = []; for (let n = 1; n < 10; n++) r.push([n * 10 + " mm", n + " cm", "a"], [n * 100 + " mm", n + " dm", "a"], [1000 - n * 100 + " g", "1 kg bớt " + n * 100 + " g", "b"], [1000 - n * 100 + " ml", "1 l bớt " + n * 100 + " ml", "c"]); return r; }
});
}

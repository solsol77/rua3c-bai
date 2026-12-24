/* Lớp 4, chủ đề 4: Một số đơn vị đo đại lượng */
{
const { d, S, Ch, Gi, doi, doi2, ssdv, tinhdv, bang, ng, mot, ti } = TOAN.D;
const LM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const KL = [["yến", "kg", 10, 50], ["tạ", "kg", 100, 30], ["tấn", "kg", 1000, 9], ["tạ", "yến", 10, 40], ["tấn", "tạ", 10, 40]], DT = [["dm²", "cm²", 100, 50], ["m²", "dm²", 100, 50], ["cm²", "mm²", 100, 50], ["m²", "cm²", 10000, 9]], TG = [["phút", "giây", 60, 9], ["giờ", "phút", 60, 9], ["thế kỉ", "năm", 100, 20]];
const pt = () => { const a = ng(12, 60); return mot([[a, "+", ng(5, 40)], [a + ng(30, 50), "-", ng(5, 40)], [a, "*", ng(2, 5)], [a * 4, "/", 4]]); };
TOAN.chuong(4, {
  bai: ["Yến, tạ, tấn", "Đề-xi-mét vuông, mét vuông, mi-li-mét vuông", "Giây, thế kỉ"],
  the: [
    { b: 0, ten: "Yến, tạ, tấn", ghi: "Mỗi đơn vị gấp 10 lần đơn vị liền sau.", vd: ["1 yến = 10 kg", "1 tạ = 10 yến = 100 kg", "1 tấn = 10 tạ = 1 000 kg"] },
    { b: 1, ten: "Đơn vị đo diện tích", ghi: "Hai đơn vị liền nhau gấp kém nhau <b>100</b> lần (không phải 10).", vd: ["1 m² = 100 dm² = 10 000 cm²", "1 dm² = 100 cm²", "1 cm² = 100 mm²"] },
    { b: 2, ten: "Giây, thế kỉ", ghi: "1 phút = 60 giây. 1 thế kỉ = 100 năm. Từ năm 2001 đến năm 2100 là thế kỉ XXI.", vd: ["Năm 1010: thế kỉ XI", "Năm 1900: thế kỉ XIX"] }
  ],
  dang: [
    doi("doikl", 0, KL), doi2("doi2kl", 0, KL), ssdv("sskl", 0, KL), tinhdv("tinhkl", 0, ["tấn", "tạ", "yến"], pt),
    bang("uockl", 0, [["Con voi nặng khoảng bao nhiêu?", "5 tấn", ["5 yến", "5 kg", "5 tạ"], "Voi trưởng thành nặng vài tấn."], ["Con bò nặng khoảng bao nhiêu?", "3 tạ", ["3 tấn", "3 kg", "3 yến"], "Con bò nặng khoảng vài tạ."], ["Con gà nặng khoảng bao nhiêu?", "2 kg", ["2 yến", "2 tạ", "2 g"], "Con gà nặng khoảng 2 kg."], ["Bao gạo to nặng khoảng bao nhiêu?", "5 yến", ["5 tấn", "5 g", "50 tạ"], "Bao gạo to nặng 50 kg = 5 yến."]]),
    d("vankl", 0, () => { const a = ng(2, 9), b = ng(5, 40) * 10; return S("Xe thứ nhất chở " + a + " tấn hàng, xe thứ hai chở ít hơn " + b + " kg. Hỏi xe thứ hai chở bao nhiêu ki-lô-gam?", a * 1000 - b, a + " tấn = " + ti(a * 1000) + " kg. " + ti(a * 1000) + " − " + b + " = <b>" + ti(a * 1000 - b) + "</b> (kg).", { dv: "kg" }); }),
    doi("doidt", 1, DT), doi2("doi2dt", 1, DT.slice(0, 3)), ssdv("ssdt", 1, DT.slice(0, 3)), tinhdv("tinhdt", 1, ["dm²", "m²", "mm²"], pt),
    d("nenha", 1, () => { const c = mot([2, 3, 4, 5]), n = ng(20, 90) * 10; return S("Dùng " + n + " viên gạch vuông cạnh " + c + " dm lát vừa kín nền phòng. Nền phòng rộng bao nhiêu đề-xi-mét vuông?", c * c * n, "Mỗi viên: " + c + " × " + c + " = " + c * c + " (dm²). Cả nền: " + c * c + " × " + n + " = <b>" + ti(c * c * n) + "</b> (dm²).", { dv: "dm²" }); }, true),
    doi("doitg", 2, TG), doi2("doi2tg", 2, TG.slice(0, 2)),
    d("theki", 2, () => { const n = mot([ng(901, 2050), ng(9, 20) * 100, ng(9, 20) * 100 + 1]), t = Math.ceil(n / 100); return Ch("Năm " + n + " thuộc thế kỉ nào?", LM[t], [t - 1, t < 21 ? t + 1 : t - 2, t - 2 > 0 ? t - 3 : t].map(x => LM[x]), n % 100 ? "Bỏ hai chữ số cuối được " + Math.floor(n / 100) + ", cộng 1 là thế kỉ <b>" + LM[t] + "</b>." : "Năm tròn trăm là năm cuối của thế kỉ " + n / 100 + ": <b>" + LM[t] + "</b>."); }),
    d("chay", 2, () => { const a = ng(1, 3), b = ng(5, 50), k = ng(3, 20), x = a * 60 + b; return S("Bạn thứ nhất chạy hết " + a + " phút " + b + " giây, bạn thứ hai chạy nhanh hơn " + k + " giây. Hỏi bạn thứ hai chạy hết bao nhiêu giây?", x - k, a + " phút " + b + " giây = " + x + " giây. Nhanh hơn là mất ít thời gian hơn: " + x + " − " + k + " = <b>" + (x - k) + "</b> (giây).", { dv: "giây" }); })
  ],
  cap: () => { const r = []; for (let n = 1; n < 10; n++) r.push([n * 10 + " kg", n + " yến", "k"], [n * 100 + " kg", n + " tạ", "k"], [ti(n * 1000) + " kg", n + " tấn", "k"], [n * 100 + " cm²", n + " dm²", "d"], [n * 60 + " giây", n + " phút", "t"]); return r; }
});
}

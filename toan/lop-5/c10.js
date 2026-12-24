/* Lớp 5, chủ đề 10: Số đo thời gian. Vận tốc, quãng đường, thời gian */
{
const { d, S, Ch, doi, doi2, ssdv, ng, mot, ti, tron6, ps } = TOAN.D;
const T = x => ti(tron6(x)), gp = m => Math.floor(m / 60) + " giờ" + (m % 60 ? " " + m % 60 + " phút" : ""), hg = m => { const r = []; if (m >= 60) r.push(Math.floor(m / 60) + " giờ"); if (m % 60) r.push(m % 60 + " phút"); return r.join(" ") || "0 phút"; };
const PT = [["Người đi bộ", 4, 6, "km"], ["Xe đạp", 10, 18, "km"], ["Xe máy", 30, 50, "km"], ["Ô tô", 45, 80, "km"]], chon = () => { const p = mot(PT); return [p[0], ng(p[1], p[2])]; }, gioTP = () => mot([.5, 1.5, 2, 2.5, 3, 4, 1.2, .4]);
TOAN.chuong(10, {
  bai: ["Đổi số đo thời gian", "Cộng, trừ, nhân, chia số đo thời gian", "Vận tốc", "Quãng đường, thời gian"],
  the: [
    { b: 0, ten: "Đổi ra số thập phân", ghi: "1 giờ = 60 phút nên 1,5 giờ là 90 phút, <b>không phải</b> 1 giờ 50 phút.", vd: ["15 phút = 0,25 giờ; 30 phút = 0,5 giờ; 45 phút = 0,75 giờ", "6 phút = 0,1 giờ"] },
    { b: 1, ten: "Cộng, trừ số đo thời gian", ghi: "Tính theo từng đơn vị. Đủ 60 phút thì đổi 1 giờ; thiếu thì mượn 1 giờ = 60 phút.", vd: ["2 giờ 45 phút + 1 giờ 30 phút = 3 giờ 75 phút = <b>4 giờ 15 phút</b>"] },
    { b: 2, ten: "Vận tốc", ghi: "Vận tốc = quãng đường : thời gian. Đơn vị km/giờ, m/phút, m/giây.", vd: ["Đi 120 km trong 3 giờ: 120 : 3 = <b>40</b> (km/giờ)"] },
    { b: 3, ten: "Ba công thức", ghi: "$v = \\f{s}{t}$ &nbsp; $s = v * t$ &nbsp; $t = \\f{s}{v}$. Nhớ đổi thời gian cho hợp đơn vị vận tốc." }
  ],
  dang: [
    doi("doi", 0, [["giờ", "phút", 60, 9], ["phút", "giây", 60, 9], ["ngày", "giờ", 24, 5], ["năm", "tháng", 12, 8]]), doi2("doi2", 0, [["giờ", "phút", 60, 5], ["phút", "giây", 60, 5]]),
    d("tp", 0, () => { const x = mot([.1, .2, .25, .3, .4, .5, .6, .75, .8, 1.5, 1.2, 2.5, 1.25, 1.75]), k = Math.random() < .5; return k ? S(T(x) + " giờ = ? phút", x * 60, T(x) + " × 60 = <b>" + T(x * 60) + "</b> (phút).", { dv: "phút" }) : S(T(x * 60) + " phút = ? giờ", x, T(x * 60) + " : 60 = <b>" + T(x) + "</b> (giờ).", { dv: "giờ" }); }),
    d("cong", 1, () => { const a = ng(61, 300), b = ng(61, 240), r = a + b; return Ch(hg(a) + " + " + hg(b) + " = ?", hg(r), [hg(r + 60), hg(Math.abs(r - 60)), hg(r + 10), hg(r + 40)], "Cộng phút với phút, giờ với giờ. " + (a % 60 + b % 60 > 59 ? a % 60 + b % 60 + " phút = 1 giờ" + (r % 60 ? " " + r % 60 + " phút" : "") + ". " : "") + "Kết quả <b>" + hg(r) + "</b>."); }),
    d("tru", 1, () => { const b = ng(61, 200), a = b + ng(20, 200), r = a - b; return Ch(hg(a) + " − " + hg(b) + " = ?", hg(r), [hg(r + 60), hg(r + 40), hg(r + 10), hg(r + 20)], (a % 60 < b % 60 ? "Phút không đủ trừ thì đổi 1 giờ thành 60 phút. " : "Trừ từng đơn vị. ") + "Kết quả <b>" + hg(r) + "</b>."); }),
    d("nhanchia", 1, () => { const a = ng(65, 170), k = ng(2, 4), n = Math.random() < .5, r = n ? a * k : a, x = n ? a : a * k; return Ch(n ? hg(x) + " × " + k + " = ?" : "(" + hg(x) + ") : " + k + " = ?", hg(r), [hg(r + 60), hg(r + 10), hg(r + 20), hg(r + 30)], n ? "Nhân từng đơn vị rồi đổi phút ra giờ: <b>" + hg(r) + "</b>." : "Chia số giờ trước, phần dư đổi ra phút rồi chia tiếp: <b>" + hg(r) + "</b>."); }),
    d("baolau", 1, () => { const a = ng(80, 180) * 5, k = ng(5, 40) * 5; return S("Xe đi từ " + gp(a) + ", đến nơi lúc " + gp(a + k) + ". Xe đi hết bao nhiêu phút?", k, "Lấy giờ đến trừ giờ đi: " + hg(k) + " = <b>" + k + "</b> (phút).", { dv: "phút" }); }),
    d("vantoc", 2, () => { const [x, v] = chon(), t = gioTP(); return S(x + " đi " + T(v * t) + " km trong " + T(t) + " giờ. Vận tốc là bao nhiêu ki-lô-mét trên giờ?", v, T(v * t) + " : " + T(t) + " = <b>" + v + "</b> (km/giờ).", { dv: "km/giờ" }); }),
    d("vtphut", 2, () => { const v = ng(3, 9), t = ng(8, 40); return S("Bạn An chạy " + v * t + " m trong " + t + " giây. Vận tốc chạy là bao nhiêu mét trên giây?", v, v * t + " : " + t + " = <b>" + v + "</b> (m/giây).", { dv: "m/giây" }); }),
    d("vtdoi", 2, () => { const [x, v] = chon(), p = mot([30, 15, 45, 20, 90].filter(p => v * p % 60 === 0).concat(60)); return S(x + " đi " + v * p / 60 + " km hết " + hg(p) + ". Vận tốc là bao nhiêu ki-lô-mét trên giờ?", v, hg(p) + " = " + (p % 6 ? ps(p / 15, 4) : p === 20 ? "$\\f{1}{3}$" : T(p / 60)) + " giờ. " + v * p / 60 + " : thời gian = <b>" + v + "</b> (km/giờ).", { dv: "km/giờ" }); }, true),
    d("quangduong", 3, () => { const [x, v] = chon(), t = gioTP(); return S(x + " đi với vận tốc " + v + " km/giờ trong " + T(t) + " giờ. Quãng đường đi được là bao nhiêu ki-lô-mét?", tron6(v * t), v + " × " + T(t) + " = <b>" + T(v * t) + "</b> (km).", { dv: "km" }); }),
    d("thoigian", 3, () => { const [x, v] = chon(), t = gioTP(); return S(x + " đi quãng đường " + T(v * t) + " km với vận tốc " + v + " km/giờ. Hỏi đi hết mấy giờ?", t, T(v * t) + " : " + v + " = <b>" + T(t) + "</b> (giờ).", { dv: "giờ" }); }),
    d("gapnhau", 3, () => { const a = ng(30, 50), b = ng(10, 25), t = ng(2, 4); return S("Hai xe đi ngược chiều nhau từ hai đầu quãng đường " + (a + b) * t + " km, vận tốc " + a + " km/giờ và " + b + " km/giờ, cùng khởi hành. Sau mấy giờ thì gặp nhau?", t, "Mỗi giờ hai xe đi được " + a + " + " + b + " = " + (a + b) + " (km). " + (a + b) * t + " : " + (a + b) + " = <b>" + t + "</b> (giờ).", { dv: "giờ" }); }, true)
  ],
  cap: () => { const r = []; [.1, .2, .25, .3, .4, .5, .6, .7, .75, .8, .9, 1.5, 1.25, 1.2, 2.5].forEach(x => r.push([T(x * 60) + " phút", T(x) + " giờ", "p"])); for (let i = 0; i < 25; i++) { const v = ng(3, 60), t = ng(2, 5); r.push([v + " km/giờ", v * t + " km trong " + t + " giờ", "v"], [v * t + " km", v + " km/giờ trong " + t + " giờ", "s"]); } return r; }
});
}

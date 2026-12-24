/* Lớp 2, chủ đề 1: Ôn tập và bổ sung */
{
const { d, S, Ch, tinh, ss, xep, cap, ng, mot, tron, pt, trucSo, soDo, hai, DO, gtinh } = TOAN.D;
const kn = (r, t) => { const a = ng(1, 8), b = ng(1, 9 - a), x = ng(0, 9), y = ng(0, 9 - x), m = a * 10 + x, n = b * 10 + y; return Math.random() < .5 ? [m, "+", n] : [m + n, "-", n]; };
TOAN.chuong(1, {
  bai: ["Các số đến 100", "Số hạng, tổng; số bị trừ, số trừ, hiệu", "Hơn, kém nhau bao nhiêu", "Cộng, trừ không nhớ"],
  the: [
    { b: 0, ten: "Số liền trước, số liền sau", ghi: "Bớt 1 được số liền trước, thêm 1 được số liền sau.", vd: ["Số liền trước của 40 là <b>39</b>, số liền sau là <b>41</b>."] },
    { b: 1, ten: "Tên gọi trong phép cộng", ghi: "Trong 23 + 15 = 38 thì 23 và 15 là <b>số hạng</b>, 38 là <b>tổng</b>." },
    { b: 1, ten: "Tên gọi trong phép trừ", ghi: "Trong 38 − 15 = 23 thì 38 là <b>số bị trừ</b>, 15 là <b>số trừ</b>, 23 là <b>hiệu</b>." },
    { b: 2, ten: "Hơn, kém nhau", ghi: "Muốn biết hai số hơn kém nhau bao nhiêu, lấy số lớn trừ số bé.", vd: ["9 hơn 6 là 9 − 6 = <b>3</b>"] },
    { b: 3, ten: "Đặt tính", ghi: "Đơn vị thẳng cột đơn vị, chục thẳng cột chục. Tính từ phải sang trái." }
  ],
  dang: [
    d("lien", 0, () => { const n = ng(10, 99), s = Math.random() < .5; return S("Số liền " + (s ? "sau" : "trước") + " của " + n + " là số nào?", s ? n + 1 : n - 1, s ? "Thêm 1: " + n + " + 1 = <b>" + (n + 1) + "</b>." : "Bớt 1: " + n + " − 1 = <b>" + (n - 1) + "</b>."); }),
    d("tia", 0, () => { const a = ng(1, 8) * 10, k = ng(1, 9); return S("Điểm A chỉ số nào trên tia số?", a + k, "Mỗi vạch là 1 đơn vị. Từ " + a + " đếm thêm " + k + " vạch: <b>" + (a + k) + "</b>.", { hinh: trucSo(a, a + 10, [a, a + 5, a + 10].filter(x => x !== a + k), { [a + k]: "A" }) }); }),
    ss("ss", 0, () => { const a = ng(10, 100), b = mot([ng(10, 100), Math.max(10, Math.min(100, a + ng(-6, 6)))]); return [String(a), a, String(b), b]; }),
    xep("xep", 0, () => ng(10, 99)),
    d("tach", 0, () => { const c = ng(1, 9), v = ng(1, 9); return S(c * 10 + v + " = " + c * 10 + " + ?", v, c * 10 + v + " gồm " + c + " chục và " + v + " đơn vị."); }),
    d("ten", 1, () => { const a = ng(11, 50), b = ng(11, 40), c = Math.random() < .5, x = mot(c ? [["tổng", a + b], ["số hạng", a]] : [["số bị trừ", a + b], ["số trừ", b], ["hiệu", a]]), t = c ? pt(a, "+", b) + " = " + (a + b) : pt(a + b, "-", b) + " = " + a, D = c ? ["Số hạng", "Tổng", "Hiệu", "Số trừ"] : ["Số bị trừ", "Số trừ", "Hiệu", "Tổng"], hoa = x[0][0].toUpperCase() + x[0].slice(1); return Ch("Trong phép tính " + t + ", số " + x[1] + " gọi là gì?", hoa, D.filter(y => y !== hoa), c ? "Hai số cộng với nhau là số hạng, kết quả là tổng." : "Số đứng đầu là số bị trừ, số đứng sau dấu trừ là số trừ, kết quả là hiệu."); }),
    d("tinhten", 1, () => { const [a, o, b] = kn(); return S(o === "+" ? "Hai số hạng là " + a + " và " + b + ". Tổng là bao nhiêu?" : "Số bị trừ là " + a + ", số trừ là " + b + ". Hiệu là bao nhiêu?", o === "+" ? a + b : a - b, gtinh(a, o, b)); }),
    d("honkem", 2, () => { const b = ng(3, 9), k = ng(2, 8), a = b + k, v = mot(DO), [x, y] = hai(), m = Math.random() < .5; return S(x + " có " + a + " " + v + ", " + y + " có " + b + " " + v + ". Hỏi " + (m ? x + " hơn " + y : y + " kém " + x) + " mấy " + v + "?", k, "Lấy số lớn trừ số bé: " + pt(a, "-", b) + " = <b>" + k + "</b>.", { dv: v }); }),
    d("honso", 2, () => { const a = ng(20, 60), k = ng(2, 9); return S((Math.random() < .5 ? a + k + " hơn " + a : a + " kém " + (a + k)) + " bao nhiêu đơn vị?", k, "Lấy số lớn trừ số bé: " + pt(a + k, "-", a) + " = <b>" + k + "</b>."); }),
    tinh("tinh", 3, kn),
    d("van", 3, () => { const [a, o, b] = kn(), v = mot(DO), [x] = hai(); return S(x + " có " + a + " " + v + ", " + x + (o === "+" ? " được cho thêm " : " cho bạn ") + b + " " + v + (o === "+" ? ". Hỏi có tất cả bao nhiêu " : ". Hỏi còn lại bao nhiêu ") + v + "?", o === "+" ? a + b : a - b, gtinh(a, o, b), { dv: v }); }),
    d("lonhat", 3, () => { const a = ng(1, 8) * 10 + 9; return S("Tổng của số lớn nhất có một chữ số và " + (a - 9) + " là bao nhiêu?", a, "Số lớn nhất có một chữ số là 9. 9 + " + (a - 9) + " = <b>" + a + "</b>."); }, true)
  ],
  cap: () => cap(Array.from({ length: 50 }, kn))
});
}

/* Lớp 2, chủ đề 3: Làm quen với khối lượng, dung tích */
{
const { d, S, Ch, Gi, ss, ng, mot, tron, svg, chuS, net, hai, pt } = TOAN.D;
/* cân hai đĩa: l > 0 là bên trái nặng hơn */
const can = (a, b, l) => { const dia = (x, y, t) => net("M" + x + " " + y + "L" + (x - 32) + " " + (y + 30) + "M" + x + " " + y + "L" + (x + 32) + " " + (y + 30)) + '<path d="M' + (x - 38) + " " + (y + 30) + 'h76a38 13 0 0 1-76 0z" class="c2"/>' + chuS(x, y + 62, t, "ten1"), y1 = 30 + l * 12, y2 = 30 - l * 12; return svg(260, 126, net("M130 118V30M100 118H160M55 " + y1 + "L205 " + y2) + dia(55, y1, a) + dia(205, y2, b) + '<circle cx="130" cy="30" r="5" class="dd"/>', "Cân hai đĩa"); };
const coc = (n, t) => { let r = ""; for (let i = 0; i < n; i++) { const x = 8 + (i % 6) * 42, y = 6 + Math.floor(i / 6) * 58; r += '<rect x="' + x + '" y="' + (y + 10) + '" width="28" height="36" rx="5" class="c2"/>' + chuS(x + 14, y + 34, t, "qc"); } return svg(260, Math.ceil(n / 6) * 58 + 4, r, n + " ca, mỗi ca " + t); };
const VAT = [["con gà", "con bò", "Con bò"], ["quyển vở", "cái bàn", "Cái bàn"], ["quả bóng bay", "quả dưa hấu", "Quả dưa hấu"], ["chiếc lá", "viên gạch", "Viên gạch"], ["con mèo", "con voi", "Con voi"], ["quả chanh", "quả mít", "Quả mít"]], hoa = s => s[0].toUpperCase() + s.slice(1);
const DV = { kg: ["bao gạo", "quả dưa", "con lợn", "thùng táo", "túi khoai"], l: ["can nước", "thùng dầu", "xô nước", "bình sữa"] };
const hai2 = u => { const v = tron(DV[u]); return v; };
TOAN.chuong(3, {
  bai: ["Nặng hơn, nhẹ hơn", "Ki-lô-gam", "Lít"],
  the: [
    { b: 0, ten: "Nhìn cân", ghi: "Bên nào <b>chìm xuống</b> thì bên đó nặng hơn. Cân thăng bằng thì hai bên nặng bằng nhau.", hinh: can("A", "B", 1), vd: ["A nặng hơn B."] },
    { b: 1, ten: "Ki-lô-gam", ghi: "Ki-lô-gam là đơn vị đo cân nặng, viết tắt là <b>kg</b>.", vd: ["12 kg + 5 kg = 17 kg"] },
    { b: 2, ten: "Lít", ghi: "Lít là đơn vị đo sức chứa, viết tắt là <b>l</b>. Dùng để đo nước, dầu, sữa…", vd: ["9 l − 4 l = 5 l"] }
  ],
  dang: [
    d("can", 0, () => { const l = mot([1, -1, 0]); return Gi("Nhìn cân, câu nào đúng?", ["A nặng hơn B", "A nhẹ hơn B", "A nặng bằng B"], ["A nặng bằng B", "A nặng hơn B", "A nhẹ hơn B"][l === 0 ? 0 : l === 1 ? 1 : 2], l ? "Bên chìm xuống là bên nặng hơn: <b>" + (l > 0 ? "A" : "B") + "</b>." : "Cân thăng bằng nên hai bên nặng bằng nhau.", { hinh: can("A", "B", l) }); }),
    d("vat", 0, () => { const v = mot(VAT), n = Math.random() < .5; return Ch("Bên nào " + (n ? "nặng" : "nhẹ") + " hơn: " + v[0] + " hay " + v[1] + "?", n ? v[2] : hoa(v[0]), [n ? hoa(v[0]) : v[2]], hoa(v[1]) + " nặng hơn " + v[0] + "."); }),
    d("canqua", 0, () => { const a = ng(2, 9); return S("Cân thăng bằng. Quả dưa nặng bằng mấy quả táo?", a, "Cân thăng bằng nên quả dưa nặng bằng <b>" + a + "</b> quả táo.", { hinh: can("1 quả dưa", a + " quả táo", 0) }); }),
    d("cankg", 1, () => { const a = ng(1, 5), b = mot([1, 2, 5, 10]); return S("Cân thăng bằng. Túi gạo nặng bao nhiêu ki-lô-gam?", a + b, a + " kg + " + b + " kg = <b>" + (a + b) + " kg</b>.", { dv: "kg", hinh: can("túi gạo", a + " kg + " + b + " kg", 0) }); }),
    d("tinhkg", 1, () => { const a = ng(5, 40), b = ng(2, 9), c = Math.random() < .5; return S(c ? a + " kg + " + b + " kg = ? kg" : a + b + " kg − " + b + " kg = ? kg", c ? a + b : a, "Tính như số bình thường, viết thêm kg vào kết quả.", { dv: "kg" }); }),
    d("vankg", 1, () => { const [x, y] = hai2("kg"), a = ng(20, 50), k = ng(3, 9), h = Math.random() < .5; return S(hoa(x) + " nặng " + a + " kg. " + hoa(y) + (h ? " nặng hơn " : " nhẹ hơn ") + x + " " + k + " kg. Hỏi " + y + " nặng bao nhiêu ki-lô-gam?", h ? a + k : a - k, (h ? "Nặng hơn thì cộng: " : "Nhẹ hơn thì trừ: ") + pt(a, h ? "+" : "-", k) + " = <b>" + (h ? a + k : a - k) + "</b> (kg).", { dv: "kg" }); }),
    d("ca", 2, () => { const n = ng(3, 12); return S("Rót đầy các ca từ bình nước thì vừa hết. Bình có bao nhiêu lít nước?", n, "Có " + n + " ca, mỗi ca 1 l: bình có <b>" + n + " l</b>.", { dv: "l", hinh: coc(n, "1 l") }); }),
    d("tinhl", 2, () => { const a = ng(5, 40), b = ng(2, 9), c = Math.random() < .5; return S(c ? a + " l + " + b + " l = ? l" : a + b + " l − " + b + " l = ? l", c ? a + b : a, "Tính như số bình thường, viết thêm l vào kết quả.", { dv: "l" }); }),
    d("vanl", 2, () => { const [x] = hai2("l"), a = ng(15, 40), k = ng(3, 9), h = Math.random() < .5; return S(hoa(x) + " có " + a + " l. " + (h ? "Đổ thêm vào " : "Lấy ra ") + k + " l. Hỏi " + x + (h ? " có tất cả" : " còn lại") + " bao nhiêu lít?", h ? a + k : a - k, pt(a, h ? "+" : "-", k) + " = <b>" + (h ? a + k : a - k) + "</b> (l).", { dv: "l" }); }),
    d("donvi", 2, () => { const v = mot([["cân nặng của em bé", "kg"], ["lượng nước trong bể cá", "l"], ["cân nặng của bao gạo", "kg"], ["lượng xăng trong bình xe", "l"], ["lượng sữa trong can", "l"], ["cân nặng của con lợn", "kg"], ["chiều dài cái bút", "cm"], ["chiều dài quyển vở", "cm"]]); return Gi("Để đo " + v[0] + ", em dùng đơn vị nào?", ["kg", "l", "cm"], v[1], "kg đo cân nặng, l đo sức chứa, cm đo độ dài."); }),
    d("dong", 2, () => { const a = mot([[3, 5], [2, 5], [3, 7], [4, 9], [2, 7]]); return S("Có can " + a[0] + " l và can " + a[1] + " l. Đổ đầy can " + a[1] + " l rồi rót sang cho đầy can " + a[0] + " l. Can lớn còn mấy lít?", a[1] - a[0], a[1] + " − " + a[0] + " = <b>" + (a[1] - a[0]) + "</b> (l).", { dv: "l" }); }, true)
  ],
  cap: () => Array.from({ length: 50 }, () => { const u = mot(["kg", "l"]), a = ng(2, 30), b = ng(2, 9); return Math.random() < .5 ? [a + b + " " + u, a + " " + u + " + " + b + " " + u, u] : [a + " " + u, a + b + " " + u + " − " + b + " " + u, u]; })
});
}

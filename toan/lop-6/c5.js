/* Lớp 6, chương V: Tính đối xứng của hình phẳng trong tự nhiên */
{
const { d, S, Ch, Gi, bang, dung, svg, ng, mot, tron, chuS } = TOAN.D;
const da = (n, r, q) => Array.from({ length: n }, (_, i) => { const a = (q || 0) + i * 2 * Math.PI / n - Math.PI / 2; return (80 + r * Math.cos(a)).toFixed(1) + " " + (76 + r * Math.sin(a)).toFixed(1); }).join("L");
const D = p => '<path d="M' + p + 'Z" class="c1"/>', H = {
  "Hình vuông": [D(da(4, 72, Math.PI / 4)), 4, true], "Hình chữ nhật": [D("10 36L150 36L150 116L10 116"), 2, true], "Hình thoi": [D("80 12L145 76L80 140L15 76"), 2, true], "Tam giác đều": [D(da(3, 72)), 3, false], "Tam giác cân": [D("80 10L125 135L35 135"), 1, false], "Hình bình hành": [D("50 36L150 36L110 116L10 116"), 0, true], "Hình thang cân": [D("50 36L110 36L148 116L12 116"), 1, false], "Lục giác đều": [D(da(6, 70)), 6, true], "Ngũ giác đều": [D(da(5, 70)), 5, false], "Hình thoi dẹt": null
}; delete H["Hình thoi dẹt"];
const TEN = Object.keys(H), h = k => svg(160, 152, H[k][0], k);
const CH = { truc: "ABCDEHIKMOTUVWXY", khongTruc: "FGJLNPQRSZ", tam: "HINOSXZ", khongTam: "ABCDEFGJKLMPQRTUVWY" }, chu = c => svg(110, 110, '<text x="55" y="90" text-anchor="middle" style="font:800 96px Arial,sans-serif;fill:#4a90e2">' + c + "</text>", "Chữ cái in hoa");
TOAN.chuong(5, {
  bai: ["Hình có trục đối xứng", "Hình có tâm đối xứng"],
  the: [
    { b: 0, ten: "Trục đối xứng", ghi: "Gấp hình theo một đường thẳng mà hai nửa chồng khít lên nhau thì đường thẳng đó là trục đối xứng.", vd: ["Hình tròn có vô số trục (mọi đường thẳng qua tâm)", "Hình vuông có 4 trục, chữ nhật 2, thoi 2, tam giác đều 3, lục giác đều 6"] },
    { b: 0, ten: "Hình bình hành", ghi: "Hình bình hành (không phải chữ nhật, thoi) <b>không có</b> trục đối xứng.", hinh: h("Hình bình hành") },
    { b: 1, ten: "Tâm đối xứng", ghi: "Quay hình <b>nửa vòng</b> quanh một điểm mà hình trùng với chính nó thì điểm đó là tâm đối xứng.", vd: ["Có tâm: đường tròn, vuông, chữ nhật, thoi, bình hành, lục giác đều", "Không có tâm: tam giác đều, thang cân, ngũ giác đều"] }
  ],
  dang: [
    d("sotruc", 0, () => { const k = mot(TEN); return S(k + " có bao nhiêu trục đối xứng?", H[k][1], H[k][1] ? "Có <b>" + H[k][1] + "</b> đường gấp làm hai nửa chồng khít." : "Không gấp cách nào cho hai nửa chồng khít: <b>0</b> trục.", { hinh: h(k) }); }),
    d("chutruc", 0, () => { const c = Math.random() < .5, x = mot((c ? CH.truc : CH.khongTruc).split("")); return DS1("Chữ " + x + " có trục đối xứng", c, x, c ? "Gấp đôi chữ " + x + " theo một đường thì hai nửa chồng khít." : "Không có đường gấp nào làm hai nửa chữ " + x + " chồng khít."); }),
    d("chontruc", 0, () => { const co = Math.random() < .5; return co ? Ch("Hình nào có nhiều trục đối xứng nhất?", "Lục giác đều", tron(TEN.filter(x => x !== "Lục giác đều")).slice(0, 3), "Lục giác đều có 6 trục đối xứng.") : Ch("Hình nào không có trục đối xứng?", "Hình bình hành", tron(TEN.filter(x => x !== "Hình bình hành")).slice(0, 3), "Hình bình hành gấp đôi kiểu nào hai nửa cũng không chồng khít."); }),
    dung("dstruc", 0, [["Đường tròn có vô số trục đối xứng.", true, "Mọi đường thẳng đi qua tâm đều là trục đối xứng."], ["Đường chéo của hình chữ nhật là trục đối xứng của nó.", false, "Gấp theo đường chéo thì hai nửa không chồng khít."], ["Đường chéo của hình vuông là trục đối xứng của nó.", true, "Gấp theo đường chéo, hai nửa hình vuông chồng khít."], ["Hai đường chéo của hình thoi là hai trục đối xứng của nó.", true, "Hình thoi có đúng 2 trục là hai đường chéo."], ["Hình thang cân có hai trục đối xứng.", false, "Chỉ có 1 trục, đi qua trung điểm hai đáy."], ["Đoạn thẳng có trục đối xứng.", true, "Trục là đường thẳng vuông góc với đoạn thẳng tại trung điểm."]]),
    d("cotam", 1, () => { const k = mot(TEN); return DS1b(k + " có tâm đối xứng", H[k][2], h(k), H[k][2] ? "Quay nửa vòng quanh điểm chính giữa thì hình trùng với chính nó." : "Quay nửa vòng thì hình không trùng với chính nó."); }),
    d("chutam", 1, () => { const c = Math.random() < .5, x = mot((c ? CH.tam : CH.khongTam).split("")); return DS1("Chữ " + x + " có tâm đối xứng", c, x, c ? "Quay chữ " + x + " nửa vòng vẫn được chữ " + x + "." : "Quay chữ " + x + " nửa vòng thì không còn là chữ " + x + "."); }),
    d("chontam", 1, () => { const co = Math.random() < .5, a = TEN.filter(x => H[x][2]), b = TEN.filter(x => !H[x][2]), k = mot(co ? a : b); return Ch("Hình nào " + (co ? "có" : "không có") + " tâm đối xứng?", k, tron(co ? b : a).slice(0, 3), "Thử quay nửa vòng: " + k.toLowerCase() + (co ? " trùng" : " không trùng") + " với chính nó."); }),
    bang("tamdau", 1, [["Tâm đối xứng của hình bình hành là", "Giao điểm hai đường chéo", ["Một đỉnh", "Trung điểm một cạnh", "Không có"], "Quay nửa vòng quanh giao điểm hai đường chéo thì hình trùng với chính nó."], ["Tâm đối xứng của đường tròn là", "Tâm của đường tròn", ["Một điểm trên đường tròn", "Không có", "Mọi điểm bên trong"], "Đường tròn có một tâm đối xứng là tâm của nó."], ["Hình nào vừa có trục, vừa có tâm đối xứng?", "Hình chữ nhật", ["Hình bình hành", "Hình thang cân", "Tam giác đều"], "Chữ nhật có 2 trục và 1 tâm đối xứng."], ["Hình nào có tâm nhưng không có trục đối xứng?", "Hình bình hành", ["Hình thoi", "Hình vuông", "Tam giác đều"], "Hình bình hành có tâm là giao điểm hai đường chéo, không có trục."], ["Hình nào có trục nhưng không có tâm đối xứng?", "Hình thang cân", ["Hình bình hành", "Hình vuông", "Lục giác đều"], "Thang cân có 1 trục, quay nửa vòng thì không trùng."], ["Tâm đối xứng của đoạn thẳng AB là", "Trung điểm của AB", ["Điểm A", "Điểm B", "Không có"], "Quay nửa vòng quanh trung điểm thì A và B đổi chỗ cho nhau."]]),
    d("doan", 1, () => { const a = ng(2, 15); return S("O là tâm đối xứng của hình bình hành ABCD. Biết OA = " + a + " cm. Đường chéo AC dài bao nhiêu xăng-ti-mét?", 2 * a, "O là trung điểm của AC nên AC = 2 · " + a + " = <b>" + 2 * a + "</b> (cm).", { dv: "cm" }); }),
    d("dientich", 0, () => { const a = ng(3, 12), b = ng(3, 9); return S("Gấp đôi tờ giấy theo trục đối xứng thì được hình chữ nhật " + a + " cm × " + b + " cm. Tờ giấy có diện tích bao nhiêu xăng-ti-mét vuông?", 2 * a * b, "Hai nửa chồng khít nên diện tích gấp đôi: 2 · " + a + " · " + b + " = <b>" + 2 * a * b + "</b> (cm²).", { dv: "cm²" }); })
  ],
  cap: () => TEN.filter(k => k !== "Hình thoi" && k !== "Tam giác cân").map(k => [H[k][1] + " trục", k, "t"])
});
function DS1(de, dung, c, g) { return DS1b(de, dung, chu(c), g); }
function DS1b(de, dung, hinh, g) { return TOAN.D.DS(de, dung, g, { hinh }); }
}

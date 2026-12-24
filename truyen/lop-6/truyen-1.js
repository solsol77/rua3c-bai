/* Truyện lớp 6: Vụ án chiếc cúp biến mất. Toán của năm chương đầu lớp 6: lũy thừa và thứ tự tính, ƯCLN, BCNN, số nguyên (hút/đẩy), tính đối xứng.
   Số đổi mới mỗi lần đọc, đáp án do máy tính; riêng tầng của robot luôn là −2 để khớp cốt truyện. */
(function (K) {
  var ng = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }, mot = function (a) { return a[ng(0, a.length - 1)]; };
  var so = function (n) { return String(n).replace("-", "−"); }, dau = function (n) { return n < 0 ? " − " + -n : " + " + n; };
  var uc = function (a, b) { return b ? uc(b, a % b) : a; }, bc = function (a, b) { return a / uc(a, b) * b; };
  var tach = function (n) { var r = [], p = 2, k; while (n > 1) { k = 0; while (n % p === 0) { n /= p; k++; } if (k) r.push(p + (k > 1 ? ["", "", "²", "³", "⁴", "⁵", "⁶"][k] : "")); p++; } return r.join(" · "); };
  var robot = K.robot(false), robotCup = K.robot(true);
  /* bóng trong hình: hình vẽ các hình phẳng cho cửa hầm */
  var hv = function (d) { return '<svg viewBox="0 0 80 70" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>'; };
  var H = {
    binhhanh: ["hình bình hành", hv("M24 14H74L56 56H6z")], deu: ["tam giác đều", hv("M40 8L70 60H10z")], thang: ["hình thang cân", hv("M24 14H56L72 56H8z")], vuong: ["hình vuông", hv("M16 11H64V59H16z")],
    nhat: ["hình chữ nhật", hv("M8 18H72V52H8z")], lucgiac: ["lục giác đều", hv("M24 7H56L72 35L56 63H24L8 35z")], thoi: ["hình thoi", hv("M40 5L68 35L40 65L12 35z")]
  };

  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "chiec-cup", ten: "Vụ án chiếc cúp biến mất", bt: "🕵️", mau: "#ffd98a", sao: [1, 3],
    ta: "Chiếc cúp vàng mất tích ngay trước lễ trao giải. Bạn là thám tử, manh mối nằm trong các con số.",
    bia: { canh: K.phong, vat: [[K.tu(false), 150, 100, 150], ["thamtu", 20, 150, 140], [robot, 310, 225, 70]] },
    dau: "tudo",
    manh: { anh: "Ảnh camera: một bóng thấp, tròn, chạy bằng bánh xe.", giay: "Mảnh giấy giải ra chữ HẦM.", cong: "Cổng khóa từ 17 giờ, chiếc cúp vẫn ở trong trường.", nhatky: "Nhật ký robot số 3: dừng ở tầng −2." },
    ket: {
      khep: { bt: "🏆", ten: "Phá án thành công", goi: "Thử kết luận khi mới có 2 hoặc 3 manh mối, rồi sửa lệnh cho robot trước khi về xem sao." },
      hoso: { bt: "🎖️", ten: "Hồ sơ hoàn hảo", goi: "Thử gom đủ cả 4 manh mối rồi mới kết luận xem sao." },
      robotlac: { bt: "🤖", ten: "Robot lại đi lạc", sao: 2, goi: "Nếu ôm cúp về ngay mà để mặc robot thì chuyện gì xảy ra?" },
      oan: { bt: "🙈", ten: "Nghi oan mất rồi", sao: 1, goi: "Thám tử nào cũng có lúc nghi nhầm người. Bạn đã thử chưa?" }
    },
    nut: {
      tudo: {
        tranh: [
          { canh: K.phong, cao: .54, dan: "18 giờ, tối trước lễ trao giải cờ vua.", vat: [[K.tu(false), 235, 100, 135], ["cogiao", 20, 158, 142]], loi: [["t", "Chiếc cúp vàng biến mất rồi! 8 giờ sáng mai đã trao giải.", "", 70]] },
          { canh: K.phong, cao: .54, dan: "Bạn là thám tử của trường. Vụ này giao cho bạn!", vat: [["thamtu", 40, 150, 150], [K.tu(false), 235, 100, 135]], loi: [["t", "Tủ kính vẫn khóa. Mình mở ra xem bên trong có gì.", "", 90]] }],
        hoi: function () {
          var a = ng(5, 20), b = ng(2, 5), c = ng(3, 6), l = c * c;
          return { viec: "Khóa tủ có mã là kết quả của phép tính này.", de: a + " + " + b + " · " + c + "² = ?", so: a + b * l, goiy: "Thứ tự tính: lũy thừa trước, rồi nhân, sau cùng mới cộng.", giai: c + "² = " + l + "<br>" + b + " · " + l + " = " + b * l + "<br>" + a + " + " + b * l + " = <b>" + (a + b * l) + "</b>", roi: "Tách! Tủ mở rồi.",
            sai: { canh: K.phong, cao: .54, dan: "Mã sai, còi báo động kêu ầm ĩ!", vat: [[K.tu(false), 140, 100, 130, { cd: "lac" }], [K.tieng("REENG!", 200, 160, 54), 0, 0, 0], ["thamtu", 6, 170, 110]], loi: [] } };
        },
        toi: "haimoi"
      },
      haimoi: {
        tranh: [{ canh: K.phong, dan: "Trong tủ không có cúp, chỉ còn hai dấu vết lạ.", vat: [["thamtu", 20, 160, 132], ["giay", 180, 190, 80], [K.tieng("═ ═ ═", 320, 250, 40, -4, "#ffd76a"), 0, 0, 0]], loi: [["t", "Một mảnh giấy ghi toàn số, và hai vệt bánh xe song song.", "", 80]] }],
        hoiRe: "Bạn lần theo dấu nào trước?",
        chon: [{ chu: "🔦 Đi theo vệt bánh xe", toi: "hanhlang" }, { chu: "📜 Giải mã mảnh giấy", toi: "giay" }]
      },
      hanhlang: {
        tranh: [
          { canh: K.hanhlang, cao: .6, dan: "Hai vệt bánh xe chạy dọc hành lang rồi mất hút trước thang máy.", vat: [["thamtu", 14, 165, 126]], loi: [["t", "Xe gì mà lùn thế? Phải xem camera thôi.", "", 70]] },
          { canh: K.camera(false), cao: .66, dan: "Hành lang có hai camera A và B, mỗi máy chỉ chụp được một nửa.", vat: [["thamtu", 20, 175, 118]], loi: [["t", "Đúng lúc hai máy cùng chụp thì ghép lại mới thấy rõ.", "", 70]] }],
        hoi: function () {
          var x = mot([[12, 18], [8, 12], [10, 15], [9, 12], [16, 24], [14, 21], [20, 30], [15, 25], [18, 24], [12, 20]]), m = bc(x[0], x[1]);
          return { viec: "Camera A cứ " + x[0] + " giây chụp một ảnh, camera B cứ " + x[1] + " giây chụp một ảnh. Hai máy vừa cùng chụp.", de: "Ít nhất bao nhiêu giây nữa hai máy lại cùng chụp?", so: m, goiy: "Số giây phải chia hết cho cả " + x[0] + " và " + x[1] + ", và là số nhỏ nhất như vậy. Đó là bội chung nhỏ nhất.", giai: x[0] + " = " + tach(x[0]) + "<br>" + x[1] + " = " + tach(x[1]) + "<br>BCNN(" + x[0] + ", " + x[1] + ") = " + tach(m) + " = <b>" + m + "</b>", roi: "Ảnh ghép hiện ra rõ mồn một!",
            sai: { canh: K.camera(false), cao: .66, dan: "Ảnh chỉ có nửa hành lang, tối om.", vat: [["doi", 240, 165, 90, { cd: "bay" }], ["thamtu", 20, 175, 118]], loi: [["t", "Ơ, chỉ chụp được một con dơi!", "", 70]] } };
        },
        toi: "anhro"
      },
      anhro: { tranh: [{ canh: K.camera(true), cao: .66, dan: "Manh mối mới: một bóng thấp, tròn, chạy bằng bánh xe.", vat: [["thamtu", 20, 175, 118]], loi: [["t", "Không giống người chút nào…", "", 70]] }], manh: "anh", toi: "sanh" },
      giay: {
        tranh: [{ canh: K.banviet(""), dan: "Mảnh giấy có ba phép tính. Mỗi kết quả là số thứ tự của một chữ cái.", vat: [["thamtu", 290, 178, 116]], loi: [["p", "A là 1, B là 2, C là 3… Ghép lại sẽ ra một chữ!", "", 60]] }],
        hoi: function () {
          var u = mot([[16, 24], [24, 32], [40, 48], [8, 24]]), k = ng(4, 9), m = ng(3, 12), n = ng(5, 9);
          var tam = mot([{ de: "ƯCLN(" + u[0] + ", " + u[1] + ") = ?", goiy: "Tìm số lớn nhất mà cả " + u[0] + " và " + u[1] + " đều chia hết cho nó.", giai: u[0] + " = " + tach(u[0]) + "; " + u[1] + " = " + tach(u[1]) + "<br>ƯCLN = 2³ = <b>8</b>" }, { de: "2³ = ?", goiy: "2³ là ba thừa số 2 nhân với nhau, không phải 2 · 3.", giai: "2³ = 2 · 2 · 2 = <b>8</b>" }]); tam.so = 8;
          var nhat = mot([{ de: k + "² − " + (k - 1) + " · " + (k + 1) + " = ?", goiy: "Tính " + k + "² và tích " + (k - 1) + " · " + (k + 1) + " trước, rồi mới trừ.", giai: k + "² = " + k * k + "<br>" + (k - 1) + " · " + (k + 1) + " = " + (k * k - 1) + "<br>" + k * k + " − " + (k * k - 1) + " = <b>1</b>" }, { de: "−" + m + " + " + (m + 1) + " = ?", goiy: "Hai thẻ −" + m + " và +" + (m + 1) + " khác dấu nên đẩy nhau.", giai: "Khác dấu thì đẩy: " + (m + 1) + " − " + m + " = 1, giữ dấu cộng của " + (m + 1) + ".<br>Kết quả <b>1</b>" }]); nhat.so = 1;
          var muoiba = mot([{ de: "2² + 3² = ?", goiy: "Tính từng lũy thừa rồi mới cộng.", giai: "2² = 4 và 3² = 9<br>4 + 9 = <b>13</b>" }, { de: "Số nguyên tố nhỏ nhất lớn hơn 11 là số nào?", goiy: "Số nguyên tố chỉ có hai ước là 1 và chính nó. Thử lần lượt 12, 13, 14…", giai: "12 chia hết cho 2 nên không phải. 13 chỉ có ước 1 và 13.<br>Số cần tìm là <b>13</b>" }, { de: "−" + n + " + " + (n + 13) + " = ?", goiy: "Hai thẻ −" + n + " và +" + (n + 13) + " khác dấu nên đẩy nhau.", giai: "Khác dấu thì đẩy: " + (n + 13) + " − " + n + " = 13, giữ dấu cộng của " + (n + 13) + ".<br>Kết quả <b>13</b>" }]); muoiba.so = 13;
          return { viec: "Tính từng kết quả để mở từng chữ cái.", ma: [tam, nhat, muoiba], roi: "H – A – M: HẦM!", sai: { canh: K.banviet("?#@"), dan: "Ghép ra một chữ lạ hoắc.", vat: [["nhen", 300, 170, 84, { cd: "lac" }]], loi: [["p", "Đến nhện cũng không đọc nổi!", "", 50]] } };
        },
        toi: "giaira"
      },
      giaira: { tranh: [{ canh: K.banviet("HẦM"), dan: "Manh mối mới: mảnh giấy chỉ xuống HẦM.", vat: [["thamtu", 290, 178, 116]], loi: [["p", "Ai lại đem cúp xuống hầm nhỉ?", "", 60]] }], manh: "giay", toi: "sanh" },
      /* sảnh: nơi chọn đi đâu tiếp; đủ 2 manh mối là được kết luận */
      sanh: function (t) {
        var n = t.manh.length, con = [["hanhlang", "🔦 Đi theo vệt bánh xe", "anh"], ["giay", "📜 Giải mã mảnh giấy", "giay"], ["cong", "🔑 Ra cổng gặp bác bảo vệ", "cong"], ["xuong", "🤖 Ghé phòng câu lạc bộ Robot", "nhatky"]].filter(function (x) { return t.manh.indexOf(x[2]) < 0; }).map(function (x) { return { chu: x[1], toi: x[0] }; });
        if (n >= 2) con.push({ chu: "⚖️ Kết luận vụ án", nghia: n < 4 ? "Đã có " + n + "/4 manh mối" : "Đã đủ 4 manh mối", toi: "ketluan" });
        return { tranh: [{ canh: K.phong, vat: [["thamtu", 125, 150, 150]], loi: [["g", n < 2 ? "Mới có một manh mối, chưa kết luận được. Đi đâu tiếp đây?" : n < 4 ? "Có " + n + " manh mối rồi. Tìm thêm hay kết luận luôn?" : "Đủ cả 4 manh mối. Đến lúc kết luận!", "", 90]] }], hoiRe: "Bạn làm gì tiếp?", chon: con };
      },
      cong: {
        tranh: [{ canh: K.cong, cao: .5, dan: "Bác bảo vệ đang loay hoay với chùm chìa khóa.", vat: [["baove", 20, 160, 138], ["chia", 205, 215, 60, { cd: "lac" }], ["thamtu", 285, 172, 122]], loi: [["t", "Đếm giúp bác chùm chìa này, rồi bác kể cho nghe chuyện chiều nay.", "", 70]] }],
        hoi: function () {
          var x = mot([[6, 8, 9], [4, 6, 10], [8, 10, 4], [6, 10, 15], [9, 12, 6], [8, 12, 6], [10, 12, 15]]), m = bc(bc(x[0], x[1]), x[2]), lo = Math.floor((m * 0.6) / 10) * 10, hi = Math.ceil((m * 1.5) / 10) * 10;
          return { viec: "Số chìa khóa trong khoảng từ " + lo + " đến " + hi + ".", de: "Xếp thành hàng " + x[0] + ", hàng " + x[1] + " hay hàng " + x[2] + " đều vừa đủ. Có bao nhiêu chìa?", so: m, goiy: "Số chìa chia hết cho cả " + x.join(", ") + ". Tìm BCNN rồi xem có nằm trong khoảng đã cho không.", giai: x.map(function (a) { return a + " = " + tach(a); }).join("<br>") + "<br>BCNN = " + tach(m) + " = <b>" + m + "</b>, nằm trong khoảng " + lo + " đến " + hi + ".", roi: "Khớp rồi, không thiếu chìa nào!",
            sai: { canh: K.cong, cao: .5, dan: "Leng keng! Xếp hàng lại bị thừa chìa.", vat: [["chia", 150, 205, 56, { xoay: 40 }], ["chia", 215, 225, 50, { xoay: -30 }], ["chia", 275, 200, 56, { xoay: 90 }], ["baove", 6, 165, 130]], loi: [["t", "Ấy, đếm lại giúp bác với!", "", 70]] } };
        },
        toi: "congke"
      },
      congke: { tranh: [{ canh: K.cong, cao: .5, dan: "Manh mối mới: cúp vẫn ở trong trường.", vat: [["baove", 30, 155, 144], ["thamtu", 285, 172, 122]], loi: [["t", "17 giờ bác khóa cổng, từ đó chẳng ai mang gì ra ngoài cả.", "", 80]] }], manh: "cong", toi: "sanh" },
      xuong: {
        tranh: [{ canh: K.xuong, cao: .64, dan: "Câu lạc bộ Robot vẫn sáng đèn.", vat: [["kythuat", 210, 160, 140], ["thamtu", 10, 178, 118]], loi: [["p", "Robot dọn phòng số 3 chưa về trạm sạc. Chỉ còn nhật ký các tầng nó đi.", "", 90]] }],
        hoi: function () {
          var a, b, c, d; do { a = ng(1, 4); b = -ng(2, 7); c = ng(1, 5); d = -2 - a - b - c; } while (!d || d > 6 || d < -7 || a + b < -3 || a + b + c > 5 || a + b + c < -3 || a + b === 0);
          var duong = [a, c].concat(d > 0 ? [d] : []), am = [b].concat(d < 0 ? [d] : []), D = duong.reduce(function (x, y) { return x + y; }, 0), M = am.reduce(function (x, y) { return x + y; }, 0);
          return { viec: "Robot bắt đầu ở tầng " + a + ". Dấu cộng là đi lên, dấu trừ là đi xuống. Giờ nó ở tầng nào?", de: a + dau(b) + dau(c) + dau(d) + " = ?", so: -2, am: true, goiy: "Cắt thẻ theo dấu đứng trước. Thẻ cùng dấu hút nhau trước, rồi hai nhóm khác dấu đẩy nhau.", giai: "Thẻ dương: " + duong.join(" + ") + " = " + D + "<br>Thẻ âm: " + (am.length > 1 ? am.map(so).join(" và ") + " hút nhau thành " : "") + so(M) + "<br>Khác dấu thì đẩy: " + -M + " − " + D + " = 2, giữ dấu trừ.<br>Robot ở tầng <b>−2</b>", roi: "Tầng −2, dưới lòng đất!",
            sai: { canh: K.cong, cao: .5, dan: "Ting! Thang máy mở ra… ngoài sân.", vat: [["doi", 160, 135, 80, { cd: "bay" }], ["thamtu", 30, 170, 126]], loi: [["t", "Ở đây chỉ có trăng và dơi thôi.", "", 70]] } };
        },
        toi: "xuongke"
      },
      xuongke: { tranh: [{ canh: K.xuong, cao: .64, dan: "Manh mối mới: robot số 3 dừng ở tầng −2.", vat: [["kythuat", 210, 160, 140], ["thamtu", 10, 178, 118]], loi: [["p", "Lạ nhỉ, trạm sạc ở tầng 3 cơ mà!", "", 90]] }], manh: "nhatky", toi: "sanh" },
      ketluan: {
        tranh: [{ canh: K.phong, dan: "Mọi người tụ lại nghe thám tử.", vat: [["baove", 8, 172, 112], [K.ban, 118, 180, 104], [robot, 232, 216, 72], ["thamtu", 296, 160, 118]], loi: [["p", "Người mang chiếc cúp đi chính là…", "", 50]] }],
        hoiRe: "Theo manh mối đã có, bạn kết luận là ai?",
        chon: [{ chu: "👮 Bác bảo vệ", toi: "oanBac" }, { chu: "♟️ Bạn đội trưởng cờ vua", toi: "oanBan" }, { chu: "🤖 Robot dọn phòng số 3", toi: "thangmay" }]
      },
      oanBac: { tranh: [
        { canh: K.cong, cao: .5, vat: [["baove", 30, 155, 144], ["xinloi", 265, 170, 118]], loi: [["t", "Bác á? Bác đứng ở cổng suốt, có biết mã tủ đâu!", "", 80]] },
        { canh: K.phong, dan: "Bạn xin lỗi bác. Thám tử giỏi phải so lại từng manh mối trước khi gọi tên ai.", vat: [["thamtu", 125, 155, 145]], loi: [["g", "Cái gì thấp, tròn và có bánh xe nhỉ?", "", 90]] }], ket: "oan" },
      oanBan: { tranh: [
        { canh: K.phong, vat: [[K.ban, 30, 160, 136], ["xinloi", 265, 170, 118]], loi: [["t", "Chiều nay mình tập cờ cùng cả đội, ai cũng thấy mà!", "", 80]] },
        { canh: K.phong, dan: "Bạn xin lỗi đội trưởng. Thám tử giỏi phải so lại từng manh mối trước khi gọi tên ai.", vat: [["thamtu", 125, 155, 145]], loi: [["g", "Cái gì thấp, tròn và có bánh xe nhỉ?", "", 90]] }], ket: "oan" },
      thangmay: {
        tranh: [{ canh: K.phong, dan: "Thấp, tròn, có bánh xe: chỉ có thể là robot!", vat: [["kythuat", 220, 160, 138], ["thamtu", 14, 165, 128]], loi: [["p", "Tín hiệu của nó yếu dần ở kho tầng −2. Xuống đó mau!", "", 80]] }, { canh: K.thangmay("?"), cao: .7, dan: "Thang máy cũ hỏi phải đi thêm mấy tầng. Đi xuống thì ghi dấu trừ.", vat: [["thamtu", 4, 170, 124]], loi: [] }],
        hoi: function () {
          var a = ng(1, 5);
          return { viec: "Bạn đang ở tầng " + a + " và muốn tới tầng −2.", de: "−2 − " + a + " = ?", so: -2 - a, am: true, goiy: "Cắt thẻ: −2 và −" + a + ". Hai thẻ cùng dấu trừ thì hút nhau.", giai: "Thẻ −2 và thẻ −" + a + " cùng dấu thì hút: 2 + " + a + " = " + (a + 2) + ", giữ dấu trừ.<br>Kết quả <b>−" + (a + 2) + "</b>, tức là đi xuống " + (a + 2) + " tầng.", roi: "Thang máy rùng rùng đi xuống…",
            sai: { canh: K.thangmay("!!"), cao: .7, dan: "Ting! Cửa mở ra… phòng để chổi.", vat: [["choi", 150, 130, 100, { cd: "lac" }], ["thamtu", 4, 170, 124]], loi: [] } };
        },
        toi: "cuaham"
      },
      cuaham: {
        tranh: [{ canh: K.cuaham, cao: .68, dan: "Cửa kho có bốn nút hình. Chạm sai là cửa khóa chặt hơn.", vat: [["thamtu", 0, 170, 126], ["denpin", 300, 200, 74]], loi: [] }],
        hoi: function () {
          var ca = mot([
            { de: "có <b>tâm đối xứng</b> nhưng không có trục đối xứng", dap: "binhhanh", ds: ["binhhanh", "deu", "thang", "nhat"], giai: "<b>Hình bình hành</b> quay nửa vòng quanh giao điểm hai đường chéo thì trùng với chính nó, nên có tâm đối xứng. Gấp đôi kiểu nào hai nửa cũng không khít, nên không có trục." },
            { de: "có <b>trục đối xứng</b> nhưng không có tâm đối xứng", dap: "deu", ds: ["deu", "binhhanh", "vuong", "lucgiac"], giai: "<b>Tam giác đều</b> gấp đôi được theo 3 trục, nhưng quay nửa vòng thì đỉnh chúc xuống, không trùng hình cũ." },
            { de: "có <b>trục đối xứng</b> nhưng không có tâm đối xứng", dap: "thang", ds: ["thang", "thoi", "nhat", "binhhanh"], giai: "<b>Hình thang cân</b> gấp đôi được theo đường thẳng đi qua trung điểm hai đáy, nhưng quay nửa vòng thì đáy lớn lộn lên trên, không trùng hình cũ." }]);
          return { viec: "Trên cửa ghi: chạm vào hình " + ca.de + ".", dap: ca.dap, ds: ca.ds.map(function (k) { return { v: k, svg: H[k][1], ten: H[k][0] }; }), goiy: "Trục đối xứng: gấp đôi hình lại thì hai nửa khít nhau. Tâm đối xứng: quay hình nửa vòng thì trùng với chính nó.", giai: ca.giai, roi: "Cạch! Cửa kho mở ra.",
            sai: function (v) { return { canh: K.cuaham, cao: .68, dan: "Bạn vừa chạm vào " + H[v][0] + ". Cửa rít lên rồi khóa thêm một chốt.", vat: [["nhen", 300, 180, 80, { cd: "lac" }], ["thamtu", 0, 170, 126], [K.tieng("KÉTTT!", 205, 215, 44), 0, 0, 0]], loi: [] }; } };
        },
        toi: "timthay"
      },
      timthay: {
        tranh: [
          { canh: K.kho, cao: .62, dan: "Trong kho, một bóng tròn quay lại…", vat: [[robotCup, 145, 178, 130, { cd: "nhun" }]], loi: [["g", "Bíp! Đã cất vật để quên trên sàn vào kho.", "", 100]] },
          { canh: K.kho, cao: .62, dan: "Thì ra lúc lau tủ, có người đặt cúp xuống sàn rồi quên. Robot tưởng là đồ bỏ quên.", vat: [["thamtu", 20, 160, 134], [robotCup, 220, 195, 104]], loi: [["t", "Không có kẻ trộm nào cả!", "", 80]] }],
        hoiRe: "Tìm được cúp rồi. Giờ bạn làm gì?",
        chon: [{ chu: "🏃 Ôm cúp về ngay cho kịp", toi: "kLac" }, { chu: "🛠️ Sửa lệnh cho robot rồi cùng về", toi: "sua" }]
      },
      kLac: { tranh: [
        { canh: K.sankhau(false), cao: .52, dan: "8 giờ sáng. Bục trao giải lại trống trơn!", vat: [["cogiao", 14, 170, 120], [K.ban, 270, 178, 112]], loi: [["t", "Ơ, chiếc cúp vừa ở đây mà?", "", 60]] },
        { canh: K.kho, cao: .62, dan: "Dưới kho tầng −2…", vat: [[robotCup, 145, 178, 130, { cd: "nhun" }]], loi: [["g", "Bíp! Đã cất vật để quên vào kho.", "", 100]] }], ket: "robotlac" },
      sua: {
        tranh: [{ canh: K.kho, cao: .62, dan: "Robot đi lạc vì lệnh quay về trạm sạc bị gõ nhầm.", vat: [["thamtu", 20, 160, 134], [robotCup, 220, 195, 104]], loi: [["t", "Mình phải gõ lại đúng số tầng cho nó.", "", 80]] }],
        hoi: function () {
          return { viec: "Robot đang ở tầng −2, trạm sạc ở tầng 3.", de: "−2 + ? = 3", so: 5, am: true, goiy: "Từ −2 lên tới 0 là mấy tầng? Từ 0 lên tới 3 là mấy tầng nữa?", giai: "Số cần tìm là 3 − (−2) = 3 + 2 = <b>5</b>.<br>Thử lại: −2 + 5 = 3.", roi: "Bíp bíp! Đã nhận lệnh đúng.",
            sai: { canh: K.kho, cao: .62, dan: "Robot chạy lệch tầng, húc trúng chồng thùng.", vat: [[robot, 200, 205, 110, { cd: "lac" }], ["thung", 150, 190, 60, { xoay: 25 }], [K.tieng("RẦM!", 220, 170, 50), 0, 0, 0]], loi: [] } };
        },
        toi: "veNha"
      },
      veNha: function (t) {
        var du = t.manh.length >= 4;
        return { tranh: [
          { canh: K.sankhau(true), cao: .52, dan: "8 giờ sáng. Chiếc cúp vàng về đúng chỗ.", vat: [[K.ban, 20, 175, 116], ["cogiao", 270, 172, 120]], loi: [["p", "Cảm ơn thám tử! Lễ trao giải bắt đầu thôi.", "", 60]] },
          du ? { canh: K.sankhau(true), cao: .52, dan: "Đủ cả 4 manh mối, hồ sơ không sót chỗ nào!", vat: [["thamtu", 20, 155, 134, { cd: "nhun" }], ["huychuong", 118, 230, 54], [robot, 275, 222, 94]], loi: [["t", "Mọi con số đều khớp. Vụ án khép lại!", "", 80]] }
            : { canh: K.sankhau(true), cao: .52, dan: "Robot được thưởng một cục pin mới.", vat: [["thamtu", 20, 155, 134, { cd: "nhun" }], [robot, 275, 222, 94], ["pin", 345, 180, 46]], loi: [["t", "Vụ án khép lại! Mà vẫn còn manh mối mình chưa xem tới…", "", 80]] }], ket: du ? "hoso" : "khep" };
      }
    }
  });
})(window.CANH);

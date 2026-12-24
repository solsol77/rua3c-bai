/* Lớp 6, chương III: Số nguyên. Cộng trừ dạy MỘT cách duy nhất: cắt thẻ rồi hút (cùng dấu) hoặc đẩy (khác dấu). */
(function (A) {
  var ng = A.ng, nk = A.nk, mot = A.mot, tron = A.tron, sai = A.sai, so = A.so, n1 = A.ng1, abs = Math.abs;
  var dau = function (n) { return n < 0 ? "−" : "+"; };
  var the = function (n) { return '<span class="ths ' + (n < 0 ? "am" : "duong") + '">' + dau(n) + abs(n) + "</span>"; };
  /* lời giải hút/đẩy cho hai thẻ a, b */
  var hd = function (a, b) {
    var s = a + b, t = "Cắt thẻ: " + the(a) + " " + the(b) + "<br>";
    if (a < 0 === b < 0) return t + "Hai thẻ <b>cùng dấu thì hút</b>: " + abs(a) + " + " + abs(b) + " = " + abs(s) + ", giữ dấu “" + dau(a) + "”. Kết quả <b>" + so(s) + "</b>.";
    if (!s) return t + "Hai thẻ khác dấu và cùng số " + abs(a) + " thì đẩy nhau hết. Kết quả <b>0</b>.";
    var l = abs(a) > abs(b) ? a : b, n = l === a ? b : a;
    return t + "Hai thẻ <b>khác dấu thì đẩy</b>: " + abs(l) + " − " + abs(n) + " = " + abs(s) + ", giữ dấu của " + abs(l) + " (số to hơn khi bỏ dấu) là “" + dau(l) + "”. Kết quả <b>" + so(s) + "</b>.";
  };
  /* hai dấu liền nhau gộp trước */
  var gop = function (pt, b) { return b < 0 ? "Hai dấu liền nhau gộp trước: “" + (pt > 0 ? "+ (−" + abs(b) + ")” thành “− " : "− (−" + abs(b) + ")” thành “+ ") + abs(b) + "”.<br>" : ""; };
  var gan = function (d, them) { return sai(so(d), them.concat(tron([d + 1, d - 1, d + 2, d - 2])).map(so)); };
  var nhanDau = function (a, b) { return a < 0 === b < 0 ? "Nhân (chia) hai số <b>cùng dấu</b> được số dương." : "Nhân (chia) hai số <b>khác dấu</b> được số âm."; };
  var tang = function (a, b) { return a - b; };
  var uoc = function (n) { var r = []; for (var i = 1; i <= abs(n); i++) if (n % i === 0) r.push(i); return r; };

  A.chuong(3, {
    bai: ["Tập hợp số nguyên, thứ tự", "Cộng, trừ số nguyên", "Quy tắc dấu ngoặc", "Nhân số nguyên", "Chia hết, ước và bội"],
    the: [
      { b: 0, ten: "Số nguyên", ghi: "Gồm số nguyên âm (…; −2; −1), số 0 và số nguyên dương (1; 2; …). Kí hiệu tập hợp là <b>ℤ</b>. Trên trục số nằm ngang, số bên trái bé hơn số bên phải.", hinh: A.trucSo(-5, 5, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]), vd: ["−4 &lt; −1 &lt; 0 &lt; 3"] },
      { b: 0, ten: "So sánh hai số âm", ghi: "Bỏ dấu trừ ra so: số nào to hơn thì khi có dấu trừ lại bé hơn.", vd: ["7 &gt; 3 nên −7 &lt; −3"] },
      { b: 0, ten: "Số đối", ghi: "Hai số chỉ khác nhau ở dấu là hai số đối nhau. Tổng của chúng bằng 0.", vd: ["Số đối của −6 là 6. Số đối của 0 là 0."] },
      { b: 1, ten: "Cắt thẻ, rồi hút hoặc đẩy", ghi: "Dấu đứng trước số nào thì dính vào thẻ của số đó.<br><b>Cùng dấu thì hút</b>: cộng lại, giữ dấu chung.<br><b>Khác dấu thì đẩy</b>: lấy số to trừ số bé, giữ dấu của số to hơn khi bỏ dấu.", vd: ["−2 − 4: " + the(-2) + " " + the(-4) + " hút nhau → <b>−6</b>", "−8 + 3: " + the(-8) + " " + the(3) + " đẩy nhau → <b>−5</b>", "5 − 12: " + the(5) + " " + the(-12) + " đẩy nhau → <b>−7</b>"] },
      { b: 1, ten: "Hai dấu liền nhau: gộp trước", ghi: "“+ (−” thành “−”. “− (−” thành “+”.", vd: ["7 + (−3) = 7 − 3 = 4", "−5 − (−9) = −5 + 9 = 4"] },
      { b: 2, ten: "Bỏ dấu ngoặc", ghi: "Trước ngoặc là dấu “+”: giữ nguyên dấu các số bên trong.<br>Trước ngoặc là dấu “−”: đổi dấu <b>tất cả</b> các số bên trong.", vd: ["15 + (−4 + 9) = 15 − 4 + 9", "15 − (−4 + 9) = 15 + 4 − 9"] },
      { b: 3, ten: "Nhân hai số nguyên", ghi: "Nhân phần số như bình thường, rồi xét dấu: <b>cùng dấu ra dương, khác dấu ra âm</b>.<br>Đây là phép nhân, không dùng hút, đẩy.", vd: ["(−4) · 6 = −24", "(−4) · (−6) = 24"] },
      { b: 3, ten: "Tích có nhiều thừa số", ghi: "Đếm số thừa số âm: số chẵn thì tích dương, số lẻ thì tích âm. Có một thừa số 0 thì tích bằng 0.", vd: ["(−1) · (−2) · (−5) = −10 (ba thừa số âm)"] },
      { b: 4, ten: "Chia hết, ước và bội", ghi: "a = b · q thì a chia hết cho b; a là bội của b, b là ước của a. Dấu của thương xét như phép nhân. Nếu b là ước của a thì −b cũng là ước của a.", vd: ["(−24) : 6 = −4", "Ước của 6: ±1; ±2; ±3; ±6"] }
    ],
    dang: [
      { id: "ss", b: 0, tao: function () { var a = -ng(2, 60), b = Math.random() < 0.75 ? -ng(2, 60) : ng(0, 20); if (a === b) b--; return { k: "chon", giu: true, ds: ["&gt;", "&lt;"], viec: "Chọn dấu đúng", de: so(a) + ' <span class="o">?</span> ' + so(b), dap: a > b ? "&gt;" : "&lt;", giai: b >= 0 ? "Số nguyên âm luôn bé hơn " + (b ? "số nguyên dương" : "0") + "." : "Bỏ dấu trừ: " + abs(a) + (abs(a) > abs(b) ? " &gt; " : " &lt; ") + abs(b) + ". Với hai số âm thì ngược lại, nên " + so(a) + (a > b ? " &gt; " : " &lt; ") + so(b) + "." }; } },
      { id: "xep", b: 0, tao: function () { var d = []; while (d.length < 5) { var x = ng(-15, 12); if (d.indexOf(x) < 0 && (d.length > 2 || x < 0)) d.push(x); } d.sort(tang); return { k: "xep", de: "Sắp xếp theo thứ tự tăng dần", ds: d, giai: "Số âm đứng trước số 0, số dương đứng sau. Trong các số âm, số nào to hơn khi bỏ dấu thì bé hơn." }; } },
      { id: "truc", b: 0, tao: function () { var a = ng(-9, -4), b = a + 10, x, h; do { x = ng(a, b); } while (!x || x === 1); h = [0, 1]; var o = {}; o[x] = "A"; return { k: "so", de: "Điểm A trên trục số biểu diễn số nào?", hinh: A.trucSo(a, b, h, o), dap: String(x), giai: "Từ 0 đến 1 là một vạch. Điểm A cách số 0 đúng " + abs(x) + " vạch về bên " + (x < 0 ? "trái nên là số âm" : "phải nên là số dương") + ": <b>" + so(x) + "</b>." }; } },
      { id: "doi", b: 0, tao: function () { var x = nk(-40, 40); return { k: "chon", de: "Số đối của " + so(x) + " là", dap: so(-x), nhieu: [so(x), "0", so(-x + (x > 0 ? -1 : 1))].concat(so(x + (x > 0 ? 2 : -2))).filter(function (y, i, m) { return y !== so(-x) && m.indexOf(y) === i; }).slice(0, 3), giai: "Số đối chỉ khác ở dấu: số đối của " + so(x) + " là <b>" + so(-x) + "</b>." }; } },
      { id: "thucte", b: 0, tao: function () { var n = ng(2, 40) , x = mot([["Tàu ngầm ở dưới mực nước biển " + so(n * 10) + " m", -n * 10, "Dưới mực nước biển"], ["Nhiệt độ là " + n + " °C dưới 0 °C", -n, "Dưới 0 °C"], ["Đỉnh núi cao hơn mực nước biển " + so(n * 50) + " m", n * 50, "Cao hơn mực nước biển"], ["Một cửa hàng lỗ " + n + " triệu đồng", -n, "Tiền lỗ"], ["Một cửa hàng lãi " + n + " triệu đồng", n, "Tiền lãi"]]); return { k: "chon", de: x[0] + ". Số nguyên nào biểu thị điều đó?", dap: so(x[1]), nhieu: sai(so(x[1]), [so(-x[1]), so(x[1] - 1), so(-x[1] + 1)]), giai: x[2] + " thì dùng số " + (x[1] < 0 ? "âm" : "dương") + ": <b>" + so(x[1]) + "</b>." }; } },
      { id: "dem", b: 0, kho: true, tao: function () { var a = -ng(3, 9), b = ng(2, 9); return { k: "so", de: "Có bao nhiêu số nguyên $x$ thỏa mãn $" + a + " < x < " + b + "$ ?", dap: String(b - a - 1), giai: "Các số từ " + so(a + 1) + " đến " + so(b - 1) + ": có " + (-a - 1) + " số âm, số 0 và " + (b - 1) + " số dương, tất cả <b>" + (b - a - 1) + "</b> số." }; } },

      { id: "hut", b: 1, tao: function () { var a = -ng(2, 25), b = -ng(2, 25), k = Math.random() < 0.5; return { k: "so", de: (k ? so(a) + " − " + abs(b) : n1(a) + " + " + n1(b)) + " = ?", dap: String(a + b), giai: (k ? "" : gop(1, b)) + hd(a, b) }; } },
      { id: "day", b: 1, tao: function () { var a = nk(-30, 30), b = (a > 0 ? -1 : 1) * ng(2, 30); return { k: "so", de: so(a) + (b < 0 ? " − " : " + ") + abs(b) + " = ?", dap: String(a + b), giai: hd(a, b) }; } },
      { id: "truam", b: 1, tao: function () { var a = nk(-20, 20), b = -ng(2, 20), d = a - b; return { k: "chon", de: so(a) + " − " + n1(b) + " = ?", dap: so(d), nhieu: gan(d, [a + b, -d, -(a + b)]), giai: gop(-1, b) + hd(a, -b) }; } },
      { id: "chuoi", b: 1, tao: function () { var a = -ng(3, 15), b = ng(3, 20), c = -ng(3, 15); if (a + b + c === 0) b++; var am = a + c, d = am + b; return { k: "so", de: so(a) + " + " + b + " − " + abs(c) + " = ?", dap: String(d), giai: "Cắt thẻ: " + the(a) + " " + the(b) + " " + the(c) + "<br>Hai thẻ âm hút nhau: " + so(a) + " − " + abs(c) + " = " + so(am) + ".<br>" + (d ? "Rồi " + the(am) + " và " + the(b) + " đẩy nhau: <b>" + so(d) + "</b>." : "") }; } },
      { id: "nhiet", b: 1, tao: function () { var a = -ng(1, 9), t = ng(3, 14), g = Math.random() < 0.5, d = g ? a - t : a + t; return { k: "so", dv: "°C", de: "Buổi sáng nhiệt độ là " + so(a) + " °C. Đến " + (g ? "đêm, nhiệt độ giảm " : "trưa, nhiệt độ tăng ") + t + " °C. Hỏi lúc đó nhiệt độ là bao nhiêu?", dap: String(d), giai: (g ? "<b>Giảm</b> thì trừ: " : "<b>Tăng</b> thì cộng: ") + so(a) + (g ? " − " : " + ") + t + ".<br>" + hd(a, g ? -t : t) }; } },
      { id: "timx", b: 1, tao: function () { var x = nk(-20, 20), a = nk(-15, 15), b = x + a; return { k: "so", viec: "Tìm x rồi bấm số", de: "$x" + (a < 0 ? " - " : " + ") + abs(a) + " = " + b + "$", dap: String(x), giai: "$x = " + b + (a < 0 ? " + " : " - ") + abs(a) + "$.<br>" + (b ? hd(b, -a) : "Vậy x = <b>" + so(x) + "</b>.") }; } },
      { id: "buocct", b: 1, tao: function () {
        var a = ng(3, 15), b = ng(3, 15), c = ng(2, 9), k = ng(0, 2); if (a === b) a++;
        /* đúng: −a − (−b) − c = −a + b − c = (−a − c) + b */
        var d1 = k === 0 ? "= " + so(-a) + " − " + b + " − " + c : "= " + so(-a) + " + " + b + " − " + c, B = k === 0 ? -b : b, am = -a - c, sa = k === 1 ? -Math.abs(a - c) || -1 : am, d = k === 0 ? -a - b - c : sa + B, dd = k === 2 ? (d === 0 ? 1 : -d) : d;
        return { k: "buoc", de: "Bạn Rùa tính " + so(-a) + " − (−" + b + ") − " + c + ". Dòng nào sai đầu tiên?", buoc: [d1, "= " + (k === 0 ? "(" + so(-a) + " − " + c + ") − " + b + " = " + so(am) + " − " + b : "(" + so(-a) + " − " + c + ") + " + b + " = " + so(sa) + " + " + b), "= " + so(dd)], dap: k,
          giai: (k === 0 ? "“− (−" + b + ")” phải gộp thành “+ " + b + "”." : k === 1 ? "Hai thẻ " + the(-a) + " " + the(-c) + " cùng dấu thì hút: " + so(-a) + " − " + c + " = " + so(am) + "." : hd(am, b)) + "<br>Kết quả đúng: " + so(-a) + " + " + b + " − " + c + " = <b>" + so(-a + b - c) + "</b>." };
      } },
      { id: "tongday", b: 1, kho: true, tao: function () { var a = ng(4, 12), s = -a; return { k: "so", de: "Tính tổng tất cả các số nguyên $x$ thỏa mãn $-" + a + " ≤ x < " + a + "$", dap: String(s), giai: "Các số từ " + so(-a + 1) + " đến " + (a - 1) + " ghép thành từng cặp số đối nhau, tổng bằng 0. Còn lại số " + so(-a) + ", nên tổng là <b>" + so(-a) + "</b>." }; } },

      { id: "bongoac", b: 2, tao: function () {
        var a = ng(11, 60), b = nk(-30, 30), c = nk(-30, 30), tr = Math.random() < 0.7; if (abs(b) === abs(c)) c += c > 0 ? 1 : -1; var h = function (x) { return (x < 0 ? " − " : " + ") + abs(x); }, v = function (s1, s2) { return a + h(s1 * b) + h(s2 * c); };
        return { k: "chon", viec: "Bỏ dấu ngoặc, cách nào đúng?", de: a + (tr ? " − " : " + ") + "(" + so(b) + h(c) + ")", dap: tr ? v(-1, -1) : v(1, 1), nhieu: tr ? [v(1, 1), v(-1, 1), v(1, -1)] : [v(-1, -1), v(-1, 1), v(1, -1)], giai: "Trước ngoặc là dấu “" + (tr ? "−”: đổi dấu <b>tất cả</b> các số bên trong." : "+”: giữ nguyên dấu các số bên trong.") + "<br>Kết quả: " + (tr ? v(-1, -1) : v(1, 1)) + "." };
      } },
      { id: "tinhnhanh", b: 2, tao: function () { var a = ng(101, 999), b = ng(11, 99), k = ng(0, 2), d = k === 0 ? b : k === 1 ? -b : b; return { k: "so", viec: "Bỏ ngoặc để tính nhanh", de: k === 0 ? a + " − (" + a + " − " + b + ")" : k === 1 ? "(" + a + " − " + b + ") − " + a : "(" + so(-a) + " + " + b + ") + " + a, dap: String(d), giai: (k === 0 ? "= " + a + " − " + a + " + " + b : k === 1 ? "= " + a + " − " + b + " − " + a : "= " + so(-a) + " + " + b + " + " + a) + "<br>Hai số " + a + " và " + so(-a) + " đẩy nhau hết, còn <b>" + so(d) + "</b>." }; } },
      { id: "dsngoac", b: 2, tao: function () { var a = ng(5, 30), b = ng(2, 20), c = ng(2, 20), d = Math.random() < 0.5; if (b === c) c++; return { k: "ds", de: "−(" + a + " − " + b + " + " + c + ") = −" + a + (d ? " + " + b + " − " + c : mot([" − " + b + " + " + c, " + " + b + " + " + c])), dap: d, giai: "Trước ngoặc là dấu “−” nên đổi dấu cả ba số: −" + a + " + " + b + " − " + c + "." }; } },
      { id: "ngoackep", b: 2, kho: true, tao: function () { var a = ng(5, 20), b = ng(5, 20), c = ng(5, 20), d = a - (b - (c - a)); return { k: "so", de: a + " − [" + b + " − (" + c + " − " + a + ")] = ?", dap: String(d), giai: "Bỏ ngoặc tròn trước: " + a + " − [" + b + " − " + c + " + " + a + "]<br>Bỏ ngoặc vuông: " + a + " − " + b + " + " + c + " − " + a + "<br>= " + so(-b) + " + " + c + " = <b>" + so(d) + "</b>." }; } },

      { id: "nhan", b: 3, tao: function () { var a = nk(-12, 12), b = -ng(2, 12); if (abs(a) === 1) a *= 7; return { k: "so", de: n1(a) + " · " + n1(b) + " = ?", dap: String(a * b), giai: abs(a) + " · " + abs(b) + " = " + abs(a * b) + ".<br>" + nhanDau(a, b) + " Kết quả <b>" + so(a * b) + "</b>." }; } },
      { id: "nhanchon", b: 3, tao: function () { var a = -ng(2, 12), b = nk(-11, 11); if (abs(b) === 1) b *= 5; var d = a * b; return { k: "chon", de: n1(a) + " · " + n1(b) + " = ?", dap: so(d), nhieu: gan(d, [-d, a + b, d + a]), giai: abs(a) + " · " + abs(b) + " = " + abs(d) + ".<br>" + nhanDau(a, b) + " Kết quả <b>" + so(d) + "</b>.<br>Đây là phép nhân, không dùng hút, đẩy." }; } },
      { id: "dautich", b: 3, tao: function () { var n = ng(3, 5), t = [], am = 0; for (var i = 0; i < n; i++) { var x = nk(-9, 9); t.push(x); if (x < 0) am++; } return { k: "chon", giu: true, ds: ["Số dương", "Số âm"], viec: "Không cần tính, tích là số gì?", de: t.map(n1).join(" · "), dap: am % 2 ? "Số âm" : "Số dương", giai: "Có " + am + " thừa số âm, là số " + (am % 2 ? "lẻ nên tích là <b>số âm</b>." : "chẵn nên tích là <b>số dương</b>.") }; } },
      { id: "phoihop", b: 3, tao: function () { var a = nk(-12, 12), t = mot([25, 50, 20]), b = 100 / t; return { k: "so", viec: "Tính bằng cách hợp lí", de: "(−" + t + ") · " + n1(a) + " · " + b, dap: String(-100 * a), giai: "Nhân (−" + t + ") · " + b + " = −100 trước.<br>(−100) · " + n1(a) + " = <b>" + so(-100 * a) + "</b>." }; } },
      { id: "ppnhan", b: 3, kho: true, tao: function () { var a = nk(-29, 29), x = ng(11, 88), y = 100 - x; return { k: "so", viec: "Đặt thừa số chung để tính nhanh", de: n1(a) + " · " + x + " + " + n1(a) + " · " + y, dap: String(a * 100), giai: "= " + n1(a) + " · (" + x + " + " + y + ") = " + n1(a) + " · 100 = <b>" + so(a * 100) + "</b>." }; } },

      { id: "chia", b: 4, tao: function () { var b = nk(-12, 12), q = nk(-12, 12); if (abs(b) === 1) b *= 6; if (b > 0 && q > 0) q = -q; return { k: "so", de: n1(b * q) + " : " + n1(b) + " = ?", dap: String(q), giai: abs(b * q) + " : " + abs(b) + " = " + abs(q) + ".<br>" + nhanDau(b * q, b) + " Kết quả <b>" + so(q) + "</b>." }; } },
      { id: "timxnhan", b: 4, tao: function () { var a = -ng(2, 9), x = nk(-12, 12); return { k: "so", viec: "Tìm x rồi bấm số", de: "$" + a + "x = " + a * x + "$", dap: String(x), giai: "$x = " + (a * x < 0 ? "(" + a * x + ")" : a * x) + " : (" + a + ")$. " + nhanDau(a * x, a) + "<br>Vậy x = <b>" + so(x) + "</b>." }; } },
      { id: "lauoc", b: 4, tao: function () { var n = -mot([8, 10, 12, 14, 15, 18, 20]), u = uoc(n), d = mot(u.slice(1)) * mot([1, -1]), k = []; for (var i = 2; i < 20; i++) if (n % i) k.push(i * mot([1, -1])); return { k: "chon", de: "Số nào là ước của " + so(n) + "?", dap: so(d), nhieu: tron(k).slice(0, 3).map(so), giai: so(n) + " : " + n1(d) + " = " + so(n / d) + " (chia hết).<br>Các ước của " + so(n) + ": " + u.map(function (x) { return "±" + x; }).join("; ") + "." }; } },
      { id: "laboi", b: 4, tao: function () { var n = -ng(3, 9), d = n * nk(-7, 7), k = []; for (var i = -40; i <= 40; i++) if (i % n) k.push(i); return { k: "chon", de: "Số nào là bội của " + so(n) + "?", dap: so(d), nhieu: tron(k).slice(0, 3).map(so), giai: so(d) + " = " + n1(n) + " · " + n1(d / n) + " nên " + so(d) + " là bội của " + so(n) + "." }; } },
      { id: "demuoc", b: 4, kho: true, tao: function () { var n = -mot([4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18]), u = uoc(n); return { k: "so", de: "Số " + so(n) + " có tất cả bao nhiêu ước nguyên?", dap: String(u.length * 2), giai: "Các ước: " + u.map(function (x) { return "±" + x; }).join("; ") + ".<br>Có " + u.length + " ước dương và " + u.length + " ước âm, tất cả <b>" + u.length * 2 + "</b> ước." }; } }
    ],
    cap: function () {
      var r = [], i, a, b;
      for (i = 0; i < 90; i++) {
        a = nk(-12, 12); b = ng(2, 12);
        if (a + b < 0 || a < 0) r.push([so(a + b), so(a) + " + " + b]);
        if (a < b) r.push([so(a - b), so(a) + " − " + b]);
        if (i % 2) r.push([so(a + b), so(a) + " − (−" + b + ")"]);
        if (i % 3 === 0 && abs(a) > 1 && abs(a * b) < 60) r.push([so(-a * b), n1(a) + " · (−" + b + ")"]);
      }
      return r;
    }
  });
})(window.TOAN);

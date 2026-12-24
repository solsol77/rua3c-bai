/* Lớp 2, chủ đề 2: Phép cộng, phép trừ trong phạm vi 20 */
(function (A) {
  var ng = A.ng, mot = A.mot, tron = A.tron, sai = A.sai;
  /* cộng qua 10: a ≥ b; trừ qua 10: 11..18 trừ đi số có 1 chữ số, hiệu dưới 10 */
  var cong = function () { var a, b; do { a = ng(4, 9); b = ng(2, 9); } while (a + b < 11); return [a, b]; };
  var tru = function () { var s = ng(11, 18), b = ng(s - 9, 9); return [s, b]; };
  var gcong = function (a, b) {
    var l = Math.max(a, b), n = Math.min(a, b), t = 10 - l;
    return "Tách " + n + " thành " + t + " và " + (n - t) + ".<br>" + l + " + " + t + " = 10, rồi 10 + " + (n - t) + " = " + (a + b) + ".<br>Vậy " + a + " + " + b + " = <b>" + (a + b) + "</b>.";
  };
  var gtru = function (s, b) {
    var t = s - 10;
    return b === t ? s + " − " + b + " = 10." : "Tách " + b + " thành " + t + " và " + (b - t) + ".<br>" + s + " − " + t + " = 10, rồi 10 − " + (b - t) + " = " + (s - b) + ".<br>Vậy " + s + " − " + b + " = <b>" + (s - b) + "</b>.";
  };
  var gan = function (d, them) { return sai(d, tron([d - 1, d + 1, d + 2, d - 2].concat(them || []).filter(function (x) { return x > 0 && x <= 20; }))); };
  /* đồ vật kèm từ chỉ đơn vị, đi với việc thêm và bớt */
  var THEM = [["Thỏ", "củ cà rốt", "nhổ thêm"], ["Sóc", "hạt dẻ", "nhặt thêm"], ["Gấu", "hũ mật ong", "được cho thêm"], ["Khỉ", "quả chuối", "hái thêm"], ["Mèo", "cái kẹo", "được cho thêm"], ["Rùa", "vỏ ốc", "nhặt thêm"]];
  var BOT = [["Thỏ", "củ cà rốt", "ăn hết"], ["Sóc", "hạt dẻ", "cho bạn"], ["Khỉ", "quả chuối", "ăn hết"], ["Mèo", "cái kẹo", "cho em"], ["Rùa", "vỏ ốc", "tặng bạn"], ["Gấu", "quả bóng", "làm bay mất"]];
  var HAI = [["Thỏ", "Sóc", "củ cà rốt"], ["Mèo", "Cún", "cái kẹo"], ["Gấu", "Khỉ", "quả táo"], ["Rùa", "Vịt", "vỏ ốc"], ["Nhím", "Sóc", "quả thông"]];

  A.chuong(2, {
    bai: ["Phép cộng qua 10", "Bài toán thêm, bớt", "Phép trừ qua 10", "Bài toán nhiều hơn, ít hơn"],
    the: [
      { b: 0, ten: "Cộng bằng cách làm tròn 10", ghi: "Tách số bé để số lớn đủ 10, rồi cộng phần còn lại.", hinh: A.khung10(8, 5), vd: ["8 + 5: tách 5 thành 2 và 3.", "8 + 2 = 10, rồi 10 + 3 = <b>13</b>."] },
      { b: 0, ten: "Đổi chỗ hai số", ghi: "Đổi chỗ hai số thì tổng không đổi. Em bắt đầu từ số lớn cho dễ.", vd: ["4 + 9 = 9 + 4 = <b>13</b>"] },
      { b: 1, ten: "Thêm thì cộng, bớt thì trừ", ghi: "Đọc kĩ xem số đồ vật tăng lên hay giảm đi.", vd: ["Có 8 quả, hái thêm 6 quả: 8 + 6 = <b>14</b> (quả).", "Có 14 quả, ăn hết 5 quả: 14 − 5 = <b>9</b> (quả)."] },
      { b: 2, ten: "Trừ qua 10", ghi: "Trừ để về 10 trước, rồi trừ tiếp phần còn lại.", hinh: A.khung10(13, 0, 5), vd: ["13 − 5: tách 5 thành 3 và 2.", "13 − 3 = 10, rồi 10 − 2 = <b>8</b>."] },
      { b: 2, ten: "Dùng phép cộng để thử lại", ghi: "Trừ xong, em lấy kết quả cộng với số vừa trừ. Ra số ban đầu là đúng.", vd: ["13 − 5 = 8, thử lại: 8 + 5 = 13 ✔"] },
      { b: 3, ten: "Nhiều hơn", ghi: "Tìm số nhiều hơn thì lấy số đã biết cộng phần hơn.", hinh: A.soDo("Thỏ", 9, "Sóc", 4, "quả"), vd: ["Sóc có 9 + 4 = <b>13</b> (quả)."] },
      { b: 3, ten: "Ít hơn", ghi: "Tìm số ít hơn thì lấy số đã biết trừ phần kém.", hinh: A.soDo("Thỏ", 12, "Sóc", -4, "quả"), vd: ["Sóc có 12 − 4 = <b>8</b> (quả)."] }
    ],
    dang: [
      { id: "cong", b: 0, tao: function () { var c = cong(), a = c[0], b = c[1]; return { k: "so", de: a + " + " + b + " = ?", dap: String(a + b), giai: gcong(a, b) }; } },
      { id: "congchon", b: 0, tao: function () { var c = cong(), a = c[0], b = c[1], s = a + b; return { k: "chon", de: a + " + " + b + " = ?", dap: String(s), nhieu: gan(s, [s - 10]), giai: gcong(a, b) }; } },
      { id: "khung", b: 0, tao: function () { var c = cong(), a = Math.max(c[0], c[1]), b = Math.min(c[0], c[1]); return { k: "so", de: "Có tất cả bao nhiêu chấm tròn?", hinh: A.khung10(a, b), dap: String(a + b), giai: "Có " + a + " chấm vàng và " + b + " chấm xanh.<br>" + gcong(a, b) }; } },
      { id: "lam10", b: 0, tao: function () { var c = cong(), a = Math.max(c[0], c[1]), b = Math.min(c[0], c[1]); if (a + b === 20) b--; var d = a + b - 10; return { k: "chon", de: a + " + " + b + " = 10 + ?", dap: String(d), nhieu: gan(d, [b, a]), giai: gcong(a, b) + "<br>Nên số cần tìm là <b>" + d + "</b>." }; } },
      { id: "thieu", b: 0, tao: function () { var c = cong(), a = c[0], b = c[1]; return { k: "so", viec: "Tìm số còn thiếu", de: a + " + ? = " + (a + b), dap: String(b), giai: "Lấy tổng trừ số đã biết: " + (a + b) + " − " + a + " = <b>" + b + "</b>.<br>Thử lại: " + a + " + " + b + " = " + (a + b) + "." }; } },
      { id: "sosanh", b: 0, tao: function () { var c = cong(), a = c[0], b = c[1], s = a + b, n = s + mot([0, 0, 1, -1, 2, -2]), d = s > n ? ">" : s < n ? "<" : "="; return { k: "chon", giu: true, ds: ["&gt;", "&lt;", "="], viec: "Chọn dấu đúng", de: a + " + " + b + ' <span class="o">?</span> ' + n, dap: d === ">" ? "&gt;" : d === "<" ? "&lt;" : "=", giai: a + " + " + b + " = " + s + ". Ta có " + s + (s > n ? " lớn hơn " : s < n ? " bé hơn " : " bằng ") + n + "." }; } },
      { id: "timtong", b: 0, tao: function () { var c = cong(), s = c[0] + c[1], ds = [], v = 0; while (ds.length < 3 && v++ < 200) { var e = cong(), t = e[0] + " + " + e[1]; if (e[0] + e[1] !== s && ds.indexOf(t) < 0) ds.push(t); } return { k: "chon", de: "Phép tính nào có kết quả bằng " + s + "?", dap: c[0] + " + " + c[1], nhieu: ds, giai: gcong(c[0], c[1]) }; } },
      { id: "dscong", b: 0, tao: function () { var c = cong(), a = c[0], b = c[1], d = Math.random() < 0.5, s = a + b + (d ? 0 : mot(a + b > 11 ? [1, -1] : [1, 2])); return { k: "ds", de: a + " + " + b + " = " + s, dap: d, giai: gcong(a, b) }; } },

      { id: "them", b: 1, tao: function () { var c = cong(), x = mot(THEM); return { k: "so", dv: x[1], de: x[0] + " có " + c[0] + " " + x[1] + ". " + x[0] + " " + x[2] + " " + c[1] + " " + x[1] + " nữa. Hỏi " + x[0] + " có tất cả bao nhiêu " + x[1] + "?", dap: String(c[0] + c[1]), giai: "Có <b>thêm</b> thì ta làm phép cộng.<br>" + gcong(c[0], c[1]) }; } },
      { id: "bot", b: 1, tao: function () { var c = tru(), x = mot(BOT); return { k: "so", dv: x[1], de: x[0] + " có " + c[0] + " " + x[1] + ". " + x[0] + " " + x[2] + " " + c[1] + " " + x[1] + ". Hỏi " + x[0] + " còn lại bao nhiêu " + x[1] + "?", dap: String(c[0] - c[1]), giai: "<b>Bớt đi</b> thì ta làm phép trừ.<br>" + gtru(c[0], c[1]) }; } },
      { id: "chonphep", b: 1, tao: function () { var them = Math.random() < 0.5, c = them ? cong() : tru(), x = mot(them ? THEM : BOT), a = c[0], b = c[1], p = a + " + " + b, t = a + " − " + b; if (b > a) t = b + " − " + a; return { k: "chon", viec: "Chọn phép tính đúng", de: x[0] + " có " + a + " " + x[1] + ". " + x[0] + " " + x[2] + " " + b + " " + x[1] + (them ? " nữa" : "") + ". Hỏi " + x[0] + (them ? " có tất cả" : " còn lại") + " bao nhiêu " + x[1] + "?", dap: them ? p : t, nhieu: [them ? t : p], giai: them ? "Có <b>thêm</b> thì làm phép cộng: " + p + " = " + (a + b) + "." : "<b>Bớt đi</b> thì làm phép trừ: " + t + " = " + (a - b) + "." }; } },
      { id: "haibuoc", b: 1, kho: true, tao: function () { var c = cong(), s = c[0] + c[1], b = ng(s - 9 > 0 ? s - 9 : 1, 9); return { k: "so", de: c[0] + " + " + c[1] + " − " + b + " = ?", dap: String(s - b), giai: "Tính từ trái sang phải: " + c[0] + " + " + c[1] + " = " + s + ", rồi " + s + " − " + b + " = <b>" + (s - b) + "</b>." }; } },

      { id: "tru", b: 2, tao: function () { var c = tru(); return { k: "so", de: c[0] + " − " + c[1] + " = ?", dap: String(c[0] - c[1]), giai: gtru(c[0], c[1]) }; } },
      { id: "truchon", b: 2, tao: function () { var c = tru(), d = c[0] - c[1]; return { k: "chon", de: c[0] + " − " + c[1] + " = ?", dap: String(d), nhieu: gan(d, [d + 3]), giai: gtru(c[0], c[1]) }; } },
      { id: "hinhtru", b: 2, tao: function () { var c = tru(), s = c[0], b = c[1], ds = sai(s + " − " + b, tron([s + " + " + b, s + " − " + (s - b), (s - 1) + " − " + b, s + " − " + (b > 2 ? b - 1 : b + 1)])); return { k: "chon", de: "Hình vẽ cho biết phép tính nào?", hinh: A.khung10(s, 0, b), dap: s + " − " + b, nhieu: ds, giai: "Có " + s + " chấm tròn, gạch bớt " + b + " chấm.<br>" + s + " − " + b + " = " + (s - b) + ", đếm lại còn " + (s - b) + " chấm chưa gạch." }; } },
      { id: "thieutru", b: 2, tao: function () { var c = tru(), s = c[0], b = c[1]; return Math.random() < 0.5 ? { k: "so", viec: "Tìm số còn thiếu", de: s + " − ? = " + (s - b), dap: String(b), giai: "Lấy " + s + " − " + (s - b) + " = <b>" + b + "</b>.<br>Thử lại: " + s + " − " + b + " = " + (s - b) + "." } : { k: "so", viec: "Tìm số còn thiếu", de: "? − " + b + " = " + (s - b), dap: String(s), giai: "Lấy kết quả cộng số trừ: " + (s - b) + " + " + b + " = <b>" + s + "</b>.<br>Thử lại: " + s + " − " + b + " = " + (s - b) + "." }; } },
      { id: "xep", b: 2, tao: function () { var c = tru(), d = c[0] - c[1], ds = tron([11, 12, 13, 14, 15, 16, 17, 18]).slice(0, 2).concat(tron([2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (x) { return x !== d; }))[0], d).sort(function (a, b) { return a - b; }); return { k: "xep", de: "Xếp các số từ bé đến lớn", ds: ds, giai: "Số có một chữ số bé hơn số có hai chữ số. Hai số cùng có 1 chục thì so chữ số hàng đơn vị." }; } },
      { id: "dstru", b: 2, tao: function () { var c = tru(), h = c[0] - c[1], d = Math.random() < 0.5; return { k: "ds", de: c[0] + " − " + c[1] + " = " + (d ? h : h + mot(h > 2 ? [1, -1] : [1, 2])), dap: d, giai: gtru(c[0], c[1]) }; } },

      { id: "nhieu", b: 3, tao: function () { var c = cong(), x = mot(HAI); return { k: "so", dv: x[2], de: x[0] + " có " + c[0] + " " + x[2] + ". " + x[1] + " có nhiều hơn " + x[0] + " " + c[1] + " " + x[2] + ". Hỏi " + x[1] + " có bao nhiêu " + x[2] + "?", hinh: A.soDo(x[0], c[0], x[1], c[1], x[2]), dap: String(c[0] + c[1]), giai: x[1] + " có <b>nhiều hơn</b>, ta lấy " + c[0] + " + " + c[1] + ".<br>" + gcong(c[0], c[1]) }; } },
      { id: "it", b: 3, tao: function () { var c = tru(), x = mot(HAI); return { k: "so", dv: x[2], de: x[0] + " có " + c[0] + " " + x[2] + ". " + x[1] + " có ít hơn " + x[0] + " " + c[1] + " " + x[2] + ". Hỏi " + x[1] + " có bao nhiêu " + x[2] + "?", hinh: A.soDo(x[0], c[0], x[1], -c[1], x[2]), dap: String(c[0] - c[1]), giai: x[1] + " có <b>ít hơn</b>, ta lấy " + c[0] + " − " + c[1] + ".<br>" + gtru(c[0], c[1]) }; } },
      { id: "hon", b: 3, tao: function () { var c = tru(), x = mot(HAI), d = c[0] - c[1]; return { k: "chon", de: x[0] + " có " + c[0] + " " + x[2] + ", " + x[1] + " có " + c[1] + " " + x[2] + ". Hỏi " + x[0] + " có nhiều hơn " + x[1] + " mấy " + x[2] + "?", dap: String(d), nhieu: gan(d, [d + 3]), giai: "Muốn biết hơn bao nhiêu, ta lấy số lớn trừ số bé.<br>" + gtru(c[0], c[1]) }; } },
      { id: "nguoc", b: 3, kho: true, tao: function () { var c = tru(), x = mot(HAI); return { k: "so", dv: x[2], de: x[0] + " có " + c[0] + " " + x[2] + ". " + x[0] + " có nhiều hơn " + x[1] + " " + c[1] + " " + x[2] + ". Hỏi " + x[1] + " có bao nhiêu " + x[2] + "?", dap: String(c[0] - c[1]), giai: x[0] + " nhiều hơn " + x[1] + " cũng là " + x[1] + " ít hơn " + x[0] + ". Vậy phải làm phép trừ.<br>" + gtru(c[0], c[1]) }; } }
    ],
    cap: function () {
      var r = [], a, s, b;
      for (a = 2; a <= 9; a++) for (b = 2; b <= 9; b++) if (a + b >= 11) r.push([String(a + b), a + " + " + b, "cong"]);
      for (s = 11; s <= 18; s++) for (b = s - 9; b <= 9; b++) r.push([String(s - b), s + " − " + b, "tru"]);
      return r;
    }
  });
})(window.TOAN);

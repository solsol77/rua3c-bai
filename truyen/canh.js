/* Truyện tranh bé chọn đường đi – phần vẽ cảnh. Khung 400 × 300, nhân vật đứng ở nửa dưới (y từ 130),
   trời/tường vẽ tràn lên trên (y tới -400) để khung cao thêm khi lời thoại dài. Mỗi cảnh: hàm trả về chuỗi SVG. */
window.CANH = (function () {
  var K = {};
  var r = function (x, y, w, h, f, them) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (them || "") + "/>"; };
  var d = function (p, f, them) { return '<path d="' + p + '" fill="' + (f || "none") + '" ' + (them || "") + "/>"; };
  var o = function (x, y, a, f, them) { return '<circle cx="' + x + '" cy="' + y + '" r="' + a + '" fill="' + f + '" ' + (them || "") + "/>"; };
  var e = function (x, y, a, b, f, them) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (them || "") + "/>"; };
  var net = 'stroke="#22304a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var chu = function (x, y, c, t, f, them) { return '<text x="' + x + '" y="' + y + '" font-size="' + c + '" fill="' + (f || "#22304a") + '" text-anchor="middle" font-family="TruyenTranh,system-ui,sans-serif" ' + (them || "") + ">" + t + "</text>"; };
  /* hình nhân vật, đồ vật: goc = thư mục hình; o: {lat: quay mặt, xoay: độ, cd: tên chuyển động} */
  K.goc = "../hinh/";
  /* tên có dấu "/" là hình của mảng khác, tính từ gốc kho: "tieng-anh-3/hinh/book" */
  K.duong_hinh = function (n) { return (n.indexOf("/") > 0 ? K.goc.replace(/truyen\/$|hinh\/$/, "") + "../" + n : K.goc + n) + ".svg"; };
  /* viết gọn một ô tranh; ba chỗ đứng quen dùng: trái, phải, giữa */
  K.o = function (canh, dan, vat, loi, cao) { var o = { canh: canh, dan: dan, vat: vat || [], loi: loi || [] }; if (cao) o.cao = cao; return o; };
  K.tr = function (n, q) { return [n, 14, 166, 120, q]; };
  K.ph = function (n, q) { return [n, 264, 166, 120, q]; };
  K.gi = function (n, q) { return [n, 138, 162, 124, q]; };
  K.vat = function (v) {
    var x = v[1], y = v[2], w = v[3], q = v[4] || {}, t = "", lat = v[0] === "rua" ? !q.lat : q.lat;   /* hình rùa gốc quay sang trái, mặc định cho quay phải */
    if (q.xoay) t += "rotate(" + q.xoay + " " + (x + w / 2) + " " + (y + w / 2) + ") ";
    if (lat) t += "translate(" + (2 * x + w) + " 0) scale(-1 1)";
    var h = typeof v[0] === "function" ? v[0](x, y, w) : '<image href="' + K.duong_hinh(v[0]) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>';
    if (t) h = '<g transform="' + t + '">' + h + "</g>";
    return q.cd ? '<g class="cd-' + q.cd + '">' + h + "</g>" : h;
  };
  /* chữ tiếng động kiểu truyện tranh */
  K.tieng = function (t, x, y, c, xoay, mau) { return function () { return '<g transform="rotate(' + (xoay || -8) + " " + x + " " + y + ')">' + chu(x, y, c, t, mau || "#ffd21f", 'stroke="#22304a" stroke-width="7" paint-order="stroke" stroke-linejoin="round" font-weight="700"') + "</g>"; }; };

  var troi = function (a, b) { var i = "g" + a.slice(1) + b.slice(1); return '<linearGradient id="' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>' + r(-10, -400, 420, 400, a) + r(-10, -1, 420, 302, "url(#" + i + ")"); };
  var hinh = function (n, x, y, w) { return K.vat([n, x, y, w]); };

  /* ---- lớp nhỏ ---- */
  K.congvien = function () {
    return troi("#8fd6ff", "#e2f6ff") + hinh("may", 285, 40, 80) + d("M-10 190Q70 140 160 180T410 165V310H-10z", "#a6dd84") + hinh("cay", -18, 95, 120) + hinh("cay", 312, 105, 105) +
      d("M-10 225Q120 195 230 218T410 212V310H-10z", "#7cc957") + hinh("hoa", 22, 262, 24) + hinh("huongduong", 362, 240, 34) + hinh("hoa", 330, 268, 20);
  };
  K.song = function () {
    return troi("#9adcff", "#eafaff") + d("M-10 170Q90 130 190 165T410 150V310H-10z", "#a6dd84") + hinh("thong", 330, 85, 90) + hinh("thong", 285, 108, 64) + hinh("cay", -20, 90, 100) +
      d("M205 158C240 175 150 185 190 205S410 220 410 250V310H60C70 260 130 235 120 205S180 170 205 158z", "#4fb4ec") + d("M205 158C240 175 150 185 190 205S410 220 410 250", "", 'stroke="#fff" stroke-width="4" opacity=".7"') +
      d("M210 262q16-9 32 0t32 0M310 285q14-8 28 0t28 0", "", 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"') + d("M-10 215Q70 215 112 240T70 310H-10z", "#7cc957");
  };
  /* thuyền: buom = "" (chưa có), "buom", hoặc tên hình dùng làm buồm */
  K.thuyen = function (buom) {
    return function (x, y, w) {
      var s = w / 160;
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d("M80 0V104", "", 'stroke="#7a4a21" stroke-width="7" stroke-linecap="round"') +
        (buom === "buom" ? d("M87 6L146 84H87zM73 20L28 84H73z", "#ff6b57", net) : buom ? K.vat([buom, 84, 8, 74, { xoay: 12 }]) : "") + d("M8 98H152L132 138H30z", "#c9823f", net) + d("M16 113H144", "", 'stroke="#8d5526" stroke-width="4"') + "</g>";
    };
  };
  K.bien = function () {
    return troi("#8fd6ff", "#e8f9ff") + o(345, 45, 24, "#ffd84d") + r(-10, 140, 420, 75, "#39a3e0") + d("M10 160q14-8 28 0t28 0M150 172q14-8 28 0t28 0M300 158q14-8 28 0t28 0", "", 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"') +
      d("M-10 205Q50 192 110 206T230 204T410 200V310H-10z", "#fff") + d("M-10 212Q50 199 110 213T230 211T410 207V310H-10z", "#ffe0a0") + e(60, 280, 18, 4, "#edc67c") + e(330, 288, 24, 4, "#edc67c") + hinh("dua", -28, 95, 130);
  };
  K.khoi = function () { return troi("#8fd6ff", "#e8f9ff") + o(60, 40, 24, "#ffd84d") + hinh("may", 290, 30, 80) + r(-10, 170, 420, 140, "#39a3e0") + d("M20 195q14-8 28 0t28 0M290 190q14-8 28 0t28 0M330 215q12-7 24 0t24 0", "", 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"'); };
  K.songtruoc = function () { return d("M-10 262q26-18 52 0t52 0 52 0 52 0 52 0 52 0 52 0 52 0V310H-10z", "#2387c9") + d("M-10 262q26-18 52 0t52 0 52 0 52 0 52 0 52 0 52 0 52 0", "", 'stroke="#fff" stroke-width="4" opacity=".85"'); };
  K.duong = function () {
    return troi("#8fd6ff", "#eafaff") + hinh("may", 40, 30, 74) + d("M-10 165Q90 125 200 160T410 145V310H-10z", "#a6dd84") + hinh("cay", 300, 85, 105) + hinh("thong", 8, 92, 86) + d("M-10 200Q200 170 410 190V310H-10z", "#7cc957") +
      d("M-10 222Q200 192 410 212V296Q200 276 -10 306z", "#6d7688") + d("M-10 264Q200 234 410 254", "", 'stroke="#fff" stroke-width="5" stroke-dasharray="26 20"');
  };
  K.tiem = function () {
    var s = "", i; for (i = 0; i < 9; i++) s += d("M" + (i * 46 - 8) + " 40h46v34a23 18 0 0 1-46 0z", i % 2 ? "#fff" : "#ff6b57", net);
    return r(-10, -400, 420, 710, "#ffe9c7") + r(-10, -400, 420, 440, "#ffd9a0") + s + r(28, 118, 70, 56, "#bfe8ff", net + ' rx="6"') + d("M63 118v56M28 146h70", "", net) + r(-10, 232, 420, 80, "#b9713a") + r(-10, 224, 420, 16, "#e09a57", net);
  };
  K.doicauvong = function () {
    var m = ["#ff5a4f", "#ff9f3f", "#ffd84d", "#62c462", "#4aa8ee", "#9a6be0"];
    return troi("#a5def9", "#f0fbff") + m.map(function (c, i) { return d("M" + (30 + i * 13) + " 230A" + (170 - i * 13) + " " + (170 - i * 13) + " 0 0 1 " + (370 - i * 13) + " 230", "", 'stroke="' + c + '" stroke-width="14"'); }).join("") +
      d("M-10 215Q100 165 210 200T410 190V310H-10z", "#a6dd84") + d("M-10 245Q140 215 260 238T410 232V310H-10z", "#7cc957") + hinh("hoa", 30, 262, 24) + hinh("huongduong", 352, 246, 34) + hinh("hoa", 180, 275, 18);
  };

  /* ---- lớp lớn: buổi tối ở trường ---- */
  var dem = "#2b2f63", tuong = "#3b3f7a", san = "#23264d", sang = "#ffd76a";
  var cuaso = function (x, y) { return r(x, y, 76, 88, "#141a3d", 'stroke="#6b70b5" stroke-width="5"') + hinh("trang", x + 20, y + 14, 34) + d("M" + (x + 38) + " " + y + "v88M" + x + " " + (y + 44) + "h76", "", 'stroke="#6b70b5" stroke-width="4"'); };
  var phong = function () { return r(-10, -400, 420, 710, tuong) + r(-10, 222, 420, 90, san) + r(-10, 216, 420, 8, "#6b70b5"); };
  K.phong = function () { return phong() + cuaso(20, 60) + r(300, 72, 70, 88, "#4a4f92", 'stroke="#6b70b5" stroke-width="4"') + hinh("covua", 312, 88, 46); };
  /* tủ kính ở giữa phòng; co = có cúp bên trong */
  K.tu = function (co) {
    return function (x, y, w) {
      var s = w / 120;
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d("M60 -6L-30 170H150z", sang, 'opacity=".16"') + r(14, 100, 92, 50, "#6a4a2f", net) + (co ? hinh("cup", 26, 26, 68) : e(60, 98, 26, 6, "#ffd76a", 'opacity=".6"')) + r(14, 8, 92, 92, "#bfe8ff", 'fill-opacity=".22" stroke="#d8f1ff" stroke-width="4"') + d("M26 60L56 18M30 84L84 18", "", 'stroke="#fff" stroke-width="4" opacity=".5"') + r(40, 114, 40, 20, "#22304a", 'rx="4"') + chu(60, 130, 16, "* * *", sang) + "</g>";
    };
  };
  K.hanhlang = function () {
    var s = r(-10, -400, 420, 710, tuong) + d("M-10 310L150 160H250L410 310z", san) + r(150, 60, 100, 100, "#525899") + r(166, 78, 30, 82, "#8f96c9", net) + r(204, 78, 30, 82, "#8f96c9", net) + o(242, 118, 4, sang) + chu(200, 72, 15, "THANG MÁY", sang);
    [[0, 34], [48, 26], [88, 19], [120, 14]].forEach(function (t, i) { var y = 60 + i * 9, h = 178 - i * 34; s += r(t[0], y, t[1], h, i % 2 ? "#5e8fb5" : "#6fa3c9", net) + r(400 - t[0] - t[1], y, t[1], h, i % 2 ? "#b5766a" : "#c98a7d", net); });
    return s + d("M120 306C170 260 170 220 186 164M168 306C196 260 196 220 204 164", "", 'stroke="' + sang + '" stroke-width="5" stroke-dasharray="9 7" opacity=".85"');
  };
  /* robot dọn phòng tự vẽ; cup = đội chiếc cúp */
  K.robot = function (cup, mau) {
    return function (x, y, w) {
      var s = w / 100;
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + (cup ? K.vat(["cup", 22, -36, 56]) : "") + e(50, 74, 46, 8, "#000", 'opacity=".3"') + d("M6 44C6 8 94 8 94 44V58Q94 70 82 70H18Q6 70 6 58z", mau || "#e9edff", net) + r(20, 26, 60, 26, "#22304a", 'rx="13"') + o(38, 39, 6, "#6ff2d0") + o(62, 39, 6, "#6ff2d0") + d("M50 16V4", "", net) + o(50, 3, 5, "#ff6b57") + o(24, 72, 7, "#22304a") + o(76, 72, 7, "#22304a") + d("M8 66l-8 10M92 66l8 10", "", 'stroke="' + sang + '" stroke-width="5" stroke-linecap="round"') + "</g>";
    };
  };
  /* bạn học sinh: hình gốc chỉ có đầu, vẽ thêm vai áo */
  K.nguoi = function (dau, ao) { return function (x, y, w) { return K.ban(x, y, w, dau, ao); }; };
  K.ban = function (x, y, w, dau, ao) { var s = w / 100; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d("M14 100C14 74 34 70 50 70S86 74 86 100z", ao || "#3f8fd8", net) + d("M40 71l10 12 10-12", "#fff", net) + hinh(dau || "doitruong", 13, 0, 74) + "</g>"; };
  /* phòng camera: anh = đã có ảnh rõ */
  K.camera = function (anh) {
    return function () {
      var s = r(-10, -400, 420, 710, "#20234a") + r(-10, 232, 420, 80, "#171a38");
      s += r(100, 40, 200, 136, "#11142c", 'stroke="#7d84c9" stroke-width="8" rx="8"') + (anh ? r(108, 48, 184, 120, "#5a7d6e") + d("M108 168L170 108H230L292 168z", "#46635a") + d("M158 158c0-46 84-46 84 0z", "#10231c") + o(172, 159, 7, "#10231c") + o(228, 159, 7, "#10231c") + d("M200 122v-14", "", 'stroke="#10231c" stroke-width="5"') + chu(140, 66, 13, "17:42:36", "#d6ffe9") : r(108, 48, 184, 120, "#1b3a30") + d("M108 70h184M108 98h184M108 130h184", "", 'stroke="#2c5a4b" stroke-width="8"') + chu(200, 118, 20, "CHỜ ẢNH…", "#8fe3c0"));
      return s + r(8, 66, 76, 56, "#11142c", 'stroke="#7d84c9" stroke-width="5" rx="6"') + chu(46, 100, 20, "A", "#8fe3c0") + r(316, 66, 76, 56, "#11142c", 'stroke="#7d84c9" stroke-width="5" rx="6"') + chu(354, 100, 20, "B", "#8fe3c0") + r(60, 214, 280, 20, "#4a4f92", net);
    };
  };
  K.banviet = function (chuGiay) {
    return function () {
      return r(-10, -400, 420, 710, "#26294f") + d("M330 60L150 310H410V200z", sang, 'opacity=".2"') + r(-10, 170, 420, 140, "#7a4f2c") + r(-10, 164, 420, 10, "#a06c3f") + d("M300 170V110Q300 70 336 66", "", 'stroke="#c9d0ff" stroke-width="7" stroke-linecap="round"') + d("M318 52L362 72L338 92z", "#ff6b57", net) +
        '<g transform="rotate(-4 200 225)">' + r(110, 186, 180, 90, "#fff8df", net) + (chuGiay ? chu(200, 246, 44, chuGiay, "#c2413a", 'font-weight="700" letter-spacing="8"') : d("M130 212h70M130 232h100M130 252h84", "", 'stroke="#22304a" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 8"')) + "</g>" + hinh("sach", 8, 118, 76);
    };
  };
  K.cong = function () {
    return r(-10, -400, 420, 710, "#1c2150") + hinh("trang", 320, 14, 46) + o(60, 20, 2, "#fff") + o(140, 50, 2, "#fff") + o(240, 26, 2, "#fff") + r(-10, 230, 420, 80, "#30345f") + [140, 172, 204, 236, 268, 300, 332, 364, 396].map(function (x) { return r(x, 96, 7, 140, "#8089c9"); }).join("") + r(130, 112, 280, 8, "#8089c9") + r(130, 206, 280, 8, "#8089c9") + r(256, 148, 34, 28, sang, net) + d("M264 148v-10a9 9 0 0 1 18 0v10", "", 'stroke="#ffd76a" stroke-width="5"') +
      r(-10, 60, 130, 180, "#c98a5a", net) + d("M-20 62L56 22L132 62z", "#a3483c", net) + r(22, 86, 74, 70, "#ffe9a8", net);
  };
  K.xuong = function () {
    return r(-10, -400, 420, 710, "#2c4a63") + r(-10, 226, 420, 90, "#1e3447") + r(20, 70, 150, 8, "#d9a066") + r(20, 124, 150, 8, "#d9a066") + hinh("hopdo", 30, 26, 44) + hinh("pin", 84, 32, 38) + hinh("denpin", 128, 34, 36) + hinh("thung", 30, 82, 42) + hinh("choi", 90, 84, 40) + r(196, 48, 184, 104, "#10231c", 'stroke="#9fc4dd" stroke-width="7" rx="6"') + chu(288, 76, 17, window.TRUYEN_LOP === 6 ? "NHẬT KÝ ROBOT 3" : "SỔ GHI MÁY", "#6ff2d0") + d("M214 96h96M214 114h140M214 132h70", "", 'stroke="#3f8f7a" stroke-width="6" stroke-linecap="round"');
  };
  K.thangmay = function (so) {
    return function () {
      return r(-10, -400, 420, 710, "#4a4f7a") + r(100, 20, 200, 230, "#c5cbe6", net) + r(112, 66, 86, 184, "#9aa3cc", net) + r(202, 66, 86, 184, "#9aa3cc", net) + r(156, 28, 88, 30, "#11142c", 'rx="5"') + chu(200, 51, 24, so, "#ff8a5c") + r(-10, 246, 420, 64, "#2b2e52") + r(316, 120, 34, 64, "#22253f", net) + d("M333 128l9 14h-18z", sang) + d("M333 176l9-14h-18z", sang);
    };
  };
  K.cuaham = function () {
    return r(-10, -400, 420, 710, "#34384a") + d("M-10 40h420M-10 100h420M-10 160h420M60 40v60M200 40v60M330 40v60M20 100v60M350 100v60", "", 'stroke="#262938" stroke-width="4"') + r(-10, 240, 420, 70, "#1f2230") + r(110, 44, 180, 204, "#6d7690", 'stroke="#1b1e2c" stroke-width="6" rx="8"') + r(136, 78, 128, 100, "#22253f", 'rx="8"') + d("M160 100h28v28h-28zM232 100l16 28h-32zM164 142h30l-8 24h-30zM240 142l14 13-14 13-14-13z", "", 'stroke="#6ff2d0" stroke-width="4" stroke-linejoin="round"') + o(270, 212, 7, sang) + chu(200, 34, 20, "KHO TẦNG −2", sang);
  };
  K.kho = function () {
    return r(-10, -400, 420, 710, "#383c52") + d("M200 -20L60 310H340z", sang, 'opacity=".22"') + d("M200 -400V-14", "", 'stroke="#1b1e2c" stroke-width="4"') + o(200, -4, 14, sang) + r(-10, 234, 420, 76, "#24273a") + r(8, 90, 104, 8, "#8d7355") + r(8, 160, 104, 8, "#8d7355") + r(14, 90, 6, 150, "#8d7355") + r(100, 90, 6, 150, "#8d7355") + hinh("gaubong", 18, 46, 44) + hinh("thung", 60, 48, 42) + hinh("sach", 24, 116, 44) + hinh("thung", 62, 180, 56) + hinh("thung", 316, 170, 74) + hinh("thung", 336, 118, 54);
  };
  K.sankhau = function (co, bang) {   /* co: có cúp; bang: chữ trên phông, có thì không vẽ dấu hỏi */
    return function () {
      return r(-10, -400, 420, 710, "#7a2338") + r(50, -400, 300, 640, "#ffe9b5") + d("M200 -60L110 240H290z", "#fff", 'opacity=".6"') + d("M-10 -400H70Q80 60 34 240H-10zM410 -400H330Q320 60 366 240H410z", "#b8304a", net) + r(-10, 236, 420, 74, "#a8703f") + r(-10, 230, 420, 10, "#d79a5e") + r(160, 190, 80, 48, "#6a4a2f", net) + (co ? hinh("cup", 162, 116, 76) : bang ? "" : chu(200, 178, 60, "?", "#c2413a", 'font-weight="700"')) + chu(200, 32, 24, bang || "LỄ TRAO GIẢI", "#a3283f", 'font-weight="700"');
    };
  };
  /* ---- cảnh dùng chung cho truyện các lớp khác ---- */
  K.lophoc = function () {
    return r(-10, -400, 420, 710, "#ffeec2") + r(110, 50, 180, 104, "#2f7d5b", 'stroke="#a8703f" stroke-width="8"') + d("M130 84h70M130 106h110M130 128h50", "", 'stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"') + r(20, 60, 60, 74, "#bfe8ff", net) + d("M50 60v74M20 97h60", "", net) + r(320, 60, 60, 74, "#bfe8ff", net) + d("M350 60v74M320 97h60", "", net) + r(-10, 226, 420, 90, "#d79a5e") + r(-10, 220, 420, 9, "#a8703f");
  };
  K.nha = function () {
    return r(-10, -400, 420, 710, "#d9e8ff") + r(40, 60, 84, 80, "#8fd6ff", net) + d("M82 60v80M40 100h84", "", net) + d("M30 52h104l-8 50q-10-30-18-40H56q-8 10-18 40z", "#ff9f8a", net) + r(260, 70, 100, 60, "#fff", net) + d("M268 122l24-30 18 18 14-12 28 24z", "#7cc957") + r(-10, 222, 420, 90, "#e0b98a") + r(-10, 216, 420, 8, "#fff") + e(200, 275, 130, 22, "#ff9f8a", 'opacity=".7"');
  };
  K.trangtrai = function () {
    return troi("#8fd6ff", "#eafaff") + hinh("may", 40, 26, 70) + d("M-10 180Q120 140 410 175V310H-10z", "#a6dd84") + d("M286 176V112L336 78L386 112V176z", "#d8574a", net) + r(318, 130, 36, 46, "#fff", net) + d("M318 130l36 46M354 130l-36 46", "", net) + d("M-10 215Q200 190 410 212V310H-10z", "#7cc957") + [0, 1, 2, 3, 4].map(function (i) { return r(10 + i * 44, 158, 9, 54, "#fff", net); }).join("") + r(2, 168, 200, 8, "#fff", net) + r(2, 190, 200, 8, "#fff", net);
  };
  K.sanchoi = function () {
    return troi("#8fd6ff", "#e2f6ff") + r(120, 66, 270, 120, "#ffd98a", net) + d("M108 68L255 24L402 68z", "#ff8a6b", net) + [140, 200, 290, 345].map(function (x) { return r(x, 90, 34, 36, "#bfe8ff", net); }).join("") + r(240, 124, 40, 62, "#b9713a", net) + hinh("cay", -26, 80, 120) + d("M-10 185H410V310H-10z", "#9bd67a") + d("M-10 232Q200 214 410 234V310H-10z", "#7cc957");
  };
  K.pho = function () {
    var m = [["#ffb59e", 0, 80, 70], ["#bfe3c0", 76, 50, 74], ["#ffe08a", 156, 86, 82], ["#c9c4f2", 244, 40, 72], ["#ffc2d1", 322, 72, 80]];
    return troi("#8fd6ff", "#f0fbff") + m.map(function (b) { var s = r(b[1], b[2], b[3], 200 - b[2], b[0], net), i, j; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) s += r(b[1] + 13 + i * 32, b[2] + 14 + j * 34, 16, 20, "#fff", 'stroke="#22304a" stroke-width="2"'); return s; }).join("") + r(-10, 198, 420, 112, "#c8ced8") + r(-10, 246, 420, 64, "#6d7688") + d("M-10 280H410", "", 'stroke="#fff" stroke-width="5" stroke-dasharray="26 20"');
  };
  K.thuvien = function () {
    var s = r(-10, -400, 420, 710, "#e9d6bd"), i, j, c = ["#d8574a", "#3f8fd8", "#ffd15c", "#62b36b", "#8b6bc9"];
    for (j = 0; j < 3; j++) { s += r(20, 34 + j * 60, 360, 56, "#8d5a34", net); for (i = 0; i < 22; i++) s += r(28 + i * 16, 44 + j * 60 + (i * 7 % 3) * 4, 12, 42 - (i * 7 % 3) * 4, c[(i * 3 + j) % 5]); }
    return s + r(-10, 224, 420, 90, "#c08a56") + r(-10, 218, 420, 8, "#8d5a34");
  };
  K.traidem = function () {
    return r(-10, -400, 420, 710, "#1e2a5a") + hinh("trang", 320, 16, 48) + [[50, 30], [120, 60], [210, 24], [270, 70]].map(function (p) { return o(p[0], p[1], 2.5, "#fff"); }).join("") + d("M-10 180L80 90L170 180L250 110L410 190V310H-10z", "#2c3b74") + hinh("thong", 0, 96, 100) + hinh("thong", 330, 100, 90) + d("M-10 215Q200 195 410 215V310H-10z", "#31543f") + e(200, 262, 90, 16, "#ffb84a", 'opacity=".35"');
  };
  K.baotang = function () {
    return r(-10, -400, 420, 710, "#4a3f63") + [20, 330].map(function (x) { return r(x, -400, 44, 640, "#8b7fb0", net) + r(x - 6, 208, 56, 16, "#a99dcf", net); }).join("") + r(110, 46, 74, 58, "#ffe9b5", 'stroke="#d9a441" stroke-width="6"') + d("M114 98l22-28 16 16 12-10 16 22z", "#62b36b") + r(216, 46, 74, 58, "#bfe8ff", 'stroke="#d9a441" stroke-width="6"') + o(253, 75, 14, "#ff8a6b") + r(-10, 226, 420, 90, "#2e2744") + r(-10, 220, 420, 8, "#8b7fb0") + d("M160 226L120 310H280L240 226z", "#a83a4d");
  };
  K.hang = function () {
    return r(-10, -400, 420, 710, "#2b2438") + d("M40 310Q20 60 200 40T360 310z", "#4a3f5c") + d("M90 310Q80 110 200 96T310 310z", "#5e5074") + d("M60 -10l18 70 18-70zM150 -10l14 50 14-50zM250 -10l20 78 20-78zM330 -10l14 54 14-54z", "#1d1828") + d("M-10 240Q200 222 410 242V310H-10z", "#1d1828") + o(30, 150, 9, "#ffb84a") + o(30, 150, 26, "#ffb84a", 'opacity=".25"') + o(372, 150, 9, "#ffb84a") + o(372, 150, 26, "#ffb84a", 'opacity=".25"');
  };
  K.dao = function () {
    return r(-10, -400, 420, 710, "#233a73") + hinh("trang", 316, 14, 48) + r(-10, 140, 420, 80, "#2f64a8") + d("M20 165q14-8 28 0t28 0M280 160q14-8 28 0t28 0", "", 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"') + d("M110 175L190 66L230 112L252 92L310 175z", "#46506e", net) + d("M-10 205Q200 176 410 208V310H-10z", "#c9a873") + hinh("dua", 300, 92, 120);
  };
  K.tau = function () {
    return r(-10, -400, 420, 710, "#7a4a35") + r(30, 36, 150, 100, "#1c2150", 'stroke="#d9a441" stroke-width="7" rx="10"') + r(220, 36, 150, 100, "#1c2150", 'stroke="#d9a441" stroke-width="7" rx="10"') + hinh("trang", 300, 50, 34) + d("M34 132L80 90L120 118L150 96L176 132zM224 132L270 100L320 126L366 104V132z", "#2c3b74") + r(-10, 170, 420, 60, "#a83a4d", net) + r(-10, 228, 420, 84, "#4e2d20");
  };
  K.phongtn = function () {
    return r(-10, -400, 420, 710, "#d5ecee") + r(24, 60, 150, 8, "#7fa7ad") + r(24, 120, 150, 8, "#7fa7ad") + [["#ff8a6b", 36], ["#62b36b", 74], ["#8b6bc9", 112]].map(function (b) { return d("M" + b[1] + " 60v-12l-8-18h24l-8 18v12z", b[0], net); }).join("") + hinh("ongnghiem", 40, 76, 44) + hinh("ongnghiem", 100, 76, 44) + r(210, 40, 170, 96, "#2f4a63", net) + d("M226 112l26-34 24 20 30-40 34 26", "", 'stroke="#6ff2d0" stroke-width="5" stroke-linejoin="round"') + r(-10, 220, 420, 16, "#fff", net) + r(-10, 234, 420, 80, "#9cc3c8");
  };
  K.tramvutru = function () {
    return r(-10, -400, 420, 710, "#39415f") + r(70, 30, 260, 126, "#0b0e24", 'stroke="#aeb8e0" stroke-width="9" rx="60"') + hinh("saotho", 100, 54, 70) + hinh("traidat", 250, 78, 46) + [[190, 60], [210, 120], [236, 52], [150, 136], [300, 60]].map(function (p) { return o(p[0], p[1], 2.5, "#fff"); }).join("") + r(8, 60, 44, 84, "#22304a", net) + o(30, 82, 7, "#ff6b57") + o(30, 104, 7, "#ffd76a") + o(30, 126, 7, "#6ff2d0") + r(348, 60, 44, 84, "#22304a", net) + d("M356 122l8-20 8 12 10-30", "", 'stroke="#6ff2d0" stroke-width="4"') + r(-10, 224, 420, 90, "#232842") + r(-10, 216, 420, 9, "#aeb8e0");
  };
  K.laudai = function () {
    return r(-10, -400, 420, 710, "#5a5470") + d("M-10 40h420M-10 90h420M-10 140h420M-10 190h420M60 40v50M180 40v50M300 40v50M120 90v50M240 90v50M360 90v50M60 140v50M300 140v50", "", 'stroke="#4a4560" stroke-width="4"') + d("M150 216V110Q200 50 250 110V216z", "#7a4a2f", net) + d("M200 78V216M150 150H250", "", net) + o(238, 160, 5, "#ffd76a") + r(60, 80, 34, 70, "#a83a4d", net) + r(306, 80, 34, 70, "#3f64a8", net) + r(-10, 222, 420, 90, "#3a3548") + hinh("lua", 20, 100, 34) + hinh("lua", 350, 100, 34);
  };
  /* bảng ghi manh mối: dòng chữ hoặc hình SVG đặt giữa cảnh */
  K.bang = function (dong, mau) { return function () { var h = dong.length * 30 + 20; return r(100, 150, 200, h, mau || "#fff8df", net + ' rx="6"') + dong.map(function (t, i) { return chu(200, 180 + i * 30, 24, t, "#22304a"); }).join(""); }; };
  K.toi = function () { return '<rect x="-10" y="-400" width="420" height="710" fill="#0b0e24" opacity=".45"/>'; };
  return K;
})();

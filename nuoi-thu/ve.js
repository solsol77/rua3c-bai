/* Hình thú, đồ mặc và cảnh nền: tự vẽ bằng SVG, không dùng hình ngoài.
   VE.thu({loai, bac: 0–4 (0 = trứng), mat: "vui"|"ngu"|"thich"|"an"|"khoc", mac: {dau, mat, co, lung, tay}}) → chuỗi <svg>
   VE.canh(mã) → chuỗi <svg> nền. Thêm loài: thêm dòng ở LOAI và nhánh trong tai()/duoi(). */
window.VE = (function () {
  var V = {};
  /* c màu chính, d màu đậm, b bụng, t: nhóm lớp nhỏ / lớp lớn, k biểu tượng nhỏ ở trang học */
  V.LOAI = {
    rua: { ten: "Rùa", c: "#8fd16f", d: "#4f9a3c", b: "#fff0c2", p: "#c98a4b", nhom: "be", k: "🐢" },
    meo: { ten: "Mèo", c: "#ffb866", d: "#d9822b", b: "#fff3df", p: "#ff9fb0", nhom: "be", k: "🐱" },
    cun: { ten: "Cún", c: "#e9c79b", d: "#a4703c", b: "#fff7ea", p: "#8a5a2f", nhom: "be", k: "🐶" },
    tho: { ten: "Thỏ", c: "#f7f3fb", d: "#b7a3cf", b: "#fff", p: "#ffb3cb", nhom: "be", k: "🐰" },
    rong: { ten: "Rồng", c: "#4cc3a5", d: "#1f7f6b", b: "#fbe8a6", p: "#ff8a5c", nhom: "lon", k: "🐲" },
    cao: { ten: "Cáo", c: "#ff8b4a", d: "#b9501b", b: "#fff4e8", p: "#4a2b1d", nhom: "lon", k: "🦊" },
    cu: { ten: "Cú", c: "#8f7ae0", d: "#5341a3", b: "#e9e2ff", p: "#ffb02e", nhom: "lon", k: "🦉" },
    robot: { ten: "Rô-bốt", c: "#c9d6ea", d: "#6a7fa6", b: "#eef4ff", p: "#36d6ff", nhom: "lon", k: "🤖" }
  };
  var BAC = [null, { s: 0.74, h: 60, x: 40, y: 32 }, { s: 0.86, h: 60, x: 46, y: 42 }, { s: 0.97, h: 58, x: 51, y: 54 }, { s: 1.04, h: 57, x: 56, y: 60 }];
  var e = function (x, y, rx, ry, f, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="3.5"' : "") + "/>"; };
  var d = function (p, f, s, w) { return '<path d="' + p + '" fill="' + (f || "none") + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 3.5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + "/>"; };
  var doi = function (s) { return s + '<g transform="translate(240 0) scale(-1 1)">' + s + "</g>"; };   /* soi gương qua trục giữa x = 120 */
  var dich = function (x, y, s, t) { return '<g transform="translate(' + x + " " + y + ")" + (t ? " scale(" + t + ")" : "") + '">' + s + "</g>"; };

  function trung(L) {
    var dom = e(92, 150, 13, 11, L.c) + e(143, 128, 16, 13, L.c) + e(126, 196, 18, 14, L.c) + e(80, 192, 9, 8, L.p) + e(162, 176, 11, 10, L.p) + e(112, 108, 8, 7, L.p);
    return '<g class="trung">' + d("M120 78c38 0 62 58 62 98 0 38-26 62-62 62s-62-24-62-62c0-40 24-98 62-98z", "#fffaf0", L.d, 4) + dom + d("M84 130q8-26 24-36", "", "#fff", 7) + "</g>";
  }
  function sau(k, L, B, by, hy) {   /* phần nằm sau thân: đuôi, mai, cánh */
    var y = by + B.y * 0.45, to = B.i >= 3;
    if (k === "rua") return e(120, by - 4, B.x + 20, B.y + 13, L.p, "#8a5a2b") + d("M" + (120 - B.x - 9) + " " + (by - 14) + "h14M" + (120 + B.x - 5) + " " + (by - 14) + "h14M" + (120 - B.x - 9) + " " + (by + 12) + "h12M" + (120 + B.x - 3) + " " + (by + 12) + "h12", "", "#8a5a2b", 3);
    if (k === "meo") return '<g class="duoi">' + d("M" + (120 + B.x - 8) + " " + y + "q44 8 38-34q-3-20 10-24", "", L.d, 19) + d("M" + (120 + B.x - 8) + " " + y + "q44 8 38-34q-3-20 10-24", "", L.c, 13) + "</g>";
    if (k === "cun") return '<g class="duoi">' + d("M" + (120 + B.x - 8) + " " + y + "q32-4 34-36", "", L.d, 21) + d("M" + (120 + B.x - 8) + " " + y + "q32-4 34-36", "", L.c, 14) + "</g>";
    if (k === "tho") return e(120 + B.x + 3, y, 14, 14, "#fff", L.d);
    if (k === "cao") return '<g class="duoi">' + d("M" + (120 + B.x - 14) + " " + (y + 8) + "q62 16 62-40q0-34-20-52q-6 34-26 40q-22 8-22 40z", L.c, L.d) + d("M" + (120 + B.x + 28) + " " + (y - 84) + "q18 16 20 44q-14-14-32-4q12-14 12-40z", L.b) + "</g>";
    if (k === "rong") {
      var c = B.i === 1 ? 0.5 : B.i === 2 ? 0.75 : B.i === 3 ? 1.05 : 1.4;
      return '<g class="duoi">' + d("M" + (120 + B.x - 14) + " " + (y + 12) + "q50 14 56-26l12 4l-4-24l-22 10l9 6q-6 18-40 6z", L.c, L.d) + "</g>" + doi('<g class="canh">' + dich(120 - B.x + 12, by - B.y * 0.35, d("M0 0q-26-50-62-46q10 12 8 24q-14 2-18 14q16 0 22 10q-6 6-6 16q30-2 56 0z", L.p, "#b5532c"), c) + "</g>");
    }
    if (k === "robot") return to ? doi('<g class="canh">' + dich(120 - B.x + 6, by, d("M0-14l-34-22v18l-16-4l22 34l28 4z", "#8ea4cc", L.d), B.i === 4 ? 1.35 : 1) + "</g>") : "";
    return "";
  }
  function tai(k, L, B, hy) {   /* phần sau đầu: tai, sừng */
    var r = B.h, t = hy - r;
    if (k === "meo" || k === "cao") return doi(d("M" + (120 - r + 2) + " " + (hy - 22) + "q-6-46 6-60q26 6 42 28z", L.c, L.d) + d("M" + (120 - r + 11) + " " + (hy - 34) + "q-2-22 3-32q14 6 22 16z", k === "cao" ? L.p : L.p));
    if (k === "tho") return doi('<g class="taitho">' + d("M88 " + (t + 14) + "q-26-74-4-82q24 0 28 76z", L.c, L.d) + d("M91 " + (t + 6) + "q-14-54-5-64q12 4 15 60z", L.p) + "</g>");
    if (k === "rong") { var s = 14 + B.i * 6; return doi(d("M84 " + (t + 13) + "q-16-" + s + "-8-" + (s + 12) + "q16 4 24 " + (s + 6) + "z", "#fff3cf", "#c9a24a") + d("M" + (120 - r - 1) + " " + (hy - 6) + "l-20-12l4 16l-10 8l24 8z", L.p, "#b5532c")); }
    if (k === "cu") return doi(d("M" + (120 - r + 6) + " " + (hy - 24) + "l-4-42l40 18z", L.c, L.d));
    if (k === "robot") return d("M120 " + (t + 4) + "v-22", "", L.d, 6) + '<g class="den">' + e(120, t - 24, 9, 9, L.p, L.d) + "</g>" + doi('<rect x="' + (120 - r - 15) + '" y="' + (hy - 14) + '" width="16" height="30" rx="7" fill="#8ea4cc" stroke="' + L.d + '" stroke-width="3.5"/>');
    return "";
  }
  function mat1(kieu, k, hy, L) {
    var y = hy + 8, m = "#2b2540", x = 95, mo, mieng, ro = k === "robot";
    if (ro) m = "#6ff0ff";
    if (kieu === "ngu") mo = doi(d("M85 " + y + "q10 9 20 0", "", m, 4.5));
    else if (kieu === "khoc") mo = doi(d("M84 " + (y - 1) + "q11 11 21 3M80 " + (y - 15) + "l15-7", "", m, 4.5) + '<g class="le">' + d("M91 " + (y + 9) + "q-9 14 0 17q9-3 0-17z", "#6cc4ff", "#3b96d8", 2) + "</g>");
    else if (kieu === "thich" || kieu === "an") mo = doi(d("M85 " + (y + 4) + "q10-14 20 0", "", m, 5));
    else mo = '<g class="chop" style="transform-origin:120px ' + y + 'px">' + (ro ? doi('<rect x="87" y="' + (y - 10) + '" width="16" height="21" rx="7" fill="' + m + '"/>') : e(x, y, 9, 11, m) + e(240 - x, y, 9, 11, m) + e(x + 3, y - 4, 3.4, 3.8, "#fff") + e(243 - x, y - 4, 3.4, 3.8, "#fff") + e(x - 3, y + 5, 1.8, 1.8, "#fff") + e(237 - x, y + 5, 1.8, 1.8, "#fff")) + "</g>";
    if (k === "cu") mieng = d("M110 " + (y + 8) + "h20l-10 " + (kieu === "an" ? 24 : 16) + "z", L.p, "#c97d10", 3);
    else if (kieu === "an") mieng = '<g class="nhai" style="transform-origin:120px ' + (y + 20) + 'px">' + e(120, y + 24, 12, 11, ro ? "#6ff0ff" : "#8c2f3d") + (ro ? "" : e(120, y + 30, 8, 5, "#ff8c9a")) + "</g>";
    else mieng = kieu === "khoc" ? d("M107 " + (y + 27) + "q13-14 26 0q-13 8-26 0z", ro ? m : "#8c2f3d", m, 3) : kieu === "ngu" ? e(120, y + 22, 4, 4, ro ? m : "#8c2f3d") : kieu === "thich" ? d("M108 " + (y + 14) + "h24q-2 17-12 17t-12-17z", ro ? m : "#8c2f3d", m, 3) : d("M110 " + (y + 16) + "q10 10 20 0", "", m, 4);
    var mui = { meo: d("M115 " + (y + 7) + "h10l-5 6z", "#e8657e"), cun: e(120, y + 9, 9, 6.5, "#3b2a20"), tho: d("M115 " + (y + 7) + "h10l-5 6z", "#ff8fb0"), cao: e(120, y + 9, 8, 6, "#3b2a20"), rong: doi(e(113, y + 9, 2.4, 2, L.d)) }[k] || "";
    var rau = k === "meo" ? doi(d("M72 " + (y + 14) + "l-20-4M72 " + (y + 21) + "l-20 3", "", L.d, 2.5)) : "";
    return mo + (ro || k === "cu" ? "" : doi(e(76, y + 16, 9, 6, "rgba(255,110,130,.42)"))) + mui + mieng + rau;
  }
  function dau(k, L, B, hy, kieu) {
    var r = B.h, s = "";
    if (k === "robot") return '<rect x="' + (120 - r - 3) + '" y="' + (hy - r + 4) + '" width="' + (r * 2 + 6) + '" height="' + (r * 2 - 10) + '" rx="28" fill="' + L.c + '" stroke="' + L.d + '" stroke-width="3.5"/><rect x="' + (120 - r + 10) + '" y="' + (hy - r + 20) + '" width="' + (r * 2 - 20) + '" height="' + (r * 2 - 42) + '" rx="19" fill="#1c2747"/>' + mat1(kieu, k, hy - 6, L);
    s = e(120, hy, r * 1.1, r, L.c, L.d);
    if (k === "cun") s += e(139, hy + 2, 21, 25, "#c4935c") + e(120, hy + 24, 29, 21, L.b);
    if (k === "meo") s += e(120, hy + 24, 27, 17, L.b) + d("M120 " + (hy - r + 6) + "v16M104 " + (hy - r + 9) + "l3 12M136 " + (hy - r + 9) + "l-3 12", "", L.d, 5);
    if (k === "cao") s += doi(d("M" + (120 - r * 1.05) + " " + (hy + 10) + "q26-8 38 8q8 12 24 14v" + (r - 26) + "q-46-2-62-" + (r - 6) + "z", L.b));
    if (k === "rua") s += doi(e(97, hy - r + 20, 6, 4.5, L.d) + e(111, hy - r + 12, 4, 3, L.d));
    if (k === "rong") s += e(120, hy + 25, 31, 18, "#7ddcc3") + d("M108 " + (hy - r + 4) + "l12-16l12 16z", L.p, "#b5532c", 3);
    if (k === "cu") s += doi(e(94, hy + 6, 27, 28, L.b, L.d));
    if (k === "cun") s += doi(d("M" + (120 - r + 8) + " " + (hy - r + 20) + "q-38 2-32 52q4 20 18 14q16-8 20-46z", L.d, "#7a4f26"));
    if (k === "cao" || k === "meo" || k === "tho") s += "";
    return s + mat1(kieu, k, hy, L);
  }
  function than(k, L, B, by) {
    var chan = doi(e(120 - B.x * 0.52, 233, 19, 11, k === "cu" ? L.p : k === "robot" ? "#8ea4cc" : k === "cao" ? L.p : L.c, k === "cu" ? "#c97d10" : L.d)), s;
    if (k === "robot") s = '<rect x="' + (120 - B.x) + '" y="' + (by - B.y) + '" width="' + B.x * 2 + '" height="' + B.y * 2 + '" rx="22" fill="' + L.c + '" stroke="' + L.d + '" stroke-width="3.5"/>' + e(120, by + 6, 15, 15, "#1c2747", L.d) + '<g class="den">' + e(120, by + 6, 7, 7, L.p) + "</g>";
    else s = e(120, by, B.x, B.y, L.c, L.d) + e(120, by + 5, B.x * 0.68, B.y * 0.74, L.b);
    if (k === "rong" || k === "rua") for (var i = -1; i < 2; i++) s += d("M" + (120 - B.x * 0.5) + " " + (by + 8 + i * B.y * 0.36) + "q" + B.x * 0.5 + " 7 " + B.x + " 0", "", k === "rua" ? "#e3c886" : "#dcc36b", 3);
    if (k === "cu") for (i = 0; i < 3; i++) s += d("M" + (98 + i * 5) + " " + (by - 8 + i * 13) + "q7 9 14 0q7 9 14 0" + (i < 2 ? "q7 9 14 0" : ""), "", "#a996ec", 3);
    return chan + s;
  }
  function tay(k, L, B, by, gio) {   /* gio: đang cầm đồ nên giơ tay phải */
    var x = 120 - B.x + 4, y = by - B.y * 0.35, m = k === "robot" ? "#8ea4cc" : k === "cao" ? L.p : L.c, w = k === "cu" ? 15 : 11;
    var trai = '<g class="taytrai" style="transform-origin:' + x + "px " + y + 'px"><g transform="rotate(24 ' + x + " " + y + ')">' + e(x, y + 17, w, 21, m, L.d) + "</g></g>", X = 240 - x;
    return trai + '<g transform="rotate(' + (gio ? -118 : -24) + " " + X + " " + y + ')">' + e(X, y + 17, w, 21, m, L.d) + "</g>";
  }

  /* ---- đồ mặc: vẽ quanh gốc (0,0) của chỗ đeo ---- */
  var DO = {
    no: dich(30, 8, d("M0 0L-24-15V15zM0 0L24-15V15z", "#ff5d8f", "#c42a5e") + e(0, 0, 7, 8, "#ff8fb3", "#c42a5e")),
    len: d("M-46 14Q-46-38 0-38T46 14z", "#4a90e2", "#2a62a8") + '<rect x="-52" y="6" width="104" height="19" rx="9" fill="#fff" stroke="#2a62a8" stroke-width="3.5"/>' + e(0, -42, 13, 13, "#fff", "#2a62a8") + d("M-26-22l10 10l10-10l10 10l10-10l10 10", "", "#fff", 4),
    sinhnhat: d("M-30 12L0-56L30 12Q0 24-30 12z", "#ffd23f", "#c99700") + d("M-20-8Q0 4 14-24M-27 6Q8 14 24-4", "", "#ff5d8f", 6) + e(0, -58, 10, 10, "#ff5d8f", "#c42a5e"),
    mien: d("M-38 14L-44-26L-20-8L0-36L20-8L44-26L38 14z", "#ffc531", "#b98500") + e(0, 2, 6, 6, "#e8425a") + e(-20, 4, 4.5, 4.5, "#36a3ff") + e(20, 4, 4.5, 4.5, "#36a3ff"),
    phap: d("M-34 8Q-16-60 22-72Q14-50 34 8z", "#5a3fc0", "#352378") + e(0, 10, 60, 11, "#6d50d8", "#352378") + d("M-4-26l4 9l9 1l-7 6l2 9l-8-5l-8 5l2-9l-7-6l9-1z", "#ffd84d"),
    luoi: d("M-46 12Q-46-34 0-34T46 12z", "#e8425a", "#9c1f34") + d("M20 12Q74 4 80 18Q50 26 14 20z", "#b52a41", "#9c1f34") + d("M-10-6h20v16h-20z", "#fff"),
    tron: d("M-10 0h20", "", "#3a3f5c", 4) + '<g fill="rgba(255,255,255,.28)" stroke="#3a3f5c" stroke-width="4.5"><circle cx="-26" r="19"/><circle cx="26" r="19"/></g>',
    ram: d("M-49-13h42q3 25-20 25T-49-13zM49-13H7q-3 25 20 25T49-13z", "#1e2338", "#0b0e1c") + d("M-49-12h98", "", "#0b0e1c", 6) + d("M-40-6l9 10M16-6l9 10", "", "#7f8bc0", 4),
    sao: d("M-25-20l6 13l14 2l-10 10l2 14l-12-7l-12 7l2-14l-10-10l14-2zM25-20l6 13l14 2l-10 10l2 14l-12-7l-12 7l2-14l-10-10l14-2z", "rgba(255,216,77,.72)", "#d08a00", 4) + d("M-6 0h12", "", "#d08a00", 4),
    khan: d("M-44-8Q0 14 44-8L46 8Q0 30-46 8z", "#ff6b4a", "#b83a1e") + d("M18 12l8 40l20-6l-8-40z", "#ff6b4a", "#b83a1e") + d("M24 32l20-6M-24 1l-4 14M0 5v14", "", "#ffd9a0", 5),
    noco: d("M0 6L-22-6V20zM0 6L22-6V20z", "#2f6fe0", "#173f91") + e(0, 7, 6, 7, "#6fa2ff", "#173f91"),
    huychuong: d("M-26-6L0 26L26-6", "", "#e8425a", 8) + e(0, 34, 15, 15, "#ffc531", "#b98500") + d("M0 25l3 6l6 1l-4 4l1 6l-6-3l-6 3l1-6l-4-4l6-1z", "#fff6d6"),
    choang: d("M-34-28Q-64 40-74 92Q0 116 74 92Q64 40 34-28z", "#d6304e", "#8f1730") + d("M-52 34Q-56 64-60 90M52 34Q56 64 60 90", "", "#a81f3a", 4),
    canh: doi0(d("M-30-6Q-70-60-104-44Q-94-34-98-22Q-88-18-90-6Q-78 0-78 10Q-50 24-30 14z", "#fff", "#a9c3ea") + d("M-90-22Q-68-24-46-6M-82-4Q-64-4-46 4", "", "#c9dbf5", 4)),
    tenlua: doi0(d("M-68-34q14-24 26 0v58h-26z", "#eef2fb", "#6a7fa6") + d("M-68-34q14-24 26 0z", "#e8425a", "#6a7fa6") + '<g class="lua">' + d("M-66 26q10 40 11 40t11-40z", "#ffb02e", "#ff6b2e") + "</g>"),
    bong: d("M0 0Q-8-40 6-74", "", "#8a90a8", 3) + e(8, -104, 27, 32, "#ff5d6e", "#b92b3d") + e(0, -114, 6, 9, "rgba(255,255,255,.6)") + d("M3-73h10l-5-7z", "#ff5d6e", "#b92b3d", 3),
    dua: d("M-6 12L16-44", "", "#7a4f26", 7) + '<g class="lap">' + d("M20-82l7 17l18 2l-14 12l4 18l-15-10l-16 10l5-18l-14-12l18-2z", "#ffd84d", "#c99700") + "</g>",
    kem: d("M-12-22L0 16L12-22z", "#e3a857", "#a86f24") + e(0, -32, 17, 15, "#ffb3d1", "#d1698f") + e(0, -50, 12, 11, "#fff3cf", "#d1b25a") + e(0, -62, 5, 5, "#e8425a"),
    butchi: d("M-8 14V-50L0-66L8-50V14z", "#ffc531", "#a87900") + d("M-8-50L0-66L8-50z", "#ffe7c2", "#a87900") + d("M-3-60L0-66L3-60z", "#333") + d("M-8 6h16v9h-16z", "#ff8fb0", "#a87900")
  };
  function doi0(s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; }

  /* đồ bán trong tủ: [mã, chỗ đeo, tên, giá sao] */
  V.DO = [
    ["no", "dau", "Nơ hồng", 5], ["len", "dau", "Mũ len", 10], ["sinhnhat", "dau", "Mũ tiệc", 15], ["luoi", "dau", "Mũ lưỡi trai", 18], ["phap", "dau", "Mũ phù thủy", 35], ["mien", "dau", "Vương miện", 60],
    ["tron", "mat", "Kính tròn", 8], ["ram", "mat", "Kính râm", 15], ["sao", "mat", "Kính ngôi sao", 25],
    ["noco", "co", "Nơ cổ", 6], ["khan", "co", "Khăn quàng", 12], ["huychuong", "co", "Huy chương", 30],
    ["kem", "tay", "Que kem", 6], ["butchi", "tay", "Bút chì to", 8], ["bong", "tay", "Bóng bay", 12], ["dua", "tay", "Đũa thần", 28],
    ["choang", "lung", "Áo choàng", 20], ["canh", "lung", "Đôi cánh", 40], ["tenlua", "lung", "Ba lô tên lửa", 55],
    ["phong", "nen", "Căn phòng", 0], ["vuon", "nen", "Khu vườn", 15], ["bien", "nen", "Bãi biển", 25], ["dem", "nen", "Đêm trăng", 20], ["nuoc", "nen", "Đáy biển", 40], ["vutru", "nen", "Vũ trụ", 50]
  ];
  V.CHO = [["dau", "Mũ"], ["mat", "Kính"], ["co", "Cổ"], ["tay", "Cầm tay"], ["lung", "Sau lưng"], ["nen", "Chỗ ở"]];
  V.mon = function (ma) { return V.DO.find(function (x) { return x[0] === ma; }); };
  V.do1 = function (ma) {
    var c = V.mon(ma)[1]; if (c === "nen") return V.canh(ma);
    var o = { dau: "-85 -78 170 120", mat: "-60 -40 120 80", co: "-60 -20 120 80", tay: "-60 -140 130 170", lung: "-110 -60 220 175" }[c];
    if (ma === "no") o = "-25 -30 110 78";
    return '<svg viewBox="' + o + '" aria-hidden="true">' + DO[ma] + "</svg>";
  };

  V.thu = function (o) {
    var L = V.LOAI[o.loai], k = o.loai, m = o.mac || {}, dau0 = '<svg class="thu" viewBox="-12 -62 264 314" role="img" aria-label="' + (o.bac ? L.ten : "Quả trứng") + '">' + e(120, 240, 66, 9, "rgba(20,24,58,.18)");
    if (!o.bac) return dau0 + trung(L) + "</svg>";
    var B = Object.assign({ i: o.bac }, BAC[o.bac]), by = 230 - B.y, hy = by - B.y * 0.72 - B.h * 0.72;
    var dd = function (cho, x, y, s) { return m[cho] && DO[m[cho]] ? dich(x, y, DO[m[cho]], s) : ""; };
    var X = 120 + B.x - 4, Y = by - B.y * 0.35;   /* vai phải; bàn tay khi giơ lên */
    return dau0 + '<g transform="translate(' + 120 * (1 - B.s) + " " + 240 * (1 - B.s) + ") scale(" + B.s + ')"><g class="tho">' +
      dd("lung", 120, by - B.y * 0.3, m.lung === "choang" ? B.y / 82 + 0.12 : B.y / 56 + 0.1) + sau(k, L, B, by, hy) + than(k, L, B, by) + (m.co === "huychuong" ? dd("co", 120, hy + B.h * 0.8, 1) : "") + '<g class="dau">' + tai(k, L, B, hy) + dau(k, L, B, hy, o.mat || "vui") + (m.co !== "huychuong" ? dd("co", 120, hy + B.h * 0.98, 1) : "") +
      dd("mat", 120, k === "robot" ? hy + 2 : hy + 8, 1) + dd("dau", 120, hy - B.h + (k === "robot" ? 8 : 6), 1) + "</g>" + dd("tay", X + 30, Y - 14, 1) + tay(k, L, B, by, !!m.tay) + "</g></g></svg>";
  };

  /* ---- cảnh nền ---- */
  var R = function (x, y, w, h, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (r ? ' rx="' + r + '"' : "") + "/>"; };
  var chamSao = function (n, h) { for (var s = "", i = 0; i < n; i++) s += '<circle cx="' + (i * 97 + 23) % 400 + '" cy="' + (i * 61 + 17) % h + '" r="' + (1 + (i % 3) * 0.8) + '" fill="#fff" opacity="' + (0.5 + (i % 4) * 0.15) + '"/>'; return s; };
  var may = function (x, y, s) { return dich(x, y, e(0, 0, 30, 15, "#fff") + e(-20, 5, 20, 11, "#fff") + e(22, 5, 22, 12, "#fff"), s); };
  var CANH = {
    phong: R(0, 0, 400, 340, "#ffe9cf") + R(0, 0, 400, 12, "#f4cfa0") + [40, 120, 200, 280, 360].map(function (x) { return R(x - 7, 12, 14, 228, "#ffe1bd"); }).join("") + R(0, 240, 400, 100, "#d99a5b") + R(0, 240, 400, 7, "#b97a3e") + d("M0 275h400M0 308h400", "", "#c98849", 2) +
      R(28, 44, 92, 96, "#fff", 8) + R(35, 51, 78, 82, "#a9dcff", 4) + may(76, 82, 0.6) + R(71, 51, 6, 82, "#fff") + R(35, 89, 78, 6, "#fff") + R(300, 118, 76, 8, "#b97a3e", 3) + R(308, 84, 12, 34, "#ff7a7a", 2) + R(321, 78, 11, 40, "#5aa9ff", 2) + R(333, 88, 13, 30, "#7ccf7a", 2) + e(362, 108, 10, 10, "#ffc531") + e(200, 292, 128, 27, "#ff9fae") + e(200, 292, 104, 20, "#ffc3cd"),
    vuon: R(0, 0, 400, 340, "#bfe9ff") + e(340, 54, 28, 28, "#ffe066") + may(90, 58, 1) + may(230, 38, 0.7) + e(80, 262, 170, 70, "#a5dc83") + e(330, 268, 180, 78, "#8fd06f") + R(0, 262, 400, 78, "#7cc35c") + R(42, 150, 15, 92, "#9a6335") + e(50, 136, 46, 42, "#58ab4e") + e(34, 128, 7, 7, "#ff5d5d") + e(62, 144, 7, 7, "#ff5d5d") + e(54, 112, 7, 7, "#ff5d5d") +
      [[318, 270, "#ff7ab0"], [352, 292, "#ffd23f"], [90, 300, "#fff"], [372, 256, "#fff"], [28, 284, "#ff7ab0"]].map(function (f) { return d("M" + f[0] + " " + f[1] + "v22", "", "#3f8f3a", 3) + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="' + f[0] + '" cy="' + (f[1] - 8) + '" rx="5" ry="7" fill="' + f[2] + '" transform="rotate(' + a + " " + f[0] + " " + f[1] + ')"/>'; }).join("") + e(f[0], f[1], 4.5, 4.5, "#ff9d2e"); }).join(""),
    bien: R(0, 0, 400, 340, "#9fe0ff") + e(66, 58, 30, 30, "#ffe066") + may(290, 52, 1) + R(0, 150, 400, 90, "#33a7dc") + d("M0 172q25-9 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0", "", "#7fd0f2", 4) + d("M0 226q50-22 100 0t100 0t100 0t100 0v114H0z", "#fbe3a8") + d("M0 226q50-22 100 0t100 0t100 0t100 0", "", "#fff", 6) + d("M352 262Q340 190 356 142", "", "#9a6335", 12) + d("M356 142q-40-26-64 6q34-8 64-6zq-22-44-54-30q32 6 54 30zq28-40 56-14q-34-2-56 14zq44-8 48 28q-18-24-48-28z", "#3da35a", "#23793c", 2) + e(52, 300, 14, 6, "#f3c46f") + d("M46 268l5 10l11 1l-8 7l3 11l-11-6l-10 6l2-11l-8-7l11-1z", "#ff9d6e", "#d9683b", 2),
    dem: R(0, 0, 400, 340, "#232a5c") + chamSao(38, 190) + e(318, 66, 34, 34, "#ffeeb0") + e(306, 58, 6, 6, "#f0d98a") + e(328, 78, 8, 8, "#f0d98a") + d("M0 250L70 160L128 224L206 138L292 232L346 176L400 238V340H0z", "#343d7a") + R(0, 252, 400, 88, "#3f7a5a") + e(200, 258, 230, 16, "#4b8f69") + d("M40 262l-20 0l24-38l-12 0l22-38l22 38l-12 0l24 38z", "#1f5a42") + d("M352 266l-16 0l20-32l-10 0l18-32l18 32l-10 0l20 32z", "#1f5a42"),
    nuoc: R(0, 0, 400, 340, "#1c8fc4") + d("M60 0L0 220V0zM170 0L110 260h60L220 0zM330 0l-20 250h70L390 0z", "rgba(255,255,255,.1)") + d("M0 268q60-20 130-4t140-4t130 6v80H0z", "#f0d9a0") + d("M44 280q-16-34 0-62t-4-56M66 282q14-30 0-52t6-40M350 280q-14-30 2-58t-4-60", "", "#2fa36b", 11) + e(312, 268, 22, 16, "#ff7f9c") + d("M298 262q-8-30-18-34M312 254q0-30-4-40M326 260q8-26 20-32", "", "#ff7f9c", 9) + [[90, 90, 7], [104, 64, 5], [320, 110, 8], [306, 84, 5], [210, 40, 6]].map(function (b) { return '<circle class="bot" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="none" stroke="#d5f3ff" stroke-width="2.5"/>'; }).join("") + d("M320 160q20-18 42 0q-22 18-42 0l-14-11v22z", "#ffc531", "#c98d00", 2.5) + e(350, 157, 2.6, 2.6, "#222"),
    vutru: R(0, 0, 400, 340, "#15153a") + chamSao(60, 270) + e(72, 82, 30, 30, "#ff9d6e") + d("M28 96Q72 70 118 68", "", "#ffd9a0", 7) + e(332, 62, 20, 20, "#6fc3ff") + e(326, 56, 7, 5, "#a5dcff") + d("M0 262q200-62 400 0v78H0z", "#8d8fb8") + e(60, 286, 26, 9, "#73759f") + e(330, 292, 32, 10, "#73759f") + e(110, 316, 16, 5, "#73759f")
  };
  /* xe giao đồ ăn: người lái là một con thú đội mũ */
  V.xeGiao = function (loai) {
    return '<svg viewBox="0 0 260 230" aria-hidden="true"><g transform="translate(52 -8) scale(.62)">' + V.thu({ loai: loai, bac: 2, mac: { dau: "luoi" }, mat: "thich" }).replace(/^<svg[^>]*>/, '<g transform="translate(12 62)">').replace(/<\/svg>$/, "</g>") + "</g>" +
      '<rect x="6" y="62" width="70" height="62" rx="9" fill="#ff7043" stroke="#b83a1e" stroke-width="4"/>' + e(41, 100, 12, 9.5, "#fff") + e(26, 88, 5, 6.5, "#fff") + e(36, 80, 5, 6.5, "#fff") + e(47, 80, 5, 6.5, "#fff") + e(57, 88, 5, 6.5, "#fff") + d("M30 130h86q8 0 12 16h40l-10-76h22", "", "#2f6fe0", 13) + d("M24 134q46-22 88 0l22 34h-104q-20-14-6-34z", "#4a90e2", "#1d4f9c", 4) + d("M182 78l18 82", "", "#1d4f9c", 11) + d("M168 66l26 10", "", "#333a5c", 8) + '<g class="banh">' + e(58, 184, 28, 28, "#333a5c") + e(58, 184, 13, 13, "#cfd6e8") + d("M58 172v24M46 184h24", "", "#8a90a8", 3) + "</g>" + '<g class="banh">' + e(204, 184, 28, 28, "#333a5c") + e(204, 184, 13, 13, "#cfd6e8") + d("M204 172v24M192 184h24", "", "#8a90a8", 3) + "</g>" + e(214, 104, 9, 9, "#ffe066", "#c99700") + "</svg>";
  };
  /* đường đi dạo: 5 chặng nối nhau, mỗi chặng 400 x 340; toi = cảnh chiều tối cho lớp lớn */
  V.duong = function (toi) {
    var troi = toi ? "#3a3f86" : "#bfe9ff", xa = toi ? "#4d5599" : "#a5dc83", co = toi ? "#3f7a5a" : "#7cc35c", via = toi ? "#7d82a8" : "#ead9b8", duong = toi ? "#565b82" : "#c9b48c", cua = toi ? "#ffe28a" : "#a9dcff";
    var nen = R(0, 0, 400, 340, "none") + e(100, 252, 170, 52, xa) + e(330, 256, 150, 44, xa) + R(-1, 244, 402, 40, co) + R(-1, 270, 402, 70, via) + R(-1, 270, 402, 5, duong) + d("M100 275v65M233 275v65M366 275v65", "", duong, 3);
    var cay = function (x, y, s, f) { return dich(x, y, R(-6, -40, 12, 42, "#9a6335") + e(0, -66, 34, 36, f || (toi ? "#2f7d5a" : "#58ab4e")) + e(-18, -50, 20, 20, f || (toi ? "#2f7d5a" : "#58ab4e")) + e(20, -48, 18, 18, f || (toi ? "#2f7d5a" : "#58ab4e")), s); };
    var den = function (x) { return R(x - 3, 150, 6, 112, "#4a5070", 3) + (toi ? e(x, 146, 26, 26, "rgba(255,226,138,.28)") : "") + e(x, 146, 11, 11, toi ? "#ffe28a" : "#fff", "#4a5070"); };
    var nha = function (x, w, h, f, mai) { return R(x, 262 - h, w, h, f) + d("M" + (x - 12) + " " + (262 - h) + "L" + (x + w / 2) + " " + (262 - h - w * 0.42) + "L" + (x + w + 12) + " " + (262 - h) + "z", mai); };
    var o = function (x, y, w, h) { return R(x, y, w, h, cua, 3) + d("M" + (x + w / 2) + " " + y + "v" + h, "", "#fff", 3); };
    var canhNha = nha(108, 150, 96, "#ffe1bd", "#e06a4e") + R(164, 204, 38, 58, "#9a6335", 4) + e(194, 234, 3, 3, "#ffc531") + o(122, 190, 32, 32) + o(212, 190, 32, 32) + cay(300, 264, 1) + cay(90, 264, 0.65);
    var C = [canhNha,
      e(200, 256, 118, 15, toi ? "#5a8fd0" : "#7fd0f2") + cay(106, 254, 1.05) + cay(318, 256, 1) + d("M262 262v-20h58v20M256 240h70M256 228h70", "", "#9a6335", 6) + dich(150, 250, d("M-16 0q-2 12 16 12t16-12q-12-2-14-14q-10-6-12 4l-8 2z", "#fff", "#c9d3e6", 2) + e(6, -9, 1.8, 1.8, "#222"), 0.9) + den(210),
      nha(92, 210, 104, toi ? "#c9a26a" : "#ffd98a", "#5a6fc0") + R(176, 206, 42, 56, "#5a6fc0", 4) + o(108, 182, 26, 30) + o(144, 178, 24, 26) + o(228, 178, 24, 26) + o(262, 182, 26, 30) + e(197, 136, 13, 13, "#fff", "#5a6fc0") + d("M197 136v-8M197 136h6", "", "#333", 2.5) + d("M197 116v-40", "", "#8a90a8", 4) + d("M197 76h34v20h-34z", "#e8425a") + den(316),
      R(76, 128, 248, 134, toi ? "#a86f9c" : "#ffc9dc") + R(66, 112, 268, 22, "#e0457b", 6) + '<text x="200" y="129" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="17" fill="#fff">PET SHOP</text>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return d("M" + (72 + i * 32) + " 134h32v16q-16 16-32 0z", i % 2 ? "#fff" : "#e0457b"); }).join("") + R(92, 170, 88, 56, toi ? "#ffe9a8" : "#eaf6ff", 4) + R(232, 176, 62, 86, "#9a4a72", 5) + e(284, 222, 3.5, 3.5, "#ffc531") + dich(118, 208, DO.sinhnhat, 0.42) + dich(154, 214, DO.mien, 0.36),
      canhNha];
    return '<div class="troidao" style="background:' + troi + '">' + (toi ? '<svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + chamSao(26, 120) + e(304, 64, 22, 22, "#ffeeb0") + "</svg>" : '<svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + e(304, 60, 26, 26, "#ffe066") + may(90, 66, 1) + may(240, 44, 0.7) + "</svg>") + '</div><div class="dai">' + C.map(function (c) { return '<svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + nen + c + "</svg>"; }).join("") + "</div>";
  };
  V.dayDat = function () { return '<svg class="daydat" viewBox="0 0 120 120" aria-hidden="true">' + d("M118 84Q70 104 22 40", "", "#e8425a", 4) + d("M0 22l20 8q10 6 4 14q-6 6-14 0L0 40z", "#ffd9b8", "#c98a5e", 3) + "</svg>"; };
  V.canh = function (ma) { return '<svg class="canhnen" viewBox="0 0 400 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + (CANH[ma] || CANH.phong) + "</svg>"; };
  return V;
})();

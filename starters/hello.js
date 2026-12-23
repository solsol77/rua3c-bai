(function () {
  var mau = [["red", "/red/", "màu đỏ", "car", "blue green"], ["yellow", "/ˈjeləʊ/", "màu vàng", "kite", "purple black"], ["blue", "/bluː/", "màu xanh dương", "boat", "red brown"], ["green", "/ɡriːn/", "màu xanh lá", "ball", "pink orange"], ["orange", "/ˈɒrɪndʒ/", "màu cam", "ball", "blue grey"], ["pink", "/pɪŋk/", "màu hồng", "kite", "green brown"], ["purple", "/ˈpɜːpl/", "màu tím", "car", "yellow white"], ["brown", "/braʊn/", "màu nâu", "boat", "pink blue"], ["black", "/blæk/", "màu đen", "car", "white yellow"], ["white", "/waɪt/", "màu trắng", "boat", "black red"], ["grey", "/ɡreɪ/", "màu xám", "ball", "orange green"]];
  var vat = { car: "Chiếc ô tô", kite: "Con diều", boat: "Chiếc thuyền", ball: "Quả bóng" };
  var so = [["one", "/wʌn/", "số 1", "elephant", "three six"], ["two", "/tuː/", "số 2", "cat", "five ten"], ["three", "/θriː/", "số 3", "dog", "one seven"], ["four", "/fɔː/", "số 4", "frog", "two eight"], ["five", "/faɪv/", "số 5", "duck", "three nine"], ["six", "/sɪks/", "số 6", "rabbit", "four ten"], ["seven", "/ˈsevn/", "số 7", "cow", "five nine"], ["eight", "/eɪt/", "số 8", "monkey", "six three"], ["nine", "/naɪn/", "số 9", "chicken", "seven one"], ["ten", "/ten/", "số 10", "parrot", "eight four"]];
  var con = { elephant: "con voi", cat: "con mèo", dog: "con chó", frog: "con ếch", duck: "con vịt", rabbit: "con thỏ", cow: "con bò", monkey: "con khỉ", chicken: "con gà", parrot: "con vẹt" };
  var tu = mau.map(function (m) {
    var c = function (x) { return "The " + m[3] + " is " + x + "."; }, v = vat[m[3]] + " " + m[2] + ".";
    return { w: m[0], ipa: m[1], vi: m[2], g: "mau", pic: { v: m[3], c: m[0] }, cohinh: true, cau: c("{" + m[0] + "}"), cauvi: v, nhieu: m[4].split(" "), dung: c(m[0]), dungvi: v, sai: function (x) { return c(x.w); } };
  }).concat(so.map(function (m, i) {
    var c = function (x, w) { return "I can see " + x + " " + m[3] + (w === "one" ? "" : "s") + "."; }, v = "Em thấy " + (i + 1) + " " + con[m[3]] + ".";
    return { w: m[0], ipa: m[1], vi: m[2], g: "so", pic: { h: m[3], n: i + 1 }, cohinh: true, cau: c("{" + m[0] + "}", m[0]), cauvi: v, nhieu: m[4].split(" "), dung: c(m[0], m[0]), dungvi: v, sai: function (x) { return c(x.w, x.w); } };
  }));
  window.BAI = { ma: "hello", nhom: [["mau", "Colours – Màu sắc"], ["so", "Numbers – Số đếm 1–10"]], tu: tu };
  (window.CAC_BAI = window.CAC_BAI || []).push(window.BAI);
})();

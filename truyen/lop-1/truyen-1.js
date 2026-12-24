/* Truyện lớp 1: Where is my hat? Từ của Unit 1–8 và 10 (Tiếng Anh 1): dog, hat, door, desk, cat, cup, car, milk, cake, gate, garden, goat, duck, horse, head… Câu thật ngắn. */
(function (K, A) {
  var o = K.o, h1 = function (n) { return "tieng-anh-1/hinh/" + n; }, co = K.nguoi("begai", "#ff8a80"), mu = h1("hat"), cho = h1("dog"), chay = "cho", nham = function (canh, lat) { return function (v) { return o(canh, "", [K.tr(co), [h1(v), 230, 170, 100]], [["t", "Oh! It's a " + v + "!", "Ối! Đó là " + { bag: "cái cặp", ball: "quả bóng", cat: "con mèo", dog: "con chó", desk: "cái bàn", cup: "cái cốc", bike: "xe đạp", car: "ô tô", goat: "con dê", horse: "con ngựa", duck: "con vịt" }[v] + "!", 60]]); }; };
  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "cai-mu", ten: "Where is my hat?", vi: "Mũ của tớ đâu rồi?", bt: "👒", mau: "#ffd9e6", noi: true, sao: [0, 1],
    ta: "Chú chó tha mất cái mũ rồi chạy đi", doan: "The dog has my hat! Let's go!|Chú chó tha mất cái mũ rồi! Mình đuổi theo nào!",
    bia: { canh: K.nha, vat: [[co, 40, 160, 130], [cho, 220, 165, 110], [mu, 234, 118, 84, { xoay: -8 }]] }, dau: "nha",
    ket: {
      banh: { bt: "🍰", ten: "Cake for the dog|Bánh cho cún", goi: "Next time: the door, then the cake!|Lần tới, em đi lối cánh cửa rồi chọn bánh ngọt." },
      sua: { bt: "🥛", ten: "Milk for two|Sữa cho hai bạn", goi: "Next time: the door, then the milk!|Lần tới, em đi lối cánh cửa rồi chọn sữa." },
      ngua: { bt: "🐎", ten: "The horse has a hat|Ngựa đội mũ", goi: "Next time: the gate, then the horse!|Lần tới, em đi lối cổng vườn rồi tới chỗ con ngựa." },
      de: { bt: "🐐", ten: "The goat has a hat|Dê đội mũ", goi: "Next time: the gate, then the goat!|Lần tới, em đi lối cổng vườn rồi tới chỗ con dê." }
    },
    nut: {
      nha: { tranh: [
        o(K.nha, "Hi! I'm Bella.|Xin chào! Tớ là Bella.", [K.tr(co), [mu, 230, 180, 100]], [["t", "This is my hat.", "Đây là cái mũ của tớ.", 60]]),
        o(K.nha, "", [K.tr(co), [cho, 240, 165, 118, { cd: "nhun" }]], [["t", "I have a dog.", "Tớ có một chú chó.", 60], ["p", "Woof!", "", 50]]),
        o(K.nha, "Oh no!|Ôi không!", [K.tr(co), [chay, 235, 160, 130, { lat: true, cd: "nhun" }], [mu, 306, 134, 70]], [["t", "My hat! My hat!", "Mũ của tớ! Mũ của tớ!", 60]])],
        hoi: A.hinh("What has the dog got?|Chú chó tha cái gì?", "It's my hat.", [["hat", mu], ["bag", h1("bag")], ["ball", h1("ball")]], nham(K.nha)), toi: "re1" },
      re1: { tranh: [o(K.nha, "Where is the dog?|Chú chó đâu rồi?", [K.gi(co)], [["g", "Bye, dog! Oh…", "Tạm biệt cún! Ơ…", 90]])],
        chon: [{ chu: "There's a door.", nghia: "Đi qua cánh cửa", hinh: h1("door"), toi: "phong" }, { chu: "There's a gate.", nghia: "Đi qua cổng vườn", hinh: h1("gate"), toi: "vuon" }] },
      phong: { tranh: [
        o(K.lophoc, "This is a desk.|Đây là một cái bàn.", [K.tr(co), [h1("desk"), 220, 160, 130]], [["t", "A desk! Is the dog here?", "Một cái bàn! Cún có ở đây không?", 60]]),
        o(K.lophoc, "Meow!|Meo!", [K.tr(co), [h1("desk"), 220, 170, 130], ["meo", 235, 128, 86, { cd: "nhun" }]], [["t", "It's a cat!", "Đó là một con mèo!", 60]])],
        hoi: A.xep("Make the word.|Xếp chữ thành từ.", h1("cat"), "cat", o(K.lophoc, "", [[h1("cat"), 140, 160, 120, { cd: "lac" }]], [["g", "No, no! I'm a cat!", "Không phải! Tớ là mèo mà!", 90]])), toi: "ban" },
      ban: { tranh: [
        o(K.nha, "The cat has a red cup.|Mèo có một cái cốc màu đỏ.", [K.tr(co), ["meo", 170, 168, 110], [h1("cup"), 290, 190, 76]], [["p", "Woof! Woof!", "", 40]])],
        hoi: A.hinh("Find the red cup.|Tìm cái cốc màu đỏ.", "It's a red cup.", [["cup", h1("cup")], ["car", h1("car")], ["cat", h1("cat")]], nham(K.nha)), toi: "re2" },
      re2: { tranh: [o(K.nha, "The dog is near!|Cún ở gần đây!", [K.tr(co), [h1("cake"), 170, 200, 70], [h1("milk"), 270, 196, 76]], [["t", "Dog! I have…", "Cún ơi! Tớ có…", 60]])],
        chon: [{ chu: "I have a cake.", nghia: "Tớ có bánh ngọt", hinh: h1("cake"), toi: "kBanh" }, { chu: "I have milk.", nghia: "Tớ có sữa", hinh: h1("milk"), toi: "kSua" }] },
      kBanh: { tranh: [
        o(K.nha, "Yum, yum!|Ngon quá!", [K.tr(co), [h1("cake"), 170, 200, 72], [cho, 250, 166, 118, { cd: "nhun" }]], [["t", "Hi, dog! I like cake.", "Chào cún! Tớ thích bánh ngọt.", 60]]),
        o(K.nha, "The hat is on the dog!|Cái mũ ở trên đầu cún!", [K.tr(co, { cd: "nhun" }), [cho, 230, 170, 120], [mu, 244, 118, 92, { xoay: -8 }]], [["t", "My hat! My dog!", "Mũ của tớ! Cún của tớ!", 60]])], ket: "banh" },
      kSua: { tranh: [
        o(K.nha, "The dog likes milk.|Cún thích sữa.", [K.tr(co), [h1("milk"), 180, 200, 66], [cho, 250, 166, 118, { cd: "nhun" }]], [["t", "Milk for you!", "Sữa cho bạn này!", 60]]),
        o(K.nha, "The cat likes milk, too!|Mèo cũng thích sữa!", [[co, 4, 166, 110], ["meo", 130, 170, 104, { cd: "nhun" }], [cho, 262, 174, 108], [mu, 274, 128, 84, { xoay: -8 }]], [["t", "My hat! Thank you!", "Mũ của tớ! Cảm ơn nhé!", 50]])], ket: "sua" },
      vuon: { tranh: [
        o(K.trangtrai, "This is a garden.|Đây là một khu vườn.", [K.tr(co), [h1("duck"), 250, 180, 100]], [["t", "Hi, duck!", "Chào vịt!", 60], ["p", "Quack!", "", 50]])],
        hoi: A.hinh("Who is in the garden?|Ai ở trong vườn?", "There's a duck in the garden.", [["duck", h1("duck")], ["dog", cho], ["cat", h1("cat")]], nham(K.trangtrai)), toi: "ao" },
      ao: { tranh: [
        o(K.trangtrai, "Look!|Nhìn kìa!", [K.tr(co), [chay, 262, 158, 116, { lat: true, cd: "nhun" }], [mu, 322, 134, 62]], [["t", "The dog! Stop!", "Cún kìa! Dừng lại!", 60]])],
        hoi: A.xep("Say “dog”! Make the word.|Gọi cún nào! Xếp chữ thành từ.", cho, "dog", o(K.trangtrai, "", [["cho", 60, 165, 120, { cd: "lac" }], [h1("duck"), 260, 180, 100]], [["t", "Woof? Woof?", "", 60]])), toi: "re3" },
      re3: { tranh: [o(K.trangtrai, "Two friends are here.|Có hai bạn ở đây.", [["ngua", 10, 160, 130, { lat: true }], ["de", 262, 170, 116], [co, 150, 180, 104]], [["g", "Hello! My hat?", "Xin chào! Mũ của tớ đâu?", 80]])],
        chon: [{ chu: "Go to the horse.", nghia: "Tới chỗ con ngựa", hinh: h1("horse"), toi: "kNgua" }, { chu: "Go to the goat.", nghia: "Tới chỗ con dê", hinh: h1("goat"), toi: "kDe" }] },
      kNgua: { tranh: [
        o(K.trangtrai, "The horse has a big head.|Ngựa có cái đầu to.", [K.tr(co), ["mat-ngua", 230, 150, 140]], [["t", "Oh! That's my hat!", "Ơ! Kia là mũ của tớ!", 60]]),
        o(K.trangtrai, "The hat is on the horse!|Cái mũ ở trên đầu ngựa!", [[co, 4, 170, 112, { cd: "nhun" }], ["mat-ngua", 160, 168, 120], [mu, 172, 128, 90], [cho, 290, 186, 90]], [["t", "I like it! Hi, horse!", "Tớ thích lắm! Chào ngựa!", 50]])], ket: "ngua" },
      kDe: { tranh: [
        o(K.trangtrai, "Yum! Is it a hat?|Ngon quá! Có phải cái mũ không?", [K.tr(co), ["de", 240, 160, 130, { cd: "nhun" }]], [["t", "No, goat! It's my hat!", "Đừng, dê ơi! Mũ của tớ mà!", 60]]),
        o(K.trangtrai, "The hat is on the goat!|Cái mũ ở trên đầu dê!", [[co, 4, 170, 112, { cd: "nhun" }], ["de", 150, 170, 120], [mu, 140, 124, 84, { xoay: -14 }], [cho, 290, 186, 90]], [["t", "Hi, goat! Bye, hat!", "Chào dê! Tạm biệt mũ nhé!", 50]])], ket: "de" }
    }
  });
})(window.CANH, window.ANH);

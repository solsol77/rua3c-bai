/* Truyện lớp 4: The Birthday Party. Mẫu câu Unit 1–10 (Tiếng Anh 4): đất nước, giờ, thứ, tháng và đồ ăn, biết làm gì, nơi chốn, môn học, tháng, hôm qua ở đâu. */
(function (K, A) {
  var o = K.o, h = function (n) { return "tieng-anh-4/hinh/" + n; }, mai = K.nguoi("begai", "#ffb347"), kim = "kangaroo", vet = "vet";
  var gio = function (v) { return { "seven o'clock": "gio700", "seven fifteen": "gio715", "seven thirty": "gio730", "seven forty-five": "gio745" }[v]; };
  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "sinh-nhat", ten: "The Birthday Party", vi: "Bữa tiệc sinh nhật", bt: "🎂", mau: "#ffd6e8", noi: true, sao: [1, 2],
    ta: "Kangaroo Kim từ nước Úc đi dự tiệc sinh nhật", doan: "Kim is from Australia. She has a birthday party to go to, but she doesn't know the way!|Kim đến từ nước Úc. Bạn ấy đi dự tiệc sinh nhật mà không biết đường!",
    bia: { canh: K.pho, vat: [[kim, 40, 160, 130], ["qua", 180, 205, 74], ["bongbay", 290, 120, 90, { cd: "bay" }]] }, dau: "bay",
    ket: {
      dungGio: { bt: "⏰", ten: "Just in time|Vừa kịp giờ", goi: "Next time: the town, then the bike!|Lần tới, em đi lối thị trấn rồi đi xe đạp." },
      banDoi: { bt: "🎸", ten: "The street band|Ban nhạc đường phố", goi: "Next time: the town, then the guitar!|Lần tới, em đi lối thị trấn rồi chơi ghi-ta." },
      bien: { bt: "🏖️", ten: "Party on the beach|Tiệc trên bãi biển", goi: "Next time: the mountains, then the beach!|Lần tới, em đi lối núi rồi ra bãi biển." },
      trai: { bt: "🏕️", ten: "Cake at the campsite|Bánh kem ở khu cắm trại", goi: "Next time: the mountains, then the campsite!|Lần tới, em đi lối núi rồi tới khu cắm trại." }
    },
    nut: {
      bay: { tranh: [
        o(K.pho, "It's Saturday. Kim is in Viet Nam.|Hôm nay thứ Bảy. Kim đang ở Việt Nam.", [K.tr(kim), K.ph(mai)], [["t", "Hello! I'm Kim.", "Xin chào! Tớ là Kim.", 60], ["p", "Hi! I'm Mai. Where are you from?", "Chào bạn! Tớ là Mai. Bạn đến từ đâu?", 60]])],
        hoi: A.hinh("Help Kim. Find her flag.|Giúp Kim tìm lá cờ nước mình.", "I'm from Australia.", [["Australia", h("co-au")], ["Japan", h("co-jp")], ["America", h("co-us")]], function (v) { return o(K.pho, "", [K.tr(kim, { cd: "lac" }), [h(v === "Japan" ? "co-jp" : "co-us"), 160, 180, 90], K.ph(mai)], [["t", "Oh no! That's " + v + "!", v === "Japan" ? "Ôi không! Đó là nước Nhật mà!" : "Ôi không! Đó là nước Mỹ mà!", 60]]); }), toi: "thiep" },
      thiep: { tranh: [
        o(K.pho, "Kim has a letter from her friend Leo.|Kim có lá thư của bạn Leo.", [K.tr(kim), ["qua", 170, 200, 76], K.ph(mai)], [["t", "“My party is at seven thirty.”", "“Tiệc của tớ lúc bảy giờ rưỡi.”", 60]])],
        hoi: A.hinh("What time is the party?|Bữa tiệc lúc mấy giờ?", "It's at seven thirty.", [["seven thirty", h("gio730")], ["seven fifteen", h("gio715")], ["seven forty-five", h("gio745")]], function (v) { return o(K.pho, "", [K.tr(kim, { cd: "lac" }), [h(gio(v)), 250, 170, 110]], [["t", "No! That's " + v + "!", v === "seven fifteen" ? "Không! Đó là bảy giờ mười lăm!" : "Không! Đó là bảy giờ bốn lăm!", 60]]); }, "Thirty minutes: the long hand is at <b>6</b>.|Ba mươi phút: kim dài chỉ số 6."), toi: "re1" },
      re1: { tranh: [o(K.pho, "It's seven o'clock now. Let's go!|Bây giờ là bảy giờ. Đi thôi!", [K.tr(kim), K.ph(mai)], [["p", "There are two ways, Kim.", "Có hai đường đi, Kim ạ.", 60]])],
        chon: [{ chu: "Go to the town.", nghia: "Đi vào thị trấn", hinh: h("thitran"), toi: "thitran" }, { chu: "Go to the mountains.", nghia: "Đi lối núi", hinh: h("doinui"), toi: "nui" }] },
      thitran: { tranh: [
        o(K.pho, "The town is big and busy.|Thị trấn rộng và đông đúc.", [K.tr(kim), ["baove", 262, 164, 122]], [["p", "Can I help you?", "Bác giúp gì được cháu?", 60], ["t", "I want to buy some food for the party.", "Cháu muốn mua đồ ăn cho bữa tiệc.", 60]])],
        hoi: A.hinh("Kim goes to the shop. What does she want?|Kim vào cửa hàng. Bạn ấy muốn mua gì?", "I want some grapes and some juice.", [["grapes and juice", h("grapes")], ["jam", h("jam")], ["chips", h("chips")]], function (v) { return o(K.tiem, "Too much " + v + "!|Nhiều " + (v === "jam" ? "mứt" : "khoai tây chiên") + " quá!", [K.tr(kim, { cd: "lac" }), [h(v), 160, 176, 84], [h(v), 230, 170, 84], [h(v), 300, 178, 84]], [["t", "I don't want this!", "Tớ đâu có muốn món này!", 60]]); }), toi: "xe" },
      xe: { tranh: [
        o(K.pho, "The bus isn't here. It's seven fifteen!|Xe buýt chưa tới. Bảy giờ mười lăm rồi!", [K.tr(kim), K.ph(mai)], [["p", "Can you ride a bike?", "Bạn có biết đi xe đạp không?", 60]])],
        hoi: A.dap("Kim is good at riding a bike. What does she say?|Kim đi xe đạp rất giỏi. Bạn ấy nói gì?", "Can you ride a bike?", ["Yes, I can.", "No, I can't.", "Yes, I am."], function (v) { return o(K.duong, "", [["xe", 30, 160, 120], ["rua", 260, 190, 100]], [["p", v[0] === "N" ? "No? But your bike is here!" : "“Can you…?” – “Yes, I…”", v[0] === "N" ? "Không á? Xe của bạn ở đây mà!" : "Hỏi “Can you” thì đáp “Yes, I…”", 60]]); }, "“Can you …?” – “Yes, I <b>can</b>.”", h("riding")), toi: "re2" },
      re2: { tranh: [o(K.pho, "Listen! Music in the street!|Nghe kìa! Có tiếng nhạc trên phố!", [K.tr(kim), [h("guitar"), 170, 180, 90], ["xe", 264, 172, 120]], [["t", "The bike or the guitar?", "Đi xe đạp hay chơi ghi-ta đây?", 60]])],
        chon: [{ chu: "I can ride the bike.", nghia: "Tớ đi xe đạp", hinh: h("riding"), toi: "kDungGio" }, { chu: "I can play the guitar.", nghia: "Tớ chơi ghi-ta", hinh: h("guitar"), toi: "kBanDoi" }] },
      kDungGio: { tranh: [
        o(K.duong, "Kim rides fast. It's seven thirty!|Kim đạp thật nhanh. Đúng bảy giờ rưỡi!", [["xe", 130, 158, 140, { cd: "nhun" }], [kim, 150, 118, 90, { cd: "nhun" }], [h("gio730"), 300, 170, 80]], [["t", "I'm here, Leo!", "Tớ tới rồi, Leo ơi!", 80]], 0.5),
        o(K.nha, "Happy birthday, Leo!|Chúc mừng sinh nhật Leo!", [[kim, 8, 166, 116], [h("bcake"), 158, 186, 84], ["mat-khi", 266, 166, 110, { cd: "nhun" }], ["bongbay", 230, 120, 60]], [["p", "Thank you, Kim! You're just in time!", "Cảm ơn Kim! Bạn đến vừa kịp giờ!", 60]])], ket: "dungGio" },
      kBanDoi: { tranh: [
        o(K.pho, "Kim plays the guitar. Many people listen.|Kim chơi ghi-ta. Nhiều người đứng nghe.", [K.tr(kim, { cd: "nhun" }), [h("guitar"), 110, 190, 74], ["casi", 220, 168, 110], [vet, 316, 176, 80]], [["t", "La la la!", "", 60]]),
        o(K.pho, "Look! Leo is here, too!|Nhìn kìa! Leo cũng ở đây!", [[kim, 6, 170, 110], ["mat-khi", 140, 168, 108, { cd: "nhun" }], [h("bcake"), 270, 186, 88], ["phao", 300, 120, 56]], [["g", "Wow! This is my favourite party!", "Ồ! Đây là bữa tiệc tớ thích nhất!", 90]])], ket: "banDoi" },
      nui: { tranh: [
        o(K.doicauvong, "The village is near the mountains.|Ngôi làng ở gần núi.", [K.tr(kim), [vet, 268, 160, 106]], [["p", "Hello! What day is it today?", "Xin chào! Hôm nay là thứ mấy?", 60]])],
        hoi: A.hinh("Look at the first page again: what day is it?|Nhớ lại trang đầu: hôm nay thứ mấy?", "What day is it today?", [["Saturday", h("d6")], ["Monday", h("d1")], ["Sunday", h("d7")]], function (v) { return o(K.sanchoi, v === "Monday" ? "Monday? Then go to school!|Thứ Hai á? Vậy thì đi học thôi!" : "Sunday? Then the party was yesterday!|Chủ nhật á? Vậy là tiệc hôm qua rồi!", [K.tr(kim, { cd: "lac" }), [vet, 268, 160, 106]], [["p", "No, no, no!", "Không, không!", 60]]); }, "It's <b>Saturday</b>. The party is today!|Hôm nay thứ Bảy. Tiệc là hôm nay!"), toi: "vetNoi" },
      vetNoi: { tranh: [
        o(K.doicauvong, "Parrot can fly. He sees everything.|Vẹt biết bay. Bạn ấy nhìn thấy mọi thứ.", [K.tr(kim), [vet, 250, 140, 120, { cd: "bay" }]], [["t", "Where's Leo's party?", "Tiệc của Leo ở đâu?", 60], ["p", "I can see a big cake!", "Tớ nhìn thấy cái bánh to!", 60]])],
        hoi: A.tu("What can Parrot see? Choose the word.|Vẹt nhìn thấy gì? Chọn từ đúng.", h("tiec"), "It's a birthday ____.", ["party", "music", "school"], function (v) { return o(v === "music" ? K.pho : K.sanchoi, "", [K.tr(kim), [vet, 262, 150, 110, { cd: "nhun" }]], [["p", v === "music" ? "Music? No! Look at the cake!" : "School? It's Saturday!", v === "music" ? "Âm nhạc á? Không! Nhìn cái bánh kìa!" : "Trường học á? Hôm nay thứ Bảy mà!", 60]]); }), toi: "re3" },
      re3: { tranh: [o(K.doicauvong, "Two places have lights.|Có hai nơi sáng đèn.", [K.tr(kim), [vet, 262, 150, 110, { cd: "bay" }]], [["p", "Where do you want to go?", "Bạn muốn tới đâu?", 60]])],
        chon: [{ chu: "the beach", nghia: "bãi biển", hinh: h("beach"), toi: "bai" }, { chu: "the campsite", nghia: "khu cắm trại", hinh: h("khutrai"), toi: "kTrai" }] },
      bai: { tranh: [
        o(K.bien, "Leo is on the beach.|Leo đang ở bãi biển.", [K.tr(kim), ["mat-khi", 266, 170, 108, { cd: "nhun" }]], [["p", "Kim! Were you in Sydney yesterday?", "Kim! Hôm qua bạn ở Sydney à?", 60]])],
        hoi: A.dap("Yes! Kim was at home in Sydney. What does she say?|Đúng! Hôm qua Kim ở nhà tại Sydney. Bạn ấy nói gì?", "Were you in Sydney yesterday?", ["Yes, I was.", "Yes, I am.", "No, I wasn't."], function (v) { return o(K.bien, "", [K.tr(kim), ["cua", 160, 200, 80, { cd: "lac" }], ["mat-khi", 266, 170, 108]], [["p", v[0] === "N" ? "No? Where were you?" : "“I am”? That's today!", v[0] === "N" ? "Không á? Thế bạn ở đâu?" : "“I am” là hôm nay mà!", 60]]); }, "Yesterday: I <b>was</b>.|Hôm qua thì dùng “was”.", h("tp-sydney")), toi: "kBien" },
      kBien: { tranh: [
        o(K.bien, "They eat cake and swim in the sea.|Các bạn ăn bánh rồi tắm biển.", [[kim, 6, 170, 112, { cd: "nhun" }], [h("bcake"), 150, 196, 80], ["mat-khi", 266, 172, 106, { cd: "nhun" }], ["bongbay", 226, 122, 60]], [["t", "Happy birthday, Leo! I like this beach!", "Chúc mừng sinh nhật Leo! Tớ thích bãi biển này!", 60]])], ket: "bien" },
      kTrai: { tranh: [
        o(K.traidem, "There is a big fire. But where's the cake?|Có một đống lửa to. Nhưng cái bánh đâu rồi?", [["leu", 20, 166, 120], ["lua", 172, 196, 70, { cd: "nhun" }], [kim, 262, 168, 116]], [["p", "Leo? Are you here?", "Leo ơi? Bạn có ở đây không?", 60]]),
        o(K.traidem, "Surprise! The cake is for Kim, too!|Bất ngờ chưa! Bánh dành cho cả Kim nữa!", [["mat-khi", 10, 168, 106, { cd: "nhun" }], [h("bcake"), 150, 176, 100], [kim, 266, 170, 114, { cd: "nhun" }], ["phao", 110, 130, 54]], [["t", "Your birthday is today, too, Kim!", "Hôm nay cũng là sinh nhật bạn mà, Kim!", 60]])], ket: "trai" }
    }
  });
})(window.CANH, window.ANH);

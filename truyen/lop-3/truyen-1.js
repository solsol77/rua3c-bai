/* Truyện lớp 3: The new robot. Mẫu câu Unit 1–10 (Tiếng Anh 3): chào hỏi, tên, tuổi, bộ phận cơ thể, sở thích, phòng học, xin phép, đồ dùng, màu sắc, giờ ra chơi. */
(function (K, A) {
  var o = K.o, h = function (n) { return "tieng-anh-3/hinh/" + n; }, ben = K.nguoi("betrai", "#62b36b"), co = "cogiao", ro = K.robot(false), hut = function (canh, loi, vi, them) { return o(canh, "Beep! Beep! Error!|Bíp! Bíp! Lỗi rồi!", [K.tr(ben), [ro, 230, 190, 120, { cd: "lac" }]].concat(them || []), [["p", loi, vi, 60]]); };
  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "robot-moi", ten: "The New Robot", vi: "Bạn robot mới", bt: "🤖", mau: "#cdeccf", noi: true, sao: [1, 2],
    ta: "Robot mới đến trường, làm mất quyển vở xanh", doan: "A new robot is at school. He can't find his blue notebook!|Có bạn robot mới đến trường. Bạn ấy không thấy quyển vở xanh đâu!",
    bia: { canh: K.sanchoi, vat: [[ben, 40, 165, 125], [ro, 220, 185, 130]] }, dau: "chao",
    ket: {
      thuvien: { bt: "📘", ten: "The robot can read|Robot biết đọc", goi: "Next time: the classroom, then the library!|Lần tới, em vào lớp học rồi tới thư viện." },
      phongve: { bt: "🎨", ten: "The painter robot|Robot họa sĩ", goi: "Next time: the classroom, then the art room!|Lần tới, em vào lớp học rồi tới phòng mỹ thuật." },
      bongda: { bt: "⚽", ten: "Goal!|Vào!", goi: "Next time: the playground, then football!|Lần tới, em ra sân chơi rồi chọn bóng đá." },
      covua: { bt: "♟️", ten: "The chess star|Ngôi sao cờ vua", goi: "Next time: the playground, then chess!|Lần tới, em ra sân chơi rồi chọn cờ vua." }
    },
    nut: {
      chao: { tranh: [
        o(K.sanchoi, "It's Monday. Ben is at school.|Hôm nay thứ Hai. Ben đang ở trường.", [K.tr(ben), [ro, 236, 190, 120, { cd: "nhun" }]], [["p", "Hello! I'm Robo.", "Xin chào! Tớ là Robo.", 60]]),
        o(K.sanchoi, "", [K.tr(ben), [ro, 236, 190, 120]], [["t", "Hi, Robo! I'm Ben.", "Chào Robo! Tớ là Ben.", 60], ["p", "How are you, Ben?", "Bạn có khỏe không, Ben?", 60]])],
        hoi: A.dap("Help Ben answer.|Giúp Ben trả lời.", "How are you?", ["Fine, thank you.", "My name's Ben.", "I'm eight years old."], function (v) { return hut(K.sanchoi, v[0] === "M" ? "Your name? I know!" : "How old? No, no!", v[0] === "M" ? "Tên bạn á? Tớ biết rồi!" : "Mấy tuổi á? Không phải!"); }, "“How are you?” = are you OK?|“How are you?” là hỏi thăm sức khỏe."), toi: "mat" },
      mat: { tranh: [
        o(K.sanchoi, "Robo is sad.|Robo buồn.", [K.tr(ben), [ro, 236, 190, 120, { cd: "lac" }]], [["p", "Oh no! I can't see my notebook!", "Ôi không! Tớ không thấy quyển vở đâu!", 60], ["t", "What colour is it?", "Nó màu gì?", 60]])],
        hoi: A.hinh("Find Robo's notebook colour.|Tìm màu quyển vở của Robo.", "It's blue.", [["blue", h("mau-blue")], ["green", h("mau-green")], ["yellow", h("mau-yellow")]], function (v) { return hut(K.sanchoi, "No, it isn't " + v + "!", "Không, nó không phải màu " + (v === "green" ? "xanh lá!" : "vàng!"), [[h("mau-" + v), 150, 190, 80]]); }), toi: "re1" },
      re1: { tranh: [o(K.sanchoi, "", [K.tr(ben), [ro, 236, 190, 120]], [["t", "OK! Let's go and find it.", "Được! Mình đi tìm nhé.", 60]])], hoiRe: "Where do they go?|Hai bạn đi đâu?",
        chon: [{ chu: "Let's go to the classroom.", nghia: "Mình vào lớp học nhé", hinh: h("lophoc"), toi: "lop" }, { chu: "Let's go to the playground.", nghia: "Mình ra sân chơi nhé", hinh: h("playground"), toi: "san" }] },
      lop: { tranh: [
        o(K.lophoc, "The teacher is in the classroom.|Cô giáo đang ở trong lớp.", [K.tr(ben), K.ph(co)], [["p", "Good morning! Close the door, please.", "Chào em! Em đóng cửa lại giúp cô.", 60]])],
        hoi: A.dap("Ben is at the door. What does he say?|Ben đứng ở cửa. Bạn ấy nói gì?", "", ["May I come in?", "May I go out?", "May I sit down?"], function (v) { return o(K.lophoc, "Oh no! Wrong words!|Ôi, nói nhầm rồi!", [K.tr(ben), K.ph(co)], [["p", v === "May I go out?" ? "Go out? You are out!" : "Sit down? At the door?", v === "May I go out?" ? "Ra ngoài á? Em đang ở ngoài mà!" : "Ngồi xuống á? Ngay ở cửa à?", 60]]); }, "He wants to go into the room.|Bạn ấy muốn vào phòng.", h("divao")), toi: "banhoc" },
      banhoc: { tranh: [
        o(K.lophoc, "", [K.tr(ben), K.ph(co)], [["p", "Yes, you can. Is this your notebook?", "Được chứ. Đây có phải vở của em không?", 60]]),
        o(K.lophoc, "The notebook is red.|Quyển vở màu đỏ.", [K.tr(ben), [ro, 240, 192, 120], [h("book"), 156, 196, 70]], [["p", "No, it isn't. My notebook is blue.", "Không phải ạ. Vở của em màu xanh.", 60]])],
        hoi: A.xep("The teacher looks in the school bag. She sees a…|Cô nhìn vào cặp và thấy một…", h("pencil"), "pencil", hut(K.lophoc, "That's not a word!", "Đó đâu phải một từ!")), toi: "re2" },
      re2: { tranh: [o(K.lophoc, "No blue notebook here.|Ở đây không có vở xanh.", [K.tr(ben), K.ph(co)], [["p", "Two rooms are open now.", "Có hai phòng đang mở cửa.", 60]])],
        chon: [{ chu: "the library", nghia: "thư viện", hinh: h("library"), toi: "kThuvien" }, { chu: "the art room", nghia: "phòng mỹ thuật", hinh: h("phongve"), toi: "veNao" }] },
      kThuvien: { tranh: [
        o(K.thuvien, "Shh! This is the library.|Suỵt! Đây là thư viện.", [K.tr(ben), [ro, 236, 190, 120, { cd: "nhun" }], ["voxanh", 160, 190, 66]], [["p", "Look! It's my notebook!", "Nhìn kìa! Vở của tớ!", 60]]),
        o(K.thuvien, "Robo reads his notebook.|Robo đọc quyển vở của mình.", [K.tr(ben), [ro, 236, 190, 120]], [["p", "“My friend is Ben.”", "“Bạn của tớ là Ben.”", 60], ["t", "Thank you, Robo!", "Cảm ơn Robo!", 60]])], ket: "thuvien" },
      veNao: { tranh: [
        o(K.lophoc, "This is the art room.|Đây là phòng mỹ thuật.", [K.tr(ben), [h("painting"), 250, 160, 116]], [["p", "Hello! I like painting.", "Xin chào! Tớ thích tô màu.", 60]])],
        hoi: A.hinh("What's her hobby?|Sở thích của bạn ấy là gì?", "It's painting.", [["painting", h("painting")], ["swimming", h("swimming")], ["cooking", h("cooking")]], function (v) { return o(K.lophoc, v === "swimming" ? "Swimming? In the art room?|Bơi á? Trong phòng mỹ thuật?" : "Cooking? In the art room?|Nấu ăn á? Trong phòng mỹ thuật?", [K.tr(ben), [h(v), 250, 165, 110, { cd: "lac" }]], [["t", "No, no, no!", "Không, không, không!", 60]]); }), toi: "kVe" },
      kVe: { tranh: [
        o(K.lophoc, "A blue notebook is on the desk.|Quyển vở xanh ở trên bàn.", [[h("desk"), 230, 170, 130], K.tr(ben)], [["t", "Look, Robo! That's your notebook!", "Nhìn kìa Robo! Vở của bạn đó!", 60]]),
        o(K.lophoc, "Robo draws a picture of Ben.|Robo vẽ một bức tranh Ben.", [[h("drawing"), 146, 176, 100], K.tr(ben, { cd: "nhun" }), [ro, 256, 194, 112]], [["p", "My hobby is drawing, too!", "Sở thích của tớ cũng là vẽ!", 60]])], ket: "phongve" },
      san: { tranh: [
        o(K.sanchoi, "It's break time.|Đang giờ ra chơi.", [K.tr(ben), ["khi", 256, 166, 116]], [["p", "Hi! Touch your nose!", "Chào! Chạm vào mũi đi nào!", 60]])],
        hoi: A.hinh("Monkey says: touch your nose! Find it.|Khỉ bảo: chạm vào mũi! Tìm hình đúng.", "Touch your nose.", [["nose", h("nose")], ["ear", h("ear")], ["mouth", h("mouth")]], function (v) { return o(K.sanchoi, "", [K.tr(ben), ["mat-khi", 256, 166, 110, { cd: "nhun" }], [h(v), 160, 190, 74]], [["p", "Ha ha! That's your " + v + "!", v === "ear" ? "Ha ha! Đó là tai mà!" : "Ha ha! Đó là miệng mà!", 60]]); }), toi: "hoiKhi" },
      hoiKhi: { tranh: [
        o(K.sanchoi, "", [[ben, 4, 170, 110], [ro, 130, 196, 110], ["khi", 262, 166, 112]], [["g", "Do you have my blue notebook?", "Bạn có quyển vở xanh của tớ không?", 90]])],
        hoi: A.dap("Monkey has the notebook. What does he say?|Khỉ đang giữ quyển vở. Bạn ấy nói gì?", "Do you have a blue notebook?", ["Yes, I do.", "No, I don't.", "Yes, it is."], function (v) { return hut(K.sanchoi, v[0] === "N" ? "No? But I can see it!" : "“Do you…?” – “Yes, I…”", v[0] === "N" ? "Không á? Tớ nhìn thấy nó mà!" : "Hỏi “Do you” thì đáp “Yes, I…”"); }, "“Do you …?” – “Yes, I <b>do</b>.”", "voxanh"), toi: "re3" },
      re3: { tranh: [o(K.sanchoi, "Monkey wants to play first.|Khỉ muốn chơi trước đã.", [[ben, 4, 170, 110], [ro, 130, 196, 110], ["khi", 262, 166, 112, { cd: "nhun" }]], [["p", "What do you do at break time?", "Giờ ra chơi các bạn làm gì?", 60]])],
        chon: [{ chu: "I play football.", nghia: "Tớ chơi bóng đá", hinh: h("football"), toi: "kBong" }, { chu: "I play chess.", nghia: "Tớ chơi cờ vua", hinh: h("covua"), toi: "kCo" }] },
      kBong: { tranh: [
        o(K.sanchoi, "Robo runs and runs.|Robo chạy mãi, chạy mãi.", [K.tr(ben), [h("football"), 170, 210, 56, { cd: "nhun" }], [ro, 250, 192, 118, { cd: "lac" }]], [["t", "Kick it, Robo!", "Đá đi, Robo!", 60]]),
        o(K.sanchoi, "", [[ben, 4, 170, 110, { cd: "nhun" }], [ro, 128, 194, 112], ["khi", 262, 166, 112], ["voxanh", 240, 222, 52], [K.tieng("GOAL!", 200, 150, 50), 0, 0, 0]], [["p", "Good game! This is your notebook.", "Chơi hay lắm! Vở của bạn đây.", 60]], 0.5)], ket: "bongda" },
      kCo: { tranh: [
        o(K.lophoc, "They play chess. Robo thinks and thinks.|Các bạn chơi cờ vua. Robo nghĩ mãi, nghĩ mãi.", [K.tr(ben), [h("covua"), 160, 196, 74], [ro, 254, 192, 118]], [["p", "Beep… beep… beep…", "", 60]]),
        o(K.lophoc, "Robo is the winner!|Robo thắng rồi!", [[ben, 4, 170, 110], ["cup", 140, 160, 56], [ro, 118, 200, 104, { cd: "nhun" }], ["khi", 262, 166, 112]], [["p", "Wow! This is your notebook, my friend.", "Ồ! Vở của bạn đây, bạn của tớ.", 60]])], ket: "covua" }
    }
  });
})(window.CANH, window.ANH);

/* Truyện lớp 5: The Missing Violin. Mẫu câu Unit 1–10 (Tiếng Anh 5): giới thiệu, địa chỉ, quốc tịch và tính cách, lúc rảnh, nghề nghiệp, tầng nhà, giới từ, của ai, quá khứ. */
(function (K, A) {
  var o = K.o, h = function (n) { return "tieng-anh-5/hinh/" + n; }, nam = K.nguoi("betrai", "#3f8fd8"), linh = K.nguoi("begai", "#8b6bc9"), dan = "vicam", vuon = "nguoilamvuon", lua = "linhcuuhoa", bao = "kythuat";
  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "dan-vi-o-long", ten: "The Missing Violin", vi: "Cây đàn vi-ô-lông mất tích", bt: "🎻", mau: "#e2d4ff", noi: true, sao: [1, 3],
    ta: "Cây đàn biến mất ngay trước buổi diễn", doan: "The concert is at six. Linh's violin is missing! Who has it? Be a detective and find out.|Sáu giờ là buổi diễn mà đàn của Linh biến mất! Ai đang giữ nó? Hãy làm thám tử nhé.",
    bia: { canh: K.sankhau(false, "CONCERT"), vat: [[linh, 20, 165, 125], ["thamtu", 250, 160, 130]] }, dau: "mat",
    ket: {
      hoaNhac: { bt: "🎼", ten: "A great concert|Buổi diễn tuyệt vời", goi: "Next time: the building, then the gardener!|Lần tới, em vào toà nhà rồi hỏi người làm vườn." },
      banTin: { bt: "📰", ten: "On the news|Lên bản tin", goi: "Next time: the building, then the reporter!|Lần tới, em vào toà nhà rồi hỏi phóng viên." },
      laLung: { bt: "🐬", ten: "The dolphin show|Buổi diễn cá heo", goi: "Next time: the street, then the aquarium!|Lần tới, em ra phố rồi tới thuỷ cung." },
      luaTrai: { bt: "🔥", ten: "Music by the campfire|Nhạc bên lửa trại", goi: "Next time: the street, then the campsite!|Lần tới, em ra phố rồi tới khu cắm trại." }
    },
    nut: {
      mat: { tranh: [
        o(K.sankhau(false, "CONCERT"), "It's five o'clock. The concert is at six.|Bây giờ là năm giờ. Sáu giờ là buổi diễn.", [K.tr(linh, { cd: "lac" }), K.ph("thamtu")], [["t", "Help! My violin is missing!", "Giúp với! Đàn của tớ mất rồi!", 60], ["p", "Don't worry. Can you tell me about yourself?", "Đừng lo. Bạn giới thiệu về mình nhé?", 60]], 0.5)],
        hoi: A.dap("What does Linh say?|Linh trả lời thế nào?", "Can you tell me about yourself?", ["I'm Linh. I'm in Class 5B.", "It's on the second floor.", "They're under the desk."], function (v) { return o(K.sankhau(false, "CONCERT"), "", [K.tr(linh), K.ph("thamtu")], [["p", v[0] === "I" ? "On the second floor? Who? You?" : "They? Who are they?", v[0] === "I" ? "Ở tầng ba á? Ai? Bạn á?" : "“Họ” á? Họ là ai?", 60]], 0.5); }, "Tell about yourself: your name, your class.|Nói về bản thân: tên, lớp."), toi: "dauVet" },
      dauVet: { tranh: [
        o(K.lophoc, "This is the music room. The violin was here.|Đây là phòng nhạc. Lúc trước cây đàn ở đây.", [K.tr("thamtu"), [h("crayon"), 236, 196, 60], K.ph(linh)], [["t", "Look! There's a crayon here.", "Nhìn kìa! Ở đây có bút sáp.", 60]])],
        hoi: A.dap("The box says “Tom”. Whose crayon is this?|Trên hộp ghi “Tom”. Bút sáp này của ai?", "Whose crayon is this?", ["It's Tom's.", "He's Tom.", "It's beside Tom."], function (v) { return o(K.lophoc, "", [K.tr("thamtu"), K.ph(linh)], [["p", v[0] === "H" ? "A crayon is not a boy!" : "Tom isn't here!", v[0] === "H" ? "Bút sáp đâu phải bạn trai!" : "Tom có ở đây đâu!", 60]]); }, "Whose …? – It's <b>…'s</b>.|Hỏi “của ai” thì đáp “It's …'s”.", h("crayon")), toi: "tom" },
      tom: { tranh: [
        o(K.lophoc, "Tom is Linh's friend. He was in the room, too.|Tom là bạn của Linh. Bạn ấy cũng ở trong phòng.", [K.tr(nam), K.ph("thamtu")], [["t", "I'm sorry! I moved the violin.", "Tớ xin lỗi! Tớ đã dời cây đàn đi.", 60], ["p", "Where did you put it?", "Bạn để nó ở đâu?", 60]]),
        o(K.lophoc, "“I put it in a big bag. Someone took the bag!”|“Tớ để trong một cái túi to. Có người đã lấy cái túi!”", [K.tr(nam, { cd: "lac" }), K.ph(linh)], [["p", "Oh no, Tom!", "Ôi không, Tom!", 60]])],
        hoiRe: "Where do you look first?|Bạn tìm ở đâu trước?", chon: [{ chu: "Look in the building.", nghia: "Tìm trong toà nhà", hinh: h("toanha"), toi: "tang" }, { chu: "Look in the street.", nghia: "Tìm ngoài phố", hinh: "w-road", toi: "pho" }] },
      tang: { tranh: [
        o(K.thangmay("?"), "This is the lift.|Đây là thang máy.", [K.tr("thamtu")], [["t", "The big bags are on the second floor.", "Những cái túi to ở tầng ba.", 60]], 0.6)],
        hoi: A.dap("From the ground floor, which way?|Từ tầng trệt thì đi lối nào?", "The bags are on the second floor.", ["Go upstairs.", "Go downstairs.", "Go past the street."], function (v) { return o(v === "Go downstairs." ? K.kho : K.pho, "", [K.tr("thamtu", { cd: "lac" })], [["t", v === "Go downstairs." ? "It's dark. There are no bags here!" : "I'm in the street now!", v === "Go downstairs." ? "Tối quá. Ở đây không có túi nào!" : "Mình ra tận ngoài phố rồi!", 60]], 0.6); }, "Ground floor → first floor → second floor. It's up!|Tầng trệt → tầng hai → tầng ba: đi lên!", h("tang0")), toi: "haiNguoi" },
      haiNguoi: { tranh: [
        o(K.thuvien, "Two people are on the second floor.|Có hai người ở tầng ba.", [K.tr(vuon), ["thamtu", 138, 168, 118], K.ph(bao)], [["t", "I'm a gardener. I like watering the flowers.", "Tôi là người làm vườn. Tôi thích tưới hoa.", 60], ["p", "I'm a reporter. I report the news.", "Tôi là phóng viên. Tôi đưa tin.", 60]])],
        hoi: A.hinh("What does the gardener do?|Người làm vườn làm việc gì?", "She grows flowers.", [["grows flowers", h("tronghoa")], ["reports the news", h("bantin")], ["plays the violin", h("violin")]], function (v) { return o(K.thuvien, "", [K.tr(vuon, { cd: "lac" }), [h(v === "reports the news" ? "bantin" : "violin"), 262, 170, 110]], [["t", v === "reports the news" ? "No, that's a reporter!" : "The violin? I can't play it!", v === "reports the news" ? "Không, đó là phóng viên!" : "Vi-ô-lông á? Tôi đâu biết chơi!", 60]]); }), toi: "re2" },
      re2: { tranh: [o(K.thuvien, "They both have a big bag.|Cả hai đều có một cái túi to.", [K.tr(vuon), ["thamtu", 138, 168, 118], K.ph(bao)], [["g", "Can I look in your bag, please?", "Cho cháu xem túi được không ạ?", 90]])], hoiRe: "Who do you ask?|Bạn hỏi ai?",
        chon: [{ chu: "the gardener", nghia: "người làm vườn", hinh: h("lamvuon"), toi: "kVuon" }, { chu: "the reporter", nghia: "phóng viên", hinh: h("phongvien"), toi: "phongVien" }] },
      kVuon: { tranh: [
        o(K.congvien, "She opens the bag. Flowers, flowers and… the violin!|Cô mở túi ra. Hoa, hoa và… cây đàn!", [K.tr(vuon), ["huongduong", 150, 190, 70], [dan, 200, 170, 80, { xoay: 10 }], K.ph("thamtu")], [["t", "Oh! I took the wrong bag. I'm sorry!", "Ôi! Tôi cầm nhầm túi. Tôi xin lỗi nhé!", 60]]),
        o(K.sankhau(false, "CONCERT"), "Six o'clock. Linh plays the violin.|Sáu giờ. Linh chơi đàn vi-ô-lông.", [[linh, 130, 160, 126, { cd: "nhun" }], [dan, 220, 186, 70], [vuon, 6, 176, 100], ["thamtu", 290, 176, 100]], [["g", "These flowers and this song are for you!", "Hoa này và bài hát này tặng mọi người!", 90]])], ket: "hoaNhac" },
      phongVien: { tranh: [
        o(K.thuvien, "", [K.tr("thamtu"), K.ph(bao)], [["p", "I found a violin! I wrote a story about it.", "Tôi nhặt được cây đàn! Tôi đã viết bài về nó.", 60]])],
        hoi: A.tu("What did the reporter do? Choose the word.|Phóng viên đã làm gì? Chọn từ đúng.", h("viettruyen"), "He ____ a story yesterday.", ["wrote", "writes", "write"], function (v) { return o(K.thuvien, "", [K.tr("thamtu"), K.ph(bao)], [["p", "“" + v[0].toUpperCase() + v.slice(1) + "”? But it was yesterday!", "Nhưng là chuyện hôm qua mà!", 60]]); }, "Yesterday! Use the past.|Chuyện hôm qua thì dùng quá khứ."), toi: "kTin" },
      kTin: { tranh: [
        o(K.pho, "The story is on TV. Everyone sees Linh's violin.|Câu chuyện lên tivi. Ai cũng thấy cây đàn của Linh.", [K.tr(linh), [h("bantin"), 146, 168, 110], K.ph(bao)], [["t", "My violin is on the news!", "Đàn của tớ lên bản tin rồi!", 60]]),
        o(K.sankhau(false, "CONCERT"), "One thousand people come to the concert!|Một nghìn người tới xem buổi diễn!", [K.tr(bao), [linh, 136, 166, 118, { cd: "nhun" }], [dan, 226, 190, 60], ["mat-khi", 300, 180, 84]], [["g", "Thank you for coming!", "Cảm ơn mọi người đã đến!", 90]])], ket: "banTin" },
      pho: { tranh: [
        o(K.pho, "A firefighter is in the street.|Có chú lính cứu hoả ở trên phố.", [K.tr("thamtu"), K.ph(lua)], [["t", "Did you see a big bag?", "Chú có thấy cái túi to không ạ?", 60], ["p", "Yes! A tall man took it. He's from Australia.", "Có! Một chú cao lớn đã lấy. Chú ấy đến từ Úc.", 60]])],
        hoi: A.dap("What nationality is he?|Chú ấy là người nước nào?", "He's from Australia.", ["He's Australian.", "He's American.", "He's Japanese."], function (v) { return o(K.pho, "", [["thamtu", 14, 166, 120], [h(v === "He's American." ? "nguoi-us" : "nguoi-jp"), 262, 166, 116]], [["p", v === "He's American." ? "Me? I'm from America!" : "Me? I'm from Japan!", v === "He's American." ? "Tôi á? Tôi đến từ Mỹ!" : "Tôi á? Tôi đến từ Nhật!", 60]]); }, "Australia → <b>Australian</b>"), toi: "diaChi" },
      diaChi: { tranh: [
        o(K.pho, "The man has a van. The van has an address.|Chú ấy có xe tải. Trên xe có ghi địa chỉ.", [K.tr("thamtu"), [h("house"), 170, 170, 100], K.ph(lua)], [["p", "It's one hundred and sixteen, Sea Street.", "Số một trăm mười sáu, phố Biển.", 60]])],
        hoi: A.dap("Write the number.|Chọn số đúng.", "one hundred and sixteen", ["116", "160", "106"], function (v) { return o(K.pho, "This is number " + v + ".|Đây là số " + v + ".", [K.tr("thamtu", { cd: "lac" }), K.ph("onglao")], [["p", "A violin? Here? No!", "Vi-ô-lông á? Ở đây á? Không có đâu!", 60]]); }, "one hundred (100) + sixteen (16)"), toi: "re3" },
      re3: { tranh: [o(K.pho, "The street has two ends.|Con phố có hai đầu.", [K.tr("thamtu"), K.ph(linh)], [["t", "He likes animals and he likes camping.", "Chú ấy thích động vật và thích cắm trại.", 60]])],
        chon: [{ chu: "the aquarium", nghia: "thuỷ cung", hinh: h("thuycung"), toi: "kCaheo" }, { chu: "the campsite", nghia: "khu cắm trại", hinh: h("camtrai"), toi: "kTrai" }] },
      kCaheo: { tranh: [
        o(K.khoi, "The bag is in front of the dolphin!|Cái túi ở trước mặt cá heo!", [["caheo", 220, 130, 130, { cd: "nhun" }], K.tr("thamtu")], [["t", "The dolphin likes the violin!", "Cá heo thích cây đàn!", 60]]),
        o(K.khoi, "Linh plays. The dolphin dances.|Linh chơi đàn. Cá heo nhảy múa.", [[linh, 14, 166, 116, { cd: "nhun" }], [dan, 110, 190, 64], ["caheo", 230, 126, 130, { cd: "nhun" }]], [["t", "This is the best concert!", "Đây là buổi diễn hay nhất!", 60]])], ket: "laLung" },
      kTrai: { tranh: [
        o(K.traidem, "People sit around the campfire.|Mọi người ngồi quanh lửa trại.", [K.tr("thamtu"), ["lua", 166, 190, 74, { cd: "nhun" }], [h("nguoi-au"), 266, 168, 110]], [["p", "Is this your violin? I took the wrong bag!", "Đàn của các cháu à? Chú cầm nhầm túi!", 60]]),
        o(K.traidem, "Linh played, and they danced around the campfire.|Linh chơi đàn, mọi người nhảy quanh lửa trại.", [[linh, 14, 166, 116, { cd: "nhun" }], [dan, 108, 190, 60], ["lua", 180, 196, 70, { cd: "nhun" }], [nam, 270, 168, 112, { cd: "nhun" }]], [["t", "We had a wonderful evening!", "Chúng tớ đã có một buổi tối tuyệt vời!", 60]])], ket: "luaTrai" }
    }
  });
})(window.CANH, window.ANH);

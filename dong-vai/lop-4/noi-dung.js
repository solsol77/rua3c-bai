/* Đóng vai lớp 4: mẫu câu Unit 1–10 (Tiếng Anh 4). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  var H = "tieng-anh-4/hinh/";
  DOAN({ ma: "ban-ngoai-hanh-tinh", ten: "The new friend from space", vi: "Người bạn mới từ vũ trụ", bt: "👽", mau: "#c9f0d8", ta: "Nam gặp bạn Zing ở công viên", canh: K.congvien,
    vai: [VAI("Nam"), VAI("Zing", "ngoaihanh")],
    vat: { 5: function (c) { return [[{ swim: H + "swimming", guitar: H + "guitar", bike: "xe" }[c.tai], 164, 190, 72, { cd: "nhun" }]]; } },
    loi: `
0 | Hello! Where are you from? | Xin chào! Bạn đến từ đâu? | Xuống giọng ở <b>from</b> ↘. Giọng tò mò nhé.
1 | I'm from the Moon! Where are you from? | Tớ đến từ Mặt Trăng! Còn bạn đến từ đâu? | Lần này nhấn vào <b>you</b>, vì em hỏi ngược lại.
0 | I'm from Viet Nam. What time is it on the Moon? | Tớ đến từ Việt Nam. Trên Mặt Trăng bây giờ là mấy giờ? | Nối âm <b>time is it</b>: nghe gần như “tai-mi-zit”.
1 | It's seven o'clock. It's time for breakfast! | Bảy giờ rồi. Đến giờ ăn sáng! | <b>breakfast</b> đọc /ˈbrekfəst/, tiếng đầu là “brek”.
0 | Can you ride a bike? | Bạn có biết đi xe đạp không? | <b>Can</b> nói nhẹ, nhấn vào <b>ride</b> và <b>bike</b>, lên giọng ↗.
1 ?tai | <b>can't</b> nói mạnh, <b>but</b> dừng một chút, rồi nói tiếp thật tự hào.
- swim | No, I can't, but I can swim. | Không, nhưng tớ biết bơi. | | tieng-anh-4/hinh/swimming
- guitar | No, I can't, but I can play the guitar. | Không, nhưng tớ biết chơi đàn ghi-ta. | | tieng-anh-4/hinh/guitar
- bike | Yes, I can. I can ride a horse, too! | Có. Tớ còn biết cưỡi ngựa nữa! | | xe
0 =tai | Nói như đang khen bạn thật lòng.
- swim | Great! Let's go to the swimming pool! | Tuyệt! Mình đến bể bơi nhé!
- guitar | Great! Let's sing a song! | Tuyệt! Mình cùng hát một bài nhé!
- bike | Great! Let's ride together! | Tuyệt! Mình cùng đạp xe nhé!
1 | Yes, let's go! You're my best friend on Earth! | Ừ, mình đi thôi! Bạn là bạn thân nhất của tớ trên Trái Đất! | <b>Earth</b>: đầu lưỡi giữa hai hàm răng ở âm cuối /θ/.
` });
  DOAN({ ma: "tiec-sinh-nhat", ten: "Lion's birthday party", vi: "Tiệc sinh nhật Sư tử", bt: "🎂", mau: "#ffe08a", ta: "Linh đến dự sinh nhật Sư tử", canh: K.nha,
    vai: [VAI("Linh"), VAI("Lion", "sutu")],
    vat: { 0: [["qua", 168, 192, 66]], 5: function (c) { return [[H + { grapes: "grapes", chips: "chips", lemonade: "nuocchanh" }[c.mon], 164, 186, 74, { cd: "nhun" }]]; } },
    loi: `
0 | Happy birthday, Lion! This is for you. | Chúc mừng sinh nhật Sư tử! Quà tặng bạn đây. | <b>birthday</b>: chữ <b>th</b> đặt đầu lưỡi giữa hai hàm răng.
1 | Thank you, Linh! Come in, please! | Cảm ơn Linh! Mời bạn vào! | Giọng oai như sư tử nhưng thật vui.
0 | When's your birthday? Is it today? | Sinh nhật bạn khi nào? Có phải hôm nay không? | Câu đầu xuống giọng ↘, câu sau lên giọng ↗.
1 | Yes, it is! It's in December. What do you want to eat? | Đúng rồi! Vào tháng Mười Hai. Bạn muốn ăn gì? | <b>want to</b> nói lướt, nhấn vào <b>eat</b>.
0 ?mon | <b>some</b> nói nhẹ, nhấn vào tên món.
- grapes | I want some grapes, please. | Cho tớ xin ít nho nhé. | | tieng-anh-4/hinh/grapes
- chips | I want some chips, please. | Cho tớ xin ít khoai tây chiên nhé. | | tieng-anh-4/hinh/chips
- lemonade | I want some lemonade, please. | Cho tớ xin ít nước chanh nhé. | | tieng-anh-4/hinh/nuocchanh
1 | Here you are. Can you sing, Linh? | Của bạn đây. Linh có biết hát không? | Lên giọng ở cuối câu hỏi ↗.
0 | Yes, I can. Let's sing together! | Có chứ. Mình cùng hát nhé! | <b>together</b>: nhấn vào tiếng giữa, to-<b>GE</b>-ther.
1 | Great! One, two, three. Roar! | Tuyệt! Một, hai, ba. Gừ ào! | Đếm rõ từng số rồi gầm thật to!
` });
})(window.CANH);

/* Đóng vai lớp 3: mẫu câu Unit 1–10 (Tiếng Anh 3). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  var H = "tieng-anh-3/hinh/";
  DOAN({ ma: "den-lop-muon", ten: "May I come in?", vi: "Em xin phép vào lớp ạ!", bt: "🦊", mau: "#ffd9a0", ta: "Cáo đến lớp muộn, thầy Cú hỏi", canh: K.lophoc,
    vai: [VAI("Fox", "cao"), VAI("Mr Owl", "cu")],
    loi: `
0 | Good morning, Mr Owl! May I come in? | Em chào thầy Cú! Em xin phép vào lớp ạ? | Câu xin phép: lên giọng ở <b>in</b> ↗, nói thật lễ phép.
1 | Good morning! Yes, you can. | Chào em! Em vào đi. | Nói chậm rãi như một thầy giáo hiền.
0 | Thank you! How are you? | Em cảm ơn ạ! Thầy có khỏe không ạ? | Nhấn vào <b>are</b>: How <b>ARE</b> you?
1 | Fine, thank you. Sit down, please. | Thầy khỏe, cảm ơn em. Mời em ngồi. | Âm cuối /n/ trong <b>Fine</b> và <b>down</b>: đầu lưỡi chạm lợi trên.
0 ?do | Lễ phép và lên giọng ở cuối câu ↗.
- open | May I open the window? | Em xin phép mở cửa sổ được không ạ? 
- speak | May I speak Vietnamese? | Em xin phép nói tiếng Việt được không ạ?
- out | May I go out? | Em xin phép ra ngoài được không ạ?
1 =do | <b>can't</b> phải nói rõ và mạnh; <b>can</b> thì nói nhẹ.
- open | Yes, you can. It's hot today! | Được chứ. Hôm nay nóng quá!
- speak | No, you can't. Speak English, please! | Không được. Em nói tiếng Anh nhé!
- out | No, you can't. Open your book, please! | Chưa được. Em mở sách ra nhé!
0 | OK, Mr Owl! | Vâng ạ, thầy Cú! | Nói dứt khoát, vui vẻ.
1 | Good! Let's start! | Tốt lắm! Mình bắt đầu nào! | Nhớ đủ âm /s/ và /t/ trong <b>Let's start</b>.
` });
  DOAN({ ma: "gio-ra-choi", ten: "Let's play!", vi: "Mình cùng chơi nhé!", bt: "⚽", mau: "#cfeec0", ta: "Khỉ rủ Chim cánh cụt chơi giờ ra chơi", canh: K.sanchoi,
    vai: [VAI("Monkey", "khi"), VAI("Penguin", "canhcut")],
    vat: { 3: function (c) { return [[H + { football: "football", chess: "covua", badminton: "badminton" }[c.tro], 166, 196, 66, { cd: "nhun" }]]; } },
    loi: `
0 | Hello! What's your name? | Xin chào! Tên bạn là gì? | Câu hỏi bắt đầu bằng What: xuống giọng ở cuối ↘.
1 | My name's Penguin. I'm eight years old. | Tên tớ là Chim cánh cụt. Tớ tám tuổi. | <b>eight</b>: bật nhẹ âm /t/ ở cuối.
0 | What do you do at break time? | Giờ ra chơi bạn làm gì? | <b>do you</b> nói lướt; nhấn vào <b>break time</b>.
1 ?tro | Nhấn vào tên trò chơi.
- football | I play football. | Tớ chơi bóng đá. | | tieng-anh-3/hinh/football
- chess | I play chess. | Tớ chơi cờ vua. | | tieng-anh-3/hinh/covua
- badminton | I play badminton. | Tớ chơi cầu lông. | | tieng-anh-3/hinh/badminton
0 =tro | <b>too</b> kéo dài: tuuu.
- football | I like football, too! | Tớ cũng thích bóng đá!
- chess | I like chess, too! | Tớ cũng thích cờ vua!
- badminton | I like badminton, too! | Tớ cũng thích cầu lông!
1 | Is that our playground? | Kia có phải sân chơi của mình không? | Câu hỏi Yes/No: lên giọng ở cuối ↗.
0 | Yes, it is. Let's go to the playground! | Đúng rồi. Mình cùng ra sân chơi nhé! | Nối âm <b>it is</b>: nghe gần như “i-tiz”.
1 | OK, let's go! | Được, mình đi thôi! | Nói thật hào hứng.
` });
})(window.CANH);

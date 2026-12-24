/* Đóng vai lớp 12: Unit 5 việc làm, Unit 3 sống xanh (Tiếng Anh 12). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  DOAN({ ma: "phong-van", ten: "The job interview", vi: "Phỏng vấn việc làm thêm", bt: "💼", mau: "#b7c4ff", ta: "Unit 5: trả lời phỏng vấn", canh: K.thuvien,
    vai: [VAI("Ms Lan", "kythuat"), VAI("An")],
    loi: `
0 | Good morning, An. Thanks for coming. Please have a seat. | Chào An. Cảm ơn em đã đến. Mời em ngồi. | Giọng chuyên nghiệp, thân thiện. | Chào, cảm ơn đã đến, mời ngồi
1 | Good morning, Ms Lan. Thank you for inviting me. | Chào chị Lan. Cảm ơn chị đã mời em. | <b>inviting me</b>: nhấn tiếng giữa in-<b>VI</b>-ting. | Chào, cảm ơn đã mời
0 | So, why are you interested in this part-time job? | Vậy vì sao em quan tâm đến việc làm thêm này? | Nhấn vào <b>why</b>, xuống giọng ở cuối ↘. | Hỏi vì sao quan tâm công việc này
1 ?lido | Nói chậm, tự tin, đừng kết thúc câu bằng giọng lên.
- kinhnghiem | I'd like to gain experience while I'm still at school. | Em muốn có kinh nghiệm ngay khi còn đi học. | Muốn có kinh nghiệm khi còn đi học
- sach | I love books, and I enjoy helping people find them. | Em mê sách và thích giúp mọi người tìm sách. | Mê sách, thích giúp người khác tìm sách
- tiengAnh | I want to practise my English with foreign customers. | Em muốn luyện tiếng Anh với khách nước ngoài. | Muốn luyện tiếng Anh với khách nước ngoài
0 =lido | Tỏ ra quan tâm, rồi hỏi tiếp.
- kinhnghiem | That's a good attitude. Have you ever worked before? | Thái độ tốt đấy. Em đã từng đi làm chưa? | Khen thái độ, hỏi đã từng đi làm chưa
- sach | Wonderful. Have you ever worked in a bookshop? | Tuyệt. Em đã từng làm ở hiệu sách chưa? | Khen, hỏi đã làm ở hiệu sách chưa
- tiengAnh | Excellent. Have you ever helped a foreign visitor? | Rất tốt. Em đã từng giúp khách nước ngoài chưa? | Khen, hỏi đã giúp khách nước ngoài chưa
1 | Not exactly, but I've volunteered at our school library. | Chưa hẳn ạ, nhưng em từng tình nguyện ở thư viện trường. | <b>volunteered</b>: nhấn tiếng cuối, vo-lun-<b>TEERED</b>. | Chưa hẳn, nhưng từng tình nguyện ở thư viện trường
0 | Great. What would you do if a customer got angry? | Tốt. Em sẽ làm gì nếu khách nổi giận? | Nối âm <b>got angry</b>. | Hỏi sẽ làm gì nếu khách nổi giận
1 | I'd stay calm, listen carefully and try to find a solution. | Em sẽ bình tĩnh, lắng nghe kĩ và cố tìm cách giải quyết. | <b>calm</b> /kɑːm/: chữ l không đọc. Liệt kê ↗ ↗ ↘. | Bình tĩnh, lắng nghe, tìm cách giải quyết
0 | Good answer. Do you have any questions for me? | Trả lời hay lắm. Em có câu hỏi nào cho chị không? | Lên giọng ở <b>me</b> ↗. | Khen, hỏi có câu hỏi nào không
1 | Yes. When could I start? | Dạ có. Khi nào em có thể bắt đầu ạ? | Tự tin, mỉm cười khi nói: người nghe nhận ra được. | Hỏi khi nào có thể bắt đầu
` });
  DOAN({ ma: "song-xanh", ten: "The rubbish detective", vi: "Thám tử thùng rác", bt: "♻️", mau: "#b5e0a5", ta: "Unit 3: thuyết phục bạn sống xanh", canh: K.sanchoi,
    vai: [VAI("Mai"), VAI("An")],
    loi: `
0 | Stop right there! What are you throwing away? | Đứng lại đó! Bạn đang vứt cái gì thế? | Giọng thám tử, nhấn vào <b>Stop</b>. <b>throwing away</b> nối liền. | Bắt dừng lại, hỏi đang vứt gì
1 ?rac | Giọng ngơ ngác, vô tội.
- hop | Just a cardboard box. Why? | Chỉ là cái hộp bìa thôi mà. Sao thế? | Chỉ là hộp bìa, hỏi lại sao thế
- lo | Just a glass jar. Why? | Chỉ là cái lọ thuỷ tinh thôi mà. Sao thế? | Chỉ là lọ thuỷ tinh, hỏi lại sao thế
- vo | Just some fruit peel. Why? | Chỉ là ít vỏ hoa quả thôi mà. Sao thế? | Chỉ là vỏ hoa quả, hỏi lại sao thế
0 =rac | Nhấn vào động từ chỉ cách xử lí.
- hop | You could flatten it and recycle it, which saves trees. | Bạn có thể ép phẳng rồi tái chế, như thế cứu được cây. | Khuyên ép phẳng, tái chế để cứu cây
- lo | You could rinse it out and reuse it, which cuts waste. | Bạn có thể tráng sạch rồi dùng lại, như thế giảm rác. | Khuyên tráng sạch, dùng lại để giảm rác
- vo | You could turn it into compost, which helps plants grow. | Bạn có thể ủ thành phân, như thế giúp cây lớn. | Khuyên ủ thành phân giúp cây lớn
1 | Honestly, can one person really make a difference? | Nói thật nhé, một người thì thay đổi được gì chứ? | <b>Honestly</b>: chữ h không đọc, /ˈɒnɪstli/. | Nghi ngờ một người có thay đổi được gì không
0 | One person, no. But one school? Definitely. | Một người thì không. Nhưng cả một trường thì chắc chắn có. | Nói ba câu thật ngắn, dừng rõ giữa các câu. | Một người thì không, cả trường thì được
1 | OK, detective. What's your plan? | Được rồi, thám tử. Kế hoạch của bạn là gì? | Giọng trêu nhưng bắt đầu quan tâm. | Gọi thám tử, hỏi kế hoạch
0 | No more single-use bottles. Everyone brings their own. | Không dùng chai một lần nữa. Ai cũng mang chai của mình. | <b>single-use</b>: use ở đây đọc /juːs/, âm cuối /s/. | Bỏ chai dùng một lần, ai cũng tự mang chai
1 | That depends on our friends. Will they agree? | Còn tuỳ các bạn mình. Họ có đồng ý không? | <b>depends on</b> nối âm: nghe gần như “đi-pen-zon”. | Nói còn tuỳ các bạn, hỏi họ có đồng ý không
0 | They will if the coolest boy in class goes first. | Có chứ, nếu bạn nam ngầu nhất lớp làm trước. | Giọng tinh quái, chậm lại ở <b>goes first</b>. | Có, nếu bạn nam ngầu nhất lớp làm trước
1 | Flattery works. Hand me that reusable bottle! | Nịnh thế là hiệu quả đấy. Đưa mình cái chai dùng lại kia nào! | <b>reusable</b>: nhấn tiếng giữa, re-<b>U</b>-sa-ble. | Thừa nhận bị nịnh, xin chai dùng lại
` });
})(window.CANH);

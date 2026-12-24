/* Đóng vai lớp 7: Unit 2 sức khỏe, Unit 5 món ăn (Tiếng Anh 7). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  DOAN({ ma: "kham-benh", ten: "At the doctor's", vi: "Ở phòng khám", bt: "🩺", mau: "#9fdccf", ta: "Unit 2: nói về sức khỏe, nghe lời khuyên", canh: K.phongtn,
    vai: [VAI("Nam"), VAI("Doctor", "bacsi")],
    loi: `
0 | Good morning, doctor. I don't feel well. | Chào bác sĩ. Cháu thấy không khỏe ạ. | Giọng mệt mỏi, nói chậm. Nhấn vào <b>don't</b> và <b>well</b>. | Chào bác sĩ, nói mình thấy không khỏe
1 | Good morning, Nam. What's the matter? | Chào Nam. Cháu bị sao thế? | Câu hỏi What: xuống giọng ở cuối ↘. | Chào Nam, hỏi cháu bị sao
0 ?benh | Nhấn vào tên bệnh. <b>have</b> nói nhẹ.
- mat | I have red eyes, and they hurt. | Mắt cháu bị đỏ và đau ạ. | Mắt đỏ và đau
- nang | I have sunburn on my arms. | Tay cháu bị cháy nắng ạ. | Tay bị cháy nắng
- mun | I have acne on my face. | Mặt cháu bị mụn ạ. | Mặt bị mụn
1 =benh | Câu hỏi Yes/No: lên giọng ở cuối ↗.
- mat | I see. Do you read in dim light? | Bác hiểu rồi. Cháu có hay đọc sách chỗ thiếu sáng không? | Hỏi có hay đọc sách chỗ thiếu sáng không
- nang | I see. Do you wear a hat outdoors? | Bác hiểu rồi. Ra ngoài cháu có đội mũ không? | Hỏi ra ngoài có đội mũ không
- mun | I see. Do you eat a lot of fast food? | Bác hiểu rồi. Cháu có ăn nhiều đồ ăn nhanh không? | Hỏi có ăn nhiều đồ ăn nhanh không
0 =benh | Giọng ngại ngùng, như vừa bị phát hiện.
- mat | Well, yes. I read in bed every night. | Dạ, có ạ. Tối nào cháu cũng đọc sách trên giường. | Thú nhận tối nào cũng đọc sách trên giường
- nang | Well, no. I usually forget it. | Dạ, không ạ. Cháu hay quên mũ lắm. | Thú nhận hay quên mũ
- mun | Well, yes. I have fried chicken every day. | Dạ, có ạ. Ngày nào cháu cũng ăn gà rán. | Thú nhận ngày nào cũng ăn gà rán
1 =benh | Lời khuyên: nhấn vào động từ, giọng ân cần nhưng rõ ràng.
- mat | Turn on a bright lamp, and use these eye drops. | Cháu bật đèn sáng lên, và dùng lọ thuốc nhỏ mắt này nhé. | Khuyên bật đèn sáng, dùng thuốc nhỏ mắt
- nang | Wear a hat and use sun cream every day. | Hằng ngày cháu nhớ đội mũ và bôi kem chống nắng nhé. | Khuyên đội mũ và bôi kem chống nắng
- mun | Eat more vegetables, and wash your face twice a day. | Cháu ăn nhiều rau hơn, và rửa mặt hai lần mỗi ngày nhé. | Khuyên ăn nhiều rau, rửa mặt ngày hai lần
0 | Should I stay at home today? | Hôm nay cháu có nên nghỉ ở nhà không ạ? | Chữ l trong <b>Should</b> không đọc: /ʃʊd/. Giọng đầy hi vọng. | Hỏi hôm nay có nên nghỉ ở nhà không
1 | Nice try, Nam! You can go to school. | Khéo xin đấy Nam! Cháu đi học được mà. | <b>Nice try</b>: giọng trêu đùa, cười nhẹ. | Trêu Nam, bảo vẫn đi học được
0 | OK. Thank you for your advice, doctor. | Vâng ạ. Cháu cảm ơn lời khuyên của bác sĩ. | <b>advice</b> /ədˈvaɪs/: nhấn tiếng sau, âm cuối /s/. | Cảm ơn lời khuyên của bác sĩ
1 | You're welcome. Take care! | Không có gì. Cháu giữ sức khỏe nhé! | Hai từ <b>Take care</b> nói liền, âm /k/ chỉ đọc một lần kéo dài. | Đáp lại, dặn giữ sức khỏe
` });
  DOAN({ ma: "goi-mon", ten: "At the restaurant", vi: "Ở nhà hàng", bt: "🍜", mau: "#ffb98f", ta: "Unit 5: gọi món, hỏi giá", canh: K.tiem,
    vai: [VAI("Linh"), VAI("Chef", "daubep")],
    loi: `
0 | Hello! What's the special today? | Chào bác! Hôm nay có món gì đặc biệt ạ? | <b>special</b> đọc /ˈspeʃl/, nhấn tiếng đầu. | Chào, hỏi món đặc biệt hôm nay
1 | Welcome! We have beef noodle soup, spring rolls and pancakes. | Mời cháu! Quán có phở bò, nem rán và bánh xèo. | Liệt kê: lên giọng ở hai món đầu ↗↗, xuống ở món cuối ↘. | Mời chào, kể ba món: phở bò, nem, bánh xèo
0 ?mon | <b>I'd like</b> lịch sự hơn <b>I want</b>. Giữ âm /d/ nhỏ.
- pho | I'd like some noodle soup, please. | Cho cháu một ít phở ạ. | Xin gọi phở
- nem | I'd like some spring rolls, please. | Cho cháu mấy cái nem ạ. | Xin gọi nem
- xeo | I'd like some pancakes, please. | Cho cháu mấy cái bánh xèo ạ. | Xin gọi bánh xèo
1 =mon | Lên giọng ở cuối câu hỏi ↗.
- pho | Good choice! Would you like any chilli in it? | Chọn khéo lắm! Cháu có muốn cho ớt không? | Khen chọn khéo, hỏi có cho ớt không
- nem | Good choice! Would you like any fish sauce? | Chọn khéo lắm! Cháu có dùng nước mắm không? | Khen chọn khéo, hỏi có dùng nước mắm không
- xeo | Good choice! Would you like any vegetables with them? | Chọn khéo lắm! Cháu có ăn kèm rau không? | Khen chọn khéo, hỏi có ăn kèm rau không
0 | Yes, please, but only a little. | Dạ có, nhưng một chút thôi ạ. | <b>little</b>: nhấn tiếng đầu, tiếng sau đọc lướt. | Đồng ý, nhưng chỉ một chút
1 | No problem. Anything to drink? | Được thôi. Cháu uống gì không? | Câu ngắn nhưng vẫn lên giọng ↗. | Đồng ý, hỏi có uống gì không
0 | A glass of lemonade, please. How much is it? | Cho cháu một cốc nước chanh. Hết bao nhiêu ạ? | Nối âm <b>glass of</b> và <b>much is it</b>. | Gọi một cốc nước chanh, hỏi giá
1 | It's sixty thousand dong altogether. | Tất cả là sáu mươi nghìn đồng. | <b>sixty</b> nhấn tiếng đầu để không nhầm với <b>sixteen</b>. | Báo giá tất cả sáu mươi nghìn đồng
0 | Here you are. Wow, it smells delicious! | Cháu gửi ạ. Ôi, thơm quá! | <b>delicious</b>: nhấn tiếng giữa, de-<b>LI</b>-cious. | Đưa tiền, khen thơm ngon
1 | Thank you! Enjoy your meal! | Cảm ơn cháu! Chúc cháu ngon miệng! | <b>Enjoy your</b> nói liền, giọng tươi. | Cảm ơn, chúc ngon miệng
` });
})(window.CANH);

/* Đóng vai lớp 9: Unit 3 sống khỏe, Unit 4 và 6 ngày xưa (Tiếng Anh 9). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  DOAN({ ma: "goc-tu-van", ten: "Talking to a counsellor", vi: "Trò chuyện với cô tư vấn", bt: "💬", mau: "#b9e3d0", ta: "Unit 3: nói về áp lực, nghe lời khuyên", canh: K.thuvien,
    vai: [VAI("Nam"), VAI("Ms Hoa", "cogiao")],
    loi: `
0 | Excuse me, Ms Hoa. Do you have a minute? | Em chào cô Hoa. Cô có rảnh một chút không ạ? | Lên giọng ở <b>minute</b> ↗, giọng hơi ngập ngừng. | Chào cô, hỏi cô có rảnh một chút không
1 | Of course, Nam. Have a seat. What's on your mind? | Có chứ Nam. Em ngồi đi. Em đang nghĩ gì vậy? | Giọng ấm, chậm. <b>What's on your</b> nối liền. | Mời Nam ngồi, hỏi em đang bận lòng chuyện gì
0 ?chuyen | Nhấn vào điều làm em lo. Thở ra trước khi nói.
- han | I'm stressed out. I have three deadlines this week. | Em căng thẳng quá. Tuần này em có ba hạn nộp bài. | Căng thẳng vì ba hạn nộp bài trong tuần
- ngu | I can't sleep. I keep thinking about my exams. | Em không ngủ được. Em cứ nghĩ mãi về kì thi. | Không ngủ được vì nghĩ mãi về kì thi
- dt | I can't focus. My phone is a big distraction. | Em không tập trung được. Điện thoại làm em xao nhãng. | Không tập trung được vì điện thoại
1 | I understand. Many students feel the same way. | Cô hiểu. Nhiều bạn cũng thấy như em. | Nhấn vào <b>understand</b> và <b>same</b>. | Cảm thông, nói nhiều bạn cũng vậy
0 | Really? What should I do? | Thật ạ? Em nên làm gì bây giờ? | <b>Really</b> lên giọng ↗, câu sau xuống giọng ↘. | Hỏi lại thật không, xin lời khuyên
1 =chuyen | Mệnh đề <b>If</b> lên giọng nhẹ ở dấu phẩy ↗, vế sau xuống ↘.
- han | If you plan your week, you can finish one task at a time. | Nếu lên kế hoạch cho tuần, em có thể làm xong từng việc một. | Khuyên lên kế hoạch tuần, làm từng việc một
- ngu | If you do some yoga before bed, you may sleep better. | Nếu tập chút yoga trước khi ngủ, em có thể ngủ ngon hơn. | Khuyên tập yoga trước khi ngủ
- dt | If you leave your phone in another room, you can focus better. | Nếu để điện thoại ở phòng khác, em sẽ tập trung hơn. | Khuyên để điện thoại ở phòng khác
0 | That sounds simple. But what if it doesn't work? | Nghe đơn giản ạ. Nhưng nếu không hiệu quả thì sao ạ? | <b>what if</b> nối âm: nghe gần như “wo-tif”. | Khen đơn giản, lo nếu không hiệu quả
1 | Then we must try something else. You're not alone, Nam. | Thì mình sẽ thử cách khác. Em không một mình đâu Nam. | Nhấn vào <b>not</b> để động viên. | Hứa thử cách khác, nói em không một mình
0 | Thank you, Ms Hoa. I feel much better now. | Em cảm ơn cô Hoa. Giờ em thấy nhẹ lòng hơn nhiều. | Giọng nhẹ nhõm, nhấn vào <b>much better</b>. | Cảm ơn, nói đã thấy khá hơn nhiều
1 | Good. Come back next week and tell me how it goes. | Tốt rồi. Tuần sau em quay lại kể cô nghe nhé. | <b>how it goes</b> nói liền một hơi. | Dặn tuần sau quay lại kể
` });
  DOAN({ ma: "chuyen-ong-ke", ten: "Grandpa's old days", vi: "Chuyện ngày xưa của ông", bt: "📻", mau: "#e5c99a", ta: "Unit 4 và 6: hỏi ông về ngày xưa", canh: K.nha,
    vai: [VAI("Linh"), VAI("Grandpa", "onglao")],
    loi: `
0 | Grandpa, what were you doing at my age? | Ông ơi, hồi bằng tuổi cháu ông làm gì ạ? | <b>were you</b> nói lướt, nhấn vào <b>my</b>. | Hỏi hồi bằng tuổi mình ông làm gì
1 | Well, I was working in the fields before school every day. | À, ngày nào ông cũng làm đồng trước khi đi học. | Kể chậm rãi, như đang nhớ lại. | Kể ngày nào cũng làm đồng trước khi đi học
0 | Every day? How did you get to school? | Ngày nào cũng thế ạ? Ông đến trường bằng gì? | <b>Every day</b> lên giọng ngạc nhiên ↗. | Ngạc nhiên, hỏi ông đi học bằng gì
1 | I walked five kilometres, usually barefoot! | Ông đi bộ năm cây số, thường là đi chân đất! | <b>walked</b>: đuôi -ed đọc /t/. | Đi bộ năm cây số, thường đi chân đất
0 | That's amazing! Did you have electricity at home? | Phục ông quá! Nhà mình hồi đó có điện không ạ? | <b>electricity</b>: nhấn tiếng thứ ba, e-lec-<b>TRI</b>-ci-ty. | Thán phục, hỏi nhà có điện không
1 | No, we studied by an oil lamp. | Không, nhà ông học bên đèn dầu. | Nối âm <b>an oil</b>. | Không có, phải học bên đèn dầu
0 ?hoi | Giọng tò mò, xuống giọng ở cuối ↘.
- choi | What did you do for fun? | Ông chơi gì cho vui ạ? | Hỏi ông chơi gì cho vui
- lienlac | How did you talk to friends far away? | Ông nói chuyện với bạn ở xa thế nào ạ? | Hỏi cách liên lạc với bạn ở xa
- tv | Did you watch television? | Hồi đó ông có xem ti vi không ạ? | Hỏi có xem ti vi không
1 =hoi | Kể vui, nhấn vào chi tiết thú vị.
- choi | We flew kites and swam in the river until sunset. | Bọn ông thả diều, bơi sông đến lúc mặt trời lặn. | Thả diều, bơi sông đến khi mặt trời lặn
- lienlac | We wrote letters and waited weeks for an answer. | Bọn ông viết thư rồi chờ hồi âm hàng tuần. | Viết thư, chờ hồi âm hàng tuần
- tv | The whole village shared one small television! | Cả làng xem chung một chiếc ti vi nhỏ! | Cả làng xem chung một ti vi nhỏ
0 | I wish I could visit those days, Grandpa. | Ước gì cháu được về thăm ngày ấy, ông ạ. | <b>I wish</b> kéo dài một chút, giọng mơ màng. | Ước được về thăm ngày ấy
1 | You just did, my dear. Now, teach me to use this phone! | Cháu vừa về đấy thôi. Giờ dạy ông dùng điện thoại này nào! | Dừng một nhịp sau <b>my dear</b>, câu sau nói tinh nghịch. | Bảo cháu vừa về rồi, nhờ dạy dùng điện thoại
` });
})(window.CANH);

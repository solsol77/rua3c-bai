/* Đóng vai lớp 10: Unit 1 gia đình, Unit 5 phát minh (Tiếng Anh 10). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  DOAN({ ma: "chia-viec-nha", ten: "Whose turn is it?", vi: "Đến lượt ai làm việc nhà?", bt: "🧺", mau: "#ffc9a3", ta: "Unit 1: thương lượng việc nhà", canh: K.nha,
    vai: [VAI("Mai"), VAI("An")],
    loi: `
0 | An, are you still playing games? It's your turn to do the washing-up. | An, em vẫn đang chơi game à? Đến lượt em rửa bát đấy. | <b>still</b> và <b>your</b> nhấn mạnh để tỏ ý sốt ruột. | Hỏi An vẫn chơi game à, nhắc đến lượt rửa bát
1 | Can I do it later? I'm in the middle of something. | Lát nữa em làm được không? Em đang dở tay. | Nối âm <b>middle of</b>. Giọng năn nỉ. | Xin làm sau, vì đang dở tay
0 | You always say that! Mum is working late tonight. | Lúc nào em cũng nói thế! Tối nay mẹ làm về muộn. | Nhấn vào <b>always</b>. | Trách lúc nào cũng nói vậy, báo tối nay mẹ về muộn
1 | Really? I didn't know. Is Dad cooking? | Thật à? Em không biết. Bố đang nấu cơm ạ? | <b>didn't know</b>: âm /t/ nuốt lại, không bật. | Ngạc nhiên, hỏi bố đang nấu cơm à
0 | Yes, and I'm doing the laundry. Everyone is busy. | Ừ, còn chị đang giặt đồ. Ai cũng bận cả. | <b>laundry</b> đọc /ˈlɔːndri/. | Đúng, còn mình đang giặt đồ, ai cũng bận
1 ?doi | Giọng thương lượng: chậm lại ở đề nghị của em.
- rac | OK, let's make a deal. I'll wash up and put out the rubbish. | Được rồi, thoả thuận nhé. Em rửa bát và đổ rác luôn. | Đề nghị rửa bát và đổ rác luôn
- doi | OK, let's make a deal. I'll wash up if you help me dry the dishes. | Được rồi, thoả thuận nhé. Em rửa bát nếu chị lau bát giúp. | Đề nghị rửa bát nếu chị lau bát giúp
- cho | OK, let's make a deal. Give me five minutes to save my game. | Được rồi, thoả thuận nhé. Cho em năm phút để lưu game. | Xin năm phút để lưu game
0 =doi | Giọng dịu lại, có chút trêu.
- rac | Wow, two chores? Who are you, and where is my brother? | Ôi, hẳn hai việc? Bạn là ai, em trai tôi đâu rồi? | Trêu vì em nhận hẳn hai việc
- doi | Fair enough. Teamwork is faster anyway. | Hợp lí đấy. Làm chung vẫn nhanh hơn. | Đồng ý, nói làm chung nhanh hơn
- cho | Five minutes, not fifty! I'm watching the clock. | Năm phút thôi, không phải năm mươi! Chị canh đồng hồ đấy. | Nhắc năm phút chứ không phải năm mươi
1 | You know, sharing housework isn't so bad. | Chị biết không, chia việc nhà cũng không tệ lắm. | <b>housework</b> nhấn tiếng đầu. | Thừa nhận chia việc nhà cũng không tệ
0 | Exactly! It strengthens family bonds. | Chính xác! Nó làm gia đình gắn bó hơn. | <b>strengthens</b> /ˈstreŋθnz/: tập chậm từng cụm âm. | Đồng ý, nói việc đó giúp gia đình gắn bó
1 | You sound just like Mum! | Chị nói y như mẹ! | Nhấn vào <b>Mum</b>, giọng cười. | Trêu chị nói y như mẹ
` });
  DOAN({ ma: "robot-moi", ten: "My new robot", vi: "Chú robot mới", bt: "🤖", mau: "#a8d8ff", ta: "Unit 5: hỏi robot về trí tuệ nhân tạo", canh: K.xuong,
    vai: [VAI("An"), { ten: "Robo", hinh: K.robot(), anh: "kythuat" }],
    loi: `
0 | Hello? Is this thing working? | A lô? Cái này có chạy không nhỉ? | Lên giọng ở <b>working</b> ↗, như đang thử máy. | Chào thử, hỏi cái này có chạy không
1 | Good evening. I am Robo. I have been waiting for you. | Chào buổi tối. Tôi là Robo. Tôi đã đợi bạn. | Nói đều từng từ như robot: ngắt rõ, ít lên xuống. | Chào, xưng tên Robo, nói đã đợi bạn
0 | Cool! What can you do, Robo? | Hay quá! Bạn làm được gì, Robo? | Nhấn vào <b>do</b>, xuống giọng ↘. | Khen hay, hỏi Robo làm được gì
1 | I can clean your room, translate languages and tell jokes. | Tôi có thể dọn phòng, dịch ngôn ngữ và kể chuyện cười. | Liệt kê: ↗ ↗ ↘. | Kể ba việc: dọn phòng, dịch, kể chuyện cười
0 ?nho | Câu nhờ lịch sự với <b>Could you</b>, lên giọng ↗.
- bai | Could you do my homework for me? | Bạn làm bài tập hộ tôi được không? | Nhờ làm bài tập hộ
- cuoi | Could you tell me a joke? | Bạn kể một chuyện cười được không? | Nhờ kể chuyện cười
- phong | Could you clean my room right now? | Bạn dọn phòng cho tôi ngay được không? | Nhờ dọn phòng ngay
1 =nho | Giữ giọng robot nghiêm túc, như thế mới buồn cười.
- bai | I could, but then I would be the clever one. | Được, nhưng khi đó người giỏi lên là tôi. | Được, nhưng người giỏi lên sẽ là robot
- cuoi | Why was the computer cold? It left its Windows open. | Vì sao máy tính bị lạnh? Vì nó quên đóng cửa sổ. | Kể: máy tính bị lạnh vì quên đóng cửa sổ
- phong | I have scanned your room. I need a bigger battery. | Tôi đã quét phòng bạn. Tôi cần pin to hơn. | Đã quét phòng, cần pin to hơn
0 | Ha ha! You're funnier than my phone. | Ha ha! Bạn vui hơn điện thoại của tôi. | Cười tự nhiên, nhấn vào <b>funnier</b>. | Cười, khen vui hơn điện thoại
1 | Thank you. But remember, humans invented me. | Cảm ơn. Nhưng hãy nhớ, con người đã phát minh ra tôi. | <b>invented</b>: đuôi -ed đọc /ɪd/ vì đứng sau /t/. | Cảm ơn, nhắc con người đã phát minh ra mình
0 | Do you think robots will replace us one day? | Bạn có nghĩ một ngày robot sẽ thay thế chúng tôi? | <b>replace</b>: nhấn tiếng sau. | Hỏi liệu robot có thay thế con người không
1 | No. We have the answers, but you have the questions. | Không. Chúng tôi có câu trả lời, còn các bạn có câu hỏi. | Nhấn tương phản: <b>answers</b> và <b>questions</b>. | Không; robot có câu trả lời, con người có câu hỏi
` });
})(window.CANH);

/* Đóng vai lớp 8: Unit 2 nông thôn, Unit 3 tuổi teen (Tiếng Anh 8). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  DOAN({ ma: "ve-que", ten: "A day on the farm", vi: "Một ngày ở nông trại", bt: "🐃", mau: "#cfe59a", ta: "Unit 2: so sánh làng quê và thành phố", canh: K.trangtrai,
    vai: [VAI("Linh"), VAI("Farmer", "nguoilamvuon")],
    vat: { 0: [["ngua", 160, 180, 76]] },
    loi: `
0 | Good morning! What are you doing? | Cháu chào bác! Bác đang làm gì thế ạ? | Xuống giọng ở <b>doing</b> ↘. | Chào, hỏi bác đang làm gì
1 | Morning! I'm feeding the animals before breakfast. | Chào cháu! Bác cho gia súc ăn trước bữa sáng. | <b>animals</b>: nhấn tiếng đầu, <b>AN</b>-i-mals. | Đang cho gia súc ăn trước bữa sáng
0 | So early! Do you get up earlier in summer? | Sớm thế ạ! Mùa hè bác dậy sớm hơn không? | <b>earlier</b> /ˈɜːliə/: nhấn tiếng đầu. | Ngạc nhiên vì sớm, hỏi mùa hè có dậy sớm hơn không
1 | Yes, much earlier. We harvest the rice in June. | Có, sớm hơn nhiều. Tháng Sáu nhà bác gặt lúa. | Nhấn vào <b>much</b> để tỏ ý “hơn nhiều”. | Đúng, sớm hơn nhiều; tháng Sáu gặt lúa
0 ?giup | <b>Can I</b> nối âm: nghe gần như “kơ-nai”.
- sua | Can I help you milk the cows? | Cháu vắt sữa bò giúp bác được không ạ? | Xin giúp vắt sữa bò
- ca | Can I help you catch some fish? | Cháu bắt cá giúp bác được không ạ? | Xin giúp bắt cá
- trau | Can I help you herd the buffaloes? | Cháu chăn trâu giúp bác được không ạ? | Xin giúp chăn trâu
1 =giup | Giọng hào sảng, vừa nói vừa cười.
- sua | Of course! Sit here, and work more gently than me. | Được chứ! Ngồi đây, và làm nhẹ tay hơn bác nhé. | Đồng ý, bảo ngồi đây và làm nhẹ tay hơn
- ca | Of course! But you must move more quietly than the fish. | Được chứ! Nhưng cháu phải đi khẽ hơn cả cá đấy. | Đồng ý, dặn đi khẽ hơn cả cá
- trau | Of course! But they walk faster than you think. | Được chứ! Nhưng chúng đi nhanh hơn cháu tưởng đấy. | Đồng ý, báo trâu đi nhanh hơn cháu tưởng
0 | This is fun! Life here is more peaceful than in the city. | Vui quá! Cuộc sống ở đây yên bình hơn thành phố. | <b>than</b> đọc nhẹ /ðən/, nhấn vào <b>peaceful</b> và <b>city</b>. | Khen vui, nói ở đây yên bình hơn thành phố
1 | That's true, but we work harder, too! | Đúng thế, nhưng nhà bác cũng làm vất vả hơn! | Nhấn vào <b>harder</b>. | Đồng ý, nhưng làm cũng vất vả hơn
0 | Can I come back next weekend? | Cuối tuần sau cháu quay lại được không ạ? | Lên giọng ở <b>weekend</b> ↗, giọng háo hức. | Xin cuối tuần sau quay lại
1 | Any time! Bring your old shoes. | Lúc nào cũng được! Nhớ mang giày cũ nhé. | Nối âm <b>your old</b>. | Mời đến lúc nào cũng được, dặn mang giày cũ
` });
  DOAN({ ma: "chon-cau-lac-bo", ten: "Which club?", vi: "Chọn câu lạc bộ nào?", bt: "♟️", mau: "#a9c7ff", ta: "Unit 3: tâm sự chuyện học, rủ vào câu lạc bộ", canh: K.lophoc,
    vai: [VAI("Nam"), VAI("Linh")],
    loi: `
0 | You look tired, Linh. What's wrong? | Trông cậu mệt thế Linh. Có chuyện gì vậy? | Giọng quan tâm, xuống giọng ở <b>wrong</b> ↘. | Hỏi thăm Linh vì trông mệt
1 | I have too much schoolwork. It's so stressful! | Tớ nhiều bài quá. Căng thẳng ghê! | <b>stressful</b>: giữ cụm /str/, đừng chêm “ơ” vào giữa. | Than nhiều bài, căng thẳng
0 | You need a break. Why don't you join a club? | Cậu cần nghỉ chút. Sao không tham gia câu lạc bộ đi? | Rủ rê nên giọng nhẹ nhàng, xuống ở cuối ↘. | Khuyên nghỉ, rủ tham gia câu lạc bộ
1 | I'd love to; however, I don't know which one to choose. | Tớ thích lắm, nhưng không biết chọn cái nào. | Dừng một nhịp trước và sau <b>however</b>. | Thích lắm nhưng không biết chọn cái nào
0 | Well, what are you interested in? | Thế cậu quan tâm đến cái gì? | <b>interested</b> đọc 3 tiếng: /ˈɪntrəstɪd/. | Hỏi bạn quan tâm đến gì
1 ?clb | Nhấn vào sở thích của em, giọng vui dần lên.
- co | I enjoy chess, but I'm not very good at it. | Tớ thích cờ vua, nhưng chơi chưa giỏi lắm. | Thích cờ vua nhưng chưa giỏi
- thucong | I enjoy making bracelets and paper flowers. | Tớ thích làm vòng tay và hoa giấy. | Thích làm vòng tay và hoa giấy
- ngonngu | I enjoy learning new languages. | Tớ thích học ngôn ngữ mới. | Thích học ngôn ngữ mới
0 =clb | Nói hào hứng, nhấn vào tên câu lạc bộ.
- co | Then try the chess club! They teach beginners. | Vậy thử câu lạc bộ cờ vua đi! Họ dạy cả người mới. | Rủ vào câu lạc bộ cờ vua, có dạy người mới
- thucong | Then try the arts and crafts club! It's really relaxing. | Vậy thử câu lạc bộ thủ công đi! Thư giãn lắm. | Rủ vào câu lạc bộ thủ công, rất thư giãn
- ngonngu | Then try the language club! They play word games. | Vậy thử câu lạc bộ ngôn ngữ đi! Họ hay chơi trò với từ. | Rủ vào câu lạc bộ ngôn ngữ, có trò chơi từ
1 | Sounds great! Will you come with me? | Hay đấy! Cậu đi cùng tớ nhé? | Lên giọng ở <b>me</b> ↗. | Khen hay, rủ bạn đi cùng
0 | Sure, otherwise you'll change your mind! | Đi chứ, không thì cậu lại đổi ý mất! | <b>otherwise</b>: nhấn tiếng đầu, chữ <b>th</b> rung /ð/. Giọng trêu. | Đồng ý, trêu không thì bạn đổi ý
1 | Ha ha, you know me too well! | Ha ha, cậu hiểu tớ quá mà! | Cười thật tự nhiên trước khi nói. | Cười, nói bạn hiểu mình quá
` });
})(window.CANH);

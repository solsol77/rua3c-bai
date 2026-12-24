/* Đóng vai lớp 6: Unit 1–3 (Tiếng Anh 6): trường mới, nhà cửa và giới từ chỉ vị trí, bạn bè. Lời thoại tự viết; Nam, Linh là tên đặt chung. */
(function (K) {
  var nam = K.nguoi("betrai", "#3f8fd8"), linh = K.nguoi("begai", "#8b6bc9");
  var L = { ten: "Linh", hinh: linh, anh: "begai" }, N = { ten: "Nam", hinh: nam, anh: "betrai" };
  var dung = function (x, trai) { return Object.assign({ dat: trai ? [16, 166, 122] : [262, 166, 122] }, x); };
  window.DONGVAI = [{
    ma: "ban-moi", ten: "The new student", vi: "Bạn học sinh mới", bt: "🏫", mau: "#7fc4ff", ta: "Unit 1: làm quen ở trường mới", canh: K.lophoc,
    vai: [dung(L, true), dung(N)],
    loi: [
      { v: 0, t: "Hi! Are you new here?", n: "Chào bạn! Bạn mới đến à?", gy: "Chào và hỏi xem bạn ấy có phải học sinh mới không", m: "Câu hỏi Yes/No: lên giọng ở cuối, <b>here</b> ↗." },
      { v: 1, t: "Yes, I am. I'm Nam. I'm in Class 6A.", n: "Đúng rồi. Mình là Nam, học lớp 6A.", gy: "Trả lời đúng rồi, nói tên và lớp 6A", m: "Đừng bỏ âm cuối /s/ trong <b>Yes</b> và <b>Class</b>." },
      { v: 0, t: "Me too! I'm Linh. What's your favourite subject?", n: "Mình cũng vậy! Mình là Linh. Bạn thích môn nào nhất?", gy: "Nói mình cũng thế, tên là Linh, rồi hỏi môn yêu thích", m: "Câu hỏi bắt đầu bằng What: xuống giọng ở cuối, <b>subject</b> ↘. Nhấn vào <b>SUB</b>ject." },
      { v: 1, khoa: "mon", m: "Nhấn mạnh tên môn học, còn <b>because</b> nói lướt.", lua: [
        { k: "toan", t: "I like maths because it's like a puzzle.", n: "Mình thích Toán vì nó như câu đố.", gy: "Toán, vì nó như câu đố" },
        { k: "anh", t: "I like English because I love talking.", n: "Mình thích Tiếng Anh vì mình mê trò chuyện.", gy: "Tiếng Anh, vì mê trò chuyện" },
        { k: "khoa", t: "I like science because the experiments are fun.", n: "Mình thích Khoa học vì thí nghiệm rất vui.", gy: "Khoa học, vì thí nghiệm rất vui" }] },
      { v: 0, t: function (c) { return { toan: "Great! Can you help me with my maths homework?", anh: "Great! Can we practise English together?", khoa: "Great! Can you join our science club?" }[c.mon]; }, n: function (c) { return { toan: "Tuyệt! Bạn giúp mình bài tập Toán được không?", anh: "Tuyệt! Mình luyện Tiếng Anh cùng nhau được không?", khoa: "Tuyệt! Bạn vào câu lạc bộ Khoa học của bọn mình nhé?" }[c.mon]; }, gy: function (c) { return { toan: "Khen tuyệt, nhờ bạn giúp bài tập Toán", anh: "Khen tuyệt, rủ luyện Tiếng Anh cùng nhau", khoa: "Khen tuyệt, mời vào câu lạc bộ Khoa học" }[c.mon]; }, m: "<b>Can</b> ở đầu câu nói nhẹ và ngắn. Lên giọng ở cuối câu ↗." },
      { v: 1, t: "Of course! Let's start after school.", n: "Tất nhiên rồi! Tan học mình bắt đầu nhé.", gy: "Đồng ý, rủ bắt đầu sau giờ học", m: "<b>Of course</b> nói liền một hơi, nhấn vào <b>course</b>, giữ âm cuối /s/." },
      { v: 0, t: "What do you usually do at break time?", n: "Giờ ra chơi bạn thường làm gì?", gy: "Hỏi giờ ra chơi bạn thường làm gì", m: "<b>usually</b> /ˈjuːʒuəli/: chữ s đọc như “gi” rung nhẹ. Cuối câu xuống giọng ↘." },
      { v: 1, khoa: "choi", m: "Trạng từ <b>often</b> đứng trước động từ, nói nhẹ; nhấn vào hoạt động.", lua: [
        { k: "co", t: "I often play chess with my friends.", n: "Mình hay chơi cờ vua với các bạn.", gy: "Hay chơi cờ vua với bạn" },
        { k: "bong", t: "I often play football in the schoolyard.", n: "Mình hay chơi bóng đá ở sân trường.", gy: "Hay chơi bóng đá ở sân trường" },
        { k: "sach", t: "I often read comics in the library.", n: "Mình hay đọc truyện tranh trong thư viện.", gy: "Hay đọc truyện tranh trong thư viện" }] },
      { v: 0, t: "That sounds fun! Can I join you?", n: "Nghe vui đấy! Cho mình tham gia với nhé?", gy: "Khen nghe vui, xin tham gia cùng", m: "Đọc rõ âm cuối /z/ trong <b>sounds</b>. Lên giọng ở <b>you</b> ↗." },
      { v: 1, t: "Sure! Let's go before the bell rings.", n: "Được chứ! Đi thôi kẻo chuông reo.", gy: "Đồng ý, giục đi trước khi chuông reo", m: "<b>Sure</b> đọc /ʃʊə/, bắt đầu giống âm <b>sh</b> trong <b>she</b>." }
    ]
  }, {
    ma: "tim-cap-sach", ten: "Where's my school bag?", vi: "Cặp sách của em đâu rồi?", bt: "🎒", mau: "#ffc48a", ta: "Unit 2: hỏi vị trí đồ vật trong nhà", canh: K.nha,
    vai: [dung(N, true), dung(L)],
    loi: [
      { v: 0, t: "Linh, I can't find my school bag!", n: "Chị Linh ơi, em không tìm thấy cặp sách!", gy: "Gọi Linh, báo không tìm thấy cặp sách", m: "<b>can't</b> phải nói rõ và mạnh, để không nghe nhầm thành <b>can</b>." },
      { v: 1, t: "Don't worry. Is it in the wardrobe?", n: "Đừng lo. Nó có ở trong tủ quần áo không?", gy: "Trấn an, hỏi có trong tủ quần áo không", m: "Nối âm <b>Is it in</b> thành một hơi, nghe gần như “i-zi-tin”." },
      { v: 0, t: "No, it isn't. There are only clothes in there.", n: "Không ạ. Trong đó chỉ có quần áo.", gy: "Trả lời không, trong đó chỉ có quần áo", m: "<b>clothes</b> đọc một tiếng, gần giống <b>close</b> /kləʊz/." },
      { v: 1, t: "What's next to the chest of drawers?", n: "Cạnh tủ ngăn kéo có gì?", gy: "Hỏi bên cạnh tủ ngăn kéo có gì", m: "<b>drawers</b> đọc /drɔːz/, một tiếng thôi. Cuối câu xuống giọng ↘." },
      { v: 0, t: "There's a lamp, but there isn't a bag.", n: "Có cái đèn, nhưng không có cặp.", gy: "Có cái đèn, nhưng không có cặp", m: "Nhấn vào <b>lamp</b> và <b>isn't</b> để thấy sự trái ngược." },
      { v: 1, t: "Hmm. Please look under the table.", n: "Ừm. Em nhìn dưới bàn xem.", gy: "Bảo nhìn thử dưới bàn", m: "Nối âm <b>look under</b>: nghe gần như “lu-kân-đờ”." },
      { v: 0, t: "Our cat is sleeping under the table!", n: "Mèo nhà mình đang ngủ dưới bàn!", gy: "Báo con mèo đang ngủ dưới bàn", m: "Giọng buồn cười, ngạc nhiên. Nhấn vào <b>cat</b>.", vat: [["meo", 164, 206, 76]] },
      { v: 1, t: "How funny! Can you see your bag now?", n: "Buồn cười thật! Giờ em thấy cặp chưa?", gy: "Khen buồn cười, hỏi đã thấy cặp chưa", m: "<b>How funny</b> xuống giọng ↘, câu hỏi sau lên giọng ↗." },
      { v: 0, khoa: "cho", m: "Nhấn vào giới từ chỉ vị trí: đó là thông tin chính của câu.", vat: [["meo", 140, 206, 70], ["tieng-anh-6/hinh/bag", 204, 196, 60, { cd: "nhun" }]], lua: [
        { k: "behind the sofa", t: "Yes! It's behind the sofa.", n: "Rồi ạ! Nó ở sau ghế sofa.", gy: "Thấy rồi, ở sau ghế sofa" },
        { k: "between the two chairs", t: "Yes! It's between the two chairs.", n: "Rồi ạ! Nó ở giữa hai cái ghế.", gy: "Thấy rồi, ở giữa hai cái ghế" },
        { k: "next to the fridge", t: "Yes! It's next to the fridge.", n: "Rồi ạ! Nó ở cạnh tủ lạnh.", gy: "Thấy rồi, ở cạnh tủ lạnh" }] },
      { v: 1, t: function (c) { return c.cho.charAt(0).toUpperCase() + c.cho.slice(1) + "? Hurry up, we're late!"; }, n: function (c) { return { "behind the sofa": "Sau ghế sofa á?", "between the two chairs": "Giữa hai cái ghế á?", "next to the fridge": "Cạnh tủ lạnh á?" }[c.cho] + " Nhanh lên, muộn rồi!"; }, gy: "Nhắc lại chỗ đó với giọng ngạc nhiên, giục nhanh lên kẻo muộn", m: "Nhắc lại lời bạn thì lên giọng thật cao ↗ để tỏ ý ngạc nhiên." }
    ]
  }];
})(window.CANH);

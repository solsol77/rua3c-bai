/* Đóng vai lớp 2: từ và mẫu câu Unit 1–4 (Tiếng Anh 2) cùng lời chào quen thuộc. Lời thoại tự viết. */
(function (K) {
  var MON = { pizza: "bánh pizza", pasta: "mì Ý", popcorn: "bỏng ngô" };
  var THAY = { sail: ["cánh buồm", [K.thuyen("buom"), 165, 105, 105]], rainbow: ["cầu vồng", ["w-rainbow", 140, 88, 120]], kite: ["con diều", ["dieu", 160, 80, 84, { cd: "bay" }]] };
  window.DONGVAI = [{
    ma: "quan-cua-gau", ten: "At Bear's café", vi: "Ở quán của Gấu", bt: "🍕", mau: "#ffd9a0", ta: "Rùa vào quán, Gấu mời món ngon", canh: K.tiem,
    vai: [{ ten: "Turtle", hinh: "rua", anh: "rua", dat: [14, 160, 122] }, { ten: "Bear", hinh: "gau", anh: "gau", dat: [262, 150, 124] }],
    loi: [
      { v: 1, t: "Hello, Turtle!", n: "Chào Rùa!", m: "Nói vui vẻ như đang đón khách." },
      { v: 0, t: "Hello, Bear!", n: "Chào Gấu!", m: "Vừa nói vừa vẫy tay nhé." },
      { v: 1, t: "Pizza, pasta or popcorn?", n: "Bánh pizza, mì Ý hay bỏng ngô?", m: "Chữ <b>p</b>: mím môi rồi bật hơi ra. Để tay trước miệng sẽ thấy hơi.", vat: [["pizza", 132, 196, 46], ["pasta", 178, 196, 46], ["popcorn", 224, 192, 48]] },
      { v: 0, khoa: "mon", m: "Chữ <b>p</b>: mím môi rồi bật hơi ra.", lua: Object.keys(MON).map(function (m) { return { k: m, t: "I like " + m + ".", n: "Tớ thích " + MON[m] + ".", hinh: m }; }) },
      { v: 1, t: "Here you are!", n: "Của bạn đây!", m: "Nói liền cả câu, như một từ dài.", vat: function (c) { return [[c.mon, 160, 172, 82, { cd: "nhun" }]]; } },
      { v: 0, t: function (c) { return "Thank you! The " + c.mon + " is yummy!"; }, n: function (c) { return "Cảm ơn bạn! Món " + MON[c.mon] + " ngon tuyệt!"; }, m: "Chữ <b>th</b> trong <b>Thank</b>: đặt đầu lưỡi giữa hai hàm răng rồi thổi nhẹ." },
      { v: 1, t: "Goodbye, Turtle!", n: "Tạm biệt Rùa!", m: "Chữ <b>d</b> ở cuối <b>good</b> nói thật khẽ." },
      { v: 0, t: "Goodbye, Bear!", n: "Tạm biệt Gấu!", m: "Chữ <b>d</b> ở cuối <b>good</b> nói thật khẽ." }
    ]
  }, {
    ma: "ngam-bien", ten: "Let's look at the sea!", vi: "Cùng ngắm biển", bt: "🌊", mau: "#bfe8ff", ta: "Vịt rủ Rùa ra biển chơi", canh: K.bien,
    vai: [{ ten: "Duck", hinh: "vit", anh: "vit", dat: [16, 172, 112] }, { ten: "Turtle", hinh: "rua", anh: "rua", dat: [262, 164, 122, { lat: true }] }],
    loi: [
      { v: 0, t: "Let's look at the sea!", n: "Mình cùng ngắm biển nhé!", m: "Chữ <b>s</b> trong <b>sea</b>: hai hàm răng khép nhẹ, thổi hơi như tiếng rắn: sss." },
      { v: 1, t: "Yes! Let's go!", n: "Ừ! Mình đi thôi!", m: "Nhớ nói đủ chữ <b>s</b> ở cuối <b>Yes</b> và <b>Let's</b>." },
      { v: 0, t: "What can you see?", n: "Bạn nhìn thấy gì?", m: "Nói to hơn ở từ <b>see</b>." },
      { v: 1, khoa: "thay", m: "Nói to hơn ở tên đồ vật em nhìn thấy.", vat: function (c) { return [THAY[c.thay][1]]; }, lua: [["rainbow", "w-rainbow"], ["sail", "w-sail"], ["kite", "dieu"]].map(function (x) { return { k: x[0], t: "I can see a " + x[0] + ".", n: "Tớ nhìn thấy " + THAY[x[0]][0] + ".", hinh: x[1] }; }) },
      { v: 0, t: function (c) { return "Wow! I like the " + c.thay + "!"; }, n: function (c) { return "Ồ! Tớ thích " + THAY[c.thay][0] + " đó!"; }, m: "<b>Wow</b> nói thật ngạc nhiên, miệng tròn lại ở cuối." },
      { v: 1, t: "Let's play on the sand!", n: "Mình cùng chơi trên cát nhé!", m: "Chữ <b>d</b> ở cuối <b>sand</b> nói khẽ, đừng bỏ mất." },
      { v: 0, t: "Yes! I like the sand!", n: "Ừ! Tớ thích cát!", m: "Chữ <b>k</b> ở cuối <b>like</b> bật nhẹ." },
      { v: 1, t: "I like the sea, too!", n: "Tớ cũng thích biển nữa!", m: "<b>sea</b> kéo dài một chút: siii." }
    ]
  }];
})(window.CANH);

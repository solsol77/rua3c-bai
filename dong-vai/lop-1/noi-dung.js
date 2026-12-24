/* Đóng vai lớp 1: mẫu câu Unit 1–8 (Tiếng Anh 1). Lời thoại tự viết, cách viết xem ở ../soan.js */
(function (K) {
  var H = "tieng-anh-1/hinh/";
  DOAN({ ma: "chia-do-choi", ten: "I have a ball!", vi: "Tớ có quả bóng!", bt: "⚽", mau: "#ffd9e6", ta: "Mèo và Khỉ khoe đồ chơi", canh: K.congvien,
    vai: [VAI("Cat", "meo", [1, 0]), VAI("Monkey", "khi")],
    vat: { 2: function (c) { return [[{ ball: H + "ball", bike: "xe", car: H + "car" }[c.do], 162, 190, 72, { cd: "nhun" }]]; } },
    loi: `
0 | Hi! I'm Cat. | Chào bạn! Tớ là Mèo. | Vẫy tay và cười khi nói <b>Hi</b> nhé.
1 | Hi! I'm Monkey. | Chào bạn! Tớ là Khỉ. | <b>I'm</b> nói liền một tiếng.
0 ?do | Chữ <b>b</b>: mím môi rồi bật ra. Chữ <b>c</b> trong <b>car</b> đọc là /k/.
- ball | I have a ball. | Tớ có một quả bóng. | | tieng-anh-1/hinh/ball
- bike | I have a bike. | Tớ có một chiếc xe đạp. | | xe
- car | I have a car. | Tớ có một chiếc ô tô. | | tieng-anh-1/hinh/car
1 =do | <b>Wow</b> nói thật ngạc nhiên!
- ball | Wow! I like the ball! | Ồ! Tớ thích quả bóng!
- bike | Wow! I like the bike! | Ồ! Tớ thích chiếc xe đạp!
- car | Wow! I like the car! | Ồ! Tớ thích chiếc ô tô!
0 | Bye, Monkey! | Tạm biệt Khỉ! | Nói <b>Bye</b> kéo dài như đang hát.
1 | Bye, Cat! | Tạm biệt Mèo! | Chữ <b>t</b> ở cuối <b>Cat</b> bật nhẹ, đừng bỏ mất.
` });
  DOAN({ ma: "doi-bung", ten: "I like fish!", vi: "Tớ thích cá!", bt: "🐟", mau: "#bfe8ff", ta: "Chim cánh cụt đói bụng", canh: K.tiem,
    vai: [VAI("Penguin", "canhcut", [1, 0]), VAI("Cat", "meo")],
    vat: { 1: [[H + "drumstick", 136, 194, 44], [H + "chips", 180, 194, 44], [H + "fish", 224, 194, 44]], 3: function (c) { return [[H + (c.mon === "chicken" ? "drumstick" : c.mon), 162, 180, 76, { cd: "nhun" }]]; } },
    loi: `
0 | Hello, Cat! | Chào Mèo! | Xoa bụng và nói như đang đói.
1 | Hello! Chicken, chips or fish? | Xin chào! Gà, khoai tây chiên hay cá? | Chữ <b>ch</b> đọc /tʃ/: chu môi và bật hơi mạnh.
0 ?mon | Chữ <b>sh</b> trong <b>fish</b> như lúc ra hiệu im lặng: suỵt!
- fish | I like fish. | Tớ thích cá. | | tieng-anh-1/hinh/fish
- chips | I like chips. | Tớ thích khoai tây chiên. | | tieng-anh-1/hinh/chips
- chicken | I like chicken. | Tớ thích gà. | | tieng-anh-1/hinh/drumstick
1 =mon | Nói vui vẻ như đang mời bạn ăn.
- fish | This is my fish. Here! | Đây là cá của tớ. Mời bạn!
- chips | These are my chips. Here! | Đây là khoai của tớ. Mời bạn!
- chicken | This is my chicken. Here! | Đây là gà của tớ. Mời bạn!
0 | It's yummy! Thank you! | Ngon quá! Cảm ơn bạn! | Chữ <b>th</b>: đặt đầu lưỡi giữa hai hàm răng rồi thổi nhẹ.
1 | Bye, Penguin! | Tạm biệt Chim cánh cụt! | <b>Penguin</b>: nhấn mạnh tiếng đầu, <b>PEN</b>-guin.
` });
})(window.CANH);

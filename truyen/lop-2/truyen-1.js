/* Truyện lớp 2: Chiếc diều bay mất. Dùng 12 từ của Unit 1–4 (pasta, popcorn, pizza, bike, kite, kitten, sail, sand, sea, rainbow, river, road)
   và mẫu câu của bốn unit đó. Cốt truyện và câu thoại tự viết. */
(function (K) {
  var nhin = function (viec, minh, dap, nhieu, cau, sai) { return function () { return { viec: viec, minh: minh, cau: cau, dap: dap, ds: [dap].concat(nhieu).map(function (w) { return { v: w, chu: w }; }), goiy: "Nhìn kỹ hình và đọc lại câu nhé.", giai: "Từ đúng là <b>" + dap + "</b>.", sai: sai, noi: cau.replace(/_+/, dap) }; }; };
  var chonHinh = function (viec, cau, dap, ds, sai, giai) { return function () { return { viec: viec, cau: cau, dap: dap, ds: ds.map(function (x) { return { v: x[0], hinh: x[1], ten: x[0] }; }), goiy: "Bấm vào câu tiếng Anh để nghe lại, rồi tìm từ <b>" + dap + "</b>.", giai: giai, sai: sai }; }; };
  window.TRUYEN = window.TRUYEN || [];
  window.TRUYEN.push({
    ma: "dieu-bay", ten: "My kite! My kitten!", vi: "Chiếc diều bay mất", bt: "🪁", mau: "#ffe08a", noi: true, sao: [0, 1],
    ta: "Gió cuốn mất diều, mèo con chạy theo. Em giúp Rùa đi tìm nhé!",
    bia: { canh: K.congvien, vat: [["rua", 50, 165, 125, { lat: false }], ["meo", 235, 180, 96], ["dieu", 190, 45, 104, { cd: "bay" }]], loi: [] },
    dau: "congvien",
    ket: {
      laudai: { bt: "🏰", ten: "Lâu đài cát", goi: "Lần tới, em thử đi lối dòng sông rồi chơi trên cát xem sao." },
      buom: { bt: "⛵", ten: "Thủy thủ mèo", goi: "Lần tới, em thử đi lối dòng sông rồi ngắm cánh buồm xem sao." },
      pizza: { bt: "🍕", ten: "Tiệc pizza", goi: "Lần tới, em thử đi lối con đường rồi chọn pizza xem sao." },
      cauvong: { bt: "🌈", ten: "Dưới cầu vồng", goi: "Lần tới, em thử đi lối con đường rồi chọn bỏng ngô xem sao." }
    },
    nut: {
      congvien: {
        tranh: [
          { canh: K.congvien, dan: "Ở công viên, trời nhiều gió.", vat: [["rua", 60, 170, 120], ["dieu", 225, 130, 100, { cd: "bay" }]], loi: [["t", "This is my kite.", "Đây là diều của tớ.", 60]] },
          { canh: K.congvien, vat: [["rua", 40, 175, 112], ["meo", 230, 170, 112, { cd: "nhun" }]], loi: [["t", "This is my kitten.", "Đây là mèo con của tớ.", 60], ["p", "Meow!", "", 50]] },
          { canh: K.congvien, dan: "Vù! Gió cuốn diều đi. Mèo con chạy theo.", vat: [["rua", 10, 180, 108, { cd: "lac" }], ["dieu", 300, 125, 76, { cd: "bay", xoay: 25 }], ["meo", 215, 190, 84, { lat: true, cd: "nhun" }], [K.tieng("WHOOSH!", 200, 165, 36), 0, 0, 0]], loi: [["t", "Oh no! My kite! My kitten!", "Ôi không! Diều của tớ! Mèo của tớ!", 40]] },
          { canh: K.congvien, dan: "Bác Cú đậu trên cây nhìn thấy hết.", vat: [["rua", 40, 180, 108], ["cu", 262, 138, 116, { cd: "nhun" }]], loi: [["p", "Look! I can see a kite.", "Nhìn kìa! Bác nhìn thấy một con diều.", 60]] }],
        hoi: chonHinh("Bác Cú nhìn thấy gì? Bấm vào hình đúng.", "I can see a kite.", "kite", [["kite", "dieu"], ["bike", "xe"], ["kitten", "w-kitten"]], function (v) {
          return v === "bike" ? { canh: K.congvien, vat: [["cu", 40, 150, 110], ["xe", 215, 165, 120]], loi: [["t", "Hoo hoo! This is a bike.", "Hu hu! Đây là xe đạp cơ mà.", 50]] } : { canh: K.congvien, vat: [["cu", 40, 150, 110], ["meocuoi", 230, 165, 110]], loi: [["t", "Hoo hoo! This is a kitten.", "Hu hu! Đây là mèo con cơ mà.", 50]] };
        }, "“I can see a kite.” là “Bác nhìn thấy một con <b>diều</b>.”"),
        toi: "ngare"
      },
      ngare: {
        tranh: [{ canh: K.congvien, dan: "Có hai lối đi. Mèo con chạy lối nào nhỉ?", vat: [["cu", 262, 138, 116], ["rua", 40, 180, 108], ["chan", 170, 235, 44, { xoay: 60 }]], loi: [["p", "What can you see?", "Cháu nhìn thấy gì?", 60]] }],
        chon: [{ chu: "I can see a river.", nghia: "Đi lối dòng sông", hinh: "w-river", toi: "song" }, { chu: "I can see a road.", nghia: "Đi lối con đường", hinh: "w-road", toi: "duong" }]
      },

      /* ---- lối dòng sông ---- */
      song: {
        tranh: [
          { canh: K.song, dan: "Rùa tới bờ sông. Vịt đang ngồi buồn bên thuyền.", vat: [["rua", 20, 180, 100], [K.thuyen(""), 205, 145, 150], ["vit", 148, 210, 80]], loi: [["t", "I can see a river.", "Tớ nhìn thấy một dòng sông.", 50]] },
          { canh: K.song, vat: [["rua", 12, 186, 92], [K.thuyen(""), 200, 145, 150], ["vit", 118, 180, 104, { cd: "nhun" }]], loi: [["t", "Oh no! Where is my sail?", "Ôi không! Cánh buồm của tớ đâu rồi?", 120]] }],
        hoi: chonHinh("Giúp Vịt tìm cánh buồm để thuyền chạy.", "This is my sail.", "sail", [["sail", "w-sail"], ["pizza", "pizza"], ["popcorn", "popcorn"]], function (v) {
          return { canh: K.song, dan: "Vịt căng lên cột… Ơ!", vat: [[K.thuyen(v), 170, 138, 170], ["vit", 60, 180, 104, { cd: "lac" }]], loi: [["t", "This is " + v + "! Yummy, yummy!", v === "pizza" ? "Đây là bánh pizza! Ngon quá, ngon quá!" : "Đây là bỏng ngô! Ngon quá, ngon quá!", 80]] };
        }, "<b>sail</b> là cánh buồm, tấm vải đón gió đẩy thuyền đi."),
        toi: "bien"
      },
      bien: {
        tranh: [
          { canh: K.khoi, dan: "Thuyền có buồm rồi! Cả hai ra tới biển.", vat: [[K.thuyen("buom"), 100, 125, 200], ["rua", 118, 180, 76, { cd: "nhun" }], ["vit", 210, 182, 72, { lat: true, cd: "nhun" }]], cao: .5, truoc: K.songtruoc, loi: [["g", "Let's look at the sea!", "Mình cùng ngắm biển nhé!", 70]] },
          { canh: K.bien, dan: "Trên bãi biển có vết chân nhỏ xíu.", vat: [["rua", 90, 165, 110], ["chan", 225, 230, 34, { xoay: 60 }], ["chan", 275, 216, 32, { xoay: 60 }], ["chan", 322, 226, 32, { xoay: 60 }]], loi: [["g", "Look! My kitten!", "Nhìn kìa! Mèo con của tớ!", 60]] }],
        hoi: nhin("Vết chân in ở đâu? Chọn từ để Rùa nói tiếp.", "w-sand", "sand", ["sea", "sail"], "Let's play on the ____!", function (v) {
          return v === "sea" ? { canh: K.khoi, dan: "Ùm! Rùa nhảy xuống nước.", vat: [["rua", 130, 160, 120, { cd: "lac" }], ["cua", 280, 175, 70], [K.tieng("SPLASH!", 210, 165, 40), 0, 0, 0]], truoc: K.songtruoc, loi: [["t", "Oh! This is the sea!", "Ối! Đây là biển mà!", 120]] }
            : { canh: K.khoi, dan: "Rùa trèo lên buồm, thuyền chao nghiêng!", vat: [[K.thuyen("buom"), 120, 122, 180, { cd: "lac" }], ["rua", 215, 135, 60, { xoay: 20 }]], truoc: K.songtruoc, loi: [["t", "Oh! This is the sail!", "Ối! Đây là cánh buồm mà!", 120]] };
        }),
        toi: "baicat"
      },
      baicat: {
        tranh: [{ canh: K.bien, dan: "Vết chân chia làm hai hướng.", vat: [["rua", 60, 170, 108], ["cua", 255, 195, 84, { cd: "nhun" }]], loi: [["p", "Hello! What can you see?", "Xin chào! Bạn nhìn thấy gì?", 60]] }],
        chon: [{ chu: "Let's play on the sand!", nghia: "Mình chơi trên cát nhé!", hinh: "w-sand", toi: "kLaudai" }, { chu: "Let's look at the sail!", nghia: "Mình ngắm cánh buồm nhé!", hinh: "w-sail", toi: "kBuom" }]
      },
      kLaudai: {
        tranh: [
          { canh: K.bien, dan: "Trên cát có một tòa lâu đài. Ai cắm cờ hình con diều thế kia?", vat: [["laudai", 180, 125, 170], ["dieu", 234, 78, 74, { cd: "bay" }], ["rua", 30, 185, 100]], cao: .56, loi: [["t", "I can see a kite!", "Tớ nhìn thấy con diều!", 50]] },
          { canh: K.bien, dan: "Mèo con làm vua lâu đài cát!", vat: [["laudai", 210, 130, 160], ["meo", 118, 165, 116, { cd: "nhun" }], ["rua", 14, 190, 92, { cd: "nhun" }], ["dieu", 325, 150, 70]], loi: [["t", "My kitten! Let's play!", "Mèo con của tớ! Mình cùng chơi nào!", 40], ["g", "Meow!", "", 90]] }],
        ket: "laudai"
      },
      kBuom: {
        tranh: [
          { canh: K.khoi, dan: "Diều mắc trên cột buồm, còn mèo con thì…", vat: [[K.thuyen("buom"), 105, 120, 200], ["dieu", 200, 92, 72, { cd: "bay" }], ["chan", 130, 210, 32]], cao: .56, truoc: K.songtruoc, loi: [["t", "Look at the sail!", "Nhìn cánh buồm kìa!", 100]] },
          { canh: K.khoi, dan: "…đang làm thuyền trưởng!", vat: [[K.thuyen("buom"), 80, 112, 236], ["rua", 96, 186, 76], ["meo", 165, 160, 98, { cd: "nhun" }], ["vit", 238, 190, 68, { lat: true }]], cao: .46, truoc: K.songtruoc, loi: [["t", "My kitten! I like the sea!", "Mèo con của tớ! Tớ thích biển!", 110]] }],
        ket: "buom"
      },

      /* ---- lối con đường ---- */
      duong: {
        tranh: [
          { canh: K.duong, dan: "Con đường dài quá. Rùa thì đi chậm.", vat: [["rua", 40, 185, 110]], loi: [["t", "I can see a road.", "Tớ nhìn thấy một con đường.", 60]] },
          { canh: K.duong, dan: "Bên đường có một chiếc xe, nhưng khóa mất rồi.", vat: [["rua", 24, 188, 104], ["xe", 190, 150, 140]], loi: [["t", "Look! A bike!", "Nhìn kìa! Một chiếc xe đạp!", 60]] }],
        hoi: function () { return { viec: "Khóa xe là khóa chữ. Xếp chữ để mở khóa.", minh: "xe", xep: "bike", goiy: "Từ này có 4 chữ, bắt đầu bằng <b>b</b>, chữ cuối là <b>e</b>.", giai: "Xe đạp là <b>b – i – k – e</b>, bike.", sai: { canh: K.duong, dan: "Kéttt! Khóa vẫn chưa mở.", vat: [["xe", 170, 145, 150, { cd: "lac" }], ["rua", 30, 188, 104], [K.tieng("CLACK!", 240, 165, 38), 0, 0, 0]], loi: [["t", "Oh no! My bike!", "Ôi không! Xe của tớ!", 60]] } }; },
        toi: "tiem"
      },
      tiem: {
        tranh: [
          { canh: K.duong, dan: "Kính coong! Rùa đạp xe vù vù.", vat: [["xe", 120, 148, 140, { cd: "nhun" }], ["rua", 142, 118, 84, { cd: "nhun" }], ["cu", 312, 120, 70]], cao: .5, loi: [["p", "He's riding a bike!", "Cậu ấy đang đi xe đạp!", 40]] },
          { canh: K.tiem, dan: "Rùa dừng ở tiệm ăn của Gấu. Thơm quá!", vat: [["gau", 230, 132, 108], ["pizza", 96, 176, 60], ["popcorn", 160, 172, 62], ["rua", 4, 206, 88]], loi: [["p", "The pasta is yummy!", "Mì Ý ngon tuyệt!", 70]] }],
        hoi: chonHinh("Gấu nhờ Rùa bưng giúp một món. Món nào nhỉ?", "The pasta is yummy.", "pasta", [["pasta", "pasta"], ["pizza", "pizza"], ["popcorn", "popcorn"]], function (v) {
          return { canh: K.tiem, dan: "Rùa bưng nhầm món rồi!", vat: [["gau", 230, 132, 108, { cd: "lac" }], [v, 90, 150, 86]], loi: [["p", "Oh! This is " + v + ".", v === "pizza" ? "Ơ! Đây là bánh pizza." : "Ơ! Đây là bỏng ngô.", 70]] };
        }, "<b>pasta</b> là mì Ý, món có sợi dài."),
        toi: "quagau"
      },
      quagau: {
        tranh: [{ canh: K.tiem, dan: "Gấu cảm ơn, tặng Rùa một món để dụ mèo con về.", vat: [["gau", 142, 132, 108], ["pizza", 40, 172, 76], ["popcorn", 286, 168, 78]], loi: [["g", "Pizza? Popcorn?", "Bánh pizza? Hay bỏng ngô?", 80]] }],
        chon: [{ chu: "I like pizza.", nghia: "Tớ thích bánh pizza", hinh: "pizza", toi: "kPizza" }, { chu: "I like popcorn.", nghia: "Tớ thích bỏng ngô", hinh: "popcorn", toi: "cauvong" }]
      },
      kPizza: {
        tranh: [
          { canh: K.tiem, dan: "Mùi pizza bay ra ngoài. Có tiếng meo meo!", vat: [["pizza", 150, 160, 90], ["meo", 290, 145, 100, { cd: "nhun" }], ["rua", 10, 175, 92]], loi: [["p", "Meow! Meow!", "", 50]] },
          { canh: K.tiem, dan: "Mèo con về, kéo theo cả con diều!", vat: [["phao", 10, 120, 60], ["dieu", 318, 112, 72, { cd: "bay" }], ["rua", 20, 180, 92], ["gau", 140, 134, 106], ["meo", 262, 162, 88, { cd: "nhun" }]], loi: [["t", "My kitten! The pizza is yummy!", "Mèo con của tớ! Pizza ngon tuyệt!", 50]] }],
        ket: "pizza"
      },
      cauvong: {
        tranh: [{ canh: K.doicauvong, dan: "Rùa rắc bỏng ngô dọc đường lên đồi. Mưa vừa tạnh, trên trời hiện ra…", vat: [["rua", 40, 180, 100], ["popcorn", 150, 205, 60]], loi: [["t", "Look!", "Nhìn kìa!", 50]] }],
        hoi: nhin("Trên trời có gì? Chọn từ đúng.", "w-rainbow", "rainbow", ["river", "road"], "I can see a ____.", function (v) {
          return v === "river" ? { canh: K.song, dan: "Rùa ngó xuống đất tìm sông.", vat: [["vit", 210, 190, 90], ["rua", 24, 186, 96]], loi: [["p", "This is a river!", "Dòng sông ở dưới này cơ mà!", 100]] } : { canh: K.duong, dan: "Rùa ngó xuống đất tìm đường.", vat: [["cu", 250, 130, 100], ["rua", 24, 190, 96]], loi: [["p", "This is a road!", "Con đường ở dưới này cơ mà!", 60]] };
        }),
        toi: "kCauvong"
      },
      kCauvong: {
        tranh: [
          { canh: K.doicauvong, dan: "Rột rột… Ai đang ăn bỏng ngô thế nhỉ?", vat: [["popcorn", 175, 185, 80, { cd: "lac" }], ["meo", 250, 165, 112, { cd: "nhun" }], ["rua", 20, 185, 96]], loi: [["t", "I can see my kitten!", "Tớ nhìn thấy mèo con của tớ!", 50]] },
          { canh: K.doicauvong, dan: "Diều nằm ngay dưới chân cầu vồng.", vat: [["dieu", 165, 130, 90, { cd: "bay" }], ["rua", 60, 180, 108, { cd: "nhun" }], ["meo", 250, 178, 100, { cd: "nhun" }]], loi: [["g", "My kite! My kitten!", "Diều của tớ! Mèo con của tớ!", 70]] }],
        ket: "cauvong"
      }
    }
  });
})(window.CANH);

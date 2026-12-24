/* Bản mẫu trò chơi: Tiếng Anh 3, Unit 10. Từ trong sách lấy từ ../tieng-anh-3/noi-dung.js (nạp trước), từ ngoài sách lấy từ bộ Starters. Câu do Rùa 3C tự viết. */
(function () {
  var tu = [], them = function (x, src, h) { tu.push({ w: x.w, ipa: x.ipa, vi: x.vi, src: src, g: x.g, h: h, cau: x.cau, cauvi: x.cauvi, tranh: x.tranh || [] }); };
  CAC_BAI[9].tu.forEach(function (x) { them(x, "bai", "../tieng-anh-3/hinh/" + x.pic.h + ".svg"); });
  [3, 4, 5, 7, 8].forEach(function (i) { CAC_BAI[i].tu.forEach(function (x) { if (["face", "chat"].indexOf(x.w) < 0) them(x, "on", "../tieng-anh-3/hinh/" + x.pic.h + ".svg"); }); });
  [["tennis", "/ˈtenɪs/", "quần vợt", "tennis", "I play {tennis} with a yellow ball.", "Tớ chơi quần vợt với quả bóng vàng.", "table tennis,badminton,volleyball"],
   ["baseball", "/ˈbeɪsbɔːl/", "bóng chày", "baseball", "This is a {baseball}. It is white and red.", "Đây là quả bóng chày. Nó màu trắng và đỏ.", "basketball,volleyball,white,red"],
   ["skateboard", "/ˈskeɪtbɔːd/", "ván trượt", "skateboard", "Stand on the {skateboard}. It has got four small wheels.", "Đứng lên ván trượt. Nó có bốn bánh xe nhỏ.", "playground"],
   ["swing", "/swɪŋ/", "cái xích đu", "swing", "I sit on the {swing} and go up and down.", "Tớ ngồi lên xích đu và đu lên đu xuống.", "playground"],
   ["slide", "/slaɪd/", "cầu trượt", "slide", "Go up the {slide}, then come down!", "Trèo lên cầu trượt rồi trượt xuống nào!", "playground"],
   ["balloon", "/bəˈluːn/", "bóng bay", "balloon", "I've got a red {balloon}.", "Tớ có quả bóng bay màu đỏ.", "red"],
   ["robot", "/ˈrəʊbɒt/", "người máy", "robot", "The {robot} can walk and talk.", "Người máy biết đi và biết nói.", ""],
   ["drum", "/drʌm/", "cái trống", "drum", "The {drum} goes \"boom, boom\".", "Cái trống kêu \"bùm bùm\".", "music room"]
  ].forEach(function (x) { them({ w: x[0], ipa: x[1], vi: x[2], g: "them", cau: x[4], cauvi: x[5], tranh: x[6].split(",") }, "them", "../starters/hinh/" + x[3] + ".svg"); });
  /* "câu | nghĩa" theo từng nguồn; tuthua: từ thừa ghi trong ngoặc [ ] */
  var cau = function (o, f) { return [].concat.apply([], Object.keys(o).map(function (src) { return o[src].map(function (d) { var c = d.split("|"), r = f(c[0].trim(), c[1].trim()); r.src = src; return r; }); })); };

  window.TRO = {
    ma: "tieng-anh-3/unit-10", lop: 3, kieu: "be", phieu: "../tieng-anh-3/unit-10.html", tu: tu,
    muc: {
      tuthua: cau({
        bai: ["I play [am] chess at break time. | Tớ chơi cờ vào giờ ra chơi.", "What do you [is] do at break time? | Bạn làm gì vào giờ ra chơi?", "I play [are] football at break time. | Tớ chơi bóng đá vào giờ ra chơi.", "I chat with [is] my friends. | Tớ nói chuyện với các bạn.", "I like [am] this word puzzle. | Tớ thích trò chơi ô chữ này.", "We play volleyball [do] at break time. | Chúng tớ chơi bóng chuyền vào giờ ra chơi.", "They play [is] table tennis. | Các bạn ấy chơi bóng bàn."],
        on: ["This is my [are] pencil. | Đây là bút chì của tớ.", "May I come [am] in? | Em vào lớp được không ạ?", "Let's go to the [is] library. | Mình cùng đến thư viện đi.", "I like [are] swimming. | Tớ thích bơi lội."],
        them: ["Let's play [are] tennis after school. | Tan học mình chơi quần vợt đi.", "The robot can [is] walk. | Người máy biết đi."]
      }, function (c, v) { return { cau: c.replace(/[\[\]]/g, ""), thua: /\[(.+)\]/.exec(c)[1], vi: v }; }),
      xepcau: cau({
        bai: ["I play chess at break time. | Tớ chơi cờ vào giờ ra chơi.", "What do you do at break time? | Bạn làm gì vào giờ ra chơi?", "I chat with my friends. | Tớ nói chuyện với các bạn.", "I like this word puzzle. | Tớ thích trò chơi ô chữ này.", "Do you like table tennis? | Bạn có thích bóng bàn không?", "They play football at school. | Các bạn ấy chơi bóng đá ở trường."],
        on: ["This is my pencil case. | Đây là hộp bút của tớ.", "What colour is your ruler? | Thước kẻ của bạn màu gì?", "Let's go to the library. | Mình cùng đến thư viện đi.", "My school bag is blue. | Cặp sách của tớ màu xanh da trời."],
        them: ["Do you want to play tennis? | Bạn có muốn chơi quần vợt không?", "I can ride my skateboard. | Tớ biết đi ván trượt."]
      }, function (c, v) { return { cau: c, vi: v }; }),
      khacnhom: cau({
        bai: ["football, volleyball, basketball, pencil | Pencil là đồ dùng học tập, ba từ kia là môn thể thao.", "badminton, football, table tennis, nose | Nose là bộ phận trên mặt, ba từ kia là môn thể thao.", "chess, football, badminton, library | Library là phòng ở trường, ba từ kia là trò chơi."],
        on: ["red, blue, green, chess | Chess là trò chơi, ba từ kia là màu sắc.", "eye, nose, mouth, football | Football là môn thể thao, ba từ kia ở trên mặt.", "book, pen, ruler, volleyball | Volleyball là môn thể thao, ba từ kia là đồ dùng học tập."],
        them: ["tennis, baseball, basketball, balloon | Balloon là bóng bay, ba từ kia là môn thể thao."]
      }, function (c, v) { return { tu: c.split(", "), vi: v, goiy: "Ba từ là môn thể thao" }; })
    },
    tro: [
      { ma: "tron", ten: "Chơi trộn 10 câu", bt: "🎲", mau: "#ffd84d", ta: "Mỗi câu một kiểu, có câu bất ngờ", dang: ["bancung", "nghe", "xepchu", "chuthua", "tuthua", "xepcau", "khacnhom"] },
      { ma: "bancung", ten: "Bắn cung", bt: "🏹", mau: "#ffd9d2", ta: "Bắn rơi các từ sai", dang: ["bancung"] },
      { ma: "latthe", ten: "Lật thẻ", bt: "🃏", mau: "#e2dcff", ta: "Tìm cặp hình và từ" },
      { ma: "timtu", ten: "Tìm từ", bt: "🔎", mau: "#cdeefd", ta: "Từ trốn trong bảng chữ" },
      { ma: "xep", ten: "Xếp chữ, xếp câu", bt: "🚂", mau: "#d3f3dc", ta: "Nối toa tàu cho đúng", dang: ["xepchu", "xepcau"] },
      { ma: "bothua", ten: "Bỏ phần thừa", bt: "✂️", mau: "#ffe3c2", ta: "Tìm chữ hoặc từ thừa", dang: ["chuthua", "tuthua"] }
    ]
  };
})();

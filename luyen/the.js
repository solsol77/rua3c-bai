/* Danh sách thẻ của Góc luyện tập: trang luyen/ (Tiếng Anh) và toan/ (Toán) cùng đọc file này.
   THÊM PHẦN MỚI = thêm một dòng, không phải sửa html.
     id        tên riêng, không trùng
     title     tên hiện trên thẻ;  note = một dòng mô tả ngắn;  icon, color = hình và màu nền của hình
     subject   "english" | "math"
     category  "textbook" (học theo sách) | "foundation" (nền tảng, đọc) | "exam" (luyện thi, chứng chỉ)
     grades    các lớp phù hợp; đang chọn lớp nào thì chỉ hiện thẻ có lớp đó, xếp theo thứ tự trong file này
     isTeacherPrivate  true = nằm trong khu "Bài ôn riêng của lớp", không vào 3 nhóm chung; tag = dòng nhãn nhóm lớp · thời gian
     status    "active" = hiện; giá trị khác = chưa hiện (soạn xong mới đổi thành active)
     url       tính từ gốc kho; {lop} được thay bằng lớp đang chọn;  urlAll = địa chỉ khi xem tất cả các lớp (không có thì lúc đó thẻ ẩn) */
window.THE = (function () {
  var TH = [1, 2, 3, 4, 5], THCS_THPT = [6, 7, 8, 9, 10, 11, 12], HET = TH.concat(THCS_THPT);
  /* [lớp, hình, màu, nội dung] */
  var ANH = [[1, "📗", "#ffe9a8", "16 unit, 4 bài ôn"], [2, "📙", "#ffd9e6", "16 unit, 4 bài ôn"], [3, "📘", "#d5ecff", "20 unit, 4 bài ôn"], [4, "📙", "#ffe5cc", "20 unit, 4 bài ôn"], [5, "📗", "#d9f5dd", "20 unit, 4 bài ôn"], [6, "📕", "#e6defa", "12 unit, 4 bài ôn"], [7, "📙", "#ffdfd6", "12 unit, 4 bài ôn"], [8, "📗", "#d3f1ea", "12 unit, 4 bài ôn"], [9, "📙", "#ffe8cc", "12 unit, 4 bài ôn"], [10, "📕", "#ffdcdc", "10 unit, 5 bài ôn"], [11, "📒", "#fff3bf", "10 unit, 5 bài ôn"], [12, "📓", "#e9e2fb", "10 unit, 5 bài ôn"]];
  var TOAN = [[1, "🧮", "#ffe9a8", "10 chủ đề"], [2, "➕", "#ffd9e6", "14 chủ đề"], [3, "✖️", "#d5ecff", "16 chủ đề"], [4, "📏", "#ffe5cc", "13 chủ đề"], [5, "🔵", "#d9f5dd", "12 chủ đề"], [6, "🌡️", "#e6defa", "9 chương, 2 bài ôn"], [7, "📐", "#ffdfd6", "10 chương, 2 bài ôn"], [8, "🧊", "#d3f1ea", "10 chương, 2 bài ôn"], [9, "⭕", "#ffe8cc", "10 chương, 2 bài ôn"], [10, "📊", "#ffdcdc", "9 chương, 2 bài ôn"], [11, "🔺", "#fff3bf", "9 chương, 2 bài ôn"], [12, "📈", "#e9e2fb", "6 chương, 2 bài ôn"]];
  var sach = function (ds, id, ten, mon, url, them) {
    return ds.map(function (x) { return { id: id + x[0], title: ten + x[0], note: x[3] + them, icon: x[1], color: x[2], subject: mon, category: "textbook", grades: [x[0]], isTeacherPrivate: false, status: "active", url: url + x[0] + "/" }; });
  };
  return [].concat(
    sach(ANH, "gs-", "Tiếng Anh lớp ", "english", "tieng-anh-", ": thẻ từ có hình, giọng đọc, phiếu 10 câu"),
    sach(TOAN, "toan-", "Toán lớp ", "math", "toan/lop-", ": ghi nhớ, phiếu 10 câu, số mới mỗi lần"),
    [
      { id: "tro-choi-anh", title: "Trò chơi Tiếng Anh", note: "Chơi theo từng unit để tích sao", icon: "🎮", color: "#ffc531", subject: "english", category: "textbook", grades: HET, isTeacherPrivate: false, status: "active", url: "tieng-anh-{lop}/tro-choi.html", urlAll: "tro-choi/" },
      { id: "tro-choi-toan", title: "Trò chơi Toán", note: "Chơi theo từng bài để tích sao", icon: "🎮", color: "#ffc531", subject: "math", category: "textbook", grades: HET, isTeacherPrivate: false, status: "active", url: "toan/lop-{lop}/tro-choi.html" },

      { id: "phonics", title: "Luyện Phonics", note: "Bảng âm, thẻ từ có hình, 10 phiếu mỗi lớp", icon: "🔊", color: "#dfe6ff", subject: "english", category: "foundation", grades: [2, 3, 4, 5], isTeacherPrivate: false, status: "active", url: "phonics/", urlAll: "phonics/" },
      { id: "truyen-anh", title: "Truyện em chọn đường đi", note: "Truyện Tiếng Anh có giọng đọc, 4 cái kết", icon: "📖", color: "#cfe8ff", subject: "english", category: "foundation", grades: TH, isTeacherPrivate: false, status: "active", url: "truyen/?mon=anh&lop={lop}", urlAll: "truyen/?mon=anh" },
      { id: "dong-vai", title: "Đóng vai luyện nói", note: "Thu giọng em, diễn cùng nhân vật", icon: "🎤", color: "#ffd9e6", subject: "english", category: "foundation", grades: HET, isTeacherPrivate: false, status: "active", url: "dong-vai/lop-{lop}/", urlAll: "dong-vai/" },
      { id: "truyen-toan", title: "Truyện phá án bằng Toán", note: "Làm thám tử, mỗi vụ án có 4 cái kết", icon: "🕵️", color: "#cfe8ff", subject: "math", category: "foundation", grades: THCS_THPT, isTeacherPrivate: false, status: "active", url: "truyen/?mon=toan&lop={lop}", urlAll: "truyen/?mon=toan" },

      { id: "starters", title: "Luyện Starters", note: "16 chủ đề, 2 bài ôn, phiếu 20 câu", icon: "🐘", color: "#ffe3d3", subject: "english", category: "exam", grades: [1, 2, 3], isTeacherPrivate: false, status: "active", url: "starters/", urlAll: "starters/" },
      { id: "movers", title: "Luyện Movers", note: "13 bài, 3 bài ôn, có ngữ pháp", icon: "🧭", color: "#d8f3f5", subject: "english", category: "exam", grades: [3, 4, 5], isTeacherPrivate: false, status: "active", url: "movers/", urlAll: "movers/" },
      { id: "ioe", title: "Luyện IOE", note: "Xếp câu, xếp chữ, loại từ thừa; lớp 2 có cấp xã và cấp tỉnh", icon: "🏅", color: "#dcf5e6", subject: "english", category: "exam", grades: [1, 2], isTeacherPrivate: false, status: "active", url: "ioe/", urlAll: "ioe/" },
      { id: "b1", title: "Từ vựng Destination B1", note: "Thẻ từ có âm thanh, phiếu 20 câu theo unit", icon: "📘", color: "#d8ecf5", subject: "english", category: "exam", grades: THCS_THPT, isTeacherPrivate: false, status: "active", url: "destination-b1/", urlAll: "destination-b1/" },

      { id: "review-hk1-lop2", title: "Review term 1 - class 2", note: "15 dạng bài (150 câu), thẻ từ và phonics", tag: "Ms Chau Long Cao · Lớp 2 · Học kì 1, Unit 1–8", icon: "📝", color: "#fdecc8", subject: "english", category: "textbook", grades: [2], isTeacherPrivate: true, status: "active", url: "review-term1-class2/?tu=goc", urlAll: "review-term1-class2/?tu=goc" }
    ]
  );
})();

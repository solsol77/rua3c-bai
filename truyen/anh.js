/* Câu hỏi hay dùng trong truyện Tiếng Anh. Lời viết "English|nghĩa tiếng Việt". sai: ô tranh rẽ nhầm hoặc hàm(lựa chọn) */
window.ANH = {
  /* nghe/đọc câu, bấm hình đúng. ds: [[từ, hình]], đáp án đứng đầu */
  hinh: function (viec, cau, ds, sai, giai) { return function () { return { viec: viec, cau: cau, dap: ds[0][0], ds: ds.map(function (x) { return { v: x[0], hinh: x[1], ten: x[0] }; }), goiy: "Listen again. Find: <b>" + ds[0][0] + "</b>.|Bấm vào câu để nghe lại, rồi tìm từ này.", giai: giai || "This is it: <b>" + ds[0][0] + "</b>!", sai: sai }; }; },
  /* nhìn hình, chọn từ điền vào chỗ ____ ; từ đúng đứng đầu */
  tu: function (viec, minh, cau, ds, sai, goiy) { return function () { return { viec: viec, minh: minh, cau: cau, dap: ds[0], noi: cau.replace(/_+/, ds[0]), ds: ds.map(function (w) { return { v: w, chu: w }; }), goiy: goiy || "Look at the picture again.|Nhìn kỹ hình lại nhé.", giai: "It's <b>" + ds[0] + "</b>.", sai: sai }; }; },
  /* xếp chữ cái thành từ */
  xep: function (viec, minh, tu, sai) { return function () { return { viec: viec, minh: minh, xep: tu, goiy: "<b>" + tu[0] + "</b>" + " _".repeat(tu.length - 2) + " <b>" + tu.slice(-1) + "</b>", giai: "<b>" + tu.split("").join(" – ") + "</b>, " + tu + "!", sai: sai }; }; },
  /* chọn câu đáp lại; câu đúng đứng đầu */
  dap: function (viec, cau, ds, sai, goiy, minh) { return function () { return { viec: viec, cau: cau, minh: minh, dap: ds[0], noi: ds[0], ds: ds.map(function (w) { return { v: w, chu: w }; }), goiy: goiy || "Read the question again.|Đọc lại câu hỏi nhé.", giai: "<b>" + ds[0] + "</b>", sai: sai }; }; }
};

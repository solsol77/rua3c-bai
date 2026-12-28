/* Lời thú nói và câu hỏi cho bữa ăn, đi dạo, tiệm đồ, thăm bạn. Tự soạn. Lớp nào có trong LOP thì trang nuôi thú mở các phần này.
   Mọi câu tiếng Anh là [câu, nghĩa]; tiếng nằm ở giong/<vai>-<mã>.mp3 (tạo bằng /mnt/project-files/nuoi-thu/giong/tao-giong.py), thiếu file thì máy tự đọc.
   vai: "be" thú lớp nhỏ, "lon" thú lớp lớn, "mau" giọng mẫu để bé nói theo, "giao" người giao đồ ăn, "tiem" chủ tiệm */
window.NOI = (function () {
  var N = { LOP: [2, 6] };
  N.co = function (l) { return N.LOP.indexOf(l) >= 0; };
  N.ma = function (vai, s) { for (var h = 5381, i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) % 4294967291; return vai + "-" + h.toString(36); };

  /* món: [hình, thú nói, nghĩa, bé gọi món, nghĩa] */
  N.MON = {
    be: [
      ["🍎", "I'm hungry! Can I have an apple?", "Mình đói quá! Cho mình một quả táo nhé?", "An apple, please!", "Cho em một quả táo ạ!"],
      ["🍌", "I'm hungry! Can I have a banana?", "Mình đói quá! Cho mình một quả chuối nhé?", "A banana, please!", "Cho em một quả chuối ạ!"],
      ["🍰", "Yum! I want some cake!", "Ngon quá! Mình muốn ăn bánh ngọt!", "Some cake, please!", "Cho em ít bánh ngọt ạ!"],
      ["🥛", "I'm thirsty! I want some milk!", "Mình khát quá! Mình muốn uống sữa!", "Some milk, please!", "Cho em ít sữa ạ!"],
      ["🐟", "I like fish! Can I have some fish?", "Mình thích cá! Cho mình ít cá nhé?", "Some fish, please!", "Cho em ít cá ạ!"],
      ["🍇", "I like grapes! Can I have some grapes?", "Mình thích nho! Cho mình ít nho nhé?", "Some grapes, please!", "Cho em ít nho ạ!"],
      ["🍕", "Mmm! I want a pizza!", "Ưm! Mình muốn ăn pizza!", "A pizza, please!", "Cho em một cái pizza ạ!"],
      ["🍚", "I'm hungry! I want some rice!", "Mình đói quá! Mình muốn ăn cơm!", "Some rice, please!", "Cho em ít cơm ạ!"]],
    lon: [
      ["🍋", "I'd like something yellow and very sour.", "Mình muốn thứ gì đó màu vàng và rất chua.", "I'd like a lemon, please.", "Cho mình một quả chanh vàng ạ."],
      ["🥕", "I'd like an orange vegetable. Rabbits love it!", "Mình muốn một loại củ màu cam. Thỏ mê món này!", "I'd like a carrot, please.", "Cho mình một củ cà rốt ạ."],
      ["🍯", "I'd like something very sweet. Bees make it.", "Mình muốn thứ gì đó rất ngọt. Ong làm ra nó.", "I'd like some honey, please.", "Cho mình ít mật ong ạ."],
      ["🍞", "I want to make a sandwich. What do I need first?", "Mình muốn làm bánh mì kẹp. Trước tiên cần gì nhỉ?", "I'd like some bread, please.", "Cho mình ít bánh mì ạ."],
      ["🧀", "It's made from milk, and mice love it.", "Nó làm từ sữa, và chuột rất thích.", "I'd like some cheese, please.", "Cho mình ít phô mai ạ."],
      ["🍉", "It's green outside and red inside. It's big, too!", "Bên ngoài xanh, bên trong đỏ. Nó còn to nữa!", "I'd like a watermelon, please.", "Cho mình một quả dưa hấu ạ."],
      ["🍦", "It's cold and sweet, but it melts in the sun.", "Nó lạnh và ngọt, nhưng chảy ra dưới nắng.", "I'd like an ice cream, please.", "Cho mình một cây kem ạ."],
      ["🥚", "A hen makes it. You can boil it or fry it.", "Gà mái đẻ ra nó. Có thể luộc hoặc chiên.", "I'd like an egg, please.", "Cho mình một quả trứng ạ."]]
  };
  /* thấy gì dọc đường: [hình, thú nói, nghĩa] */
  N.THAY = {
    be: [["🦋", "Look! Can you see the butterfly?", "Nhìn kìa! Bạn có thấy con bướm không?"], ["🐦", "Look! Can you see the bird?", "Nhìn kìa! Bạn có thấy con chim không?"], ["🌸", "Look! Can you see the flower?", "Nhìn kìa! Bạn có thấy bông hoa không?"], ["🪁", "Wow! Can you see the kite?", "Oa! Bạn có thấy con diều không?"], ["⚽", "Look! Can you see the ball?", "Nhìn kìa! Bạn có thấy quả bóng không?"], ["🚲", "Wow! Can you see the bike?", "Oa! Bạn có thấy xe đạp không?"], ["🚌", "Look! Can you see the bus?", "Nhìn kìa! Bạn có thấy xe buýt không?"], ["🌳", "Look! Can you see the tree?", "Nhìn kìa! Bạn có thấy cái cây không?"]],
    lon: [["🚲", "It has two wheels, and I can ride it to school.", "Nó có hai bánh, mình đi nó tới trường được."], ["☂️", "It's going to rain! What should we take?", "Trời sắp mưa! Mình nên mang theo gì?"], ["🚦", "It turns red, so the cars must stop.", "Nó chuyển sang đỏ nên xe phải dừng."], ["🚑", "It takes sick people to hospital quickly.", "Nó chở người bệnh đến bệnh viện thật nhanh."], ["📚", "We borrow these from the library.", "Mình mượn những thứ này ở thư viện."], ["🐝", "It's a small insect. It flies from flower to flower.", "Nó là côn trùng nhỏ, bay từ hoa này sang hoa kia."], ["🌉", "We use it to cross the river.", "Mình dùng nó để qua sông."], ["🗑️", "Let's keep the park clean. Where do we put the rubbish?", "Giữ công viên sạch nhé. Bỏ rác vào đâu nào?"]]
  };
  /* chủ tiệm đố: [câu, nghĩa, đáp án, hai câu sai] */
  N.DO = {
    be: [["What colour is a banana?", "Quả chuối màu gì?", "yellow", ["red", "blue"]], ["How many legs does a cat have?", "Con mèo có mấy chân?", "four", ["two", "six"]], ["Which one can fly?", "Con nào bay được?", "a bird", ["a fish", "a dog"]], ["Which one can you drink?", "Thứ nào uống được?", "milk", ["rice", "cake"]], ["What do you wear on your head?", "Em đội gì trên đầu?", "a hat", ["shoes", "a ball"]], ["Which one is very cold?", "Thứ nào rất lạnh?", "ice cream", ["soup", "the sun"]], ["What has two wheels?", "Cái gì có hai bánh?", "a bike", ["a bus", "a boat"]], ["What can you see at night?", "Ban đêm em nhìn thấy gì trên trời?", "the moon", ["the sun", "a rainbow"]]],
    lon: [["What has hands but can't clap?", "Cái gì có tay (kim) mà không vỗ tay được?", "a clock", ["a glove", "a monkey"]], ["What has keys but can't open a door?", "Cái gì có phím mà không mở được cửa?", "a piano", ["a lock", "a garage"]], ["What gets wetter as it dries?", "Cái gì càng lau khô lại càng ướt?", "a towel", ["a stone", "the sun"]], ["What has a neck but no head?", "Cái gì có cổ mà không có đầu?", "a bottle", ["a giraffe", "a hat"]], ["What goes up but never comes down?", "Cái gì chỉ tăng mà không bao giờ giảm?", "your age", ["a kite", "a lift"]], ["What has many teeth but can't bite?", "Cái gì nhiều răng mà không cắn được?", "a comb", ["a shark", "a baby"]], ["What gets bigger when you take more away?", "Cái gì càng bớt đi thì càng to ra?", "a hole", ["a cake", "a cloud"]], ["What is full of holes but still holds water?", "Cái gì đầy lỗ mà vẫn giữ được nước?", "a sponge", ["a cup", "a window"]]]
  };
  /* chạm vào thú thì thú nói */
  N.CHAO = {
    be: [["Hello! I'm happy today!", "Xin chào! Hôm nay mình vui lắm!"], ["I like you!", "Mình quý bạn!"], ["Hee hee! That tickles!", "Hi hi! Nhột quá!"], ["Let's play together!", "Mình cùng chơi nhé!"], ["You are my best friend!", "Bạn là bạn thân nhất của mình!"], ["What's your favourite colour?", "Bạn thích màu gì nhất?"], ["I can jump! Look!", "Mình nhảy được đấy! Nhìn này!"], ["Give me a hug!", "Ôm mình một cái nào!"]],
    lon: [["Hey! How was school today?", "Này! Hôm nay đi học thế nào?"], ["Give me five!", "Đập tay nào!"], ["You're doing a great job. Keep going!", "Bạn làm tốt lắm. Cứ thế nhé!"], ["What are you doing this weekend?", "Cuối tuần này bạn làm gì?"], ["I believe in you!", "Mình tin ở bạn!"], ["Practice makes perfect.", "Có công mài sắt, có ngày nên kim."], ["Take a break and drink some water.", "Nghỉ một chút và uống nước nhé."], ["Little by little, we go far.", "Từng chút một, mình sẽ đi xa."]]
  };
  N.CHUNG = {   /* câu dùng chung cho cả hai lứa */
    di: ["Let's go for a walk!", "Mình đi dạo nhé!"], ve: ["We're home! That was fun!", "Về nhà rồi! Vui quá!"], dung: ["Yes! You're right!", "Đúng rồi!"], camon: ["Yay! Thank you! I love it!", "Hoan hô! Cảm ơn bạn! Mình thích lắm!"], khoc: ["Oh no! I really want it!", "Ôi không! Mình muốn nó lắm!"], tiem: ["Look! A shop! Can we go in?", "Nhìn kìa! Một cái tiệm! Mình vào nhé?"], ngon: ["Yummy! Thank you!", "Ngon quá! Cảm ơn bạn!"]
  };
  N.GIAO = ["Ding dong! Here's your food!", "Kính coong! Đồ ăn của bạn đây!"];
  N.TIEM = ["Welcome! Answer my question, please.", "Mời vào! Trả lời câu đố của tôi nhé."];
  /* lời nhắn gửi bạn: thứ tự nằm trong link đã gửi, chỉ THÊM ở cuối, không đổi chỗ */
  N.NHAN = [["Hello! Come and see my pet!", "Chào bạn! Vào xem thú của mình nhé!"], ["Your pet is so cute!", "Thú của bạn dễ thương quá!"], ["Let's be friends!", "Mình làm bạn nhé!"], ["Good job!", "Làm tốt lắm!"], ["Have a nice day!", "Chúc bạn một ngày vui!"], ["I miss you!", "Mình nhớ bạn!"], ["See you at school!", "Gặp bạn ở trường nhé!"], ["Happy birthday!", "Chúc mừng sinh nhật!"], ["Happy New Year!", "Chúc mừng năm mới!"], ["Thank you, my friend!", "Cảm ơn bạn của mình!"], ["Let's study together!", "Mình cùng học nhé!"], ["What level is your pet?", "Thú của bạn lên bậc mấy rồi?"], ["My pet has a new hat!", "Thú của mình có mũ mới này!"], ["Good luck with your test!", "Chúc bạn làm bài tốt!"], ["Get well soon!", "Mau khỏe nhé!"], ["You are amazing!", "Bạn thật tuyệt!"], ["Good night! Sweet dreams!", "Ngủ ngon! Mơ đẹp nhé!"], ["Don't give up!", "Đừng bỏ cuộc!"], ["Do you want to play with me?", "Bạn muốn chơi với mình không?"], ["Well done! Your pet is big now!", "Giỏi quá! Thú của bạn lớn rồi!"]];

  N.tatCa = function () {   /* cho bộ tạo giọng */
    var r = [], v = function (vai, s) { r.push([N.ma(vai, s), vai, s]); };
    ["be", "lon"].forEach(function (k) {
      N.MON[k].forEach(function (x) { v(k, x[1]); v("mau", x[3]); }); N.THAY[k].forEach(function (x) { v(k, x[1]); }); N.CHAO[k].forEach(function (x) { v(k, x[0]); }); N.DO[k].forEach(function (x) { v("tiem", x[0]); });
      Object.keys(N.CHUNG).forEach(function (c) { v(k, N.CHUNG[c][0]); }); N.NHAN.forEach(function (x) { v(k, x[0]); });
    });
    v("giao", N.GIAO[0]); v("tiem", N.TIEM[0]); return r;
  };
  return N;
})();
if (typeof module !== "undefined") module.exports = window.NOI;

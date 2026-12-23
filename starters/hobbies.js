taoBai("hobbies", `
# sothich | I like… – Tớ thích…
swimming | /ˈswɪmɪŋ/ | bơi | - | swimming | I like {swimming} in the pool. | Tớ thích bơi ở bể bơi. | reading, cooking
running | /ˈrʌnɪŋ/ | chạy bộ | - | run | *I like {running}. | Tớ thích chạy bộ. | swimming, fishing
walking | /ˈwɔːkɪŋ/ | đi bộ | - | walking | *I like {walking} to school. | Tớ thích đi bộ đến trường. | swimming, dancing
dancing | /ˈdɑːnsɪŋ/ | nhảy múa | - | dancing | *She likes {dancing} to music. | Cô ấy thích nhảy múa theo nhạc. | cooking, fishing
singing | /ˈsɪŋɪŋ/ | ca hát | - | singing | I like {singing} songs. | Tớ thích hát các bài hát. | painting, swimming
painting | /ˈpeɪntɪŋ/ | vẽ màu | - | painting | *I like {painting} with a lot of colours. | Tớ thích vẽ bằng nhiều màu. | singing, running
drawing | /ˈdrɔːɪŋ/ | vẽ (bằng bút) | - | drawing | *I like {drawing} houses with my pencil. | Tớ thích vẽ ngôi nhà bằng bút chì. | dancing, cooking
cooking | /ˈkʊkɪŋ/ | nấu ăn | - | cooking | Dad is in the kitchen. He likes {cooking}. | Bố ở trong bếp. Bố thích nấu ăn. | swimming, fishing
reading | /ˈriːdɪŋ/ | đọc sách | - | reading | I like {reading} books in bed. | Tớ thích đọc sách trên giường. | cooking, running
fishing | /ˈfɪʃɪŋ/ | câu cá | - | fishing | Grandpa likes {fishing} at the river. | Ông thích câu cá ở sông. | singing, painting
riding a bike | /ˈraɪdɪŋ ə baɪk/ | đạp xe | - | riding | *I like {riding a bike}. | Tớ thích đạp xe. | walking, dancing
# thethao | Sports – Thể thao
football | /ˈfʊtbɔːl/ | bóng đá | - | football | In {football}, we kick the ball. | Trong môn bóng đá, ta đá quả bóng. | tennis, basketball
basketball | /ˈbɑːskɪtbɔːl/ | bóng rổ | - | basketball | *Let's play {basketball}. | Mình cùng chơi bóng rổ đi. | badminton, football
tennis | /ˈtenɪs/ | quần vợt | - | tennis | *I play {tennis} with a yellow ball. | Tớ chơi quần vợt với quả bóng vàng. | football, baseball
badminton | /ˈbædmɪntən/ | cầu lông | - | badminton | *My sister and I play {badminton}. | Chị em tớ chơi cầu lông. | football, basketball
table tennis | /ˈteɪbl tenɪs/ | bóng bàn | - | tabletennis | We play {table tennis} on a big table. | Chúng tớ chơi bóng bàn trên cái bàn to. | football, badminton
baseball | /ˈbeɪsbɔːl/ | bóng chày | - | baseball | *This is a {baseball}. It is white and red. | Đây là quả bóng chày. Nó màu trắng và đỏ. | football, basketball
# nhac | Music and fun – Âm nhạc, giải trí
guitar | /ɡɪˈtɑː/ | đàn ghi-ta | a | guitar | The {guitar} has got six strings. | Đàn ghi-ta có sáu dây. | drum, camera
piano | /piˈænəʊ/ | đàn piano | a | piano | The {piano} has got black and white keys. | Đàn piano có phím đen và trắng. | guitar, camera
drum | /drʌm/ | cái trống | a | drum | The {drum} goes "boom, boom". | Cái trống kêu "bùm bùm". | guitar, camera
camera | /ˈkæmərə/ | máy ảnh | a | camera | Smile! I take photos with my {camera}. | Cười lên nào! Tớ chụp ảnh bằng máy ảnh. | piano, drum
television | /ˈtelɪvɪʒn/ | ti vi | a | tv | I watch cartoons on {television}. | Tớ xem phim hoạt hình trên ti vi. | camera, piano
`, (function () {
  var o = {};
  [["swimming", "bơi"], ["running", "chạy bộ"], ["walking", "đi bộ"], ["dancing", "nhảy múa"], ["singing", "ca hát"], ["painting", "vẽ màu"], ["drawing", "vẽ"], ["cooking", "nấu ăn"], ["reading", "đọc sách"], ["fishing", "câu cá"], ["riding a bike", "đạp xe"]].forEach(function (x) { o[x[0]] = { dung: "I like " + x[0] + ".", dungvi: "Tớ thích " + x[1] + "." }; });
  [["football", "bóng đá"], ["basketball", "bóng rổ"], ["tennis", "quần vợt"], ["badminton", "cầu lông"], ["table tennis", "bóng bàn"], ["baseball", "bóng chày"]].forEach(function (x) { o[x[0]] = { dung: "I play " + x[0] + ".", dungvi: "Tớ chơi " + x[1] + "." }; });
  o.painting.tranh = ["drawing"]; o.drawing.tranh = ["painting"]; o.running.tranh = ["walking"]; o.walking.tranh = ["running"];
  return o;
})());

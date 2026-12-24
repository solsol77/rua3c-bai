/* Nội dung Tiếng Anh 6, Unit 1–12 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (3 unit một bài ôn). */
(function () {
  /* câu Đúng/Sai riêng: đầu câu | nghĩa đầu câu | từ=nghĩa… (dùng cho kiểu "-") */
  var cau = function () {
    var r = {};
    [].slice.call(arguments).forEach(function (d) {
      var c = d.split("|"); c.slice(2).forEach(function (x) { x = x.split("="); r[x[0]] = { dung: c[0] + x[0] + ".", dungvi: c[1] + x[1] + "." }; });
    });
    return r;
  };
  /* các từ có hình dễ lẫn nhau: không đưa ra cùng một câu */
  var LAN = [["judo", "karate"], ["swimming pool", "goggles"], ["textbook", "notebook"], ["town house", "suburb", "modern"], ["country house", "cottage", "suburb"], ["flat", "modern"], ["cupboard", "chest of drawers", "wardrobe"], ["shelf", "chest of drawers"],
    ["creative", "art gallery"], ["caring", "kind", "friendly"], ["confident", "talent show", "champion"], ["clever", "hard-working"], ["temple", "go to the pagoda"], ["busy", "noise", "polluted"], ["tower", "landmark"], ["mountain", "rock"], ["school bag", "backpack"],
    ["clean the house", "sweep the floor", "decorate the house"], ["character", "cartoon"], ["viewer", "cartoon"], ["palace", "landmark"], ["stall", "street food"], ["space", "planet", "space station", "UFO"], ["home robot", "do the dishes", "iron clothes", "do the washing"], ["washing machine", "do the washing"],
    ["rubbish", "pick up rubbish", "plastic bottle", "can", "recycling bin"], ["dishwasher", "do the dishes"], ["reusable bag", "plastic bag"], ["cycling", "marathon"], ["volleyball", "score a goal"], ["cooker", "electric cooker"], ["wildlife programme", "educational programme"], ["compass", "TV guide"], ["family gathering", "make a wish"], ["school lunch", "street food"], ["repair a machine", "do the washing"], ["waterfall", "river bank", "ocean"], ["boat", "floating market"]];
  "iron clothes|do the dishes|do the washing|put toys away|repair a machine|guard the house|water plants|move heavy things|pick fruit|help sick people|home robot".split("|").forEach(function (x) { LAN.push(["robot", x]); });
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-6");
  };

  U(1, `
# do | Đồ dùng học tập
calculator | /ˈkælkjuleɪtə/ | máy tính bỏ túi | a | maytinh | *I use a {calculator} in the maths lesson. | Tớ dùng máy tính bỏ túi trong giờ Toán. | compass, textbook
compass | /ˈkʌmpəs/ | com-pa | a | compa | *We draw circles with a {compass}. | Chúng tớ vẽ hình tròn bằng com-pa. | calculator, pencil case
notebook | /ˈnəʊtbʊk/ | vở ghi | a | vo | *I write new words in my {notebook}. | Tớ ghi từ mới vào vở. | calculator, pencil case
textbook | /ˈtekstbʊk/ | sách giáo khoa | a | book | *Open your English {textbook}, please. | Các em mở sách giáo khoa Tiếng Anh ra nhé. | calculator, pencil case
pencil case | /ˈpensl keɪs/ | hộp bút | a | pencilcase | *My pens are in my {pencil case}. | Bút của tớ ở trong hộp bút. | textbook, calculator
pencil sharpener | /ˈpensl ˌʃɑːpnə/ | gọt bút chì | a | gotbut | *Can I borrow your {pencil sharpener}? | Cho tớ mượn gọt bút chì được không? | compass, notebook
school bag | /ˈskuːl bæɡ/ | cặp sách | a | bag | *Her {school bag} is very heavy. | Cặp sách của bạn ấy rất nặng. | pencil case, compass
# truong | Ở trường
uniform | /ˈjuːnɪfɔːm/ | đồng phục | - | dongphuc | *We wear a {uniform} on Mondays. | Chúng tớ mặc đồng phục vào thứ Hai. | school bag, calculator
swimming pool | /ˈswɪmɪŋ puːl/ | bể bơi | a | hoboi | *Our school has a {swimming pool}. | Trường tớ có một bể bơi. | boarding school, uniform
boarding school | /ˈbɔːdɪŋ skuːl/ | trường nội trú | a | noitru | *He studies and sleeps at a {boarding school}. | Bạn ấy học và ngủ lại ở trường nội trú. | swimming pool, international school
international school | /ˌɪntəˈnæʃnəl skuːl/ | trường quốc tế | a | quocte | *Children from many countries go to this {international school}. | Trẻ em nhiều nước học ở trường quốc tế này. | boarding school, swimming pool
school lunch | /ˈskuːl lʌntʃ/ | bữa trưa ở trường | - | bantrua | *We have {school lunch} at 11 o'clock. | Chúng tớ ăn trưa ở trường lúc 11 giờ. | uniform, homework
judo | /ˈdʒuːdəʊ/ | võ judo | - | judo | *My friends do {judo} on Fridays. | Các bạn tớ tập judo vào thứ Sáu. | homework, school lunch
homework | /ˈhəʊmwɜːk/ | bài tập về nhà | - | homework | *I do my {homework} after dinner. | Tớ làm bài tập về nhà sau bữa tối. | judo, school lunch
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Chess is my favourite {activity} at break time. | Cờ vua là hoạt động yêu thích của tớ vào giờ ra chơi. | uniform, subject | activity = hoạt động
Someone is {knocking} at the door. | Có ai đang gõ cửa. | knowing, wearing | knock = gõ (cửa)
I can't {remember} his name. | Tớ không nhớ được tên bạn ấy. | share, interview | remember = nhớ
Good friends {share} things with each other. | Bạn tốt chia sẻ đồ với nhau. | knock, forget | share = chia sẻ
You look {smart} in your new uniform! | Bạn mặc đồng phục mới trông bảnh thật! | sleepy, noisy | smart = bảnh bao, gọn gàng
Our teacher often {helps} us with difficult lessons. | Cô giáo hay giúp chúng tớ khi bài khó. | helpful, knocks | help = giúp đỡ
What is your {favourite} subject? | Môn học yêu thích của bạn là gì? | smart, new | favourite = yêu thích
# Thì hiện tại đơn | He, she, it: động từ thêm s hoặc es; I, you, we, they: giữ nguyên
Nam {goes} to school by bike. | Nam đi học bằng xe đạp. | go, going
We {study} maths every day. | Chúng tớ học Toán hằng ngày. | studies, studying
She {doesn't} live near here. | Bạn ấy không sống gần đây. | don't, isn't
{Do} you like your new school? | Bạn có thích trường mới không? | Does, Are
What time {does} the lesson start? | Tiết học bắt đầu lúc mấy giờ? | do, is
My brother {watches} TV after dinner. | Anh tớ xem ti vi sau bữa tối. | watch, watchs | Động từ kết thúc bằng ch: thêm es.
# Trạng từ chỉ tần suất | Đứng trước động từ thường, đứng sau am / is / are
I {always get up} at six o'clock. | Tớ luôn dậy lúc 6 giờ. | get always up, get up always
She {is never} late for school. | Bạn ấy không bao giờ đi học muộn. | never is, does never
They {don't usually} eat fast food. | Họ không thường ăn đồ ăn nhanh. | usually don't, doesn't usually
# Play, do, have, study | play + môn bóng, nhạc cụ; do + bài tập, võ; have + bữa ăn, tiết học; study + môn học
We {play} football in the schoolyard. | Chúng tớ chơi bóng đá ở sân trường. | do, have
My sister {does} her homework in the evening. | Chị tớ làm bài tập vào buổi tối. | plays, has
We {have} lunch at the canteen. | Chúng tớ ăn trưa ở căng tin. | do, play`,
    { uniform: { dung: "This is a school uniform.", dungvi: "Đây là đồng phục học sinh." } });

  U(2, `
# nha | Kiểu nhà và phòng
town house | /ˈtaʊn haʊs/ | nhà phố | a | nhapho | *We live in a {town house} in the city centre. | Nhà tớ ở nhà phố ngay trung tâm. | hall, wardrobe
country house | /ˌkʌntri ˈhaʊs/ | nhà ở nông thôn | a | nhaque | *My grandparents live in a {country house}. | Ông bà tớ sống trong căn nhà ở nông thôn. | flat, department store
flat | /flæt/ | căn hộ | a | canho | *Our {flat} is on the third floor. | Căn hộ nhà tớ ở tầng ba. | country house, sink
hall | /hɔːl/ | sảnh, tiền sảnh | a | sanh | *Leave your shoes in the {hall}. | Em để giày ở sảnh nhé. | sink, cooker
department store | /dɪˈpɑːtmənt stɔː/ | cửa hàng bách hóa | a | shoppingcentre | *Mum buys furniture at the {department store}. | Mẹ mua đồ gỗ ở cửa hàng bách hóa. | town house, hall
# do | Đồ đạc trong nhà
chest of drawers | /ˌtʃest əv ˈdrɔːz/ | tủ có ngăn kéo | a | tungankeo | *My socks are in the {chest of drawers}. | Tất của tớ ở trong tủ ngăn kéo. | dishwasher, sink
cupboard | /ˈkʌbəd/ | tủ chạn, tủ bát | a | cupboard | *The bowls are in the {cupboard}. | Bát ở trong tủ chạn. | dishwasher, sink
wardrobe | /ˈwɔːdrəʊb/ | tủ quần áo | a | tuao | *Put your jacket in the {wardrobe}. | Cất áo khoác vào tủ quần áo đi con. | dishwasher, cooker
shelf | /ʃelf/ | kệ, giá | a | kegia | *The teddy bear is on the {shelf}. | Gấu bông ở trên kệ. | sink, cooker
cooker | /ˈkʊkə/ | bếp nấu | a | bepga | *Dad is making soup on the {cooker}. | Bố đang nấu canh trên bếp. | shelf, wardrobe
sink | /sɪŋk/ | bồn rửa | a | bonrua | *Wash your hands in the {sink}. | Con rửa tay ở bồn rửa nhé. | wardrobe, shelf
dishwasher | /ˈdɪʃwɒʃə/ | máy rửa bát | a | mayruabat | *The {dishwasher} washes the plates for us. | Máy rửa bát rửa đĩa giúp cả nhà. | wardrobe, lamp
fridge | /frɪdʒ/ | tủ lạnh | a | tulanh | *There is some milk in the {fridge}. | Có ít sữa trong tủ lạnh. | cooker, wardrobe
lamp | /læmp/ | đèn bàn | a | lamp | *Turn on the {lamp} when you read. | Con bật đèn khi đọc sách nhé. | sink, shelf
# vitri | Vị trí
behind | /bɪˈhaɪnd/ | phía sau | - | dangsau | *The ball is {behind} the box. | Quả bóng ở phía sau cái hộp. | on, in front of
between | /bɪˈtwiːn/ | ở giữa (hai vật) | - | p-between | *The ball is {between} the two boxes. | Quả bóng ở giữa hai cái hộp. | on, behind
in front of | /ɪn ˈfrʌnt əv/ | phía trước | - | v-truoc | *The ball is {in front of} the box. | Quả bóng ở phía trước cái hộp. | behind, under
next to | /ˈnekst tə/ | bên cạnh | - | p-next | *The ball is {next to} the box. | Quả bóng ở bên cạnh cái hộp. | under, between
under | /ˈʌndə/ | phía dưới | - | v-duoi | *The ball is {under} the table. | Quả bóng ở dưới cái bàn. | on, behind
`, `
# Từ hay dùng | Từ không vẽ được thành hình
What a {crazy} house! It looks like a tiger. | Ngôi nhà kì lạ quá! Trông nó giống con hổ. | between, tidy | crazy = kì quặc, điên rồ
We need new {furniture}: a sofa and two chairs. | Nhà tớ cần đồ đạc mới: một ghế sofa và hai cái ghế. | food, uniform | furniture = đồ đạc trong nhà
That room has a very {strange} shape. | Căn phòng đó có hình dạng rất lạ. | friendly, hungry | strange = lạ
We are {moving} to a new flat next month. | Tháng sau nhà tớ chuyển đến căn hộ mới. | knocking, washing | move = chuyển nhà
# Sở hữu cách | Thêm 's sau tên người hoặc danh từ số ít để nói "của ai"
This is {Mai's} room. | Đây là phòng của Mai. | Mai, Mais
My {brother's} bike is blue. | Xe đạp của anh tớ màu xanh. | brother, brothers is
Is this your {grandmother's} house? | Đây có phải nhà của bà bạn không? | grandmother, grandmother is
{Nick's sister} likes cooking. | Em gái của Nick thích nấu ăn. | Sister Nick's, Nick sister's
# Giới từ chỉ vị trí | in, on, under, behind, next to, in front of, between … and …
The cat is {in} the box. | Con mèo ở trong hộp. | between, on front
The sofa is {between} the lamp and the window. | Ghế sofa ở giữa cây đèn và cửa sổ. | next, in
My house is {next to} the park. | Nhà tớ ở cạnh công viên. | next, between
The dog is {in front of} the door. | Con chó ở trước cửa. | in front, front of
# There is, there are | There is + một; There are + từ hai trở lên
{There is} a clock on the wall. | Có một cái đồng hồ trên tường. | There are, It has
{There are} four rooms in my house. | Nhà tớ có bốn phòng. | There is, They are
{Are there} any chairs in the hall? | Có cái ghế nào ở sảnh không? | Is there, Do there`,
    {
      behind: { dung: "The ball is behind the box.", dungvi: "Quả bóng ở phía sau cái hộp." }, between: { dung: "The ball is between the two boxes.", dungvi: "Quả bóng ở giữa hai cái hộp." },
      "in front of": { dung: "The ball is in front of the box.", dungvi: "Quả bóng ở phía trước cái hộp." }, "next to": { dung: "The ball is next to the box.", dungvi: "Quả bóng ở bên cạnh cái hộp." }, under: { dung: "The ball is under the table.", dungvi: "Quả bóng ở dưới cái bàn." } });

  U(3, `
# ngoaihinh | Ngoại hình
cheek | /tʃiːk/ | má | - | goma | *The baby has a red {cheek}. | Em bé có cái má đỏ hồng. | hand, shoulder
shoulder | /ˈʃəʊldə/ | vai | - | shoulder | *He puts his bag on his {shoulder}. | Bạn ấy đeo túi lên vai. | cheek, hand
arm | /ɑːm/ | cánh tay | - | arm | *My uncle has a strong {arm}. | Chú tớ có cánh tay khỏe. | cheek, shoulder
hand | /hænd/ | bàn tay | - | hand | *Put up your {hand} to answer. | Các em giơ tay để trả lời. | cheek, shoulder
long hair | /ˌlɒŋ ˈheə/ | tóc dài | - | longhair | *She has {long hair}. | Bạn ấy có mái tóc dài. | curly hair, short hair
short hair | /ˌʃɔːt ˈheə/ | tóc ngắn | - | tocngan | *He has {short hair}. | Bạn ấy có mái tóc ngắn. | long hair, curly hair
curly hair | /ˌkɜːli ˈheə/ | tóc xoăn | - | curly | *She has {curly hair}. | Bạn ấy có mái tóc xoăn. | long hair, short hair
slim | /slɪm/ | mảnh khảnh | - | mannhkhanh | *He is tall and {slim}. | Bạn ấy cao và mảnh khảnh. | funny, creative
# tinhcach | Tính cách
active | /ˈæktɪv/ | năng động | - | nangdong | *He is {active} and likes doing sport. | Bạn ấy năng động và thích chơi thể thao. | shy, clever
clever | /ˈklevə/ | thông minh, lanh lợi | - | thongminh | *He is {clever} and learns very fast. | Bạn ấy thông minh và học rất nhanh. | shy, active
confident | /ˈkɒnfɪdənt/ | tự tin | - | tutin | *He is {confident} when he speaks to the class. | Bạn ấy tự tin khi nói trước lớp. | shy, slim
creative | /kriˈeɪtɪv/ | sáng tạo | - | sangtao | *She is {creative}. She always has new ideas for her pictures. | Bạn ấy sáng tạo, vẽ tranh lúc nào cũng có ý mới. | shy, slim
friendly | /ˈfrendli/ | thân thiện | - | thanthien | *They are {friendly} and say hello to everyone. | Các bạn ấy thân thiện và chào hỏi mọi người. | shy, slim
funny | /ˈfʌni/ | vui tính, hài hước | - | clown | *He is {funny} and makes us laugh. | Bạn ấy vui tính và làm chúng tớ cười. | shy, slim
hard-working | /ˌhɑːd ˈwɜːkɪŋ/ | chăm chỉ | - | chamhoc | *He is {hard-working}. He studies until 9 p.m. | Bạn ấy chăm chỉ, học đến 9 giờ tối. | funny, slim
kind | /kaɪnd/ | tốt bụng | - | giupdo | *He is {kind}. He carries bags for the old woman. | Bạn ấy tốt bụng, xách đồ giúp bà cụ. | shy, funny
shy | /ʃaɪ/ | nhút nhát, hay ngượng | - | nhutnhat | *He is {shy}, so he doesn't talk much. | Bạn ấy nhút nhát nên ít nói. | funny, confident
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Long hair and a round face are part of her {appearance}. | Tóc dài và khuôn mặt tròn là ngoại hình của bạn ấy. | personality, activity | appearance = ngoại hình
He has a nice {personality}: kind and funny. | Bạn ấy có tính cách dễ mến: tốt bụng và vui tính. | appearance, shoulder | personality = tính cách
Be {careful}! The floor is wet. | Cẩn thận nhé! Sàn nhà ướt đấy. | funny, clever | careful = cẩn thận
My mum is {caring}. She looks after all of us. | Mẹ tớ rất chu đáo. Mẹ chăm lo cho cả nhà. | boring, careful | caring = chu đáo, biết quan tâm
They are a {loving} family. They often hug each other. | Đó là một gia đình đầy yêu thương. Mọi người hay ôm nhau. | shy, strange | loving = giàu tình yêu thương
# Thì hiện tại tiếp diễn | am / is / are + động từ thêm ing: việc đang xảy ra
Look! They {are playing} football. | Nhìn kìa! Các bạn ấy đang đá bóng. | play, is playing
I {am reading} a book now. | Bây giờ tớ đang đọc sách. | read, reading
She {isn't listening} to music. | Bạn ấy không đang nghe nhạc. | don't listening, isn't listen
What {are} you doing? | Bạn đang làm gì đấy? | do, is
{Is} he wearing a blue T-shirt? | Có phải bạn ấy đang mặc áo phông xanh không? | Does, Are
We {are having} a picnic at the moment. | Lúc này chúng tớ đang đi dã ngoại. | are have, has
# Hiện tại đơn hay tiếp diễn? | every day, usually: hiện tại đơn; now, look, at the moment: tiếp diễn
He usually {walks} to school. | Bạn ấy thường đi bộ đến trường. | is walking, walk
Be quiet! The baby {is sleeping}. | Trật tự nào! Em bé đang ngủ. | sleeps, sleep
# Tả người | have / has + bộ phận; am / is / are + tính từ
My best friend {has} big brown eyes. | Bạn thân của tớ có đôi mắt nâu to. | have, is
They {are} very friendly. | Các bạn ấy rất thân thiện. | have, is`,
    Object.assign(cau("He has |Bạn ấy có |short hair=mái tóc ngắn", "She has |Bạn ấy có |long hair=mái tóc dài|curly hair=mái tóc xoăn",
      "This person is |Người này |slim=mảnh khảnh|active=năng động|clever=thông minh|confident=tự tin|creative=sáng tạo|friendly=thân thiện|funny=vui tính|hard-working=chăm chỉ|kind=tốt bụng|shy=nhút nhát"),
      cau("The picture shows a |Hình vẽ |cheek=cái má|shoulder=cái vai|hand=bàn tay"), { arm: { dung: "The picture shows an arm.", dungvi: "Hình vẽ cánh tay." } }));

  U(4, `
# noi | Địa điểm
art gallery | /ˈɑːt ˌɡæləri/ | phòng trưng bày tranh | a | phongtranh | *We look at paintings in the {art gallery}. | Chúng tớ xem tranh ở phòng trưng bày. | railway station, workshop
cathedral | /kəˈθiːdrəl/ | nhà thờ lớn | a | nhatholon | *This {cathedral} has a tall bell tower. | Nhà thờ lớn này có tháp chuông cao. | workshop, square
temple | /ˈtempl/ | đền, miếu | a | denchua | *This old {temple} has a red roof. | Ngôi đền cổ này có mái đỏ. | railway station, art gallery
railway station | /ˈreɪlweɪ ˌsteɪʃn/ | nhà ga xe lửa | a | station | *We catch the train at the {railway station}. | Chúng tớ bắt tàu ở nhà ga. | cathedral, workshop
square | /skweə/ | quảng trường | a | square | *There is a fountain in the {square}. | Có một đài phun nước ở quảng trường. | workshop, railway station
statue | /ˈstætʃuː/ | bức tượng | a | tuongdai | *There is a {statue} in the park. | Có một bức tượng trong công viên. | cathedral, workshop
workshop | /ˈwɜːkʃɒp/ | xưởng (sửa chữa, làm đồ) | a | xuong | *He repairs bikes in his {workshop}. | Chú ấy sửa xe đạp trong xưởng. | temple, art gallery
suburb | /ˈsʌbɜːb/ | khu ngoại ô | a | ngoaio | *They live in a {suburb}, far from the city centre. | Họ sống ở ngoại ô, xa trung tâm thành phố. | statue, cathedral
# ta | Tả khu phố
busy | /ˈbɪzi/ | nhộn nhịp, tấp nập | - | dongduc | *The street is {busy}. There are many cars. | Đường phố tấp nập, có nhiều xe. | quiet, narrow
quiet | /ˈkwaɪət/ | yên tĩnh | - | yentinh | *My street is {quiet} at night. | Phố nhà tớ yên tĩnh vào ban đêm. | busy, polluted
narrow | /ˈnærəʊ/ | hẹp | - | duonghep | *This street is too {narrow} for cars. | Con phố này hẹp quá, ô tô không vào được. | modern, polluted
modern | /ˈmɒdn/ | hiện đại | - | hiendai | *These buildings are tall and {modern}. | Những tòa nhà này cao và hiện đại. | narrow, polluted
polluted | /pəˈluːtɪd/ | bị ô nhiễm | - | onhiem | *The air here is {polluted}. | Không khí ở đây bị ô nhiễm. | quiet, narrow
# duong | Chỉ đường
cross the road | /ˌkrɒs ðə ˈrəʊd/ | sang đường | - | quaduong | *Look left and right before you {cross the road}. | Nhìn trái nhìn phải trước khi sang đường. | go straight, turn left
turn left | /ˌtɜːn ˈleft/ | rẽ trái | - | retrai | *To get there, {turn left} here. | Để đến đó, bạn rẽ trái ở đây. | turn right, go straight
turn right | /ˌtɜːn ˈraɪt/ | rẽ phải | - | rephai | *To get there, {turn right} here. | Để đến đó, bạn rẽ phải ở đây. | turn left, go straight
go straight | /ˌɡəʊ ˈstreɪt/ | đi thẳng | - | dithang | *To get there, {go straight} here. | Để đến đó, bạn đi thẳng ở đây. | turn left, turn right
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Ha Long Bay is {famous} all over the world. | Vịnh Hạ Long nổi tiếng khắp thế giới. | narrow, outdoor | famous = nổi tiếng
Do you live in a {faraway} village? | Bạn sống ở một ngôi làng xa xôi à? | finally, sandy | faraway = xa xôi
First, turn left. {Finally}, go straight to the square. | Đầu tiên rẽ trái. Cuối cùng, đi thẳng đến quảng trường. | Always, Between | finally = cuối cùng
I {dislike} noisy streets. I like quiet places. | Tớ không thích đường phố ồn ào. Tớ thích nơi yên tĩnh. | love, enjoy | dislike = không thích
Swimming in the sea is a fun {outdoor} activity. | Bơi ở biển là một hoạt động ngoài trời vui. | narrow, indoor | outdoor = ngoài trời
We love playing on the {sandy} beach. | Chúng tớ thích chơi trên bãi biển đầy cát. | modern, hungry | sandy = có cát
Take the second {turning} on the left. | Rẽ vào ngã rẽ thứ hai bên trái. | statue, weather | turning = ngã rẽ
# So sánh hơn: tính từ ngắn | tính từ thêm er + than
This street is {noisier} than my street. | Phố này ồn hơn phố nhà tớ. | noisy, more noisy | Tính từ kết thúc bằng y: đổi y thành i rồi thêm er.
My house is {bigger} than your house. | Nhà tớ to hơn nhà bạn. | big, biger | big: gấp đôi g rồi thêm er.
A bus is {slower} than a train. | Xe buýt chậm hơn tàu hỏa. | slow, more slow
The city is hotter {than} the countryside. | Thành phố nóng hơn nông thôn. | that, then
# So sánh hơn: tính từ dài | more + tính từ + than
The city is {more expensive} than the village. | Thành phố đắt đỏ hơn ở làng. | expensiver, expensive
This square is {more beautiful} than that one. | Quảng trường này đẹp hơn quảng trường kia. | beautifuller, beautiful
Is Ha Noi {more crowded} than Hoi An? | Hà Nội có đông đúc hơn Hội An không? | crowdeder, most crowded
# So sánh đặc biệt | good → better, bad → worse
The air here is {better} than in the city. | Không khí ở đây tốt hơn ở thành phố. | gooder, more good
The traffic today is {worse} than yesterday. | Giao thông hôm nay tệ hơn hôm qua. | badder, more bad
# Hỏi đường | Can you tell me the way to…? How can I get to…?
Excuse me, {how} can I get to the station? | Xin lỗi, làm sao để đến nhà ga ạ? | what, where
Can you tell me the {way} to the temple? | Bạn chỉ giúp tớ đường đến ngôi đền được không? | street, turn`,
    Object.assign(cau("This place is |Nơi này |busy=nhộn nhịp|quiet=yên tĩnh|narrow=chật hẹp|modern=hiện đại|polluted=bị ô nhiễm"),
      { "turn left": { dung: "The sign says turn left.", dungvi: "Biển báo rẽ trái." }, "turn right": { dung: "The sign says turn right.", dungvi: "Biển báo rẽ phải." }, "go straight": { dung: "The sign says go straight.", dungvi: "Biển báo đi thẳng." }, "cross the road": { dung: "Cross the road here.", dungvi: "Hãy sang đường ở đây." } }));

  U(5, `
# canh | Cảnh thiên nhiên
desert | /ˈdezət/ | sa mạc | a | sa-mac | *It is very hot and dry in the {desert}. | Sa mạc rất nóng và khô. | waterfall, forest
forest | /ˈfɒrɪst/ | rừng | a | forest | *There are many tall trees in the {forest}. | Trong rừng có nhiều cây cao. | desert, cave
island | /ˈaɪlənd/ | hòn đảo | - | island | *There is water all around the {island}. | Quanh hòn đảo toàn là nước. | desert, cave
waterfall | /ˈwɔːtəfɔːl/ | thác nước | a | waterfall | *The water in this {waterfall} falls very fast. | Nước ở thác này đổ xuống rất nhanh. | desert, cave
cave | /keɪv/ | hang động | a | phongnha | *They go into the {cave} by boat. | Mọi người đi thuyền vào hang. | desert, waterfall
mountain | /ˈmaʊntən/ | ngọn núi | a | mountain | *They want to climb that high {mountain}. | Họ muốn leo ngọn núi cao kia. | desert, boat
rock | /rɒk/ | tảng đá | a | damda | *Don't climb on that big {rock}. | Đừng trèo lên tảng đá to kia. | boat, waterfall
boat | /bəʊt/ | thuyền | a | boat | *We go to the island by {boat}. | Chúng tớ ra đảo bằng thuyền. | rock, torch
# mang | Đồ mang theo khi đi khám phá
backpack | /ˈbækpæk/ | ba lô | a | bag | *Put everything in your {backpack}. | Con cho hết đồ vào ba lô nhé. | plaster, torch
compass | /ˈkʌmpəs/ | la bàn | a | dongho | *A {compass} shows you which way is north. | La bàn chỉ cho bạn hướng bắc. | plaster, torch
plaster | /ˈplɑːstə/ | băng dán vết thương | a | bangca | *Put a {plaster} on the cut. | Dán băng vào vết đứt đi con. | compass, torch
scissors | /ˈsɪzəz/ | cái kéo | - | keo2 | *Use the {scissors} to cut the paper. | Con dùng kéo để cắt giấy. | plaster, torch
sleeping bag | /ˈsliːpɪŋ bæɡ/ | túi ngủ | a | tuingu | *He sleeps in a {sleeping bag} at the campsite. | Bạn ấy ngủ trong túi ngủ ở khu cắm trại. | compass, backpack
suncream | /ˈsʌnkriːm/ | kem chống nắng | 0 | kemnang | *Put on some {suncream} before you go to the beach. | Bôi kem chống nắng trước khi ra biển nhé. | scissors, compass
torch | /tɔːtʃ/ | đèn pin | a | denpin | *It's dark in the cave. Take a {torch}. | Trong hang tối lắm. Mang theo đèn pin nhé. | plaster, compass
walking boots | /ˈwɔːkɪŋ buːts/ | giày đi bộ đường dài | s | giayleo | *Wear your {walking boots} in the mountains. | Đi giày leo núi khi lên núi nhé. | scissors, sleeping bags
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The view from the mountain is {amazing}! | Cảnh nhìn từ trên núi thật tuyệt vời! | boring, polluted | amazing = tuyệt vời, đáng kinh ngạc
Ha Long Bay is a natural {wonder}. | Vịnh Hạ Long là một kì quan thiên nhiên. | plaster, workshop | natural wonder = kì quan thiên nhiên
This lake isn't natural. It is {man-made}. | Hồ này không phải tự nhiên. Nó do con người tạo ra. | amazing, sandy | man-made = nhân tạo
The {landscape} in Sa Pa is beautiful. | Phong cảnh ở Sa Pa rất đẹp. | backpack, torch | landscape = phong cảnh
Don't {litter}. Put your rubbish in the bin. | Đừng xả rác. Hãy bỏ rác vào thùng. | join in, show | litter = xả rác
Let's {join in} the game with them! | Mình cùng tham gia trò chơi với các bạn đi! | litter, look at | join in = tham gia
A mountain {range} is a group of mountains. | Dãy núi là nhiều ngọn núi liền nhau. | rock, boat | mountain range = dãy núi
# Danh từ đếm được và không đếm được | Đếm được: a / an, số nhiều thêm s; không đếm được: không thêm s, không dùng a / an
We need some {water} for the trip. | Chúng ta cần ít nước cho chuyến đi. | waters, a water
There are three {islands} near here. | Gần đây có ba hòn đảo. | island, a islands
There {is} some milk in the bottle. | Có ít sữa trong chai. | are, have
She has {an} umbrella in her bag. | Bạn ấy có một cái ô trong túi. | a, some
# many, much, some, any, a lot of | many + đếm được số nhiều; much + không đếm được; any trong câu hỏi, phủ định
How {many} caves are there? | Có bao nhiêu hang động? | much, some
We don't have {much} time. | Chúng ta không có nhiều thời gian. | many, a
There is {a lot of} snow on the mountain. | Trên núi có rất nhiều tuyết. | many, a
Do you have {any} plasters? | Bạn có miếng băng dán nào không? | much, a
# Must, mustn't | must + động từ nguyên = phải; mustn't = không được
You {must} wear a life jacket on the boat. | Bạn phải mặc áo phao khi ở trên thuyền. | mustn't, musts
You {mustn't} litter in the forest. | Bạn không được xả rác trong rừng. | must, don't must
We must {be} on time for the bus. | Chúng ta phải đến đúng giờ để lên xe. | are, to be`,
    { island: { dung: "This is an island.", dungvi: "Đây là một hòn đảo." }, scissors: { dung: "These are scissors.", dungvi: "Đây là cái kéo." } });

  U(6, `
# do | Đồ vật ngày Tết
peach blossoms | /ˈpiːtʃ ˌblɒsəmz/ | hoa đào | s | canhdao | *People in the north buy pink {peach blossoms}. | Người miền Bắc mua hoa đào hồng. | fireworks, apricot blossoms
apricot blossoms | /ˈeɪprɪkɒt ˌblɒsəmz/ | hoa mai | s | hoamai | *People in the south buy yellow {apricot blossoms}. | Người miền Nam mua hoa mai vàng. | fireworks, peach blossoms
fireworks | /ˈfaɪəwɜːks/ | pháo hoa | s | phaohoasho | *We watch {fireworks} at midnight. | Chúng tớ xem pháo hoa lúc nửa đêm. | calendars, peach blossoms
lucky money | /ˌlʌki ˈmʌni/ | tiền lì xì | 0 | li-xi | *Children get {lucky money} in red envelopes. | Trẻ em nhận tiền lì xì trong phong bao đỏ. | fireworks, banh chung
banh chung | /ˈbæŋ ˌtʃʊŋ/ | bánh chưng | 0 | banhchung | *My grandmother makes {banh chung} with rice, beans and pork. | Bà tớ gói bánh chưng bằng gạo nếp, đỗ và thịt lợn. | lucky money, fireworks
calendar | /ˈkælɪndə/ | quyển lịch | a | to-lich | *Look at the {calendar}. What day is it today? | Nhìn lịch xem hôm nay là ngày nào? | broom, firework
# viec | Việc làm ngày Tết
family gathering | /ˈfæməli ˌɡæðərɪŋ/ | buổi sum họp gia đình | a | sumhop | *Tet is a time for a {family gathering}. | Tết là lúc gia đình sum họp. | calendar, firework
decorate the house | /ˌdekəreɪt ðə ˈhaʊs/ | trang trí nhà cửa | - | trangtri | *We {decorate the house} with lanterns and flowers. | Chúng tớ trang trí nhà bằng đèn lồng và hoa. | go to the pagoda, make a wish
clean the house | /ˌkliːn ðə ˈhaʊs/ | lau dọn nhà cửa | - | launha | *We {clean the house} before Tet. | Chúng tớ lau dọn nhà cửa trước Tết. | make a wish, go to the pagoda
sweep the floor | /ˌswiːp ðə ˈflɔː/ | quét nhà | - | quetnha | *Don't {sweep the floor} on the first day of Tet. | Đừng quét nhà vào mùng Một Tết. | make a wish, go to the pagoda
go to the pagoda | /ˌɡəʊ tə ðə pəˈɡəʊdə/ | đi chùa | - | dichua | *Many people {go to the pagoda} at New Year. | Nhiều người đi chùa vào năm mới. | sweep the floor, clean the house
make a wish | /ˌmeɪk ə ˈwɪʃ/ | ước một điều | - | uoc | *Close your eyes and {make a wish}. | Nhắm mắt lại và ước một điều đi. | sweep the floor, clean the house
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Vietnamese people {celebrate} Tet in January or February. | Người Việt ăn mừng Tết vào tháng Một hoặc tháng Hai. | strike, throw | celebrate = ăn mừng, kỉ niệm
Children should {behave} well at Tet. | Trẻ em nên cư xử ngoan vào dịp Tết. | welcome, strike | behave = cư xử
We visit our {relatives} on the first day of Tet. | Chúng tớ đi thăm họ hàng vào mùng Một Tết. | calendars, wishes | relative = họ hàng
People {cheer} when they see the fireworks. | Mọi người reo hò khi thấy pháo hoa. | behave, sweep | cheer = reo hò
The clock {strikes} twelve. Happy New Year! | Đồng hồ điểm 12 giờ. Chúc mừng năm mới! | cheers, welcomes | strike = điểm (giờ)
Red is the colour of good {luck}. | Màu đỏ là màu của may mắn. | rubbish, behave | luck = sự may mắn
We are ready to {welcome} the New Year. | Chúng tớ sẵn sàng chào đón năm mới. | behave, throw | welcome = chào đón
Don't {throw} rubbish on the street. | Đừng vứt rác ra đường. | celebrate, cheer | throw = ném, vứt
# Should, shouldn't | should + động từ nguyên = nên; shouldn't = không nên
You {should} help your parents at Tet. | Bạn nên giúp bố mẹ vào dịp Tết. | shouldn't, should to
Children {shouldn't} open lucky money in front of guests. | Trẻ em không nên mở lì xì trước mặt khách. | should, doesn't should
We should {go} to bed early tonight. | Tối nay chúng ta nên đi ngủ sớm. | going, to go
{Should} I take off my shoes? | Tớ có nên cởi giày không? | Do, Am
She {should be} polite to old people. | Bạn ấy nên lễ phép với người già. | shoulds be, should is
# Some, any | some trong câu khẳng định; any trong câu hỏi và phủ định
There is {some} water in the glass. | Có ít nước trong cốc. | any, a
We don't have {any} peach blossoms this year. | Năm nay nhà tớ không có hoa đào. | some, a
Are there {any} cakes on the table? | Có cái bánh nào trên bàn không? | a, much
I want {some} new clothes for Tet. | Tớ muốn ít quần áo mới cho Tết. | any, a
Would you like {some} tea? | Bạn dùng chút trà nhé? | any, many | Câu mời lịch sự vẫn dùng some.`,
    cau("At Tet, people |Vào dịp Tết, mọi người |decorate the house=trang trí nhà cửa|clean the house=lau dọn nhà cửa|sweep the floor=quét nhà|go to the pagoda=đi chùa|make a wish=ước một điều"));

  U(7, `
# ct | Các chương trình
cartoon | /kɑːˈtuːn/ | phim hoạt hình | a | tv-hoathinh | *I'm watching a {cartoon} about a cat and a mouse. | Tớ đang xem phim hoạt hình về mèo và chuột. | comedy, game show
comedy | /ˈkɒmədi/ | phim hài | a | tv-hai | *This {comedy} makes me laugh a lot. | Phim hài này làm tớ cười rất nhiều. | cartoon, weather forecast
talent show | /ˈtælənt ʃəʊ/ | chương trình tìm kiếm tài năng | a | tv-tainang | *She is singing on a {talent show}. | Bạn ấy đang hát trong chương trình tài năng. | weather forecast, cartoon
game show | /ˈɡeɪm ʃəʊ/ | trò chơi truyền hình | a | tv-dovui | *Two players answer questions on this {game show}. | Hai người chơi trả lời câu hỏi trong trò chơi truyền hình này. | weather forecast, comedy
news | /njuːz/ | bản tin thời sự | - | bantin | *My dad watches the {news} every evening. | Bố tớ xem thời sự mỗi tối. | cartoon, comedy
weather forecast | /ˈweðə ˌfɔːkɑːst/ | dự báo thời tiết | a | tv-thoitiet | *The {weather forecast} says it will rain. | Dự báo thời tiết nói trời sẽ mưa. | game show, comedy
wildlife programme | /ˈwaɪldlaɪf ˌprəʊɡræm/ | chương trình thế giới động vật | a | tv-dongvat | *We learn about lions from this {wildlife programme}. | Chúng tớ biết về sư tử qua chương trình thế giới động vật này. | game show, comedy
educational programme | /ˌedʒuˈkeɪʃənl ˌprəʊɡræm/ | chương trình giáo dục | - | tv-khoahoc | *This {educational programme} teaches children about the Earth. | Chương trình giáo dục này dạy trẻ em về Trái Đất. | comedy, weather forecast
# quanh | Quanh chiếc ti vi
viewer | /ˈvjuːə/ | người xem truyền hình | - | nguoixem | *Every {viewer} loves this channel. | Người xem nào cũng thích kênh này. | clip, remote control
TV guide | /ˌtiː ˈviː ɡaɪd/ | lịch phát sóng | a | tv-lich | *Look at the {TV guide} to find a good programme. | Xem lịch phát sóng để tìm chương trình hay. | remote control, clip
remote control | /rɪˌməʊt kənˈtrəʊl/ | điều khiển từ xa | a | dieukhien | *Use the {remote control} to change the channel. | Dùng điều khiển để đổi kênh. | TV guide, viewer
clip | /klɪp/ | đoạn phim ngắn | a | video | *Watch this short {clip} on your phone. | Xem đoạn phim ngắn này trên điện thoại đi. | remote control, dolphin
dolphin | /ˈdɒlfɪn/ | cá heo | a | dolphin | *The {dolphin} is a very clever animal. | Cá heo là loài vật rất thông minh. | remote control, viewer
`, `
# Từ hay dùng | Từ không vẽ được thành hình
VTV7 is an educational {channel}. | VTV7 là một kênh giáo dục. | viewer, clip | channel = kênh truyền hình
My favourite {character} in the film is a clever mouse. | Nhân vật tớ thích nhất trong phim là một chú chuột lanh lợi. | channel, guide | character = nhân vật
Children {compete} for a prize on this show. | Các bạn nhỏ thi đấu giành giải trong chương trình này. | educate, laugh | compete = thi đấu, cạnh tranh
These programmes both entertain and {educate} children. | Những chương trình này vừa giải trí vừa giáo dục trẻ em. | compete, strike | educate = giáo dục
What a {cute} puppy! | Chú cún con dễ thương quá! | educational, live | cute = dễ thương
We watched the football match {live} on TV. | Chúng tớ xem trận bóng trực tiếp trên ti vi. | cute, late | live = trực tiếp
{Animated} films use drawings or computer pictures. | Phim hoạt hình dùng tranh vẽ hoặc hình máy tính. | Live, Weather | animated film = phim hoạt hình
Many people watch this show. It's very {popular}. | Nhiều người xem chương trình này. Nó rất được ưa chuộng. | boring, shy | popular = được ưa chuộng
# Từ để hỏi | what = gì, who = ai, where = ở đâu, when = khi nào, why = tại sao, how = thế nào
{What} do you usually watch? – Cartoons. | Bạn thường xem gì? – Phim hoạt hình. | Who, Where
{Who} is your favourite singer? – My Tam. | Ca sĩ bạn yêu thích là ai? – Mỹ Tâm. | When, Where
{Where} do they make this film? – In Da Nang. | Họ làm phim này ở đâu? – Ở Đà Nẵng. | Who, When
{When} is the news on? – At 7 p.m. | Thời sự chiếu khi nào? – Lúc 7 giờ tối. | Where, Who
{Why} do you like it? – Because it's funny. | Vì sao bạn thích nó? – Vì nó vui. | When, Who
{How often} do you watch TV? – Twice a week. | Bạn xem ti vi mấy lần? – Hai lần một tuần. | How many, How long
{How many} hours a day do you watch TV? – One. | Mỗi ngày bạn xem ti vi mấy tiếng? – Một tiếng. | How much, How often
# And, but, so | and = và (thêm ý); but = nhưng (trái ý); so = nên (kết quả)
I like cartoons, {but} my brother doesn't. | Tớ thích phim hoạt hình, nhưng em tớ thì không. | so, or
I was tired, {so} I went to bed early. | Tớ mệt nên tớ đi ngủ sớm. | but, because
She likes singing {and} dancing. | Bạn ấy thích hát và nhảy. | but, so
The film is long, {but} it's very interesting. | Phim dài nhưng rất hay. | so, because
It's raining, {so} we can't play outside. | Trời đang mưa nên chúng ta không chơi ngoài trời được. | but, or`,
    { news: { dung: "This is the news.", dungvi: "Đây là bản tin thời sự." }, viewer: { dung: "The boy is a TV viewer.", dungvi: "Bạn nam là người xem truyền hình." }, "educational programme": { dung: "This is an educational programme.", dungvi: "Đây là chương trình giáo dục." } });

  U(8, `
# mon | Môn thể thao, trò chơi
karate | /kəˈrɑːti/ | võ ka-ra-te | - | karate | *He does {karate} twice a week. | Bạn ấy tập ka-ra-te hai lần một tuần. | chess, aerobics
aerobics | /eəˈrəʊbɪks/ | thể dục nhịp điệu | - | theducmon | *They do {aerobics} in the park. | Các bạn ấy tập thể dục nhịp điệu ở công viên. | chess, karate
table tennis | /ˈteɪbl ˌtenɪs/ | bóng bàn | - | tabletennis | *You need a small ball to play {table tennis}. | Chơi bóng bàn cần một quả bóng nhỏ. | chess, volleyball
volleyball | /ˈvɒlibɔːl/ | bóng chuyền | - | volleyball | *There are six players in a {volleyball} team. | Đội bóng chuyền có sáu người chơi. | chess, karate
chess | /tʃes/ | cờ vua | - | covua | *We sit and play {chess} at break time. | Giờ ra chơi chúng tớ ngồi chơi cờ vua. | volleyball, table tennis
cycling | /ˈsaɪklɪŋ/ | đua xe đạp, đạp xe | - | dauxe | *They like {cycling} at the weekend. | Họ thích đạp xe vào cuối tuần. | chess, karate
marathon | /ˈmærəθən/ | chạy ma-ra-tông | a | marathon | *She is running in a {marathon}. It's 42 kilometres long. | Cô ấy đang chạy ma-ra-tông, dài 42 cây số. | racket, champion
# do | Dụng cụ và nơi chơi
racket | /ˈrækɪt/ | cây vợt | a | vot | *You need a {racket} to play tennis. | Chơi quần vợt cần có vợt. | gym, boat
goggles | /ˈɡɒɡlz/ | kính bơi | s | kinhboi | *I wear {goggles} when I swim. | Tớ đeo kính bơi khi bơi. | sports shoes, rackets
sports shoes | /ˈspɔːts ʃuːz/ | giày thể thao | s | giay | *Put on your {sports shoes} before you run. | Đi giày thể thao trước khi chạy nhé. | goggles, rackets
gym | /dʒɪm/ | phòng tập thể dục | a | phongtap | *My uncle goes to the {gym} every morning. | Chú tớ đến phòng tập mỗi sáng. | racket, marathon
champion | /ˈtʃæmpiən/ | nhà vô địch | a | vodich | *He is number one. He is the {champion}! | Anh ấy về nhất. Anh ấy là nhà vô địch! | gym, racket
score a goal | /ˌskɔːr ə ˈɡəʊl/ | ghi bàn | - | sutbong | *Our team needs to {score a goal}. | Đội mình cần ghi một bàn. | play chess, do karate
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Our school has new sports {equipment}: balls, nets and rackets. | Trường tớ có dụng cụ thể thao mới: bóng, lưới và vợt. | career, competition | equipment = dụng cụ, thiết bị
Ten schools are in the swimming {competition}. | Mười trường tham gia cuộc thi bơi. | equipment, career | competition = cuộc thi
He is very {fit} because he exercises every day. | Anh ấy rất khỏe mạnh vì tập luyện mỗi ngày. | tired, lazy | fit = khỏe mạnh, cân đối
You won! {Congratulations}! | Bạn thắng rồi! Chúc mừng nhé! | Goodbye, Sorry | congratulations = chúc mừng
A football match {lasts} 90 minutes. | Một trận bóng đá kéo dài 90 phút. | takes place, scores | last = kéo dài
The match {takes} place on Sunday. | Trận đấu diễn ra vào Chủ nhật. | lasts, goes | take place = diễn ra
Pelé began his {career} in football at 15. | Pelé bắt đầu sự nghiệp bóng đá năm 15 tuổi. | equipment, racket | career = sự nghiệp
My sister is {sporty}. She plays three sports. | Chị tớ mê thể thao. Chị chơi ba môn. | shy, sandy | sporty = yêu thể thao
Six teams play in this {tournament}. | Sáu đội thi đấu ở giải này. | goggles, career | tournament = giải đấu
# Thì quá khứ đơn | Việc đã xong: động từ thêm ed; bất quy tắc: go → went, win → won; am / is → was, are → were
We {played} volleyball yesterday. | Hôm qua chúng tớ chơi bóng chuyền. | play, playing
She {went} to the gym last Sunday. | Chủ nhật trước bạn ấy đến phòng tập. | goes, goed
Our team {won} the match last week. | Tuần trước đội tớ thắng trận. | win, winned
I {was} at home last night. | Tối qua tớ ở nhà. | am, were
They {were} very tired after the marathon. | Họ rất mệt sau cuộc chạy ma-ra-tông. | was, are
He {didn't} score any goals. | Bạn ấy không ghi bàn nào. | doesn't, wasn't
{Did} you watch the match yesterday? | Hôm qua bạn có xem trận đấu không? | Do, Were
What {did} you do last weekend? | Cuối tuần trước bạn làm gì? | do, are
Did she {go} swimming? | Bạn ấy có đi bơi không? | went, goes | Sau did, động từ giữ nguyên.
# Câu mệnh lệnh | Động từ nguyên đứng đầu câu; cấm: Don't + động từ
{Put} on your goggles, please. | Đeo kính bơi vào nhé. | Puts, Putting
{Don't eat} before you swim. | Đừng ăn trước khi bơi. | Not eat, Don't eating
{Be} careful! | Cẩn thận nhé! | Is, Are`,
    Object.assign(cau("This sport is |Môn thể thao này là |karate=ka-ra-te|aerobics=thể dục nhịp điệu|table tennis=bóng bàn|volleyball=bóng chuyền|cycling=đạp xe"), { chess: { dung: "This game is chess.", dungvi: "Trò chơi này là cờ vua." }, "score a goal": { dung: "He can score a goal.", dungvi: "Bạn ấy có thể ghi bàn." }, champion: { dung: "He is a champion.", dungvi: "Bạn ấy là nhà vô địch." } }));

  U(9, `
# noi | Trong thành phố
tower | /ˈtaʊə/ | tòa tháp | a | thaplon | *You can see the whole city from this {tower}. | Từ tòa tháp này có thể nhìn thấy cả thành phố. | river bank, stall
palace | /ˈpæləs/ | cung điện | a | cungdien | *The king and queen live in a {palace}. | Vua và hoàng hậu sống trong cung điện. | stall, river bank
river bank | /ˈrɪvə bæŋk/ | bờ sông | a | bosong | *We sat on a chair on the {river bank}. | Chúng tớ ngồi trên ghế bên bờ sông. | palace, tower
floating market | /ˌfləʊtɪŋ ˈmɑːkɪt/ | chợ nổi | a | chonoi | *People sell fruit on boats at the {floating market}. | Mọi người bán trái cây trên thuyền ở chợ nổi. | palace, tower
stall | /stɔːl/ | quầy hàng, sạp hàng | a | quayhang | *She buys oranges from a {stall}. | Cô ấy mua cam ở sạp hàng. | palace, tower
street food | /ˈstriːt fuːd/ | đồ ăn đường phố | 0 | doanduongpho | *The {street food} in Bangkok is delicious. | Đồ ăn đường phố ở Bangkok rất ngon. | city map, helmet
beach | /biːtʃ/ | bãi biển | a | beach | *Bondi in Sydney is a famous {beach}. | Bondi ở Sydney là một bãi biển nổi tiếng. | palace, floating market
# dulich | Đồ của người đi du lịch
city map | /ˌsɪti ˈmæp/ | bản đồ thành phố | a | map | *We are lost. Let's look at the {city map}. | Mình bị lạc rồi. Xem bản đồ thành phố đi. | helmet, shell
helmet | /ˈhelmɪt/ | mũ bảo hiểm | a | helmet | *Wear a {helmet} when you ride a motorbike. | Đội mũ bảo hiểm khi đi xe máy. | postcard, shell
postcard | /ˈpəʊstkɑːd/ | bưu thiếp | a | buuthiep | *She sent me a {postcard} from Paris. | Bạn ấy gửi cho tớ một tấm bưu thiếp từ Paris. | helmet, shell
shell | /ʃel/ | vỏ sò, vỏ ốc | a | shell | *I found this {shell} on the beach. | Tớ nhặt được vỏ ốc này trên bãi biển. | helmet, postcard
rent a bike | /ˌrent ə ˈbaɪk/ | thuê xe đạp | - | thuexe | *You can {rent a bike} to go around the city. | Bạn có thể thuê xe đạp để đi quanh thành phố. | take a photo, buy a map
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Big Ben is a famous {landmark} in London. | Big Ben là công trình nổi tiếng ở Luân Đôn. | postcard, vacation | landmark = công trình, địa điểm nổi bật
The streets are {crowded} at rush hour. | Đường phố đông đúc vào giờ cao điểm. | empty, quiet | crowded = đông đúc
People here are friendly and {helpful}. | Người dân ở đây thân thiện và hay giúp đỡ. | crowded, rainy | helpful = hay giúp đỡ
We are on {vacation} in Singapore. | Chúng tớ đang đi nghỉ ở Singapore. | landmark, stall | vacation = kì nghỉ
The food was {delicious}. I ate a lot! | Đồ ăn ngon lắm. Tớ ăn rất nhiều! | crowded, noisy | delicious = ngon
A trip to a new city is always {exciting}. | Chuyến đi đến thành phố mới lúc nào cũng thú vị. | excited, boring | exciting = thú vị, hào hứng
# Tính từ sở hữu | my, your, his, her, its, our, their + danh từ
We love {our} city. | Chúng tớ yêu thành phố của mình. | ours, we
London is famous for {its} red buses. | Luân Đôn nổi tiếng với xe buýt màu đỏ. | it's, it
He is putting on {his} helmet. | Bạn ấy đang đội mũ bảo hiểm của mình. | him, he
They are showing us {their} photos. | Họ đang cho chúng tớ xem ảnh của họ. | they, theirs
Is this {your} postcard? | Đây có phải bưu thiếp của bạn không? | yours, you
She is writing to {her} parents. | Bạn ấy đang viết thư cho bố mẹ. | hers, she
# Đại từ sở hữu | mine, yours, his, hers, ours, theirs: đứng một mình, không có danh từ theo sau
This map isn't yours. It's {mine}. | Bản đồ này không phải của bạn. Nó là của tớ. | my, me
My city is big. {Yours} is small. | Thành phố của tớ lớn. Thành phố của bạn nhỏ. | Your, You
This is our bus. That one is {theirs}. | Đây là xe buýt của chúng tớ. Xe kia là của họ. | their, them
My bag is red. {Hers} is blue. | Túi của tớ màu đỏ. Túi của bạn ấy màu xanh. | Her, She
Your house is old and {ours} is new. | Nhà bạn cũ còn nhà chúng tớ mới. | our, us`,
    { "rent a bike": { dung: "You can rent a bike here.", dungvi: "Bạn có thể thuê xe đạp ở đây." } });

  U(10, `
# nha | Ngôi nhà tương lai
cottage | /ˈkɒtɪdʒ/ | nhà tranh, nhà nhỏ ở quê | a | nhatranh | *They live in a small {cottage} in the countryside. | Họ sống trong một ngôi nhà tranh nhỏ ở quê. | UFO, helicopter
UFO | /ˌjuː ef ˈəʊ/ | đĩa bay, vật thể bay lạ | - | dia-bay | *My future house looks like a {UFO}. | Ngôi nhà tương lai của tớ trông như đĩa bay. | cottage, washing machine
helicopter | /ˈhelɪkɒptə/ | trực thăng | a | helicopter | *He will go to work by {helicopter}. | Chú ấy sẽ đi làm bằng trực thăng. | cottage, ocean
solar energy | /ˌsəʊlər ˈenədʒi/ | năng lượng mặt trời | - | matroi | *This house gets power from {solar energy}. | Ngôi nhà này lấy điện từ năng lượng mặt trời. | the ocean, space
space | /speɪs/ | vũ trụ | - | vutru | *Our house will be in {space}, near the stars. | Nhà mình sẽ ở ngoài vũ trụ, gần các vì sao. | a cottage, the ocean
ocean | /ˈəʊʃn/ | đại dương | - | daiduong | *Whales live in the {ocean}. | Cá voi sống ở đại dương. | cottage, space
# do | Đồ dùng, thiết bị
washing machine | /ˈwɒʃɪŋ məˌʃiːn/ | máy giặt | a | maygiat | *Put the dirty clothes in the {washing machine}. | Cho quần áo bẩn vào máy giặt đi con. | electric cooker, smart TV
dishwasher | /ˈdɪʃwɒʃə/ | máy rửa bát | a | mayruabat | *We don't wash plates by hand. We have a {dishwasher}. | Nhà tớ không rửa đĩa bằng tay. Nhà tớ có máy rửa bát. | electric cooker, computer
electric cooker | /ɪˌlektrɪk ˈkʊkə/ | nồi cơm điện | - | noicom | *We cook rice in the {electric cooker}. | Chúng tớ nấu cơm bằng nồi cơm điện. | washing machine, computer
computer | /kəmˈpjuːtə/ | máy tính | a | computer | *I do my homework on the {computer}. | Tớ làm bài tập trên máy tính. | electric cooker, dishwasher
smartphone | /ˈsmɑːtfəʊn/ | điện thoại thông minh | a | dienthoai | *I can call and watch clips on my {smartphone}. | Tớ gọi điện và xem phim ngắn trên điện thoại thông minh. | washing machine, electric cooker
home robot | /ˈhəʊm ˌrəʊbɒt/ | người máy giúp việc | a | robotbep | *A {home robot} will cook dinner for us. | Người máy giúp việc sẽ nấu bữa tối cho nhà mình. | smartphone, washing machine
`, `
# Từ hay dùng | Từ không vẽ được thành hình
A washing machine is a useful {appliance}. | Máy giặt là một thiết bị gia dụng hữu ích. | location, space | appliance = thiết bị gia dụng
Robots will do the {housework} for us. | Người máy sẽ làm việc nhà cho chúng ta. | homework, ocean | housework = việc nhà
Our new house has a nice {location}, near the sea. | Nhà mới của tớ có vị trí đẹp, gần biển. | appliance, housework | location = vị trí
Can you {look after} my cat this weekend? | Cuối tuần này bạn trông mèo giúp tớ được không? | look at, look for | look after = chăm sóc, trông nom
What {type} of house will you live in? | Bạn sẽ sống trong loại nhà nào? | time, place | type = kiểu, loại
It's a {hi-tech} house with smart machines. | Đó là ngôi nhà công nghệ cao với máy móc thông minh. | narrow, old | hi-tech = công nghệ cao
I have a {wireless} TV. There are no wires. | Tớ có ti vi không dây, không cần dây nối. | super, broken | wireless = không dây
There is a garden {outside} the house. | Có một khu vườn bên ngoài ngôi nhà. | between, out | outside = bên ngoài
The robot will wash and {dry} the dishes. | Người máy sẽ rửa và lau khô bát đĩa. | eat, water | dry = làm khô
# Thì tương lai đơn | will + động từ nguyên; phủ định: won't
I {will live} in a big house by the sea. | Tớ sẽ sống trong ngôi nhà lớn bên biển. | will lives, living
We {won't have} a dishwasher next year. | Năm sau nhà tớ sẽ không có máy rửa bát. | won't has, don't will have
{Will} robots cook meals for us? | Người máy sẽ nấu ăn cho chúng ta chứ? | Are, Do
Where {will} your future house be? | Ngôi nhà tương lai của bạn sẽ ở đâu? | does, is
Will there be a pool? – Yes, there {will}. | Sẽ có bể bơi chứ? – Có. | is, does
My house {will be} on the moon in 2050. | Năm 2050 nhà tớ sẽ ở trên mặt trăng. | is be, will is
# Might | might + động từ nguyên = có thể, có lẽ (chưa chắc)
I'm not sure, but we {might} move to the city. | Tớ không chắc, nhưng nhà tớ có thể chuyển lên thành phố. | mights, are
We might {travel} to the moon one day. | Một ngày nào đó ta có thể du hành lên mặt trăng. | travels, to travel
Take an umbrella. It {might rain}. | Mang ô đi. Trời có thể mưa đấy. | might rains, might raining
We {might not} have paper books in the future. | Tương lai có thể chúng ta không còn sách giấy. | not might, don't might`,
    { UFO: { dung: "This is a UFO.", dungvi: "Đây là đĩa bay." }, "solar energy": { dung: "This house uses solar energy.", dungvi: "Ngôi nhà này dùng năng lượng mặt trời." }, space: { dung: "This is space.", dungvi: "Đây là vũ trụ." }, ocean: { dung: "This is the ocean.", dungvi: "Đây là đại dương." }, "electric cooker": { dung: "This is an electric cooker.", dungvi: "Đây là nồi cơm điện." } });

  U(11, `
# do | Đồ vật quanh ta
plastic bag | /ˌplæstɪk ˈbæɡ/ | túi ni lông | a | tuinhua | *Don't use a {plastic bag}. It is bad for the environment. | Đừng dùng túi ni lông, không tốt cho môi trường. | glass jar, recycling bin
reusable bag | /ˌriːˌjuːzəbl ˈbæɡ/ | túi dùng được nhiều lần | a | tuivai | *Mum takes a {reusable bag} to the market. | Mẹ mang túi dùng nhiều lần đi chợ. | glass jar, recycling bin
plastic bottles | /ˌplæstɪk ˈbɒtlz/ | chai nhựa | s | chainhua | *We can make pencil cases from old {plastic bottles}. | Chúng ta có thể làm hộp bút từ chai nhựa cũ. | old clothes, light bulbs
glass jar | /ˌɡlɑːs ˈdʒɑː/ | lọ thủy tinh | a | lothuytinh | *Keep the sweets in a {glass jar}. | Con đựng kẹo trong lọ thủy tinh nhé. | plastic bag, recycling bin
can | /kæn/ | lon, hộp thiếc | a | lonhop | *Put the empty {can} in the recycling bin. | Bỏ cái lon rỗng vào thùng tái chế. | plastic bag, glass jar
old clothes | /ˌəʊld ˈkləʊðz/ | quần áo cũ | s | quanaocu | *Give your {old clothes} to children in need. | Hãy tặng quần áo cũ cho trẻ em khó khăn. | plastic bottles, glass jars
rubbish | /ˈrʌbɪʃ/ | rác | 0 | dongrac | *There is too much {rubbish} on the street. | Trên phố có quá nhiều rác. | charity, noise
recycling bin | /ˌriːˈsaɪklɪŋ bɪn/ | thùng rác tái chế | a | thungtaiche | *Put paper and cans in the {recycling bin}. | Bỏ giấy và lon vào thùng tái chế. | plastic bag, glass jar
# viec | Việc làm và vấn đề môi trường
plant trees | /ˌplɑːnt ˈtriːz/ | trồng cây | - | trongcay | *We {plant trees} to make the air fresh. | Chúng tớ trồng cây để không khí trong lành. | pick up rubbish, turn off the lights
pick up rubbish | /ˌpɪk ʌp ˈrʌbɪʃ/ | nhặt rác | - | nhatrac | *We {pick up rubbish} in the park on Sundays. | Chủ nhật chúng tớ nhặt rác ở công viên. | plant trees, turn off the lights
turn off the lights | /ˌtɜːn ɒf ðə ˈlaɪts/ | tắt đèn | - | tatden | *Please {turn off the lights} when you leave the room. | Hãy tắt đèn khi ra khỏi phòng. | plant trees, pick up rubbish
give things to charity | /ˌɡɪv θɪŋz tə ˈtʃærəti/ | tặng đồ làm từ thiện | - | tuthien | *We {give things to charity} to help poor children. | Chúng tớ tặng đồ làm từ thiện để giúp trẻ em nghèo. | plant trees, turn off the lights
noise | /nɔɪz/ | tiếng ồn | 0 | tiengon | *Cars and motorbikes make a lot of {noise}. | Ô tô và xe máy gây nhiều tiếng ồn. | rubbish, charity
`, `
# Từ hay dùng | Từ không vẽ được thành hình
{Reduce} means using less of something. | Reduce nghĩa là dùng ít đi một thứ gì đó. | Reuse, Wrap | reduce = giảm bớt
{Reuse} means using something again. | Reuse nghĩa là dùng lại một thứ. | Reduce, Exchange | reuse = dùng lại
We {recycle} old paper to make new paper. | Chúng ta tái chế giấy cũ thành giấy mới. | wrap, plant | recycle = tái chế
Let's use a bike {instead of} a motorbike. | Hãy đi xe đạp thay vì xe máy. | because of, in front of | instead of = thay vì
We should protect the {environment}. | Chúng ta nên bảo vệ môi trường. | rubbish, noise | environment = môi trường
I want to {exchange} this book for your comic. | Tớ muốn đổi quyển sách này lấy truyện tranh của bạn. | recycle, plant | exchange = trao đổi
{Wrap} the gift in old newspaper. | Gói món quà bằng báo cũ. | Reduce, Turn | wrap = gói
Here is a {tip} to save water: take short showers. | Mẹo tiết kiệm nước đây: tắm vòi sen nhanh thôi. | noise, fair | tip = mẹo, lời khuyên
We help children who are in {need}. | Chúng tớ giúp trẻ em đang gặp khó khăn. | charity, tip | be in need = gặp khó khăn, cần giúp
Our class is doing a {survey} about going green. | Lớp tớ đang làm khảo sát về sống xanh. | container, bin | do a survey = làm khảo sát
# Mạo từ a, an, the | a / an: nhắc lần đầu, một thứ bất kì; the: thứ đã biết, thứ duy nhất
I have a cat. {The} cat is white. | Tớ có một con mèo. Con mèo đó màu trắng. | A, An
{The} Earth goes around the Sun. | Trái Đất quay quanh Mặt Trời. | A, An
She eats {an} apple every day. | Bạn ấy ăn một quả táo mỗi ngày. | a, some
He is {a} teacher at my school. | Thầy ấy là giáo viên trường tớ. | an, some
It takes {an} hour to walk there. | Đi bộ đến đó mất một tiếng. | a, two | hour đọc bắt đầu bằng nguyên âm nên dùng an.
# Câu điều kiện loại 1 | If + hiện tại đơn, … will + động từ nguyên
If we {plant} more trees, the air will be cleaner. | Nếu ta trồng thêm cây, không khí sẽ sạch hơn. | will plant, planted
If it rains, we {will stay} at home. | Nếu trời mưa, chúng tớ sẽ ở nhà. | stayed, will staying
If you {don't} hurry, you'll be late. | Nếu bạn không nhanh lên, bạn sẽ muộn. | won't, didn't
If she {recycles} paper, she will save trees. | Nếu bạn ấy tái chế giấy, bạn ấy sẽ cứu cây. | recycle, will recycle
{If} everyone uses less plastic, the sea will be cleaner. | Nếu mọi người dùng ít nhựa hơn, biển sẽ sạch hơn. | So, But`,
    cau("People here |Mọi người ở đây |plant trees=trồng cây|pick up rubbish=nhặt rác|turn off the lights=tắt đèn|give things to charity=tặng đồ làm từ thiện"));

  U(12, `
# lam | Người máy làm gì?
iron clothes | /ˌaɪən ˈkləʊðz/ | là (ủi) quần áo | - | rb-ui | *This robot can {iron clothes}. | Người máy này biết là quần áo. | guard the house, water plants
do the dishes | /ˌduː ðə ˈdɪʃɪz/ | rửa bát | - | rb-rua | *This robot can {do the dishes} after dinner. | Người máy này biết rửa bát sau bữa tối. | guard the house, water plants
do the washing | /ˌduː ðə ˈwɒʃɪŋ/ | giặt quần áo | - | rb-giat | *This robot can {do the washing}. Our clothes are clean now. | Người máy này biết giặt đồ. Quần áo sạch rồi. | water plants, pick fruit
put toys away | /ˌpʊt ˈtɔɪz əˌweɪ/ | cất đồ chơi | - | rb-docdo | *This robot can {put toys away} in the box. | Người máy này biết cất đồ chơi vào hộp. | water plants, pick fruit
repair a machine | /rɪˌpeər ə məˈʃiːn/ | sửa máy móc | - | rb-sua | *This robot can {repair a machine} when it is broken. | Người máy này biết sửa máy khi máy hỏng. | water plants, pick fruit
guard the house | /ˌɡɑːd ðə ˈhaʊs/ | canh gác nhà | - | rb-canh | *This robot can {guard the house} at night. | Người máy này biết canh nhà ban đêm. | iron clothes, pick fruit
water plants | /ˌwɔːtə ˈplɑːnts/ | tưới cây | - | rb-tuoi | *This robot can {water plants} in the garden. | Người máy này biết tưới cây trong vườn. | do the dishes, iron clothes
move heavy things | /ˌmuːv ˌhevi ˈθɪŋz/ | di chuyển đồ nặng | - | rb-nang | *This robot is strong. It can {move heavy things}. | Người máy này khỏe, nó biết di chuyển đồ nặng. | iron clothes, water plants
pick fruit | /ˌpɪk ˈfruːt/ | hái quả | - | rb-hai | *This robot can {pick fruit} from the tree. | Người máy này biết hái quả trên cây. | do the dishes, iron clothes
help sick people | /ˌhelp ˌsɪk ˈpiːpl/ | giúp người ốm | - | rb-bacsi | *Doctor robots can {help sick people}. | Người máy bác sĩ biết giúp người ốm. | pick fruit, water plants
# noi | Ngoài vũ trụ
planet | /ˈplænɪt/ | hành tinh | a | hanh-tinh | *Space robots can build houses on another {planet}. | Người máy vũ trụ có thể xây nhà trên hành tinh khác. | robot, toy
space station | /ˈspeɪs ˌsteɪʃn/ | trạm vũ trụ | a | tramvutru | *The robot works on a {space station} near the Earth. | Người máy làm việc ở trạm vũ trụ gần Trái Đất. | robot, toy
robot | /ˈrəʊbɒt/ | người máy | a | robot | *This {robot} can speak and move. | Người máy này biết nói và di chuyển. | planet, space station
`, `
# Từ hay dùng | Từ không vẽ được thành hình
What is the robot's {age}? – It's two years old. | Tuổi của người máy là bao nhiêu? – Hai tuổi. | weight, price | age = tuổi
Its {height} is 1.5 metres. | Chiều cao của nó là 1,5 mét. | weight, price | height = chiều cao
Its {weight} is 50 kilos. | Cân nặng của nó là 50 ki-lô. | height, age | weight = cân nặng
Its {price} is 2,000 dollars. It's expensive! | Giá của nó là 2.000 đô la. Đắt quá! | height, age | price = giá tiền
The TV is {broken}. We can't watch it. | Ti vi hỏng rồi, không xem được. | useful, strong | broken = bị hỏng
Home robots are {useful}. They do a lot of housework. | Người máy giúp việc rất hữu ích, làm nhiều việc nhà. | broken, sandy | useful = hữu ích
Robots can't understand our {feelings}. | Người máy không hiểu được cảm xúc của chúng ta. | prices, planets | feelings = cảm xúc
This cheap robot is a good {choice} for you. | Người máy giá rẻ này là lựa chọn tốt cho bạn. | feeling, height | choice = sự lựa chọn
# So sánh nhất: tính từ ngắn | the + tính từ thêm est
This robot is {the strongest} of the three. | Người máy này khỏe nhất trong ba con. | stronger, the stronger
Mount Everest is the {highest} mountain in the world. | Everest là ngọn núi cao nhất thế giới. | higher, most high
Which robot is the {heaviest}? | Người máy nào nặng nhất? | heavyest, heavier | Tính từ kết thúc bằng y: đổi y thành i rồi thêm est.
That is the {biggest} robot in the shop. | Đó là người máy to nhất cửa hàng. | bigest, bigger | big: gấp đôi g rồi thêm est.
She is {the} youngest in her family. | Bạn ấy nhỏ tuổi nhất nhà. | a, more
# So sánh nhất đặc biệt | good → the best, bad → the worst
This is the {best} robot for housework. | Đây là người máy tốt nhất để làm việc nhà. | goodest, better
It was the {worst} day of my life! | Đó là ngày tệ nhất đời tớ! | baddest, worse
# So sánh hơn hay nhất? | hai vật: hơn + than; từ ba vật trở lên: the + nhất
Robot A is {faster} than Robot B. | Người máy A nhanh hơn người máy B. | fastest, the fastest
Vy is the {tallest} in our class. | Vy cao nhất lớp tớ. | taller, tall
# Can | can + động từ nguyên = biết, có thể; không thêm s
Robots {can} do many things today. | Ngày nay người máy làm được nhiều việc. | cans, are
Home robots can {make} coffee. | Người máy giúp việc biết pha cà phê. | makes, making`,
    cau("This robot can |Người máy này biết |iron clothes=là quần áo|do the dishes=rửa bát|do the washing=giặt quần áo|put toys away=cất đồ chơi|repair a machine=sửa máy móc|guard the house=canh nhà|water plants=tưới cây|move heavy things=di chuyển đồ nặng|pick fruit=hái quả|help sick people=giúp người ốm"));

  boUnit("tieng-anh-6", { so: 10, xepMax: 10, be: true, on: 3 });
})();

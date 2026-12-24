/* Nội dung Tiếng Anh 10, Unit 1–10 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (2 unit một bài ôn). */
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
  var LAN = [["breadwinner", "homemaker"], ["washing-up", "cooking", "doing the laundry", "homemaker"], ["cleaning the house", "putting out the rubbish"], ["organic vegetables", "groceries"], ["global warming", "solar energy"], ["picking up litter", "recycling bins"], ["household appliances", "saving electricity"],
    ["musical instruments", "trumpet", "moon-shaped lute", "bamboo clappers"], ["concert", "singer", "live show", "audience"], ["single", "download", "musical instruments"], ["upload", "download"], ["talent show", "concert"], ["talent show", "judge"],
    ["volunteer", "teaching in remote areas", "delivering aid"], ["donation box", "raising money"], ["orphanage", "remote area"], ["remote area", "teaching in remote areas"], ["donating books", "donating clothes"],
    ["hardware", "laptop", "processor", "storage space"], ["app", "smartphone", "charging the phone"], ["laboratory", "experiment"], ["robot", "AI"], ["surgeon", "operation"], ["patient", "operation", "nurse"], ["kindergarten teacher", "shop assistant"], ["pilot", "parachutist"],
    ["trade", "economic growth", "investment"], ["online learning", "face-to-face class", "digital devices", "making videos"], ["teamwork", "discussion", "giving a presentation", "face-to-face class"], ["schedule", "flow chart"], ["voice recorder", "digital devices"], ["meeting", "agreement"],
    ["rhino", "endangered animals", "panda"], ["wildlife trade", "endangered animals"], ["drought", "heatwave"], ["flood", "water pollution", "ice melting"], ["forest fire", "deforestation"], ["brochure", "map"], ["birdwatching", "tour guide", "trail", "hunting"], ["weaving", "handmade crafts", "souvenir"], ["ecotourism", "trail", "birdwatching"], ["crowd", "folk dance", "tour guide"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-10");
  };

  U(1, `
# nguoi | Vai trò trong gia đình
breadwinner | /ˈbredwɪnə/ | trụ cột kinh tế trong nhà | a | truotcot | *My dad earns the money. He's the {breadwinner}. | Bố tớ kiếm tiền, bố là trụ cột kinh tế. | grocery, routine
homemaker | /ˈhəʊmmeɪkə/ | người nội trợ | a | noitro | *My mum is a {homemaker}. She looks after the house and the family. | Mẹ tớ là nội trợ, chăm lo nhà cửa và gia đình. | grocery, routine
# viec | Việc nhà
doing the laundry | /ˌduːɪŋ ðə ˈlɔːndri/ | giặt giũ | - | giatdo | *He is {doing the laundry}. All his shirts are dirty. | Anh ấy đang giặt đồ. Áo của anh bẩn hết rồi. | cleaning windows, setting the table
washing-up | /ˌwɒʃɪŋ ˈʌp/ | việc rửa bát | - | washdishes | *After dinner, I do the {washing-up}. There are lots of dirty plates. | Ăn tối xong tớ rửa bát, có nhiều đĩa bẩn lắm. | gardening, breakfast
cooking | /ˈkʊkɪŋ/ | việc nấu ăn | - | nauan | *Dad does the {cooking}. His soup is great. | Bố nấu ăn. Món canh của bố rất ngon. | gardening, rubbish
putting out the rubbish | /ˌpʊtɪŋ aʊt ðə ˈrʌbɪʃ/ | đổ rác | - | dorac | *The bin is full. Who is {putting out the rubbish} today? | Thùng rác đầy rồi. Hôm nay ai đổ rác? | doing the laundry, cooking
cleaning the house | /ˌkliːnɪŋ ðə ˈhaʊs/ | dọn nhà | - | quetnha | *They are {cleaning the house} with a broom and a mop. | Họ đang dọn nhà bằng chổi và cây lau. | cooking, doing the laundry
heavy lifting | /ˌhevi ˈlɪftɪŋ/ | việc mang vác nặng | - | khuanvac | *My brother is strong, so he does the {heavy lifting}. | Anh tớ khỏe nên làm việc mang vác nặng. | cooking, washing-up
groceries | /ˈɡrəʊsəriz/ | thực phẩm, đồ tạp hóa | s | thucpham | *We need to buy {groceries}: milk, carrots and rice. | Nhà mình cần mua thực phẩm: sữa, cà rốt và gạo. | routines, bonds
# tinhcam | Gắn bó
cheering someone up | /ˌtʃɪərɪŋ ˌsʌmwʌn ˈʌp/ | làm ai vui lên | - | dongvien | *She is good at {cheering someone up} when they are sad. | Bạn ấy rất giỏi làm người khác vui lên khi họ buồn. | putting out the rubbish, doing the laundry
family bonds | /ˈfæməli bɒndz/ | tình cảm gắn bó gia đình | s | ganket | *Eating together makes {family bonds} stronger. | Ăn cùng nhau làm tình cảm gia đình bền chặt hơn. | groceries, rubbish bins
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Doing housework teaches children {responsibility}. | Làm việc nhà dạy trẻ tính trách nhiệm. | rubbish, laundry | responsibility = trách nhiệm
We say "thank you" to show our {gratitude}. | Ta nói "cảm ơn" để thể hiện lòng biết ơn. | routine, damage | gratitude = lòng biết ơn
Dinner at 7 p.m. is part of our family {routine}. | Ăn tối lúc 7 giờ là nếp sinh hoạt của nhà tớ. | benefit, damage | routine = nếp sinh hoạt hằng ngày
A {truthful} person never tells lies. | Người trung thực không bao giờ nói dối. | rude, heavy | truthful = trung thực
Doing chores together {strengthens} family bonds. | Cùng làm việc nhà giúp thắt chặt tình cảm gia đình. | damages, weakens | strengthen = làm mạnh thêm
Children should have good table {manners}. | Trẻ em nên có phép lịch sự trên bàn ăn. | benefits, bonds | manners = phép lịch sự
One {benefit} of cooking at home is saving money. | Một lợi ích của việc nấu ở nhà là tiết kiệm tiền. | damage, manner | benefit = lợi ích
# Hiện tại đơn hay hiện tại tiếp diễn? | Đơn: thói quen, sự thật (usually, every day…). Tiếp diễn: đang xảy ra (now, at the moment…)
My mum usually {does} the cooking. | Mẹ tớ thường nấu ăn. | is doing, do
Dad {is doing} the laundry at the moment. | Lúc này bố đang giặt đồ. | does, do
We {have} dinner together every day. | Ngày nào nhà tớ cũng ăn tối cùng nhau. | are having, has
Be quiet! The baby {is sleeping}. | Trật tự nào! Em bé đang ngủ. | sleeps, sleep
She can't answer the phone. She {is washing} the dishes. | Cô ấy không nghe máy được, cô ấy đang rửa bát. | washes, wash
How often {do} you clean your room? | Bao lâu bạn dọn phòng một lần? | are, does
Look! Tom {is putting out} the rubbish. | Nhìn kìa! Tom đang đi đổ rác. | puts out, put out
# Động từ chỉ trạng thái | know, like, want, need, believe… thường không dùng thì tiếp diễn
I {need} some help with the housework now. | Bây giờ tớ cần người giúp việc nhà. | am needing, needs
She {knows} how to use the washing machine. | Bạn ấy biết dùng máy giặt. | is knowing, know`,
    cau("He is |Anh ấy đang |doing the laundry=giặt giũ|putting out the rubbish=đổ rác", "They are doing the |Họ đang làm |washing-up=việc rửa bát|cooking=việc nấu ăn|heavy lifting=việc mang vác nặng", "This person is |Người này đang |cleaning the house=dọn nhà|cheering someone up=làm người khác vui lên"));

  U(2, `
# loisong | Sống xanh
public transport | /ˌpʌblɪk ˈtrænspɔːt/ | phương tiện công cộng | 0 | xebuyt | *Use {public transport} like buses, not your own car. | Hãy dùng phương tiện công cộng như xe buýt thay cho ô tô riêng. | chemicals, litter
refillable bottle | /ˌriːˌfɪləbl ˈbɒtl/ | bình nước dùng lại được | a | binhnuoc | *I bring a {refillable bottle} and fill it at school. | Tớ mang bình nước dùng lại và lấy nước ở trường. | plastic bag, chemical
organic vegetables | /ɔːˌɡænɪk ˈvedʒtəblz/ | rau hữu cơ | - | rauhuuco | *{Organic vegetables} grow without chemicals. | Rau hữu cơ được trồng không dùng hóa chất. | Emissions, Appliances
solar energy | /ˌsəʊlər ˈenədʒi/ | năng lượng mặt trời | - | tamnangluong | *These panels turn sunlight into {solar energy}. | Các tấm này biến ánh nắng thành năng lượng mặt trời. | coal, litter
planting trees | /ˌplɑːntɪŋ ˈtriːz/ | trồng cây | - | trongcay | *{Planting trees} makes the air cleaner. | Trồng cây làm không khí sạch hơn. | Burning rubbish, Wasting water
picking up litter | /ˌpɪkɪŋ ʌp ˈlɪtə/ | nhặt rác | - | thugomchai | *They are {picking up litter} on the beach. | Họ đang nhặt rác trên bãi biển. | saving electricity, wasting energy
saving electricity | /ˌseɪvɪŋ ɪˌlekˈtrɪsəti/ | tiết kiệm điện | - | tatden | *Turning off the lights means {saving electricity}. | Tắt đèn là tiết kiệm điện. | picking up litter, planting trees
recycling bins | /ˌriːˈsaɪklɪŋ bɪnz/ | thùng rác tái chế | s | thungtaiche | *Put paper and cans in the {recycling bins}. | Bỏ giấy và lon vào thùng rác tái chế. | solar panels, appliances
# vande | Vấn đề môi trường
household appliances | /ˌhaʊshəʊld əˈplaɪənsɪz/ | đồ điện gia dụng | s | dodien | *Fridges and TVs are {household appliances}. | Tủ lạnh và ti vi là đồ điện gia dụng. | chemicals, emissions
chemicals | /ˈkemɪklz/ | hóa chất | s | hoachat | *Factories must not put {chemicals} into rivers. | Nhà máy không được xả hóa chất ra sông. | trees, refillable bottles
emissions | /ɪˈmɪʃnz/ | khí thải | s | onhiem | *{Emissions} from cars and factories pollute the air. | Khí thải từ ô tô và nhà máy làm ô nhiễm không khí. | Vegetables, Resources
carbon footprint | /ˌkɑːbən ˈfʊtprɪnt/ | dấu chân các-bon | a | vetchancarbon | *Cycling helps you reduce your {carbon footprint}. | Đi xe đạp giúp giảm dấu chân các-bon của bạn. | refillable bottle, organic food
global warming | /ˌɡləʊbl ˈwɔːmɪŋ/ | sự nóng lên toàn cầu | 0 | traidatnong | *Because of {global warming}, the Earth is getting hotter. | Vì sự nóng lên toàn cầu, Trái Đất đang nóng dần. | public transport, recycling
`, `
# Từ hay dùng | Từ không vẽ được thành hình
These bags are {eco-friendly}. They don't harm nature. | Những túi này thân thiện với môi trường, không hại thiên nhiên. | electrical, harmful | eco-friendly = thân thiện với môi trường
The club wants to raise {awareness} of plastic waste. | Câu lạc bộ muốn nâng cao nhận thức về rác nhựa. | appliances, bottles | awareness = nhận thức
We should {adopt} a green lifestyle. | Ta nên theo lối sống xanh. | litter, estimate | adopt = theo, áp dụng
Water is a precious natural {resource}. | Nước là tài nguyên thiên nhiên quý giá. | emission, issue | resource = tài nguyên
{Sustainable} development protects the future. | Phát triển bền vững bảo vệ tương lai. | Harmful, Electrical | sustainable = bền vững
Our teachers {encourage} us to recycle. | Thầy cô khuyến khích chúng tớ tái chế. | estimate, litter | encourage = khuyến khích
# Will hay be going to? | will: quyết định ngay lúc nói, dự đoán theo ý kiến; be going to: kế hoạch đã định, dự đoán có dấu hiệu
We have a plan. We {are going to plant} 100 trees next week. | Có kế hoạch rồi: tuần sau chúng tớ sẽ trồng 100 cây. | plant, will planting
The bin is full. – OK, I {will empty} it. | Thùng rác đầy rồi. – Ừ, để tớ đổ. | am emptying, empty
Look at those black clouds! It {is going to rain}. | Nhìn mây đen kìa! Trời sắp mưa. | rains, is raining
I think people {will use} more solar energy in the future. | Tớ nghĩ tương lai mọi người sẽ dùng nhiều điện mặt trời hơn. | use, are using
{Are} you going to join the Green Club? | Bạn định tham gia câu lạc bộ Xanh à? | Will, Do
# Câu bị động | be + V3: chủ ngữ nhận hành động
The streets {are cleaned} every morning. | Đường phố được quét dọn mỗi sáng. | clean, are cleaning
A lot of trees {were planted} last year. | Năm ngoái nhiều cây được trồng. | planted, are planted
The rubbish {is being collected} now. | Rác đang được thu gom. | is collecting, collected
A new park will {be built} here. | Một công viên mới sẽ được xây ở đây. | build, built
Plastic bags {should not be used}. | Không nên dùng túi ni lông. | should not use, should not used`,
    Object.assign(cau("This green action is |Việc làm xanh này là |planting trees=trồng cây|picking up litter=nhặt rác|saving electricity=tiết kiệm điện"), { "organic vegetables": { dung: "These are organic vegetables.", dungvi: "Đây là rau hữu cơ." }, "solar energy": { dung: "This house uses solar energy.", dungvi: "Ngôi nhà này dùng năng lượng mặt trời." } }));

  U(3, `
# nhaccu | Nhạc cụ
moon-shaped lute | /ˌmuːn ʃeɪpt ˈluːt/ | đàn nguyệt | a | dannguyet | *The {moon-shaped lute} has two strings and a round body. | Đàn nguyệt có hai dây và thân tròn. | judge, single
bamboo clappers | /ˌbæmˌbuː ˈklæpəz/ | phách tre | s | phach | *In ca tru, the singer plays the {bamboo clappers}. | Trong ca trù, ca nương gõ phách. | trumpets, singles
trumpet | /ˈtrʌmpɪt/ | kèn trôm-pét | a | ken | *Blow into the {trumpet} to make a sound. | Thổi vào kèn trôm-pét để ra tiếng. | drum, lute
musical instruments | /ˌmjuːzɪkl ˈɪnstrəmənts/ | nhạc cụ | s | nhaccu | *Guitars, drums and violins are {musical instruments}. | Đàn ghi-ta, trống và vi-ô-lông là nhạc cụ. | participants, judges
# bieudien | Biểu diễn
concert | /ˈkɒnsət/ | buổi hòa nhạc | a | hoanhac | *The band will play ten songs at the {concert}. | Ban nhạc sẽ chơi mười bài ở buổi hòa nhạc. | trumpet, judge
talent show | /ˈtælənt ʃəʊ/ | cuộc thi tài năng | a | tv-tainang | *She sang on a TV {talent show} and won first prize. | Bạn ấy hát ở cuộc thi tài năng trên ti vi và được giải nhất. | trumpet, single
judge | /dʒʌdʒ/ | giám khảo | - | giamkhao | *Each {judge} gave her nine points. | Mỗi giám khảo cho bạn ấy chín điểm. | trumpet, single
audience | /ˈɔːdiəns/ | khán giả | - | khangia | *The {audience} clapped loudly after the song. | Khán giả vỗ tay vang sau bài hát. | stage, trumpet
decorations | /ˌdekəˈreɪʃnz/ | đồ trang trí | s | trangtri | *They put {decorations} like balloons on the stage. | Họ treo đồ trang trí như bóng bay trên sân khấu. | judges, trumpets
# mang | Âm nhạc và mạng
single | /ˈsɪŋɡl/ | đĩa đơn, bài hát phát hành riêng | a | nghediacd | *The singer's new {single} has only one song. | Đĩa đơn mới của ca sĩ chỉ có một bài. | judge, trumpet
upload | /ˌʌpˈləʊd/ | tải lên | - | taivideo | *I want to {upload} my music video to the Internet. | Tớ muốn tải video nhạc của mình lên mạng. | delay, eliminate
download | /ˌdaʊnˈləʊd/ | tải về | - | taixuong | *You can {download} this song to your phone. | Bạn có thể tải bài hát này về điện thoại. | eliminate, decorate
live show | /ˈlaɪv ʃəʊ/ | chương trình phát trực tiếp | a | tructiep | *It's a {live show}. We are watching it as it happens. | Đây là chương trình trực tiếp, ta xem đúng lúc nó diễn ra. | single, trumpet
social media | /ˌsəʊʃl ˈmiːdiə/ | mạng xã hội | 0 | mxh | *Fans share her photos on {social media}. | Người hâm mộ chia sẻ ảnh cô ấy trên mạng xã hội. | bamboo clappers, decorations
`, `
# Từ hay dùng | Từ không vẽ được thành hình
He is a {talented} musician. He plays five instruments. | Anh ấy là nhạc sĩ tài năng, chơi năm nhạc cụ. | delayed, boring | talented = tài năng
The {participants} in the competition are students. | Những người tham gia cuộc thi là học sinh. | locations, comments | participant = người tham gia
Two singers were {eliminated} last week, so eight are left. | Tuần trước hai ca sĩ bị loại nên còn tám người. | uploaded, judged | eliminate = loại
The show was {delayed} for an hour because of the rain. | Buổi diễn bị hoãn một tiếng vì mưa. | downloaded, talented | delay = hoãn
Her {performance} on stage was wonderful. | Màn biểu diễn của bạn ấy trên sân khấu thật tuyệt. | location, delay | performance = màn biểu diễn
The {location} of the concert is My Dinh Stadium. | Địa điểm buổi hòa nhạc là sân Mỹ Đình. | performance, single | location = địa điểm
# Câu ghép | Hai mệnh đề nối bằng and, but, or, so (trước đó có dấu phẩy)
I love pop music, {but} my sister prefers jazz. | Tớ thích nhạc pop, nhưng chị tớ thích jazz hơn. | so, or
It rained heavily, {so} the show was cancelled. | Trời mưa to nên buổi diễn bị hủy. | but, or
You can buy a ticket online, {or} you can get one at the gate. | Bạn có thể mua vé trên mạng, hoặc mua ở cổng. | so, but
She sings well, {and} she can also play the piano. | Bạn ấy hát hay và còn chơi được pi-a-nô. | or, so
# To V hay V nguyên thể? | to V: want, decide, hope, ask someone…; V nguyên thể: sau make, let, help, và động từ khuyết thiếu
They decided {to hold} a concert for charity. | Họ quyết định tổ chức hòa nhạc từ thiện. | hold, holding
The song made me {cry}. | Bài hát làm tớ khóc. | to cry, crying
My parents let me {go} to the concert. | Bố mẹ cho tớ đi xem hòa nhạc. | to go, going
She hopes {to become} a famous singer. | Bạn ấy mong trở thành ca sĩ nổi tiếng. | become, becoming
The teacher asked us {to sing} louder. | Cô bảo chúng tớ hát to hơn. | sing, singing
We must {arrive} before 7 p.m. | Chúng ta phải đến trước 7 giờ tối. | to arrive, arriving`,
    { judge: { dung: "These people judge the show.", dungvi: "Những người này chấm điểm chương trình." }, audience: { dung: "This is the audience.", dungvi: "Đây là khán giả." }, upload: { dung: "You can upload your video here.", dungvi: "Bạn có thể tải video lên ở đây." }, download: { dung: "You can download the song here.", dungvi: "Bạn có thể tải bài hát về ở đây." } });

  U(4, `
# viec | Việc làm vì cộng đồng
volunteer | /ˌvɒlənˈtɪə/ | tình nguyện viên | a | tinhnguyen | *A {volunteer} works without getting paid. | Tình nguyện viên làm việc không nhận lương. | orphanage, donation
donating clothes | /dəʊˌneɪtɪŋ ˈkləʊðz/ | quyên góp quần áo | - | tangquanao | *He is {donating clothes} to keep poor children warm. | Bạn ấy quyên góp quần áo để trẻ em nghèo được ấm. | reading notices, raising plants
donating books | /dəʊˌneɪtɪŋ ˈbʊks/ | quyên góp sách | - | tangsach | *We are {donating books} to a village library. | Chúng tớ đang quyên góp sách cho thư viện của làng. | giving blood, cleaning the park
donating blood | /dəʊˌneɪtɪŋ ˈblʌd/ | hiến máu | - | hienmau | *{Donating blood} at the hospital saves lives. | Hiến máu ở bệnh viện cứu được nhiều người. | Donating books, Planting trees
teaching in remote areas | /ˌtiːtʃɪŋ ɪn rɪˌməʊt ˈeəriəz/ | dạy học ở vùng xa | - | daychuvungcao | *She spent the summer {teaching in remote areas}. The children learned to read. | Bạn ấy dành mùa hè dạy học ở vùng xa. Bọn trẻ đã biết đọc. | donating blood, watching TV
delivering aid | /dɪˌlɪvərɪŋ ˈeɪd/ | chuyển hàng cứu trợ | - | cuutro | *They are {delivering aid} to flood victims by boat. | Họ chuyển hàng cứu trợ cho bà con vùng lũ bằng thuyền. | donating blood, teaching English
raising money | /ˌreɪzɪŋ ˈmʌni/ | gây quỹ | - | gayquy | *We are {raising money} for charity by selling cakes. | Chúng tớ gây quỹ từ thiện bằng cách bán bánh. | losing money, delivering aid
cleaning up the park | /ˌkliːnɪŋ ʌp ðə ˈpɑːk/ | dọn sạch công viên | - | thugomchai | *They are {cleaning up the park}. They have three bags of rubbish. | Họ đang dọn công viên, đã được ba túi rác. | donating blood, raising money
# noi | Nơi chốn và đồ vật
orphanage | /ˈɔːfənɪdʒ/ | trại trẻ mồ côi | - | trembcoi | *Children without parents live in the {orphanage}. | Trẻ không còn cha mẹ sống ở trại trẻ mồ côi. | donation, volunteer
remote area | /rɪˌməʊt ˈeəriə/ | vùng sâu vùng xa | a | vungsauxa | *It takes six hours to walk to this {remote area}. | Đi bộ mất sáu tiếng mới tới vùng xa này. | donation box, notice
donation box | /dəʊˈneɪʃn bɒks/ | hộp quyên góp | a | hopquyengop | *Please put your money in the {donation box}. | Xin bỏ tiền vào hộp quyên góp. | remote area, orphanage
notice | /ˈnəʊtɪs/ | thông báo | a | thongbaobang | *Read the {notice} on the board about the volunteer job. | Hãy đọc thông báo trên bảng về việc tình nguyện. | volunteer, donation
community centre | /kəˈmjuːnəti ˌsentə/ | nhà văn hóa, trung tâm cộng đồng | a | nhavanhoa | *There are free English classes at the {community centre}. | Ở nhà văn hóa có lớp tiếng Anh miễn phí. | donation box, volunteer
`, `
# Từ hay dùng | Từ không vẽ được thành hình
She is a {generous} person. She often gives to charity. | Cô ấy rất hào phóng, hay làm từ thiện. | confused, remote | generous = hào phóng
Volunteering {boosts} your confidence. | Làm tình nguyện giúp bạn thêm tự tin. | confuses, donates | boost = thúc đẩy, làm tăng
Many students {participate} in community service. | Nhiều học sinh tham gia phục vụ cộng đồng. | deliver, donate | participate in = tham gia
I got {involved} in volunteering last year. | Tớ bắt đầu làm tình nguyện từ năm ngoái. | confused, various | get involved in = tham gia vào
We learned {practical} skills like first aid. | Chúng tớ học kĩ năng thực tế như sơ cứu. | cheerful, remote | practical = thực tế, thiết thực
The club offers {various} activities, from sports to art. | Câu lạc bộ có nhiều hoạt động đa dạng, từ thể thao đến mĩ thuật. | generous, confused | various = đa dạng
The instructions were unclear, so I was {confused}. | Hướng dẫn không rõ nên tớ bối rối. | generous, cheerful | confused = bối rối
# Quá khứ đơn và quá khứ tiếp diễn với when, while | Việc dài đang diễn ra: was / were + V-ing; việc ngắn xen vào: quá khứ đơn
I was reading a notice when my friend {called} me. | Tớ đang đọc thông báo thì bạn gọi. | was calling, calls
While we {were cleaning} the park, it started to rain. | Khi chúng tớ đang dọn công viên thì trời mưa. | cleaned, are cleaning
They {were delivering} aid when the boat broke down. | Họ đang chuyển hàng cứu trợ thì thuyền hỏng. | delivered, are delivering
When I {arrived}, everyone was sorting the books. | Khi tớ đến, mọi người đang phân loại sách. | was arriving, arrive
While Lan was teaching, Nam {was playing} with the children. | Khi Lan dạy học, Nam chơi với bọn trẻ. | is playing, plays
We were walking home {when} we saw an old lady with heavy bags. | Đang đi về thì chúng tớ thấy một bà cụ xách túi nặng. | while, during
{While} he was working at the orphanage, he met his best friend. | Trong khi làm việc ở trại trẻ, anh ấy gặp người bạn thân nhất. | During, Until
What {were you doing} when I phoned? | Lúc tớ gọi bạn đang làm gì? | did you do, are you doing`,
    Object.assign(cau("They are |Họ đang |donating clothes=quyên góp quần áo|donating books=quyên góp sách|delivering aid=chuyển hàng cứu trợ|raising money=gây quỹ|cleaning up the park=dọn sạch công viên", "This person is |Người này đang |donating blood=hiến máu|teaching in remote areas=dạy học ở vùng xa"), { volunteer: { dung: "Each person here is a volunteer.", dungvi: "Mỗi người ở đây là một tình nguyện viên." }, orphanage: { dung: "This is an orphanage.", dungvi: "Đây là trại trẻ mồ côi." } }));

  U(5, `
# phatminh | Phát minh
3D printing | /ˌθriː ˌdiː ˈprɪntɪŋ/ | công nghệ in 3D | 0 | mayin3d | *With {3D printing}, you can make a real toy at home. | Với in 3D, bạn có thể làm đồ chơi thật tại nhà. | storage space, eyesight
AI | /ˌeɪ ˈaɪ/ | trí tuệ nhân tạo | 0 | trituenhantao | *{AI} lets computers learn and answer questions. | Trí tuệ nhân tạo giúp máy tính học và trả lời câu hỏi. | Stain, Button
driverless car | /ˌdraɪvələs ˈkɑː/ | xe tự lái | a | xetulai | *Nobody is driving this {driverless car}. | Không ai lái chiếc xe tự lái này. | laboratory, processor
e-reader | /ˈiː ˌriːdə/ | máy đọc sách điện tử | - | mayanhdocsach | *She keeps 300 books on her {e-reader}. | Bạn ấy có 300 cuốn sách trong máy đọc sách. | driverless car, button
robot | /ˈrəʊbɒt/ | rô-bốt | a | robot | *This {robot} can walk, talk and carry boxes. | Rô-bốt này đi, nói và bê hộp được. | button, processor
light bulb | /ˈlaɪt bʌlb/ | bóng đèn điện | a | bongden | *The {light bulb} changed our nights. | Bóng đèn điện đã thay đổi buổi tối của chúng ta. | laboratory, stain
# maytinh | Máy tính, điện thoại
laptop | /ˈlæptɒp/ | máy tính xách tay | a | laptop | *I carry my {laptop} to school in my bag. | Tớ mang máy tính xách tay đi học trong cặp. | driverless car, laboratory
smartphone | /ˈsmɑːtfəʊn/ | điện thoại thông minh | a | dienthoaimoi | *Use your {smartphone} to call or take photos. | Dùng điện thoại thông minh để gọi hoặc chụp ảnh. | processor, laboratory
hardware | /ˈhɑːdweə/ | phần cứng | 0 | phancung | *Keyboards and screens are {hardware}, not software. | Bàn phím và màn hình là phần cứng, không phải phần mềm. | stain, invention
processor | /ˈprəʊsesə/ | bộ xử lí | a | chip | *The {processor} is the "brain" of a computer. | Bộ xử lí là "bộ não" của máy tính. | button, stain
storage space | /ˈstɔːrɪdʒ speɪs/ | dung lượng lưu trữ | - | bonho | *I can't save more photos. There's no {storage space} left. | Tớ không lưu thêm ảnh được, hết dung lượng rồi. | laboratory, invention
button | /ˈbʌtn/ | nút bấm | a | nutbam | *Press the red {button} to start the machine. | Bấm nút đỏ để khởi động máy. | processor, laboratory
charging the phone | /ˌtʃɑːdʒɪŋ ðə ˈfəʊn/ | sạc điện thoại | - | sacdien | *I'm {charging the phone} because the battery is empty. | Tớ đang sạc điện thoại vì hết pin. | driving the car, doing an experiment
# phong | Phòng thí nghiệm
laboratory | /ləˈbɒrətri/ | phòng thí nghiệm | a | phongthinghiem | *Scientists work in a {laboratory}. | Các nhà khoa học làm việc trong phòng thí nghiệm. | button, driverless car
doing an experiment | /ˌduːɪŋ ən ɪkˈsperɪmənt/ | làm thí nghiệm | - | thinghiem | *He is {doing an experiment} with two chemicals. | Anh ấy đang làm thí nghiệm với hai hóa chất. | charging the phone, storing photos
`, `
# Từ hay dùng | Từ không vẽ được thành hình
You need to {install} this app before using it. | Bạn cần cài ứng dụng này trước khi dùng. | invent, stain | install = cài đặt
The telephone was a great {invention}. | Điện thoại là một phát minh vĩ đại. | stain, application | invention = phát minh
Mobile phones help us {communicate} with people far away. | Điện thoại giúp ta liên lạc với người ở xa. | install, store | communicate = giao tiếp, liên lạc
This game isn't {suitable} for young children. | Trò chơi này không phù hợp với trẻ nhỏ. | driverless, electric | suitable = phù hợp
The vacuum cleaner can remove {stains} from the carpet. | Máy hút bụi có thể làm sạch vết bẩn trên thảm. | buttons, displays | stain = vết bẩn
Computers are {valuable} tools for learning. | Máy tính là công cụ hữu ích cho việc học. | useless, driverless | valuable = có giá trị, hữu ích
# Thì hiện tại hoàn thành | have / has + V3: việc đã xảy ra và còn liên quan đến hiện tại
Scientists {have invented} many useful devices. | Các nhà khoa học đã phát minh nhiều thiết bị hữu ích. | has invented, have invent
She {has used} this laptop for three years. | Bạn ấy đã dùng máy tính này ba năm. | have used, is using
I have {already} installed the app. | Tớ đã cài ứng dụng rồi. | yet, since
We {haven't seen} a driverless car yet. | Chúng tớ chưa thấy xe tự lái. | didn't saw, hasn't seen
# V-ing hay to V? | enjoy, avoid, finish, suggest + V-ing; want, decide, plan, hope + to V; use something for + V-ing
Do you enjoy {playing} computer games? | Bạn có thích chơi trò chơi máy tính không? | to play, play
He decided {to buy} a new smartphone. | Anh ấy quyết định mua điện thoại mới. | buying, buy
We use computers for {learning}. | Chúng tớ dùng máy tính để học. | to learn, learn
{Using} AI saves us a lot of time. | Dùng trí tuệ nhân tạo giúp tiết kiệm nhiều thời gian. | Use, Used
It is easy {to use} this device. | Dùng thiết bị này rất dễ. | use, used
You should avoid {charging} your phone overnight. | Bạn nên tránh sạc điện thoại qua đêm. | to charge, charge`,
    { "e-reader": { dung: "This is an e-reader.", dungvi: "Đây là máy đọc sách điện tử." }, "storage space": { dung: "These things give you more storage space.", dungvi: "Những thứ này cho bạn thêm dung lượng lưu trữ." }, "charging the phone": { dung: "Someone is charging the phone.", dungvi: "Có người đang sạc điện thoại." }, "doing an experiment": { dung: "He is doing an experiment.", dungvi: "Anh ấy đang làm thí nghiệm." } });

  U(6, `
# nghe | Nghề nghiệp cho cả nam và nữ
firefighter | /ˈfaɪəfaɪtə/ | lính cứu hỏa | a | linhchuachay | *The {firefighter} saved a cat from the burning house. | Lính cứu hỏa cứu chú mèo khỏi ngôi nhà cháy. | secretary, shop assistant
surgeon | /ˈsɜːdʒən/ | bác sĩ phẫu thuật | a | bspt | *The {surgeon} has very steady hands. | Bác sĩ phẫu thuật có đôi tay rất vững. | patient, eyesight
pilot | /ˈpaɪlət/ | phi công | a | phicong | *The {pilot} landed the plane safely. | Phi công cho máy bay hạ cánh an toàn. | secretary, patient
cosmonaut | /ˈkɒzmənɔːt/ | nhà du hành vũ trụ | a | nguoitrenmattrang | *The {cosmonaut} flew into space in a rocket. | Nhà du hành bay vào vũ trụ bằng tên lửa. | secretary, shop assistant
parachutist | /ˈpærəʃuːtɪst/ | người nhảy dù | a | nhaydu | *A {parachutist} jumped out of the plane. | Một người nhảy dù nhảy khỏi máy bay. | secretary, surgeon
police officer | /pəˈliːs ˌɒfɪsə/ | công an, cảnh sát | a | canhsat | *The {police officer} stopped the thief. | Công an đã chặn tên trộm. | patient, pilot
nurse | /nɜːs/ | y tá | a | nurse | *The {nurse} gave me my medicine. | Y tá đưa thuốc cho tớ. | parachutist, pilot
secretary | /ˈsekrətri/ | thư kí | a | nvvanphong | *The {secretary} answers the phone in the office. | Thư kí nghe điện thoại ở văn phòng. | parachutist, firefighter
shop assistant | /ˈʃɒp əˌsɪstənt/ | nhân viên bán hàng | a | banhang | *Ask the {shop assistant} for a bigger size. | Hỏi nhân viên bán hàng lấy cỡ to hơn. | cosmonaut, surgeon
kindergarten teacher | /ˈkɪndəɡɑːtn ˌtiːtʃə/ | giáo viên mầm non | a | comaugiao | *A {kindergarten teacher} works with children under six. | Giáo viên mầm non làm việc với trẻ dưới sáu tuổi. | cosmonaut, pilot
# khac | Từ khác
patient | /ˈpeɪʃnt/ | bệnh nhân | a | benhnhan | *The {patient} has to stay in hospital for a week. | Bệnh nhân phải nằm viện một tuần. | parachute, eyesight
operation | /ˌɒpəˈreɪʃn/ | ca phẫu thuật | - | camo | *The {operation} on his leg took three hours. | Ca phẫu thuật chân của ông ấy kéo dài ba tiếng. | parachute, eyesight
eyesight | /ˈaɪsaɪt/ | thị lực | - | thiluc | *Pilots must have good {eyesight}. | Phi công phải có thị lực tốt. | patient, operation
gender equality | /ˈdʒendər ɪˌkwɒləti/ | bình đẳng giới | 0 | binhdang | *{Gender equality} means men and women have the same rights. | Bình đẳng giới nghĩa là nam và nữ có quyền như nhau. | Domestic violence, Good eyesight
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Men and women should get {equal} pay. | Nam và nữ nên được trả lương như nhau. | uneducated, physical | equal = bằng nhau, ngang nhau
Domestic {violence} must be stopped. | Phải chấm dứt bạo lực gia đình. | eyesight, equality | domestic violence = bạo lực gia đình
She helps {victims} of violence find a safe home. | Cô ấy giúp nạn nhân bạo lực tìm nơi an toàn. | pilots, operations | victim = nạn nhân
Firefighters need great {physical} strength. | Lính cứu hỏa cần thể lực rất tốt. | uneducated, equal | physical = thuộc về thể chất
He is a {skillful} surgeon. | Ông ấy là bác sĩ phẫu thuật tay nghề giỏi. | uneducated, equal | skillful = khéo léo, có tay nghề
Girls who can't go to school may stay {uneducated}. | Các bé gái không được đến trường có thể bị thất học. | skillful, equal | uneducated = không được học hành
# Bị động với động từ khuyết thiếu | can, could, may, must, should, will + be + V3
Boys and girls should {be given} equal chances. | Con trai và con gái nên được cho cơ hội như nhau. | give, given
Housework must {be shared} by everyone. | Mọi người phải cùng làm việc nhà. | share, sharing
Gender equality can {be achieved} if we work together. | Có thể đạt được bình đẳng giới nếu ta cùng cố gắng. | achieve, achieved
The operation may {be done} tomorrow. | Ca mổ có thể được làm vào ngày mai. | do, done
Domestic violence must {be reported}. | Bạo lực gia đình phải được báo lại. | report, reporting
Women {shouldn't be treated} unfairly. | Phụ nữ không nên bị đối xử bất công. | shouldn't treat, shouldn't treated
Can this job {be done} by women? – Of course! | Phụ nữ làm được nghề này không? – Tất nhiên! | do, did
More schools will {be built} for girls. | Nhiều trường sẽ được xây cho các bé gái. | build, built
# Chủ động hay bị động? | Chủ ngữ tự làm: chủ động; chủ ngữ nhận hành động: bị động
Women can {become} pilots. | Phụ nữ có thể trở thành phi công. | be become, became
Parents should {encourage} their daughters to study. | Bố mẹ nên khuyến khích con gái học hành. | be encouraged, encouraged`,
    { operation: { dung: "This is an operation.", dungvi: "Đây là một ca phẫu thuật." }, eyesight: { dung: "This is an eyesight test.", dungvi: "Đây là bài kiểm tra thị lực." } });

  U(7, `
# hoatdong | Việc làm của các tổ chức quốc tế
peacekeeping | /ˈpiːskiːpɪŋ/ | gìn giữ hòa bình | 0 | gingiuhoabinh | *Vietnamese soldiers have joined {peacekeeping} activities in Africa. | Bộ đội Việt Nam đã tham gia hoạt động gìn giữ hòa bình ở châu Phi. | poverty, trade
vaccination | /ˌvæksɪˈneɪʃn/ | tiêm chủng | 0 | tiemchungtre | *{Vaccination} protects children from diseases. | Tiêm chủng bảo vệ trẻ em khỏi bệnh tật. | Poverty, Trade
clean water | /ˌkliːn ˈwɔːtə/ | nước sạch | 0 | nuocsach | *This project brings {clean water} to villages, so people can drink safely. | Dự án mang nước sạch đến làng để người dân uống an toàn. | poverty, peacekeeping
education | /ˌedʒuˈkeɪʃn/ | giáo dục | - | lophoc | *Every child needs a good {education}, so they build new schools. | Trẻ em nào cũng cần được học hành, nên họ xây trường mới. | trade, poverty
technical support | /ˌteknɪkl səˈpɔːt/ | hỗ trợ kĩ thuật | - | nongnghiepcao | *Experts give farmers {technical support} to grow better crops. | Chuyên gia hỗ trợ kĩ thuật để nông dân trồng trọt tốt hơn. | poverty, vaccination
disaster relief | /dɪˈzɑːstə rɪˌliːf/ | cứu trợ thiên tai | 0 | cuutro | *After the flood, they sent boats with food for {disaster relief}. | Sau trận lũ, họ gửi thuyền chở thực phẩm cứu trợ. | trade agreement, economic growth
# kinhte | Kinh tế và hợp tác
poverty | /ˈpɒvəti/ | sự nghèo đói | 0 | ngheo | *Many people escaped {poverty} when they found jobs. | Nhiều người thoát nghèo khi tìm được việc. | peacekeeping, education
trade | /treɪd/ | thương mại, buôn bán | 0 | thuongmai | *{Trade} between the two countries is growing. Ships carry goods every day. | Thương mại giữa hai nước đang tăng, ngày nào tàu cũng chở hàng. | Poverty, Vaccination
economic growth | /ˌiːkəˌnɒmɪk ˈɡrəʊθ/ | tăng trưởng kinh tế | 0 | tangtruong | *The chart shows strong {economic growth} this year. | Biểu đồ cho thấy kinh tế năm nay tăng trưởng mạnh. | clean water, peacekeeping
investment | /ɪnˈvestmənt/ | sự đầu tư | - | dautu | *Foreign {investment} brings money to the country. | Đầu tư nước ngoài mang tiền vào đất nước. | poverty, peacekeeping
meeting | /ˈmiːtɪŋ/ | cuộc họp | a | hoinghi | *Leaders of many countries came to the {meeting}. | Lãnh đạo nhiều nước đến dự cuộc họp. | poverty, investment
agreement | /əˈɡriːmənt/ | thỏa thuận, hiệp định | - | kyket | *The two countries signed an {agreement}. | Hai nước đã kí một thỏa thuận. | poverty, expert
`, `
# Từ hay dùng | Từ không vẽ được thành hình
UNICEF {aims} to protect children's rights. | UNICEF nhằm bảo vệ quyền trẻ em. | harms, invests | aim to = nhằm mục đích
Education is {essential} for children. | Giáo dục rất cần thiết với trẻ em. | harmful, regional | essential = cần thiết
Viet Nam has good {relations} with many countries. | Việt Nam có quan hệ tốt với nhiều nước. | qualities, experts | relation = quan hệ
Viet Nam is {committed} to protecting the environment. | Việt Nam cam kết bảo vệ môi trường. | competitive, harmful | be committed to = cam kết
We should {respect} each other's cultures. | Ta nên tôn trọng văn hóa của nhau. | harm, enter | respect = tôn trọng
Prices here are {competitive}, so exports are growing. | Giá ở đây có tính cạnh tranh nên xuất khẩu tăng. | peaceful, regional | competitive = có tính cạnh tranh
Viet Nam joined ASEAN, a {regional} organisation, in 1995. | Việt Nam gia nhập ASEAN, một tổ chức khu vực, năm 1995. | technical, essential | regional = thuộc khu vực
# So sánh hơn | Tính từ ngắn + er / more + tính từ dài + than
Viet Nam is {more active} in the UN than before. | Việt Nam tích cực hơn ở Liên Hợp Quốc so với trước. | activer, most active
This organisation is {bigger} than that one. | Tổ chức này lớn hơn tổ chức kia. | more big, biggest
Our economy is {stronger} than ten years ago. | Kinh tế nước ta mạnh hơn mười năm trước. | more strong, strongest
Life is getting {better} for many poor families. | Đời sống nhiều gia đình nghèo đang tốt lên. | gooder, best
# So sánh nhất | the + tính từ ngắn + est / the most + tính từ dài
The UN is {the largest} international organisation. | Liên Hợp Quốc là tổ chức quốc tế lớn nhất. | larger, the most large
Education is one of {the most important} goals. | Giáo dục là một trong những mục tiêu quan trọng nhất. | more important, the importantest
This is {the worst} flood in twenty years. | Đây là trận lũ tồi tệ nhất trong hai mươi năm. | the baddest, worse
Which country has {the highest} population? | Nước nào có dân số cao nhất? | the higher, most high`,
    { education: { dung: "This is about education.", dungvi: "Hình này nói về giáo dục." }, "technical support": { dung: "Farmers get technical support here.", dungvi: "Nông dân được hỗ trợ kĩ thuật ở đây." }, investment: { dung: "This picture shows investment.", dungvi: "Hình này nói về đầu tư." }, agreement: { dung: "This is an agreement.", dungvi: "Đây là một thỏa thuận." } });

  U(8, `
# cachhoc | Cách học
online learning | /ˌɒnlaɪn ˈlɜːnɪŋ/ | học trực tuyến | 0 | hoconline | *With {online learning}, you join the class from home. | Học trực tuyến là vào lớp ngay tại nhà. | flow charts, face-to-face classes
face-to-face class | /ˌfeɪs tə ˌfeɪs ˈklɑːs/ | lớp học trực tiếp | a | lophoc | *In a {face-to-face class}, students and teachers are in the same room. | Ở lớp học trực tiếp, thầy và trò cùng một phòng. | flow chart, voice recorder
teamwork | /ˈtiːmwɜːk/ | làm việc nhóm | 0 | lamduan | *Our project was good because of {teamwork}. | Dự án của chúng tớ tốt nhờ làm việc nhóm. | distraction, flow chart
discussion | /dɪˈskʌʃn/ | buổi thảo luận | a | thaoluan | *Everyone gave ideas in the group {discussion}. | Ai cũng nêu ý kiến trong buổi thảo luận nhóm. | schedule, recorder
giving a presentation | /ˌɡɪvɪŋ ə ˌpreznˈteɪʃn/ | thuyết trình | - | thuyettrinh | *She is {giving a presentation} to the class with slides. | Bạn ấy đang thuyết trình trước lớp bằng trang chiếu. | taking a nap, installing an app
taking notes | /ˌteɪkɪŋ ˈnəʊts/ | ghi chép | - | ghichep | *{Taking notes} in your notebook helps you remember. | Ghi chép vào vở giúp bạn nhớ. | Skipping class, Losing focus
making videos | /ˌmeɪkɪŋ ˈvɪdiəʊz/ | quay video | - | quayphim | *We learn English by {making videos} with a camera. | Chúng tớ học tiếng Anh bằng cách quay video. | drawing charts, reading books
# dungcu | Dụng cụ
digital devices | /ˌdɪdʒɪtl dɪˈvaɪsɪz/ | thiết bị số | s | thietbiso | *Phones and laptops are {digital devices}. | Điện thoại và máy tính là thiết bị số. | flow charts, schedules
voice recorder | /ˈvɔɪs rɪˌkɔːdə/ | máy ghi âm | a | mayghiam | *Use a {voice recorder} to listen to your own speaking. | Dùng máy ghi âm để nghe lại giọng nói của mình. | flow chart, schedule
flow chart | /ˈfləʊ tʃɑːt/ | sơ đồ quy trình | a | sodoquytrinh | *The {flow chart} shows each step with arrows. | Sơ đồ quy trình thể hiện từng bước bằng mũi tên. | voice recorder, distraction
schedule | /ˈʃedjuːl/ | thời gian biểu | a | tkb | *According to my {schedule}, I have English on Monday. | Theo thời gian biểu, thứ Hai tớ có tiếng Anh. | recorder, distraction
high-speed Internet | /ˌhaɪ spiːd ˈɪntənet/ | mạng tốc độ cao | 0 | ketnoimang | *Videos load quickly with {high-speed Internet}. | Có mạng tốc độ cao, video tải rất nhanh. | a flow chart, a schedule
distraction | /dɪˈstrækʃn/ | điều gây xao nhãng | a | xaonhang | *Phone messages are a {distraction} when I study. | Tin nhắn điện thoại gây xao nhãng khi tớ học. | schedule, strategy
`, `
# Từ hay dùng | Từ không vẽ được thành hình
{Blended} learning mixes online and classroom lessons. | Học kết hợp là trộn giữa học trên mạng và học ở lớp. | Original, Immediate | blended learning = học kết hợp
I can't {focus} on my work with the TV on. | Bật ti vi thì tớ không tập trung làm bài được. | install, exchange | focus on = tập trung vào
Students {exchange} ideas in groups. | Học sinh trao đổi ý kiến theo nhóm. | install, control | exchange = trao đổi
Making word cards is a good learning {strategy}. | Làm thẻ từ là một cách học hay. | distraction, device | strategy = chiến lược, cách thức
The teacher answered my question {immediately}. | Cô trả lời câu hỏi của tớ ngay lập tức. | originally, digitally | immediately = ngay lập tức
You are in {control} of your own learning. | Bạn làm chủ việc học của mình. | focus, resource | in control of = làm chủ
Projects help us solve {real-world} problems. | Dự án giúp chúng tớ giải quyết vấn đề thực tế. | high-speed, face-to-face | real-world = thực tế
# Mệnh đề quan hệ xác định | who: người; which: vật; that: cả hai; whose: sở hữu; không có dấu phẩy
Students {who} study online need good Internet. | Học sinh học trên mạng cần mạng tốt. | which, whose
This is the app {which} helps me learn English. | Đây là ứng dụng giúp tớ học tiếng Anh. | who, whose
The boy {whose} laptop is broken can't join the class. | Bạn nam bị hỏng máy tính không vào lớp được. | who, which
The video {that} we watched was useful. | Video chúng tớ xem rất bổ ích. | who, whose
A teacher is a person who {helps} you learn. | Giáo viên là người giúp bạn học. | help, she helps
# Mệnh đề quan hệ không xác định | Thêm thông tin phụ, có dấu phẩy, không dùng that
My teacher, {who} is very kind, lets us use phones to learn. | Cô giáo tớ, người rất tốt bụng, cho chúng tớ dùng điện thoại để học. | that, which
This book, {which} I bought yesterday, is about AI. | Cuốn sách này, tớ mua hôm qua, nói về trí tuệ nhân tạo. | that, who
Mr Long, {whose} lessons are fun, teaches maths. | Thầy Long, người có những giờ học rất vui, dạy Toán. | who, that`,
    cau("This way of learning is |Cách học này là |giving a presentation=thuyết trình|taking notes=ghi chép|making videos=quay video"));

  U(9, `
# vande | Vấn đề môi trường
deforestation | /ˌdiːˌfɒrɪˈsteɪʃn/ | nạn phá rừng | 0 | chatcay | *{Deforestation} leaves animals without homes. | Nạn phá rừng làm động vật mất nơi ở. | Habitat, Balance
ice melting | /ˈaɪs ˌmeltɪŋ/ | băng tan | 0 | bangtan | *{Ice melting} at the poles makes sea levels rise. | Băng tan ở hai cực làm mực nước biển dâng. | Wildlife trade, Air pollution
heatwave | /ˈhiːtweɪv/ | đợt nắng nóng | a | naongung | *During the {heatwave}, it was 42°C every day. | Trong đợt nắng nóng, ngày nào cũng 42 độ. | flood, habitat
flood | /flʌd/ | lũ lụt | a | lulut2 | *After days of rain, the {flood} covered the village. | Sau nhiều ngày mưa, lũ tràn ngập ngôi làng. | drought, heatwave
drought | /draʊt/ | hạn hán | a | hanhan | *There has been no rain for six months. It's a {drought}. | Sáu tháng không mưa. Đó là hạn hán. | flood, habitat
forest fire | /ˈfɒrɪst ˌfaɪə/ | cháy rừng | a | chayrung | *The {forest fire} burned thousands of trees. | Vụ cháy rừng thiêu rụi hàng nghìn cây. | flood, ecosystem
water pollution | /ˈwɔːtə pəˌluːʃn/ | ô nhiễm nguồn nước | 0 | onhiemnuoc | *Fish are dying in the river because of {water pollution}. | Cá chết trên sông vì ô nhiễm nguồn nước. | drought, balance
respiratory diseases | /rəˈspɪrətri dɪˌziːzɪz/ | bệnh về hô hấp | s | benhhohap | *Dirty air causes {respiratory diseases}. People find it hard to breathe. | Không khí bẩn gây bệnh hô hấp, làm người ta khó thở. | forest fires, habitats
wildlife trade | /ˈwaɪldlaɪf treɪd/ | buôn bán động vật hoang dã | - | buonbandv | *Selling tigers is illegal {wildlife trade}. | Bán hổ là buôn bán động vật hoang dã trái phép. | ice melting, protection
# dongvat | Động vật cần bảo vệ
endangered animals | /ɪnˌdeɪndʒəd ˈænɪmlz/ | động vật có nguy cơ tuyệt chủng | s | dongvatnguycap2 | *There are very few of these {endangered animals} left. | Những loài động vật nguy cấp này còn lại rất ít. | heatwaves, ecosystems
giant panda | /ˌdʒaɪənt ˈpændə/ | gấu trúc lớn | a | panda | *The {giant panda} eats bamboo all day. | Gấu trúc lớn ăn tre suốt ngày. | tortoise, rhino
tortoise | /ˈtɔːtəs/ | rùa cạn | a | turtle | *A {tortoise} has a hard shell and moves slowly. | Rùa có mai cứng và đi chậm. | panda, rhino
rhino | /ˈraɪnəʊ/ | tê giác | a | tegiac | *Hunters kill the {rhino} for its horn. | Thợ săn giết tê giác để lấy sừng. | tortoise, habitat
rainforest habitat | /ˈreɪnfɒrɪst ˌhæbɪtæt/ | môi trường sống ở rừng mưa | a | rungmua | *Many parrots and snakes live in this {rainforest habitat}. | Nhiều vẹt và rắn sống trong rừng mưa này. | ice melting, heatwave
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Human activities upset the {balance} of nature. | Hoạt động của con người làm mất cân bằng tự nhiên. | trade, issue | balance = sự cân bằng
Burning coal has serious {consequences}. | Đốt than gây hậu quả nghiêm trọng. | habitats, balances | consequence = hậu quả
Every plant and animal is part of the {ecosystem}. | Mọi cây cối và con vật là một phần của hệ sinh thái. | heatwave, trade | ecosystem = hệ sinh thái
{Extreme} weather, like big storms, is more common now. | Thời tiết cực đoan như bão lớn giờ hay gặp hơn. | Practical, Endangered | extreme = cực đoan
Here are some {practical} ways to save water. | Đây là vài cách thiết thực để tiết kiệm nước. | extreme, respiratory | practical = thiết thực
Laws are needed for environmental {protection}. | Cần có luật để bảo vệ môi trường. | pollution, damage | environmental protection = bảo vệ môi trường
# Câu tường thuật | Lùi thì, đổi đại từ và từ chỉ thời gian: now → then, today → that day, tomorrow → the next day
"I am worried." → He said that he {was} worried. | Anh ấy nói anh ấy lo lắng. | is, were
"We will plant trees." → They said they {would plant} trees. | Họ nói họ sẽ trồng cây. | will plant, planted
"I saw a panda." → She said she {had seen} a panda. | Bạn ấy nói đã thấy gấu trúc. | sees, has seen
"We are cleaning the beach today." → They said they were cleaning the beach {that day}. | Họ nói hôm đó họ đang dọn bãi biển. | today, tomorrow
She {told} me that the river was polluted. | Bạn ấy bảo tớ con sông bị ô nhiễm. | said, talked
He {said} to us that he loved animals. | Anh ấy nói với chúng tớ rằng anh yêu động vật. | told, asked
# Câu hỏi tường thuật | Yes / No: if, whether; từ để hỏi: giữ từ để hỏi; không đảo ngữ
"Do you recycle?" → She asked me if I {recycled}. | Cô ấy hỏi tôi có tái chế không. | recycle, did recycle
"What is biodiversity?" → He asked what biodiversity {was}. | Bạn ấy hỏi đa dạng sinh học là gì. | is, did
"Where do pandas live?" → I asked where {pandas lived}. | Tớ hỏi gấu trúc sống ở đâu. | do pandas live, did pandas live
"Can we help?" → They asked {whether} they could help. | Họ hỏi họ có giúp được không. | that, what`,
    { "wildlife trade": { dung: "This is illegal wildlife trade.", dungvi: "Đây là buôn bán động vật hoang dã trái phép." } });

  U(10, `
# canh | Cảnh đẹp
floating market | /ˌfləʊtɪŋ ˈmɑːkɪt/ | chợ nổi | a | chonoi | *At the {floating market}, people sell fruit from their boats. | Ở chợ nổi, người ta bán trái cây trên thuyền. | trail, brochure
stalactites | /ˈstæləktaɪts/ | nhũ đá | s | nhudo | *{Stalactites} hang from the roof of the cave. | Nhũ đá treo trên trần hang. | Brochures, Trails
trail | /treɪl/ | đường mòn | a | duongmon | *Follow the {trail} through the forest. Don't get lost! | Đi theo đường mòn xuyên rừng, đừng để lạc! | crowd, brochure
cave | /keɪv/ | hang động | a | phongnha | *We took a boat into the dark {cave}. | Chúng tớ đi thuyền vào hang tối. | brochure, trail map
# hoatdong | Hoạt động
ecotourism | /ˈiːkəʊtʊərɪzəm/ | du lịch sinh thái | 0 | tourtunhien | *{Ecotourism} lets visitors enjoy nature without harming it. | Du lịch sinh thái giúp khách ngắm thiên nhiên mà không gây hại. | Hunting, Littering
birdwatching | /ˈbɜːdwɒtʃɪŋ/ | ngắm chim | - | ngamchim | *Bring binoculars for {birdwatching}. | Nhớ mang ống nhòm để ngắm chim. | weaving, shopping
weaving | /ˈwiːvɪŋ/ | dệt vải | - | detvai | *The local women are good at {weaving} cloth. | Phụ nữ địa phương dệt vải rất giỏi. | hunting, birdwatching
hunting | /ˈhʌntɪŋ/ | săn bắn | - | sanban | *{Hunting} deer in the national park is not allowed. | Không được săn hươu trong vườn quốc gia. | Weaving, Folk dancing
folk dance | /ˈfəʊk dɑːns/ | điệu múa dân gian | a | muadangian | *They performed a {folk dance} to the sound of drums. | Họ biểu diễn điệu múa dân gian theo nhịp trống. | trail, brochure
tour guide | /ˈtʊə ɡaɪd/ | hướng dẫn viên du lịch | a | huongdanvien | *Our {tour guide} told us about the history of the village. | Hướng dẫn viên kể cho chúng tớ lịch sử ngôi làng. | brochure, souvenir
# do | Đồ vật và khác
brochure | /ˈbrəʊʃə/ | tờ quảng cáo du lịch | a | toroi | *Read the {brochure} to learn about the tour. | Đọc tờ quảng cáo để biết về chuyến đi. | crowd, trail
souvenir | /ˌsuːvəˈnɪə/ | quà lưu niệm | a | luuniem | *I bought a {souvenir} for my friend after the trip. | Đi chơi về tớ mua quà lưu niệm cho bạn. | trail, crowd
handmade crafts | /ˌhændmeɪd ˈkrɑːfts/ | đồ thủ công làm tay | s | domynghe | *Local people sell {handmade crafts} like hats and pots. | Người địa phương bán đồ thủ công như nón và bình. | crowds, stalactites
crowd | /kraʊd/ | đám đông | a | dongnghet | *There was a huge {crowd} at the festival. | Có một đám đông khổng lồ ở lễ hội. | trail, souvenir
homestay | /ˈhəʊmsteɪ/ | nhà dân cho khách ở | a | nha-san | *In a {homestay}, you live with a local family. | Ở nhà dân, bạn sống cùng gia đình địa phương. | brochure, crowd
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Be a {responsible} tourist. Take your rubbish home. | Hãy là du khách có trách nhiệm, mang rác về nhà. | local, floating | responsible = có trách nhiệm
{Mass} tourism brings too many visitors at once. | Du lịch đại trà mang đến quá nhiều khách cùng lúc. | Local, Aware | mass tourism = du lịch đại trà
Tourism can have a bad {impact} on nature. | Du lịch có thể ảnh hưởng xấu đến thiên nhiên. | path, host | impact on = tác động đến
Shops make a good {profit} in the tourist season. | Mùa du lịch các cửa hàng lãi nhiều. | damage, path | profit = lợi nhuận
We should be {aware} of local customs. | Ta nên biết phong tục địa phương. | local, mass | be aware of = nhận thức về, biết về
Tourists can {damage} old buildings if they touch the walls. | Khách có thể làm hỏng công trình cổ nếu sờ vào tường. | host, protect | damage = làm hư hại
Our {hosts} cooked a traditional dinner for us. | Chủ nhà nấu bữa tối truyền thống cho chúng tớ. | crowds, trails | host = chủ nhà
# Câu điều kiện loại 1 | If + hiện tại đơn, will + động từ nguyên: việc có thể xảy ra
If we protect nature, more tourists {will come}. | Nếu ta bảo vệ thiên nhiên, sẽ có thêm nhiều khách. | came, would come
If you {throw} rubbish in the sea, fish will die. | Nếu bạn vứt rác xuống biển, cá sẽ chết. | will throw, threw
We won't see any animals if we {make} noise. | Nếu ồn ào, ta sẽ không thấy con vật nào. | made, will make
# Câu điều kiện loại 2 | If + quá khứ đơn, would + động từ nguyên: việc không có thật ở hiện tại
If I {had} more money, I would travel the world. | Nếu có nhiều tiền hơn, tớ sẽ đi khắp thế giới. | have, will have
If I {were} you, I would choose the eco-tour. | Nếu là bạn, tớ sẽ chọn chuyến du lịch sinh thái. | am, will be
If there were no litter, the beach {would be} beautiful. | Nếu không có rác, bãi biển sẽ rất đẹp. | will be, is
She {wouldn't buy} that if she knew it was made of ivory. | Nếu biết nó làm từ ngà voi, cô ấy sẽ không mua. | won't buy, didn't buy
What would you do if you {got} lost in the forest? | Bạn sẽ làm gì nếu bị lạc trong rừng? | get, will get
If tourists {didn't hunt}, there would be more birds here. | Nếu du khách không săn bắn, ở đây sẽ có nhiều chim hơn. | don't hunt, won't hunt`,
    cau("They are |Họ đang |birdwatching=ngắm chim", "This person is |Người này đang |weaving=dệt vải", "This man is |Người này đang |hunting=săn bắn"));

  boUnit("tieng-anh-10", { so: 10, xepMax: 10, be: true, on: 2 });
})();

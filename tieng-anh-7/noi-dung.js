/* Nội dung Tiếng Anh 7, Unit 1–12 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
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
  var LAN = [["insects", "virus"], ["gardening", "plant trees"], ["making models", "building dollhouses"], ["cardboard", "recycle bottles"], ["jogging", "yoga"], ["chapped lips", "lip balm"], ["fast food", "toast"], ["vegetables", "tofu"],
    ["elderly people", "nursing home"], ["mountainous area", "flooded area", "rural area"], ["donate clothes", "donate books"], ["volunteers", "folk dance", "parade"], ["musical instruments", "concert"], ["puppet", "water puppet show"], ["portrait", "art gallery", "photography"], ["composer", "national anthem"], ["sculpture", "Statue of Liberty"],
    ["beef", "pork"], ["omelette", "pancakes"], ["shrimp", "eel"], ["laboratory", "projector"], ["zebra crossing", "pedestrian", "pavement", "road signs"], ["road signs", "no cycling"], ["traffic jam", "bumpy road", "fumes", "driverless car", "flying car"], ["passenger", "seat belt"],
    ["frightening", "horror film"], ["moving", "acting"], ["film star", "poster"], ["costumes", "folk dance", "parade", "float"], ["pumpkin lantern", "feast"], ["fireworks display", "concert"], ["Mid-Autumn Festival", "lanterns"], ["solar energy", "solar-powered ship"], ["wind energy", "hydro energy"], ["electricity", "hydro energy", "light bulb"], ["tap", "turn off the tap"], ["hyperloop", "SkyTran"], ["sail", "solar-powered ship"], ["solowheel", "walkcar"], ["Australia", "New Zealand", "the UK"], ["New Zealand", "island country"], ["castle", "kilt"], ["the USA", "Statue of Liberty"], ["Canada", "maple leaf"], ["coastline", "sunset", "island country"], ["Big Ben", "castle"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-7");
  };

  U(1, `
# sothich | Sở thích
gardening | /ˈɡɑːdnɪŋ/ | làm vườn | - | lamvuon | *My grandpa loves {gardening}. He grows flowers. | Ông tớ thích làm vườn. Ông trồng hoa. | jogging, yoga
horse riding | /ˈhɔːs ˌraɪdɪŋ/ | cưỡi ngựa | - | horseride | *She goes {horse riding} at a farm near her house. | Bạn ấy đi cưỡi ngựa ở nông trại gần nhà. | cooking, making models
jogging | /ˈdʒɒɡɪŋ/ | chạy bộ | - | dichay | *He goes {jogging} in the park every morning. | Sáng nào bạn ấy cũng chạy bộ trong công viên. | making models, cooking
yoga | /ˈjəʊɡə/ | yoga | - | yoga | *She does {yoga} to relax. | Bạn ấy tập yoga để thư giãn. | making models, horse riding
cooking | /ˈkʊkɪŋ/ | nấu ăn | - | nauan | *He likes {cooking} meals for his family. | Bạn ấy thích nấu ăn cho gia đình. | jogging, gardening
making models | /ˌmeɪkɪŋ ˈmɒdlz/ | làm mô hình | - | lammohinh | *His hobby is {making models} of planes. | Sở thích của bạn ấy là làm mô hình máy bay. | collecting coins, horse riding
collecting coins | /kəˌlektɪŋ ˈkɔɪnz/ | sưu tầm tiền xu | - | suutamxu | *My uncle enjoys {collecting coins} from many countries. | Chú tớ thích sưu tầm tiền xu của nhiều nước. | making models, cooking
building dollhouses | /ˌbɪldɪŋ ˈdɒlhaʊzɪz/ | xây nhà búp bê | - | nhabupbe | *She loves {building dollhouses} with tiny beds and chairs. | Bạn ấy thích xây nhà búp bê có giường ghế tí hon. | collecting coins, horse riding
# do | Đồ vật, con vật
cardboard | /ˈkɑːdbɔːd/ | bìa cứng, bìa các-tông | - | thungcarton | *This box is made of {cardboard}. | Cái hộp này làm bằng bìa các-tông. | glue, insects
glue | /ɡluː/ | keo dán, hồ dán | 0 | keodan | *Use {glue} to stick the paper together. | Dùng keo để dán giấy lại với nhau. | cardboard, insects
insects | /ˈɪnsekts/ | côn trùng | s | con-trung | *Ants and other {insects} have six legs. | Kiến và các côn trùng khác có sáu chân. | coins, models
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Gardening is a {valuable} hobby. It teaches us a lot. | Làm vườn là sở thích quý giá, dạy ta nhiều điều. | dangerous, useless | valuable = quý giá, có giá trị
Collecting old bottles is an {unusual} hobby. | Sưu tầm chai cũ là một sở thích khác thường. | popular, patient | unusual = khác thường
Many people play football. It's a {popular} hobby. | Nhiều người chơi bóng đá. Đó là sở thích phổ biến. | unusual, strange | popular = phổ biến
Growing plants makes you more {patient}. You have to wait. | Trồng cây giúp bạn kiên nhẫn hơn vì phải chờ đợi. | popular, valuable | patient = kiên nhẫn
Exercise {reduces} stress. | Tập thể dục giúp giảm căng thẳng. | belongs to, takes on | reduce stress = giảm căng thẳng
This book {belongs} to Mark. | Quyển sách này là của Mark. | takes, sets | belong to = thuộc về
Hobbies have many {benefits} for our health. | Sở thích có nhiều lợi ích cho sức khỏe. | insects, stress | benefit = lợi ích
Taking care of a pet teaches you {responsibility}. | Chăm thú cưng dạy bạn tinh thần trách nhiệm. | cardboard, glue | responsibility = trách nhiệm
# Thì hiện tại đơn | Thói quen, sự thật, lịch trình; he, she, it: động từ thêm s hoặc es
My sister {collects} dolls. | Chị tớ sưu tầm búp bê. | collect, collecting
The Sun {rises} in the east. | Mặt Trời mọc ở hướng đông. | rise, is rise
They {don't like} horse riding. | Họ không thích cưỡi ngựa. | doesn't like, not like
{Does} your brother play the guitar? | Anh bạn có chơi ghi-ta không? | Do, Is
The bus {leaves} at 6 a.m. tomorrow. | Xe buýt khởi hành lúc 6 giờ sáng mai. | leave, leaving | Lịch trình cố định: dùng hiện tại đơn.
How often {do} you go jogging? | Bạn chạy bộ bao lâu một lần? | does, are
# Like, love, enjoy, hate | Theo sau là động từ thêm ing
I enjoy {making} models. | Tớ thích làm mô hình. | make, to making
My mum loves {gardening}. | Mẹ tớ thích làm vườn. | garden, gardens
He hates {getting up} early. | Bạn ấy ghét dậy sớm. | get up, gets up`,
    cau("This hobby is |Sở thích này là |gardening=làm vườn|horse riding=cưỡi ngựa|jogging=chạy bộ|yoga=tập yoga|cooking=nấu ăn|making models=làm mô hình|collecting coins=sưu tầm tiền xu|building dollhouses=xây nhà búp bê", "This box is made of |Cái hộp này làm bằng |cardboard=bìa các-tông"));

  U(2, `
# vande | Vấn đề sức khỏe
acne | /ˈækni/ | mụn trứng cá | - | munmat | *Many teenagers have {acne}. They get spots on their faces. | Nhiều bạn tuổi teen bị mụn, trên mặt nổi nốt. | sunburn, dim light
sunburn | /ˈsʌnbɜːn/ | cháy nắng | - | chaynang | *She got {sunburn} at the beach. | Bạn ấy bị cháy nắng ở bãi biển. | acne, chapped lips
chapped lips | /ˌtʃæpt ˈlɪps/ | môi nứt nẻ | - | moinut | *I often have {chapped lips} in winter. | Tớ hay bị nứt môi vào mùa đông. | sunburn, dim light
dim light | /ˌdɪm ˈlaɪt/ | ánh sáng mờ | - | anhsangyeu | *Don't read in {dim light}. It hurts your eyes. | Đừng đọc sách chỗ thiếu sáng, hại mắt lắm. | fast food, eye drops
virus | /ˈvaɪrəs/ | vi-rút | a | vi-rut | *Flu comes from a {virus}. | Bệnh cúm là do vi-rút. | tofu, vitamin
fast food | /ˌfɑːst ˈfuːd/ | đồ ăn nhanh | 0 | doannhanh | *Eating too much {fast food} makes you fat. | Ăn quá nhiều đồ ăn nhanh làm bạn béo. | eye drops, tofu
# tot | Giữ gìn sức khỏe
eye drops | /ˈaɪ drɒps/ | thuốc nhỏ mắt | s | thuocnhomat | *Use {eye drops} when your eyes are red. | Dùng thuốc nhỏ mắt khi mắt bị đỏ. | soybeans, vitamins
lip balm | /ˈlɪp bɑːm/ | son dưỡng môi | 0 | sonduong | *Put on some {lip balm} for your dry lips. | Thoa chút son dưỡng cho môi đỡ khô. | tofu, eye drops
tofu | /ˈtəʊfuː/ | đậu phụ | 0 | dauphu | *{Tofu} is white and has a lot of protein. | Đậu phụ có màu trắng và nhiều chất đạm. | Lip balm, Virus
soybeans | /ˈsɔɪbiːnz/ | đậu nành | s | daunanh | *We make tofu from {soybeans}. | Người ta làm đậu phụ từ đậu nành. | eye drops, vegetables
vegetables | /ˈvedʒtəblz/ | rau củ | s | vegetables | *Eat more {vegetables} to stay healthy. | Ăn thêm rau củ để khỏe mạnh. | soybeans, eye drops
vitamins | /ˈvɪtəmɪnz/ | vi-ta-min | s | pill | *My mum takes {vitamins} after breakfast. | Mẹ tớ uống vi-ta-min sau bữa sáng. | soybeans, vegetables
wash your hands | /ˌwɒʃ jɔː ˈhændz/ | rửa tay | - | ruatay | *{Wash your hands} with soap before meals. | Rửa tay bằng xà phòng trước bữa ăn. | Do exercise, Get up early
do exercise | /ˌduː ˈeksəsaɪz/ | tập thể dục | - | thedusang | *We {do exercise} every morning to keep fit. | Sáng nào chúng tớ cũng tập thể dục để giữ dáng. | wash our hands, get sunburn
`, `
# Từ hay dùng | Từ không vẽ được thành hình
You should {avoid} sweet drinks. They are bad for your teeth. | Bạn nên tránh đồ uống ngọt, chúng hại răng. | affect, pop | avoid = tránh
Too much screen time {affects} your eyes. | Nhìn màn hình quá nhiều ảnh hưởng đến mắt. | avoids, protects | affect = ảnh hưởng đến
Flu is a common {disease} in winter. | Cúm là bệnh phổ biến vào mùa đông. | health, protein | disease = bệnh
Fish, eggs and tofu have a lot of {protein}. | Cá, trứng và đậu phụ có nhiều chất đạm. | sunburn, pimples | protein = chất đạm
It's raining, so we have to stay {indoors}. | Trời mưa nên chúng tớ phải ở trong nhà. | outdoors, dim | indoors = trong nhà
Don't {pop} your pimples! | Đừng nặn mụn! | avoid, affect | pop = nặn (mụn)
She has a skin {condition}. She should see a doctor. | Bạn ấy có vấn đề về da, nên đi khám bác sĩ. | vitamin, protein | skin condition = tình trạng, bệnh về da
Swimming helps you keep {fit}. | Bơi lội giúp bạn giữ dáng khỏe mạnh. | fat, dim | fit = khỏe mạnh, cân đối
# Câu đơn | Một chủ ngữ + một động từ; có thể thêm tân ngữ và trạng ngữ
The children {are playing} outdoors. | Bọn trẻ đang chơi ngoài trời. | playing, outside play | Câu phải có đủ chủ ngữ và động từ.
{My father} exercises every day. | Bố tớ tập thể dục hằng ngày. | Every my father, Me father
Healthy food {keeps} us strong. | Đồ ăn lành mạnh giúp ta khỏe. | keep, keeping
We {drink milk every morning}. | Sáng nào chúng tớ cũng uống sữa. | milk drink every morning, every morning milk drink | Thứ tự: động từ + tân ngữ + thời gian.
Nam {eats fruit after dinner}. | Nam ăn hoa quả sau bữa tối. | fruit eats after dinner, after eats dinner fruit
# Câu ghép và câu đơn | Nối hai ý trong câu đơn bằng and
Mai {and} Hoa go swimming on Sundays. | Mai và Hoa đi bơi vào Chủ nhật. | so, but
I wash my face {and} brush my teeth every day. | Tớ rửa mặt và đánh răng mỗi ngày. | but, or
# Lời khuyên | Động từ đứng đầu câu; Don't + động từ
{Wear} a hat when you go out in the sun. | Đội mũ khi ra ngoài trời nắng. | Wearing, Wears
{Don't eat} much fast food. | Đừng ăn nhiều đồ ăn nhanh. | Not eat, Doesn't eat`,
    Object.assign(cau("This person has |Người này bị |acne=mụn trứng cá|sunburn=cháy nắng|chapped lips=nứt môi"), { "dim light": { dung: "He is reading in dim light.", dungvi: "Bạn ấy đang đọc sách chỗ thiếu sáng." }, "wash your hands": { dung: "The picture says: Wash your hands.", dungvi: "Hình nhắc: Hãy rửa tay." }, "do exercise": { dung: "The picture says: Do exercise.", dungvi: "Hình nhắc: Hãy tập thể dục." } }));

  U(3, `
# viec | Việc làm vì cộng đồng
clean the park | /ˌkliːn ðə ˈpɑːk/ | dọn sạch công viên | - | nhatrac | *We pick up rubbish and {clean the park}. | Chúng tớ nhặt rác và dọn sạch công viên. | donate books, teach children
plant trees | /ˌplɑːnt ˈtriːz/ | trồng cây | - | trongcay | *We {plant trees} around our school. | Chúng tớ trồng cây quanh trường. | donate clothes, teach children
recycle bottles | /ˌriːˌsaɪkl ˈbɒtlz/ | tái chế chai lọ | - | thugomchai | *We collect and {recycle bottles}. | Chúng tớ thu gom và tái chế chai lọ. | plant trees, donate books
donate clothes | /dəʊˌneɪt ˈkləʊðz/ | quyên góp quần áo | - | tangquanao | *We {donate clothes} to poor children. | Chúng tớ quyên góp quần áo cho trẻ em nghèo. | plant trees, clean parks
donate books | /dəʊˌneɪt ˈbʊks/ | quyên góp sách | - | tangsach | *We {donate books} to a village library. | Chúng tớ quyên góp sách cho thư viện làng. | plant trees, recycle bottles
teach children | /ˌtiːtʃ ˈtʃɪldrən/ | dạy trẻ em học | - | daytre | *We {teach children} to read and write. | Chúng tớ dạy trẻ em đọc và viết. | plant trees, recycle bottles
help the elderly | /ˌhelp ði ˈeldəli/ | giúp đỡ người già | - | giupdo | *We {help the elderly} carry their bags. | Chúng tớ giúp người già xách đồ. | recycle bottles, clean the park
# ai | Người và nơi
volunteers | /ˌvɒlənˈtɪəz/ | tình nguyện viên | s | tinhnguyen | *The {volunteers} work for free. | Các tình nguyện viên làm việc không lấy tiền. | elderly people, flooded areas
elderly people | /ˌeldəli ˈpiːpl/ | người cao tuổi | s | nguoigia2 | *{Elderly people} need our help and love. | Người cao tuổi cần chúng ta giúp đỡ và yêu thương. | Volunteers, Board games
nursing home | /ˈnɜːsɪŋ həʊm/ | viện dưỡng lão | a | vienduonglao | *We talk to old people at the {nursing home}. | Chúng tớ trò chuyện với các cụ ở viện dưỡng lão. | board game, flooded area
flooded area | /ˌflʌdɪd ˈeəriə/ | vùng bị lũ lụt | a | ngaplut | *We send food to people in the {flooded area}. | Chúng tớ gửi thức ăn cho người dân vùng lũ. | nursing home, board game
mountainous area | /ˌmaʊntənəs ˈeəriə/ | vùng núi | a | vungnui | *They teach maths in a {mountainous area}. | Họ dạy Toán ở một vùng núi. | board game, nursing home
rural area | /ˌrʊərəl ˈeəriə/ | vùng nông thôn | a | nhaque | *My family lives in a {rural area}. | Gia đình tớ sống ở vùng nông thôn. | nursing home, board game
board game | /ˈbɔːd ɡeɪm/ | trò chơi trên bàn cờ | - | choitro | *The children are playing a {board game}. | Các bạn nhỏ đang chơi một trò chơi bàn cờ. | nursing home, rural area
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Volunteering helps us {develop} new skills. | Làm tình nguyện giúp ta phát triển kĩ năng mới. | donate, flood | develop = phát triển
We {provide} hot meals for homeless people. | Chúng tớ cung cấp bữa ăn nóng cho người vô gia cư. | exchange, develop | provide = cung cấp
{Homeless} people have nowhere to live. | Người vô gia cư không có chỗ ở. | Proud, Rural | homeless = vô gia cư
I'm {proud} of our school project. | Tớ tự hào về dự án của trường mình. | homeless, sorry | proud = tự hào
We {exchange} used paper for notebooks. | Chúng tớ đổi giấy cũ lấy vở. | teach, provide | exchange = trao đổi
Children without parents live in an {orphanage}. | Trẻ em không có cha mẹ sống ở trại trẻ mồ côi. | exam, art gallery | orphanage = trại trẻ mồ côi
Everyone in our {community} joins the clean-up. | Mọi người trong cộng đồng tớ đều tham gia dọn vệ sinh. | skill, bottle | community = cộng đồng
Working in a team is an important {skill}. | Làm việc nhóm là một kĩ năng quan trọng. | orphanage, teenager | skill = kĩ năng
# Thì quá khứ đơn | Động từ thêm ed; bất quy tắc: teach → taught, give → gave, go → went
Last summer we {taught} English to children. | Hè trước chúng tớ dạy tiếng Anh cho trẻ em. | teach, teached
They {donated} old clothes last week. | Tuần trước họ quyên góp quần áo cũ. | donate, donates
We {gave} books to the library yesterday. | Hôm qua chúng tớ tặng sách cho thư viện. | give, gived
I {didn't go} to the nursing home last Sunday. | Chủ nhật trước tớ không đến viện dưỡng lão. | didn't went, don't go
{Did} you plant any trees last month? | Tháng trước bạn có trồng cây nào không? | Do, Were
When {did} they clean the beach? | Họ dọn bãi biển khi nào? | do, were
She {was} a volunteer in 2020. | Năm 2020 cô ấy là tình nguyện viên. | is, were
We {were} very proud of our work. | Chúng tớ rất tự hào về việc mình làm. | was, are
He {picked up} rubbish two days ago. | Hai ngày trước bạn ấy nhặt rác. | picks up, pick up | ago, yesterday, last… là dấu hiệu quá khứ đơn.
Did you {help} the elderly? | Bạn có giúp người già không? | helped, helps`,
    Object.assign(cau("Volunteers |Tình nguyện viên |clean the park=dọn sạch công viên|plant trees=trồng cây|recycle bottles=tái chế chai lọ|donate clothes=quyên góp quần áo|donate books=quyên góp sách|teach children=dạy trẻ em học|help the elderly=giúp đỡ người già"), { "board game": { dung: "They are playing a board game.", dungvi: "Các bạn đang chơi trò chơi bàn cờ." } }));

  U(4, `
# nhac | Âm nhạc
concert | /ˈkɒnsət/ | buổi hòa nhạc | a | hoanhac | *Many people came to the {concert} to hear the band. | Nhiều người đến buổi hòa nhạc để nghe ban nhạc. | portrait, puppet
musical instruments | /ˌmjuːzɪkl ˈɪnstrəmənts/ | nhạc cụ | s | nhaccu | *Guitars and drums are {musical instruments}. | Ghi-ta và trống là nhạc cụ. | puppets, portraits
composer | /kəmˈpəʊzə/ | nhà soạn nhạc | a | soannhac | *A {composer} writes music. | Nhà soạn nhạc viết nhạc. | painter, puppet
singer | /ˈsɪŋə/ | ca sĩ | a | popstar | *The {singer} has a beautiful voice. | Ca sĩ có giọng hát hay. | painter, composer
national anthem | /ˌnæʃnəl ˈænθəm/ | quốc ca | - | quocca | *We sing the {national anthem} on Monday mornings. | Sáng thứ Hai chúng tớ hát quốc ca. | musical instrument, art gallery
violin | /ˌvaɪəˈlɪn/ | đàn vi-ô-lông | a | violin | *A {violin} has four strings and a bow. | Đàn vi-ô-lông có bốn dây và một cây vĩ. | drum, puppet
drum | /drʌm/ | cái trống | a | drum | *He hits the {drum} with two sticks. | Bạn ấy đánh trống bằng hai dùi. | violin, portrait
# mithuat | Mĩ thuật và sân khấu
painter | /ˈpeɪntə/ | họa sĩ | a | hoasi | *The {painter} is painting a mountain. | Họa sĩ đang vẽ một ngọn núi. | singer, composer
portrait | /ˈpɔːtreɪt/ | tranh chân dung | a | chandung | *This is a {portrait} of a woman. | Đây là bức chân dung của một người phụ nữ. | concert, sculpture
sculpture | /ˈskʌlptʃə/ | tác phẩm điêu khắc | a | tuongdai | *There is a stone {sculpture} in the park. | Có một tác phẩm điêu khắc đá trong công viên. | portrait, concert
art gallery | /ˈɑːt ˌɡæləri/ | phòng tranh | a | phongtranh | *We saw famous paintings at the {art gallery}. | Chúng tớ xem các bức tranh nổi tiếng ở phòng tranh. | national anthem, concert
photography | /fəˈtɒɡrəfi/ | nhiếp ảnh | - | nghethuat-anh | *He loves {photography}. He takes his camera everywhere. | Bạn ấy mê nhiếp ảnh, đi đâu cũng mang máy ảnh. | sculpture, country music
puppet | /ˈpʌpɪt/ | con rối | a | conroi | *He moves the {puppet} with strings. | Bạn ấy điều khiển con rối bằng dây. | portrait, violin
water puppet show | /ˌwɔːtə ˈpʌpɪt ʃəʊ/ | buổi múa rối nước | a | roinuoc | *We watched a {water puppet show} in Ha Noi. | Chúng tớ xem múa rối nước ở Hà Nội. | national anthem, portrait
`, `
# Từ hay dùng | Từ không vẽ được thành hình
She will {perform} two songs tonight. | Tối nay bạn ấy sẽ biểu diễn hai bài hát. | control, originate | perform = biểu diễn
I {prefer} pop music to rock music. | Tớ thích nhạc pop hơn nhạc rock. | compose, perform | prefer… to… = thích… hơn…
Van Cao {composed} our national anthem. | Văn Cao sáng tác quốc ca của chúng ta. | controlled, preferred | compose = sáng tác nhạc
Water puppetry {originated} in the Red River Delta. | Múa rối nước bắt nguồn ở đồng bằng sông Hồng. | performed, preferred | originate = bắt nguồn
There is a photo {exhibition} at the museum this week. | Tuần này có triển lãm ảnh ở bảo tàng. | composer, anthem | exhibition = triển lãm
The artists {control} the puppets from behind a screen. | Nghệ sĩ điều khiển con rối từ sau tấm màn. | compose, paint | control = điều khiển
{Folk} music is the old music of a country. | Nhạc dân gian là dòng nhạc xưa của một đất nước. | Pop, Rock | folk music = nhạc dân gian
Their {performance} was amazing. Everyone clapped. | Màn trình diễn của họ thật tuyệt, ai cũng vỗ tay. | perform, control | performance = màn trình diễn
# As … as | giống nhau: as + tính từ + as; không bằng: not as / so + tính từ + as
My guitar is as {old} as your guitar. | Đàn ghi-ta của tớ cũ bằng đàn của bạn. | older, oldest
This song is {as good as} that one. | Bài hát này hay bằng bài kia. | as good than, so good than
Folk music is not {as} exciting as rock music. | Nhạc dân gian không sôi động bằng nhạc rock. | more, than
This gallery isn't so big {as} the old one. | Phòng tranh này không to bằng cái cũ. | than, like
# Like | like = giống như
Your picture is {like} my picture. They look the same. | Tranh của bạn giống tranh của tớ. | as, same | like = giống như, + danh từ
Her voice is {like} her mother's voice. | Giọng bạn ấy giống giọng mẹ. | different, same as to
# Different from | different from = khác với
Pop music is different {from} folk music. | Nhạc pop khác với nhạc dân gian. | as, like
My taste in art is {different from} yours. | Gu nghệ thuật của tớ khác bạn. | different as, difference from
# The same as | the same as = giống hệt
Your phone is the same {as} mine. | Điện thoại của bạn giống hệt của tớ. | like, from`,
    { "national anthem": { dung: "They are singing the national anthem.", dungvi: "Các bạn đang hát quốc ca." }, photography: { dung: "His hobby is photography.", dungvi: "Sở thích của bạn ấy là nhiếp ảnh." } });

  U(5, `
# monan | Món ăn
omelette | /ˈɒmlət/ | trứng tráng | - | trungop | *I made an {omelette} with three eggs. | Tớ làm món trứng tráng với ba quả trứng. | eel, onion
pancakes | /ˈpænkeɪks/ | bánh kếp | s | pancakes | *We eat {pancakes} with butter and honey. | Chúng tớ ăn bánh kếp với bơ và mật ong. | shrimp, spring rolls
pie | /paɪ/ | bánh nướng có nhân | a | banhnuong | *Mum is baking an apple {pie}. | Mẹ đang nướng bánh nhân táo. | soup, noodles
toast | /təʊst/ | bánh mì nướng | 0 | banhmichao | *I have {toast} and butter for breakfast. | Bữa sáng tớ ăn bánh mì nướng với bơ. | beef, shrimp
noodles | /ˈnuːdlz/ | mì, bún, phở | s | noodles | *Pho has rice {noodles} with beef or chicken. | Phở có bánh phở ăn với thịt bò hoặc gà. | pancakes, spring rolls
soup | /suːp/ | canh, súp | 0 | soup | *Be careful! The {soup} is very hot. | Cẩn thận nhé! Canh nóng lắm. | pie, butter
spring rolls | /ˌsprɪŋ ˈrəʊlz/ | nem rán, chả giò | s | nemran | *My grandmother's {spring rolls} are delicious. | Nem rán bà tớ làm rất ngon. | noodles, pancakes
# nguyenlieu | Nguyên liệu
beef | /biːf/ | thịt bò | 0 | thitbo | *We need some {beef} to make pho bo. | Chúng ta cần ít thịt bò để nấu phở bò. | flour, butter
pork | /pɔːk/ | thịt lợn | 0 | thitlon | *We get {pork} from pigs. | Thịt lợn là thịt từ con lợn. | flour, shrimp
shrimp | /ʃrɪmp/ | tôm | 0 | tom | *Boats catch fish and {shrimp} in the sea. | Tàu thuyền đánh bắt cá và tôm ngoài biển. | flour, butter
eel | /iːl/ | con lươn | a | luon | *An {eel} is long and thin like a snake. | Con lươn dài và mảnh như con rắn. | onion, omelette
butter | /ˈbʌtə/ | bơ | 0 | bo | *Put some {butter} on the bread. | Phết ít bơ lên bánh mì. | beef, flour
flour | /ˈflaʊə/ | bột mì | 0 | botmi | *You need {flour} to make bread. | Cần có bột mì để làm bánh mì. | shrimp, sauce
salt | /sɔːlt/ | muối | 0 | muoi | *Add a little {salt} to the soup. | Cho thêm một chút muối vào canh. | flour, eel
onion | /ˈʌnjən/ | hành tây | a | onion | *Cut the {onion} into small pieces. | Cắt hành tây thành miếng nhỏ. | butter, sauce
sauce | /sɔːs/ | nước xốt, nước chấm | 0 | nuocsot | *I like tomato {sauce} on my pasta. | Tớ thích mì ống có xốt cà chua. | butter, salt
recipe | /ˈresəpi/ | công thức nấu ăn | a | congthuc | *Follow the {recipe} to make this cake. | Làm theo công thức để làm bánh này. | sauce, flour
# uong | Đồ uống
lemonade | /ˌleməˈneɪd/ | nước chanh | 0 | nuocchanh | *We make {lemonade} with lemons and sugar. | Chúng tớ pha nước chanh với chanh và đường. | green tea, mineral water
green tea | /ˌɡriːn ˈtiː/ | trà xanh | 0 | tea | *My grandparents drink hot {green tea} every day. | Ông bà tớ uống trà xanh nóng mỗi ngày. | lemonade, mineral water
mineral water | /ˈmɪnərəl ˌwɔːtə/ | nước khoáng | 0 | nuockhoang | *{Mineral water} is clear and has no sugar. | Nước khoáng trong suốt và không có đường. | Green tea, Lemonade
`, `
# Từ hay dùng | Từ không vẽ được thành hình
What {ingredients} do we need for this dish? | Món này cần những nguyên liệu gì? | tablespoons, drinks | ingredient = nguyên liệu
Add one {teaspoon} of salt. | Cho một thìa cà phê muối. | bottle, slice | teaspoon = thìa cà phê (nhỏ)
We have {roast} chicken for dinner. It's cooked in the oven. | Bữa tối có gà quay, nướng trong lò. | boiled, raw | roast = quay, nướng
Bun cha is my favourite {dish}. | Bún chả là món ăn tớ thích nhất. | recipe, butter | dish = món ăn
{Fried} food has a lot of oil. | Đồ chiên có nhiều dầu mỡ. | Boiled, Fresh | fried = chiên, rán
# Some, a lot of, lots of | Dùng với cả danh từ đếm được số nhiều và không đếm được, trong câu khẳng định
There is {some} butter in the fridge. | Có ít bơ trong tủ lạnh. | a, many
We need {a lot of} eggs for the party. | Ta cần nhiều trứng cho bữa tiệc. | much, a
She drinks {lots of} water every day. | Bạn ấy uống nhiều nước mỗi ngày. | many, a lot
There are {some} apples on the table. | Có mấy quả táo trên bàn. | a, much
# Any | Dùng trong câu hỏi và câu phủ định
We don't have {any} flour. | Nhà mình không còn bột mì. | some, a
Is there {any} milk left? | Còn chút sữa nào không? | many, a
# How many, how much | How many + danh từ đếm được số nhiều; How much + không đếm được
How {many} onions do we need? | Ta cần bao nhiêu củ hành tây? | much, a lot
How {much} beef do you want? | Bạn muốn bao nhiêu thịt bò? | many, some
How {much} is a bowl of noodles? – 40,000 dong. | Một bát phở bao nhiêu tiền? – 40.000 đồng. | many, long | Hỏi giá tiền: How much.`,
    { omelette: { dung: "This is an omelette.", dungvi: "Đây là món trứng tráng." } });

  U(6, `
# noi | Các nơi trong trường
library | /ˈlaɪbrəri/ | thư viện | a | library | *We borrow books from the {library}. | Chúng tớ mượn sách ở thư viện. | canteen, gym
canteen | /kænˈtiːn/ | căng tin | a | cantin | *We have lunch in the {canteen}. | Chúng tớ ăn trưa ở căng tin. | library, laboratory
laboratory | /ləˈbɒrətri/ | phòng thí nghiệm | a | phongthinghiem | *We do experiments in the {laboratory}. | Chúng tớ làm thí nghiệm trong phòng thí nghiệm. | canteen, playground
computer room | /kəmˈpjuːtə ruːm/ | phòng máy tính | a | phongmay | *We learn IT in the {computer room}. | Chúng tớ học Tin học ở phòng máy. | playground, canteen
gym | /dʒɪm/ | nhà thể chất | a | nhathechat | *We have PE lessons in the {gym}. | Chúng tớ học Thể dục ở nhà thể chất. | library, canteen
playground | /ˈpleɪɡraʊnd/ | sân chơi | a | playground | *There are slides and swings in the {playground}. | Ở sân chơi có cầu trượt và xích đu. | library, laboratory
sports field | /ˈspɔːts fiːld/ | sân vận động ngoài trời | a | sanbong | *The boys are playing football on the {sports field}. | Các bạn nam đang đá bóng trên sân. | school garden, canteen
school garden | /ˌskuːl ˈɡɑːdn/ | vườn trường | a | vuontruong | *We grow vegetables in the {school garden}. | Chúng tớ trồng rau trong vườn trường. | sports field, computer room
# do | Đồ dùng và việc học
projector | /prəˈdʒektə/ | máy chiếu | a | mayphongchieu | *The teacher shows pictures with a {projector}. | Cô giáo chiếu hình bằng máy chiếu. | microscope, exam
microscope | /ˈmaɪkrəskəʊp/ | kính hiển vi | a | kinhhienvi | *We look at small things through a {microscope}. | Chúng tớ nhìn những vật nhỏ qua kính hiển vi. | projector, exam
entrance exam | /ˈentrəns ɪɡˌzæm/ | kì thi đầu vào | - | dethi | *You have to pass an {entrance exam} to study there. | Phải đỗ kì thi đầu vào mới được học ở đó. | sports field, projector
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Our school has modern {facilities}: a gym, a pool and a library. | Trường tớ có cơ sở vật chất hiện đại: nhà thể chất, bể bơi và thư viện. | exams, services | facility = cơ sở vật chất
{Gifted} students are very good at a subject. | Học sinh năng khiếu rất giỏi một môn. | Royal, Private | gifted = có năng khiếu
Chu Van An is a {well-known} school. Everyone knows it. | Chu Văn An là ngôi trường nổi tiếng, ai cũng biết. | quiet, midterm | well-known = nổi tiếng
We take a {midterm} test in the middle of the term. | Chúng tớ làm bài kiểm tra giữa kì. | royal, talented | midterm = giữa kì
Do you go to a state school or a {private} school? | Bạn học trường công hay trường tư? | gifted, outdoor | private = tư thục, riêng tư
We join many {outdoor} activities like camping. | Chúng tớ tham gia nhiều hoạt động ngoài trời như cắm trại. | indoor, private | outdoor = ngoài trời
My school is a lower {secondary} school. | Trường tớ là trường trung học cơ sở. | primary, gifted | lower secondary school = trường THCS
The internet is a great {resource} for learning. | Mạng là nguồn tài liệu học tập tuyệt vời. | canteen, exam | resource = nguồn tài liệu, tài nguyên
# Giới từ chỉ thời gian | at + giờ; on + ngày, thứ; in + buổi, tháng, mùa, năm
School starts {at} 7 o'clock. | Trường vào học lúc 7 giờ. | in, on
We have English {on} Monday. | Chúng tớ có tiết tiếng Anh vào thứ Hai. | in, at
Our school year begins {in} September. | Năm học bắt đầu vào tháng Chín. | on, at
They built this school {in} 1908. | Người ta xây trường này năm 1908. | at, on
I do my homework {in} the evening. | Tớ làm bài tập vào buổi tối. | on, at
We visited the school {on} May 5th. | Chúng tớ thăm trường vào ngày 5 tháng Năm. | in, at
We have a school trip {at} the weekend. | Cuối tuần chúng tớ có chuyến đi của trường. | with, of
# Giới từ chỉ nơi chốn | at + địa điểm; on + bề mặt, tầng; in + không gian, thành phố
Our classroom is {on} the second floor. | Lớp tớ ở tầng ba. | in, at
There are thirty students {in} my class. | Lớp tớ có ba mươi học sinh. | on, at
There is a map {on} the wall. | Có tấm bản đồ trên tường. | in, at
My school is {in} Da Nang. | Trường tớ ở Đà Nẵng. | on, at
I'll meet you {at} the bus stop. | Tớ sẽ gặp bạn ở trạm xe buýt. | on, of`,
    { "entrance exam": { dung: "This is an entrance exam.", dungvi: "Đây là bài thi đầu vào." } });

  U(7, `
# duong | Trên đường
traffic jam | /ˈtræfɪk dʒæm/ | tắc đường | a | tacduong | *We were late because of a {traffic jam}. | Chúng tớ đến muộn vì tắc đường. | zebra crossing, seat belt
zebra crossing | /ˌzebrə ˈkrɒsɪŋ/ | vạch kẻ qua đường | a | qua-vach | *Cross the street at the {zebra crossing}. | Hãy sang đường ở vạch kẻ. | traffic jam, seat belt
pavement | /ˈpeɪvmənt/ | vỉa hè | a | viahe | *Walk on the {pavement}, not on the road. | Đi bộ trên vỉa hè, đừng đi dưới lòng đường. | traffic jam, seat belt
traffic lights | /ˈtræfɪk laɪts/ | đèn giao thông | s | light | *Stop when the {traffic lights} are red. | Dừng lại khi đèn giao thông màu đỏ. | handlebars, road signs
road signs | /ˈrəʊd saɪnz/ | biển báo giao thông | s | bienbao | *{Road signs} tell drivers what to do. | Biển báo cho tài xế biết phải làm gì. | Handlebars, Seat belts
bumpy road | /ˌbʌmpi ˈrəʊd/ | đường xóc, gồ ghề | a | duongxoc | *It's hard to drive on this {bumpy road}. | Lái xe trên con đường xóc này rất khó. | zebra crossing, seat belt
no cycling | /ˌnəʊ ˈsaɪklɪŋ/ | cấm đi xe đạp | - | camxedap | *This sign means "{no cycling}". | Biển này nghĩa là "cấm đi xe đạp". | turn left, go straight
# nguoi | Người và phương tiện
pedestrian | /pəˈdestriən/ | người đi bộ | - | nguoidibo | *Every {pedestrian} should use the zebra crossing. | Người đi bộ nào cũng nên đi ở vạch kẻ. | driver, passenger
passenger | /ˈpæsɪndʒə/ | hành khách | - | hanhkhach | *Each {passenger} on this bus has a seat. | Hành khách nào trên xe buýt này cũng có ghế. | pedestrian, driver
seat belt | /ˈsiːt belt/ | dây an toàn | a | daiantoan | *Wear your {seat belt} in the car. | Hãy thắt dây an toàn khi ngồi ô tô. | helmet, pavement
helmet | /ˈhelmɪt/ | mũ bảo hiểm | a | helmet | *Wear a {helmet} when you ride a motorbike. | Đội mũ bảo hiểm khi đi xe máy. | seat belt, pavement
handlebars | /ˈhændlbɑːz/ | tay lái, ghi đông | s | taylai | *Hold the {handlebars} with both hands. | Giữ tay lái bằng cả hai tay. | traffic lights, road signs
plane | /pleɪn/ | máy bay | a | plane | *We flew to Phu Quoc by {plane}. | Chúng tớ đi Phú Quốc bằng máy bay. | train, bike
`, `
# Từ hay dùng | Từ không vẽ được thành hình
You must {obey} traffic rules. | Bạn phải tuân thủ luật giao thông. | break, forget | obey = tuân theo
The police {fined} him for driving too fast. | Cảnh sát phạt tiền ông ấy vì lái quá nhanh. | carried, thanked | fine = phạt tiền
Cars, buses and bikes are all {vehicles}. | Ô tô, xe buýt và xe đạp đều là phương tiện. | signals, roofs | vehicle = phương tiện giao thông
What is the {distance} between Ha Noi and Hai Phong? | Khoảng cách giữa Hà Nội và Hải Phòng là bao nhiêu? | safety, signal | distance = khoảng cách
Road {safety} is important for everyone. | An toàn giao thông quan trọng với mọi người. | jam, danger | safety = sự an toàn
Give a {signal} before you turn left. | Hãy ra tín hiệu trước khi rẽ trái. | fine, roof | signal = tín hiệu
Keep in the right {lane}. | Hãy đi đúng làn đường. | seat, roof | lane = làn đường
# It chỉ khoảng cách | It is (about) + số + kilometres / metres + from … to …
{It} is about two kilometres from my house to school. | Từ nhà tớ đến trường khoảng 2 ki-lô-mét. | There, This
How {far} is it from here to the station? | Từ đây đến nhà ga bao xa? | long, much
It is 100 km {from} Ha Noi {to} Hai Phong. | Hà Nội cách Hải Phòng 100 km. | at, of
How far is it? – {It's} five kilometres. | Bao xa? – Năm ki-lô-mét. | They're, There's
# Should, shouldn't | should + động từ nguyên = nên; shouldn't = không nên
You {should} look both ways before you cross. | Bạn nên nhìn hai bên trước khi sang đường. | shouldn't, should to
You {shouldn't} use your phone while driving. | Không nên dùng điện thoại khi lái xe. | should, don't should
He should {slow} down here. | Anh ấy nên đi chậm lại ở đây. | slows, slowing
{Should} children sit in the front seat? – No. | Trẻ em có nên ngồi ghế trước không? – Không. | Do, Are
She {shouldn't ride} her bike so fast. | Bạn ấy không nên đạp xe nhanh thế. | shouldn't rides, doesn't should ride
# Hỏi cách đi lại | by + phương tiện; on foot = đi bộ
I go to school {by} bus. | Tớ đi học bằng xe buýt. | on, with
He goes to work {on} foot. | Ông ấy đi bộ đi làm. | by, with`,
    { "no cycling": { dung: "The sign says no cycling.", dungvi: "Biển báo cấm đi xe đạp." }, pedestrian: { dung: "This is a pedestrian on the road.", dungvi: "Đây là người đi bộ trên đường." }, passenger: { dung: "This is a passenger on a bus.", dungvi: "Đây là hành khách trên xe buýt." } });

  U(8, `
# loai | Các loại phim
comedy | /ˈkɒmədi/ | phim hài | a | ph-hai | *This {comedy} made everyone laugh. | Bộ phim hài này làm ai cũng cười. | horror film, documentary
horror film | /ˈhɒrə fɪlm/ | phim kinh dị | a | ph-kinhdi | *There are ghosts in this {horror film}. | Phim kinh dị này có ma. | comedy, documentary
documentary | /ˌdɒkjuˈmentri/ | phim tài liệu | a | ph-tailieu | *We watched a {documentary} about real penguins. | Chúng tớ xem phim tài liệu về chim cánh cụt thật. | horror film, comedy
science fiction film | /ˌsaɪəns ˈfɪkʃn fɪlm/ | phim khoa học viễn tưởng | a | ph-vientuong | *Robots and aliens are in this {science fiction film}. | Phim khoa học viễn tưởng này có người máy và người ngoài hành tinh. | documentary, comedy
fantasy | /ˈfæntəsi/ | phim kì ảo, thần thoại | a | ph-kiao | *This {fantasy} is about a wizard and a dragon. | Bộ phim kì ảo này kể về phù thủy và con rồng. | documentary, comedy
# nguoi | Người và đồ vật
director | /dəˈrektə/ | đạo diễn | a | daodien | *The {director} tells the actors what to do. | Đạo diễn chỉ cho diễn viên phải làm gì. | wizard, poster
film star | /ˈfɪlm stɑː/ | ngôi sao điện ảnh | a | filmstar | *She is a famous {film star}. | Cô ấy là ngôi sao điện ảnh nổi tiếng. | wizard, cinema
wizard | /ˈwɪzəd/ | phù thủy (nam) | a | phuthuy | *The {wizard} in this film can do magic. | Ông phù thủy trong phim biết làm phép thuật. | director, twin
twins | /twɪnz/ | cặp sinh đôi | s | sinhdoi | *The two boys look the same. They are {twins}. | Hai bạn nam trông giống nhau. Hai bạn là anh em sinh đôi. | posters, wizards
poster | /ˈpəʊstə/ | áp phích | a | apphich | *The {poster} says the film starts at 8 p.m. | Áp phích ghi phim chiếu lúc 8 giờ tối. | wizard, cinema
cinema | /ˈsɪnəmə/ | rạp chiếu phim | a | cinema | *Let's watch a film at the {cinema}. | Mình ra rạp xem phim đi. | poster, wizard
# camxuc | Cảm xúc về bộ phim
frightening | /ˈfraɪtnɪŋ/ | đáng sợ | - | dangso | *The film was so {frightening} that I closed my eyes. | Phim đáng sợ quá làm tớ nhắm mắt lại. | dull, moving
moving | /ˈmuːvɪŋ/ | cảm động | - | camdong | *The film was so {moving} that I cried. | Phim cảm động quá làm tớ khóc. | dull, boring
dull | /dʌl/ | buồn tẻ, chán | - | nhamchan | *The film was so {dull} that I nearly fell asleep. | Phim chán đến mức tớ suýt ngủ gật. | moving, frightening
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The story is {gripping}. I couldn't stop watching. | Câu chuyện hấp dẫn quá, tớ không rời mắt được. | dull, confusing | gripping = hấp dẫn, lôi cuốn
I didn't understand the ending. It was {confusing}. | Tớ không hiểu đoạn kết. Nó thật khó hiểu. | enjoyable, funny | confusing = khó hiểu, rối
The {acting} was great. The actors were so real. | Diễn xuất rất hay. Các diễn viên như thật. | poster, ticket | acting = diễn xuất
This film is too {violent} for children. People fight all the time. | Phim này quá bạo lực với trẻ em, toàn cảnh đánh nhau. | dull, enjoyable | violent = bạo lực
I read a {review} before I choose a film. | Tớ đọc bài đánh giá trước khi chọn phim. | wizard, seat | review = bài đánh giá
Don't miss it! It's a {must-see}. | Đừng bỏ lỡ! Phim này nhất định phải xem. | survey, star | must-see = phim đáng xem
The news was {shocking}. Nobody believed it. | Tin đó gây sốc, không ai tin nổi. | relaxing, dull | shocking = gây sốc
We had an {enjoyable} evening at the cinema. | Chúng tớ có một buổi tối vui vẻ ở rạp. | enjoy, violent | enjoyable = thú vị, vui
# Although, though | although / though + câu: mặc dù…, (không dùng thêm but)
{Although} the film was long, I enjoyed it. | Mặc dù phim dài, tớ vẫn thích. | However, Because
{Though} he is young, he acts very well. | Dù còn nhỏ, bạn ấy diễn rất hay. | But, So
I liked the film {although} the ending was sad. | Tớ thích phim dù kết buồn. | however, despite
Although it was raining, {we went} to the cinema. | Mặc dù trời mưa, chúng tớ vẫn đi xem phim. | but we went, so we went | Đã có although thì không dùng but.
# However | However đứng đầu câu mới, sau nó có dấu phẩy: tuy nhiên
The film is old. {However}, it is still popular. | Phim cũ rồi. Tuy nhiên, nó vẫn được ưa thích. | Although, Because
The actors are famous. {However}, the film is dull. | Diễn viên nổi tiếng. Tuy nhiên, phim lại chán. | Though, So
I wanted to go. {However}, there were no tickets left. | Tớ muốn đi. Tuy nhiên, đã hết vé. | Although, And
# Tính từ đuôi ing, ed | ing: tả vật, việc; ed: tả cảm xúc của người
The film was very {interesting}. | Bộ phim rất hay. | interested, interest
I was {bored}, so I left early. | Tớ thấy chán nên về sớm. | boring, bore
We were {frightened} by the ghost. | Chúng tớ sợ con ma. | frightening, frighten`,
    cau("This film is |Bộ phim này |frightening=đáng sợ|moving=cảm động|dull=buồn tẻ"));

  U(9, `
# lehoi | Các lễ hội
Mid-Autumn Festival | /ˌmɪd ˈɔːtəm ˌfestɪvl/ | Tết Trung thu | - | trungthu | *Children carry lanterns at the {Mid-Autumn Festival}. | Trẻ em rước đèn vào Tết Trung thu. | fireworks display, parade
Easter eggs | /ˈiːstər eɡz/ | trứng Phục sinh | s | trungphucsinh | *Children look for {Easter eggs} in the garden. | Trẻ em đi tìm trứng Phục sinh trong vườn. | moon cakes, costumes
pumpkin lantern | /ˈpʌmpkɪn ˌlæntən/ | đèn lồng bí ngô | a | den-bi | *We carve a {pumpkin lantern} for Halloween. | Chúng tớ khắc đèn bí ngô cho lễ Halloween. | moon cake, float
fireworks display | /ˈfaɪəwɜːks dɪˌspleɪ/ | màn bắn pháo hoa | a | banphao | *We watched a colourful {fireworks display} at midnight. | Chúng tớ xem bắn pháo hoa rực rỡ lúc nửa đêm. | folk dance, pumpkin lantern
moon cakes | /ˈmuːn keɪks/ | bánh trung thu | s | banhtt | *We eat {moon cakes} under the full moon. | Chúng tớ ăn bánh trung thu dưới trăng rằm. | costumes, Easter eggs
# hoatdong | Hoạt động trong lễ hội
parade | /pəˈreɪd/ | đoàn diễu hành | a | dieuhanh | *People play drums in the {parade}. | Mọi người đánh trống trong đoàn diễu hành. | feast, moon cake
float | /fləʊt/ | xe diễu hành (xe hoa) | a | xehoa | *The queen is standing on a {float} with flowers. | Nữ hoàng đứng trên chiếc xe hoa. | feast, lantern
folk dance | /ˈfəʊk dɑːns/ | điệu múa dân gian | a | mua-dan-gian | *The women are performing a {folk dance}. | Các cô đang biểu diễn một điệu múa dân gian. | feast, fireworks display
costumes | /ˈkɒstjuːmz/ | trang phục hóa trang | s | hoatrang | *The children are wearing funny {costumes}. | Các bạn nhỏ mặc đồ hóa trang ngộ nghĩnh. | feasts, moon cakes
feast | /fiːst/ | bữa tiệc lớn | a | tiectaon | *We have a big {feast} with turkey at Thanksgiving. | Vào lễ Tạ ơn chúng tớ có bữa tiệc lớn với gà tây. | parade, float
candy | /ˈkændi/ | kẹo | 0 | keo-ngot | *Children ask for {candy} at Halloween. | Trẻ em đi xin kẹo vào Halloween. | feast, costumes
lanterns | /ˈlæntənz/ | đèn lồng | s | denlong | *There are red {lanterns} in Hoi An. | Ở Hội An có những chiếc đèn lồng đỏ. | moon cakes, Easter eggs
`, `
# Từ hay dùng | Từ không vẽ được thành hình
We {decorate} our house with flowers. | Chúng tớ trang trí nhà bằng hoa. | carve, feature | decorate = trang trí
They {carve} pumpkins with a knife. | Họ khắc bí ngô bằng dao. | wear, feature | carve = chạm khắc
Many people {take part} in the festival. | Nhiều người tham gia lễ hội. | take off, look after | take part in = tham gia
The dove is a {symbol} of peace. | Chim bồ câu là biểu tượng của hòa bình. | costume, feast | symbol = biểu tượng
The show was {disappointing}. It wasn't good. | Buổi diễn đáng thất vọng, không hay. | exciting, colourful | disappointing = gây thất vọng
The festival {features} music and dancing. | Lễ hội có phần chính là ca nhạc và nhảy múa. | carves, disappoints | feature = có, trình diễn (điểm nổi bật)
Five kinds of fruit bring {prosperity} to the family. | Mâm ngũ quả mang thịnh vượng đến gia đình. | disappointment, costumes | prosperity = sự thịnh vượng
{Dutch} people love tulips. | Người Hà Lan yêu hoa tu-líp. | Netherlands, Holland | Dutch = thuộc Hà Lan
# Câu hỏi Yes / No với be | Am / Is / Are / Was / Were + chủ ngữ…?
{Is} Tet the biggest festival in Viet Nam? | Tết có phải lễ hội lớn nhất ở Việt Nam không? | Does, Are
{Were} you at the parade yesterday? | Hôm qua bạn có ở buổi diễu hành không? | Did, Was
Are they wearing costumes? – Yes, they {are}. | Họ có mặc đồ hóa trang không? – Có. | do, wear
# Câu hỏi Yes / No với do | Do / Does / Did + chủ ngữ + động từ nguyên…?
{Do} children get candy at Halloween? | Trẻ em có được kẹo vào Halloween không? | Are, Does
{Does} she like folk dances? | Bạn ấy có thích múa dân gian không? | Do, Is
{Did} you see the fireworks last night? | Tối qua bạn có xem pháo hoa không? | Were, Do
Did you enjoy the feast? – Yes, I {did}. | Bạn có thích bữa tiệc không? – Có. | do, enjoyed
Does he {live} in the Netherlands? | Bạn ấy có sống ở Hà Lan không? | lives, living
# Câu hỏi Yes / No với can, will | Can / Will + chủ ngữ + động từ nguyên…?
{Can} you make moon cakes? | Bạn có biết làm bánh trung thu không? | Are, Does
{Will} there be a float parade this year? | Năm nay sẽ có diễu hành xe hoa chứ? | Does, Is
Will you join us? – No, I {won't}. | Bạn tham gia cùng chúng tớ chứ? – Không. | don't, am not`,
    { "Mid-Autumn Festival": { dung: "This is the Mid-Autumn Festival.", dungvi: "Đây là Tết Trung thu." } });

  U(10, `
# nguon | Các nguồn năng lượng
solar energy | /ˌsəʊlər ˈenədʒi/ | năng lượng mặt trời | - | tamnangluong | *These panels turn sunlight into {solar energy}. | Những tấm pin này biến ánh nắng thành năng lượng mặt trời. | wind energy, coal
wind energy | /ˈwɪnd ˌenədʒi/ | năng lượng gió | - | diengio | *We get {wind energy} from these tall machines. | Ta có năng lượng gió nhờ những cỗ máy cao này. | solar energy, oil
hydro energy | /ˈhaɪdrəʊ ˌenədʒi/ | năng lượng nước (thủy điện) | - | thuydien | *{Hydro energy} comes from moving water. | Năng lượng thủy điện có từ dòng nước chảy. | Nuclear energy, Solar energy
nuclear energy | /ˌnjuːkliər ˈenədʒi/ | năng lượng hạt nhân | - | hatnhan | *{Nuclear energy} can be dangerous. | Năng lượng hạt nhân có thể nguy hiểm. | Wind energy, Solar energy
coal | /kəʊl/ | than đá | 0 | thanda | *{Coal} is black and it makes the air dirty. | Than đá màu đen và làm bẩn không khí. | Wind, Sunlight
oil | /ɔɪl/ | dầu mỏ | 0 | daumo | *Cars and planes run on {oil}. | Ô tô và máy bay chạy bằng dầu. | coal, sunlight
# tietkiem | Dùng và tiết kiệm năng lượng
electricity | /ɪˌlekˈtrɪsəti/ | điện | 0 | dienluc | *TVs and computers use {electricity}. | Ti vi và máy tính dùng điện. | coal, taps
light bulb | /ˈlaɪt bʌlb/ | bóng đèn | a | bongden | *Change this old {light bulb}, please. | Hãy thay bóng đèn cũ này. | tap, bus
tap | /tæp/ | vòi nước | a | khoavoi | *Water is coming out of the {tap}. | Nước đang chảy ra từ vòi. | light bulb, coal
turn off the tap | /ˌtɜːn ɒf ðə ˈtæp/ | khóa vòi nước | - | tatvoi | *{Turn off the tap} when you brush your teeth. | Khóa vòi nước khi đánh răng. | Turn off the lights, Take the bus
turn off the lights | /ˌtɜːn ɒf ðə ˈlaɪts/ | tắt đèn | - | tatden | *{Turn off the lights} when you go out. | Tắt đèn khi bạn ra ngoài. | Turn off the tap, Take the bus
ride a bike | /ˌraɪd ə ˈbaɪk/ | đi xe đạp | - | tietkiem | *{Ride a bike} for short trips. It saves energy. | Đi xe đạp khi đi gần, sẽ tiết kiệm năng lượng. | Take a taxi, Turn off the tap
take the bus | /ˌteɪk ðə ˈbʌs/ | đi xe buýt | - | di-bus | *{Take the bus} to school. Don't go by car. | Đi học bằng xe buýt, đừng đi ô tô riêng. | Turn off the tap, Ride a bike
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Wind and sunlight are {renewable} sources. They never run out. | Gió và ánh nắng là nguồn tái tạo, không bao giờ cạn. | limited, dirty | renewable = có thể tái tạo
Coal is {non-renewable}. One day it will run out. | Than đá không tái tạo được, một ngày sẽ cạn. | available, clean | non-renewable = không thể tái tạo
Oil is {limited}. We can't use it forever. | Dầu mỏ có hạn, không thể dùng mãi. | renewable, free | limited = có hạn
We should {replace} old light bulbs with new ones. | Ta nên thay bóng đèn cũ bằng bóng mới. | overheat, produce | replace = thay thế
Wind farms {produce} a lot of electricity. | Các trang trại gió sản xuất ra nhiều điện. | reduce, waste | produce = sản xuất, tạo ra
We should {reduce} the use of electricity at home. | Ta nên giảm dùng điện ở nhà. | replace, waste | reduce = giảm
Solar power is {available} everywhere there is sun. | Ở đâu có nắng là có sẵn điện mặt trời. | limited, nuclear | available = có sẵn
The Sun is a clean {source} of energy. | Mặt Trời là nguồn năng lượng sạch. | tap, bulb | source = nguồn
# Thì hiện tại tiếp diễn | am / is / are + động từ thêm ing: việc đang xảy ra lúc nói hoặc quanh thời điểm này
Look! They {are putting} solar panels on the roof. | Nhìn kìa! Họ đang lắp pin mặt trời lên mái. | put, is putting
My father {is repairing} the light now. | Bố tớ đang sửa đèn. | repairs, are repairing
We {are learning} about energy this week. | Tuần này chúng tớ đang học về năng lượng. | learn, are learn
She {isn't watching} TV at the moment. | Lúc này bạn ấy không xem ti vi. | doesn't watch, isn't watch
{Are} people using more wind energy these days? | Dạo này người ta có đang dùng nhiều năng lượng gió hơn không? | Do, Is
What {are} you doing? – I'm turning off the lights. | Bạn đang làm gì? – Tớ đang tắt đèn. | do, is
Who {is using} the computer? | Ai đang dùng máy tính vậy? | are using, use
# Hiện tại đơn hay tiếp diễn? | Thói quen, sự thật: hiện tại đơn; đang xảy ra: tiếp diễn; know, want, need: không dùng ing
We usually {use} gas for cooking. | Nhà tớ thường dùng ga để nấu ăn. | are using, uses
Listen! The water {is running}. | Nghe này! Nước đang chảy. | runs, run
I {need} a new light bulb. | Tớ cần bóng đèn mới. | am needing, needs`,
    Object.assign(cau("This is |Đây là |solar energy=năng lượng mặt trời|wind energy=năng lượng gió|hydro energy=năng lượng nước|nuclear energy=năng lượng hạt nhân", "To save energy, we |Để tiết kiệm, chúng ta |turn off the tap=khóa vòi nước|turn off the lights=tắt đèn|ride a bike=đi xe đạp|take the bus=đi xe buýt")));

  U(11, `
# tuonglai | Phương tiện tương lai
bamboo-copter | /ˌbæmˈbuː ˌkɒptə/ | chong chóng tre | a | chongchongtre | *With a {bamboo-copter} on your head, you can fly. | Đội chong chóng tre lên đầu là bạn có thể bay. | walkcar, hyperloop
hyperloop | /ˈhaɪpəluːp/ | tàu siêu tốc trong ống | a | tauong | *A {hyperloop} travels very fast in a tube. | Tàu siêu tốc chạy rất nhanh trong ống. | walkcar, solowheel
SkyTran | /ˈskaɪtræn/ | tàu treo SkyTran | - | khoangtreo | *{SkyTran} cars move under a rail in the sky. | Các khoang SkyTran chạy dưới đường ray trên cao. | Walkcar, Solowheel
solowheel | /ˈsəʊləʊwiːl/ | xe điện một bánh | a | motbanh | *A {solowheel} has only one wheel. | Xe điện một bánh chỉ có một bánh. | hyperloop, flying car
walkcar | /ˈwɔːkkɑː/ | ván điện đứng | a | vandung | *A {walkcar} is so small that you can put it in your bag. | Ván điện đứng nhỏ đến mức cho được vào túi. | flying car, hyperloop
flying car | /ˌflaɪɪŋ ˈkɑː/ | ô tô bay | a | xebay | *A {flying car} can go over traffic jams. | Ô tô bay có thể bay qua chỗ tắc đường. | solowheel, walkcar
driverless car | /ˈdraɪvələs kɑː/ | ô tô không người lái | a | khongnguoilai | *You can sleep in a {driverless car}. It drives itself. | Bạn có thể ngủ trong ô tô không người lái, xe tự chạy. | solowheel, bamboo-copter
solar-powered ship | /ˌsəʊlə ˌpaʊəd ˈʃɪp/ | tàu thủy chạy bằng năng lượng mặt trời | a | taumattroi | *A {solar-powered ship} gets energy from the sun. | Tàu chạy bằng năng lượng mặt trời lấy năng lượng từ nắng. | solowheel, walkcar
teleporter | /ˈtelɪpɔːtə/ | máy dịch chuyển tức thời | a | dichchuyen | *A {teleporter} can move you to another place in seconds. | Máy dịch chuyển đưa bạn đến nơi khác trong vài giây. | walkcar, solowheel
# khac | Từ liên quan
fumes | /fjuːmz/ | khói xe | s | khoixe | *The {fumes} from old cars make the air dirty. | Khói từ xe cũ làm bẩn không khí. | pedals, sails
sail | /seɪl/ | cánh buồm; đi thuyền buồm | - | canhbuom | *The wind pushes the {sail} of this boat. | Gió đẩy cánh buồm của con thuyền này. | pedal, fume
pedal | /ˈpedl/ | bàn đạp | - | banhdap | *Push the {pedal} with your foot to make the bike go. | Dùng chân đạp bàn đạp để xe chạy. | sail, roof
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Electric cars are {eco-friendly}. They don't make fumes. | Ô tô điện thân thiện với môi trường, không có khói. | expensive, noisy | eco-friendly = thân thiện với môi trường
This car {runs} on electricity. | Chiếc xe này chạy bằng điện. | sails, walks | run on = chạy bằng (nhiên liệu)
The seats are soft and {comfortable}. | Ghế mềm và thoải mái. | driverless, dirty | comfortable = thoải mái
It is {convenient} to have a bus stop near home. | Có trạm xe buýt gần nhà thật tiện lợi. | difficult, eco-friendly | convenient = tiện lợi
An {economical} car uses very little fuel. | Xe tiết kiệm dùng rất ít nhiên liệu. | expensive, huge | economical = tiết kiệm
On {autopilot}, the plane flies itself. | Ở chế độ lái tự động, máy bay tự bay. | pedal, foot | autopilot = chế độ lái tự động
With a teleporter, you {disappear} here and appear there. | Với máy dịch chuyển, bạn biến mất ở đây và xuất hiện ở kia. | pedal, sail | disappear = biến mất
What {mode} of travel do you like best? | Bạn thích hình thức đi lại nào nhất? | fume, sail | mode of travel = hình thức đi lại
# Thì tương lai đơn | will + động từ nguyên; phủ định won't; câu hỏi: Will + chủ ngữ…?
People {will travel} by flying car in 2060. | Năm 2060 người ta sẽ đi lại bằng ô tô bay. | will travels, travelled
We {won't need} drivers in the future. | Trong tương lai ta sẽ không cần tài xế. | don't will need, won't needs
{Will} hyperloops be popular soon? | Tàu siêu tốc sẽ sớm phổ biến chứ? | Do, Are
How {will} we go to school in 2050? | Năm 2050 ta sẽ đi học bằng gì? | do, are
I think solar-powered ships {will} replace old ships. | Tớ nghĩ tàu năng lượng mặt trời sẽ thay tàu cũ. | are, was
Will it be expensive? – No, it {won't}. | Nó sẽ đắt chứ? – Không. | isn't, doesn't
# Đại từ sở hữu | mine, yours, his, hers, ours, theirs: đứng một mình, không có danh từ theo sau
My bike is old. {Yours} is new. | Xe đạp của tớ cũ. Xe của bạn mới. | Your, You
This isn't my ticket. It's {hers}. | Đây không phải vé của tớ. Vé của bạn ấy. | her, she
Their car is fast, but {ours} is faster. | Xe của họ nhanh, nhưng xe chúng tớ nhanh hơn. | our, us
Is this helmet {his}? | Mũ bảo hiểm này là của bạn ấy à? | him, he
Our school is near here. {Theirs} is far away. | Trường tớ gần đây. Trường các bạn ấy ở xa. | Their, Them
Whose walkcar is this? – It's {mine}. | Ván điện này của ai? – Của tớ. | my, me`,
    { SkyTran: { dung: "This is SkyTran.", dungvi: "Đây là tàu treo SkyTran." }, sail: { dung: "This boat has a sail.", dungvi: "Con thuyền này có cánh buồm." }, pedal: { dung: "This is a bike pedal.", dungvi: "Đây là bàn đạp xe đạp." } });

  U(12, `
# nuoc | Các nước nói tiếng Anh
Australia | /ɒˈstreɪliə/ | nước Úc | - | co-au | *This is the flag of {Australia}. | Đây là lá cờ của nước Úc. | Canada, the USA
Canada | /ˈkænədə/ | nước Ca-na-đa | - | co-ca | *This is the flag of {Canada}. | Đây là lá cờ của Ca-na-đa. | New Zealand, the UK
New Zealand | /ˌnjuː ˈziːlənd/ | nước Niu Di-lân | - | co-nz | *This is the flag of {New Zealand}. | Đây là lá cờ của Niu Di-lân. | Canada, the USA
the UK | /ðə ˌjuː ˈkeɪ/ | Vương quốc Anh | - | co-gb | *This is the flag of {the UK}. | Đây là lá cờ của Vương quốc Anh. | Canada, the USA
the USA | /ðə ˌjuː es ˈeɪ/ | nước Mỹ | - | co-us | *This is the flag of {the USA}. | Đây là lá cờ của nước Mỹ. | Canada, New Zealand
# thaymoi | Cảnh vật và con vật
kangaroo | /ˌkæŋɡəˈruː/ | chuột túi | a | kangaroo | *A {kangaroo} carries its baby in a pocket. | Chuột túi mang con trong cái túi. | penguin, castle
koala | /kəʊˈɑːlə/ | gấu túi | a | koala | *The {koala} sleeps in a tree all day. | Gấu túi ngủ trên cây cả ngày. | kangaroo, penguin
penguin | /ˈpeŋɡwɪn/ | chim cánh cụt | a | penguin | *A {penguin} is a bird, but it can't fly. | Chim cánh cụt là chim nhưng không bay được. | koala, kangaroo
castle | /ˈkɑːsl/ | lâu đài | a | laudai | *This old {castle} is in Scotland. | Tòa lâu đài cổ này ở Xcốt-len. | sunset, tattoo
Big Ben | /ˌbɪɡ ˈben/ | tháp đồng hồ Big Ben | - | tp-london | *{Big Ben} is a big clock tower in London. | Big Ben là tháp đồng hồ lớn ở Luân Đôn. | Canada, Statue of Liberty
Statue of Liberty | /ˌstætʃuː əv ˈlɪbəti/ | tượng Nữ thần Tự do | - | tuongnuthan | *The {Statue of Liberty} is in New York. | Tượng Nữ thần Tự do ở New York. | maple leaf, coastline
maple leaf | /ˈmeɪpl liːf/ | lá phong | a | phongla | *The {maple leaf} is the symbol of Canada. | Lá phong là biểu tượng của Ca-na-đa. | kilt, castle
island country | /ˈaɪlənd ˌkʌntri/ | quốc đảo | - | daoquoc | *New Zealand is an {island country}. There is sea all around it. | Niu Di-lân là một quốc đảo, bốn bề là biển. | maple leaf, castle
coastline | /ˈkəʊstlaɪn/ | đường bờ biển | - | bobien | *Australia has a long and beautiful {coastline}. | Nước Úc có đường bờ biển dài và đẹp. | castle, kilt
sunset | /ˈsʌnset/ | hoàng hôn | a | hoang-hon | *We watched the {sunset} on the beach. | Chúng tớ ngắm hoàng hôn trên bãi biển. | castle, kilt
kilt | /kɪlt/ | váy truyền thống của đàn ông Xcốt-len | a | vayke | *Scottish men wear a {kilt} at festivals. | Đàn ông Xcốt-len mặc váy kẻ vào lễ hội. | tattoo, coastline
tattoo | /təˈtuː/ | hình xăm | a | hinhxam | *He has a star {tattoo} on his arm. | Anh ấy có hình xăm ngôi sao trên cánh tay. | kilt, sunset
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Ottawa is the {capital} of Canada. | Ottawa là thủ đô của Ca-na-đa. | castle, culture | capital = thủ đô
The Maori are the {native} people of New Zealand. | Người Maori là người bản địa của Niu Di-lân. | shining, modern | native = bản địa
We tried some {local} food at the market. | Chúng tớ ăn thử món địa phương ở chợ. | ancient, shining | local = (thuộc) địa phương
I want to learn about the {culture} of Australia. | Tớ muốn tìm hiểu văn hóa nước Úc. | sunset, tattoo | culture = văn hóa
Stonehenge is an {ancient} place. It is 5,000 years old. | Stonehenge là một nơi cổ xưa, đã 5.000 năm tuổi. | modern, local | ancient = cổ xưa
The {landscape} here is green, with mountains and lakes. | Phong cảnh ở đây xanh mát, có núi và hồ. | tattoo, capital | landscape = phong cảnh
To our {amazement}, a kangaroo jumped onto the road. | Chúng tớ kinh ngạc khi một con chuột túi nhảy ra đường. | coastline, capital | to one's amazement = trong sự kinh ngạc
# Mạo từ a, an | Nhắc lần đầu đến một người, một vật bất kì; an đứng trước nguyên âm u, e, o, a, i
She has {an} Australian friend. | Bạn ấy có một người bạn Úc. | a, the two
He is {a} tour guide. | Anh ấy là hướng dẫn viên du lịch. | an, some
New Zealand is {an} island country. | Niu Di-lân là một quốc đảo. | a, some
# Mạo từ the | Thứ duy nhất, đã nhắc đến, tên nước số nhiều hoặc có chữ Kingdom, States; so sánh nhất
London is the capital of {the} UK. | Luân Đôn là thủ đô của Vương quốc Anh. | a, an
Sydney is {the} biggest city in Australia. | Sydney là thành phố lớn nhất nước Úc. | a, an
We saw a castle. {The} castle was 900 years old. | Chúng tớ thấy một lâu đài. Lâu đài đó 900 năm tuổi. | A, An
{The} Moon goes around the Earth. | Mặt Trăng quay quanh Trái Đất. | A, An
They live in {the} USA. | Họ sống ở Mỹ. | a, an
# Không dùng mạo từ | Trước tên hầu hết các nước, thành phố, môn học, môn thể thao, bữa ăn, ngôn ngữ
{Canada} is a very large country. | Ca-na-đa là một nước rất rộng. | The Canada, A Canada
I love playing {football}. | Tớ thích chơi bóng đá. | the football, a football
They speak {English} in New Zealand. | Ở Niu Di-lân người ta nói tiếng Anh. | the English, an English
We had {lunch} at a local restaurant. | Chúng tớ ăn trưa ở một nhà hàng địa phương. | the lunches, a lunches`,
    Object.assign(cau("This is the flag of |Đây là lá cờ của |Australia=nước Úc|Canada=Ca-na-đa|New Zealand=Niu Di-lân|the UK=Vương quốc Anh|the USA=nước Mỹ"), { "Big Ben": { dung: "This is Big Ben.", dungvi: "Đây là tháp Big Ben." }, "Statue of Liberty": { dung: "This is the Statue of Liberty.", dungvi: "Đây là tượng Nữ thần Tự do." }, "island country": { dung: "This is an island country.", dungvi: "Đây là một quốc đảo." }, coastline: { dung: "This is a coastline.", dungvi: "Đây là đường bờ biển." } }));

  boUnit("tieng-anh-7", { so: 10, xepMax: 10, be: true, on: 3 });
})();

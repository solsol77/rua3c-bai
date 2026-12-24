/* Nội dung Tiếng Anh 5, Unit 1–10 (cách ghi ở ../starters/bai.js). Tên unit, từ và mẫu câu theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (5 unit một bài ôn). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["countryside", "This is the countryside.", "Đây là vùng nông thôn."], ["pink", "This is the colour pink.", "Đây là màu hồng."],
   ["active", "He is active.", "Bạn ấy năng động."], ["clever", "He is clever.", "Bạn ấy thông minh."], ["friendly", "He is friendly.", "Bạn ấy thân thiện."], ["helpful", "He is helpful.", "Bạn ấy hay giúp đỡ người khác."],
   ["always", "He always rides his bike.", "Bạn ấy luôn luôn đi xe đạp."], ["usually", "He usually rides his bike.", "Bạn ấy thường xuyên đi xe đạp."], ["often", "He often rides his bike.", "Bạn ấy hay đi xe đạp."], ["sometimes", "He sometimes rides his bike.", "Bạn ấy thỉnh thoảng đi xe đạp."],
   ["ground floor", "The arrow points to the ground floor.", "Mũi tên chỉ vào tầng trệt (tầng một)."], ["first floor", "The arrow points to the first floor.", "Mũi tên chỉ vào tầng hai."], ["second floor", "The arrow points to the second floor.", "Mũi tên chỉ vào tầng ba."], ["third floor", "The arrow points to the third floor.", "Mũi tên chỉ vào tầng bốn."],
   ["go along", "Go along the corridor.", "Hãy đi dọc theo hành lang."], ["go past", "Go past the library.", "Hãy đi qua thư viện."], ["go upstairs", "Go upstairs.", "Hãy đi lên tầng trên."], ["go downstairs", "Go downstairs.", "Hãy đi xuống tầng dưới."],
   ["above", "The ball is above the table.", "Quả bóng ở phía trên cái bàn."], ["beside", "The ball is beside the box.", "Quả bóng ở bên cạnh cái hộp."], ["in front of", "The ball is in front of the box.", "Quả bóng ở phía trước cái hộp."], ["under", "The ball is under the table.", "Quả bóng ở dưới cái bàn."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  /* cùng một kiểu câu: đầu câu | nghĩa đầu câu | từ=nghĩa… */
  ["This is number |Đây là số |twenty-three=23|thirty-eight=38|ninety-three=93|one hundred and sixteen=116",
   "This person is |Người này là người |American=Mỹ|Australian=Úc|Japanese=Nhật Bản|Malaysian=Ma-lai-xi-a"
  ].forEach(function (d) { var c = d.split("|"); c.slice(2).forEach(function (x) { x = x.split("="); them[x[0]] = { dung: c[0] + x[0] + ".", dungvi: c[1] + x[1] + "." }; }); });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["class,teach children", "class,solve maths problems", "city,building", "city,tower", "building,flat", "building,tower", "countryside,go for a walk",
   "usually,often", "usually,always", "active,friendly", "active,helpful", "active,play games", "friendly,helpful", "clever,solve maths problems", "surf the Internet,clever",
   "gardener,grow flowers", "gardener,water the flowers", "grow flowers,water the flowers", "gardener,plant trees", "grow flowers,plant trees", "reporter,report the news", "writer,write stories", "teach children,solve maths problems",
   "building,ground floor", "building,first floor", "building,second floor", "building,third floor", "flat,ground floor", "flat,first floor", "flat,second floor", "flat,third floor", "go past,go for a walk", "go for a walk,walk around the lake",
   "do projects,play games", "play games,play chess", "read books,writer", "read books,write stories", "read books,go past",
   "beside,under", "beside,in front of", "aquarium,watch the fish", "aquarium,dolphin", "funfair,Suoi Tien Theme Park", "campsite,dance around the campfire", "Hoan Kiem Lake,walk around the lake", "Bai Dinh Pagoda,visit the old buildings", "house,visit the old buildings", "house,twenty-three", "house,thirty-eight", "house,ninety-three", "house,one hundred and sixteen", "play the violin,listen to music"
  ].forEach(function (c) {
    c = c.split(","); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  /* rieng: câu Đúng/Sai chỉ dùng trong unit đó */
  var U = function (n, bang, np, rieng) { taoBai("unit-" + n, bang, Object.assign({}, them, rieng), np, "tieng-anh-5"); };
  var nguoi = function (dau, dauvi, ds) {
    var r = {}; ds.forEach(function (x) { var c = x.split("="); r[c[0]] = Object.assign({}, them[c[0]], { dung: dau + c[0] + ".", dungvi: dauvi + c[1] + "." }); }); return r;
  };

  U(1, `
# noi | Lớp học và nơi ở
class | /klɑːs/ | lớp học | a | lophoc | *I'm in this {class}. | Tớ học ở lớp này. | city, dolphin
city | /ˈsɪti/ | thành phố | a | city | *I live in the {city}. | Tớ sống ở thành phố. | countryside, class
countryside | /ˈkʌntrisaɪd/ | vùng nông thôn | - | miennui | *I live in the {countryside}. | Tớ sống ở vùng nông thôn. | city, class
# thich | Những thứ yêu thích
dolphin | /ˈdɒlfɪn/ | con cá heo | a | dolphin | *My favourite animal is the {dolphin}. | Con vật yêu thích của tớ là cá heo. | sandwich, table tennis
pink | /pɪŋk/ | màu hồng | - | mauhong | *My favourite colour is {pink}. | Màu yêu thích của tớ là màu hồng. | sandwich, dolphin
sandwich | /ˈsænwɪdʒ/ | bánh mì kẹp | a | sandwich | *My favourite food is a {sandwich}. | Món ăn yêu thích của tớ là bánh mì kẹp. | dolphin, pink
table tennis | /ˈteɪbl tenɪs/ | bóng bàn | 0 | tabletennis | *My favourite sport is {table tennis}. | Môn thể thao yêu thích của tớ là bóng bàn. | sandwich, pink`, `
# Can you tell me about yourself? | Can you tell me about yourself? = Bạn giới thiệu về bản thân được không?; I'm in Class … = Tớ học lớp …; I live in the … = Tớ sống ở …
Can you {tell} me about yourself? | Bạn giới thiệu về bản thân được không? | tells, telling
Can you tell me about {yourself}? – I'm Nga. | Bạn giới thiệu về bản thân được không? – Tớ là Nga. | you, she
I'm {in} Class 5A. | Tớ học lớp 5A. | on, at
I {live} in the countryside. | Tớ sống ở vùng nông thôn. | lives, living
# What's your favourite …? | What's your favourite …? = … yêu thích của bạn là gì?; It's … = Đó là …
What's your {favourite} sport? – It's table tennis. | Môn thể thao yêu thích của bạn là gì? – Đó là bóng bàn. | yourself, class
What's your favourite {colour}? – It's pink. | Màu yêu thích của bạn là gì? – Đó là màu hồng. | animal, food
What's your favourite {animal}? – It's a dolphin. | Con vật yêu thích của bạn là gì? – Đó là cá heo. | colour, sport`);

  U(2, `
# nha | Các kiểu nhà ở
building | /ˈbɪldɪŋ/ | tòa nhà | a | toanha | *Do you live in this {building}? | Bạn sống ở tòa nhà này à? | house, class
flat | /flæt/ | căn hộ | a | canho | *Do you live in that {flat}? | Bạn sống ở căn hộ kia à? | tower, house
house | /haʊs/ | ngôi nhà | a | house | *Do you live in this {house}? | Bạn sống ở ngôi nhà này à? | flat, tower
tower | /ˈtaʊə/ | tòa tháp | a | thap | *Do you live in that {tower}? | Bạn sống ở tòa tháp kia à? | house, flat
# so | Số nhà
twenty-three | /ˈtwenti θriː/ | số 23 | - | so23 | *The number is {twenty-three}. | Số nhà là 23. | thirty-eight, ninety-three
thirty-eight | /ˈθɜːti eɪt/ | số 38 | - | so38 | *The number is {thirty-eight}. | Số nhà là 38. | twenty-three, ninety-three
ninety-three | /ˈnaɪnti θriː/ | số 93 | - | so93 | *The number is {ninety-three}. | Số nhà là 93. | thirty-eight, one hundred and sixteen
one hundred and sixteen | /wʌn ˈhʌndrəd ənd ˌsɪkˈstiːn/ | số 116 | - | so116 | *The number is {one hundred and sixteen}. | Số nhà là 116. | ninety-three, twenty-three`, `
# Do you live in this / that …? | Do you live in this / that …? = Bạn sống ở … này / kia à?; Yes, I do. / No, I don't. = Đúng rồi. / Không phải.
{Do} you live in this house? | Bạn sống ở ngôi nhà này à? | Are, Does
Do you {live} in that tower? | Bạn sống ở tòa tháp kia à? | lives, living
Do you live in this flat? – Yes, I {do}. | Bạn sống ở căn hộ này à? – Đúng rồi. | don't, am
Do you live in that building? – No, I {don't}. | Bạn sống ở tòa nhà kia à? – Không phải. | do, am not
# What's your address? | What's your address? = Địa chỉ của bạn là gì?; It's 23 … Street. = Đó là số 23 phố …
What's your {address}? | Địa chỉ của bạn là gì? | sport, colour
{What's} your address? – It's 38 Green Street. | Địa chỉ của bạn là gì? – Số 38 phố Green. | Where's, Who's
What's your address? – {It's} 93 River Street. | Địa chỉ của bạn là gì? – Số 93 phố River. | I'm, They're`);

  U(3, `
# quoc | Người nước nào?
American | /əˈmerɪkən/ | người Mỹ | - | nguoi-us | *She's {American}. | Bạn ấy là người Mỹ. | Japanese, Malaysian
Australian | /ɒˈstreɪliən/ | người Úc | - | nguoi-au | *He's {Australian}. | Chú ấy là người Úc. | American, Japanese
Japanese | /ˌdʒæpəˈniːz/ | người Nhật Bản | - | nguoi-jp | *She's {Japanese}. | Cô ấy là người Nhật Bản. | Malaysian, Australian
Malaysian | /məˈleɪʒn/ | người Ma-lai-xi-a | - | nguoi-my | *He's {Malaysian}. | Bạn ấy là người Ma-lai-xi-a. | Australian, American
# tinh | Tính cách
active | /ˈæktɪv/ | năng động | - | nangdong | *He's {active}. He likes sports. | Bạn ấy năng động. Bạn ấy thích thể thao. | clever, Japanese
clever | /ˈklevə/ | thông minh | - | thongminh | *He's {clever}. He's good at maths. | Bạn ấy thông minh. Bạn ấy giỏi toán. | active, friendly
friendly | /ˈfrendli/ | thân thiện | - | thanthien | *He's {friendly}. He always says hello. | Bạn ấy thân thiện. Bạn ấy luôn chào hỏi mọi người. | clever, Malaysian
helpful | /ˈhelpfl/ | hay giúp đỡ | - | giupdo | *He's {helpful}. He helps old people. | Bạn ấy hay giúp đỡ. Bạn ấy giúp người già. | clever, Australian`, `
# What nationality is he / she? | What nationality is he / she? = Bạn ấy là người nước nào?; He's / She's … = Bạn ấy là người …
What {nationality} is he? – He's Japanese. | Bạn ấy là người nước nào? – Bạn ấy là người Nhật Bản. | address, sport
What nationality {is} she? | Bạn ấy là người nước nào? | are, does
What nationality is she? – She's {American}. | Bạn ấy là người nước nào? – Bạn ấy là người Mỹ. | America, from America | America là nước Mỹ, American là người Mỹ.
He's from Australia. He's {Australian}. | Chú ấy đến từ nước Úc. Chú ấy là người Úc. | Australia, Japan | Australia là nước Úc, Australian là người Úc.
# What's he / she like? | What's he / she like? = Bạn ấy là người thế nào?; He's / She's friendly. = Bạn ấy thân thiện.
What's he {like}? – He's active. | Bạn ấy là người thế nào? – Bạn ấy năng động. | likes, from
{What's} she like? – She's clever. | Bạn ấy là người thế nào? – Bạn ấy thông minh. | Where's, Who's
What's Anna like? – {She's} helpful. | Anna là người thế nào? – Bạn ấy hay giúp đỡ người khác. | They're, I'm`);

  U(4, `
# viec | Việc làm lúc rảnh rỗi
go for a walk | /ɡəʊ fər ə wɔːk/ | đi dạo | - | dibo | *I {go for a walk} at the weekend. | Tớ đi dạo vào cuối tuần. | play the violin, surf the Internet
play the violin | /pleɪ ðə ˌvaɪəˈlɪn/ | chơi đàn vi-ô-lông | - | violin | *I {play the violin} in my free time. | Tớ chơi đàn vi-ô-lông lúc rảnh rỗi. | water the flowers, go for a walk
surf the Internet | /sɜːf ði ˈɪntənet/ | lướt mạng Internet | - | luotmang | *I {surf the Internet} in my free time. | Tớ lướt mạng lúc rảnh rỗi. | play the violin, water the flowers
water the flowers | /ˈwɔːtə ðə ˈflaʊəz/ | tưới hoa | - | waterflowers | *I {water the flowers} at the weekend. | Tớ tưới hoa vào cuối tuần. | surf the Internet, go for a walk
# muc | Bao lâu một lần?
always | /ˈɔːlweɪz/ | luôn luôn | - | tanluon | *Look at the ticks. He {always} rides his bike. | Nhìn các dấu tích nhé. Bạn ấy luôn luôn đi xe đạp. | sometimes, often
usually | /ˈjuːʒuəli/ | thường xuyên | - | tanthuong | *Look at the ticks. He {usually} rides his bike. | Nhìn các dấu tích nhé. Bạn ấy thường xuyên đi xe đạp. | sometimes, never
often | /ˈɒfn/ | hay, thường | - | tanhay | *Look at the ticks. He {often} rides his bike. | Nhìn các dấu tích nhé. Bạn ấy hay đi xe đạp. | always, never
sometimes | /ˈsʌmtaɪmz/ | thỉnh thoảng | - | tandoikhi | *Look at the ticks. He {sometimes} rides his bike. | Nhìn các dấu tích nhé. Bạn ấy thỉnh thoảng đi xe đạp. | always, never`, `
# What do you like doing …? | What do you like doing in your free time? = Bạn thích làm gì lúc rảnh rỗi?; I like … (động từ thêm -ing) = Tớ thích …
What do you like {doing} in your free time? | Bạn thích làm gì lúc rảnh rỗi? | do, does
I like {playing} the violin. | Tớ thích chơi đàn vi-ô-lông. | play, plays | Sau I like dùng động từ thêm -ing: I like playing.
I like {watering} the flowers. | Tớ thích tưới hoa. | water, waters | Sau I like dùng động từ thêm -ing: I like watering.
What do you like doing in your {free} time? | Bạn thích làm gì lúc rảnh rỗi? | clever, active
# What do you do at the weekend? | What do you do at the weekend? = Bạn làm gì vào cuối tuần?; I always / usually / often / sometimes … = Tớ luôn luôn / thường xuyên / hay / thỉnh thoảng …
What do you do {at} the weekend? | Bạn làm gì vào cuối tuần? | of, from
What {do} you do at the weekend? | Bạn làm gì vào cuối tuần? | are, does
I often {ride} my bike. | Tớ hay đi xe đạp. | riding, rides`,
    nguoi("They ", "Mọi người ", ["go for a walk=đi dạo", "play the violin=chơi đàn vi-ô-lông", "surf the Internet=lướt mạng", "water the flowers=tưới hoa"]));

  U(5, `
# nghe | Nghề em mơ ước
firefighter | /ˈfaɪəfaɪtə/ | lính cứu hỏa | a | linhchuachay | *I'd like to be a {firefighter}. | Tớ muốn trở thành lính cứu hỏa. | gardener, writer
gardener | /ˈɡɑːdnə/ | người làm vườn | a | lamvuon | *I'd like to be a {gardener}. | Tớ muốn trở thành người làm vườn. | reporter, firefighter
reporter | /rɪˈpɔːtə/ | phóng viên | a | phongvien | *I'd like to be a {reporter}. | Tớ muốn trở thành phóng viên. | writer, gardener
writer | /ˈraɪtə/ | nhà văn | a | nhavan | *I'd like to be a {writer}. | Tớ muốn trở thành nhà văn. | firefighter, reporter
# viec | Việc của từng nghề
grow flowers | /ɡrəʊ ˈflaʊəz/ | trồng hoa | - | tronghoa | *I'd like to {grow flowers}. | Tớ muốn trồng hoa. | teach children, write stories
report the news | /rɪˈpɔːt ðə njuːz/ | đưa tin tức | - | bantin | *I'd like to {report the news}. | Tớ muốn đưa tin tức. | grow flowers, teach children
teach children | /tiːtʃ ˈtʃɪldrən/ | dạy trẻ em | - | daytre | *I'd like to {teach children}. | Tớ muốn dạy trẻ em. | write stories, report the news
write stories | /raɪt ˈstɔːriz/ | viết truyện | - | viettruyen | *I'd like to {write stories}. | Tớ muốn viết truyện. | report the news, grow flowers`, `
# What would you like to be …? | What would you like to be in the future? = Tương lai bạn muốn làm nghề gì?; I'd like to be a … = Tớ muốn trở thành …
What {would} you like to be in the future? | Tương lai bạn muốn làm nghề gì? | are, does
What would you like to {be} in the future? | Tương lai bạn muốn làm nghề gì? | is, are
{I'd} like to be a writer. | Tớ muốn trở thành nhà văn. | I'm, It's | I'd like là viết gọn của I would like.
What would you like to be in the {future}? | Tương lai bạn muốn làm nghề gì? | weekend, address
# Why would you like to be a …? | Why would you like to be a …? = Vì sao bạn muốn trở thành …?; Because I'd like to … = Vì tớ muốn …
{Why} would you like to be a gardener? – Because I'd like to grow flowers. | Vì sao bạn muốn trở thành người làm vườn? – Vì tớ muốn trồng hoa. | Where, When
Why would you like to be a teacher? – {Because} I'd like to teach children. | Vì sao bạn muốn trở thành giáo viên? – Vì tớ muốn dạy trẻ em. | But, And
I'd like {to} report the news. | Tớ muốn đưa tin tức. | for, at`,
    nguoi("They ", "Mọi người ", ["grow flowers=trồng hoa", "report the news=đưa tin tức", "teach children=dạy trẻ em", "write stories=viết truyện"]));

  U(6, `
# tang | Các tầng nhà
ground floor | /ˌɡraʊnd ˈflɔː/ | tầng trệt (tầng một) | - | tang0 | *The art room is on the {ground floor}. | Phòng mĩ thuật ở tầng trệt. | second floor, third floor
first floor | /ˌfɜːst ˈflɔː/ | tầng hai | - | tang1 | *The library is on the {first floor}. | Thư viện ở tầng hai. | ground floor, third floor
second floor | /ˌsekənd ˈflɔː/ | tầng ba | - | tang2 | *The computer room is on the {second floor}. | Phòng máy tính ở tầng ba. | first floor, ground floor
third floor | /ˌθɜːd ˈflɔː/ | tầng bốn | - | tang3 | *The music room is on the {third floor}. | Phòng âm nhạc ở tầng bốn. | second floor, first floor
# duong | Chỉ đường trong trường
go along | /ɡəʊ əˈlɒŋ/ | đi dọc theo | - | docthanh | *{Go along} the corridor. | Hãy đi dọc theo hành lang. | go downstairs, go upstairs
go past | /ɡəʊ pɑːst/ | đi qua | - | diqua | *{Go past} the library. | Hãy đi qua thư viện. | go upstairs, go downstairs
go upstairs | /ɡəʊ ˌʌpˈsteəz/ | đi lên tầng trên | - | lentang | *{Go upstairs}, please. | Mời bạn đi lên tầng trên. | go downstairs, go past
go downstairs | /ɡəʊ ˌdaʊnˈsteəz/ | đi xuống tầng dưới | - | xuongtang | *{Go downstairs}, please. | Mời bạn đi xuống tầng dưới. | go upstairs, go along`, `
# Where's the …? | Where's the …? = … ở đâu?; It's on the first floor. = Nó ở tầng hai. (người Anh gọi tầng một là ground floor)
{Where's} the library? – It's on the first floor. | Thư viện ở đâu? – Nó ở tầng hai. | What's, Who's
The music room is {on} the third floor. | Phòng âm nhạc ở tầng bốn. | in, at | Nói tầng nhà dùng on: on the third floor.
Where's the art room? – It's on the ground {floor}. | Phòng mĩ thuật ở đâu? – Nó ở tầng trệt. | room, stairs
# Could you tell me the way to …? | Could you tell me the way to the …, please? = Bạn chỉ giúp mình đường đến … với ạ?
{Could} you tell me the way to the computer room, please? | Bạn chỉ giúp mình đường đến phòng máy tính với ạ? | Are, Is
Could you tell me the {way} to the library, please? | Bạn chỉ giúp mình đường đến thư viện với ạ? | floor, room
Could you tell me the way {to} the gym, please? | Bạn chỉ giúp mình đường đến nhà thể chất với ạ? | in, on
Go along the corridor {and} turn left. | Đi dọc theo hành lang rồi rẽ trái. | but, because`);

  U(7, `
# viec | Hoạt động ở trường
do projects | /duː ˈprɒdʒekts/ | làm dự án | - | lamduan | *They like to {do projects}. | Các bạn ấy thích làm dự án. | read books, solve maths problems
play games | /pleɪ ɡeɪmz/ | chơi trò chơi | - | choitro | *They like to {play games}. | Các bạn ấy thích chơi trò chơi. | solve maths problems, read books
read books | /riːd bʊks/ | đọc sách | - | docsach | *He likes to {read books}. | Bạn ấy thích đọc sách. | do projects, play games
solve maths problems | /sɒlv mæθs ˈprɒbləmz/ | giải toán | - | giaitoan | *He likes to {solve maths problems}. | Bạn ấy thích giải toán. | play games, read books`, `
# What school activity does he / she like? | What school activity does he / she like? = Bạn ấy thích hoạt động nào ở trường?; He / She likes … (động từ thêm -ing) = Bạn ấy thích …
What school {activity} does he like? | Bạn ấy thích hoạt động nào ở trường? | floor, address
What school activity {does} she like? | Bạn ấy thích hoạt động nào ở trường? | do, is
She likes {reading} books. | Bạn ấy thích đọc sách. | reads, read | Sau likes dùng động từ thêm -ing: She likes reading.
# Why does he / she like …? | Why does he / she like …? = Vì sao bạn ấy thích …?; Because he / she thinks it's … = Vì bạn ấy nghĩ việc đó …
Why does he {like} solving maths problems? | Vì sao bạn ấy thích giải toán? | likes, liking
Because she {thinks} it's fun. | Vì bạn ấy nghĩ việc đó vui. | think, thinking
{Why} does Tom like doing projects? – Because he thinks it's good for group work. | Vì sao Tom thích làm dự án? – Vì bạn ấy nghĩ việc đó tốt cho làm việc nhóm. | Where, When
# Từ hay dùng | difficult = khó; easy = dễ; fun = vui; useful = có ích; interesting = thú vị; good for group work = tốt cho làm việc nhóm
I can't do it. It's {difficult}. | Tớ không làm được. Nó khó. | easy, fun | difficult = khó, trái nghĩa với easy = dễ.
I can do it. It's {easy}. | Tớ làm được. Nó dễ. | difficult, tall | easy = dễ, trái nghĩa với difficult = khó.
Playing games is {fun}. | Chơi trò chơi thì vui. | clever, tall | fun = vui.
This book is {interesting}. I want to read it again. | Quyển sách này thú vị. Tớ muốn đọc lại. | difficult, helpful | interesting = thú vị.
Maths is {useful}. I use it at the shop. | Toán rất có ích. Tớ dùng nó khi đi mua hàng. | friendly, noisy | useful = có ích.
Doing projects is good for {group} work. | Làm dự án tốt cho làm việc nhóm. | floor, future | good for group work = tốt cho làm việc nhóm.`,
    nguoi("They ", "Mọi người ", ["do projects=làm dự án", "play games=chơi trò chơi", "read books=đọc sách", "solve maths problems=giải toán"]));

  U(8, `
# vitri | Ở chỗ nào?
above | /əˈbʌv/ | ở phía trên (không chạm) | - | v-tren | *The ball is {above} the table. | Quả bóng ở phía trên cái bàn. | under, beside
beside | /bɪˈsaɪd/ | ở bên cạnh | - | v-canh | *The ball is {beside} the box. | Quả bóng ở bên cạnh cái hộp. | above, in
in front of | /ɪn frʌnt əv/ | ở phía trước | - | v-truoc | *The ball is {in front of} the box. | Quả bóng ở phía trước cái hộp. | above, under
under | /ˈʌndə/ | ở dưới | - | v-duoi | *The ball is {under} the table. | Quả bóng ở dưới cái bàn. | above, in front of
# do | Đồ dùng học tập
crayon | /ˈkreɪən/ | bút sáp màu | a | crayon | *Whose {crayon} is this? | Bút sáp màu này của ai? | glue stick, set square
glue stick | /ˈɡluː stɪk/ | keo dán (dạng thỏi) | a | keodan | *Whose {glue stick} is this? | Thỏi keo dán này của ai? | crayon, pencil sharpener
pencil sharpener | /ˈpensl ʃɑːpnə/ | cái gọt bút chì | a | gotbut | *Whose {pencil sharpener} is this? | Cái gọt bút chì này của ai? | set square, glue stick
set square | /ˈset skweə/ | cái ê ke | a | eke | *Whose {set square} is this? | Cái ê ke này của ai? | pencil sharpener, crayon`, `
# Where are the …? | Where are the …? = Những … ở đâu?; They're beside / under / above / in front of the … = Chúng ở bên cạnh / dưới / phía trên / phía trước …
Where {are} the crayons? | Những bút sáp màu ở đâu? | is, am
Where are the pens? – {They're} beside the book. | Những cái bút ở đâu? – Chúng ở bên cạnh quyển sách. | It's, He's
Where are the bags? – They're {under} the table. | Những cái cặp ở đâu? – Chúng ở dưới cái bàn. | above, beside
The pictures are {above} the window. | Những bức tranh ở phía trên cửa sổ. | under, in front of
# Whose … is this? | Whose … is this? = … này của ai?; It's Anna's. = Nó là của Anna.
{Whose} crayon is this? – It's Tom's. | Bút sáp màu này của ai? – Của Tom. | Who, Where
Whose set square is this? – It's {Anna's}. | Cái ê ke này của ai? – Của Anna. | Anna, she | Nói đồ vật của ai, thêm 's sau tên: Anna's.
Whose glue stick is {this}? | Thỏi keo dán này của ai? | they, these`);

  U(9, `
# noi | Đi chơi ở đâu?
aquarium | /əˈkweəriəm/ | thủy cung | a | thuycung | *We were at the {aquarium} yesterday. | Hôm qua chúng tớ ở thủy cung. | theatre, campsite
campsite | /ˈkæmpsaɪt/ | khu cắm trại | a | khutrai | *We were at the {campsite} yesterday. | Hôm qua chúng tớ ở khu cắm trại. | funfair, aquarium
funfair | /ˈfʌnfeə/ | hội chợ vui chơi | a | hoicho | *We were at the {funfair} yesterday. | Hôm qua chúng tớ ở hội chợ vui chơi. | theatre, campsite
theatre | /ˈθɪətə/ | nhà hát | a | nhahat | *We were at the {theatre} yesterday. | Hôm qua chúng tớ ở nhà hát. | aquarium, funfair
# viec | Làm gì ở đó?
dance around the campfire | /dɑːns əˈraʊnd ðə ˈkæmpfaɪə/ | nhảy múa quanh lửa trại | - | mualua | *Let's {dance around the campfire}! | Mình cùng nhảy múa quanh lửa trại đi! | play chess, watch the fish
listen to music | /ˈlɪsn tə ˈmjuːzɪk/ | nghe nhạc | - | nghenhac | *Let's {listen to music}! | Mình cùng nghe nhạc đi! | watch the fish, play chess
play chess | /pleɪ tʃes/ | chơi cờ | - | covua | *Let's {play chess}! | Mình cùng chơi cờ đi! | listen to music, dance around the campfire
watch the fish | /wɒtʃ ðə fɪʃ/ | ngắm cá | - | xemca | *Let's {watch the fish}! | Mình cùng ngắm cá đi! | play chess, listen to music`, `
# Were you at the …? | Were you at the … yesterday? = Hôm qua các bạn có ở … không?; Yes, we were. / No, we weren't. = Có. / Không.
{Were} you at the theatre yesterday? | Hôm qua các bạn có ở nhà hát không? | Was, Are
Were you at the funfair yesterday? – Yes, we {were}. | Hôm qua các bạn có ở hội chợ vui chơi không? – Có. | was, are
Were you at the campsite yesterday? – No, we {weren't}. | Hôm qua các bạn có ở khu cắm trại không? – Không. | were, wasn't
# What did you do yesterday? | What did you do yesterday? = Hôm qua các bạn làm gì?; We … (động từ thêm -ed) = Chúng tớ đã …
What {did} you do yesterday? | Hôm qua các bạn làm gì? | are, were
What did you {do} yesterday? | Hôm qua các bạn làm gì? | did, doing | Sau did, động từ giữ nguyên: What did you do?
We {played} chess yesterday. | Hôm qua chúng tớ chơi cờ. | play, playing | Việc đã làm hôm qua: play thêm -ed thành played.
We {listened} to music yesterday. | Hôm qua chúng tớ nghe nhạc. | listen, listening | Việc đã làm hôm qua: listen thêm -ed thành listened.
We {watched} the fish at the aquarium yesterday. | Hôm qua chúng tớ ngắm cá ở thủy cung. | watch, watching | Việc đã làm hôm qua: watch thêm -ed thành watched.`,
    nguoi("They ", "Mọi người ", ["dance around the campfire=nhảy múa quanh lửa trại", "listen to music=nghe nhạc", "play chess=chơi cờ", "watch the fish=ngắm cá"]));

  U(10, `
# noi | Địa điểm tham quan
Ba Na Hills | /ˌbɑː nɑː ˈhɪlz/ | Bà Nà Hills (Đà Nẵng) | - | bana | *They went to {Ba Na Hills}. | Các bạn ấy đã đến Bà Nà Hills. | Hoan Kiem Lake, Bai Dinh Pagoda
Bai Dinh Pagoda | /ˌbaɪ dɪn pəˈɡəʊdə/ | chùa Bái Đính (Ninh Bình) | - | baidinh | *They went to {Bai Dinh Pagoda}. | Các bạn ấy đã đến chùa Bái Đính. | Suoi Tien Theme Park, Hoan Kiem Lake
Hoan Kiem Lake | /ˌhwɑːn kiːm ˈleɪk/ | hồ Hoàn Kiếm (Hà Nội) | - | hoguom | *They went to {Hoan Kiem Lake}. | Các bạn ấy đã đến hồ Hoàn Kiếm. | Ba Na Hills, Suoi Tien Theme Park
Suoi Tien Theme Park | /ˌsuːɔɪ tiːn ˈθiːm pɑːk/ | công viên Suối Tiên (TP. Hồ Chí Minh) | - | suoitien | *They went to {Suoi Tien Theme Park}. | Các bạn ấy đã đến công viên Suối Tiên. | Bai Dinh Pagoda, Ba Na Hills
# viec | Việc làm khi đi tham quan
plant trees | /plɑːnt triːz/ | trồng cây | - | trongcay | *Let's {plant trees}! | Mình cùng trồng cây đi! | play games, visit the old buildings
play games | /pleɪ ɡeɪmz/ | chơi trò chơi | - | choitro | *Let's {play games}! | Mình cùng chơi trò chơi đi! | plant trees, walk around the lake
visit the old buildings | /ˈvɪzɪt ði əʊld ˈbɪldɪŋz/ | thăm những tòa nhà cổ | - | nhaco | *Let's {visit the old buildings}! | Mình cùng đi thăm những tòa nhà cổ đi! | walk around the lake, play games
walk around the lake | /wɔːk əˈraʊnd ðə leɪk/ | đi bộ quanh hồ | - | quanhho | *Let's {walk around the lake}! | Mình cùng đi bộ quanh hồ đi! | visit the old buildings, plant trees`, `
# Did they go to …? | Did they go to …? = Các bạn ấy có đến … không?; Yes, they did. / No, they didn't. = Có. / Không.
{Did} they go to Ba Na Hills? | Các bạn ấy có đến Bà Nà Hills không? | Are, Were
Did they {go} to Hoan Kiem Lake? | Các bạn ấy có đến hồ Hoàn Kiếm không? | went, going | Sau did, động từ giữ nguyên: Did they go?
Did they go to Bai Dinh Pagoda? – Yes, they {did}. | Các bạn ấy có đến chùa Bái Đính không? – Có. | didn't, were
Did they go to Suoi Tien Theme Park? – No, they {didn't}. | Các bạn ấy có đến công viên Suối Tiên không? – Không. | did, weren't
# What did they do there? | What did they do there? = Các bạn ấy đã làm gì ở đó?; They … (động từ thêm -ed) = Các bạn ấy đã …
What {did} they do there? | Các bạn ấy đã làm gì ở đó? | were, are
They {planted} trees. | Các bạn ấy đã trồng cây. | planting, plants | Việc đã làm rồi: plant thêm -ed thành planted.
They {visited} the old buildings last Sunday. | Chủ nhật tuần trước các bạn ấy đã thăm những tòa nhà cổ. | visit, visiting | Việc đã làm rồi: visit thêm -ed thành visited.
They {walked} around the lake yesterday. | Hôm qua các bạn ấy đã đi bộ quanh hồ. | walk, walking | Việc đã làm rồi: walk thêm -ed thành walked.`,
    Object.assign(nguoi("They ", "Mọi người ", ["plant trees=trồng cây", "play games=chơi trò chơi", "visit the old buildings=thăm những tòa nhà cổ", "walk around the lake=đi bộ quanh hồ"]),
      nguoi("This is ", "Đây là ", ["Ba Na Hills=Bà Nà Hills", "Bai Dinh Pagoda=chùa Bái Đính", "Hoan Kiem Lake=hồ Hoàn Kiếm", "Suoi Tien Theme Park=công viên Suối Tiên"])));

  boUnit("tieng-anh-5", { so: 10, xepMax: 10, be: true, on: 5 });
})();

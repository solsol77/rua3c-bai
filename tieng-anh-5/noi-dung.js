/* Nội dung Tiếng Anh 5, Unit 1–20 (cách ghi ở ../starters/bai.js). Tên unit, từ và mẫu câu theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (5 unit một bài ôn). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["countryside", "This is the countryside.", "Đây là vùng nông thôn."], ["pink", "This is the colour pink.", "Đây là màu hồng."],
   ["active", "He is active.", "Bạn ấy năng động."], ["clever", "He is clever.", "Bạn ấy thông minh."], ["friendly", "He is friendly.", "Bạn ấy thân thiện."], ["helpful", "He is helpful.", "Bạn ấy hay giúp đỡ người khác."],
   ["always", "He always rides his bike.", "Bạn ấy luôn luôn đi xe đạp."], ["usually", "He usually rides his bike.", "Bạn ấy thường xuyên đi xe đạp."], ["often", "He often rides his bike.", "Bạn ấy hay đi xe đạp."], ["sometimes", "He sometimes rides his bike.", "Bạn ấy thỉnh thoảng đi xe đạp."],
   ["ground floor", "The arrow points to the ground floor.", "Mũi tên chỉ vào tầng trệt (tầng một)."], ["first floor", "The arrow points to the first floor.", "Mũi tên chỉ vào tầng hai."], ["second floor", "The arrow points to the second floor.", "Mũi tên chỉ vào tầng ba."], ["third floor", "The arrow points to the third floor.", "Mũi tên chỉ vào tầng bốn."],
   ["go along", "Go along the corridor.", "Hãy đi dọc theo hành lang."], ["go past", "Go past the library.", "Hãy đi qua thư viện."], ["go upstairs", "Go upstairs.", "Hãy đi lên tầng trên."], ["go downstairs", "Go downstairs.", "Hãy đi xuống tầng dưới."],
   ["once a week", "He plays tennis once a week.", "Bạn ấy chơi quần vợt một lần một tuần."], ["twice a week", "He plays tennis twice a week.", "Bạn ấy chơi quần vợt hai lần một tuần."], ["three times a week", "He plays tennis three times a week.", "Bạn ấy chơi quần vợt ba lần một tuần."], ["every day", "He plays tennis every day.", "Bạn ấy chơi quần vợt hằng ngày."],
   ["headache", "He has a headache.", "Bạn ấy bị đau đầu."], ["toothache", "He has toothache.", "Bạn ấy bị đau răng."], ["sore throat", "He has a sore throat.", "Bạn ấy bị đau họng."], ["stomach ache", "He has a stomach ache.", "Bạn ấy bị đau bụng."],
   ["hot", "It is hot.", "Trời nóng."], ["cold", "It is cold.", "Trời lạnh."], ["warm", "It is warm.", "Trời ấm áp."], ["cool", "It is cool.", "Trời mát mẻ."],
   ["by bicycle", "They go by bicycle.", "Mọi người đi bằng xe đạp."], ["by bus", "They go by bus.", "Mọi người đi bằng xe buýt."], ["by taxi", "They go by taxi.", "Mọi người đi bằng xe tắc-xi."], ["on foot", "They go on foot.", "Mọi người đi bộ."],
   ["Mid-Autumn Festival", "It is Mid-Autumn Festival.", "Đang là Tết Trung thu."], ["Snow White", "This is Snow White.", "Đây là nàng Bạch Tuyết."], ["Sydney Opera House", "This is the Sydney Opera House.", "Đây là Nhà hát Opera Sydney."], ["Petronas Twin Towers", "These are the Petronas Twin Towers.", "Đây là tòa tháp đôi Petronas."],
   ["above", "The ball is above the table.", "Quả bóng ở phía trên cái bàn."], ["beside", "The ball is beside the box.", "Quả bóng ở bên cạnh cái hộp."], ["in front of", "The ball is in front of the box.", "Quả bóng ở phía trước cái hộp."], ["under", "The ball is under the table.", "Quả bóng ở dưới cái bàn."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  /* cùng một kiểu câu: đầu câu | nghĩa đầu câu | từ=nghĩa… */
  ["This is number |Đây là số |twenty-three=23|thirty-eight=38|ninety-three=93|one hundred and sixteen=116",
   "It is |Đang là |spring=mùa xuân|summer=mùa hè|autumn=mùa thu|winter=mùa đông", "Today is |Hôm nay là |Children's Day=ngày Thiếu nhi|Teachers' Day=ngày Nhà giáo|Sports Day=ngày hội thể thao",
   "This is |Đây là |Dragon Bridge=cầu Rồng|Ha Noi Opera House=Nhà hát Lớn Hà Nội|Ho Chi Minh City Museum=Bảo tàng Thành phố Hồ Chí Minh|Ngo Mon Square=Quảng trường Ngọ Môn|Ban Gioc Waterfall=thác Bản Giốc|Hoi An Old Town=phố cổ Hội An|Dam Sen Aquarium=thủy cung Đầm Sen|Huong River=sông Hương|Phong Nha Cave=động Phong Nha|Phu Quoc Island=đảo Phú Quốc",
   "The sign says |Biển ghi |twenty-nine=29|forty=40|one hundred=100|one hundred and twenty-nine=129",
   "This person is |Người này là người |American=Mỹ|Australian=Úc|Japanese=Nhật Bản|Malaysian=Ma-lai-xi-a"
  ].forEach(function (d) { var c = d.split("|"); c.slice(2).forEach(function (x) { x = x.split("="); them[x[0]] = { dung: c[0] + x[0] + ".", dungvi: c[1] + x[1] + "." }; }); });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["class,teach children", "class,solve maths problems", "city,building", "city,tower", "building,flat", "building,tower", "countryside,go for a walk",
   "usually,often", "usually,always", "active,friendly", "active,helpful", "active,play games", "friendly,helpful", "clever,solve maths problems", "surf the Internet,clever",
   "gardener,grow flowers", "gardener,water the flowers", "grow flowers,water the flowers", "gardener,plant trees", "grow flowers,plant trees", "reporter,report the news", "writer,write stories", "teach children,solve maths problems",
   "building,ground floor", "building,first floor", "building,second floor", "building,third floor", "flat,ground floor", "flat,first floor", "flat,second floor", "flat,third floor", "go past,go for a walk", "go for a walk,walk around the lake",
   "do projects,play games", "play games,play chess", "read books,writer", "read books,write stories", "read books,go past",
   "beside,under", "beside,in front of", "aquarium,watch the fish", "aquarium,dolphin", "funfair,Suoi Tien Theme Park", "campsite,dance around the campfire", "Hoan Kiem Lake,walk around the lake", "Bai Dinh Pagoda,visit the old buildings", "house,visit the old buildings", "house,twenty-three", "house,thirty-eight", "house,ninety-three", "house,one hundred and sixteen", "play the violin,listen to music",
   "swim,practise swimming", "take photos,see interesting places", "take photos,visit the old buildings", "walk on the beach,go for a walk", "walk on the beach,on foot", "walk around the lake,on foot", "go for a walk,on foot", "see interesting places,visit the old buildings", "take a boat trip,Huong River", "take a boat trip,Ban Gioc Waterfall", "buy souvenirs,do the shopping",
   "buy roses,flower festival", "buy roses,grow flowers", "grow flowers,flower festival", "New Year party,Children's Day", "New Year party,decorate the house", "Teachers' Day,teach children", "Sports Day,play sports", "Sports Day,active", "active,play sports", "active,do morning exercise", "friendly,Children's Day",
   "apple juice,drink fresh juice", "eat healthy food,eat vegetables", "eat healthy food,eat seafood", "play sports,every day", "play sports,once a week", "play sports,twice a week", "play sports,three times a week", "table tennis,play sports",
   "toothache,go to the dentist", "warm,cool", "hot,warm", "cold,cool", "hot,summer", "cold,winter", "warm,spring", "cool,autumn", "spring,buy peach blossoms", "jeans,trousers", "summer,hot",
   "run fast,hare", "work hard,ant", "crow,sing beautifully", "Dragon Bridge,Huong River", "by bicycle,always", "by bicycle,usually", "by bicycle,often", "by bicycle,sometimes",
   "Dam Sen Aquarium,aquarium", "Dam Sen Aquarium,watch the fish", "Phu Quoc Island,walk on the beach", "go camping,campsite", "join a music club,listen to music", "join a music club,play the violin", "visit an eco-farm,countryside", "Ngo Mon Square,visit the old buildings", "Hoi An Old Town,visit the old buildings", "Ha Noi Opera House,theatre", "Sydney Opera House,theatre", "Petronas Twin Towers,tower", "Petronas Twin Towers,building", "Ha Noi Opera House,building", "Ho Chi Minh City Museum,building", "house,visit an eco-farm"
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

  U(11, `
# bien | Đi biển cùng gia đình
swim | /swɪm/ | bơi | - | swimming | *Let's {swim}! | Mình cùng bơi đi! | take photos, collect seashells
take photos | /teɪk ˈfəʊtəʊz/ | chụp ảnh | - | chupanh | *Let's {take photos}! | Mình cùng chụp ảnh đi! | swim, walk on the beach
collect seashells | /kəˈlekt ˈsiːʃelz/ | nhặt vỏ sò | - | nhatvoso | *Let's {collect seashells}! | Mình cùng nhặt vỏ sò đi! | swim, take photos
walk on the beach | /wɔːk ɒn ðə biːtʃ/ | đi dạo trên bãi biển | - | dibien | *Let's {walk on the beach}! | Mình cùng đi dạo trên bãi biển đi! | take photos, collect seashells
# choi | Đi chơi xa
take a boat trip | /teɪk ə ˈbəʊt trɪp/ | đi du lịch bằng thuyền | - | dithuyen | *Let's {take a boat trip} around the bay! | Mình cùng đi thuyền quanh vịnh đi! | eat seafood, buy souvenirs
eat seafood | /iːt ˈsiːfuːd/ | ăn hải sản | - | haisan | *Let's {eat seafood}! | Mình cùng ăn hải sản đi! | buy souvenirs, see interesting places
see interesting places | /siː ˈɪntrəstɪŋ ˈpleɪsɪz/ | ngắm những nơi thú vị | - | canhdep | *Let's {see interesting places}! | Mình cùng đi ngắm những nơi thú vị đi! | eat seafood, take a boat trip
buy souvenirs | /baɪ ˌsuːvəˈnɪəz/ | mua đồ lưu niệm | - | luuniem | *Let's {buy souvenirs}! | Mình cùng mua đồ lưu niệm đi! | take a boat trip, eat seafood`, `
# Did you …? | Did you …? = Bạn có … không? (việc đã qua); Yes, I did. I swam with my mother. = Có. Tớ đã bơi cùng mẹ. (swim thành swam, take thành took)
{Did} you swim last Sunday? | Chủ nhật tuần trước bạn có bơi không? | Were, Are
Did you {take} photos? | Bạn có chụp ảnh không? | took, taking | Sau did, động từ giữ nguyên: Did you take?
I {collected} seashells with my brother yesterday. | Hôm qua tớ nhặt vỏ sò cùng anh trai. | collect, collecting | Việc đã làm rồi: collect thêm -ed thành collected.
We {swam} at the beach last summer. | Mùa hè trước chúng tớ bơi ở bãi biển. | swim, swimming | Việc đã làm rồi: swim đổi thành swam.
# What did your family do in …? | What did your family do in …? = Gia đình bạn đã làm gì ở …?; We … = Chúng tớ đã … (eat thành ate, buy thành bought, see thành saw)
What {did} your family do in Ha Long Bay? | Gia đình bạn đã làm gì ở vịnh Hạ Long? | was, are
We {took} a boat trip around the bay. | Chúng tớ đã đi thuyền quanh vịnh. | taking, takes | Việc đã làm rồi: take đổi thành took.
We {ate} seafood in Nha Trang. | Chúng tớ đã ăn hải sản ở Nha Trang. | eats, eating | Việc đã làm rồi: eat đổi thành ate.
My mother {bought} souvenirs last weekend. | Cuối tuần trước mẹ tớ đã mua đồ lưu niệm. | buy, buying | Việc đã làm rồi: buy đổi thành bought.`,
    nguoi("They ", "Mọi người ", ["swim=bơi", "take photos=chụp ảnh", "collect seashells=nhặt vỏ sò", "walk on the beach=đi dạo trên bãi biển", "take a boat trip=đi du lịch bằng thuyền", "eat seafood=ăn hải sản", "see interesting places=ngắm những nơi thú vị", "buy souvenirs=mua đồ lưu niệm"]));

  U(12, `
# viec | Chuẩn bị đón Tết
buy roses | /baɪ ˈrəʊzɪz/ | mua hoa hồng | - | muahoahong | *We'll {buy roses} for Tet. | Nhà tớ sẽ mua hoa hồng cho ngày Tết. | make spring rolls, decorate the house
buy peach blossoms | /baɪ ˈpiːtʃ blɒsəmz/ | mua hoa đào | - | canhdao | *We'll {buy peach blossoms} for Tet. | Nhà tớ sẽ mua hoa đào cho ngày Tết. | do the shopping, make banh chung
decorate the house | /ˈdekəreɪt ðə haʊs/ | trang trí nhà cửa | - | trangtri | *We'll {decorate the house} for Tet. | Nhà tớ sẽ trang trí nhà cửa cho ngày Tết. | do the shopping, make spring rolls
do the shopping | /duː ðə ˈʃɒpɪŋ/ | đi mua sắm | - | muasam | *We'll {do the shopping} for Tet. | Nhà tớ sẽ đi mua sắm cho ngày Tết. | decorate the house, make banh chung
make banh chung | /meɪk bæɲ tʃʊŋ/ | gói bánh chưng | - | banhchung | *We'll {make banh chung} for Tet. | Nhà tớ sẽ gói bánh chưng cho ngày Tết. | buy roses, do the shopping
make spring rolls | /meɪk ˌsprɪŋ ˈrəʊlz/ | làm nem rán | - | nemran | *We'll {make spring rolls} for Tet. | Nhà tớ sẽ làm nem rán cho ngày Tết. | buy peach blossoms, decorate the house
# noi | Đi đâu ngày Tết?
fireworks show | /ˈfaɪəwɜːks ʃəʊ/ | buổi bắn pháo hoa | a | phaohoasho | *I'll go to a {fireworks show}. | Tớ sẽ đi xem bắn pháo hoa. | flower festival, theatre
flower festival | /ˈflaʊə festɪvl/ | hội chợ hoa | a | hoihoa | *I'll go to a {flower festival}. | Tớ sẽ đi hội chợ hoa. | fireworks show, aquarium
New Year party | /ˌnjuː ˈjɪə pɑːti/ | tiệc mừng năm mới | a | tiecnammoi | *I'll go to a {New Year party}. | Tớ sẽ đi dự tiệc mừng năm mới. | flower festival, campsite`, `
# Will you … for Tet? | Will you … for Tet? = Bạn sẽ … dịp Tết chứ?; Yes, I will. / No, I won't. I'll … = Có. / Không. Tớ sẽ …
{Will} you buy roses for Tet? | Bạn sẽ mua hoa hồng dịp Tết chứ? | Is, Are
Will you decorate the house for Tet? – Yes, I {will}. | Bạn sẽ trang trí nhà cửa dịp Tết chứ? – Có. | did, won't
Will you make banh chung? – No, I {won't}. I'll make spring rolls. | Bạn sẽ gói bánh chưng chứ? – Không. Tớ sẽ làm nem rán. | will, didn't
I'll {do} the shopping. | Tớ sẽ đi mua sắm. | did, doing | Sau will, động từ giữ nguyên: I will do, viết gọn là I'll do.
# Where will you go at Tet? | Where will you go at Tet? = Tết bạn sẽ đi đâu?; I'll go to … = Tớ sẽ đi đến …
Where {will} you go at Tet? | Tết bạn sẽ đi đâu? | is, are
{I'll} go to a flower festival. | Tớ sẽ đi hội chợ hoa. | I'm, It's
I'll {go} to my grandparents' house. | Tớ sẽ đến nhà ông bà. | went, going | Sau will, động từ giữ nguyên: I'll go.`,
    nguoi("They ", "Mọi người ", ["buy roses=mua hoa hồng", "buy peach blossoms=mua hoa đào", "decorate the house=trang trí nhà cửa", "do the shopping=đi mua sắm", "make banh chung=gói bánh chưng", "make spring rolls=làm nem rán"]));

  U(13, `
# ngay | Những ngày đặc biệt
Children's Day | /ˈtʃɪldrənz deɪ/ | ngày Thiếu nhi (1–6) | - | ngaythieunhi | *We'll dance on {Children's Day}. | Chúng tớ sẽ nhảy múa vào ngày Thiếu nhi. | Teachers' Day, Sports Day
Teachers' Day | /ˈtiːtʃəz deɪ/ | ngày Nhà giáo (20–11) | - | ngaynhagiao | *We'll sing on {Teachers' Day}. | Chúng tớ sẽ hát vào ngày Nhà giáo. | Sports Day, Mid-Autumn Festival
Sports Day | /ˈspɔːts deɪ/ | ngày hội thể thao | - | ngaythethao | *We'll play badminton on {Sports Day}. | Chúng tớ sẽ chơi cầu lông vào ngày hội thể thao. | Mid-Autumn Festival, Teachers' Day
Mid-Autumn Festival | /ˌmɪd ˈɔːtəm festɪvl/ | Tết Trung thu | - | trungthu | *We'll have a party at {Mid-Autumn Festival}. | Chúng tớ sẽ mở tiệc vào Tết Trung thu. | Children's Day, Sports Day
# an | Đồ ăn, đồ uống ở bữa tiệc
apple juice | /ˈæpl dʒuːs/ | nước ép táo | 0 | nuoctao | *We'll have {apple juice} at the party. | Bữa tiệc sẽ có nước ép táo. | pizza, burgers
burgers | /ˈbɜːɡəz/ | bánh mì kẹp thịt | s | haiburger | *We'll have {burgers} at the party. | Bữa tiệc sẽ có bánh mì kẹp thịt. | milk tea, pizza
milk tea | /ˌmɪlk ˈtiː/ | trà sữa | 0 | trasua | *We'll have {milk tea} at the party. | Bữa tiệc sẽ có trà sữa. | burgers, apple juice
pizza | /ˈpiːtsə/ | bánh pi-da | 0 | pizza | *We'll have {pizza} at the party. | Bữa tiệc sẽ có bánh pi-da. | apple juice, milk tea`, `
# What will you do on …? | What will you do on Children's Day? = Các bạn sẽ làm gì vào ngày Thiếu nhi?; We'll … = Chúng tớ sẽ …
What {will} you do on Sports Day? | Các bạn sẽ làm gì vào ngày hội thể thao? | is, are
{We'll} dance on Children's Day. | Chúng tớ sẽ nhảy múa vào ngày Thiếu nhi. | We're, He's
We'll sing {on} Teachers' Day. | Chúng tớ sẽ hát vào ngày Nhà giáo. | to, of | Trước tên ngày (có chữ Day) dùng on: on Teachers' Day.
We'll have a party {at} Mid-Autumn Festival. | Chúng tớ sẽ mở tiệc vào Tết Trung thu. | to, of
# What food / drinks will you have …? | What food / drinks will you have at the party? = Bữa tiệc sẽ có đồ ăn / đồ uống gì?; We'll have … = Sẽ có …
What {food} will you have at the party? – We'll have pizza. | Bữa tiệc sẽ có đồ ăn gì? – Sẽ có bánh pi-da. | drinks, day
What {drinks} will you have at the party? – We'll have milk tea. | Bữa tiệc sẽ có đồ uống gì? – Sẽ có trà sữa. | food, day
We'll {have} burgers and apple juice. | Sẽ có bánh mì kẹp thịt và nước ép táo. | has, had`);

  U(14, `
# khoe | Làm gì để khỏe mạnh?
do morning exercise | /duː ˌmɔːnɪŋ ˈeksəsaɪz/ | tập thể dục buổi sáng | - | thedusang | *I {do morning exercise}. | Tớ tập thể dục buổi sáng. | eat healthy food, drink fresh juice
play sports | /pleɪ spɔːts/ | chơi thể thao | - | choithethao | *I {play sports}. | Tớ chơi thể thao. | do yoga, eat vegetables
do yoga | /duː ˈjəʊɡə/ | tập yoga | - | yoga | *I {do yoga}. | Tớ tập yoga. | play sports, drink fresh juice
drink fresh juice | /drɪŋk freʃ dʒuːs/ | uống nước ép tươi | - | nuocepvat | *I {drink fresh juice}. | Tớ uống nước ép tươi. | do morning exercise, eat vegetables
eat healthy food | /iːt ˈhelθi fuːd/ | ăn đồ ăn tốt cho sức khỏe | - | antotkhoe | *I {eat healthy food}. | Tớ ăn đồ ăn tốt cho sức khỏe. | play sports, do yoga
eat vegetables | /iːt ˈvedʒtəblz/ | ăn rau | - | anrau | *I {eat vegetables}. | Tớ ăn rau. | do yoga, play sports
# lan | Mấy lần một tuần?
once a week | /wʌns ə wiːk/ | một lần một tuần | - | lan1 | *Look at the ticks. He plays tennis {once a week}. | Nhìn các dấu tích nhé. Bạn ấy chơi quần vợt một lần một tuần. | twice a week, every day
twice a week | /twaɪs ə wiːk/ | hai lần một tuần | - | lan2 | *Look at the ticks. He plays tennis {twice a week}. | Nhìn các dấu tích nhé. Bạn ấy chơi quần vợt hai lần một tuần. | once a week, three times a week
three times a week | /θriː taɪmz ə wiːk/ | ba lần một tuần | - | lan3 | *Look at the ticks. He plays tennis {three times a week}. | Nhìn các dấu tích nhé. Bạn ấy chơi quần vợt ba lần một tuần. | twice a week, every day
every day | /ˈevri deɪ/ | hằng ngày | - | lan7 | *Look at the ticks. He plays tennis {every day}. | Nhìn các dấu tích nhé. Bạn ấy chơi quần vợt hằng ngày. | once a week, three times a week`, `
# How does he / she stay healthy? | How does he / she stay healthy? = Bạn ấy làm gì để khỏe mạnh?; He / She … (động từ thêm s, es) = Bạn ấy …
{How} does she stay healthy? – She does yoga. | Bạn ấy làm gì để khỏe mạnh? – Bạn ấy tập yoga. | Who, Where
How does he stay {healthy}? | Bạn ấy làm gì để khỏe mạnh? | health, food
He {plays} sports. | Bạn ấy chơi thể thao. | play, playing | He, She đi với động từ thêm s: He plays.
She {drinks} fresh juice. | Bạn ấy uống nước ép tươi. | drink, drinking | He, She đi với động từ thêm s: She drinks.
# How often does he / she …? | How often does he / she …? = Bạn ấy … bao lâu một lần?; once a week = một lần một tuần; twice a week = hai lần một tuần; every day = hằng ngày
How {often} does she do yoga? – Once a week. | Bạn ấy tập yoga bao lâu một lần? – Một lần một tuần. | old, many
How often {does} he eat vegetables? | Bạn ấy ăn rau bao lâu một lần? | do, is
How often does he swim? – {Twice} a week, on Mondays and Fridays. | Bạn ấy bơi bao lâu một lần? – Hai lần một tuần, vào thứ Hai và thứ Sáu. | Once, Every | Hai ngày là hai lần: twice a week.`,
    nguoi("They ", "Mọi người ", ["do morning exercise=tập thể dục buổi sáng", "play sports=chơi thể thao", "do yoga=tập yoga", "drink fresh juice=uống nước ép tươi", "eat healthy food=ăn đồ ăn tốt cho sức khỏe", "eat vegetables=ăn rau"]));

  U(15, `
# dau | Bị làm sao thế?
headache | /ˈhedeɪk/ | đau đầu | - | headache | *I have a {headache}. | Tớ bị đau đầu. | sore throat, stomach ache
toothache | /ˈtuːθeɪk/ | đau răng | - | toothache | *I have {toothache}. | Tớ bị đau răng. | headache, sore throat
sore throat | /ˌsɔː ˈθrəʊt/ | đau họng | - | dauhong | *I have a {sore throat}. | Tớ bị đau họng. | headache, stomach ache
stomach ache | /ˈstʌmək eɪk/ | đau bụng | - | stomachache | *I have a {stomach ache}. | Tớ bị đau bụng. | headache, sore throat
# khuyen | Em nên làm gì?
go to the dentist | /ɡəʊ tə ðə ˈdentɪst/ | đi khám răng | - | nhakhoa | *You should {go to the dentist}. | Bạn nên đi khám răng. | have a rest, drink warm water
have a rest | /hæv ə rest/ | nghỉ ngơi | - | nghingoi | *You should {have a rest}. | Bạn nên nghỉ ngơi. | take some medicine, go to the dentist
drink warm water | /drɪŋk wɔːm ˈwɔːtə/ | uống nước ấm | - | nuocam | *You should {drink warm water}. | Bạn nên uống nước ấm. | have a rest, go to the dentist
take some medicine | /teɪk səm ˈmedsn/ | uống thuốc | - | uongthuoc | *You should {take some medicine}. | Bạn nên uống thuốc. | have a rest, drink warm water`, `
# What's the matter? | What's the matter? = Bạn bị làm sao thế?; I have a … = Tớ bị …
{What's} the matter? – I have a headache. | Bạn bị làm sao thế? – Tớ bị đau đầu. | Who's, Where's
What's the {matter}? | Bạn bị làm sao thế? | rest, weather
I {have} a sore throat. | Tớ bị đau họng. | am, has
What's the matter with Tom? – He {has} a stomach ache. | Tom bị làm sao thế? – Bạn ấy bị đau bụng. | have, is
# You should … | You should … = Bạn nên …; Thanks for your advice. = Cảm ơn lời khuyên của bạn
I have toothache. – You {should} go to the dentist. | Tớ bị đau răng. – Bạn nên đi khám răng. | are, is
You should {have} a rest. | Bạn nên nghỉ ngơi. | has, having | Sau should, động từ giữ nguyên: You should have.
You should {drink} warm water. – Thanks for your advice. | Bạn nên uống nước ấm. – Cảm ơn lời khuyên của bạn. | drinks, drinking`,
    nguoi("You should ", "Bạn nên ", ["go to the dentist=đi khám răng", "have a rest=nghỉ ngơi", "drink warm water=uống nước ấm", "take some medicine=uống thuốc"]));

  U(16, `
# mua | Bốn mùa
spring | /sprɪŋ/ | mùa xuân | - | muaxuan | *It's warm in {spring}. | Mùa xuân trời ấm áp. | winter, autumn
summer | /ˈsʌmə/ | mùa hè | - | muahe | *It's hot in {summer}. | Mùa hè trời nóng. | winter, spring
autumn | /ˈɔːtəm/ | mùa thu | - | muathu | *It's cool in {autumn}. | Mùa thu trời mát mẻ. | summer, spring
winter | /ˈwɪntə/ | mùa đông | - | muadong | *It's cold in {winter}. | Mùa đông trời lạnh. | summer, autumn
# troi | Thời tiết
hot | /hɒt/ | nóng | - | nd-nong | *It's {hot} today. | Hôm nay trời nóng. | cold, cool
cold | /kəʊld/ | lạnh | - | nd-lanh | *It's {cold} today. | Hôm nay trời lạnh. | hot, warm
warm | /wɔːm/ | ấm áp | - | nd-am | *Look at the peach blossom. It's {warm} today. | Nhìn hoa đào kìa. Hôm nay trời ấm áp. | cold, snowy
cool | /kuːl/ | mát mẻ | - | nd-mat | *Look at the brown leaves. It's {cool} today. | Nhìn lá vàng kìa. Hôm nay trời mát mẻ. | hot, snowy
# mac | Quần áo
blouse | /blaʊz/ | áo cánh (nữ) | a | aokieu | *I wear a {blouse} in spring. | Mùa xuân tớ mặc áo cánh. | jumper, trousers
jeans | /dʒiːnz/ | quần bò | s | jeans | *I wear {jeans} in autumn. | Mùa thu tớ mặc quần bò. | blouse, jumper
jumper | /ˈdʒʌmpə/ | áo len chui đầu | a | sweater | *I wear a {jumper} in winter. | Mùa đông tớ mặc áo len. | blouse, jeans
trousers | /ˈtraʊzəz/ | quần dài | s | quandai | *I wear {trousers} in summer. | Mùa hè tớ mặc quần dài. | jumper, blouse`, `
# How's the weather in …? | How's the weather in Ha Noi in summer? = Mùa hè ở Hà Nội thời tiết thế nào?; It's hot. = Trời nóng.
{How's} the weather in Ha Noi in summer? – It's hot. | Mùa hè ở Hà Nội thời tiết thế nào? – Trời nóng. | Who's, When's
How's the {weather} in Sa Pa in winter? – It's cold. | Mùa đông ở Sa Pa thời tiết thế nào? – Trời lạnh. | matter, clothes
It's cool {in} autumn. | Mùa thu trời mát mẻ. | on, at | Trước tên mùa dùng in: in autumn.
# What do you usually wear in …? | What do you usually wear in winter? = Mùa đông bạn thường mặc gì?; I wear … = Tớ mặc …
What do you usually {wear} in winter? | Mùa đông bạn thường mặc gì? | wears, wearing
What {do} you usually wear in spring? | Mùa xuân bạn thường mặc gì? | does, are
{I} wear a jumper in winter. | Mùa đông tớ mặc áo len. | He, She | He, She thì dùng wears: She wears a jumper.
I wear {jeans} in autumn. | Mùa thu tớ mặc quần bò. | a jeans, jean | jeans luôn có s ở cuối và không dùng a.`);

  U(17, `
# nhanvat | Nhân vật trong truyện
Snow White | /ˌsnəʊ ˈwaɪt/ | nàng Bạch Tuyết | - | bachtuyet | *The main character is {Snow White}. | Nhân vật chính là nàng Bạch Tuyết. | the ant, the hare
dwarfs | /dwɔːfs/ | những chú lùn | s | caclun | *The main characters are the {dwarfs}. | Nhân vật chính là những chú lùn. | ants, foxes
ant | /ænt/ | con kiến | a | kien | *The main character is the {ant}. | Nhân vật chính là con kiến. | hare, crow
grasshopper | /ˈɡrɑːshɒpə/ | con châu chấu | a | chauchau | *The main character is the {grasshopper}. | Nhân vật chính là con châu chấu. | tortoise, fox
hare | /heə/ | con thỏ rừng | a | thorung | *The main character is the {hare}. | Nhân vật chính là con thỏ rừng. | ant, fox
tortoise | /ˈtɔːtəs/ | con rùa cạn | a | turtle | *The main character is the {tortoise}. | Nhân vật chính là con rùa. | crow, grasshopper
fox | /fɒks/ | con cáo | a | fox | *The main character is the {fox}. | Nhân vật chính là con cáo. | tortoise, ant
crow | /krəʊ/ | con quạ | a | qua | *The main character is the {crow}. | Nhân vật chính là con quạ. | hare, grasshopper
# lam | Làm như thế nào?
cook well | /kʊk wel/ | nấu ăn ngon | - | naungon | *They {cook well}. | Họ nấu ăn ngon. | run fast, sing beautifully
run fast | /rʌn fɑːst/ | chạy nhanh | - | tho-nhanh | *Hares {run fast}. | Thỏ rừng chạy nhanh. | work hard, cook well
sing beautifully | /sɪŋ ˈbjuːtɪfli/ | hót hay, hát hay | - | qua-hat | *Birds {sing beautifully}. | Chim hót hay. | run fast, work hard
work hard | /wɜːk hɑːd/ | làm việc chăm chỉ | - | lamcham | *Ants {work hard}. | Kiến làm việc chăm chỉ. | sing beautifully, cook well`, `
# Who are the main characters …? | Who are the main characters in the story? = Các nhân vật chính trong truyện là ai?; They're … = Đó là …
{Who} are the main characters in the story? | Các nhân vật chính trong truyện là ai? | Where, When
Who are the main {characters} in the story? | Các nhân vật chính trong truyện là ai? | seasons, weather
Who are the main characters? – {They're} the hare and the tortoise. | Các nhân vật chính là ai? – Đó là thỏ rừng và rùa. | He's, It's
# How did he / she …? | How did he / she cook? = Bạn ấy nấu ăn thế nào?; He / She cooked well. = Bạn ấy nấu ăn ngon. (run thành ran, sing thành sang)
{How} did she cook? – She cooked very well. | Cô ấy nấu ăn thế nào? – Cô ấy nấu rất ngon. | Who, Where
How {did} he run? – He ran fast. | Bạn ấy chạy thế nào? – Bạn ấy chạy nhanh. | was, are
She sang {beautifully}. | Cô ấy hát rất hay. | beautiful, beauty | Tả cách làm một việc thường thêm -ly: beautiful thành beautifully.
The ant worked {hard}. | Con kiến đã làm việc chăm chỉ. | quick, happy | work hard = làm việc chăm chỉ.`,
    Object.assign(nguoi("They ", "Họ ", ["cook well=nấu ăn ngon"]), nguoi("They ", "Chúng ", ["run fast=chạy nhanh", "sing beautifully=hót hay", "work hard=làm việc chăm chỉ"])));

  U(18, `
# noi | Địa điểm tham quan
Dragon Bridge | /ˈdræɡən brɪdʒ/ | cầu Rồng (Đà Nẵng) | - | caurong | *I want to visit {Dragon Bridge}. | Tớ muốn đến thăm cầu Rồng. | Ngo Mon Square, Ha Noi Opera House
Ha Noi Opera House | /hɑː nɔɪ ˈɒprə haʊs/ | Nhà hát Lớn Hà Nội | - | nhahatlon | *I want to visit {Ha Noi Opera House}. | Tớ muốn đến thăm Nhà hát Lớn Hà Nội. | Dragon Bridge, Ngo Mon Square
Ho Chi Minh City Museum | /həʊ tʃiː mɪn ˈsɪti mjuˈziːəm/ | Bảo tàng Thành phố Hồ Chí Minh | - | baotanghcm | *I want to visit {Ho Chi Minh City Museum}. | Tớ muốn đến thăm Bảo tàng Thành phố Hồ Chí Minh. | Dragon Bridge, Ngo Mon Square
Ngo Mon Square | /ŋəʊ mɒn skweə/ | Quảng trường Ngọ Môn (Huế) | - | ngomon | *I want to visit {Ngo Mon Square}. | Tớ muốn đến thăm Quảng trường Ngọ Môn. | Dragon Bridge, Ho Chi Minh City Museum
# xe | Đi bằng gì?
by bicycle | /baɪ ˈbaɪsɪkl/ | bằng xe đạp | - | di-xedap | *You can get there {by bicycle}. | Bạn có thể đến đó bằng xe đạp. | by bus, on foot
by bus | /baɪ bʌs/ | bằng xe buýt | - | di-bus | *You can get there {by bus}. | Bạn có thể đến đó bằng xe buýt. | by taxi, by bicycle
by taxi | /baɪ ˈtæksi/ | bằng xe tắc-xi | - | di-taxi | *You can get there {by taxi}. | Bạn có thể đến đó bằng xe tắc-xi. | by bus, on foot
on foot | /ɒn fʊt/ | đi bộ | - | di-bo | *You can get there {on foot}. | Bạn có thể đi bộ đến đó. | by taxi, by bicycle`, `
# Where do you want to visit? | Where do you want to visit? = Bạn muốn đến thăm nơi nào?; I want to visit … = Tớ muốn đến thăm …
{Where} do you want to visit? – I want to visit Dragon Bridge. | Bạn muốn đến thăm nơi nào? – Tớ muốn đến thăm cầu Rồng. | Who, When
Where do you {want} to visit? | Bạn muốn đến thăm nơi nào? | wants, wanting
I want to {visit} Ngo Mon Square. | Tớ muốn đến thăm Quảng trường Ngọ Môn. | visited, visiting | Sau want to, động từ giữ nguyên: want to visit.
# How can I get to …? | How can I get to …? = Tớ đến … bằng cách nào?; You can get there by bus. = Bạn có thể đến đó bằng xe buýt.; on foot = đi bộ
{How} can I get to Hoan Kiem Lake? | Tớ đến hồ Hoàn Kiếm bằng cách nào? | Who, What
You can get there {by} bus. | Bạn có thể đến đó bằng xe buýt. | on, at | Đi bằng xe dùng by: by bus, by taxi; đi bộ là on foot.
You can get there {on} foot. | Bạn có thể đi bộ đến đó. | by, at | Đi bộ là on foot, không dùng by.
You can {get} there by taxi. | Bạn có thể đến đó bằng xe tắc-xi. | gets, getting`);

  U(19, `
# noi | Cảnh đẹp nổi tiếng
Ban Gioc Waterfall | /bæn zɒk ˈwɔːtəfɔːl/ | thác Bản Giốc (Cao Bằng) | - | bangioc | *I think {Ban Gioc Waterfall} is beautiful. | Tớ nghĩ thác Bản Giốc rất đẹp. | Hoi An Old Town, Sydney Opera House
Hoi An Old Town | /hɔɪ ɑːn ˌəʊld ˈtaʊn/ | phố cổ Hội An | - | hoian | *I think {Hoi An Old Town} is peaceful. | Tớ nghĩ phố cổ Hội An rất yên bình. | Ban Gioc Waterfall, Petronas Twin Towers
Sydney Opera House | /ˈsɪdni ˈɒprə haʊs/ | Nhà hát Opera Sydney (Úc) | - | sydneyop | *I think the {Sydney Opera House} is fantastic. | Tớ nghĩ Nhà hát Opera Sydney thật tuyệt vời. | Petronas Twin Towers, Hoi An Old Town
Petronas Twin Towers | /ˈpetrənəs twɪn ˈtaʊəz/ | tòa tháp đôi Petronas (Ma-lai-xi-a) | - | thapdoi | *I think the {Petronas Twin Towers} are exciting. | Tớ nghĩ tòa tháp đôi Petronas thật thú vị. | Sydney Opera House, Ban Gioc Waterfall
# km | Bao nhiêu ki-lô-mét?
twenty-nine | /ˌtwenti ˈnaɪn/ | 29 | - | km29 | *It's about {twenty-nine} kilometres. | Khoảng 29 ki-lô-mét. | forty, one hundred
forty | /ˈfɔːti/ | 40 | - | km40 | *It's about {forty} kilometres. | Khoảng 40 ki-lô-mét. | twenty-nine, one hundred
one hundred | /ˌwʌn ˈhʌndrəd/ | 100 | - | km100 | *It's about {one hundred} kilometres. | Khoảng 100 ki-lô-mét. | forty, one hundred and twenty-nine
one hundred and twenty-nine | /wʌn ˈhʌndrəd ənd ˌtwenti ˈnaɪn/ | 129 | - | km129 | *It's about {one hundred and twenty-nine} kilometres. | Khoảng 129 ki-lô-mét. | one hundred, twenty-nine`, `
# What do you think of …? | What do you think of …? = Bạn nghĩ gì về …?; I think it's … / they're … = Tớ nghĩ nơi đó …
What do you {think} of Hoi An Old Town? | Bạn nghĩ gì về phố cổ Hội An? | thinks, thinking
What do you think {of} Ban Gioc Waterfall? | Bạn nghĩ gì về thác Bản Giốc? | at, to
What do you think of the Petronas Twin Towers? – I think {they're} fantastic. | Bạn nghĩ gì về tòa tháp đôi Petronas? – Tớ nghĩ chúng thật tuyệt vời. | it's, he's | Hai tòa tháp là nhiều hơn một nên dùng they're.
# How far is it from … to …? | How far is it from … to …? = Từ … đến … bao xa?; It's about … kilometres. = Khoảng … ki-lô-mét.
How {far} is it from Hue to Da Nang? | Từ Huế đến Đà Nẵng bao xa? | often, old
How far is it {from} Da Nang to Hoi An? | Từ Đà Nẵng đến Hội An bao xa? | of, on
It's {about} one hundred kilometres. | Khoảng 100 ki-lô-mét. | from, of
# Từ hay dùng | beautiful = đẹp; exciting = thú vị, hào hứng; fantastic = tuyệt vời; peaceful = yên bình
There are many flowers here. It's {beautiful}. | Ở đây có nhiều hoa. Thật là đẹp. | ugly, difficult | beautiful = đẹp.
It's quiet here. It's {peaceful}. | Ở đây yên tĩnh. Thật yên bình. | noisy, busy | peaceful = yên bình.
Let's go to the funfair! It's {exciting}. | Mình đi hội chợ vui chơi đi! Thú vị lắm. | sad, cold | exciting = thú vị, hào hứng.
I love this place. It's {fantastic}. | Tớ rất thích nơi này. Thật tuyệt vời. | ugly, sad | fantastic = tuyệt vời.`);

  U(20, `
# noi | Đi đâu mùa hè này?
Dam Sen Aquarium | /ˌdɑːm sen əˈkweəriəm/ | thủy cung Đầm Sen (TP. Hồ Chí Minh) | - | damsen | *I'm going to visit {Dam Sen Aquarium}. | Tớ sẽ đi thăm thủy cung Đầm Sen. | Huong River, Phong Nha Cave
Huong River | /ˌhuːɒŋ ˈrɪvə/ | sông Hương (Huế) | - | songhuong | *I'm going to visit {Huong River}. | Tớ sẽ đi thăm sông Hương. | Phu Quoc Island, Phong Nha Cave
Phong Nha Cave | /ˌfɒŋ nɑː ˈkeɪv/ | động Phong Nha (Quảng Trị) | - | phongnha | *I'm going to visit {Phong Nha Cave}. | Tớ sẽ đi thăm động Phong Nha. | Dam Sen Aquarium, Phu Quoc Island
Phu Quoc Island | /ˌfuː kwɒk ˈaɪlənd/ | đảo Phú Quốc | - | phuquoc | *I'm going to visit {Phu Quoc Island}. | Tớ sẽ đi thăm đảo Phú Quốc. | Huong River, Dam Sen Aquarium
# viec | Làm gì mùa hè này?
go camping | /ɡəʊ ˈkæmpɪŋ/ | đi cắm trại | - | camtrai | *I'm going to {go camping}. | Tớ sẽ đi cắm trại. | join a music club, practise swimming
join a music club | /dʒɔɪn ə ˈmjuːzɪk klʌb/ | tham gia câu lạc bộ âm nhạc | - | clbnhac | *I'm going to {join a music club}. | Tớ sẽ tham gia câu lạc bộ âm nhạc. | visit an eco-farm, go camping
practise swimming | /ˈpræktɪs ˈswɪmɪŋ/ | tập bơi | - | tapboi | *I'm going to {practise swimming}. | Tớ sẽ tập bơi. | go camping, visit an eco-farm
visit an eco-farm | /ˈvɪzɪt ən ˈiːkəʊ fɑːm/ | thăm trang trại sinh thái | - | trangtraist | *I'm going to {visit an eco-farm}. | Tớ sẽ đi thăm trang trại sinh thái. | practise swimming, join a music club`, `
# Where are you going to visit …? | Where are you going to visit this summer? = Mùa hè này bạn định đi thăm nơi nào?; I'm going to visit … = Tớ định đi thăm …
Where {are} you going to visit this summer? | Mùa hè này bạn định đi thăm nơi nào? | is, did
Where are you {going} to visit this summer? | Mùa hè này bạn định đi thăm nơi nào? | go, went
{I'm} going to visit Phu Quoc Island. | Tớ định đi thăm đảo Phú Quốc. | I, I'll
# What are you going to do …? | What are you going to do this summer? = Mùa hè này bạn định làm gì?; I'm going to … (động từ giữ nguyên) = Tớ định …
{What} are you going to do this summer? – I'm going to go camping. | Mùa hè này bạn định làm gì? – Tớ định đi cắm trại. | Where, Who
What are you going to {do} this summer? | Mùa hè này bạn định làm gì? | did, doing
I'm going to {join} a music club. | Tớ định tham gia câu lạc bộ âm nhạc. | joined, joining | Sau going to, động từ giữ nguyên: going to join.
I'm going {to} practise swimming. | Tớ định tập bơi. | for, at`,
    Object.assign(nguoi("They ", "Mọi người ", ["go camping=đi cắm trại", "join a music club=tham gia câu lạc bộ âm nhạc", "practise swimming=tập bơi", "visit an eco-farm=thăm trang trại sinh thái"])));

  boUnit("tieng-anh-5", { so: 10, xepMax: 10, be: true, on: 5 });
})();

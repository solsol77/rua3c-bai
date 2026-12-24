/* Nội dung Tiếng Anh 4, Unit 1–20 (cách ghi ở ../starters/bai.js). Tên unit, từ và mẫu câu theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (5 unit một bài ôn). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["birthday", "It is a birthday cake.", "Đó là bánh sinh nhật."], ["party", "They are having a party.", "Mọi người đang mở tiệc."],
   ["mountains", "These are mountains.", "Đây là những ngọn núi."],
   ["campsite", "This is a campsite.", "Đây là khu cắm trại."], ["countryside", "This is the countryside.", "Đây là vùng nông thôn."],
   ["busy", "The street is busy.", "Con phố đông đúc."], ["noisy", "It is noisy here.", "Ở đây ồn ào."], ["quiet", "It is quiet here.", "Ở đây yên tĩnh."],
   ["big", "This person is big.", "Người này to lớn."], ["short", "This person is short.", "Người này thấp."], ["slim", "This person is slim.", "Người này mảnh mai."], ["tall", "This person is tall.", "Người này cao."],
   ["long hair", "This person has long hair.", "Người này có tóc dài."], ["short hair", "This person has short hair.", "Người này có tóc ngắn."], ["round face", "This person has a round face.", "Người này có khuôn mặt tròn."], ["big eyes", "This person has big eyes.", "Người này có đôi mắt to."],
   ["morning", "It is morning.", "Đang là buổi sáng."], ["noon", "It is noon.", "Đang là buổi trưa."], ["afternoon", "It is afternoon.", "Đang là buổi chiều."], ["evening", "It is evening.", "Đang là buổi tối."],
   ["cloudy", "It is cloudy.", "Trời nhiều mây."], ["rainy", "It is rainy.", "Trời mưa."], ["sunny", "It is sunny.", "Trời nắng."], ["windy", "It is windy.", "Trời nhiều gió."],
   ["stop", "This sign says stop.", "Biển này báo dừng lại."], ["go straight", "This sign says go straight.", "Biển này báo đi thẳng."], ["turn left", "This sign says turn left.", "Biển này báo rẽ trái."], ["turn right", "This sign says turn right.", "Biển này báo rẽ phải."], ["turn round", "This sign says turn round.", "Biển này báo quay lại."],
   ["behind", "The ball is behind the box.", "Quả bóng ở đằng sau cái hộp."], ["between", "The ball is between the boxes.", "Quả bóng ở giữa hai cái hộp."], ["near", "The ball is near the box.", "Quả bóng ở gần cái hộp."], ["opposite", "The house is opposite the shop.", "Ngôi nhà ở đối diện cửa hàng."],
   ["dance beautifully", "They dance beautifully.", "Chúng nhảy múa rất đẹp."], ["roar loudly", "They roar loudly.", "Chúng gầm rất to."], ["run quickly", "They run quickly.", "Chúng chạy rất nhanh."], ["sing merrily", "They sing merrily.", "Chúng hót rất vui."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  /* cùng một kiểu câu: đầu câu | nghĩa đầu câu | từ=nghĩa… */
  ["This flag is from |Lá cờ này là của nước |America=Mỹ|Australia=Úc|Britain=Anh|Japan=Nhật Bản|Malaysia=Ma-lai-xi-a|Singapore=Xinh-ga-po|Thailand=Thái Lan|Viet Nam=Việt Nam",
   "It is |Bây giờ là |seven o'clock=bảy giờ|seven fifteen=bảy giờ mười lăm|seven thirty=bảy giờ ba mươi|seven forty-five=bảy giờ bốn mươi lăm",
   "Today is |Hôm nay là |Monday=thứ Hai|Tuesday=thứ Ba|Wednesday=thứ Tư|Thursday=thứ Năm|Friday=thứ Sáu|Saturday=thứ Bảy|Sunday=Chủ nhật",
   "This month is |Tháng này là |January=tháng Một|February=tháng Hai|March=tháng Ba|April=tháng Tư|May=tháng Năm|June=tháng Sáu|July=tháng Bảy|August=tháng Tám|September=tháng Chín|October=tháng Mười|November=tháng Mười một|December=tháng Mười hai",
   "This subject is |Môn học này là |art=mĩ thuật|English=tiếng Anh|history and geography=lịch sử và địa lí|maths=toán|music=âm nhạc|science=khoa học|Vietnamese=tiếng Việt|IT=tin học|PE=giáo dục thể chất",
   "This city is |Thành phố này là |Bangkok=Băng Cốc|London=Luân Đôn|Sydney=Xít-ni|Tokyo=Tô-ky-ô"
  ].forEach(function (d) { var c = d.split("|"); c.slice(2).forEach(function (x) { x = x.split("="); them[x[0]] = { dung: c[0] + x[0] + ".", dungvi: c[1] + x[1] + "." }; }); });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["Britain,English", "Britain,London", "Britain,English teacher", "Japan,Tokyo", "Australia,Sydney", "Thailand,Bangkok", "Viet Nam,Vietnamese",
   "get up,morning", "have breakfast,morning", "go to school,study at school", "go to bed,evening", "go to bed,quiet", "seven o'clock,morning", "seven thirty,evening",
   "do housework,clean the floor", "do housework,wash the clothes", "do housework,wash the dishes", "listen to music,music", "study at school,maths", "study at school,maths teacher",
   "birthday,party", "juice,lemonade", "juice,grapes", "lemonade,water", "chips,food stall", "party,gift shop",
   "cook,cook meals", "cook,help with the cooking", "cook meals,help with the cooking", "draw,art", "draw,painter", "art,painter", "play the guitar,music", "play the piano,music", "ride a horse,run quickly", "swim,swimming pool", "swim,water park", "swimming pool,water park",
   "city,town", "city,building", "city,Bangkok", "city,London", "city,Sydney", "city,Tokyo", "town,village", "town,street", "town,road", "village,countryside", "village,farm", "countryside,farm", "mountains,countryside", "garden,playground", "computer room,IT",
   "English,English teacher", "maths,maths teacher", "PE,sports day", "PE,run quickly", "sports day,sports centre", "campsite,putting up a tent", "campsite,building a campfire", "beach,sunny",
   "road,street", "road,busy", "street,busy", "road,go straight", "city,busy", "noisy,busy", "noisy,roar loudly", "quiet,evening",
   "nurse,hospital", "farmer,farm", "hospital,nursing home", "nurse,nursing home", "actor,cinema", "actor,watch films",
   "tall,short hair", "short,short hair", "big,short hair", "slim,short hair", "round face,short hair", "round face,big eyes", "big eyes,short hair", "big,round face", "big,short", "slim,tall", "big,tall",
   "sunny,noon", "sunny,afternoon", "sunny,morning", "watch TV,watch films", "cinema,watch films", "sports centre,play tennis", "shopping centre,supermarket", "shopping centre,gift shop", "wash the clothes,T-shirt", "cloudy,rainy", "bakery,food stall",
   "near,behind", "near,between", "near,opposite", "opposite,road", "opposite,street", "opposite,town",
   "lions,roar loudly", "dancing around the campfire,building a campfire", "singing songs,sing merrily", "singing songs,music", "dancing around the campfire,evening"
  ].forEach(function (c) {
    c = c.split(","); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  /* rieng: câu Đúng/Sai chỉ dùng trong unit đó */
  var U = function (n, bang, np, rieng) { taoBai("unit-" + n, bang, Object.assign({}, them, rieng), np, "tieng-anh-4"); };
  var nguoi = function (dau, dauvi, ds) {
    var r = {}; ds.forEach(function (x) { var c = x.split("="); r[c[0]] = Object.assign({}, them[c[0]], { dung: dau + c[0] + ".", dungvi: dauvi + c[1] + "." }); }); return r;
  };

  U(1, `
# tu | Tên các nước
America | /əˈmerɪkə/ | nước Mỹ | - | co-us | *I'm from {America}. | Tớ đến từ nước Mỹ. | Japan, Thailand
Australia | /ɒˈstreɪliə/ | nước Úc | - | co-au | *I'm from {Australia}. | Tớ đến từ nước Úc. | Viet Nam, Singapore
Britain | /ˈbrɪtn/ | nước Anh | - | co-gb | *I'm from {Britain}. | Tớ đến từ nước Anh. | Malaysia, Japan
Japan | /dʒəˈpæn/ | nước Nhật Bản | - | co-jp | *She's from {Japan}. | Bạn ấy đến từ Nhật Bản. | Britain, America
Malaysia | /məˈleɪʒə/ | nước Ma-lai-xi-a | - | co-my | *He's from {Malaysia}. | Bạn ấy đến từ Ma-lai-xi-a. | Australia, Viet Nam
Singapore | /ˌsɪŋəˈpɔː/ | nước Xinh-ga-po | - | co-sg | *She's from {Singapore}. | Bạn ấy đến từ Xinh-ga-po. | Thailand, Britain
Thailand | /ˈtaɪlænd/ | nước Thái Lan | - | co-th | *He's from {Thailand}. | Bạn ấy đến từ Thái Lan. | Viet Nam, Malaysia
Viet Nam | /ˌvjetˈnæm/ | nước Việt Nam | - | co-vn | *I'm from {Viet Nam}. | Tớ đến từ Việt Nam. | Singapore, America`, `
# Where are you from? | Where are you from? = Bạn đến từ đâu?; I'm from … = Tớ đến từ …
{Where} are you from? | Bạn đến từ đâu? | What, Who
Where are you {from}? | Bạn đến từ đâu? | at, on
Where {are} you from? – I'm from Viet Nam. | Bạn đến từ đâu? – Tớ đến từ Việt Nam. | is, am
# Where's he / she from? | Where's he / she from? = Bạn ấy đến từ đâu?; He's / She's from … = Bạn ấy đến từ …
{Where's} he from? – He's from Britain. | Bạn nam ấy đến từ đâu? – Bạn ấy đến từ nước Anh. | What's, Who's
Where's she from? – {She's} from Japan. | Bạn nữ ấy đến từ đâu? – Bạn ấy đến từ Nhật Bản. | He's, I'm
Where's Tom from? – {He's} from America. | Tom đến từ đâu? – Bạn ấy đến từ nước Mỹ. | They're, I'm`);

  U(2, `
# gio | Mấy giờ rồi?
seven o'clock | /ˈsevn əˈklɒk/ | bảy giờ | - | gio700 | *It's {seven o'clock}. | Bây giờ là bảy giờ. | seven thirty, seven fifteen
seven fifteen | /ˈsevn ˌfɪfˈtiːn/ | bảy giờ mười lăm | - | gio715 | *It's {seven fifteen}. | Bây giờ là bảy giờ mười lăm. | seven forty-five, seven o'clock
seven thirty | /ˈsevn ˈθɜːti/ | bảy giờ ba mươi | - | gio730 | *It's {seven thirty}. | Bây giờ là bảy giờ ba mươi. | seven fifteen, seven forty-five
seven forty-five | /ˈsevn ˌfɔːti ˈfaɪv/ | bảy giờ bốn mươi lăm | - | gio745 | *It's {seven forty-five}. | Bây giờ là bảy giờ bốn mươi lăm. | seven o'clock, seven thirty
# viec | Việc hằng ngày
get up | /ɡet ʌp/ | thức dậy | - | getup | *I {get up} at six o'clock. | Tớ thức dậy lúc sáu giờ. | go to bed, go to school
have breakfast | /hæv ˈbrekfəst/ | ăn sáng | - | breakfast | *I {have breakfast} at six thirty. | Tớ ăn sáng lúc sáu giờ ba mươi. | go to school, get up
go to school | /ɡəʊ tə skuːl/ | đi học | - | dihoc | *I {go to school} at seven o'clock. | Tớ đi học lúc bảy giờ. | have breakfast, go to bed
go to bed | /ɡəʊ tə bed/ | đi ngủ | - | inbed | *I {go to bed} at nine fifteen. | Tớ đi ngủ lúc chín giờ mười lăm. | get up, have breakfast`, `
# What time is it? | What time is it? = Mấy giờ rồi?; It's … = Bây giờ là …; o'clock = giờ đúng
What {time} is it? | Mấy giờ rồi? | colour, name
What time is it? – {It's} eight thirty. | Mấy giờ rồi? – Tám giờ ba mươi. | I'm, He's
It's nine {o'clock}. | Bây giờ là chín giờ. | time, at | o'clock chỉ dùng khi giờ đúng, không có phút lẻ: nine o'clock.
# What time do you …? | What time do you …? = Bạn … lúc mấy giờ?; I … at … = Tớ … lúc …
What time {do} you get up? | Bạn thức dậy lúc mấy giờ? | are, is
I go to bed {at} nine o'clock. | Tớ đi ngủ lúc chín giờ. | on, in | Trước giờ dùng at: at nine o'clock.
What time do you {go} to school? | Bạn đi học lúc mấy giờ? | goes, going`,
    nguoi("I ", "Tớ ", ["get up=thức dậy", "have breakfast=ăn sáng", "go to school=đi học", "go to bed=đi ngủ"]));

  U(3, `
# ngay | Các ngày trong tuần
Monday | /ˈmʌndeɪ/ | thứ Hai | - | d1 | *It's {Monday}. | Hôm nay là thứ Hai. | Sunday, Friday
Tuesday | /ˈtjuːzdeɪ/ | thứ Ba | - | d2 | *It's {Tuesday}. | Hôm nay là thứ Ba. | Thursday, Monday
Wednesday | /ˈwenzdeɪ/ | thứ Tư | - | d3 | *It's {Wednesday}. | Hôm nay là thứ Tư. | Saturday, Tuesday
Thursday | /ˈθɜːzdeɪ/ | thứ Năm | - | d4 | *It's {Thursday}. | Hôm nay là thứ Năm. | Tuesday, Sunday
Friday | /ˈfraɪdeɪ/ | thứ Sáu | - | d5 | *It's {Friday}. | Hôm nay là thứ Sáu. | Wednesday, Monday
Saturday | /ˈsætədeɪ/ | thứ Bảy | - | d6 | *It's {Saturday}. | Hôm nay là thứ Bảy. | Friday, Sunday
Sunday | /ˈsʌndeɪ/ | Chủ nhật | - | d7 | *It's {Sunday}. | Hôm nay là Chủ nhật. | Saturday, Thursday
# viec | Việc trong tuần
do housework | /duː ˈhaʊswɜːk/ | làm việc nhà | - | viecnha | *I {do housework} on Saturdays. | Tớ làm việc nhà vào thứ Bảy. | study at school, listen to music
listen to music | /ˈlɪsn tə ˈmjuːzɪk/ | nghe nhạc | - | nghenhac | *I {listen to music} on Sundays. | Tớ nghe nhạc vào Chủ nhật. | do housework, study at school
study at school | /ˈstʌdi ət skuːl/ | học ở trường | - | hoctruong | *I {study at school} on Mondays. | Tớ học ở trường vào thứ Hai. | listen to music, do housework`, `
# What day is it today? | What day is it today? = Hôm nay là thứ mấy?; It's … = Hôm nay là …
What {day} is it today? | Hôm nay là thứ mấy? | time, name
What day is it {today}? – It's Friday. | Hôm nay là thứ mấy? – Hôm nay là thứ Sáu. | there, from
What day is it today? – {It's} Monday. | Hôm nay là thứ mấy? – Hôm nay là thứ Hai. | I'm, They're
# What do you do on …? | What do you do on Mondays? = Bạn làm gì vào các ngày thứ Hai?; I … on Mondays. = Tớ … vào thứ Hai
What do you do {on} Mondays? | Bạn làm gì vào các ngày thứ Hai? | at, in | Trước thứ trong tuần dùng on: on Mondays.
What {do} you do on Sundays? | Bạn làm gì vào các ngày Chủ nhật? | are, is
I {stay} at home on Sundays. | Tớ ở nhà vào các ngày Chủ nhật. | stays, staying`,
    nguoi("This person can ", "Người này có thể ", ["do housework=làm việc nhà", "listen to music=nghe nhạc", "study at school=học ở trường"]));

  U(4, `
# thang | Tháng 1–5
January | /ˈdʒænjuəri/ | tháng Một | - | thang1 | *My birthday is in {January}. | Sinh nhật tớ vào tháng Một. | March, May
February | /ˈfebruəri/ | tháng Hai | - | thang2 | *My birthday is in {February}. | Sinh nhật tớ vào tháng Hai. | April, January
March | /mɑːtʃ/ | tháng Ba | - | thang3 | *My birthday is in {March}. | Sinh nhật tớ vào tháng Ba. | May, February
April | /ˈeɪprəl/ | tháng Tư | - | thang4 | *My birthday is in {April}. | Sinh nhật tớ vào tháng Tư. | January, March
May | /meɪ/ | tháng Năm | - | thang5 | *My birthday is in {May}. | Sinh nhật tớ vào tháng Năm. | February, April
# tiec | Tiệc sinh nhật
birthday | /ˈbɜːθdeɪ/ | sinh nhật | - | bcake | *Happy {birthday}, Nga! | Chúc mừng sinh nhật Nga! | juice, chips
party | /ˈpɑːti/ | bữa tiệc | - | tiec | *Welcome to my {party}! | Chào mừng bạn đến bữa tiệc của tớ! | jam, water
chips | /tʃɪps/ | khoai tây chiên | s | chips | *I want some {chips}. | Tớ muốn ăn khoai tây chiên. | grapes, jam
grapes | /ɡreɪps/ | quả nho | s | grapes | *I want some {grapes}. | Tớ muốn ăn nho. | chips, water
jam | /dʒæm/ | mứt | 0 | jam | *I want some {jam}. | Tớ muốn ăn mứt. | chips, grapes
juice | /dʒuːs/ | nước ép | 0 | juice | *I want some {juice}. | Tớ muốn uống nước ép. | water, jam
lemonade | /ˌleməˈneɪd/ | nước chanh | 0 | nuocchanh | *I want some {lemonade}. | Tớ muốn uống nước chanh. | jam, chips
water | /ˈwɔːtə/ | nước lọc | 0 | nuocuong | *I want some {water}. | Tớ muốn uống nước. | juice, grapes`, `
# When's your birthday? | When's your birthday? = Sinh nhật bạn vào khi nào?; It's in … = Vào tháng …
{When's} your birthday? – It's in May. | Sinh nhật bạn vào khi nào? – Vào tháng Năm. | Who's, Where's
When's your {birthday}? – It's in March. | Sinh nhật bạn vào khi nào? – Vào tháng Ba. | name, hobby
My birthday is {in} April. | Sinh nhật tớ vào tháng Tư. | on, at | Trước tháng dùng in: in April.
# What do you want to eat / drink? | What do you want to eat / drink? = Bạn muốn ăn / uống gì?; I want some … = Tớ muốn …
What do you want to {eat}? – I want some grapes. | Bạn muốn ăn gì? – Tớ muốn ăn nho. | drink, play
What do you want to {drink}? – I want some juice. | Bạn muốn uống gì? – Tớ muốn uống nước ép. | eat, sing
I {want} some chips. | Tớ muốn ăn khoai tây chiên. | wants, am`);

  U(5, `
# tu | Việc em biết làm
cook | /kʊk/ | nấu ăn | - | cooking | *I can {cook}. | Tớ biết nấu ăn. | swim, draw
draw | /drɔː/ | vẽ | - | drawing | *I can {draw}. | Tớ biết vẽ. | cook, roller skate
play the guitar | /pleɪ ðə ɡɪˈtɑː/ | chơi đàn ghi-ta | - | guitar | *She can {play the guitar}. | Bạn ấy biết chơi đàn ghi-ta. | play the piano, ride a bike
play the piano | /pleɪ ðə piˈænəʊ/ | chơi đàn pi-a-nô | - | piano | *He can {play the piano}. | Bạn ấy biết chơi đàn pi-a-nô. | play the guitar, ride a horse
ride a bike | /raɪd ə baɪk/ | đi xe đạp | - | riding | *I can {ride a bike}. | Tớ biết đi xe đạp. | ride a horse, swim
ride a horse | /raɪd ə hɔːs/ | cưỡi ngựa | - | horseride | *She can {ride a horse}. | Bạn ấy biết cưỡi ngựa. | ride a bike, roller skate
roller skate | /ˈrəʊlə skeɪt/ | trượt patin | - | roller2 | *He can {roller skate}. | Bạn ấy biết trượt patin. | swim, cook
swim | /swɪm/ | bơi | - | swimming | *I can {swim}. | Tớ biết bơi. | draw, ride a bike`, `
# Can you …? | Can you …? = Bạn có biết … không?; Yes, I can. / No, I can't. = Có. / Không.
{Can} you swim? – Yes, I can. | Bạn có biết bơi không? – Có. | Are, Is
Can you cook? – Yes, I {can}. | Bạn có biết nấu ăn không? – Có. | can't, am
Can you ride a horse? – No, I {can't}. | Bạn có biết cưỡi ngựa không? – Không. | can, do
# Can he / she …? | Can he / she …? = Bạn ấy có biết … không?; No, he can't, but he can … = Không, nhưng bạn ấy biết …
Can she {draw}? | Bạn ấy có biết vẽ không? | draws, drawing | Sau can, động từ giữ nguyên: can draw.
Can he swim? – No, he can't, {but} he can cook. | Bạn ấy có biết bơi không? – Không, nhưng bạn ấy biết nấu ăn. | from, at
Can Anna play the piano? – Yes, {she} can. | Anna có biết chơi đàn pi-a-nô không? – Có. | I, it`,
    nguoi("This person can ", "Người này biết ", ["cook=nấu ăn", "draw=vẽ", "play the guitar=chơi đàn ghi-ta", "play the piano=chơi đàn pi-a-nô", "ride a bike=đi xe đạp", "ride a horse=cưỡi ngựa", "roller skate=trượt patin", "swim=bơi"]));

  U(6, `
# noi | Trường ở đâu?
city | /ˈsɪti/ | thành phố | a | city | *Our school is in the {city}. | Trường chúng tớ ở thành phố. | mountains, village
mountains | /ˈmaʊntɪnz/ | vùng núi | - | doinui | *Our school is in the {mountains}. | Trường chúng tớ ở vùng núi. | city, town
town | /taʊn/ | thị trấn | a | thitran | *Our school is in the {town}. | Trường chúng tớ ở thị trấn. | mountains, garden
village | /ˈvɪlɪdʒ/ | ngôi làng | a | langque | *Our school is in the {village}. | Trường chúng tớ ở làng quê. | city, mountains
# truong | Trong trường có gì?
building | /ˈbɪldɪŋ/ | tòa nhà | a | office | *There is a {building} at my school. | Trường tớ có một tòa nhà. | garden, playground
computer room | /kəmˈpjuːtə ruːm/ | phòng máy tính | a | phongmay | *There is a {computer room} at my school. | Trường tớ có một phòng máy tính. | building, garden
garden | /ˈɡɑːdn/ | khu vườn | a | garden | *There is a {garden} at my school. | Trường tớ có một khu vườn. | computer room, building
playground | /ˈpleɪɡraʊnd/ | sân chơi | a | playground | *There is a {playground} at my school. | Trường tớ có một sân chơi. | computer room, building`, `
# Where's your school? | Where's your school? = Trường bạn ở đâu?; It's in the … = Trường tớ ở …
{Where's} your school? – It's in the village. | Trường bạn ở đâu? – Trường tớ ở làng quê. | When's, Who's
My school is {in} the city. | Trường tớ ở thành phố. | on, from
# How many … are there? | How many … are there at your school? = Trường bạn có bao nhiêu …?; There is one … / There are two … = Có một … / Có hai …
How {many} gardens are there at your school? | Trường bạn có bao nhiêu khu vườn? | old, time
How many {playgrounds} are there? | Có bao nhiêu sân chơi? | playground, a playground | Sau How many, danh từ thêm s: How many playgrounds.
There {are} three buildings at my school. | Trường tớ có ba tòa nhà. | is, am
There {is} one computer room at my school. | Trường tớ có một phòng máy tính. | are, am`);

  U(7, `
# tu | Các môn học
art | /ɑːt/ | môn Mĩ thuật | - | mon-art | *I have {art} today. | Hôm nay tớ có môn Mĩ thuật. | maths, science
English | /ˈɪŋɡlɪʃ/ | môn Tiếng Anh | - | mon-english | *I have {English} today. | Hôm nay tớ có môn Tiếng Anh. | Vietnamese, music
history and geography | /ˈhɪstri ənd dʒiˈɒɡrəfi/ | môn Lịch sử và Địa lí | - | mon-sudia | *I have {history and geography} on Tuesdays. | Tớ có môn Lịch sử và Địa lí vào thứ Ba. | art, English
maths | /mæθs/ | môn Toán | - | mon-maths | *I have {maths} today. | Hôm nay tớ có môn Toán. | music, art
music | /ˈmjuːzɪk/ | môn Âm nhạc | - | mon-music | *I have {music} on Fridays. | Tớ có môn Âm nhạc vào thứ Sáu. | science, maths
science | /ˈsaɪəns/ | môn Khoa học | - | mon-science | *I have {science} on Wednesdays. | Tớ có môn Khoa học vào thứ Tư. | English, music
Vietnamese | /ˌvjetnəˈmiːz/ | môn Tiếng Việt | - | mon-viet | *I have {Vietnamese} today. | Hôm nay tớ có môn Tiếng Việt. | English, science`, `
# What subjects do you have today? | What subjects do you have today? = Hôm nay bạn có những môn gì?; I have … = Tớ có môn …
What {subjects} do you have today? | Hôm nay bạn có những môn gì? | days, times
What subjects do you {have} today? | Hôm nay bạn có những môn gì? | has, having
I have maths {and} music today. | Hôm nay tớ có môn Toán và Âm nhạc. | but, at
# When do you have …? | When do you have …? = Bạn có môn … vào khi nào?; I have it on … = Tớ có môn đó vào …
{When} do you have art? – I have it on Mondays. | Bạn có môn Mĩ thuật vào khi nào? – Tớ có môn đó vào thứ Hai. | Where, Who
When do you have science? – I have {it} on Fridays. | Bạn có môn Khoa học vào khi nào? – Tớ có môn đó vào thứ Sáu. | you, he
I have English {on} Tuesdays and Thursdays. | Tớ có môn Tiếng Anh vào thứ Ba và thứ Năm. | at, in`);

  U(8, `
# mon | Môn học yêu thích
art | /ɑːt/ | môn Mĩ thuật | - | mon-art | *My favourite subject is {art}. | Môn học yêu thích của tớ là Mĩ thuật. | PE, music
IT | /ˌaɪ ˈtiː/ | môn Tin học | - | tinhoc | *My favourite subject is {IT}. | Môn học yêu thích của tớ là Tin học. | art, PE
music | /ˈmjuːzɪk/ | môn Âm nhạc | - | mon-music | *My favourite subject is {music}. | Môn học yêu thích của tớ là Âm nhạc. | IT, art
PE | /ˌpiː ˈiː/ | môn Giáo dục thể chất | - | theducmon | *My favourite subject is {PE}. | Môn học yêu thích của tớ là Giáo dục thể chất. | music, IT
# nghe | Nghề em muốn làm
English teacher | /ˈɪŋɡlɪʃ ˈtiːtʃə/ | giáo viên tiếng Anh | a | gvanh | *I want to be an {English teacher}. | Tớ muốn trở thành giáo viên tiếng Anh. | maths teacher, painter
maths teacher | /ˈmæθs ˈtiːtʃə/ | giáo viên toán | a | gvtoan | *I want to be a {maths teacher}. | Tớ muốn trở thành giáo viên toán. | painter, English teacher
painter | /ˈpeɪntə/ | họa sĩ | a | hoasi | *I want to be a {painter}. | Tớ muốn trở thành họa sĩ. | maths teacher, English teacher`, `
# What's your favourite subject? | What's your favourite subject? = Môn học yêu thích của bạn là gì?; It's … = Đó là môn …
What's your {favourite} subject? | Môn học yêu thích của bạn là gì? | today, time
{What's} your favourite subject? – It's IT. | Môn học yêu thích của bạn là gì? – Đó là môn Tin học. | When's, Who's
# Why do you like …? | Why do you like …? = Vì sao bạn thích …?; Because I want to be a … = Vì tớ muốn trở thành …
{Why} do you like art? – Because I want to be a painter. | Vì sao bạn thích môn Mĩ thuật? – Vì tớ muốn trở thành họa sĩ. | When, Where
Why do you like maths? – {Because} I want to be a maths teacher. | Vì sao bạn thích môn Toán? – Vì tớ muốn trở thành giáo viên toán. | But, When
Why {do} you like music? | Vì sao bạn thích môn Âm nhạc? | are, is
I want to {be} a painter. | Tớ muốn trở thành họa sĩ. | am, is`);

  U(9, `
# thang | Tháng 6–12
June | /dʒuːn/ | tháng Sáu | - | thang6 | *Our sports day is in {June}. | Ngày hội thể thao của chúng tớ vào tháng Sáu. | July, October
July | /dʒuˈlaɪ/ | tháng Bảy | - | thang7 | *Our sports day is in {July}. | Ngày hội thể thao của chúng tớ vào tháng Bảy. | June, December
August | /ˈɔːɡəst/ | tháng Tám | - | thang8 | *Our sports day is in {August}. | Ngày hội thể thao của chúng tớ vào tháng Tám. | September, July
September | /sepˈtembə/ | tháng Chín | - | thang9 | *Our sports day is in {September}. | Ngày hội thể thao của chúng tớ vào tháng Chín. | November, August
October | /ɒkˈtəʊbə/ | tháng Mười | - | thang10 | *Our sports day is in {October}. | Ngày hội thể thao của chúng tớ vào tháng Mười. | December, September
November | /nəʊˈvembə/ | tháng Mười một | - | thang11 | *Our sports day is in {November}. | Ngày hội thể thao của chúng tớ vào tháng Mười một. | October, June
December | /dɪˈsembə/ | tháng Mười hai | - | thang12 | *Our sports day is in {December}. | Ngày hội thể thao của chúng tớ vào tháng Mười hai. | November, August
# hoi | Ngày hội
sports day | /ˈspɔːts deɪ/ | ngày hội thể thao | a | ngayhoi | *Today is our {sports day}. | Hôm nay là ngày hội thể thao của chúng tớ. | birthday, party`, `
# Is your sports day in …? | Is your sports day in …? = Ngày hội thể thao của bạn có vào tháng … không?; Yes, it is. / No, it isn't. = Đúng rồi. / Không phải.
{Is} your sports day in October? | Ngày hội thể thao của bạn có vào tháng Mười không? | Are, Do
Is your sports day in June? – Yes, it {is}. | Ngày hội thể thao của bạn có vào tháng Sáu không? – Đúng rồi. | isn't, are
Is your sports day in July? – No, it {isn't}. It's in May. | Ngày hội thể thao của bạn có vào tháng Bảy không? – Không, vào tháng Năm. | is, can
# When's your sports day? | When's your sports day? = Ngày hội thể thao của bạn vào khi nào?; It's in … = Vào tháng …
{When's} your sports day? – It's in November. | Ngày hội thể thao của bạn vào khi nào? – Vào tháng Mười một. | Where's, Who's
When's your sports day? – It's {in} September. | Ngày hội thể thao của bạn vào khi nào? – Vào tháng Chín. | on, at
When's your sports day? – {It's} in December. | Ngày hội thể thao của bạn vào khi nào? – Vào tháng Mười hai. | He's, I'm`);

  U(10, `
# noi | Đi chơi ở đâu?
beach | /biːtʃ/ | bãi biển | a | beach | *I was at the {beach} last summer. | Mùa hè trước tớ ở bãi biển. | campsite, countryside
campsite | /ˈkæmpsaɪt/ | khu cắm trại | - | khutrai | *I was at the {campsite} last weekend. | Cuối tuần trước tớ ở khu cắm trại. | beach, countryside
countryside | /ˈkʌntrisaɪd/ | vùng nông thôn | - | miennui | *I was in the {countryside} yesterday. | Hôm qua tớ ở vùng nông thôn. | campsite, beach
# tp | Các thành phố
Bangkok | /ˌbæŋˈkɒk/ | Băng Cốc (Thái Lan) | - | tp-bangkok | *I was in {Bangkok} last summer. | Mùa hè trước tớ ở Băng Cốc. | London, Tokyo
London | /ˈlʌndən/ | Luân Đôn (Anh) | - | tp-london | *I was in {London} last summer. | Mùa hè trước tớ ở Luân Đôn. | Sydney, Bangkok
Sydney | /ˈsɪdni/ | Xít-ni (Úc) | - | tp-sydney | *I was in {Sydney} last summer. | Mùa hè trước tớ ở Xít-ni. | Tokyo, London
Tokyo | /ˈtəʊkiəʊ/ | Tô-ky-ô (Nhật Bản) | - | tp-tokyo | *I was in {Tokyo} last summer. | Mùa hè trước tớ ở Tô-ky-ô. | Bangkok, Sydney`, `
# Were you … last weekend? | Were you … last weekend? = Cuối tuần trước bạn có ở … không?; Yes, I was. / No, I wasn't. = Có. / Không.; yesterday = hôm qua; last = trước, vừa rồi
{Were} you at the beach last weekend? | Cuối tuần trước bạn có ở bãi biển không? | Was, Is | you đi với were, I đi với was.
Were you in the countryside yesterday? – Yes, I {was}. | Hôm qua bạn có ở vùng nông thôn không? – Có. | were, am
Were you at the campsite yesterday? – No, I {wasn't}. | Hôm qua bạn có ở khu cắm trại không? – Không. | was, weren't
# Where were you last summer? | Where were you last summer? = Mùa hè trước bạn ở đâu?; I was in … = Tớ ở …
{Where} were you last summer? – I was in Tokyo. | Mùa hè trước bạn ở đâu? – Tớ ở Tô-ky-ô. | Who, When
Where were you {last} summer? | Mùa hè trước bạn ở đâu? | yesterday, today
I {was} in London last summer. | Mùa hè trước tớ ở Luân Đôn. | were, am`);

  U(11, `
# noi | Nơi em sống
road | /rəʊd/ | con đường | a | road | *There are cars on the {road}. | Có nhiều ô tô trên đường. | village, house
street | /striːt/ | con phố | a | duongpho | *I live in this {street}. | Tớ sống ở con phố này. | village, garden
city | /ˈsɪti/ | thành phố | a | city | *I live in a big {city}. | Tớ sống ở một thành phố lớn. | village, road
town | /taʊn/ | thị trấn | a | thitran | *I live in a small {town}. | Tớ sống ở một thị trấn nhỏ. | mountains, beach
village | /ˈvɪlɪdʒ/ | ngôi làng | a | langque | *I live in a quiet {village}. | Tớ sống ở một ngôi làng yên tĩnh. | street, city
# ta | Từ tả nơi ở
busy | /ˈbɪzi/ | đông đúc, nhộn nhịp | - | dongduc | *It's a {busy} street. | Đó là một con phố đông đúc. | quiet, small
noisy | /ˈnɔɪzi/ | ồn ào | - | onao | *It's {noisy} here. | Ở đây ồn ào. | quiet, small
quiet | /ˈkwaɪət/ | yên tĩnh | - | yentinh | *It's {quiet} here. | Ở đây yên tĩnh. | noisy, busy`, `
# Where do you live? | Where do you live? = Bạn sống ở đâu?; I live in … Street. = Tớ sống ở phố …; I live at 15 … Street. = Tớ sống ở số nhà 15 phố …
Where do you {live}? | Bạn sống ở đâu? | from, lives
{Where} do you live? – I live in a village. | Bạn sống ở đâu? – Tớ sống ở một ngôi làng. | What, Who
Where {do} you live? | Bạn sống ở đâu? | are, is
I live {at} 15 Green Street. | Tớ sống ở số nhà 15 phố Green. | on, from | Có số nhà thì dùng at: at 15 Green Street; chỉ có tên phố thì dùng in: in Green Street.
# What's the street like? | What's the … like? = … trông như thế nào?; It's a busy street. = Đó là một con phố đông đúc.
What's the street {like}? – It's a busy street. | Con phố đó như thế nào? – Đó là một con phố đông đúc. | live, from
What's the village like? – It's a {quiet} village. | Ngôi làng đó như thế nào? – Đó là một ngôi làng yên tĩnh. | live, street`);

  U(12, `
# nghe | Nghề nghiệp
actor | /ˈæktə/ | diễn viên | a | dienvien | *He's an {actor}. | Chú ấy là diễn viên. | nurse, farmer
farmer | /ˈfɑːmə/ | nông dân | a | farmer | *He's a {farmer}. | Chú ấy là nông dân. | policeman, nurse
nurse | /nɜːs/ | y tá | a | nurse | *She's a {nurse}. | Cô ấy là y tá. | farmer, actor
office worker | /ˈɒfɪs wɜːkə/ | nhân viên văn phòng | a | nvvanphong | *He's an {office worker}. | Chú ấy là nhân viên văn phòng. | policeman, farmer
policeman | /pəˈliːsmən/ | cảnh sát | a | canhsat | *He's a {policeman}. | Chú ấy là cảnh sát. | office worker, actor
# noi | Nơi làm việc
factory | /ˈfæktri/ | nhà máy | a | nhamay | *He works at a {factory}. | Chú ấy làm việc ở nhà máy. | hospital, farm
farm | /fɑːm/ | trang trại | a | farm | *He works on a {farm}. | Chú ấy làm việc ở trang trại. | factory, hospital
hospital | /ˈhɒspɪtl/ | bệnh viện | a | hospital | *She works at a {hospital}. | Cô ấy làm việc ở bệnh viện. | farm, factory
nursing home | /ˈnɜːsɪŋ həʊm/ | viện dưỡng lão | a | vienduonglao | *She works at a {nursing home}. | Cô ấy làm việc ở viện dưỡng lão. | factory, farm`, `
# What does he / she do? | What does he / she do? = Chú ấy / Cô ấy làm nghề gì?; He's / She's a … = Chú ấy / Cô ấy là …
What {does} he do? – He's a policeman. | Chú ấy làm nghề gì? – Chú ấy là cảnh sát. | do, is
What does she {do}? – She's a nurse. | Cô ấy làm nghề gì? – Cô ấy là y tá. | does, doing
He's {an} actor. | Chú ấy là diễn viên. | a, is | Dùng an trước từ bắt đầu bằng nguyên âm: an actor, an office worker.
# Where does he / she work? | Where does he / she work? = Chú ấy / Cô ấy làm việc ở đâu?; He works at a … = Chú ấy làm việc ở …; on a farm = ở trang trại
{Where} does he work? – He works at a factory. | Chú ấy làm việc ở đâu? – Chú ấy làm việc ở nhà máy. | What, Who
She {works} at a hospital. | Cô ấy làm việc ở bệnh viện. | work, working | He, She đi với động từ thêm s: She works.
Where does he {work}? – He works on a farm. | Chú ấy làm việc ở đâu? – Chú ấy làm việc ở trang trại. | works, working | Sau does, động từ giữ nguyên: Where does he work?`);

  U(13, `
# dang | Dáng người
big | /bɪɡ/ | to lớn | - | tobeo | *My uncle is {big}. | Chú tớ to lớn. | slim, noisy
short | /ʃɔːt/ | thấp | - | short | *My sister is {short}. | Em gái tớ thấp. | tall, slim
slim | /slɪm/ | mảnh mai | - | manhmai | *My aunt is {slim}. | Cô tớ mảnh mai. | big, short
tall | /tɔːl/ | cao | - | tall | *My brother is {tall}. | Anh trai tớ cao. | short, noisy
# mat | Khuôn mặt, mái tóc
long hair | /lɒŋ heə/ | tóc dài | - | tocdai | *She has {long hair}. | Bạn ấy có tóc dài. | short hair, big eyes
short hair | /ʃɔːt heə/ | tóc ngắn | - | tocngan | *He has {short hair}. | Bạn ấy có tóc ngắn. | long hair, long ears
round face | /raʊnd feɪs/ | khuôn mặt tròn | - | mattron | *He has a {round face}. | Bạn ấy có khuôn mặt tròn. | long face, big nose
big eyes | /bɪɡ aɪz/ | đôi mắt to | - | matto | *He has {big eyes}. | Bạn ấy có đôi mắt to. | long hair, small eyes`, `
# What does he / she look like? | What does he / she look like? = Bạn ấy trông như thế nào?; He's / She's … = Bạn ấy …; He / She has … = Bạn ấy có …
What does he look {like}? | Bạn ấy trông như thế nào? | want, from
What {does} she look like? | Bạn ấy trông như thế nào? | do, is
What does she {look} like? | Bạn ấy trông như thế nào? | looks, looking
She {has} long hair. | Bạn ấy có tóc dài. | have, is
He {is} tall. | Bạn ấy cao. | has, are | Tả dáng người dùng is: He is tall. Tả tóc, mắt, mặt dùng has: He has big eyes.
He has {a} round face. | Bạn ấy có khuôn mặt tròn. | an, is`);

  U(14, `
# buoi | Các buổi trong ngày
morning | /ˈmɔːnɪŋ/ | buổi sáng | - | buoisang | *I get up in the {morning}. | Tớ thức dậy vào buổi sáng. | evening, afternoon
noon | /nuːn/ | buổi trưa | - | buoitrua | *I have lunch at {noon}. | Tớ ăn trưa vào buổi trưa. | evening, morning
afternoon | /ˌɑːftəˈnuːn/ | buổi chiều | - | buoichieu | *I fly my kite in the {afternoon}. | Tớ thả diều vào buổi chiều. | morning, evening
evening | /ˈiːvnɪŋ/ | buổi tối | - | buoitoi | *I do my homework in the {evening}. | Tớ làm bài tập vào buổi tối. | morning, afternoon
# viec | Việc hằng ngày
clean the floor | /kliːn ðə flɔː/ | lau sàn nhà | - | launha | *I {clean the floor} in the morning. | Tớ lau sàn nhà vào buổi sáng. | wash the dishes, watch TV
help with the cooking | /help wɪð ðə ˈkʊkɪŋ/ | giúp nấu ăn | - | phubep | *I {help with the cooking} at noon. | Tớ giúp nấu ăn vào buổi trưa. | wash the clothes, clean the floor
wash the clothes | /wɒʃ ðə kləʊðz/ | giặt quần áo | - | giatdo | *I {wash the clothes} in the afternoon. | Tớ giặt quần áo vào buổi chiều. | wash the dishes, watch TV
wash the dishes | /wɒʃ ðə ˈdɪʃɪz/ | rửa bát | - | washdishes | *I {wash the dishes} in the evening. | Tớ rửa bát vào buổi tối. | wash the clothes, clean the floor
watch TV | /wɒtʃ ˌtiː ˈviː/ | xem ti vi | - | tvxem | *I {watch TV} in the evening. | Tớ xem ti vi vào buổi tối. | help with the cooking, wash the clothes`, `
# When do you …? | When do you …? = Bạn … vào lúc nào?; in the morning / afternoon / evening = vào buổi sáng / chiều / tối; at noon = vào buổi trưa
{When} do you watch TV? – In the evening. | Bạn xem ti vi khi nào? – Vào buổi tối. | Who, What
When do you {wash} the dishes? | Bạn rửa bát khi nào? | washes, washing
I watch TV {in} the evening. | Tớ xem ti vi vào buổi tối. | on, at
I help with the cooking {at} noon. | Tớ giúp nấu ăn vào buổi trưa. | on, to | Buổi trưa dùng at: at noon; các buổi khác dùng in the: in the morning.
# What do you do in the …? | What do you do in the morning? = Bạn làm gì vào buổi sáng?; I … = Tớ …
What do you {do} in the morning? | Bạn làm gì vào buổi sáng? | does, doing
{What} do you do in the afternoon? – I clean the floor. | Bạn làm gì vào buổi chiều? – Tớ lau sàn nhà. | When, Where`,
    nguoi("I ", "Tớ ", ["clean the floor=lau sàn nhà", "help with the cooking=giúp nấu ăn", "wash the clothes=giặt quần áo", "wash the dishes=rửa bát", "watch TV=xem ti vi"]));

  U(15, `
# noi | Đi đâu cuối tuần?
cinema | /ˈsɪnəmə/ | rạp chiếu phim | a | cinema | *He goes to the {cinema} on Saturdays. | Anh ấy đến rạp chiếu phim vào thứ Bảy. | swimming pool, shopping centre
shopping centre | /ˈʃɒpɪŋ sentə/ | trung tâm mua sắm | a | shoppingcentre | *She goes to the {shopping centre} on Sundays. | Cô ấy đến trung tâm mua sắm vào Chủ nhật. | cinema, sports centre
sports centre | /ˈspɔːts sentə/ | trung tâm thể thao | a | sportscentre | *He goes to the {sports centre} on Sundays. | Anh ấy đến trung tâm thể thao vào Chủ nhật. | shopping centre, cinema
swimming pool | /ˈswɪmɪŋ puːl/ | bể bơi | a | pool | *She goes to the {swimming pool} on Saturdays. | Cô ấy đến bể bơi vào thứ Bảy. | sports centre, cinema
# viec | Làm gì cuối tuần?
cook meals | /kʊk miːlz/ | nấu bữa ăn | - | nauan | *They {cook meals} on Sundays. | Họ nấu ăn vào Chủ nhật. | do yoga, play tennis
do yoga | /duː ˈjəʊɡə/ | tập yoga | - | yoga | *They {do yoga} on Saturdays. | Họ tập yoga vào thứ Bảy. | watch films, cook meals
play tennis | /pleɪ ˈtenɪs/ | chơi quần vợt | - | tennis | *They {play tennis} on Sundays. | Họ chơi quần vợt vào Chủ nhật. | cook meals, do yoga
watch films | /wɒtʃ fɪlmz/ | xem phim | - | xemphim | *They {watch films} on Saturdays. | Họ xem phim vào thứ Bảy. | play tennis, do yoga`, `
# Where does he / she go on …? | Where does he / she go on Saturdays? = Anh ấy / Cô ấy đi đâu vào thứ Bảy?; He / She goes to the … = Anh ấy / Cô ấy đến …
Where does he {go} on Saturdays? | Anh ấy đi đâu vào thứ Bảy? | goes, going | Sau does, động từ giữ nguyên: Where does he go?
She {goes} to the swimming pool. | Cô ấy đến bể bơi. | go, going
{Where} does she go on Sundays? – She goes to the cinema. | Cô ấy đi đâu vào Chủ nhật? – Cô ấy đến rạp chiếu phim. | What, Who
# What does he / she do on …? | What does he / she do on Sundays? = Anh ấy / Cô ấy làm gì vào Chủ nhật?; He / She … (động từ thêm s, es)
What {does} she do on Sundays? | Cô ấy làm gì vào Chủ nhật? | do, is
He {plays} tennis on Sundays. | Anh ấy chơi quần vợt vào Chủ nhật. | play, playing
She {does} yoga on Saturdays. | Cô ấy tập yoga vào thứ Bảy. | do, doing`,
    nguoi("I ", "Tớ ", ["cook meals=nấu bữa ăn", "do yoga=tập yoga", "play tennis=chơi quần vợt", "watch films=xem phim"]));

  U(16, `
# troi | Thời tiết
cloudy | /ˈklaʊdi/ | nhiều mây | - | cloudy | *It was {cloudy} yesterday. | Hôm qua trời nhiều mây. | sunny, windy
rainy | /ˈreɪni/ | có mưa | - | rain | *It was {rainy} yesterday. | Hôm qua trời mưa. | windy, sunny
sunny | /ˈsʌni/ | có nắng | - | sunny | *It was {sunny} last weekend. | Cuối tuần trước trời nắng. | rainy, cloudy
windy | /ˈwɪndi/ | nhiều gió | - | windy | *It was {windy} last weekend. | Cuối tuần trước trời nhiều gió. | sunny, rainy
# noi | Mình đi đâu nhé?
bakery | /ˈbeɪkəri/ | tiệm bánh | a | tiembanh | *Do you want to go to the {bakery}? | Bạn có muốn đến tiệm bánh không? | bookshop, water park
bookshop | /ˈbʊkʃɒp/ | hiệu sách | a | hieusach | *Do you want to go to the {bookshop}? | Bạn có muốn đến hiệu sách không? | bakery, supermarket
food stall | /ˈfuːd stɔːl/ | quầy bán đồ ăn | a | quayan | *Do you want to go to the {food stall}? | Bạn có muốn đến quầy đồ ăn không? | water park, bookshop
supermarket | /ˈsuːpəmɑːkɪt/ | siêu thị | a | supermarket | *Do you want to go to the {supermarket}? | Bạn có muốn đi siêu thị không? | bakery, food stall
water park | /ˈwɔːtə pɑːk/ | công viên nước | a | cviennuoc | *Do you want to go to the {water park}? | Bạn có muốn đến công viên nước không? | supermarket, food stall`, `
# What was the weather like? | What was the weather like last weekend? = Thời tiết cuối tuần trước thế nào?; It was … = Trời …
What was the {weather} like last weekend? | Thời tiết cuối tuần trước thế nào? | street, subject
What {was} the weather like yesterday? | Thời tiết hôm qua thế nào? | were, are
It {was} sunny last weekend. | Cuối tuần trước trời nắng. | were, are
# Do you want to go to the …? | Do you want to go to the …? = Bạn có muốn đến … không?; Great! Let's go. = Tuyệt! Mình đi thôi.; Sorry, I can't. = Tiếc quá, tớ không đi được.
Do you {want} to go to the bakery? | Bạn có muốn đến tiệm bánh không? | wants, can
Do you want to go to the water park? – Great! {Let's} go. | Bạn có muốn đến công viên nước không? – Tuyệt! Mình đi thôi. | It's, I'm
Do you want to go to the bookshop? – {Sorry}, I can't. | Bạn có muốn đến hiệu sách không? – Tiếc quá, tớ không đi được. | Great, Yes`);

  U(17, `
# tu | Biển báo và chỉ đường
stop | /stɒp/ | dừng lại | - | dunglai | *Look at the sign. {Stop}! | Nhìn biển báo kìa. Dừng lại! | go straight, turn left
go straight | /ɡəʊ streɪt/ | đi thẳng | - | dithang | *{Go straight}, please. | Bạn hãy đi thẳng. | turn round, turn right
turn left | /tɜːn left/ | rẽ trái | - | retrai | *{Turn left}, please. | Bạn hãy rẽ trái. | turn right, stop
turn right | /tɜːn raɪt/ | rẽ phải | - | rephai | *{Turn right}, please. | Bạn hãy rẽ phải. | turn left, go straight
turn round | /tɜːn raʊnd/ | quay lại | - | quaydau | *{Turn round}, please. | Bạn hãy quay lại. | go straight, turn right`, `
# What does it say? | What does it say? = Biển báo này nói gì?; It says 'stop'. = Biển báo nói "dừng lại".
What does it {say}? – It says 'stop'. | Biển báo nói gì? – Biển báo nói "dừng lại". | says, saying
What {does} it say? | Biển báo nói gì? | do, is
It {says} 'turn left'. | Biển báo nói "rẽ trái". | say, saying
# How can I get to the …? | How can I get to the …? = Tớ đến … bằng cách nào?; Go straight and turn left. = Đi thẳng rồi rẽ trái.
{How} can I get to the bookshop? | Tớ đến hiệu sách bằng cách nào? | What, Who
How can I {get} to the cinema? | Tớ đến rạp chiếu phim bằng cách nào? | gets, getting
Go straight {and} turn right. | Đi thẳng rồi rẽ phải. | but, at
{Turn} left at the bakery. | Rẽ trái ở chỗ tiệm bánh. | Turns, Turning`);

  U(18, `
# vitri | Ở chỗ nào?
behind | /bɪˈhaɪnd/ | ở đằng sau | - | dangsau | *The ball is {behind} the box. | Quả bóng ở đằng sau cái hộp. | between, opposite
between | /bɪˈtwiːn/ | ở giữa (hai vật) | - | p-between | *The ball is {between} the boxes. | Quả bóng ở giữa hai cái hộp. | behind, opposite
near | /nɪə/ | ở gần | - | near | *The ball is {near} the box. | Quả bóng ở gần cái hộp. | in, under
opposite | /ˈɒpəzɪt/ | ở đối diện | - | opposite | *The house is {opposite} the shop. | Ngôi nhà ở đối diện cửa hàng. | behind, between
# mua | Đi mua sắm
gift shop | /ˈɡɪft ʃɒp/ | cửa hàng quà tặng | a | quatang | *Where's the {gift shop}? | Cửa hàng quà tặng ở đâu? | bakery, bookshop
skirt | /skɜːt/ | chân váy | a | skirt | *How much is the {skirt}? | Chân váy này giá bao nhiêu? | T-shirt, gift shop
T-shirt | /ˈtiː ʃɜːt/ | áo phông | a | tshirt | *How much is the {T-shirt}? | Áo phông này giá bao nhiêu? | skirt, gift shop`, `
# Where's the …? | Where's the …? = … ở đâu?; It's near / behind / opposite the … = Nó ở gần / đằng sau / đối diện …; between … and … = giữa … và …
{Where's} the gift shop? – It's near the cinema. | Cửa hàng quà tặng ở đâu? – Nó ở gần rạp chiếu phim. | When's, Who's
The bakery is {between} the bookshop and the cinema. | Tiệm bánh ở giữa hiệu sách và rạp chiếu phim. | opposite, behind | Ở giữa hai nơi dùng between … and …
Where's the bookshop? – {It's} opposite the bakery. | Hiệu sách ở đâu? – Nó ở đối diện tiệm bánh. | They're, I'm
# How much is the …? | How much is the …? = … giá bao nhiêu?; It's … thousand dong. = Nó giá … nghìn đồng.
How {much} is the skirt? | Chân váy này giá bao nhiêu? | many, old | Hỏi giá tiền dùng How much, hỏi số lượng dùng How many.
{How} much is the T-shirt? | Áo phông này giá bao nhiêu? | What, When
It's fifty {thousand} dong. | Nó giá năm mươi nghìn đồng. | years, much`);

  U(19, `
# con | Các con vật
crocodiles | /ˈkrɒkədaɪlz/ | những con cá sấu | s | crocodile*3 | *They're {crocodiles}. | Đó là những con cá sấu. | lions, giraffes
giraffes | /dʒəˈrɑːfs/ | những con hươu cao cổ | s | giraffe*3 | *They're {giraffes}. | Đó là những con hươu cao cổ. | hippos, lions
hippos | /ˈhɪpəʊz/ | những con hà mã | s | hippo*3 | *They're {hippos}. | Đó là những con hà mã. | crocodiles, giraffes
lions | /ˈlaɪənz/ | những con sư tử | s | lion*3 | *They're {lions}. | Đó là những con sư tử. | hippos, crocodiles
# lam | Chúng làm gì giỏi?
dance beautifully | /dɑːns ˈbjuːtɪfli/ | nhảy múa đẹp | - | congmua | *Peacocks {dance beautifully}. | Những con công nhảy múa rất đẹp. | roar loudly, run quickly
roar loudly | /rɔː ˈlaʊdli/ | gầm to | - | gamto | *Lions {roar loudly}. | Những con sư tử gầm rất to. | sing merrily, dance beautifully
run quickly | /rʌn ˈkwɪkli/ | chạy nhanh | - | chaynhanh | *Horses {run quickly}. | Những con ngựa chạy rất nhanh. | sing merrily, roar loudly
sing merrily | /sɪŋ ˈmerəli/ | hót vui vẻ | - | hotvui | *Birds {sing merrily}. | Những con chim hót rất vui. | run quickly, roar loudly`, `
# What are these animals? | What are these animals? = Đây là những con vật gì?; They're … = Chúng là những con …
What are {these} animals? | Đây là những con vật gì? | this, that
What {are} these animals? | Đây là những con vật gì? | is, am
What are these animals? – {They're} hippos. | Đây là những con vật gì? – Chúng là những con hà mã. | It's, He's
# Why do you like …? | Why do you like …? = Vì sao bạn thích …?; Because they … = Vì chúng …
{Why} do you like lions? – Because they roar loudly. | Vì sao bạn thích sư tử? – Vì chúng gầm rất to. | Where, When
Why do you like peacocks? – {Because} they dance beautifully. | Vì sao bạn thích công? – Vì chúng nhảy múa rất đẹp. | But, When
Horses run {quickly}. | Những con ngựa chạy rất nhanh. | quick, horse | Tả cách làm một việc thường thêm -ly: quick thành quickly.`);

  U(20, `
# tu | Ở trại hè
building a campfire | /ˈbɪldɪŋ ə ˈkæmpfaɪə/ | đang đốt lửa trại | - | dotlua | *He's {building a campfire}. | Bạn ấy đang đốt lửa trại. | taking a photo, telling a story
dancing around the campfire | /ˈdɑːnsɪŋ əˈraʊnd ðə ˈkæmpfaɪə/ | đang nhảy múa quanh lửa trại | - | mualua | *They're {dancing around the campfire}. | Các bạn ấy đang nhảy múa quanh lửa trại. | playing card games, putting up a tent
playing card games | /ˈpleɪɪŋ kɑːd ɡeɪmz/ | đang chơi bài | - | choibai | *They're {playing card games}. | Các bạn ấy đang chơi bài. | playing tug of war, singing songs
playing tug of war | /ˈpleɪɪŋ tʌɡ əv wɔː/ | đang chơi kéo co | - | keoco | *They're {playing tug of war}. | Các bạn ấy đang chơi kéo co. | playing card games, singing songs
putting up a tent | /ˈpʊtɪŋ ʌp ə tent/ | đang dựng lều | - | dunglieu | *He's {putting up a tent}. | Bạn ấy đang dựng lều. | taking a photo, telling a story
singing songs | /ˈsɪŋɪŋ sɒŋz/ | đang hát | - | hatcahat | *They're {singing songs}. | Các bạn ấy đang hát. | playing tug of war, playing card games
taking a photo | /ˈteɪkɪŋ ə ˈfəʊtəʊ/ | đang chụp ảnh | - | chupanh | *He's {taking a photo}. | Bạn ấy đang chụp ảnh. | putting up a tent, building a campfire
telling a story | /ˈtelɪŋ ə ˈstɔːri/ | đang kể chuyện | - | kechuyen | *She's {telling a story}. | Cô ấy đang kể chuyện. | taking a photo, putting up a tent`, `
# What's he / she doing? | What's he / she doing? = Bạn ấy đang làm gì?; He's / She's … = Bạn ấy đang … (động từ thêm -ing)
What's she {doing}? – She's telling a story. | Cô ấy đang làm gì? – Cô ấy đang kể chuyện. | do, does
He's {taking} a photo. | Bạn ấy đang chụp ảnh. | take, takes
What's Tom doing? – {He's} putting up a tent. | Tom đang làm gì? – Bạn ấy đang dựng lều. | They're, I'm
# What are they doing? | What are they doing? = Các bạn ấy đang làm gì?; They're … = Các bạn ấy đang …
What {are} they doing? | Các bạn ấy đang làm gì? | is, do
What are they doing? – {They're} singing songs. | Các bạn ấy đang làm gì? – Các bạn ấy đang hát. | He's, She's
They're {playing} tug of war. | Các bạn ấy đang chơi kéo co. | play, plays`,
    Object.assign(nguoi("They are ", "Các bạn ấy đang ", ["dancing around the campfire=nhảy múa quanh lửa trại", "playing card games=chơi bài", "playing tug of war=chơi kéo co", "singing songs=hát"]),
      nguoi("This person is ", "Người này đang ", ["building a campfire=đốt lửa trại", "putting up a tent=dựng lều", "taking a photo=chụp ảnh", "telling a story=kể chuyện"])));

  boUnit("tieng-anh-4", { so: 10, xepMax: 10, be: true, on: 5 });
})();

/* Nội dung Tiếng Anh 11, Unit 1–10 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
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
  var LAN = [["antibiotics", "germs"], ["bacteria", "virus"], ["press-ups", "star jumps", "working out", "muscles"], ["ingredients", "balanced diet", "recipe"], ["examining", "antibiotics"], ["food poisoning", "bacteria"], ["generation gap", "extended family", "nuclear family", "argument"], ["screen time", "social media", "digital natives"], ["dyed hair", "hairstyle", "pierced ears"],
    ["skyscraper", "smart city", "roof garden"], ["cycle path", "pedestrian"], ["sensor", "security camera", "card reader"], ["electric bus", "traffic jam", "infrastructure"], ["scholarship", "application form", "agreement"], ["poster", "scholarship"], ["volunteers", "youth leader"], ["cultural exchange", "ethnic costumes"], ["workshop", "youth leader", "opening ceremony"],
    ["coal", "fossil fuels"], ["melting ice caps", "rising sea levels", "flood"], ["wildfire", "deforestation"], ["carbon dioxide", "greenhouse effect"], ["crops", "cattle farming"], ["drought", "deforestation"], ["citadel", "pagoda", "ancient town", "museum"], ["limestone cave", "limestone islands"], ["folk singing", "water puppet show", "gong performance"], ["crowdfunding", "fine"],
    ["graduation", "bachelor's degree", "university"], ["vocational school", "university", "education fair"], ["apprentice", "hands-on training", "mechanic"], ["tuition fees", "wage"], ["entrance exam", "bachelor's degree", "brochure"], ["washing machine", "dryer", "washing powder"], ["folding clothes", "iron", "dryer"], ["babysitting", "pocket money"], ["cooking", "rice cooker"], ["part-time job", "babysitting", "dog walking"], ["mop", "cleaning the house"],
    ["bullying", "cyberbullying", "body shaming", "peer pressure", "violence", "depression", "anxiety"], ["crime", "poverty"], ["campaign", "survey"], ["overpopulation", "poverty"], ["national park", "tropical forest", "flora and fauna"], ["mangroves", "tropical forest", "wetland"], ["delta", "wetland"], ["scuba diving", "coral reef"], ["insects", "food chain", "flora and fauna"], ["eagle", "bat"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-11");
  };

  U(1, `
# benh | Bệnh tật
bacteria | /bækˈtɪəriə/ | vi khuẩn | s | vikhuan | *{Bacteria} are tiny living things. You need a microscope to see them. | Vi khuẩn là sinh vật tí hon, phải dùng kính hiển vi mới thấy. | Muscles, Recipes
virus | /ˈvaɪrəs/ | vi-rút | a | vi-rut | *Flu is caused by a {virus}. | Bệnh cúm do vi-rút gây ra. | muscle, recipe
antibiotics | /ˌæntibaɪˈɒtɪks/ | thuốc kháng sinh | s | khangsinh | *Take {antibiotics} only when the doctor tells you to. | Chỉ uống kháng sinh khi bác sĩ dặn. | press-ups, organisms
examining | /ɪɡˈzæmɪnɪŋ/ | khám (bệnh) | - | khambenh | *The doctor is {examining} the boy's heart. | Bác sĩ đang khám tim cho cậu bé. | cooking, spreading
food poisoning | /ˈfuːd ˌpɔɪzənɪŋ/ | ngộ độc thực phẩm | 0 | ngodoc | *He got {food poisoning} after eating old fish. | Bạn ấy bị ngộ độc sau khi ăn cá ươn. | life expectancy, balanced diet
# khoe | Sống khỏe
balanced diet | /ˌbælənst ˈdaɪət/ | chế độ ăn cân bằng | a | antotkhoe | *Vegetables, fish, rice and fruit make a {balanced diet}. | Rau, cá, cơm và hoa quả tạo nên chế độ ăn cân bằng. | press-up, virus
muscles | /ˈmʌslz/ | cơ bắp | - | strong | *Lifting weights makes your {muscles} bigger. | Nâng tạ làm cơ bắp to hơn. | germs, recipes
press-ups | /ˈpres ʌps/ | hít đất, chống đẩy | - | hitdat | *Lie on the floor and use your arms to do {press-ups}. | Nằm xuống sàn rồi dùng tay để hít đất. | recipes, antibiotics
star jumps | /ˈstɑː dʒʌmps/ | bật nhảy dang tay chân | - | batsao | *When you do {star jumps}, you open your arms and legs in the air. | Khi bật nhảy dang tay chân, bạn mở rộng tay và chân trên không. | recipes, viruses
working out | /ˌwɜːkɪŋ ˈaʊt/ | tập thể dục | - | phongtap | *He is {working out} at the gym. | Anh ấy đang tập ở phòng gym. | giving up, cutting down
# nau | Nấu ăn lành mạnh
recipe | /ˈresəpi/ | công thức nấu ăn | a | congthuc | *Follow the {recipe} to make this cake. | Làm theo công thức để làm bánh này. | germ, muscle
ingredients | /ɪnˈɡriːdiənts/ | nguyên liệu | s | nguyenlieu | *We need these {ingredients}: eggs, milk and bread. | Ta cần các nguyên liệu: trứng, sữa và bánh mì. | bacteria, muscles
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Life {expectancy} in Viet Nam is about 74 years. | Tuổi thọ trung bình ở Việt Nam khoảng 74. | treatment, strength | life expectancy = tuổi thọ
You should cut {down} on sugar. | Bạn nên ăn bớt đường. | up, out | cut down on = cắt giảm
My uncle {gave} up smoking last year. | Năm ngoái chú tớ đã bỏ thuốc lá. | cut, worked | give up = từ bỏ
Germs can {spread} from person to person. | Mầm bệnh có thể lây từ người này sang người khác. | examine, exercise | spread = lây lan
She {suffers} from headaches. | Cô ấy bị chứng đau đầu. | spreads, treats | suffer from = bị, chịu đựng (bệnh)
There is a new {treatment} for this disease. | Có cách chữa mới cho căn bệnh này. | muscle, ingredient | treatment = cách điều trị
Fruit is full of {nutrients}. | Hoa quả đầy chất dinh dưỡng. | infections, diseases | nutrient = chất dinh dưỡng
# Quá khứ đơn hay hiện tại hoàn thành? | Có mốc thời gian đã qua: quá khứ đơn. Kéo dài đến nay hoặc không nói rõ khi nào: hiện tại hoàn thành
He {started} working out last month. | Anh ấy bắt đầu tập từ tháng trước. | has started, starts
I {have been} healthy since I changed my diet. | Tớ khỏe mạnh từ khi đổi chế độ ăn. | was, am
She {has had} a cold for three days. | Bạn ấy bị cảm ba ngày nay. | had, has
We {ate} at that restaurant two days ago. | Hai hôm trước chúng tớ ăn ở nhà hàng đó. | have eaten, eat
{Have} you ever tried yoga? | Bạn đã bao giờ thử tập yoga chưa? | Did, Do
When {did} you see the doctor? | Bạn đi khám khi nào? | have, has
My grandfather {has lived} to be 90 and still walks every day. | Ông tớ đã sống đến 90 tuổi và ngày nào cũng đi bộ. | lived, live
I haven't eaten fast food {since} last year. | Tớ không ăn đồ ăn nhanh từ năm ngoái. | for, ago`,
    { examining: { dung: "The doctor is examining the child.", dungvi: "Bác sĩ đang khám cho em nhỏ." }, muscles: { dung: "He has strong muscles.", dungvi: "Anh ấy có cơ bắp khỏe." }, "press-ups": { dung: "He is doing press-ups.", dungvi: "Bạn ấy đang hít đất." }, "star jumps": { dung: "He is doing star jumps.", dungvi: "Bạn ấy đang bật nhảy dang tay chân." }, "working out": { dung: "This person is working out.", dungvi: "Người này đang tập thể dục." } });

  U(2, `
# giadinh | Gia đình
extended family | /ɪkˌstendɪd ˈfæməli/ | đại gia đình | - | giadinhlon | *Three generations live together in our {extended family}. | Đại gia đình tớ có ba thế hệ sống chung. | hairstyle, screen time
nuclear family | /ˌnjuːkliə ˈfæməli/ | gia đình hạt nhân | a | giadinhnho | *A {nuclear family} has only parents and children. | Gia đình hạt nhân chỉ có bố mẹ và con cái. | breadwinner, hairstyle
generation gap | /ˌdʒenəˈreɪʃn ɡæp/ | khoảng cách thế hệ | a | thehekhacbiet | *Grandpa and I like different music. That's the {generation gap}. | Ông và tớ thích nhạc khác nhau, đó là khoảng cách thế hệ. | breadwinner, screen time
argument | /ˈɑːɡjumənt/ | cuộc tranh cãi | - | tranhcai | *They had a loud {argument} about money. | Họ tranh cãi to tiếng về tiền bạc. | hairstyle, breadwinner
breadwinner | /ˈbredwɪnə/ | trụ cột kinh tế | a | truotcot | *Grandpa was the only {breadwinner}. Grandma stayed at home. | Ông là người kiếm tiền duy nhất, bà ở nhà. | digital native, argument
# congnghe | Tuổi teen và công nghệ
screen time | /ˈskriːn taɪm/ | thời gian dùng màn hình | 0 | thoigianmanhinh | *Five hours of {screen time} a day is bad for your eyes. | Dùng màn hình năm tiếng một ngày có hại cho mắt. | privacy, conflict
digital natives | /ˌdɪdʒɪtl ˈneɪtɪvz/ | thế hệ lớn lên cùng công nghệ | s | themaytinh | *Born in the age of the Internet, we are {digital natives}. | Sinh ra trong thời Internet, chúng tớ là thế hệ công nghệ. | breadwinners, grandparents
social media | /ˌsəʊʃl ˈmiːdiə/ | mạng xã hội | 0 | mxh | *He posts photos on {social media} every day. | Ngày nào bạn ấy cũng đăng ảnh lên mạng xã hội. | extended families, arguments
# mautuan | Chuyện hay bất đồng
pierced ears | /ˌpɪəst ˈɪəz/ | tai xỏ khuyên | - | xokhuyen | *She has {pierced ears}, so she can wear earrings. | Bạn ấy xỏ khuyên tai nên đeo được bông tai. | dyed jeans, long arguments
hairstyle | /ˈheəstaɪl/ | kiểu tóc | a | lamtoc | *He asked for a new {hairstyle} at the hairdresser's. | Bạn ấy muốn kiểu tóc mới ở tiệm cắt tóc. | conflict, breadwinner
dyed hair | /ˌdaɪd ˈheə/ | tóc nhuộm | 0 | nhuomtoc | *Our school does not allow {dyed hair}. Natural black is fine. | Trường tớ không cho nhuộm tóc, để đen tự nhiên là được. | homework, honesty
ripped jeans | /ˌrɪpt ˈdʒiːnz/ | quần bò rách | s | quanrach | *Grandma wanted to fix the holes in my {ripped jeans}! | Bà muốn vá mấy lỗ thủng trên quần bò rách của tớ! | pierced ears, hairstyles
privacy | /ˈprɪvəsi/ | sự riêng tư | - | riengtu | *I need some {privacy}. Please don't read my messages. | Tớ cần riêng tư. Xin đừng đọc tin nhắn của tớ. | conflict, screen time
coming home late | /ˌkʌmɪŋ həʊm ˈleɪt/ | về nhà muộn | - | vemuon | *My parents get angry about me {coming home late} at night. | Bố mẹ giận khi tớ về nhà muộn buổi tối. | getting up early, doing homework
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Parents and children sometimes have different {views}. | Bố mẹ và con cái đôi khi có quan điểm khác nhau. | hairstyles, screens | view = quan điểm
Moving house was hard, but we {adapted} quickly. | Chuyển nhà thật khó nhưng chúng tớ thích nghi nhanh. | limited, hired | adapt = thích nghi
{Honesty} is important. Always tell the truth. | Tính trung thực rất quan trọng, hãy luôn nói thật. | Conflict, Freedom | honesty = tính trung thực
Friends have a strong {influence} on teenagers. | Bạn bè có ảnh hưởng lớn đến tuổi teen. | privacy, limit | influence = ảnh hưởng
Mum set a {limit} of one hour of games a day. | Mẹ đặt giới hạn chơi game một tiếng mỗi ngày. | view, value | limit = giới hạn
Little children are {curious}. They ask questions all day. | Trẻ nhỏ rất tò mò, hỏi suốt ngày. | extended, digital | curious = tò mò
# must, have to, should | must: người nói thấy bắt buộc; have to: luật lệ, hoàn cảnh bắt buộc; should: lời khuyên
We {have to} wear a uniform at my school. | Ở trường tớ phải mặc đồng phục. | has to, having to
You {should} talk to your parents more often. | Bạn nên nói chuyện với bố mẹ thường xuyên hơn. | has to, ought
She {has to} be home before 9 p.m. | Bạn ấy phải về nhà trước 9 giờ tối. | have to, should to
You {must} be polite to older people. | Con phải lễ phép với người lớn tuổi. | must to, has to
Did you {have to} help with the housework when you were young? | Hồi nhỏ mẹ có phải giúp việc nhà không? | must, had to
We {had to} walk to school when I was a child. | Hồi bé bố phải đi bộ đến trường. | must, have to
# mustn't hay don't have to? | mustn't: cấm; don't have to: không cần, không bắt buộc; shouldn't: không nên
You {mustn't} cheat in exams. It's not allowed. | Không được gian lận khi thi. | don't have to, needn't
Tomorrow is Sunday. I {don't have to} get up early. | Mai là Chủ nhật, tớ không phải dậy sớm. | mustn't, doesn't have to
You {shouldn't} spend so much time on your phone. | Bạn không nên dùng điện thoại nhiều thế. | don't have, haven't to
He {doesn't have to} cook because his mum does it. | Bạn ấy không phải nấu ăn vì mẹ nấu. | mustn't, don't have to`,
    { "extended family": { dung: "This is an extended family.", dungvi: "Đây là đại gia đình." }, argument: { dung: "They are having an argument.", dungvi: "Họ đang tranh cãi." }, "pierced ears": { dung: "This picture is about pierced ears.", dungvi: "Hình này nói về tai xỏ khuyên." }, privacy: { dung: "This person wants privacy.", dungvi: "Người này muốn riêng tư." }, "coming home late": { dung: "This person is coming home late.", dungvi: "Người này về nhà muộn." } });

  U(3, `
# nha | Tòa nhà, không gian
skyscraper | /ˈskaɪskreɪpə/ | nhà chọc trời | a | nhachoctroi | *The {skyscraper} has eighty floors. | Tòa nhà chọc trời có tám mươi tầng. | pedestrian, sensor
roof garden | /ˈruːf ˌɡɑːdn/ | vườn trên mái | a | vuonmai | *We grow flowers in the {roof garden} on top of the building. | Chúng tớ trồng hoa ở vườn trên mái tòa nhà. | cycle path, card reader
smart city | /ˌsmɑːt ˈsɪti/ | thành phố thông minh | a | thanhphothongminh | *In a {smart city}, computers control the traffic lights and the street lamps. | Ở thành phố thông minh, máy tính điều khiển đèn giao thông và đèn đường. | small village, card reader
infrastructure | /ˈɪnfrəstrʌktʃə/ | cơ sở hạ tầng | - | hatang | *Roads and bridges are part of a city's {infrastructure}. | Đường và cầu là một phần cơ sở hạ tầng của thành phố. | pedestrians, neighbourhood
# dilai | Đi lại
cycle path | /ˈsaɪkl pɑːθ/ | làn đường xe đạp | a | lanxedap | *Ride your bike on the {cycle path}, not on the road. | Hãy đạp xe trên làn xe đạp, đừng đi dưới lòng đường. | skyscraper, card reader
pedestrian | /pəˈdestriən/ | người đi bộ | a | nguoidibo | *The car stopped to let the {pedestrian} cross the street. | Ô tô dừng lại cho người đi bộ qua đường. | skyscraper, sensor
electric bus | /ɪˌlektrɪk ˈbʌs/ | xe buýt điện | - | xebuytdien | *An {electric bus} is quiet and makes no smoke. | Xe buýt điện chạy êm và không nhả khói. | old truck, ugly skyscraper
driverless car | /ˌdraɪvələs ˈkɑː/ | xe tự lái | a | xetulai | *The {driverless car} took us home. Nobody touched the wheel. | Xe tự lái đưa chúng tớ về nhà, không ai chạm vào tay lái. | cycle path, pedestrian
traffic jam | /ˈtræfɪk dʒæm/ | tắc đường | a | tacduong | *Hundreds of cars were stuck in the {traffic jam}. | Hàng trăm ô tô kẹt trong đám tắc đường. | roof garden, sense of community
# congnghe | Công nghệ
card reader | /ˈkɑːd ˌriːdə/ | máy đọc thẻ | a | maydocthe | *Touch your card on the {card reader} to pay. | Chạm thẻ vào máy đọc thẻ để trả tiền. | cycle path, pedestrian
sensor | /ˈsensə/ | cảm biến | a | cambien | *A {sensor} in the street counts the cars. | Cảm biến trên phố đếm số xe. | dweller, garden
security camera | /sɪˈkjʊərəti ˌkæmərə/ | camera an ninh | a | camerannh | *The {security camera} recorded the thief's face. | Camera an ninh đã ghi lại mặt tên trộm. | roof garden, cycle path
solar panels | /ˌsəʊlə ˈpænlz/ | tấm pin mặt trời | s | tamnangluong | *{Solar panels} on the roof make electricity from sunlight. | Tấm pin trên mái tạo điện từ ánh nắng. | Card readers, City dwellers
`, `
# Từ hay dùng | Từ không vẽ được thành hình
City {dwellers} want cleaner air. | Người dân thành phố muốn không khí sạch hơn. | sensors, paths | city dweller = người sống ở thành phố
This is a {liveable} city with parks and good schools. | Đây là thành phố đáng sống, có công viên và trường tốt. | crowded, stative | liveable = đáng sống
AI helps the city use energy more {efficiently}. | Trí tuệ nhân tạo giúp thành phố dùng năng lượng hiệu quả hơn. | privately, dangerously | efficiently = một cách hiệu quả
Neighbours here know each other. There's a strong sense of {community}. | Hàng xóm ở đây quen nhau, tình làng nghĩa xóm rất bền chặt. | infrastructure, privacy | sense of community = tinh thần cộng đồng
Cameras everywhere may affect our {privacy}. | Camera khắp nơi có thể ảnh hưởng đến sự riêng tư. | article, neighbourhood | privacy = sự riêng tư
I live in a quiet {neighbourhood}. | Tớ sống ở khu dân cư yên tĩnh. | sensor, dweller | neighbourhood = khu dân cư
# Động từ chỉ trạng thái | know, believe, want, need, own, belong, seem… không dùng ở thì tiếp diễn
I {believe} cities will be greener in the future. | Tớ tin tương lai các thành phố sẽ xanh hơn. | am believing, believing
This building {belongs} to the city. | Tòa nhà này thuộc về thành phố. | is belonging, belong
She {owns} a small flat in the centre. | Cô ấy sở hữu một căn hộ nhỏ ở trung tâm. | is owning, own
# Hai nghĩa của think, have, see | Ý kiến, sở hữu: không tiếp diễn; đang suy nghĩ, đang ăn, đang gặp: dùng được tiếp diễn
I {think} the plan is good. | Tớ nghĩ kế hoạch này hay. | am thinking, thinking
We {are thinking} of moving to a smart city. | Chúng tớ đang tính chuyển đến thành phố thông minh. | think, thinks
They {are having} lunch in the roof garden now. | Bây giờ họ đang ăn trưa ở vườn trên mái. | have, has
# Động từ nối | be, look, feel, sound, smell, taste, seem, become + tính từ (không dùng trạng từ)
The new park looks {beautiful}. | Công viên mới trông rất đẹp. | beautifully, beauty
The air here smells {fresh}. | Không khí ở đây thật trong lành. | freshly, freshness
Your idea sounds {interesting}. | Ý kiến của bạn nghe thú vị đấy. | interestingly, interest
People feel {safe} in this neighbourhood. | Mọi người thấy an toàn ở khu này. | safely, safety
The streets became {quiet} after the ban on cars. | Đường phố trở nên yên tĩnh sau khi cấm ô tô. | quietly, quietness`,
    { infrastructure: { dung: "Bridges and roads are infrastructure.", dungvi: "Cầu và đường là cơ sở hạ tầng." }, "electric bus": { dung: "This is an electric bus.", dungvi: "Đây là xe buýt điện." } });

  U(4, `
# sukien | Sự kiện thanh niên
poster | /ˈpəʊstə/ | áp phích | a | apphich2 | *The {poster} on the wall gives the date of the festival. | Áp phích trên tường ghi ngày diễn ra lễ hội. | workshop, volunteer
opening ceremony | /ˈəʊpnɪŋ ˌserəməni/ | lễ khai mạc | - | khaimac | *Flags of ten countries were raised at the {opening ceremony}. | Cờ mười nước được kéo lên trong lễ khai mạc. | application form, scholarship
cultural exchange | /ˌkʌltʃərəl ɪksˈtʃeɪndʒ/ | giao lưu văn hóa | a | hssv-traodoi | *In a {cultural exchange}, students from two countries share food and songs. | Trong giao lưu văn hóa, học sinh hai nước chia sẻ món ăn và bài hát. | traffic jam, driving test
sports games | /ˈspɔːts ɡeɪmz/ | đại hội thể thao | - | ngaythethao | *Athletes run and jump at the {sports games}. | Vận động viên chạy và nhảy ở đại hội thể thao. | scholarships, workshops
workshop | /ˈwɜːkʃɒp/ | hội thảo, buổi tập huấn | a | hoithao | *At the {workshop}, we learned how to work in a team. | Ở buổi tập huấn, chúng tớ học cách làm việc nhóm. | poster, form
live stream | /ˈlaɪv striːm/ | buổi phát trực tiếp | a | tructiep | *I couldn't go, so I watched the {live stream} on my phone. | Tớ không đi được nên xem phát trực tiếp trên điện thoại. | application form, scholarship
# nguoi | Người tham gia
volunteers | /ˌvɒlənˈtɪəz/ | tình nguyện viên | s | tinhnguyen | *The {volunteers} helped visitors for free. | Tình nguyện viên giúp khách mà không lấy tiền. | posters, proposals
youth leader | /ˈjuːθ ˌliːdə/ | thủ lĩnh thanh niên | a | lanhdao | *The {youth leader} spoke to hundreds of young people. | Thủ lĩnh thanh niên nói chuyện với hàng trăm bạn trẻ. | application form, poster
ethnic costumes | /ˌeθnɪk ˈkɒstjuːmz/ | trang phục dân tộc | s | trangphucdantoc | *The dancers wore colourful {ethnic costumes}. | Các vũ công mặc trang phục dân tộc sặc sỡ. | scholarships, live streams
# giayto | Giấy tờ, hợp tác
application form | /ˌæplɪˈkeɪʃn fɔːm/ | đơn đăng kí | - | dondangky | *Write your name and age on the {application form}. | Ghi tên và tuổi vào đơn đăng kí. | opening ceremony, workshop
scholarship | /ˈskɒləʃɪp/ | học bổng | a | hocbong | *She won a {scholarship}, so she doesn't pay school fees. | Bạn ấy được học bổng nên không phải đóng học phí. | volunteer, workshop
agreement | /əˈɡriːmənt/ | thỏa thuận | - | kyket | *ASEAN members signed an {agreement} to work together. | Các nước ASEAN đã kí thỏa thuận hợp tác. | live stream, volunteer
`, `
# Từ hay dùng | Từ không vẽ được thành hình
I want to {apply} for the ASEAN youth programme. | Tớ muốn nộp đơn vào chương trình thanh niên ASEAN. | aim, promote | apply for = nộp đơn, đăng kí
The trip was {eye-opening}. I learned so much. | Chuyến đi mở mang tầm mắt, tớ học được rất nhiều. | qualified, official | eye-opening = mở mang tầm mắt
Volunteers make a great {contribution} to the event. | Tình nguyện viên đóng góp rất lớn cho sự kiện. | region, proposal | contribution = sự đóng góp
She developed her {leadership} skills at the workshop. | Bạn ấy phát triển kĩ năng lãnh đạo ở buổi tập huấn. | celebration, theme | leadership skills = kĩ năng lãnh đạo
You must speak English to be {qualified} for the job. | Phải nói được tiếng Anh mới đủ điều kiện làm việc này. | current, cultural | qualified = đủ điều kiện, trình độ
We discussed {current} issues like climate change. | Chúng tớ thảo luận các vấn đề thời sự như biến đổi khí hậu. | qualified, eye-opening | current issue = vấn đề hiện nay
Viet Nam is in the Southeast Asian {region}. | Việt Nam nằm trong khu vực Đông Nam Á. | theme, youth | region = khu vực
# Danh động từ (V-ing) làm chủ ngữ | V-ing đứng đầu câu, động từ chia số ít
{Volunteering} helps you learn new skills. | Làm tình nguyện giúp bạn học kĩ năng mới. | Volunteer, Volunteered
{Making} friends from other countries is fun. | Kết bạn với người nước khác rất vui. | Make, Made
Learning languages {opens} many doors. | Học ngoại ngữ mở ra nhiều cơ hội. | open, opening
# V-ing làm tân ngữ | Sau enjoy, avoid, finish, mind, suggest, practise…
I enjoy {taking} part in cultural events. | Tớ thích tham gia các sự kiện văn hóa. | to take, take
They finished {making} the poster last night. | Tối qua họ làm xong áp phích. | to make, make
Would you mind {helping} us with the live stream? | Bạn giúp chúng tớ phát trực tiếp được không? | to help, help
# V-ing sau giới từ | in, of, about, for, at, by… + V-ing
She is interested in {joining} the youth club. | Bạn ấy muốn tham gia câu lạc bộ thanh niên. | join, to join
He is good at {speaking} in public. | Bạn ấy giỏi nói trước đám đông. | speak, to speak
Thank you for {inviting} me to the workshop. | Cảm ơn bạn đã mời tớ dự tập huấn. | invite, to invite
We are looking forward to {meeting} the volunteers. | Chúng tớ mong được gặp các tình nguyện viên. | meet, met | Trong look forward to, to là giới từ nên đi với V-ing.
My dream is {studying} abroad. | Ước mơ của tớ là được đi du học. | studied, study`,
    { "opening ceremony": { dung: "This is an opening ceremony.", dungvi: "Đây là lễ khai mạc." }, "sports games": { dung: "They are at the sports games.", dungvi: "Họ đang ở đại hội thể thao." }, "application form": { dung: "This is an application form.", dungvi: "Đây là đơn đăng kí." }, agreement: { dung: "This is an agreement.", dungvi: "Đây là một thỏa thuận." } });

  U(5, `
# nguyennhan | Nguyên nhân
coal | /kəʊl/ | than | 0 | dotthan | *Burning {coal} makes black smoke. | Đốt than sinh ra khói đen. | wind, leaflet
fossil fuels | /ˈfɒsl ˌfjuːəlz/ | nhiên liệu hóa thạch | s | nhienlieu | *Oil, gas and coal are {fossil fuels}. | Dầu, khí đốt và than là nhiên liệu hóa thạch. | crops, leaflets
carbon dioxide | /ˌkɑːbən daɪˈɒksaɪd/ | khí CO₂ | 0 | khico2nong | *Trees take in {carbon dioxide} from the air. | Cây hấp thụ khí CO₂ trong không khí. | black soot, soil
greenhouse effect | /ˈɡriːnhaʊs ɪˌfekt/ | hiệu ứng nhà kính | - | hieuungnhakinh | *Because of the {greenhouse effect}, heat can't escape from the Earth. | Vì hiệu ứng nhà kính, nhiệt không thoát khỏi Trái Đất được. | leaflet campaign, landfill
deforestation | /ˌdiːˌfɒrɪˈsteɪʃn/ | nạn phá rừng | 0 | chatcay | *{Deforestation} means cutting down too many trees. | Phá rừng là chặt quá nhiều cây. | Farming, Flooding
cattle farming | /ˈkætl ˌfɑːmɪŋ/ | chăn nuôi bò | 0 | channuoi | *Cows produce methane, so {cattle farming} warms the planet. | Bò thải khí mê-tan nên chăn nuôi bò làm Trái Đất nóng lên. | wind energy, soil
landfill | /ˈlændfɪl/ | bãi chôn rác | a | dongrac | *Our rubbish goes to the {landfill} outside the city. | Rác của chúng ta được đưa ra bãi chôn ngoài thành phố. | atmosphere, crop
# hauqua | Hậu quả
melting ice caps | /ˌmeltɪŋ ˈaɪs kæps/ | chỏm băng tan | s | bangtan | *Polar bears lose their homes because of {melting ice caps}. | Gấu trắng mất nơi ở vì băng tan. | fossil fuels, landfills
rising sea levels | /ˌraɪzɪŋ ˈsiː ˌlevlz/ | mực nước biển dâng | - | nuocbiendang | *Houses near the beach are in danger from {rising sea levels}. | Nhà gần biển gặp nguy hiểm vì nước biển dâng. | dry soil, wildfires
drought | /draʊt/ | hạn hán | a | hanhan | *The river is empty because of the {drought}. | Sông cạn vì hạn hán. | flood, landfill
wildfire | /ˈwaɪldfaɪə/ | cháy rừng | a | chayrung | *The {wildfire} burned the forest for two weeks. | Đám cháy rừng kéo dài hai tuần. | flood, crop
crops | /krɒps/ | cây trồng, mùa màng | s | muamang | *Farmers can't grow {crops} without water. | Không có nước, nông dân không trồng trọt được. | emissions, landfills
# giaiphap | Giải pháp
wind energy | /ˈwɪnd ˌenədʒi/ | năng lượng gió | 0 | diengio | *These turbines turn moving air into {wind energy}. | Các tua-bin này biến luồng khí thành năng lượng gió. | fossil fuel, black carbon
leaflet | /ˈliːflət/ | tờ rơi | a | totay-roi | *We gave each visitor a {leaflet} to read. | Chúng tớ phát cho mỗi khách một tờ rơi để đọc. | landfill, drought
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Solar and wind power are {renewable}. | Điện mặt trời và điện gió là năng lượng tái tạo. | toxic, melted | renewable = tái tạo được
Trees {absorb} carbon dioxide. | Cây hấp thụ khí CO₂. | release, ban | absorb = hấp thụ
Cars {release} harmful gases into the air. | Ô tô thải khí độc hại ra không khí. | absorb, balance | release = thải ra
Many countries want to {ban} plastic bags. | Nhiều nước muốn cấm túi ni lông. | melt, absorb | ban = cấm
The Earth's {atmosphere} is getting warmer. | Bầu khí quyển Trái Đất đang ấm lên. | campaign, soil | atmosphere = khí quyển
Our school started a {campaign} to plant trees. | Trường tớ phát động chiến dịch trồng cây. | consequence, drought | campaign = chiến dịch
# Mệnh đề hiện tại phân từ (V-ing) | Hai mệnh đề cùng chủ ngữ, nghĩa chủ động: dùng V-ing
{Walking} on the beach, we saw a lot of litter. | Đi dạo trên biển, chúng tớ thấy nhiều rác. | Walked, Walk
{Wanting} to help, she joined the campaign. | Muốn giúp sức, bạn ấy tham gia chiến dịch. | Wanted, Want
{Not knowing} what to do, he asked his teacher. | Không biết làm gì, bạn ấy hỏi thầy. | Not known, Don't know
Factories burn coal, {releasing} black smoke. | Nhà máy đốt than, thải ra khói đen. | released, release
People {living} near the sea are worried. | Người sống gần biển đang lo lắng. | lived, live
# Mệnh đề quá khứ phân từ (V3) | Nghĩa bị động: dùng V3
{Covered} with ice, the land looks white. | Bị băng phủ, vùng đất trông trắng xóa. | Covering, Cover
{Destroyed} by the flood, the village needed help. | Bị lũ tàn phá, ngôi làng cần giúp đỡ. | Destroying, Destroy
The gases {produced} by cars are harmful. | Khí do ô tô thải ra rất có hại. | producing, produce
{Built} near the river, the houses are often flooded. | Được xây gần sông, những ngôi nhà hay bị ngập. | Building, Build
{Worried} about the climate, students planted trees. | Lo lắng về khí hậu, học sinh trồng cây. | Worry, Worries`,
    { "greenhouse effect": { dung: "This is the greenhouse effect.", dungvi: "Đây là hiệu ứng nhà kính." }, "rising sea levels": { dung: "This picture shows rising sea levels.", dungvi: "Hình này nói về nước biển dâng." } });

  U(6, `
# ditich | Di tích
citadel | /ˈsɪtədəl/ | hoàng thành, thành cổ | a | thanhco | *Soldiers used to guard the walls of the {citadel}. | Lính từng canh gác tường thành cổ. | cave, fine
pagoda | /pəˈɡəʊdə/ | chùa | a | denchua | *Monks live in the {pagoda}. | Các nhà sư sống trong chùa. | cave, fine
monument | /ˈmɒnjumənt/ | tượng đài, di tích | a | tuongdai | *This {monument} was built to remember the soldiers. | Tượng đài được dựng để tưởng nhớ các chiến sĩ. | cave, fine
museum | /mjuˈziːəm/ | bảo tàng | a | baotang2 | *You can see old objects in the {museum}. | Bạn có thể xem hiện vật cổ trong bảo tàng. | cave, landscape
ancient town | /ˌeɪnʃənt ˈtaʊn/ | phố cổ | - | phoco2 | *Hoi An is an {ancient town} with yellow houses and lanterns. | Hội An là phố cổ có nhà vàng và đèn lồng. | limestone cave, imperial citadel
# thiennhien | Cảnh thiên nhiên
limestone cave | /ˈlaɪmstəʊn keɪv/ | hang đá vôi | a | phongnha | *Take a light with you into the dark {limestone cave}. | Mang theo đèn khi vào hang đá vôi tối. | citadel, folk song
limestone islands | /ˌlaɪmstəʊn ˈaɪləndz/ | đảo đá vôi | s | vinhdao | *Trang An and Ha Long are famous for rocks and {limestone islands}. | Tràng An và Hạ Long nổi tiếng về núi đá và đảo đá vôi. | citadels, pagodas
terraced fields | /ˌterəst ˈfiːldz/ | ruộng bậc thang | s | ruongbac2 | *Rice grows on the {terraced fields} of Mu Cang Chai. | Lúa mọc trên ruộng bậc thang Mù Cang Chải. | caves, monuments
# vanhoa | Di sản văn hóa
folk singing | /ˈfəʊk ˌsɪŋɪŋ/ | hát dân ca | 0 | catru | *She learned {folk singing} from her grandmother. Her voice is beautiful. | Bạn ấy học hát dân ca từ bà, giọng rất hay. | crowdfunding, painting
gong performance | /ˈɡɒŋ pəˌfɔːməns/ | biểu diễn cồng chiêng | a | xemcongchieng | *People danced around the fire during the {gong performance}. | Mọi người nhảy quanh đống lửa trong buổi diễn cồng chiêng. | historic pagoda, limestone cave
water puppet show | /ˌwɔːtə ˈpʌpɪt ʃəʊ/ | múa rối nước | a | roinuoc2 | *In a {water puppet show}, wooden dolls dance on a pond. | Trong múa rối nước, những con rối gỗ múa trên mặt ao. | folk song, crowdfunding project
# baove | Bảo vệ di sản
crowdfunding | /ˈkraʊdfʌndɪŋ/ | gây quỹ cộng đồng | 0 | goivoncd | *They used {crowdfunding} online to get money for the temple. | Họ gây quỹ cộng đồng trên mạng để có tiền sửa đền. | folk singing, limestone
fine | /faɪn/ | tiền phạt | a | phatien | *You must pay a {fine} if you write on the walls. | Viết lên tường sẽ phải nộp phạt. | cave, scholarship
`, `
# Từ hay dùng | Từ không vẽ được thành hình
We must {preserve} our heritage for the future. | Ta phải gìn giữ di sản cho mai sau. | damage, ignore | preserve = gìn giữ
Some old customs may {die} out if nobody learns them. | Vài phong tục cổ có thể mai một nếu không ai học. | go, take | die out = mai một, tuyệt chủng
Visitors {appreciate} the beauty of the old houses. | Du khách trân trọng vẻ đẹp của những ngôi nhà cổ. | damage, donate | appreciate = trân trọng, thưởng thức
The {architecture} of this pagoda is unique. | Kiến trúc của ngôi chùa này rất độc đáo. | instrument, donation | architecture = kiến trúc
The project is {non-profit}. Nobody earns money from it. | Dự án phi lợi nhuận, không ai kiếm tiền từ nó. | imperial, limestone | non-profit = phi lợi nhuận
The {Imperial} City was the home of the king. | Hoàng thành là nơi ở của vua. | Folk, Floating | imperial = thuộc hoàng gia
The {landscape} around the bay is stunning. | Phong cảnh quanh vịnh đẹp tuyệt. | fine, donation | landscape = phong cảnh
# To V chỉ mục đích | to + động từ nguyên, in order to: để làm gì
We raised money {to repair} the temple. | Chúng tớ gây quỹ để sửa đền. | repair, for repair
She visited Hue {to learn} about history. | Bạn ấy thăm Huế để tìm hiểu lịch sử. | learning, for learn
# To V bổ nghĩa cho danh từ | the first, the second, the last, the only, the best + (danh từ) + to V
He was the first person {to explore} the cave. | Ông là người đầu tiên khám phá hang này. | exploring, explored
She was the last {to leave} the museum. | Bạn ấy là người cuối cùng rời bảo tàng. | leaving, left
This is the best place {to see} folk dances. | Đây là nơi tốt nhất để xem múa dân gian. | seeing, see
It was the only village {to keep} this tradition. | Đó là ngôi làng duy nhất giữ truyền thống này. | keeping, kept
We have many heritage sites {to visit}. | Chúng ta có nhiều di sản để tham quan. | visiting, visited
There are a lot of things {to do} in Hoi An. | Ở Hội An có nhiều thứ để làm. | doing, do
# To V sau tính từ | It is + tính từ + (for ai) + to V
It is important {to protect} old buildings. | Việc bảo vệ công trình cổ rất quan trọng. | protect, protected
It is easy for visitors {to get} there by bus. | Du khách đến đó bằng xe buýt rất dễ. | get, getting
I was happy {to hear} that the pagoda was saved. | Tớ vui khi nghe tin ngôi chùa được cứu. | hear, heard`,
    { "ancient town": { dung: "This is an ancient town.", dungvi: "Đây là phố cổ." } });

  U(7, `
# noi | Nơi học
university | /ˌjuːnɪˈvɜːsəti/ | trường đại học | a | daihoc | *After secondary school, she studied medicine at {university}. | Học xong phổ thông, bạn ấy học y ở đại học. | kindergarten, wage
vocational school | /vəʊˈkeɪʃənl skuːl/ | trường nghề | a | truongnghe | *He learns cooking and car repair at a {vocational school}. | Bạn ấy học nấu ăn và sửa xe ở trường nghề. | primary school, doctorate
education fair | /ˌedʒuˈkeɪʃn feə/ | hội chợ giáo dục, ngày hội tuyển sinh | - | hoichogd | *Many colleges gave information at the {education fair}. | Nhiều trường giới thiệu thông tin ở ngày hội tuyển sinh. | bachelor's degree, entrance exam
# hoc | Thi cử, bằng cấp
entrance exam | /ˈentrəns ɪɡˌzæm/ | kì thi đầu vào | - | dethivao | *You must pass the {entrance exam} to get into this university. | Phải đỗ kì thi đầu vào mới được học trường này. | wage, trade
graduation | /ˌɡrædʒuˈeɪʃn/ | lễ tốt nghiệp | - | totnghiep | *She wore a black hat and gown at her {graduation}. | Bạn ấy đội mũ và mặc áo choàng đen trong lễ tốt nghiệp. | entrance exam, apprenticeship
bachelor's degree | /ˈbætʃələz dɪˌɡriː/ | bằng cử nhân | a | bangcap | *After four years at university, he got a {bachelor's degree}. | Sau bốn năm đại học, anh ấy có bằng cử nhân. | school-leaver, trade
tuition fees | /tjuˈɪʃn fiːz/ | học phí | s | hocphi | *My parents pay my {tuition fees} every term. | Bố mẹ đóng học phí cho tớ mỗi học kì. | entrance exams, trades
brochure | /ˈbrəʊʃə/ | tập giới thiệu | a | toroi | *The {brochure} has photos of the school and its courses. | Tập giới thiệu có ảnh trường và các khóa học. | doctorate, wage
# nghe | Học nghề và đi làm
apprentice | /əˈprentɪs/ | người học việc | - | hocviec | *The {apprentice} learns the job from an older worker. | Người học việc học nghề từ thợ lâu năm. | brochure, graduation
hands-on training | /ˌhændz ɒn ˈtreɪnɪŋ/ | đào tạo thực hành | 0 | thuchanh | *We get {hands-on training}. We fix real machines. | Chúng tớ được thực hành, sửa máy thật. | tuition fees, a theory book
mechanic | /məˈkænɪk/ | thợ máy | a | tho-suamay | *The {mechanic} repaired our motorbike. | Bác thợ máy đã sửa xe máy cho nhà tớ. | scientist, brochure
scientist | /ˈsaɪəntɪst/ | nhà khoa học | a | nhakhoahoc | *A {scientist} does research in a laboratory. | Nhà khoa học nghiên cứu trong phòng thí nghiệm. | mechanic, chef
chef | /ʃef/ | đầu bếp | a | nghedaubep | *The {chef} studied cooking for two years. | Đầu bếp đã học nấu ăn hai năm. | scientist, mechanic
wage | /weɪdʒ/ | tiền công, tiền lương | a | tienluong | *Workers get a higher {wage} when they have more skills. | Thợ có tay nghề cao hơn được trả công cao hơn. | brochure, degree
`, `
# Từ hay dùng | Từ không vẽ được thành hình
{School-leavers} can go to university or learn a trade. | Học sinh tốt nghiệp phổ thông có thể học đại học hoặc học nghề. | Scientists, Institutions | school-leaver = học sinh vừa học xong phổ thông
She wants to {pursue} a career in medicine. | Bạn ấy muốn theo đuổi nghề y. | manage, graduate | pursue = theo đuổi
He has an English teaching {qualification}. | Anh ấy có bằng cấp dạy tiếng Anh. | wage, fee | qualification = bằng cấp, trình độ chuyên môn
Universities offer {higher} education. | Các trường đại học cung cấp giáo dục bậc cao. | formal, manual | higher education = giáo dục đại học
My cousin wants to go on to do a master's {degree}. | Anh họ tớ muốn học tiếp lên thạc sĩ. | wage, trade | master's degree = bằng thạc sĩ
She gave a {professional} presentation. | Cô ấy thuyết trình rất chuyên nghiệp. | vocational, hands-on | professional = chuyên nghiệp
# Danh động từ hoàn thành | having + V3: nhấn mạnh việc đã xảy ra trước
He was proud of {having won} the scholarship. | Bạn ấy tự hào vì đã giành học bổng. | have won, having win
She regretted {not having studied} harder. | Bạn ấy tiếc vì đã không học chăm hơn. | having not study, not have studied
They thanked her for {having helped} them. | Họ cảm ơn cô ấy vì đã giúp họ. | have helped, having help
He admitted {having cheated} in the exam. | Bạn ấy thừa nhận đã gian lận khi thi. | have cheated, to have cheat
# Mệnh đề phân từ hoàn thành | Having + V3, …: sau khi đã làm xong việc này thì làm việc khác (cùng chủ ngữ)
{Having finished} school, she started an apprenticeship. | Học xong phổ thông, bạn ấy đi học việc. | Have finished, Having finish
{Having passed} the exam, he went to university. | Thi đỗ rồi, anh ấy vào đại học. | Have passed, Having pass
{Having read} the brochure, I chose this course. | Đọc xong tập giới thiệu, tớ chọn khóa học này. | Have read, Had reading
{Not having saved} enough money, he couldn't pay the fees. | Không để dành đủ tiền nên anh ấy không đóng được học phí. | Having not save, Not have saved
Having graduated, {she became} a teacher. | Tốt nghiệp xong, cô ấy trở thành giáo viên. | became she, her job was
Having {worked} for a year, he had enough money to study. | Làm việc một năm, anh ấy có đủ tiền đi học. | work, working`,
    { "education fair": { dung: "This is an education fair.", dungvi: "Đây là ngày hội tuyển sinh." }, "entrance exam": { dung: "This is an entrance exam.", dungvi: "Đây là bài thi đầu vào." }, graduation: { dung: "It is his graduation day.", dungvi: "Hôm nay là ngày tốt nghiệp của bạn ấy." }, apprentice: { dung: "The boy is an apprentice.", dungvi: "Cậu bé là người học việc." } });

  U(8, `
# domay | Đồ dùng trong nhà
washing machine | /ˈwɒʃɪŋ məˌʃiːn/ | máy giặt | a | maygiat | *Put the dirty clothes in the {washing machine}. | Cho quần áo bẩn vào máy giặt. | rice cooker, to-do list
dryer | /ˈdraɪə/ | máy sấy quần áo | a | maysay | *The clothes are still wet. Put them in the {dryer}. | Quần áo còn ướt, cho vào máy sấy đi. | rice cooker, schedule
iron | /ˈaɪən/ | bàn là, bàn ủi | - | banla | *My shirt isn't smooth. I need an {iron}. | Áo tớ bị nhăn, tớ cần bàn là. | schedule, rice cooker
rice cooker | /ˈraɪs ˌkʊkə/ | nồi cơm điện | a | noicomdien | *Put rice and water in the {rice cooker} and press the button. | Cho gạo và nước vào nồi cơm điện rồi bấm nút. | iron, dryer
washing powder | /ˈwɒʃɪŋ ˌpaʊdə/ | bột giặt | 0 | botgiat | *Don't use too much {washing powder} for these shirts. | Đừng dùng quá nhiều bột giặt cho mấy cái áo này. | pocket money, rice
to-do list | /təˈduː lɪst/ | danh sách việc cần làm | a | vieccanlam | *I write my tasks on a {to-do list} every morning. | Sáng nào tớ cũng ghi các việc vào danh sách. | dryer, rice cooker
# viec | Việc nhà
folding clothes | /ˌfəʊldɪŋ ˈkləʊðz/ | gấp quần áo | - | gapdo | *She is {folding clothes} and putting them in the drawer. | Bạn ấy đang gấp quần áo và cất vào ngăn kéo. | cooking rice, walking dogs
cleaning the house | /ˌkliːnɪŋ ðə ˈhaʊs/ | dọn nhà | - | quetnha | *I'm {cleaning the house}. The floor is full of dust. | Tớ đang dọn nhà, sàn nhà đầy bụi. | babysitting, dog walking
cooking | /ˈkʊkɪŋ/ | nấu ăn | - | nauan | *He is {cooking} dinner for the family. | Anh ấy đang nấu bữa tối cho cả nhà. | folding, ironing
# tien | Tự lập về tiền
pocket money | /ˈpɒkɪt ˌmʌni/ | tiền tiêu vặt | 0 | tientieuvat | *My parents give me {pocket money} every week. | Mỗi tuần bố mẹ cho tớ tiền tiêu vặt. | washing powder, a to-do list
part-time job | /ˌpɑːt taɪm ˈdʒɒb/ | việc làm thêm | a | lamthem | *He has a {part-time job} in a café for four hours a day. | Bạn ấy làm thêm ở quán nước bốn tiếng mỗi ngày. | rice cooker, to-do list
babysitting | /ˈbeɪbisɪtɪŋ/ | trông trẻ | - | trongtre | *I earn money by {babysitting} for my neighbours. Their son is two. | Tớ kiếm tiền nhờ trông trẻ cho hàng xóm, con họ hai tuổi. | ironing, washing
dog walking | /ˈdɒɡ ˌwɔːkɪŋ/ | dắt chó đi dạo | - | datcho | *{Dog walking} is a good job if you love animals. | Dắt chó đi dạo là việc hay nếu bạn yêu động vật. | Babysitting, Ironing
`, `
# Từ hay dùng | Từ không vẽ được thành hình
{Time-management} skills help you finish work on time. | Kĩ năng quản lí thời gian giúp bạn xong việc đúng hạn. | Washing, Pocket | time management = quản lí thời gian
She came {up with} a clever idea. | Bạn ấy nghĩ ra một ý hay. | out of, down to | come up with = nghĩ ra
Get into the {habit} of saving money. | Hãy tập thói quen tiết kiệm. | trust, use | get into the habit of = tập thói quen
Make {use} of your free time to read. | Hãy tận dụng lúc rảnh để đọc sách. | habit, trust | make use of = tận dụng
My parents {trust} me. They let me travel alone. | Bố mẹ tin tớ nên cho tớ tự đi xa. | iron, fold | trust = tin tưởng
You must learn to deal {with} problems on your own. | Bạn phải học cách tự giải quyết vấn đề. | of, for | deal with = giải quyết
He is {self-motivated}. Nobody has to tell him to study. | Bạn ấy có ý thức tự giác, không ai phải nhắc học. | part-time, careless | self-motivated = tự có động lực
# Câu chẻ | It is / was + phần nhấn mạnh + that (who với người) + phần còn lại
It was my mum {who} taught me to cook. | Chính mẹ là người dạy tớ nấu ăn. | which, whose
It is time management {that} students need most. | Quản lí thời gian mới là thứ học sinh cần nhất. | what, who
It was in 2020 {that} I started living alone. | Chính năm 2020 tớ bắt đầu sống một mình. | which, who
It {was} yesterday that he got his first job. | Chính hôm qua anh ấy có việc làm đầu tiên. | is, were
It is Nam who {does} the laundry in his house. | Chính Nam là người giặt đồ trong nhà. | do, doing
{It is} my sister that cleans the kitchen. | Chính chị tớ là người lau bếp. | That is, There is
It was {at school} that I learned these skills. | Chính ở trường tớ học được các kĩ năng này. | school, school where
It is by {saving} money that you become independent. | Chính nhờ tiết kiệm tiền mà bạn tự lập. | save, saved
It was not the money {that} made her happy. | Không phải tiền làm cô ấy vui. | what, who
It was Lan and Mai who {were} responsible for the meal. | Chính Lan và Mai phụ trách bữa ăn. | was, is`,
    Object.assign(cau("This person is |Người này đang |folding clothes=gấp quần áo|cleaning the house=dọn nhà|cooking=nấu ăn|babysitting=trông trẻ"), { iron: { dung: "This is an iron.", dungvi: "Đây là bàn là." }, "dog walking": { dung: "His job is dog walking.", dungvi: "Việc của bạn ấy là dắt chó đi dạo." } }));

  U(9, `
# batnat | Bắt nạt và áp lực
bullying | /ˈbʊliɪŋ/ | bắt nạt | 0 | batnat | *Hitting or laughing at a weaker student is {bullying}. | Đánh hay cười nhạo bạn yếu hơn là bắt nạt. | a survey, a campaign
cyberbullying | /ˈsaɪbəbʊliɪŋ/ | bắt nạt trên mạng | 0 | batnatmang | *Sending cruel messages online is {cyberbullying}. | Gửi tin nhắn ác ý trên mạng là bắt nạt qua mạng. | overpopulation, poverty
body shaming | /ˈbɒdi ˌʃeɪmɪŋ/ | chê bai ngoại hình | 0 | chediem | *Saying "You're so fat!" is {body shaming}. | Nói "Bạn béo thế!" là chê bai ngoại hình. | overpopulation, a survey
peer pressure | /ˈpɪə ˌpreʃə/ | áp lực từ bạn bè | 0 | apluc | *He smoked because of {peer pressure}. All his friends told him to. | Bạn ấy hút thuốc vì áp lực bạn bè, ai cũng bảo thử. | poverty, a survey
# xahoi | Vấn đề xã hội
crime | /kraɪm/ | tội phạm | - | toipham | *Stealing is a {crime}. The police will catch you. | Ăn cắp là phạm tội, công an sẽ bắt. | survey, campaign
violence | /ˈvaɪələns/ | bạo lực | 0 | banhnhau | *Don't use {violence}. Talk instead of fighting. | Đừng dùng bạo lực. Hãy nói chuyện thay vì đánh nhau. | alcohol, surveys
poverty | /ˈpɒvəti/ | sự nghèo đói | 0 | ngheo | *Families in {poverty} can't buy enough food. | Gia đình nghèo đói không mua đủ thức ăn. | confidence, alcohol
overpopulation | /ˌəʊvəˌpɒpjuˈleɪʃn/ | dân số quá đông | 0 | dongnghet | *Because of {overpopulation}, there are not enough houses for everyone. | Vì dân số quá đông nên không đủ nhà cho mọi người. | body shaming, a campaign
alcohol | /ˈælkəhɒl/ | rượu bia | 0 | ruoubia | *Never drive after drinking {alcohol}. | Không bao giờ lái xe sau khi uống rượu bia. | juice, crime
skipping school | /ˌskɪpɪŋ ˈskuːl/ | trốn học | - | tronhoc | *He was caught {skipping school} to play games. | Bạn ấy bị bắt gặp trốn học đi chơi game. | doing a survey, standing up
# camxuc | Cảm xúc và cách giúp
depression | /dɪˈpreʃn/ | trầm cảm | 0 | sad | *People with {depression} feel sad for a very long time. | Người bị trầm cảm buồn trong thời gian rất dài. | self-confidence, alcohol
anxiety | /æŋˈzaɪəti/ | sự lo âu | 0 | cangthang | *Too many exams can cause {anxiety} in students. | Quá nhiều bài thi có thể gây lo âu cho học sinh. | poverty, crime
hanging out with friends | /ˌhæŋɪŋ aʊt wɪð ˈfrendz/ | đi chơi với bạn | - | dichoivoiban | *I feel better after {hanging out with friends} at a café. | Tớ thấy khá hơn sau khi đi chơi với bạn ở quán. | skipping school, telling lies
campaign | /kæmˈpeɪn/ | chiến dịch | a | chiendich | *Students started a {campaign} to say no to bullying. | Học sinh mở chiến dịch nói không với bắt nạt. | crime, victim
survey | /ˈsɜːveɪ/ | cuộc khảo sát | a | khaosat | *We did a {survey}. We asked 100 students ten questions. | Chúng tớ làm khảo sát, hỏi 100 học sinh mười câu. | crime, lie
`, `
# Từ hay dùng | Từ không vẽ được thành hình
You should stand {up} to bullies. | Bạn nên đứng lên chống lại kẻ bắt nạt. | down, out | stand up to = đứng lên chống lại
He felt {ashamed} of telling lies. | Bạn ấy xấu hổ vì đã nói dối. | illegal, offensive | ashamed = xấu hổ
Say sorry. You must {apologise} to her. | Hãy nói xin lỗi. Bạn phải xin lỗi bạn ấy. | pretend, skip | apologise = xin lỗi
Those jokes are {offensive}. They hurt people. | Mấy câu đùa đó xúc phạm, làm tổn thương người khác. | verbal, proud | offensive = xúc phạm
It is {illegal} to sell alcohol to children. | Bán rượu bia cho trẻ em là phạm pháp. | ashamed, physical | illegal = bất hợp pháp
Sports can build your {self-confidence}. | Thể thao giúp bạn thêm tự tin. | depression, crime | self-confidence = sự tự tin
Many teens {struggle} with stress. | Nhiều bạn tuổi teen phải vật lộn với căng thẳng. | apologise, pretend | struggle with = vật lộn với
# Từ nối chỉ nguyên nhân, kết quả | because + mệnh đề; because of + danh từ; therefore, as a result: vì vậy
He was absent {because of} his illness. | Bạn ấy nghỉ học vì ốm. | because, although
She was bullied. {As a result}, she changed schools. | Bạn ấy bị bắt nạt. Vì vậy bạn ấy chuyển trường. | However, In addition
He didn't study. {Therefore}, he failed the exam. | Bạn ấy không học. Do đó bạn ấy thi trượt. | However, Moreover
# Từ nối chỉ sự đối lập | although + mệnh đề; despite, in spite of + danh từ / V-ing; however: tuy nhiên
{Despite} the rain, they joined the campaign. | Dù trời mưa, họ vẫn tham gia chiến dịch. | Although, However
{Although} he was scared, he told his teacher. | Dù sợ, bạn ấy vẫn kể với cô. | Despite, However
Social media is useful. {However}, it can be dangerous. | Mạng xã hội hữu ích. Tuy nhiên nó có thể nguy hiểm. | Therefore, Despite
In spite of {being} poor, they are happy. | Dù nghèo, họ vẫn hạnh phúc. | are, be
# Từ nối thêm ý, đưa ví dụ | in addition, moreover: hơn nữa; for example: ví dụ
Bullying hurts victims. {In addition}, it harms the whole class. | Bắt nạt làm tổn thương nạn nhân. Hơn nữa, nó hại cả lớp. | However, For example
There are many ways to help. {For example}, you can listen to your friend. | Có nhiều cách giúp. Ví dụ, bạn có thể lắng nghe bạn mình. | However, Despite`,
    { crime: { dung: "This picture shows a crime.", dungvi: "Hình này là một vụ phạm tội." }, "skipping school": { dung: "He is skipping school.", dungvi: "Bạn ấy đang trốn học." }, "hanging out with friends": { dung: "They are hanging out with friends.", dungvi: "Họ đang đi chơi với bạn." } });

  U(10, `
# dongvat | Động vật
pangolin | /ˈpæŋɡəlɪn/ | con tê tê | a | tete | *A {pangolin} has hard scales and eats ants. | Tê tê có vảy cứng và ăn kiến. | bat, delta
bat | /bæt/ | con dơi | a | doi | *A {bat} flies at night and sleeps upside down. | Dơi bay ban đêm và ngủ treo ngược. | pangolin, whale
eagle | /ˈiːɡl/ | đại bàng | - | daibang | *The {eagle} caught a fish with its strong feet. | Đại bàng bắt cá bằng đôi chân khỏe. | pangolin, butterfly
insects | /ˈɪnsekts/ | côn trùng | s | contrung2 | *Butterflies, bees and ants are {insects}. | Bướm, ong và kiến là côn trùng. | mammals, reptiles
# noisong | Nơi sống
tropical forest | /ˌtrɒpɪkl ˈfɒrɪst/ | rừng nhiệt đới | a | rungmua | *It's hot and wet in the {tropical forest}. Monkeys live in the trees. | Rừng nhiệt đới nóng ẩm, khỉ sống trên cây. | coral reef, food chain
mangroves | /ˈmæŋɡrəʊvz/ | cây ngập mặn, rừng đước | s | ngapman | *{Mangroves} grow in salty water near the sea. | Cây ngập mặn mọc ở vùng nước mặn ven biển. | Bats, Pangolins
wetland | /ˈwetlənd/ | vùng đất ngập nước | a | datngapnuoc | *Ducks and frogs live in the {wetland}. | Vịt và ếch sống ở vùng đất ngập nước. | desert, food chain
delta | /ˈdeltə/ | đồng bằng châu thổ | a | dongbang | *The Mekong {Delta} is where the river meets the sea. | Đồng bằng sông Cửu Long là nơi sông đổ ra biển. | Mammal, Species
coral reef | /ˈkɒrəl riːf/ | rạn san hô | a | sanho-bien | *Small fish hide in the {coral reef} under the sea. | Cá nhỏ trốn trong rạn san hô dưới biển. | tropical forest, food chain
national park | /ˌnæʃnəl ˈpɑːk/ | vườn quốc gia | a | vuonquocgia | *Rare animals are protected in the {national park}. | Động vật hiếm được bảo vệ trong vườn quốc gia. | food chain, landfill
# khac | Hệ sinh thái và hoạt động
food chain | /ˈfuːd tʃeɪn/ | chuỗi thức ăn | a | chuoithucan | *In this {food chain}, rabbits eat grass and tigers eat rabbits. | Trong chuỗi thức ăn này, thỏ ăn cỏ, hổ ăn thỏ. | coral reef, national park
flora and fauna | /ˌflɔːrə ən ˈfɔːnə/ | hệ thực vật và động vật | - | dongthucvat | *Cuc Phuong is home to rich {flora and fauna}. | Cúc Phương có hệ động thực vật phong phú. | landfills, scuba diving
scuba diving | /ˈskuːbə ˌdaɪvɪŋ/ | lặn có bình khí | - | lanbinhkhi | *You need an air tank to go {scuba diving}. | Muốn lặn sâu bạn cần bình khí. | birdwatching, hiking
birdwatching | /ˈbɜːdwɒtʃɪŋ/ | ngắm chim | - | ngamchim | *We go {birdwatching} in the park early in the morning. | Sáng sớm chúng tớ đi ngắm chim trong công viên. | scuba diving, swimming
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Many {species} are in danger of dying out. | Nhiều loài có nguy cơ tuyệt chủng. | deltas, shelters | species = loài
Whales are {mammals}, not fish. | Cá voi là động vật có vú, không phải cá. | insects, natives | mammal = động vật có vú
Water and forests are natural {resources}. | Nước và rừng là tài nguyên thiên nhiên. | species, habitats | natural resource = tài nguyên thiên nhiên
We will {run} out of clean water if we waste it. | Ta sẽ hết nước sạch nếu lãng phí. | go, look | run out of = cạn kiệt
{Conservation} work helps save wild animals. | Công tác bảo tồn giúp cứu động vật hoang dã. | Hunting, Pollution | conservation = sự bảo tồn
They are trying to {restore} the damaged forest. | Họ đang cố phục hồi khu rừng bị tàn phá. | hunt, ban | restore = phục hồi
This plant is {native} to Viet Nam. | Loài cây này có nguồn gốc ở Việt Nam. | tropical, national | native to = có nguồn gốc ở
# Danh từ ghép | danh từ + danh từ; tính từ + danh từ; V-ing + danh từ; danh từ + V-ing. Danh từ đứng trước thường ở số ít
We visited a {bird sanctuary} last week. | Tuần trước chúng tớ thăm khu bảo tồn chim. | birds sanctuary, sanctuary bird
There are many {coral reefs} in Nha Trang Bay. | Vịnh Nha Trang có nhiều rạn san hô. | corals reef, reef corals
We need clean {drinking water}. | Ta cần nước uống sạch. | drink water, water drinking
{Climate change} harms many species. | Biến đổi khí hậu làm hại nhiều loài. | Change climate, Climates change
The {rainforest} is home to thousands of insects. | Rừng mưa là nơi ở của hàng nghìn loài côn trùng. | forest rain, rainy forests
I bought a pair of {walking boots} for the trip. | Tớ mua đôi giày đi bộ cho chuyến đi. | walk boots, boots walking
{Tree planting} is a popular activity in spring. | Trồng cây là hoạt động phổ biến vào mùa xuân. | Trees plant, Plant treeing
We stayed at a hotel with a {swimming pool}. | Chúng tớ ở khách sạn có bể bơi. | swim pool, pool swimming
The {food chain} starts with green plants. | Chuỗi thức ăn bắt đầu từ cây xanh. | chain food, foods chain
A lot of {wildlife} lives in this national park. | Nhiều động vật hoang dã sống ở vườn quốc gia này. | lifewild, wild's life`,
    { eagle: { dung: "This is an eagle.", dungvi: "Đây là đại bàng." }, "flora and fauna": { dung: "This picture shows flora and fauna.", dungvi: "Hình này có thực vật và động vật." }, "scuba diving": { dung: "This person is scuba diving.", dungvi: "Người này đang lặn có bình khí." }, birdwatching: { dung: "This person is birdwatching.", dungvi: "Người này đang ngắm chim." } });

  boUnit("tieng-anh-11", { so: 10, xepMax: 10, be: true, on: 2 });
})();

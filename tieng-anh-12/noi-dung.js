/* Nội dung Tiếng Anh 12, Unit 1–10 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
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
  var LAN = [["hero", "soldiers", "battle"], ["biography", "poem"], ["dropping out of university", "attending university"], ["on cloud nine", "genius"], ["marriage", "adopting a child"], ["cancer", "adopting a child"], ["bamboo dancing", "tug of war", "festival"], ["cuisine", "staple food", "tasty food"], ["culture shock", "confused"], ["cultural diversity", "traditional costumes"], ["globalisation", "cultural exchange"], ["extracurricular activities", "tug of war"],
    ["fruit peel", "compost", "household waste"], ["packaging", "single-use products", "cardboard box", "container", "glass jar"], ["container", "leftovers"], ["pile of old paper", "layers"], ["glass jar", "rinsing out"], ["household waste", "landfill", "packaging"], ["landfill", "cleaning up"],
    ["urban area", "high-rise flats", "expanding city", "residents"], ["traffic jam", "urban area", "public transport"], ["slums", "high-rise flats"], ["population growth", "rising prices"], ["colonial building", "high-rise flats"], ["unemployment", "job vacancy"], ["moving to the city", "expanding city"],
    ["working overtime", "night shift", "nine-to-five job"], ["application letter", "job vacancy", "CV"], ["bonus", "wage"], ["job interview", "application letter"], ["repetitive job", "stressful"], ["waiting on tables", "part-time job"], ["chatbot", "human-like robot", "virtual assistant", "robotic arm"], ["voice command", "chatbot"], ["digital portfolio", "computer programme", "learning platform"], ["facial recognition", "artificial intelligence"], ["upgrade", "chatbot"],
    ["newspaper", "fake news", "fact-checking", "the press"], ["broadcast", "viewers"], ["loudspeakers", "audio"], ["digital billboard", "leaflet", "discount"], ["audio", "social media"], ["sea turtle", "marine debris", "coral", "spawning ground"], ["monitoring animals", "rescuing animals", "releasing animals"], ["enclosure", "poaching"], ["primates", "sign language"],
    ["childminder", "private tutor"], ["software engineer", "in demand"], ["CV", "work experience"], ["fashion designer", "passion", "online seller"], ["automated factory", "typewriter"], ["barista", "hairdresser"], ["adult education", "night school", "learning community", "computer lesson"], ["distance learning", "computer lesson"], ["martial arts", "cooking class", "music lesson"], ["molecular biology", "broadening your knowledge"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-12");
  };

  U(1, `
# nguoi | Con người
hero | /ˈhɪərəʊ/ | anh hùng | a | vitu | *The young soldier saved his team. He is a national {hero}. | Người lính trẻ cứu cả đội. Anh là anh hùng dân tộc. | poem, biography
genius | /ˈdʒiːniəs/ | thiên tài | a | thientai | *He could solve hard maths problems at six. He's a {genius}. | Sáu tuổi cậu ấy đã giải được toán khó. Cậu là thiên tài. | poem, battle
soldiers | /ˈsəʊldʒəz/ | bộ đội, binh lính | s | quansu | *The {soldiers} marched for days to defend their country. | Bộ đội hành quân nhiều ngày để bảo vệ đất nước. | poems, biographies
# doi | Chuyện đời
childhood | /ˈtʃaɪldhʊd/ | tuổi thơ | - | tuoitho | *He had a happy {childhood} with toys and good friends. | Ông có tuổi thơ vui vẻ với đồ chơi và bạn tốt. | battle, marriage
attending university | /əˌtendɪŋ ˌjuːnɪˈvɜːsəti/ | học đại học | - | totnghiep | *After {attending university} for four years, she became a teacher. | Sau bốn năm học đại học, bà trở thành cô giáo. | dropping out of school, passing away
dropping out of university | /ˌdrɒpɪŋ aʊt əv ˌjuːnɪˈvɜːsəti/ | bỏ học đại học | - | bohoc | *After {dropping out of university}, he never got a degree. | Bỏ học đại học nên ông không có bằng. | graduating from college, attending all lectures
marriage | /ˈmærɪdʒ/ | hôn nhân, việc kết hôn | - | damcuoi | *Their {marriage} was a happy one. They were together for fifty years. | Hôn nhân của họ hạnh phúc, họ bên nhau năm mươi năm. | battle, childhood
adopting a child | /əˌdɒptɪŋ ə ˈtʃaɪld/ | nhận con nuôi | - | nhannuoi | *They became parents by {adopting a child}. | Họ thành cha mẹ nhờ nhận con nuôi. | writing a poem, attending school
cancer | /ˈkænsə/ | bệnh ung thư | 0 | ungthu | *He died of {cancer} at the age of 56. | Ông mất vì ung thư ở tuổi 56. | marriage, poetry
on cloud nine | /ɒn ˌklaʊd ˈnaɪn/ | vui sướng như trên mây | - | suongram | *She was {on cloud nine} when she won the prize. | Cô ấy sướng như trên mây khi đoạt giải. | in a battle, out of milk
# khac | Chiến tranh và văn thơ
battle | /ˈbætl/ | trận đánh | a | trandanh | *They won the {battle} after 56 days of fighting. | Họ thắng trận sau 56 ngày chiến đấu. | poem, biography
poem | /ˈpəʊɪm/ | bài thơ | a | vietsachtho | *She wrote a short {poem} about her mother. | Bà viết một bài thơ ngắn về mẹ. | battle, hero
biography | /baɪˈɒɡrəfi/ | cuốn tiểu sử | a | tieusu | *This {biography} tells the life story of a famous doctor. | Cuốn tiểu sử kể về cuộc đời một bác sĩ nổi tiếng. | cancer, battle
`, `
# Từ hay dùng | Từ không vẽ được thành hình
I {admire} her because she never gave up. | Tớ ngưỡng mộ cô ấy vì cô không bao giờ bỏ cuộc. | defeat, resign | admire = ngưỡng mộ
He {devoted} his life to helping the poor. | Ông cống hiến cả đời để giúp người nghèo. | attacked, ruled | devote to = cống hiến cho
Her greatest {achievement} was finding a new medicine. | Thành tựu lớn nhất của bà là tìm ra thuốc mới. | enemy, youth | achievement = thành tựu
He {passed} away in 1990 at the age of 80. | Ông qua đời năm 1990, thọ 80 tuổi. | carried, dropped | pass away = qua đời
Scientists {carried} out many experiments. | Các nhà khoa học đã tiến hành nhiều thí nghiệm. | passed, dropped | carry out = tiến hành
The army {defeated} the enemy. | Quân đội đã đánh bại kẻ thù. | admired, adopted | defeat = đánh bại
# Quá khứ đơn | V2 / V-ed: việc đã xong trong quá khứ, chuỗi hành động kế tiếp
He {founded} the company in 1976. | Ông lập công ty năm 1976. | was founding, founds
She {left} school, moved to Ha Noi and started to work. | Bà nghỉ học, ra Hà Nội rồi bắt đầu đi làm. | was leaving, leaves
{Did} he write any poems when he was young? | Hồi trẻ ông có làm thơ không? | Was, Has
# Quá khứ tiếp diễn | was / were + V-ing: việc đang diễn ra, làm nền cho việc khác xen vào
He {was studying} in France when the war started. | Ông đang học ở Pháp thì chiến tranh nổ ra. | studied, is studying
While they were walking home, they {met} an old soldier. | Khi đang đi bộ về, họ gặp một cựu binh. | were meeting, meet
At 9 p.m. yesterday, I {was reading} her biography. | 9 giờ tối qua tớ đang đọc tiểu sử của bà. | read, am reading
The children {were playing} while their mother was writing. | Bọn trẻ chơi trong khi mẹ chúng viết. | was playing, are playing
She was working in a hospital when she {had} the idea. | Bà đang làm ở bệnh viện thì nảy ra ý tưởng. | was having, has`,
    { childhood: { dung: "This is a happy childhood.", dungvi: "Đây là một tuổi thơ vui vẻ." }, "attending university": { dung: "He finished attending university.", dungvi: "Bạn ấy đã học xong đại học." }, "dropping out of university": { dung: "He is dropping out of university.", dungvi: "Bạn ấy đang bỏ học đại học." }, marriage: { dung: "This is a marriage.", dungvi: "Đây là một cuộc hôn nhân." }, "adopting a child": { dung: "They are adopting a child.", dungvi: "Họ đang nhận con nuôi." }, "on cloud nine": { dung: "This face is on cloud nine.", dungvi: "Gương mặt này đang vui sướng như trên mây." } });

  U(2, `
# lehoi | Lễ hội
bamboo dancing | /ˌbæmˌbuː ˈdɑːnsɪŋ/ | nhảy sạp | 0 | muasap | *In {bamboo dancing}, people jump between moving poles. | Khi nhảy sạp, mọi người nhảy giữa các cây sào chuyển động. | staple food, culture shock
tug of war | /ˌtʌɡ əv ˈwɔː/ | trò kéo co | - | keoco | *Two teams pull a rope in {tug of war}. | Hai đội kéo một sợi dây trong trò kéo co. | cultural identity, staple food
festival | /ˈfestɪvl/ | lễ hội | a | lehoivui | *There are dragon dances and fireworks at the {festival}. | Lễ hội có múa rồng và pháo hoa. | costume, staple
traditional costumes | /trəˌdɪʃənl ˈkɒstjuːmz/ | trang phục truyền thống | s | trangphucdantoc | *They wear {traditional costumes} on special days. | Họ mặc trang phục truyền thống vào ngày đặc biệt. | staple foods, music festivals
# monan | Món ăn
cuisine | /kwɪˈziːn/ | ẩm thực | 0 | amthuc | *Vietnamese {cuisine} is famous for phở and spring rolls. | Ẩm thực Việt Nam nổi tiếng với phở và nem. | costume, confusion
staple food | /ˌsteɪpl ˈfuːd/ | lương thực chính | a | luongthuc | *Rice is the {staple food} in Viet Nam. We eat it every day. | Gạo là lương thực chính ở Việt Nam, ta ăn hằng ngày. | culture shock, folk dance
tasty food | /ˌteɪsti ˈfuːd/ | đồ ăn ngon | 0 | ngonlanh | *Mmm! This {tasty food} makes me want more. | Ngon quá! Đồ ăn ngon này làm tớ muốn ăn thêm. | loud noise, culture shock
# vanhoa | Gặp gỡ văn hóa
culture shock | /ˈkʌltʃə ʃɒk/ | sốc văn hóa | 0 | socvanhoa | *When she moved abroad, everything was strange. She had {culture shock}. | Khi ra nước ngoài, mọi thứ đều lạ, bạn ấy bị sốc văn hóa. | tug of war, national pride
confused | /kənˈfjuːzd/ | bối rối | - | boiroi | *I was {confused}. I didn't understand the menu at all. | Tớ bối rối vì chẳng hiểu gì trong thực đơn. | proud, traditional
cultural diversity | /ˌkʌltʃərəl daɪˈvɜːsəti/ | đa dạng văn hóa | 0 | dadangvanhoa | *People from many countries live here, so there is great {cultural diversity}. | Người nhiều nước sống ở đây nên văn hóa rất đa dạng. | staple food, tug of war
cultural exchange | /ˌkʌltʃərəl ɪksˈtʃeɪndʒ/ | giao lưu văn hóa | a | hssv-traodoi | *During the {cultural exchange}, British students visited our school. | Trong đợt giao lưu văn hóa, học sinh Anh đến thăm trường tớ. | staple food, traffic jam
globalisation | /ˌɡləʊbəlaɪˈzeɪʃn/ | toàn cầu hóa | 0 | toancauhoa | *Because of {globalisation}, you can eat sushi in every big city. | Nhờ toàn cầu hóa, ở thành phố lớn nào bạn cũng ăn được sushi. | bamboo dancing, confusion
extracurricular activities | /ˌekstrəkəˌrɪkjələr ækˈtɪvətiz/ | hoạt động ngoại khóa | - | ngoaikhoa | *Football and music clubs are {extracurricular activities}. | Câu lạc bộ bóng đá và âm nhạc là hoạt động ngoại khóa. | staple foods, school subjects
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Language is part of our cultural {identity}. | Ngôn ngữ là một phần bản sắc văn hóa của ta. | anxiety, trend | identity = bản sắc
It is hard to {keep} up with new trends. | Theo kịp xu hướng mới thật khó. | take, put | keep up with = theo kịp
This festival has its {origin} in China. | Lễ hội này có nguồn gốc từ Trung Quốc. | popularity, custom | origin = nguồn gốc
The show {captivated} the audience. Nobody left early. | Buổi diễn cuốn hút khán giả, không ai về sớm. | confused, bored | captivate = cuốn hút
It is a Vietnamese {custom} to visit relatives at Tet. | Thăm họ hàng ngày Tết là phong tục của người Việt. | cuisine, speciality | custom = phong tục
The {popularity} of Korean music is growing. | Nhạc Hàn ngày càng được ưa chuộng. | anxiety, confusion | popularity = sự phổ biến, được ưa chuộng
# Mạo từ a, an | Nhắc đến lần đầu, một người / vật bất kì, nghề nghiệp
She is {an} exchange student from Italy. | Bạn ấy là học sinh trao đổi từ Ý. | a, the
We went to {a} food festival last week. | Tuần trước chúng tớ đi một lễ hội ẩm thực. | an, some
He wants to be {a} chef. | Bạn ấy muốn làm đầu bếp. | an, some
# Mạo từ the | Vật đã nhắc đến, vật duy nhất, tên nước dạng số nhiều, nhạc cụ, so sánh nhất
I bought a costume. {The} costume is red. | Tớ mua một bộ trang phục. Bộ đó màu đỏ. | A, An
She comes from {the} Philippines. | Bạn ấy đến từ Phi-líp-pin. | a, an
He can play {the} guitar very well. | Bạn ấy chơi ghi-ta rất hay. | a, an
{The} Sun rises in the east. | Mặt Trời mọc ở đằng đông. | A, An
It's {the} most popular festival here. | Đây là lễ hội được yêu thích nhất ở đây. | a, an
# Không dùng mạo từ | Tên nước số ít, môn học, bữa ăn, ngôn ngữ, vật nói chung
They live in {France}. | Họ sống ở Pháp. | the France, a France
I love {Italian food}. | Tớ thích đồ ăn Ý. | the Italian food, an Italian food
We had {lunch} at a Thai restaurant. | Chúng tớ ăn trưa ở nhà hàng Thái. | the lunch, a lunch`,
    { "tug of war": { dung: "They are playing tug of war.", dungvi: "Họ đang chơi kéo co." }, confused: { dung: "This face looks confused.", dungvi: "Gương mặt này trông bối rối." }, "extracurricular activities": { dung: "These are extracurricular activities.", dungvi: "Đây là các hoạt động ngoại khóa." } });

  U(3, `
# rac | Các loại rác
household waste | /ˌhaʊshəʊld ˈweɪst/ | rác sinh hoạt | 0 | racsinhhoat | *We put our {household waste} in this black bag every evening. | Tối nào nhà tớ cũng bỏ rác sinh hoạt vào túi đen này. | tap water, green energy
fruit peel | /ˈfruːt piːl/ | vỏ hoa quả | 0 | vohoaqua | *Don't throw away {fruit peel} from bananas. Plants love it. | Đừng vứt vỏ chuối, cây cối rất thích nó. | cardboard, plastic wrap
leftovers | /ˈleftəʊvəz/ | đồ ăn thừa | s | doanthua | *We keep the {leftovers} in the fridge and eat them tomorrow. | Nhà tớ cất đồ ăn thừa vào tủ lạnh, mai ăn tiếp. | containers, layers
cardboard box | /ˌkɑːdbɔːd ˈbɒks/ | hộp bìa các-tông | a | thungcarton | *My new TV came in a big {cardboard box}. | Ti vi mới của tớ đựng trong hộp các-tông to. | fruit peel, compost pile
packaging | /ˈpækɪdʒɪŋ/ | bao bì | 0 | baobi | *Online shops use too much {packaging}: boxes, bags and paper. | Cửa hàng trên mạng dùng quá nhiều bao bì: hộp, túi và giấy. | compost, soil
single-use products | /ˌsɪŋɡl juːs ˈprɒdʌkts/ | đồ dùng một lần | s | dungmotlan | *Plastic straws are {single-use products}. We throw them away after five minutes. | Ống hút nhựa là đồ dùng một lần, năm phút sau đã vứt. | reusable bags, fruit peels
landfill | /ˈlændfɪl/ | bãi chôn rác | a | dongrac | *Trucks take the rubbish to the {landfill} and bury it. | Xe tải chở rác ra bãi chôn rồi lấp lại. | container, layer
# xanh | Việc làm xanh
compost | /ˈkɒmpɒst/ | phân hữu cơ ủ | 0 | uphan | *Mix food waste and dry leaves to make {compost} for your garden. | Trộn rác thức ăn với lá khô để ủ phân cho vườn. | plastic, cardboard
reusable bag | /ˌriːˌjuːzəbl ˈbæɡ/ | túi dùng nhiều lần | a | tuivaidung | *Take a {reusable bag} to the market every time. | Lần nào đi chợ cũng hãy mang túi dùng lại. | landfill, paper pile
glass jar | /ˈɡlɑːs dʒɑː/ | lọ thủy tinh | a | hulo | *This old {glass jar} can hold candles or flowers. | Lọ thủy tinh cũ này cắm nến hoặc hoa được. | fruit peel, landfill
container | /kənˈteɪnə/ | hộp đựng | a | hopnhua | *Bring your lunch in a plastic {container} with a lid. | Hãy mang bữa trưa trong hộp nhựa có nắp. | layer, pile
rinsing out | /ˌrɪnsɪŋ ˈaʊt/ | tráng, rửa sạch bên trong | - | trangrua | *He is {rinsing out} the bottle with water before recycling it. | Bạn ấy tráng chai bằng nước trước khi tái chế. | cutting down, piling up
cleaning up | /ˌkliːnɪŋ ˈʌp/ | dọn sạch | - | thugomchai | *We spent the morning {cleaning up} the beach. | Chúng tớ dành cả sáng để dọn bãi biển. | running out, cutting down
pile of old paper | /ˌpaɪl əv əʊld ˈpeɪpə/ | chồng giấy cũ | a | dongdocu | *There is a {pile of old paper} on the floor, as high as my knee. | Có chồng giấy cũ trên sàn, cao đến đầu gối tớ. | glass of clean water, fruit peel
layers | /ˈleɪəz/ | các lớp | s | lopdat | *Put the leaves and soil in {layers}, one on top of another. | Xếp lá và đất thành từng lớp, lớp này trên lớp kia. | landfills, jars
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Plastic takes hundreds of years to {decompose}. | Nhựa mất hàng trăm năm mới phân hủy. | rinse, reuse | decompose = phân hủy
The river is {contaminated}. Don't drink the water. | Con sông bị nhiễm bẩn, đừng uống nước. | reusable, eco-friendly | contaminated = bị nhiễm bẩn
In the {long} run, going green saves money. | Về lâu dài, sống xanh giúp tiết kiệm tiền. | far, big | in the long run = về lâu dài
Walking to school reduces your carbon {footprint}. | Đi bộ đến trường giúp giảm dấu chân các-bon. | layer, container | carbon footprint = dấu chân các-bon
Bamboo straws are more {eco-friendly} than plastic ones. | Ống hút tre thân thiện với môi trường hơn ống nhựa. | contaminated, single-use | eco-friendly = thân thiện với môi trường
# Động từ + giới từ | care about, think of / about, depend on, belong to, listen to, wait for, look for, agree with, apply for…
Young people care {about} the environment. | Người trẻ quan tâm đến môi trường. | on, at
Our future depends {on} what we do today. | Tương lai phụ thuộc vào việc ta làm hôm nay. | in, of
We are looking {for} ways to reduce waste. | Chúng tớ đang tìm cách giảm rác. | about, of
I agree {with} you about plastic bags. | Tớ đồng ý với bạn về chuyện túi ni lông. | to, for
What do you think {of} our green club? | Bạn nghĩ gì về câu lạc bộ Xanh của chúng tớ? | on, with
Listen {to} the talk about recycling. | Hãy nghe bài nói về tái chế. | at, for
# Mệnh đề quan hệ thay cho cả câu | …, which + động từ số ít: which chỉ toàn bộ việc nói ở trước
He rides his bike to work, {which} is good for the planet. | Anh ấy đạp xe đi làm, việc đó tốt cho Trái Đất. | that, it
People throw away food, which {makes} me sad. | Người ta vứt đồ ăn đi, điều đó làm tớ buồn. | make, making
Our class planted 50 trees, {which} surprised everyone. | Lớp tớ trồng 50 cây, làm ai cũng ngạc nhiên. | what, who
They banned plastic bags, which {was} a great idea. | Họ cấm túi ni lông, đó là ý rất hay. | were, being
She never uses straws, {which} helps reduce waste. | Bạn ấy không bao giờ dùng ống hút, việc đó giúp giảm rác. | that, who`,
    { "rinsing out": { dung: "This jar needs rinsing out.", dungvi: "Cái lọ này cần tráng sạch." }, "cleaning up": { dung: "This is about cleaning up bottles.", dungvi: "Hình này nói về việc dọn sạch chai lọ." } });

  U(4, `
# thanhpho | Thành phố
urban area | /ˈɜːbən ˌeəriə/ | khu vực đô thị | - | dothi | *An {urban area} has tall buildings and busy streets. | Khu đô thị có nhà cao tầng và phố xá tấp nập. | quiet farm, empty field
high-rise flats | /ˌhaɪ raɪz ˈflæts/ | chung cư cao tầng | s | chungcu | *Thousands of families live in these {high-rise flats}. | Hàng nghìn gia đình sống trong những chung cư cao tầng này. | colonial villas, rice fields
colonial building | /kəˈləʊniəl ˌbɪldɪŋ/ | công trình thời thuộc địa | a | nhathuocdia | *The French built this yellow {colonial building} in 1890. | Người Pháp xây tòa nhà màu vàng này năm 1890. | modern skyscraper, slum
shopping mall | /ˈʃɒpɪŋ mɔːl/ | trung tâm mua sắm | a | shoppingcentre | *There are eighty shops in this {shopping mall}. | Trung tâm mua sắm này có tám mươi cửa hàng. | housing problem, traffic jam
public transport | /ˌpʌblɪk ˈtrænspɔːt/ | phương tiện công cộng | 0 | xebuyt | *{Public transport} is cheap and reliable. I take the bus every day. | Phương tiện công cộng rẻ và đáng tin, ngày nào tớ cũng đi xe buýt. | Unemployment, Housing
residents | /ˈrezɪdənts/ | cư dân | s | cudan | *All the {residents} of this building know each other. | Mọi cư dân trong tòa nhà này đều quen nhau. | villages, slums
leisure activities | /ˈleʒər ækˌtɪvətiz/ | hoạt động giải trí | s | giaitri | *Cities offer many {leisure activities} like cinemas and swimming. | Thành phố có nhiều hoạt động giải trí như xem phim, bơi lội. | housing problems, rush hours
# vande | Đô thị hóa và vấn đề
expanding city | /ɪkˌspændɪŋ ˈsɪti/ | thành phố đang mở rộng | - | morong | *This {expanding city} was ten square kilometres. Now it is fifty. | Thành phố đang mở rộng này trước rộng mười ki-lô-mét vuông, nay là năm mươi. | empty village, small town
moving to the city | /ˌmuːvɪŋ tə ðə ˈsɪti/ | chuyển lên thành phố | - | dicu | *Many farmers are {moving to the city} to find jobs. | Nhiều nông dân chuyển lên thành phố tìm việc. | staying at home, leaving the hospital
population growth | /ˌpɒpjuˈleɪʃn ɡrəʊθ/ | gia tăng dân số | 0 | dansotang | *Because of {population growth}, we need more schools and homes. | Vì dân số tăng, ta cần thêm trường học và nhà ở. | colonial history, leisure time
traffic jam | /ˈtræfɪk dʒæm/ | tắc đường | a | tacduong | *I was late because of a {traffic jam}. No car could move. | Tớ muộn vì tắc đường, không xe nào nhúc nhích được. | shopping mall, high-rise flat
slums | /slʌmz/ | khu ổ chuột | s | khuochuot | *Poor people live in {slums} without clean water. | Người nghèo sống trong khu ổ chuột không có nước sạch. | malls, residents
unemployment | /ˌʌnɪmˈplɔɪmənt/ | nạn thất nghiệp | 0 | thatnghiep | *{Unemployment} is high, so many people can't find work. | Tỉ lệ thất nghiệp cao, nhiều người không tìm được việc. | Leisure, Transport
rising prices | /ˌraɪzɪŋ ˈpraɪsɪz/ | giá cả tăng | s | giacatang | *With {rising prices}, food costs twice as much as last year. | Giá cả tăng, thức ăn đắt gấp đôi năm ngoái. | falling rents, colonial houses
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Many young couples can't {afford} a flat. | Nhiều cặp vợ chồng trẻ không đủ tiền mua căn hộ. | expand, seek | afford = có đủ tiền
The number of farmers has {decreased}. There are fewer now. | Số nông dân đã giảm, giờ ít hơn trước. | expanded, afforded | decrease = giảm
People move to the city to {seek} better jobs. | Người ta lên thành phố để tìm việc tốt hơn. | afford, decrease | seek = tìm kiếm
A large {proportion} of the population lives in cities. | Phần lớn dân số sống ở thành phố. | resident, housing | proportion = tỉ lệ, phần
The city has grown {rapidly}. It doubled in five years. | Thành phố phát triển nhanh chóng, năm năm tăng gấp đôi. | slowly, reliably | rapidly = nhanh chóng
Pollution is a big {concern} for city people. | Ô nhiễm là mối lo lớn của người thành phố. | leisure, resident | concern = mối lo
# Thì hiện tại hoàn thành | have / has + V3: thay đổi từ quá khứ đến nay (since, for, over the last ten years, recently…)
The city {has changed} a lot since 2010. | Thành phố đã thay đổi nhiều từ năm 2010. | changed, changes
Many people {have moved} here over the last ten years. | Mười năm qua nhiều người đã chuyển đến đây. | moved, has moved
It is the first time I {have been} to this city. | Đây là lần đầu tớ đến thành phố này. | am, was
{Has} the new metro line opened yet? | Tuyến tàu điện mới đã mở chưa? | Did, Have
The population has doubled {since} 1990. | Dân số đã tăng gấp đôi từ năm 1990. | for, in
# So sánh kép: càng ngày càng | tính từ ngắn + er and + er; more and more + tính từ dài
The city is getting {bigger and bigger}. | Thành phố ngày càng lớn. | more big and big, big and bigger
Houses are {more and more expensive}. | Nhà cửa ngày càng đắt. | expensiver and expensiver, more expensive and more
{More and more} people are leaving the countryside. | Ngày càng nhiều người rời nông thôn. | Many and many, Much and much
# So sánh kép: càng… càng… | The + so sánh hơn…, the + so sánh hơn…
The more people move here, {the more crowded} it becomes. | Càng nhiều người đến, nơi này càng đông. | more crowded, the most crowded
{The faster} the city grows, the higher the prices are. | Thành phố phát triển càng nhanh, giá cả càng cao. | Faster, The fastest`,
    { "urban area": { dung: "This is an urban area.", dungvi: "Đây là khu vực đô thị." }, "expanding city": { dung: "This is an expanding city.", dungvi: "Đây là thành phố đang mở rộng." }, "moving to the city": { dung: "They are moving to the city.", dungvi: "Họ đang chuyển lên thành phố." } });

  U(5, `
# timviec | Tìm việc
job vacancy | /ˈdʒɒb ˌveɪkənsi/ | vị trí đang tuyển | a | tuyendung | *There is a {job vacancy} at the café. They need a new waiter. | Quán đang có chỗ tuyển, họ cần bồi bàn mới. | night shift, bonus
application letter | /ˌæplɪˈkeɪʃn ˌletə/ | thư xin việc | - | donxinviec | *I wrote an {application letter} to ask for the job. | Tớ viết thư xin việc. | hourly wage, bonus
job interview | /ˈdʒɒb ˌɪntəvjuː/ | buổi phỏng vấn xin việc | a | phongvan | *At the {job interview}, they asked me ten questions. | Ở buổi phỏng vấn, họ hỏi tớ mười câu. | bonus, wage
# kieuviec | Kiểu công việc
nine-to-five job | /ˌnaɪn tə ˌfaɪv ˈdʒɒb/ | việc giờ hành chính | a | gio9den5 | *With a {nine-to-five job}, she is home by six every evening. | Làm giờ hành chính nên tối nào cô ấy cũng về nhà trước sáu giờ. | bonus, vacancy
part-time job | /ˌpɑːt taɪm ˈdʒɒb/ | việc bán thời gian | a | lamthem | *He is a student with a {part-time job}. He works four hours a day. | Anh ấy là sinh viên có việc làm thêm, bốn tiếng mỗi ngày. | full-time job, bonus
night shift | /ˈnaɪt ʃɪft/ | ca đêm | a | cadem | *Nurses on the {night shift} work until 6 a.m. | Y tá ca đêm làm đến 6 giờ sáng. | job interview, bonus
working overtime | /ˌwɜːkɪŋ ˈəʊvətaɪm/ | làm thêm giờ | - | tangca | *It's 9 p.m. and he is still {working overtime} at his desk. | 9 giờ tối rồi mà anh ấy vẫn làm thêm giờ. | waiting on tables, leaving early
repetitive job | /rɪˌpetətɪv ˈdʒɒb/ | công việc lặp đi lặp lại | a | thodaychuyen | *Putting phones in boxes all day is a {repetitive job}. | Cả ngày xếp điện thoại vào hộp là việc lặp đi lặp lại. | creative job, bonus
waiting on tables | /ˌweɪtɪŋ ɒn ˈteɪblz/ | phục vụ bàn | - | boiban | *She earns money by {waiting on tables} in a restaurant. | Bạn ấy kiếm tiền nhờ phục vụ bàn ở nhà hàng. | working in an office, driving a taxi
volunteers | /ˌvɒlənˈtɪəz/ | tình nguyện viên | s | tinhnguyen | *These {volunteers} are unpaid. They do it because they want to help. | Các tình nguyện viên không có lương, họ làm vì muốn giúp. | wages, bosses
office worker | /ˈɒfɪs ˌwɜːkə/ | nhân viên văn phòng | - | nvvanphong | *An {office worker} sits at a computer most of the day. | Nhân viên văn phòng ngồi máy tính gần cả ngày. | waiter, farmer
# tien | Lương và cảm giác
wage | /weɪdʒ/ | tiền công | a | tienluong | *Her {wage} is 40,000 đồng an hour. | Tiền công của bạn ấy là 40.000 đồng một giờ. | shift, vacancy
bonus | /ˈbəʊnəs/ | tiền thưởng | a | tienthuong | *Everyone got a {bonus} at Tet for their hard work. | Tết ai cũng được thưởng vì làm việc chăm chỉ. | vacancy, shift
stressful | /ˈstresfl/ | căng thẳng | - | cangthang | *The job is {stressful}. I have ten deadlines this week. | Công việc căng thẳng, tuần này tớ có mười hạn chót. | relaxing, unpaid
following in someone's footsteps | /ˌfɒləʊɪŋ ɪn ˌsʌmwʌnz ˈfʊtsteps/ | nối nghiệp ai | - | theobuoc | *He became a doctor like his mother. That is {following in someone's footsteps}. | Anh ấy làm bác sĩ như mẹ. Đó là nối nghiệp. | working overtime, waiting on tables
`, `
# Từ hay dùng | Từ không vẽ được thành hình
My hours are {flexible}. I can start at 8 or 10. | Giờ làm của tớ linh hoạt, bắt đầu lúc 8 hay 10 giờ đều được. | fixed, casual | flexible = linh hoạt
Teaching is a {rewarding} job. You see children grow. | Dạy học là nghề ý nghĩa, bạn được thấy trẻ lớn lên. | repetitive, unpaid | rewarding = bổ ích, xứng đáng
New staff get on-the-{job} training. | Nhân viên mới được đào tạo ngay tại chỗ làm. | wage, shift | on-the-job = ngay trong khi làm việc
The factory {employs} 500 people. | Nhà máy thuê 500 người. | applies, resigns | employ = thuê, tuyển dụng
The work is {challenging}, but I like difficult things. | Việc nhiều thử thách, nhưng tớ thích việc khó. | casual, easy | challenging = đầy thử thách
Doctors are often {well-paid}. | Bác sĩ thường được trả lương cao. | unpaid, part-time | well-paid = lương cao
# Câu đơn và câu ghép | Câu đơn: một mệnh đề. Câu ghép: hai mệnh đề độc lập nối bằng and, but, or, so (dấu phẩy) hoặc however, therefore
She is young, {but} she has a lot of experience. | Cô ấy trẻ nhưng có nhiều kinh nghiệm. | so, or
He needed money, {so} he worked overtime. | Anh ấy cần tiền nên làm thêm giờ. | but, or
The job is hard; {however}, it is well-paid. | Việc vất vả, tuy nhiên lương cao. | therefore, moreover
You can email your CV, {or} you can bring it to the office. | Bạn có thể gửi hồ sơ qua email hoặc mang đến văn phòng. | but, so
She didn't like the job; {therefore}, she left. | Cô ấy không thích việc đó, vì vậy cô ấy nghỉ. | however, although
# Câu phức | Một mệnh đề chính + mệnh đề phụ bắt đầu bằng because, although, when, if, while, who, which…
{Although} the pay is low, he loves his job. | Dù lương thấp, anh ấy vẫn yêu công việc. | Because, So
I will call you {when} I finish my shift. | Tớ sẽ gọi bạn khi hết ca. | so, but
{Because} she speaks English well, she got the job. | Vì nói tiếng Anh giỏi, cô ấy được nhận. | Although, But
{If} you work hard, you will get a bonus. | Nếu làm việc chăm, bạn sẽ được thưởng. | So, Although
The man {who} interviewed me was friendly. | Người phỏng vấn tớ rất thân thiện. | which, whose
# Câu nào đúng? | Không dùng although với but, because với so trong cùng một câu
Although he was tired, {he kept} working. | Dù mệt, anh ấy vẫn làm tiếp. | but he kept, so he kept`,
    { "application letter": { dung: "This is an application letter.", dungvi: "Đây là thư xin việc." }, "working overtime": { dung: "This person is working overtime.", dungvi: "Người này đang làm thêm giờ." }, "waiting on tables": { dung: "His job is waiting on tables.", dungvi: "Việc của anh ấy là phục vụ bàn." }, "office worker": { dung: "This is an office worker.", dungvi: "Đây là nhân viên văn phòng." }, stressful: { dung: "This work is stressful.", dungvi: "Công việc này căng thẳng." }, "following in someone's footsteps": { dung: "The child is following in someone's footsteps.", dungvi: "Em bé đang nối nghiệp một người." } });

  U(6, `
# may | Trí tuệ nhân tạo và rô-bốt
artificial intelligence | /ˌɑːtɪˌfɪʃl ɪnˈtelɪdʒəns/ | trí tuệ nhân tạo | 0 | trituenhantao | *{Artificial intelligence} helps computers think like people. | Trí tuệ nhân tạo giúp máy tính suy nghĩ như con người. | A digital portfolio, A light bulb
human-like robot | /ˌhjuːmən laɪk ˈrəʊbɒt/ | rô-bốt giống người | a | robotgiongnguoi | *This {human-like robot} can smile, walk and shake hands. | Rô-bốt giống người này biết cười, đi và bắt tay. | voice command, digital portfolio
robotic arm | /rəʊˌbɒtɪk ˈɑːm/ | cánh tay rô-bốt | a | canhtayrobot | *A {robotic arm} helps doctors in difficult operations. | Cánh tay rô-bốt giúp bác sĩ trong ca mổ khó. | portfolio, voice command
driverless car | /ˌdraɪvələs ˈkɑː/ | xe tự lái | a | xetulai | *The {driverless car} stops by itself at a red light. | Xe tự lái tự dừng khi đèn đỏ. | chatbot, digital portfolio
smart home | /ˌsmɑːt ˈhəʊm/ | nhà thông minh | a | nhathongminh | *In a {smart home}, the lights turn on when you come in. | Ở nhà thông minh, đèn tự bật khi bạn vào. | driverless car, computer programme
# ungdung | Ứng dụng
chatbot | /ˈtʃætbɒt/ | trợ lí trò chuyện tự động | a | chatbot | *I typed a question and the {chatbot} answered me at once. | Tớ gõ câu hỏi và chatbot trả lời ngay. | light bulb, driverless car
facial recognition | /ˌfeɪʃl ˌrekəɡˈnɪʃn/ | nhận diện khuôn mặt | 0 | nhankhuonmat | *My phone uses {facial recognition}. It opens when it sees my face. | Điện thoại tớ nhận diện khuôn mặt, thấy mặt tớ là mở. | virtual reality, a voice command
voice command | /ˈvɔɪs kəˌmɑːnd/ | lệnh bằng giọng nói | a | lenhgiongnoi | *Say "Turn on the light!" It's a {voice command}. | Hãy nói "Bật đèn lên!". Đó là lệnh bằng giọng nói. | robotic arm, face mask
virtual reality | /ˌvɜːtʃuəl riˈæləti/ | thực tế ảo | 0 | kinhvr | *With {virtual reality} glasses, you can "walk" on the Moon. | Đeo kính thực tế ảo, bạn có thể "đi" trên Mặt Trăng. | facial recognition, voice command
learning platform | /ˈlɜːnɪŋ ˌplætfɔːm/ | nền tảng học tập | a | hoconline | *Our teacher puts video lessons on a {learning platform}. | Cô đăng bài giảng video lên nền tảng học tập. | robotic arm, driverless car
digital portfolio | /ˌdɪdʒɪtl pɔːtˈfəʊliəʊ/ | hồ sơ năng lực số | a | hososo | *She keeps her best drawings and videos in a {digital portfolio}. | Bạn ấy lưu tranh và video đẹp nhất trong hồ sơ số. | driverless car, voice command
computer programme | /kəmˈpjuːtə ˌprəʊɡræm/ | chương trình máy tính | a | viettrinh | *I'm learning to code. I wrote my first {computer programme} today. | Tớ đang học lập trình, hôm nay tớ viết chương trình đầu tiên. | robotic arm, smart home
data | /ˈdeɪtə/ | dữ liệu | 0 | dulieu | *AI needs a lot of {data}, like numbers and pictures, to learn. | Trí tuệ nhân tạo cần nhiều dữ liệu như số và hình để học. | arms, evolution
upgrade | /ʌpˈɡreɪd/ | nâng cấp | - | nangcap | *My phone is slow. I should {upgrade} it to the new version. | Điện thoại tớ chậm, nên nâng cấp lên bản mới. | analyse, interact
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Robots are {capable} of doing dangerous work. | Rô-bốt có khả năng làm việc nguy hiểm. | digital, personalised | capable of = có khả năng
The app gives {personalised} lessons for each student. | Ứng dụng đưa ra bài học riêng cho từng học sinh. | human-like, robotic | personalised = được cá nhân hóa
Say "Hello" to {activate} the assistant. | Nói "Xin chào" để kích hoạt trợ lí. | analyse, upgrade | activate = kích hoạt
Computers can {analyse} data very quickly. | Máy tính phân tích dữ liệu rất nhanh. | activate, evolve | analyse = phân tích
Students can {interact} with the robot by speaking to it. | Học sinh tương tác với rô-bốt bằng cách nói chuyện. | upgrade, analyse | interact with = tương tác với
This is a more {advanced} robot than the old one. | Đây là rô-bốt tiên tiến hơn cái cũ. | capable, boring | advanced = tiên tiến
# Thể sai khiến chủ động: have, get | have + người + V nguyên; get + người + to V: nhờ, bảo ai làm gì
I had the technician {fix} my computer. | Tớ nhờ kĩ thuật viên sửa máy tính. | to fix, fixed
She got her brother {to install} the app. | Bạn ấy nhờ anh trai cài ứng dụng. | install, installed
The teacher had us {write} about AI. | Cô bảo chúng tớ viết về trí tuệ nhân tạo. | to write, written
We got the robot {to clean} the floor. | Chúng tớ cho rô-bốt lau sàn. | clean, cleaned
They {had} the robot carry the boxes. | Họ cho rô-bốt bê hộp. | got, asked
# Thể sai khiến bị động | have / get + vật + V3: nhờ, thuê người khác làm
He had his phone {repaired} yesterday. | Hôm qua anh ấy đem điện thoại đi sửa. | repair, to repair
We are getting our house {painted}. | Nhà tớ đang thuê người sơn nhà. | paint, to paint
I need to get my laptop {upgraded}. | Tớ cần đem máy tính đi nâng cấp. | upgrade, to upgrade
She {has} her hair cut every month. | Tháng nào cô ấy cũng đi cắt tóc. | does, makes
The school had cameras {installed} at the gate. | Trường thuê lắp camera ở cổng. | install, to install`,
    { upgrade: { dung: "It is time to upgrade.", dungvi: "Đã đến lúc nâng cấp." } });

  U(7, `
# truyenthong | Các kênh truyền thông
newspaper | /ˈnjuːzˌpeɪpə/ | báo giấy | a | baogiay | *My grandfather reads a printed {newspaper} every morning. | Sáng nào ông tớ cũng đọc báo giấy. | loudspeaker, billboard
broadcast | /ˈbrɔːdkɑːst/ | chương trình phát sóng | a | phatsong | *Millions watched the live {broadcast} of the match on TV. | Hàng triệu người xem phát sóng trực tiếp trận đấu trên ti vi. | leaflet, newspaper
social media | /ˌsəʊʃl ˈmiːdiə/ | mạng xã hội | 0 | mxh | *Teenagers get most of their news from {social media} on their phones. | Tuổi teen đọc tin chủ yếu trên mạng xã hội qua điện thoại. | loudspeakers, leaflets
digital billboard | /ˌdɪdʒɪtl ˈbɪlbɔːd/ | bảng quảng cáo điện tử | a | bangqcdientu | *The bright {digital billboard} above the street shows a new advert every minute. | Bảng quảng cáo điện tử trên phố mỗi phút đổi một quảng cáo. | newspaper, loudspeaker
leaflet | /ˈliːflət/ | tờ rơi | a | totay-roi | *A man in the street gave me a {leaflet} about a new shop. | Một người trên phố đưa tớ tờ rơi về cửa hàng mới. | broadcast, billboard
loudspeakers | /ˌlaʊdˈspiːkəz/ | loa phát thanh | s | loaphatthanh | *Every morning we hear village news from the {loudspeakers}. | Sáng nào chúng tớ cũng nghe tin của làng qua loa phát thanh. | newspapers, leaflets
website | /ˈwebsaɪt/ | trang web | a | trangweb | *You can read the latest news on this {website}. | Bạn có thể đọc tin mới nhất trên trang web này. | loudspeaker, leaflet
audio | /ˈɔːdiəʊ/ | âm thanh | 0 | amthanh | *Turn up the {audio}. I can't hear anything. | Vặn to âm thanh lên, tớ không nghe thấy gì. | press, photo
# tin | Người làm tin, người xem
the press | /ðə ˈpres/ | báo giới | - | baochi | *Reporters from {the press} took photos of the president. | Phóng viên báo chí chụp ảnh tổng thống. | the discount, the audio
viewers | /ˈvjuːəz/ | khán giả truyền hình | s | nguoixemtv | *The show has two million {viewers}. They watch it every night. | Chương trình có hai triệu người xem mỗi tối. | sources, adverts
fake news | /ˌfeɪk ˈnjuːz/ | tin giả | 0 | tingia | *"Man lives on Mars!" Don't believe it. It's {fake news}. | "Có người sống trên Sao Hỏa!" Đừng tin, đó là tin giả. | a reliable source, a true story
fact-checking | /ˈfækt ˌtʃekɪŋ/ | kiểm chứng thông tin | 0 | kiemchung | *{Fact-checking} means finding out if the news is true. | Kiểm chứng là tìm xem tin có đúng không. | Broadcasting, Advertising
discount | /ˈdɪskaʊnt/ | giảm giá | a | giamgia | *The advert says there is a 50% {discount}, so everything is half price. | Quảng cáo nói giảm 50%, mọi thứ còn nửa giá. | viewer, source
`, `
# Từ hay dùng | Từ không vẽ được thành hình
This is a {reliable} source. You can trust it. | Đây là nguồn đáng tin, bạn có thể tin tưởng. | fake, visual | reliable = đáng tin cậy
Always check the {source} of the information. | Luôn kiểm tra nguồn của thông tin. | profit, viewer | source = nguồn
False news can {spread} quickly online. | Tin sai có thể lan nhanh trên mạng. | update, account | spread = lan truyền
The report shows {bias}. It only gives one side of the story. | Bài báo thiên vị, chỉ nêu một phía. | profit, audio | bias = sự thiên vị
News on the Internet is {instant}. You get it in seconds. | Tin trên mạng có ngay tức thì, chỉ vài giây. | profit-making, fake | instant = ngay lập tức
Charts and pictures are {visual} information. | Biểu đồ và hình ảnh là thông tin trực quan. | audio, instant | visual = bằng hình ảnh
# Mệnh đề chỉ cách thức | as, as if, as though: như, như thể. as if + quá khứ: điều không có thật
Please do {as} I told you. | Hãy làm như tớ đã bảo bạn. | as if, so
He talks {as if} he were the boss. | Anh ta nói chuyện cứ như thể mình là sếp. | as, so that
She looked {as though} she had seen a ghost. | Trông cô ấy như thể vừa thấy ma. | such as, so that
It looks {as if} it is going to rain. | Trông như trời sắp mưa. | as, like as
He behaves as if he {knew} everything. | Anh ta cư xử như thể biết hết mọi thứ. | know, knowing
# Mệnh đề chỉ kết quả | so + tính từ / trạng từ + that; such + (a / an) + tính từ + danh từ + that; so that: để, nên
The news was {so} shocking that nobody spoke. | Tin sốc đến nỗi không ai nói gì. | such, very
It was {such} an interesting programme that I watched it twice. | Chương trình hay đến nỗi tớ xem hai lần. | so, very
The story spread so {quickly} that everyone knew it by noon. | Câu chuyện lan nhanh đến nỗi trưa ai cũng biết. | quick, quickness
They are such reliable reporters {that} people trust them. | Họ là phóng viên đáng tin đến nỗi ai cũng tin họ. | so, as
There were {so many} adverts that I turned off the TV. | Nhiều quảng cáo đến nỗi tớ tắt ti vi. | such many, so much
The film was so long that {I fell} asleep. | Phim dài đến nỗi tớ ngủ quên. | to fall, falling`,
    { "the press": { dung: "These people work for the press.", dungvi: "Những người này làm việc cho báo chí." } });

  U(8, `
# loai | Loài vật
sea turtle | /ˈsiː ˌtɜːtl/ | rùa biển | a | ruabien | *A {sea turtle} swims in the ocean but lays eggs on the beach. | Rùa biển bơi ngoài đại dương nhưng đẻ trứng trên bãi biển. | gorilla, tiger
primates | /ˈpraɪmeɪts/ | bộ linh trưởng | s | linhtruong | *Monkeys and gorillas are {primates}. | Khỉ và khỉ đột thuộc bộ linh trưởng. | corals, turtles
coral | /ˈkɒrəl/ | san hô | 0 | sanho-bien | *Colourful {coral} grows under the sea and gives fish a home. | San hô rực rỡ mọc dưới biển, cho cá nơi ở. | mammal, forest
rhino | /ˈraɪnəʊ/ | tê giác | a | tegiac | *The last Javan {rhino} in Viet Nam was found dead in 2010. | Con tê giác Java cuối cùng ở Việt Nam được tìm thấy đã chết năm 2010. | coral, primate
extinct animal | /ɪkˌstɪŋkt ˈænɪml/ | động vật đã tuyệt chủng | - | tuyetchung | *The dodo is an {extinct animal}. There are none left. | Chim dodo là loài đã tuyệt chủng, không còn con nào. | common pet, sea turtle
# nguyhiem | Mối nguy
poaching | /ˈpəʊtʃɪŋ/ | săn trộm | 0 | sanban | *{Poaching} means killing wild animals against the law. | Săn trộm là giết động vật hoang dã trái luật. | Releasing, Monitoring
forest clearance | /ˈfɒrɪst ˌklɪərəns/ | phá rừng lấy đất | 0 | chatcay | *Because of {forest clearance}, elephants have no trees and no food. | Vì phá rừng, voi không còn cây và thức ăn. | sign language, coral
marine debris | /məˌriːn ˈdebriː/ | rác thải trên biển | 0 | racbien | *Turtles die when they eat {marine debris} like plastic bags. | Rùa chết khi ăn phải rác biển như túi ni lông. | fresh coral, sign language
enclosure | /ɪnˈkləʊʒə/ | chuồng, khu nuôi nhốt | - | chuongnuoi | *The elephant can't walk far in its small {enclosure}. | Con voi không đi được xa trong chuồng nhỏ. | ocean, debris
# baove | Bảo vệ
rescuing animals | /ˌreskjuːɪŋ ˈænɪmlz/ | cứu hộ động vật | - | cuuhodv | *The team is {rescuing animals} that are hurt. | Đội đang cứu hộ những con vật bị thương. | cutting trees, hunting birds
releasing animals | /rɪˌliːsɪŋ ˈænɪmlz/ | thả động vật về tự nhiên | - | thaverung | *They are {releasing animals} back into the forest. | Họ đang thả động vật về rừng. | poaching rhinos, buying pets
monitoring animals | /ˌmɒnɪtərɪŋ ˈænɪmlz/ | theo dõi động vật | - | theodoidv | *Cameras in the forest are useful for {monitoring animals}. | Camera trong rừng giúp theo dõi động vật. | feeding corals, clearing forests
spawning ground | /ˈspɔːnɪŋ ɡraʊnd/ | bãi đẻ trứng | a | noideturung | *This beach is a {spawning ground} for turtles. Don't touch the eggs. | Bãi biển này là bãi đẻ của rùa, đừng chạm vào trứng. | sign language, forest clearance
sign language | /ˈsaɪn ˌlæŋɡwɪdʒ/ | ngôn ngữ kí hiệu | 0 | ngonngukyhieu | *A gorilla named Koko used {sign language} with her hands. | Khỉ đột tên Koko dùng ngôn ngữ kí hiệu bằng tay. | marine debris, body parts
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Tigers are critically {endangered}. | Hổ đang ở mức cực kì nguy cấp. | marine, released | critically endangered = cực kì nguy cấp
Animals in {captivity} live in zoos, not in the wild. | Động vật nuôi nhốt sống ở sở thú, không ở tự nhiên. | conservation, nursery | captivity = tình trạng nuôi nhốt
{Conservation} programmes help save rare species. | Chương trình bảo tồn giúp cứu loài hiếm. | Extinction, Captivity | conservation = sự bảo tồn
Few animals can {survive} without water. | Ít loài vật sống sót được nếu không có nước. | poach, degrade | survive = sống sót
Whales are {mammals} that live in the sea. | Cá voi là động vật có vú sống ở biển. | primates, corals | mammal = động vật có vú
This bird is very {rare}. Only twenty are left. | Loài chim này rất hiếm, chỉ còn hai mươi con. | common, marine | rare = hiếm
# Mệnh đề chỉ điều kiện | if: nếu; unless: trừ khi (= if… not); as long as, provided that: miễn là; in case: phòng khi
{Unless} we act now, tigers will disappear. | Nếu ta không hành động ngay, hổ sẽ biến mất. | If, As long as
You can visit the centre {as long as} you keep quiet. | Bạn được thăm trung tâm miễn là giữ yên lặng. | unless, so
{If} people stop buying ivory, elephants will be safer. | Nếu người ta ngừng mua ngà, voi sẽ an toàn hơn. | Unless, Although
Take a torch {in case} it gets dark. | Hãy mang đèn pin phòng khi trời tối. | unless, so
They will survive {provided that} the forest is protected. | Chúng sẽ sống sót với điều kiện rừng được bảo vệ. | unless, although
Turtles can't lay eggs unless the beach {is} clean. | Rùa không đẻ được trừ khi bãi biển sạch. | isn't, will be
# Mệnh đề so sánh | as + tính từ + as + mệnh đề; so sánh hơn + than + mệnh đề
The zoo was {bigger} than I expected. | Sở thú lớn hơn tớ tưởng. | more big, as big
Elephants are as {clever} as many people think. | Voi thông minh đúng như nhiều người nghĩ. | cleverer, cleverest
Rhinos are disappearing {faster} than we thought. | Tê giác biến mất nhanh hơn ta nghĩ. | as fast, fastest
This species is not {as} common as it was in the past. | Loài này không còn phổ biến như trước. | more, than
The animals here live longer {than} they do in the wild. | Động vật ở đây sống lâu hơn ngoài tự nhiên. | as, that`,
    { "extinct animal": { dung: "This is an extinct animal.", dungvi: "Đây là động vật đã tuyệt chủng." }, enclosure: { dung: "The elephant is in an enclosure.", dungvi: "Con voi ở trong chuồng." }, "rescuing animals": { dung: "This man is rescuing animals.", dungvi: "Người này đang cứu hộ động vật." }, "releasing animals": { dung: "This picture is about releasing animals.", dungvi: "Hình này nói về thả động vật về tự nhiên." }, "monitoring animals": { dung: "This camera is for monitoring animals.", dungvi: "Camera này để theo dõi động vật." } });

  U(9, `
# nghe | Nghề nghiệp
childminder | /ˈtʃaɪldmaɪndə/ | người trông trẻ | a | trongtre | *The {childminder} looks after my baby brother when Mum is at work. | Cô trông trẻ chăm em trai tớ khi mẹ đi làm. | software engineer, barista
private tutor | /ˌpraɪvət ˈtjuːtə/ | gia sư | a | giasu | *My {private tutor} teaches me maths at home twice a week. | Gia sư dạy tớ Toán ở nhà hai buổi mỗi tuần. | hairdresser, barista
software engineer | /ˈsɒftweər ˌendʒɪˌnɪə/ | kĩ sư phần mềm | a | kysuphanmem | *The {software engineer} is writing code for a new app. | Kĩ sư phần mềm đang viết mã cho ứng dụng mới. | childminder, barista
barista | /bəˈriːstə/ | nhân viên pha chế | a | phache | *The {barista} makes drinks behind the bar. | Nhân viên pha chế làm đồ uống sau quầy. | tutor, mechanic
hairdresser | /ˈheədresə/ | thợ làm tóc | a | lamtoc | *The {hairdresser} gave me a new look with her scissors. | Thợ làm tóc cho tớ diện mạo mới bằng cây kéo. | tutor, mechanic
fashion designer | /ˈfæʃn dɪˌzaɪnə/ | nhà thiết kế thời trang | a | thietkethoitrang | *The {fashion designer} drew a beautiful red dress. | Nhà thiết kế thời trang vẽ một chiếc váy đỏ rất đẹp. | childminder, mechanic
online seller | /ˌɒnlaɪn ˈselə/ | người bán hàng trên mạng | - | banhangonline | *She is an {online seller}. She sells dresses on her phone. | Chị ấy bán hàng trên mạng, bán váy qua điện thoại. | childminder, tutor
mechanic | /məˈkænɪk/ | thợ máy | a | tho-suamay | *The {mechanic} can fix any car. | Bác thợ máy sửa được mọi loại xe. | barista, tutor
# xinviec | Chuẩn bị đi làm
CV | /ˌsiː ˈviː/ | bản lí lịch, hồ sơ xin việc | a | cvxinviec | *Write your education and jobs in your {CV}. | Ghi học vấn và công việc của bạn vào bản lí lịch. | passion, tutor
work experience | /ˈwɜːk ɪkˌspɪəriəns/ | kinh nghiệm làm việc, kì thực tập | 0 | thuctap | *I spent three weeks in an office to get {work experience}. | Tớ làm ba tuần ở văn phòng để lấy kinh nghiệm. | soft drinks, typewriters
soft skills | /ˌsɒft ˈskɪlz/ | kĩ năng mềm | - | lamduan | *Teamwork and communication are {soft skills}. | Làm việc nhóm và giao tiếp là kĩ năng mềm. | old machines, private tutors
passion | /ˈpæʃn/ | niềm đam mê | 0 | dammecongviec | *Painting is her {passion}. She could do it all day. | Vẽ là đam mê của cô ấy, vẽ cả ngày cũng được. | CV, duty
# thaydoi | Nghề nghiệp thay đổi
automated factory | /ˌɔːtəmeɪtɪd ˈfæktri/ | nhà máy tự động | - | tudonghoa | *In this {automated factory}, robots do all the work. | Ở nhà máy tự động này, rô-bốt làm mọi việc. | hair salon, crowded café
typewriter | /ˈtaɪpraɪtə/ | máy đánh chữ | a | maydanhchuco | *Nobody uses a {typewriter} now. It is obsolete. | Giờ không ai dùng máy đánh chữ nữa, nó lỗi thời rồi. | laptop, robot
in demand | /ɪn dɪˈmɑːnd/ | được săn đón, có nhu cầu cao | - | nhucaucao | *Every company wants software engineers. They are {in demand}. | Công ty nào cũng cần kĩ sư phần mềm, họ rất được săn đón. | out of work, on holiday
`, `
# Từ hay dùng | Từ không vẽ được thành hình
You must be able to {adapt} to new technology. | Bạn phải biết thích nghi với công nghệ mới. | pursue, automate | adapt to = thích nghi với
He left his job to {pursue} a career in music. | Anh ấy bỏ việc để theo đuổi sự nghiệp âm nhạc. | adapt, cut | pursue = theo đuổi
She is {passionate} about teaching. | Cô ấy say mê dạy học. | obsolete, automated | passionate about = say mê
Some old jobs have become {obsolete}. | Vài nghề cũ đã lỗi thời. | fascinating, passionate | obsolete = lỗi thời
You should take your interests into {account}. | Bạn nên cân nhắc cả sở thích của mình. | demand, position | take into account = cân nhắc, tính đến
He applied for the {position} of manager. | Anh ấy ứng tuyển vị trí quản lí. | passion, character | position = vị trí công việc
# Cụm động từ ba từ | động từ + trạng từ + giới từ, tạo nghĩa mới; không tách rời
You have to put up {with} long hours in this job. | Làm việc này bạn phải chịu đựng giờ làm dài. | for, of | put up with = chịu đựng
She gets {on with} all her colleagues. | Cô ấy hòa thuận với mọi đồng nghiệp. | up to, out of | get on with = hòa thuận với
We should not look {down on} any job. | Không nên coi thường bất kì nghề nào. | up to, out for | look down on = coi thường
He tries to live {up to} his parents' hopes. | Bạn ấy cố sống xứng với kì vọng của bố mẹ. | down on, in with | live up to = đáp ứng, xứng với
I want to go {in for} a career in medicine. | Tớ muốn theo nghề y. | up with, down on | go in for = theo (nghề), tham gia
The company had to cut {down on} costs. | Công ty phải cắt giảm chi phí. | up with, in for | cut down on = cắt giảm
She came {up with} a new business idea. | Cô ấy nghĩ ra ý tưởng kinh doanh mới. | down on, in for | come up with = nghĩ ra
I can't keep {up with} all the changes at work. | Tớ không theo kịp mọi thay đổi ở chỗ làm. | down on, out of | keep up with = theo kịp
He dropped {out of} college and started a company. | Anh ấy bỏ đại học và mở công ty. | up with, down on | drop out of = bỏ học
I'm looking {forward to} my first day at work. | Tớ mong đến ngày đi làm đầu tiên. | down on, up with | look forward to = mong chờ
Our shop has run {out of} paper bags. | Cửa hàng đã hết túi giấy. | up to, on with | run out of = hết`,
    { "online seller": { dung: "This is an online seller.", dungvi: "Đây là người bán hàng trên mạng." }, "soft skills": { dung: "You need soft skills to work like this.", dungvi: "Bạn cần kĩ năng mềm để làm việc như thế này." }, "automated factory": { dung: "This is an automated factory.", dungvi: "Đây là nhà máy tự động." }, "in demand": { dung: "This worker is in demand.", dungvi: "Người lao động này được săn đón." } });

  U(10, `
# noihoc | Học ở đâu, học thế nào
distance learning | /ˈdɪstəns ˌlɜːnɪŋ/ | học từ xa | 0 | hoconline | *With {distance learning}, she studies at home in the mountains with a teacher in Ha Noi. | Nhờ học từ xa, bạn ấy ở vùng núi vẫn học với cô giáo Hà Nội. | hardship, night work
night school | /ˈnaɪt skuːl/ | lớp học buổi tối | - | lopbuoitoi | *He works all day and goes to {night school} at 7 p.m. | Anh ấy đi làm cả ngày, 7 giờ tối đi học lớp buổi tối. | prison, kindergarten
adult education | /ˌædʌlt edʒuˈkeɪʃn/ | giáo dục cho người lớn | - | nguoilonhoc | *My grandparents joined an {adult education} class to learn English. | Ông bà tớ học lớp dành cho người lớn để học tiếng Anh. | primary school, molecular biology
learning community | /ˈlɜːnɪŋ kəˌmjuːnəti/ | cộng đồng học tập | a | nhomhoctap | *In our {learning community}, people of all ages read and share ideas. | Trong cộng đồng học tập, mọi lứa tuổi cùng đọc và chia sẻ. | prison cell, martial art
library | /ˈlaɪbrəri/ | thư viện | a | library | *You can borrow books for free from the {library}. | Bạn có thể mượn sách miễn phí ở thư viện. | prison, governess
prison | /ˈprɪzn/ | nhà tù | - | nhatu | *He studied law in {prison} and passed his exams there. | Ông học luật trong tù và thi đỗ ngay tại đó. | college, library
# hocgi | Học những gì
martial arts | /ˌmɑːʃl ˈɑːts/ | võ thuật | - | karate | *She learns {martial arts} like karate to stay strong. | Bạn ấy học võ như ka-ra-tê để khỏe mạnh. | psychology books, foreign languages
driving lesson | /ˈdraɪvɪŋ ˌlesn/ | buổi học lái xe | a | hoclaixe | *At my first {driving lesson}, I couldn't start the car! | Buổi học lái đầu tiên, tớ không nổ được máy xe! | cooking class, music lesson
cooking class | /ˈkʊkɪŋ klɑːs/ | lớp học nấu ăn | a | hocnauan | *We made soup in our {cooking class}. | Chúng tớ nấu canh trong lớp học nấu ăn. | driving lesson, computer lesson
computer lesson | /kəmˈpjuːtə ˌlesn/ | buổi học máy tính | a | hocmaytinh | *Grandpa learned to send emails in his {computer lesson}. | Ông học gửi email trong buổi học máy tính. | driving lesson, cooking class
music lesson | /ˈmjuːzɪk ˌlesn/ | buổi học nhạc | a | hocnghenhac | *He learned to play the guitar at his {music lesson}. | Anh ấy học chơi ghi-ta trong buổi học nhạc. | driving lesson, computer lesson
molecular biology | /məˌlekjələ baɪˈɒlədʒi/ | sinh học phân tử | 0 | sinhhocpt | *She studies DNA and cells. Her subject is {molecular biology}. | Bạn ấy nghiên cứu ADN và tế bào, môn sinh học phân tử. | martial arts, history
broadening your knowledge | /ˌbrɔːdnɪŋ jɔː ˈnɒlɪdʒ/ | mở rộng kiến thức | - | moronghieubiet | *Reading about many subjects is a way of {broadening your knowledge}. | Đọc về nhiều lĩnh vực là cách mở rộng kiến thức. | wasting your time, losing your job
distraction | /dɪˈstrækʃn/ | điều gây xao nhãng | a | xaonhang | *Put your phone in another room. It's a {distraction}. | Để điện thoại ở phòng khác đi, nó gây xao nhãng. | library, skill
`, `
# Từ hay dùng | Từ không vẽ được thành hình
{Lifelong} learning means you never stop learning. | Học tập suốt đời nghĩa là không ngừng học. | Boring, Short | lifelong learning = học tập suốt đời
I need to brush {up} on my French before the trip. | Tớ cần ôn lại tiếng Pháp trước chuyến đi. | down, out | brush up on = ôn lại
With strong {determination}, he learned to read at 70. | Nhờ quyết tâm lớn, ông biết đọc ở tuổi 70. | distraction, hardship | determination = sự quyết tâm
Children {acquire} language by listening. | Trẻ em tiếp thu ngôn ngữ bằng cách nghe. | maintain, imprison | acquire = tiếp thu, đạt được
She is {well-rounded}. She is good at study, sport and art. | Bạn ấy phát triển toàn diện: giỏi học, thể thao và nghệ thuật. | informed, complex | well-rounded = toàn diện
He overcame many {hardships}, like hunger and illness. | Ông vượt qua nhiều gian khổ như đói và bệnh. | skills, wonders | hardship = gian khổ
Read the news to stay {informed}. | Hãy đọc tin tức để nắm thông tin. | relevant, complex | informed = nắm được thông tin
# Tường thuật mệnh lệnh, yêu cầu | told / asked / ordered + người + (not) to V
"Open your books." → The teacher told us {to open} our books. | Cô bảo chúng tớ mở sách. | open, opening
"Don't use your phone." → She told me {not to use} my phone. | Cô bảo tớ không dùng điện thoại. | don't use, to not using
"Please help me." → He asked me {to help} him. | Bạn ấy nhờ tớ giúp. | help, helped
"Be quiet!" → He ordered them {to be} quiet. | Ông ấy ra lệnh cho họ trật tự. | be, being
# Tường thuật lời đề nghị giúp, lời khuyên | offered + to V; advised + người + to V; suggested + V-ing
"I'll carry your bag." → He {offered to carry} my bag. | Anh ấy đề nghị xách túi giúp tớ. | offered carrying, offered me carry
"You should learn a new skill." → She advised me {to learn} a new skill. | Cô khuyên tớ học một kĩ năng mới. | learn, learning
"You shouldn't give up." → He advised me {not to give} up. | Thầy khuyên tớ đừng bỏ cuộc. | don't give, not giving
"Let's join a night school." → She suggested {joining} a night school. | Bạn ấy gợi ý đi học lớp buổi tối. | to join, join
"Would you like to come?" → He {invited} me to come. | Bạn ấy mời tớ đến. | offered, suggested
"Shall I teach you?" → She offered {to teach} me. | Bạn ấy đề nghị dạy tớ. | teaching, teach`,
    { "night school": { dung: "This is a night school.", dungvi: "Đây là lớp học buổi tối." }, "adult education": { dung: "This picture shows adult education.", dungvi: "Hình này nói về giáo dục cho người lớn." }, prison: { dung: "This man is in prison.", dungvi: "Người này đang ở trong tù." }, "martial arts": { dung: "This is one of the martial arts.", dungvi: "Đây là một môn võ thuật." }, "broadening your knowledge": { dung: "This book is good for broadening your knowledge.", dungvi: "Cuốn sách này giúp mở rộng kiến thức." } });

  boUnit("tieng-anh-12", { so: 10, xepMax: 10, be: true, on: 2 });
})();

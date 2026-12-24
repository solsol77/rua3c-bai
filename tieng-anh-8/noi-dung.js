/* Nội dung Tiếng Anh 8, Unit 1–12 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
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
  var LAN = [["messaging friends", "surfing the net", "hanging out with friends"], ["making bracelets", "origami", "doing DIY"], ["cattle", "milking cows", "herding buffaloes", "ploughing a field", "livestock"], ["paddy field", "drying rice", "combine harvester", "unloading rice", "terraced fields"],
    ["upload a picture", "check notifications", "log in"], ["bully", "stressful"], ["stilt house", "Rong house", "terraced fields", "highlands"], ["ethnic costumes", "weaving"],
    ["ornamental tree", "kumquat tree", "bamboo pole", "peach blossoms"], ["worship ancestors", "offerings"], ["acrobatics", "martial arts"], ["lantern procession", "family reunion"], ["online learning", "greeting"], ["tribal dance", "nomads"], ["street food", "making pottery"],
    ["plastic rubbish", "pick up rubbish", "toxic waste"], ["protect the Earth", "green products"], ["carbon dioxide", "toxic waste"], ["polar ice", "endangered species"], ["convenience store", "supermarket", "goods", "shopping mall"], ["farmers' market", "open-air market"], ["price tag", "discount", "advertisement"], ["customer", "shopaholic", "online shopping"],
    ["storm", "tornado"], ["flood", "tsunami"], ["earthquake", "landslide", "victim"], ["forest fire", "drought", "volcanic eruption"], ["rescue worker", "flood", "tsunami"], ["smartphone", "tablet", "social network", "text message", "voice message", "charge", "zoom in", "translation machine", "Internet connection"], ["emojis", "social network"], ["video conference", "webcam", "breakout rooms"], ["telepathy", "Internet connection"],
    ["scientist", "inventor", "experiment"], ["fingerprint scanner", "face recognition"], ["eye tracking", "contact lens"], ["screen", "breakout rooms", "apps"], ["Mercury", "Venus", "Mars", "crater"], ["Uranus", "Neptune", "Earth"], ["Mars", "Jupiter", "Venus"], ["Saturn", "Jupiter", "Uranus", "galaxy"], ["astronaut", "Moon walk", "crater"], ["alien", "UFO"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-8");
  };

  U(1, `
# lam | Làm đồ, giải trí ở nhà
doing DIY | /ˌduːɪŋ ˌdiː aɪ ˈwaɪ/ | tự làm đồ | - | lamdiy | *He likes {doing DIY}. He made this birdhouse himself. | Bạn ấy thích tự làm đồ. Chuồng chim này là bạn ấy tự làm. | doing puzzles, snowboarding
doing puzzles | /ˌduːɪŋ ˈpʌzlz/ | giải câu đố | - | ochu | *{Doing puzzles} is good for your brain. | Giải câu đố rất tốt cho trí não. | Snowboarding, Knitting
origami | /ˌɒrɪˈɡɑːmi/ | nghệ thuật gấp giấy | - | gaphac | *She folds paper into birds. She loves {origami}. | Bạn ấy gấp giấy thành chim. Bạn ấy mê nghệ thuật gấp giấy. | knitting, snowboarding
making bracelets | /ˌmeɪkɪŋ ˈbreɪsləts/ | làm vòng tay | - | vongtay | *My sister enjoys {making bracelets} with coloured beads. | Chị tớ thích làm vòng tay bằng hạt màu. | surfing the net, doing puzzles
knitting | /ˈnɪtɪŋ/ | đan len | - | danlen | *My grandma likes {knitting} hats for us. | Bà tớ thích đan mũ len cho chúng tớ. | snowboarding, messaging friends
# ngoai | Với bạn bè, ngoài trời
messaging friends | /ˌmesɪdʒɪŋ ˈfrendz/ | nhắn tin cho bạn | - | nhantin | *He is always on his phone, {messaging friends}. | Bạn ấy lúc nào cũng cầm điện thoại nhắn tin cho bạn. | knitting, snowboarding
surfing the net | /ˌsɜːfɪŋ ðə ˈnet/ | lướt mạng | - | luotmang | *She finds interesting facts by {surfing the net}. | Bạn ấy tìm được nhiều điều hay nhờ lướt mạng. | snowboarding, knitting
playing sport | /ˌpleɪɪŋ ˈspɔːt/ | chơi thể thao | - | choithethao | *{Playing sport} helps us stay in shape. | Chơi thể thao giúp chúng ta giữ dáng. | Knitting, Origami
snowboarding | /ˈsnəʊbɔːdɪŋ/ | trượt ván tuyết | - | truottuyet | *You need snow and a board to go {snowboarding}. | Muốn trượt ván tuyết phải có tuyết và ván trượt. | knitting, surfing the net
hanging out with friends | /ˌhæŋɪŋ ˈaʊt wɪð frendz/ | đi chơi với bạn | - | ruban | *On Sundays, I like {hanging out with friends} at the milk tea shop. | Chủ nhật tớ thích đi chơi với bạn ở quán trà sữa. | snowboarding, doing DIY
watching films | /ˌwɒtʃɪŋ ˈfɪlmz/ | xem phim | - | xemphim | *We love {watching films} at the cinema. | Chúng tớ thích xem phim ở rạp. | knitting, doing DIY
`, `
# Từ hay dùng | Từ không vẽ được thành hình
What do you do in your {leisure} time? | Bạn làm gì trong thời gian rảnh? | cruel, crazy | leisure time = thời gian rảnh
I'm {keen} on playing chess. | Tớ rất thích chơi cờ vua. | fond, interested | be keen on = thích
She is {fond} of drawing. | Bạn ấy thích vẽ. | keen, interested | be fond of = thích
Are you {interested} in making models? | Bạn có thích làm mô hình không? | keen, fond | be interested in = thích, quan tâm
My brother is {crazy} about football. | Anh tớ mê bóng đá. | keen, fond | be crazy about = mê
I keep in {touch} with my old friends online. | Tớ giữ liên lạc với bạn cũ qua mạng. | shape, time | keep in touch = giữ liên lạc
He jogs every day to stay in {shape}. | Bạn ấy chạy bộ mỗi ngày để giữ dáng. | touch, muscle | stay in shape = giữ dáng
It's {cruel} to hurt animals. | Làm đau động vật là độc ác. | keen, fond | cruel = độc ác
# Động từ + V-ing | enjoy, fancy, dislike, detest, don't mind + động từ thêm ing
I enjoy {making} paper flowers. | Tớ thích làm hoa giấy. | make, to make
She doesn't mind {helping} her mum. | Bạn ấy không ngại giúp mẹ. | help, to help
Do you fancy {going} for a walk? | Bạn có muốn đi dạo không? | go, to go
He detests {getting} up early. | Bạn ấy ghét cay ghét đắng việc dậy sớm. | get, to get
My dad dislikes {watching} horror films. | Bố tớ không thích xem phim kinh dị. | watch, to watch
# Động từ + to V | want, decide, plan, prefer… + to + động từ nguyên
We want {to learn} origami. | Chúng tớ muốn học gấp giấy. | learning, learn
They decided {to stay} at home. | Họ quyết định ở nhà. | staying, stay
# Like, love, hate, prefer | Đi được với cả V-ing và to V, nghĩa gần như nhau; không dùng động từ nguyên trơn
I love {to play} board games. | Tớ thích chơi cờ bàn. | play, plays
Tom hates {doing} nothing. | Tom ghét ngồi không. | do, does`,
    Object.assign(cau("This leisure activity is |Hoạt động giải trí này là |doing DIY=tự làm đồ|doing puzzles=giải câu đố|origami=gấp giấy|making bracelets=làm vòng tay|knitting=đan len|messaging friends=nhắn tin cho bạn|surfing the net=lướt mạng|playing sport=chơi thể thao|snowboarding=trượt ván tuyết|hanging out with friends=đi chơi với bạn|watching films=xem phim")));

  U(2, `
# dongruong | Trên đồng ruộng
paddy field | /ˈpædi fiːld/ | cánh đồng lúa | a | dongluaxanh | *Rice grows in a {paddy field}. | Lúa mọc trên cánh đồng lúa. | lighthouse, ferry
combine harvester | /ˌkɒmbaɪn ˈhɑːvɪstə/ | máy gặt đập liên hợp | a | maygat | *The {combine harvester} cuts the rice very quickly. | Máy gặt đập liên hợp gặt lúa rất nhanh. | lighthouse, orchard
orchard | /ˈɔːtʃəd/ | vườn cây ăn quả | - | vuonqua | *We picked apples in my uncle's {orchard}. | Chúng tớ hái táo trong vườn cây của chú. | ferry, lighthouse
ploughing a field | /ˌplaʊɪŋ ə ˈfiːld/ | cày ruộng | - | caybua | *He is {ploughing a field} before planting rice. | Bác ấy đang cày ruộng trước khi trồng lúa. | feeding pigs, catching fish
drying rice | /ˌdraɪɪŋ ˈraɪs/ | phơi thóc | - | phoithoc | *They are {drying rice} in the sun. | Họ đang phơi thóc dưới nắng. | milking cows, catching fish
unloading rice | /ˌʌnləʊdɪŋ ˈraɪs/ | dỡ lúa xuống | - | dothoc | *The men are {unloading rice} from the truck. | Các chú đang dỡ lúa từ xe tải xuống. | feeding pigs, catching fish
# vatnuoi | Vật nuôi và công việc
cattle | /ˈkætl/ | gia súc (trâu bò) | s | dangiasuc | *The {cattle} are eating grass. | Đàn gia súc đang ăn cỏ. | orchards, ferries
herding buffaloes | /ˌhɜːdɪŋ ˈbʌfələʊz/ | chăn trâu | - | chantrau | *The boy is {herding buffaloes} and playing the flute. | Cậu bé vừa chăn trâu vừa thổi sáo. | unloading rice, drying rice
milking cows | /ˌmɪlkɪŋ ˈkaʊz/ | vắt sữa bò | - | vatsuabo | *She is {milking cows} into a bucket. | Cô ấy đang vắt sữa bò vào xô. | catching fish, drying rice
feeding pigs | /ˌfiːdɪŋ ˈpɪɡz/ | cho lợn ăn | - | cholonan | *My aunt is {feeding pigs} with vegetables. | Cô tớ đang cho lợn ăn rau. | drying rice, ploughing a field
catching fish | /ˌkætʃɪŋ ˈfɪʃ/ | bắt cá | - | fishing | *The children are {catching fish} in the river. | Bọn trẻ đang bắt cá dưới sông. | ploughing a field, milking cows
# songbien | Sông, biển
lighthouse | /ˈlaɪthaʊs/ | ngọn hải đăng | a | haidang | *The {lighthouse} helps ships at night. | Hải đăng giúp tàu thuyền vào ban đêm. | paddy field, orchard
ferry | /ˈferi/ | phà | a | phuthuyen | *We crossed the river by {ferry}. | Chúng tớ qua sông bằng phà. | orchard, lighthouse
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Farmers {harvest} rice twice a year here. | Nông dân ở đây thu hoạch lúa hai lần một năm. | milk, unload | harvest = thu hoạch
Rice is the main {crop} in my village. | Lúa là cây trồng chính ở làng tớ. | cattle, ferry | crop = cây trồng, vụ mùa
The people here are {hospitable}. They always welcome guests. | Người ở đây hiếu khách, luôn chào đón khách. | vast, picturesque | hospitable = hiếu khách
The village is {picturesque}. I took many photos. | Ngôi làng đẹp như tranh. Tớ chụp nhiều ảnh lắm. | ugly, well-trained | picturesque = đẹp như tranh
A {vast} paddy field stretches to the river. | Cánh đồng lúa bao la trải dài đến bờ sông. | hospitable, well-trained | vast = rộng lớn, bao la
Com lang Vong is a {speciality} of Ha Noi. | Cốm làng Vòng là đặc sản của Hà Nội. | crop, stretch | speciality = đặc sản
Farmers {cultivate} the land to grow vegetables. | Nông dân canh tác đất để trồng rau. | feed, milk | cultivate = canh tác
# Trạng từ so sánh hơn | trạng từ ngắn thêm er; trạng từ dài: more + trạng từ + than
A combine harvester works {faster than} a farmer. | Máy gặt làm nhanh hơn nông dân. | more fast than, fast than
Tractors run {more slowly} than cars. | Máy kéo chạy chậm hơn ô tô. | slowlier, slow more
Mai works {harder} than her brother. | Mai làm việc chăm chỉ hơn em trai. | more hardly, more hard
City people live {more busily} than country people. | Người thành phố sống bận rộn hơn người nông thôn. | busilier, busier more
The farmer gets up {earlier} than us. | Bác nông dân dậy sớm hơn chúng tớ. | more early, early
Nam rides {more carefully than} Tom. | Nam đi xe cẩn thận hơn Tom. | carefuller than, more careful than | rides là động từ nên đi với trạng từ carefully.
# Dạng đặc biệt | well → better; badly → worse; far → farther / further
She sings {better} than me. | Bạn ấy hát hay hơn tớ. | weller, more well
I play football {worse} than Minh. | Tớ đá bóng kém hơn Minh. | badlier, more bad
He can throw the ball {farther} than me. | Bạn ấy ném bóng xa hơn tớ. | farer, more far`,
    Object.assign(cau("They are |Họ đang |ploughing a field=cày ruộng|drying rice=phơi thóc|unloading rice=dỡ lúa|herding buffaloes=chăn trâu|milking cows=vắt sữa bò|feeding pigs=cho lợn ăn|catching fish=bắt cá"), { orchard: { dung: "This is an orchard.", dungvi: "Đây là vườn cây ăn quả." } }));

  U(3, `
# clb | Câu lạc bộ
chess club | /ˈtʃes klʌb/ | câu lạc bộ cờ vua | a | clb-co | *Join the {chess club} if you like board games. | Nếu thích cờ bàn, hãy vào câu lạc bộ cờ vua. | language club, sports club
language club | /ˈlæŋɡwɪdʒ klʌb/ | câu lạc bộ ngoại ngữ | a | clb-ngoaingu | *We practise speaking French at the {language club}. | Chúng tớ luyện nói tiếng Pháp ở câu lạc bộ ngoại ngữ. | chess club, sports club
arts and crafts club | /ˌɑːts ən ˈkrɑːfts klʌb/ | câu lạc bộ mĩ thuật và thủ công | - | clb-mithuat | *I paint and make paper toys at the {arts and crafts club}. | Tớ vẽ và làm đồ chơi giấy ở câu lạc bộ mĩ thuật. | chess club, language club
sports club | /ˈspɔːts klʌb/ | câu lạc bộ thể thao | a | clb-thethao | *He plays badminton at the {sports club}. | Bạn ấy chơi cầu lông ở câu lạc bộ thể thao. | chess club, language club
# mang | Trên mạng
upload a picture | /ˌʌpləʊd ə ˈpɪktʃə/ | tải ảnh lên | - | dang-anh | *{Upload a picture} so your friends can see it. | Tải ảnh lên để bạn bè cùng xem. | Log in, Bully
browse a website | /ˌbraʊz ə ˈwebsaɪt/ | xem trang web | - | trangweb | *I often {browse a website} to read the news. | Tớ hay xem trang web để đọc tin tức. | log in, bully
check notifications | /ˌtʃek ˌnəʊtɪfɪˈkeɪʃnz/ | xem thông báo | - | thongbao | *The phone is ringing. {Check notifications}! | Điện thoại kêu kìa. Xem thông báo đi! | Log in, Bully
log in | /ˌlɒɡ ˈɪn/ | đăng nhập | - | dangnhap | *Type your name and password to {log in}. | Gõ tên và mật khẩu để đăng nhập. | bully, browse
connect with friends | /kəˌnekt wɪð ˈfrendz/ | kết nối với bạn bè | - | ketnoi | *Social media helps us {connect with friends} far away. | Mạng xã hội giúp ta kết nối với bạn ở xa. | log in, bully
# apluc | Áp lực tuổi teen
stressful | /ˈstresfl/ | căng thẳng | - | cangthang | *Exams make this week very {stressful}. | Thi cử làm tuần này rất căng thẳng. | friendly, relaxing
bully | /ˈbʊli/ | bắt nạt | - | batnat | *Never {bully} your classmates. It hurts them. | Đừng bao giờ bắt nạt bạn cùng lớp, bạn sẽ tổn thương. | log in, help
schoolwork | /ˈskuːlwɜːk/ | bài vở ở trường | - | homework | *I have a lot of {schoolwork} this week. | Tuần này tớ có nhiều bài vở. | forum, club
`, `
# Từ hay dùng | Từ không vẽ được thành hình
We discuss school problems on the class {forum}. | Chúng tớ bàn chuyện trường lớp trên diễn đàn của lớp. | pressure, midterm | forum = diễn đàn
Peer {pressure} made him buy expensive shoes. | Áp lực từ bạn bè khiến bạn ấy mua giày đắt tiền. | forum, account | peer pressure = áp lực từ bạn bè
My parents have high {expectations} of me. | Bố mẹ kì vọng nhiều ở tớ. | clubs, forums | expectation = sự kì vọng
You need an {account} to join this website. | Cần có tài khoản để tham gia trang web này. | exam, expectation | account = tài khoản
Try to {concentrate} on your lesson. Don't look outside. | Cố tập trung vào bài học, đừng nhìn ra ngoài. | bully, upload | concentrate = tập trung
We {prepare} for the midterm test this week. | Tuần này chúng tớ chuẩn bị cho bài kiểm tra giữa kì. | browse, upload | prepare for = chuẩn bị cho
# Câu đơn, câu ghép | Câu đơn có một mệnh đề; câu ghép có hai mệnh đề nối bằng and, or, but, so hoặc however, therefore, otherwise
I was tired, {so} I went to bed early. | Tớ mệt nên đi ngủ sớm. | but, or
He is new here, {but} he has many friends. | Bạn ấy mới đến nhưng có nhiều bạn. | so, or
You can join the chess club, {or} you can choose the sports club. | Bạn có thể vào câu lạc bộ cờ hoặc chọn câu lạc bộ thể thao. | so, because
Lan likes art, {and} she draws very well. | Lan thích mĩ thuật và bạn ấy vẽ rất đẹp. | or, but
# However, therefore, otherwise | Đứng sau dấu chấm phẩy, sau nó có dấu phẩy
The test was hard; {however}, I passed. | Bài kiểm tra khó, tuy nhiên tớ vẫn đỗ. | therefore, otherwise
She studies hard; {therefore}, she gets good marks. | Bạn ấy học chăm, vì vậy được điểm cao. | however, otherwise
Hurry up; {otherwise}, you will be late. | Nhanh lên, nếu không bạn sẽ muộn. | however, therefore
It was raining; {therefore}, we stayed inside. | Trời mưa, vì vậy chúng tớ ở trong nhà. | otherwise, however
You should sleep more; {otherwise}, you will get sick. | Bạn nên ngủ thêm, nếu không sẽ ốm. | however, therefore`,
    Object.assign(cau("The picture shows how to |Hình cho thấy cách |upload a picture=tải ảnh lên|browse a website=xem trang web|check notifications=xem thông báo|log in=đăng nhập|connect with friends=kết nối với bạn bè"), { "arts and crafts club": { dung: "This is an arts and crafts club.", dungvi: "Đây là câu lạc bộ mĩ thuật và thủ công." }, stressful: { dung: "This week is stressful for him.", dungvi: "Tuần này thật căng thẳng với bạn ấy." }, bully: { dung: "They bully their classmate.", dungvi: "Họ bắt nạt bạn cùng lớp." }, schoolwork: { dung: "This is his schoolwork.", dungvi: "Đây là bài vở của bạn ấy." } }));

  U(4, `
# nha | Nhà cửa và quê hương
stilt house | /ˈstɪlt haʊs/ | nhà sàn | a | nha-san | *A {stilt house} stands on tall wooden posts. | Nhà sàn đứng trên những cột gỗ cao. | gong, bamboo flute
Rong house | /ˈrɒŋ haʊs/ | nhà Rông | a | nharong | *The village meets in the {Rong house}. It has a very high roof. | Dân làng họp ở nhà Rông. Nhà có mái rất cao. | staircase, terraced field
staircase | /ˈsteəkeɪs/ | cầu thang | a | cauthang | *Climb the {staircase} to go into the house. | Leo cầu thang để vào nhà. | gong, bamboo flute
terraced fields | /ˌterəst ˈfiːldz/ | ruộng bậc thang | s | ruongbacthang | *The {terraced fields} in Sa Pa look like green stairs. | Ruộng bậc thang ở Sa Pa trông như những bậc thang xanh. | gongs, bamboo flutes
highlands | /ˈhaɪləndz/ | vùng cao, cao nguyên | - | vungnui | *Many ethnic groups live in the {highlands}. | Nhiều dân tộc sống ở vùng cao. | staircase, gongs
# vanhoa | Văn hóa và đời sống
bamboo flute | /ˌbæmbuː ˈfluːt/ | sáo tre | a | saotre | *He plays beautiful music on a {bamboo flute}. | Anh ấy thổi những bản nhạc hay bằng sáo tre. | staircase, stilt house
gong | /ɡɒŋ/ | cồng, chiêng | a | cong-chieng | *Hit the {gong} to start the festival. | Đánh chiêng để mở đầu lễ hội. | staircase, bamboo flute
ethnic costumes | /ˌeθnɪk ˈkɒstjuːmz/ | trang phục dân tộc | s | trangphucdantoc | *The women are wearing colourful {ethnic costumes}. | Các cô mặc trang phục dân tộc rực rỡ. | wooden statues, terraced fields
weaving | /ˈwiːvɪŋ/ | dệt vải | - | detvai | *She is {weaving} cloth by hand. | Cô ấy đang dệt vải bằng tay. | raising, planting
wooden statue | /ˌwʊdn ˈstætʃuː/ | tượng gỗ | a | tuonggo | *He made this {wooden statue} from an old tree. | Bác ấy làm bức tượng gỗ này từ cây cổ thụ. | gong, stilt house
livestock | /ˈlaɪvstɒk/ | vật nuôi, gia súc gia cầm | 0 | vatnuoi | *They raise {livestock} like pigs, cows and chickens. | Họ nuôi gia súc gia cầm như lợn, bò và gà. | sticky rice, costumes
five-colour sticky rice | /ˌfaɪv ˌkʌlə ˌstɪki ˈraɪs/ | xôi ngũ sắc | 0 | xoi5mau | *We tried {five-colour sticky rice} at the market. | Chúng tớ ăn thử xôi ngũ sắc ở chợ. | wooden statue, livestock
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The Kinh is the {majority} group in Viet Nam. | Người Kinh là nhóm đa số ở Việt Nam. | minority, communal | majority = đa số
The Hmong is an ethnic {minority} group. | Người Hmông là một dân tộc thiểu số. | majority, wooden | minority = thiểu số
The window {overlooks} a green valley. | Cửa sổ nhìn ra thung lũng xanh. | weaves, raises | overlook = nhìn ra
The {communal} house is for everyone in the village. | Nhà cộng đồng là của chung cả làng. | private, minor | communal = chung, cộng đồng
They {raise} chickens behind the house. | Họ nuôi gà sau nhà. | weave, harvest | raise = chăn nuôi
Rice grows well in this rich {soil}. | Lúa mọc tốt trên đất màu mỡ này. | staircase, statue | soil = đất trồng
# Câu hỏi Yes / No | Trợ động từ hoặc be đứng trước chủ ngữ
{Do} the Thai live in stilt houses? | Người Thái có sống ở nhà sàn không? | Are, Does
{Is} the Rong house the tallest in the village? | Nhà Rông có cao nhất làng không? | Does, Are
{Did} they weave this skirt by hand? | Họ dệt cái váy này bằng tay à? | Were, Are
# Câu hỏi có từ để hỏi | What, Where, When, Who, Why, How, How many…
{Where} do most Khmer people live? – In the Mekong Delta. | Đa số người Khơ-me sống ở đâu? – Ở đồng bằng sông Cửu Long. | When, Who
{How many} ethnic groups are there in Viet Nam? – 54. | Việt Nam có bao nhiêu dân tộc? – 54. | How much, How long
{Who} teaches the children to play the gong? – My grandfather. | Ai dạy bọn trẻ đánh chiêng? – Ông tớ. | What, Where
{When} do they hold the festival? – In spring. | Họ tổ chức lễ hội khi nào? – Vào mùa xuân. | Where, Who
{Why} do they live in stilt houses? – To avoid wild animals. | Vì sao họ ở nhà sàn? – Để tránh thú dữ. | When, Where
# Danh từ đếm được, không đếm được | Không đếm được: không có s, dùng much, little, a piece of…
How {much} rice do they grow? | Họ trồng bao nhiêu lúa gạo? | many, few
There aren't {many} houses in this village. | Làng này không có nhiều nhà. | much, little
We need some {information} about the Tay. | Chúng tớ cần ít thông tin về người Tày. | informations, an information
There is {a little} water in the bottle. | Có một chút nước trong chai. | a few, many`,
    { highlands: { dung: "This is a picture of the highlands.", dungvi: "Đây là hình vùng cao." }, weaving: { dung: "She is weaving cloth.", dungvi: "Cô ấy đang dệt vải." } });

  U(5, `
# tet | Ngày Tết
ornamental tree | /ˌɔːnəˌmentl ˈtriː/ | cây cảnh | - | caycanh | *He cuts the {ornamental tree} into a beautiful shape. | Ông cắt tỉa cây cảnh thành dáng đẹp. | monk, lantern
kumquat tree | /ˈkʌmkwɒt triː/ | cây quất | a | cayquat | *Our {kumquat tree} has a lot of small orange fruit. | Cây quất nhà tớ có nhiều quả nhỏ màu cam. | monk, lantern
bamboo pole | /ˌbæmbuː ˈpəʊl/ | cây nêu | a | cayneu | *People put up a {bamboo pole} to chase away bad spirits. | Người ta dựng cây nêu để xua đuổi tà ma. | table, monk
peach blossoms | /ˈpiːtʃ ˌblɒsəmz/ | hoa đào | s | canhdao | *{Peach blossoms} are pink and open in spring. | Hoa đào màu hồng và nở vào mùa xuân. | Bamboo poles, Offerings
family reunion | /ˌfæməli riːˈjuːniən/ | đoàn tụ gia đình | a | sumhop | *Tet is a time for {family reunion}. | Tết là dịp đoàn tụ gia đình. | martial arts, acrobatics
# le | Nghi lễ và lễ hội
worship ancestors | /ˌwɜːʃɪp ˈænsestəz/ | thờ cúng tổ tiên | - | bantho | *We {worship ancestors} at the family altar. | Chúng tớ thờ cúng tổ tiên ở bàn thờ gia đình. | release carp, do martial arts
offerings | /ˈɒfərɪŋz/ | lễ vật, đồ cúng | s | mamcung | *We put {offerings} like fruit on the altar. | Chúng tớ đặt lễ vật như hoa quả lên bàn thờ. | monks, lanterns
release carp | /rɪˌliːs ˈkɑːp/ | thả cá chép | - | thaca | *We {release carp} into the lake on Kitchen Gods' Day. | Chúng tớ thả cá chép xuống hồ vào ngày ông Công ông Táo. | worship ancestors, admire lanterns
monk | /mʌŋk/ | nhà sư | a | nhasu | *The {monk} lives in the pagoda. | Nhà sư sống trong chùa. | lantern, contestant
lantern procession | /ˈlæntən prəˌseʃn/ | rước đèn | a | ruocden | *Children sing in the {lantern procession} at night. | Trẻ em hát trong đoàn rước đèn buổi tối. | kumquat tree, bamboo pole
acrobatics | /ˌækrəˈbætɪks/ | nhào lộn | - | nhao-lon | *They jump and turn in the air. Their {acrobatics} are amazing. | Họ nhảy và lộn trên không. Màn nhào lộn thật tuyệt. | offerings, monks
martial arts | /ˌmɑːʃl ˈɑːts/ | võ thuật | - | karate | *Karate and judo are {martial arts}. | Karate và judo là các môn võ thuật. | offerings, ceremonies
`, `
# Từ hay dùng | Từ không vẽ được thành hình
It's a Vietnamese {custom} to give lucky money at Tet. | Lì xì ngày Tết là phong tục của người Việt. | monk, carp | custom = phong tục
We keep the {tradition} of making banh chung. | Chúng tớ giữ truyền thống gói bánh chưng. | spirit, contestant | tradition = truyền thống
People {admire} the flowers at the festival. | Mọi người chiêm ngưỡng hoa ở lễ hội. | chase, release | admire = chiêm ngưỡng
We go to the pagoda to {pray} for good health. | Chúng tớ đi chùa cầu sức khỏe. | release, chase | pray = cầu nguyện
Noodles are a symbol of {longevity}, a long life. | Mì là biểu tượng của sự trường thọ. | custom, ceremony | longevity = sự trường thọ
Each {contestant} cooks rice in ten minutes. | Mỗi thí sinh nấu cơm trong mười phút. | ceremony, spirit | contestant = thí sinh
The wedding {ceremony} starts at nine. | Lễ cưới bắt đầu lúc chín giờ. | contestant, longevity | ceremony = nghi lễ
They beat drums to {chase} away bad spirits. | Họ đánh trống để xua đuổi tà ma. | pray, admire | chase away = xua đuổi
# Không dùng mạo từ | Danh từ số nhiều hoặc không đếm được nói chung; bữa ăn, môn thể thao, tên riêng
We have {dinner} together at Tet. | Tết chúng tớ ăn tối cùng nhau. | the dinners, a dinner
{Flowers} make our homes beautiful. | Hoa làm nhà ta đẹp hơn. | A flowers, An flowers | Nói về hoa nói chung: không dùng mạo từ.
My brother plays {football} every Sunday. | Chủ nhật nào anh tớ cũng đá bóng. | the football, a football
They eat {rice} every day. | Họ ăn cơm mỗi ngày. | a rice, an rice
We visited {Hue} last month. | Tháng trước chúng tớ đi Huế. | the Hue, a Hue
# Mạo từ a, an, the | a, an: nhắc lần đầu, chưa xác định; the: đã nhắc đến, xác định hoặc duy nhất
There is {an} old pagoda in my village. | Làng tớ có một ngôi chùa cổ. | a, some
I bought a lantern. {The} lantern is red. | Tớ mua một chiếc đèn lồng. Chiếc đèn đó màu đỏ. | A, An
Grandpa is watering {the} kumquat tree in front of our house. | Ông đang tưới cây quất trước nhà. | an, some
We watch {the} Moon at Mid-Autumn Festival. | Chúng tớ ngắm trăng vào Tết Trung thu. | a, an
She is {a} dancer. | Cô ấy là vũ công. | an, some`,
    { "ornamental tree": { dung: "This is an ornamental tree.", dungvi: "Đây là một cây cảnh." }, "worship ancestors": { dung: "Families worship ancestors here.", dungvi: "Các gia đình thờ cúng tổ tiên ở đây." }, "release carp": { dung: "People release carp at the lake.", dungvi: "Mọi người thả cá chép ở hồ." }, acrobatics: { dung: "He is good at acrobatics.", dungvi: "Bạn ấy giỏi nhào lộn." }, "martial arts": { dung: "They are good at martial arts.", dungvi: "Các bạn giỏi võ thuật." } });

  U(6, `
# noi | Lối sống khắp nơi
igloo | /ˈɪɡluː/ | lều tuyết | a | leutuyet | *An {igloo} is a house made of snow. | Lều tuyết là ngôi nhà làm bằng tuyết. | dogsled, kimono
dogsled | /ˈdɒɡsled/ | xe trượt tuyết chó kéo | a | xechokeo | *Dogs pull the {dogsled} across the snow. | Đàn chó kéo xe trượt qua vùng tuyết. | igloo, kimono
nomads | /ˈnəʊmædz/ | dân du mục | - | leudumuc | *{Nomads} live in tents and move from place to place. | Dân du mục sống trong lều và di chuyển nhiều nơi. | Kimonos, Dogsleds
kimono | /kɪˈməʊnəʊ/ | áo ki-mô-nô (Nhật) | a | aokimono | *Japanese women wear a {kimono} at festivals. | Phụ nữ Nhật mặc ki-mô-nô vào lễ hội. | igloo, dogsled
tribal dance | /ˈtraɪbl dɑːns/ | điệu múa của bộ lạc | a | muabolac | *They perform a {tribal dance} around the fire. | Họ biểu diễn điệu múa bộ lạc quanh đống lửa. | dogsled, igloo
making pottery | /ˌmeɪkɪŋ ˈpɒtəri/ | làm gốm | - | lamgom | *He is {making pottery} from clay. | Bác ấy đang làm gốm từ đất sét. | greeting, online learning
native art | /ˌneɪtɪv ˈɑːt/ | nghệ thuật bản địa | 0 | matna-badia | *These old masks are {native art}. | Những mặt nạ cổ này là nghệ thuật bản địa. | street food, online learning
# nay | Lối sống ngày nay
online learning | /ˌɒnlaɪn ˈlɜːnɪŋ/ | học trực tuyến | 0 | hoconline | *With {online learning}, you can study at home. | Với học trực tuyến, bạn có thể học ở nhà. | street food, native art
street food | /ˈstriːt fuːd/ | đồ ăn đường phố | 0 | quayan | *Banh mi is my favourite {street food}. | Bánh mì là món ăn đường phố tớ thích nhất. | native art, online learning
greeting | /ˈɡriːtɪŋ/ | sự chào hỏi | a | chao-hoi | *A handshake is a common {greeting}. | Bắt tay là cách chào hỏi phổ biến. | igloo, dogsled
in a hurry | /ɪn ə ˈhʌri/ | vội vàng | - | voivang | *He is late, so he is {in a hurry}. | Bạn ấy muộn nên đang vội. | in the habit, online
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Rice is the {staple} food of many Asian countries. | Gạo là lương thực chính của nhiều nước châu Á. | nomadic, tribal | staple = lương thực chính
My grandparents {maintain} a healthy lifestyle. | Ông bà tớ duy trì lối sống lành mạnh. | hurry, greet | maintain = duy trì
I'm in the {habit} of getting up early. | Tớ có thói quen dậy sớm. | hurry, impact | in the habit of = có thói quen
Technology has a big {impact} on our lives. | Công nghệ có tác động lớn đến cuộc sống. | igloo, greeting | impact = tác động
Living alone makes you more {independent}. | Sống một mình giúp bạn độc lập hơn. | common, native | independent = độc lập
They {serve} breakfast from 6 a.m. | Họ phục vụ bữa sáng từ 6 giờ. | greet, hurry | serve = phục vụ
Visiting the Arctic was a great {experience}. | Đến thăm Bắc Cực là trải nghiệm tuyệt vời. | habit, staple | experience = trải nghiệm
# Thì tương lai đơn | will / won't + động từ nguyên: dự đoán, quyết định ngay lúc nói, lời hứa
I think robots {will do} our housework. | Tớ nghĩ rô-bốt sẽ làm việc nhà cho ta. | will doing, does
It's hot. I {will open} the window. | Nóng quá. Tớ sẽ mở cửa sổ. | open, opened
We {won't forget} this trip. | Chúng tớ sẽ không quên chuyến đi này. | don't will forget, won't forgot
{Will} people still wear kimonos in 2050? | Năm 2050 người ta còn mặc ki-mô-nô không? | Do, Are
# Câu điều kiện loại 1 | If + hiện tại đơn, will + động từ nguyên: việc có thể xảy ra
If it {rains}, we will stay at home. | Nếu trời mưa, chúng tớ sẽ ở nhà. | will rain, rained
If you eat too much, you {will get} fat. | Nếu ăn quá nhiều, bạn sẽ béo. | got, getting
She will be late if she {doesn't hurry}. | Bạn ấy sẽ muộn nếu không nhanh lên. | won't hurry, didn't hurry
If we don't keep our customs, we {will lose} them. | Nếu không giữ phong tục, ta sẽ mất chúng. | lost, losing
What will you do if you {miss} the bus? | Bạn sẽ làm gì nếu lỡ xe buýt? | will miss, missed
You will learn a lot {if} you travel. | Bạn sẽ học được nhiều nếu đi du lịch. | but, so
# Unless | unless = if … not: trừ khi
{Unless} you study, you will fail the test. | Trừ khi bạn học bài, bạn sẽ trượt. | If, So
We will go out {unless} it rains. | Chúng tớ sẽ ra ngoài trừ khi trời mưa. | so, therefore`,
    { nomads: { dung: "This is a home of nomads.", dungvi: "Đây là chỗ ở của dân du mục." }, "making pottery": { dung: "He is making pottery.", dungvi: "Bác ấy đang làm gốm." }, "in a hurry": { dung: "He is in a hurry.", dungvi: "Bạn ấy đang vội." }, igloo: { dung: "This is an igloo.", dungvi: "Đây là lều tuyết." } });

  U(7, `
# vande | Vấn đề môi trường
plastic rubbish | /ˌplæstɪk ˈrʌbɪʃ/ | rác nhựa | 0 | racnhua | *There is a lot of {plastic rubbish} in the ocean. | Có rất nhiều rác nhựa trong đại dương. | coral, oxygen
carbon dioxide | /ˌkɑːbən daɪˈɒksaɪd/ | khí CO₂ | 0 | khico2 | *Factories release {carbon dioxide} into the air. | Nhà máy thải khí CO₂ ra không khí. | coral, green products
toxic waste | /ˌtɒksɪk ˈweɪst/ | chất thải độc hại | 0 | chatdoc | *{Toxic waste} is dangerous. Don't touch it! | Chất thải độc hại rất nguy hiểm. Đừng chạm vào! | Coral, Oxygen
cut down trees | /ˌkʌt daʊn ˈtriːz/ | chặt cây | - | chatcay | *If we {cut down trees}, animals lose their homes. | Nếu ta chặt cây, động vật sẽ mất chỗ ở. | save water, plant trees
polar ice | /ˌpəʊlər ˈaɪs/ | băng ở hai cực | 0 | bangtan | *{Polar ice} is melting because the Earth is getting hotter. | Băng ở cực đang tan vì Trái Đất nóng lên. | Coral, Toxic waste
# tunhien | Thiên nhiên cần bảo vệ
endangered species | /ɪnˌdeɪndʒəd ˈspiːʃiːz/ | loài có nguy cơ tuyệt chủng | s | dongvatnguycap | *Rhinos and tigers are {endangered species}. | Tê giác và hổ là loài có nguy cơ tuyệt chủng. | green products, plastic bags
coral | /ˈkɒrəl/ | san hô | 0 | sanho-bien | *Small fish live among the {coral}. | Cá nhỏ sống giữa san hô. | carbon dioxide, toxic waste
dugong | /ˈduːɡɒŋ/ | bò biển | a | bobiendugong | *A {dugong} is a large sea animal that eats grass. | Bò biển là động vật biển lớn, ăn cỏ. | coral, tiger
# viec | Việc nên làm
pick up rubbish | /ˌpɪk ʌp ˈrʌbɪʃ/ | nhặt rác | - | nhatrac | *We {pick up rubbish} on the beach. | Chúng tớ nhặt rác trên bãi biển. | cut down trees, turn off the lights
plant trees | /ˌplɑːnt ˈtriːz/ | trồng cây | - | trongcay | *We {plant trees} to make the air cleaner. | Chúng tớ trồng cây để không khí sạch hơn. | cut down trees, use plastic bags
save water | /ˌseɪv ˈwɔːtə/ | tiết kiệm nước | - | tatvoi | *Turn off the tap to {save water}. | Khóa vòi để tiết kiệm nước. | plant trees, cut down trees
turn off the lights | /ˌtɜːn ɒf ðə ˈlaɪts/ | tắt đèn | - | tatden | *{Turn off the lights} before you leave the room. | Tắt đèn trước khi ra khỏi phòng. | Plant trees, Save water
green products | /ˌɡriːn ˈprɒdʌkts/ | sản phẩm xanh | s | spxanh | *Buy {green products} like cloth bags. | Hãy mua sản phẩm xanh như túi vải. | endangered species, carbon dioxide
protect the Earth | /prəˌtekt ði ˈɜːθ/ | bảo vệ Trái Đất | - | baoton | *We only have one planet, so let's {protect the Earth}. | Ta chỉ có một hành tinh, hãy bảo vệ Trái Đất. | cut down trees, release carbon dioxide
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The forest is the {habitat} of many animals. | Rừng là môi trường sống của nhiều loài vật. | footprint, substance | habitat = môi trường sống
Don't use {single-use} products like plastic straws. | Đừng dùng đồ dùng một lần như ống hút nhựa. | reusable, endangered | single-use = dùng một lần
We need {oxygen} to breathe. | Ta cần ô-xi để thở. | habitat, extinction | oxygen = khí ô-xi
Riding a bike helps reduce your carbon {footprint}. | Đi xe đạp giúp giảm lượng khí thải các-bon của bạn. | habitat, species | carbon footprint = dấu chân các-bon, lượng khí thải
Many animals are in danger of {extinction}. | Nhiều loài vật có nguy cơ tuyệt chủng. | oxygen, protection | extinction = sự tuyệt chủng
Many students {participate} in Earth Day activities. | Nhiều học sinh tham gia hoạt động Ngày Trái Đất. | release, protect | participate in = tham gia
A pond is a small {ecosystem} with plants and animals. | Cái ao là một hệ sinh thái nhỏ có cây và con vật. | footprint, extinction | ecosystem = hệ sinh thái
# Mệnh đề thời gian | when, while, before, after, until, till, as soon as
Turn off the TV {before} you go to bed. | Tắt ti vi trước khi đi ngủ. | after, until
I wash my hands {after} I pick up rubbish. | Tớ rửa tay sau khi nhặt rác. | before, until
Wait here {until} the bus stops. | Chờ ở đây đến khi xe buýt dừng. | so, but
I'll call you {as soon as} I arrive. | Tớ sẽ gọi ngay khi tớ đến. | until, while
{While} I was walking, I saw a turtle. | Trong lúc đi dạo, tớ thấy một con rùa. | Until, Before
{When} I was a child, the river was clean. | Khi tớ còn nhỏ, dòng sông rất sạch. | Until, Before
# Thì trong mệnh đề thời gian | Nói về tương lai: mệnh đề thời gian dùng hiện tại đơn, không dùng will
We will start the clean-up when everyone {comes}. | Ta sẽ bắt đầu dọn khi mọi người đến. | will come, came
I'll stay here until the rain {stops}. | Tớ sẽ ở đây đến khi mưa tạnh. | will stop, stopped
After we {finish} the lesson, we will plant trees. | Sau khi học xong, chúng tớ sẽ trồng cây. | will finish, finished
As soon as she {gets} home, she will water the plants. | Ngay khi về nhà, bạn ấy sẽ tưới cây. | will get, get
I was reading while my sister {was sleeping}. | Tớ đọc sách trong khi em gái đang ngủ. | sleeps, is sleeping`,
    Object.assign(cau("The picture says: We |Hình nói: Chúng ta |pick up rubbish=nhặt rác|plant trees=trồng cây|save water=tiết kiệm nước|turn off the lights=tắt đèn|protect the Earth=bảo vệ Trái Đất"), { "cut down trees": { dung: "Here people cut down trees.", dungvi: "Ở đây người ta chặt cây." } }));

  U(8, `
# noimua | Nơi mua sắm
convenience store | /kənˈviːniəns stɔː/ | cửa hàng tiện lợi | a | cuahangtl | *This {convenience store} is open 24 hours a day. | Cửa hàng tiện lợi này mở cửa 24 giờ. | price tag, customer
supermarket | /ˈsuːpəmɑːkɪt/ | siêu thị | a | supermarket | *We buy food for the week at the {supermarket}. | Chúng tớ mua đồ ăn cho cả tuần ở siêu thị. | price tag, discount
farmers' market | /ˌfɑːməz ˈmɑːkɪt/ | chợ nông sản | a | chonongdan | *Farmers sell their own vegetables at the {farmers' market}. | Nông dân bán rau nhà trồng ở chợ nông sản. | shopping mall, price tag
open-air market | /ˌəʊpən eə ˈmɑːkɪt/ | chợ ngoài trời | - | chovungcao | *Bac Ha is an {open-air market} in the mountains. | Bắc Hà là chợ ngoài trời ở vùng núi. | shopping mall, online shop
shopping mall | /ˈʃɒpɪŋ mɔːl/ | trung tâm mua sắm | a | shoppingcentre | *There are shops, a cinema and cafes in the {shopping mall}. | Trung tâm mua sắm có cửa hàng, rạp phim và quán cà phê. | price tag, trolley
online shopping | /ˌɒnlaɪn ˈʃɒpɪŋ/ | mua sắm trực tuyến | 0 | muaonline | *With {online shopping}, you don't have to leave home. | Mua sắm trực tuyến thì không cần ra khỏi nhà. | price tags, open-air markets
# trongcuahang | Trong cửa hàng
goods | /ɡʊdz/ | hàng hóa | s | kehang | *The {goods} are on the shelves. | Hàng hóa ở trên kệ. | customers, discounts
trolley | /ˈtrɒli/ | xe đẩy hàng | a | xedayhang | *Put your things in the {trolley}. | Để đồ của bạn vào xe đẩy. | price tag, discount
price tag | /ˈpraɪs tæɡ/ | nhãn giá | a | thegia | *Look at the {price tag} to know how much it is. | Nhìn nhãn giá để biết món đó bao nhiêu tiền. | trolley, customer
discount | /ˈdɪskaʊnt/ | sự giảm giá | a | giamgia | *Today there is a 50% {discount} on shoes. | Hôm nay giày được giảm giá 50%. | customer, trolley
advertisement | /ədˈvɜːtɪsmənt/ | quảng cáo | - | quangcao | *I saw an {advertisement} for new shoes on the street. | Tớ thấy quảng cáo giày mới trên phố. | trolley, customer
customer | /ˈkʌstəmə/ | khách hàng | a | khachhang | *The {customer} is paying for his things. | Vị khách đang trả tiền. | price tag, trolley
shopaholic | /ˌʃɒpəˈhɒlɪk/ | người nghiện mua sắm | a | nghienmuasam | *She buys things every day. She's a {shopaholic}! | Ngày nào cô ấy cũng mua đồ. Đúng là người nghiện mua sắm! | trolley, discount
home-made food | /ˌhəʊm ˈmeɪd fuːd/ | đồ ăn tự làm | 0 | nhalam | *My grandma sells {home-made food} like jam and pies. | Bà tớ bán đồ ăn tự làm như mứt và bánh nướng. | price tags, trolleys
`, `
# Từ hay dùng | Từ không vẽ được thành hình
These shoes are on {sale}. They are cheaper today. | Đôi giày này đang giảm giá, hôm nay rẻ hơn. | range, bargain | on sale = đang giảm giá
Only 50,000 dong for this bag? What a {bargain}! | Cái túi này chỉ 50.000 đồng? Hời quá! | complaint, customer | bargain = món hời
The shop has a wide {range} of products. | Cửa hàng có nhiều loại sản phẩm. | sale, complaint | a wide range of = nhiều loại
She made a {complaint} because the milk was old. | Cô ấy phàn nàn vì sữa để quá lâu. | bargain, range | make a complaint = phàn nàn, khiếu nại
I'm just {browsing}. I don't want to buy anything. | Tôi chỉ xem thôi, không định mua gì. | complaining, paying | browse = xem hàng
These vegetables are {home-grown}. We grow them ourselves. | Rau này là rau nhà trồng. | on sale, expensive | home-grown = tự trồng
You need Internet {access} to shop online. | Cần có mạng để mua sắm trực tuyến. | sale, bargain | Internet access = truy cập Internet
# Trạng từ tần suất | always, usually, often, sometimes, rarely, never: đứng trước động từ thường, sau be
We {often go} to the supermarket on Sundays. | Chủ nhật chúng tớ hay đi siêu thị. | go often to, often goes
She {is never} late for work. | Cô ấy không bao giờ đi làm muộn. | never is, is ever
I {rarely} buy clothes online. I like trying them on. | Tớ hiếm khi mua quần áo trên mạng. Tớ thích mặc thử. | always, usually
How {often} do you go shopping? | Bạn đi mua sắm bao lâu một lần? | much, far
He {doesn't usually} eat out. | Bạn ấy không thường ăn ngoài. | usually not, isn't usually
# Hiện tại đơn cho lịch trình | Giờ mở cửa, giờ tàu xe, lịch cố định trong tương lai: dùng hiện tại đơn
The shop {opens} at 8 a.m. tomorrow. | Ngày mai cửa hàng mở lúc 8 giờ. | open, opening
The bus to the mall {leaves} at 9:15. | Xe buýt đến trung tâm mua sắm rời bến lúc 9 giờ 15. | leave, leaving
What time {does} the market close on Saturday? | Thứ Bảy chợ đóng cửa lúc mấy giờ? | do, is
The sale {starts} next Monday. | Đợt giảm giá bắt đầu vào thứ Hai tới. | start, starting
The film {doesn't start} until 7 p.m. | Đến 7 giờ tối phim mới chiếu. | don't start, not starts
The trains {run} every ten minutes. | Cứ mười phút có một chuyến tàu. | runs, running`,
    { "open-air market": { dung: "This is an open-air market.", dungvi: "Đây là chợ ngoài trời." }, advertisement: { dung: "This is an advertisement.", dungvi: "Đây là một quảng cáo." } });

  U(9, `
# thientai | Các loại thiên tai
storm | /stɔːm/ | cơn bão | a | bao-to | *The {storm} brought strong winds and heavy rain. | Cơn bão mang theo gió mạnh và mưa to. | drought, landslide
flood | /flʌd/ | lũ lụt | a | ngaplut | *After the {flood}, there was water in every house. | Sau trận lũ, nhà nào cũng có nước. | drought, tornado
tornado | /tɔːˈneɪdəʊ/ | lốc xoáy | a | vongloc | *A {tornado} is a strong wind that turns very fast. | Lốc xoáy là luồng gió mạnh xoáy rất nhanh. | landslide, flood
tsunami | /tsuːˈnɑːmi/ | sóng thần | a | songthan2 | *A {tsunami} is a very big wave from the sea. | Sóng thần là con sóng rất lớn từ biển. | drought, landslide
earthquake | /ˈɜːθkweɪk/ | động đất | - | dongdat | *The ground shook during the {earthquake}. | Mặt đất rung chuyển khi có động đất. | drought, flood
landslide | /ˈlændslaɪd/ | sạt lở đất | a | satlo | *Rocks and mud came down the hill in a {landslide}. | Đất đá trôi xuống đồi trong trận sạt lở. | drought, tornado
volcanic eruption | /vɒlˌkænɪk ɪˈrʌpʃn/ | núi lửa phun trào | a | nuiluaphun | *Hot rock and smoke came out in the {volcanic eruption}. | Đá nóng và khói tuôn ra khi núi lửa phun trào. | landslide, flood
drought | /draʊt/ | hạn hán | a | hanhan | *It didn't rain for months. The {drought} killed the crops. | Mấy tháng liền không mưa. Hạn hán làm cây trồng chết. | flood, tsunami
forest fire | /ˈfɒrɪst ˌfaɪə/ | cháy rừng | a | chayrung | *The {forest fire} burned thousands of trees. | Vụ cháy rừng thiêu rụi hàng nghìn cây. | flood, landslide
# cuutro | Ứng phó thiên tai
emergency kit | /ɪˈmɜːdʒənsi kɪt/ | bộ dụng cụ khẩn cấp | - | bodungcu | *Put a torch and water in your {emergency kit}. | Hãy để đèn pin và nước trong bộ dụng cụ khẩn cấp. | victim, forest fire
rescue worker | /ˈreskjuː ˌwɜːkə/ | nhân viên cứu hộ | a | cuuho | *The {rescue worker} took the boy to a safe place. | Nhân viên cứu hộ đưa cậu bé đến nơi an toàn. | emergency kit, drought
victim | /ˈvɪktɪm/ | nạn nhân | a | nhanan | *The {victim} lost his house in the disaster. | Nạn nhân mất nhà trong thảm họa. | emergency kit, drought
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Floods and storms are natural {disasters}. | Lũ lụt và bão là thảm họa thiên nhiên. | victims, warnings | disaster = thảm họa
The storm {destroyed} many houses. | Cơn bão phá hủy nhiều ngôi nhà. | predicted, warned | destroy = phá hủy
Scientists can't {predict} earthquakes well. | Các nhà khoa học chưa dự đoán tốt được động đất. | destroy, damage | predict = dự đoán
The TV {warned} people about the storm. | Ti vi cảnh báo mọi người về cơn bão. | damaged, destroyed | warn = cảnh báo
The {authorities} told people to leave the area. | Chính quyền yêu cầu người dân rời khỏi khu vực. | properties, disasters | authority = chính quyền
We lost our house and all our {property}. | Chúng tôi mất nhà và toàn bộ tài sản. | victim, warning | property = tài sản
The earthquake measured 6.2 on the {Richter} scale. | Trận động đất mạnh 6,2 độ Rích-te. | Fahrenheit, Celsius | Richter scale = thang độ Rích-te
Everything began to {shake} during the earthquake. | Mọi thứ bắt đầu rung lắc khi động đất. | predict, warn | shake = rung lắc
# Thì quá khứ tiếp diễn | was / were + động từ thêm ing: việc đang xảy ra tại một lúc trong quá khứ
At 9 p.m. yesterday, we {were watching} the news. | 9 giờ tối qua chúng tớ đang xem thời sự. | watch, was watching
She {was cooking} when the earthquake started. | Cô ấy đang nấu ăn thì động đất xảy ra. | is cooking, were cooking
{Were} you sleeping when the storm came? | Bạn có đang ngủ khi bão đến không? | Was, Did
What {were} they doing at 5 p.m. yesterday? | 5 giờ chiều qua họ đang làm gì? | was, did
It {wasn't raining} when I left home. | Lúc tớ ra khỏi nhà trời không mưa. | didn't raining, weren't raining
The children were playing while their parents {were working}. | Bọn trẻ chơi trong khi bố mẹ đang làm việc. | work, was working
# When, while | việc đang xảy ra: quá khứ tiếp diễn; việc xen vào: quá khứ đơn
I was having a bath when the lights {went} out. | Tớ đang tắm thì mất điện. | go, were going
{While} they were running, a tree fell down. | Trong lúc họ đang chạy, một cái cây đổ xuống. | Until, So
When the flood came, people {were sleeping}. | Khi lũ đến, mọi người đang ngủ. | sleep, are sleeping
The rescue workers {found} the boy while they were searching. | Đội cứu hộ tìm thấy cậu bé khi đang tìm kiếm. | find, finding`,
    { earthquake: { dung: "This is an earthquake.", dungvi: "Đây là trận động đất." }, "emergency kit": { dung: "This is an emergency kit.", dungvi: "Đây là bộ dụng cụ khẩn cấp." } });

  U(10, `
# thietbi | Thiết bị
smartphone | /ˈsmɑːtfəʊn/ | điện thoại thông minh | a | dienthoaimoi | *A {smartphone} can take photos and make calls. | Điện thoại thông minh chụp ảnh và gọi điện được. | webcam, carrier pigeon
tablet | /ˈtæblət/ | máy tính bảng | a | maybang | *A {tablet} is bigger than a phone, but smaller than a laptop. | Máy tính bảng to hơn điện thoại nhưng nhỏ hơn máy tính xách tay. | webcam, smartwatch
webcam | /ˈwebkæm/ | camera máy tính | a | web-cam | *Turn on your {webcam} so we can see you. | Bật camera lên để chúng tớ nhìn thấy bạn nhé. | carrier pigeon, emoji
smartwatch | /ˈsmɑːtwɒtʃ/ | đồng hồ thông minh | a | donghothongminh | *His {smartwatch} counts his steps. | Đồng hồ thông minh đếm số bước chân của bạn ấy. | webcam, carrier pigeon
translation machine | /trænzˈleɪʃn məˌʃiːn/ | máy phiên dịch | a | maydich | *A {translation machine} changes English into Vietnamese. | Máy phiên dịch chuyển tiếng Anh sang tiếng Việt. | carrier pigeon, smartwatch
hologram | /ˈhɒləɡræm/ | hình ảnh ba chiều | a | anh3d | *A {hologram} of the teacher will appear in the classroom. | Hình ba chiều của cô giáo sẽ hiện ra trong lớp. | carrier pigeon, webcam
# lienlac | Liên lạc
video conference | /ˈvɪdiəʊ ˌkɒnfərəns/ | họp trực tuyến có hình | a | hopvideo | *Ten people joined the {video conference} from home. | Mười người dự họp trực tuyến từ nhà. | carrier pigeon, smartwatch
social network | /ˌsəʊʃl ˈnetwɜːk/ | mạng xã hội | a | mxh | *She shares photos on a {social network}. | Bạn ấy chia sẻ ảnh trên mạng xã hội. | carrier pigeon, webcam
voice message | /ˈvɔɪs ˌmesɪdʒ/ | tin nhắn thoại | a | tinthoai | *I'm driving. Send me a {voice message}. | Tớ đang lái xe. Gửi tin nhắn thoại cho tớ nhé. | carrier pigeon, webcam
Internet connection | /ˈɪntənet kəˌnekʃn/ | kết nối Internet | - | ketnoimang | *The video stops again and again. The {Internet connection} is slow. | Video cứ dừng mãi. Kết nối mạng chậm quá. | carrier pigeon, smartwatch
emojis | /ɪˈməʊdʒiz/ | biểu tượng cảm xúc | s | bieutuongcx | *I use {emojis} to show my feelings in messages. | Tớ dùng biểu tượng cảm xúc để thể hiện cảm xúc trong tin nhắn. | webcams, carrier pigeons
telepathy | /təˈlepəθi/ | thần giao cách cảm | - | thangiaocachcam | *With {telepathy}, people can share thoughts without words. | Nhờ thần giao cách cảm, người ta chia sẻ ý nghĩ không cần lời. | smartwatches, webcams
carrier pigeon | /ˈkæriə ˌpɪdʒɪn/ | bồ câu đưa thư | a | bocauthu | *Long ago, a {carrier pigeon} took letters to people. | Ngày xưa, bồ câu đưa thư mang thư đến cho mọi người. | smartphone, webcam
charge | /tʃɑːdʒ/ | sạc pin | - | sacpin | *My phone is dying. I need to {charge} it. | Điện thoại tớ sắp hết pin, phải sạc thôi. | zoom, text
zoom in | /ˌzuːm ˈɪn/ | phóng to | - | phongto | *The words are too small. {Zoom in}, please. | Chữ nhỏ quá. Phóng to lên nhé. | Charge, Log out
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Messages reach people {instantly}, in one second. | Tin nhắn đến ngay lập tức, chỉ một giây. | slowly, live | instantly = ngay lập tức
We watched the football match {live} on TV. | Chúng tớ xem trận bóng trực tiếp trên ti vi. | advanced, thought | live = trực tiếp
The language {barrier} makes it hard to talk to foreigners. | Rào cản ngôn ngữ khiến khó nói chuyện với người nước ngoài. | thought, account | language barrier = rào cản ngôn ngữ
We will have more {advanced} technology in 2050. | Năm 2050 ta sẽ có công nghệ tiên tiến hơn. | old, private | advanced = tiên tiến
Don't share your {private} information online. | Đừng chia sẻ thông tin riêng tư trên mạng. | advanced, live | private = riêng tư
# Giới từ chỉ nơi chốn | in: trong, thành phố; on: trên bề mặt, trên mạng, tầng; at: tại một điểm
I met her {at} the bus stop. | Tớ gặp bạn ấy ở trạm xe buýt. | on, of
The tablet is {on} the desk. | Máy tính bảng ở trên bàn học. | in, at
There are twenty computers {in} this room. | Trong phòng này có hai mươi máy tính. | on, at
You can find the video {on} the Internet. | Bạn có thể tìm video đó trên mạng. | in, at
# Giới từ chỉ thời gian | at + giờ; on + thứ, ngày; in + tháng, năm, buổi; for + khoảng thời gian; by + hạn chót
The video call starts {at} 8 p.m. | Cuộc gọi bắt đầu lúc 8 giờ tối. | in, on
We have an online meeting {on} Friday. | Thứ Sáu chúng tớ họp trực tuyến. | in, at
People will use holograms {in} 2040. | Năm 2040 người ta sẽ dùng hình ba chiều. | on, at
We talked {for} two hours. | Chúng tớ nói chuyện suốt hai tiếng. | at, since
# Đại từ sở hữu | mine, yours, his, hers, ours, theirs: không có danh từ theo sau
This tablet isn't mine. It's {hers}. | Máy tính bảng này không phải của tớ. Nó là của bạn ấy. | her, she
My phone is old. {Yours} is new. | Điện thoại của tớ cũ. Của bạn thì mới. | Your, You
Their webcam works, but {ours} doesn't. | Camera của họ chạy, còn của chúng tớ thì không. | our, us
Is this smartwatch {his} or yours? | Đồng hồ này của bạn ấy hay của bạn? | him, he
He is a friend of {mine}. | Bạn ấy là một người bạn của tớ. | my, me`,
    { "Internet connection": { dung: "This is an Internet connection.", dungvi: "Đây là kết nối Internet." }, telepathy: { dung: "They are using telepathy.", dungvi: "Họ đang dùng thần giao cách cảm." }, charge: { dung: "You charge a phone like this.", dungvi: "Sạc điện thoại như thế này." }, "zoom in": { dung: "You zoom in like this.", dungvi: "Phóng to như thế này." } });

  U(11, `
# khoahoc | Khoa học
experiment | /ɪkˈsperɪmənt/ | thí nghiệm | - | lamthinghiem | *We did an {experiment} in the science lesson. | Chúng tớ làm thí nghiệm trong giờ Khoa học. | screen, app
inventor | /ɪnˈventə/ | nhà phát minh | - | nhaphatminh | *Thomas Edison was a famous {inventor}. | Thomas Edison là nhà phát minh nổi tiếng. | contact lens, platform
vaccine | /ˈvæksiːn/ | vắc-xin | a | vacxin | *A {vaccine} protects you from a disease. | Vắc-xin bảo vệ bạn khỏi bệnh. | screen, robot teacher
microscope | /ˈmaɪkrəskəʊp/ | kính hiển vi | a | kinhhienvi | *Scientists use a {microscope} to see very small things. | Nhà khoa học dùng kính hiển vi để xem vật rất nhỏ. | contact lens, vaccine
robot teacher | /ˈrəʊbɒt ˌtiːtʃə/ | giáo viên rô-bốt | a | robotgv | *The {robot teacher} never gets tired of answering questions. | Giáo viên rô-bốt trả lời câu hỏi mãi không mệt. | vaccine, contact lens
# congnghe | Công nghệ
fingerprint scanner | /ˈfɪŋɡəprɪnt ˌskænə/ | máy quét vân tay | a | quetvantay | *Put your finger on the {fingerprint scanner} to open the door. | Đặt ngón tay lên máy quét vân tay để mở cửa. | contact lens, vaccine
face recognition | /ˈfeɪs ˌrekəɡˌnɪʃn/ | nhận diện khuôn mặt | 0 | nhankhuonmat | *{Face recognition} checks who you are by your eyes, nose and mouth. | Nhận diện khuôn mặt biết bạn là ai nhờ mắt, mũi, miệng. | Vaccine, Robot teacher
eye tracking | /ˈaɪ ˌtrækɪŋ/ | theo dõi chuyển động mắt | - | theodoimat | *{Eye tracking} knows where you are looking. | Công nghệ theo dõi mắt biết bạn đang nhìn đâu. | Fingerprint, Vaccine
contact lens | /ˈkɒntækt lenz/ | kính áp tròng | a | kinhaptrong | *She wears a {contact lens} in each eye, not glasses. | Cô ấy đeo kính áp tròng ở mỗi mắt, không đeo kính gọng. | fingerprint scanner, microscope
screen | /skriːn/ | màn hình | a | manhinh | *Don't look at the {screen} for too long. | Đừng nhìn màn hình quá lâu. | vaccine, experiment
apps | /æps/ | ứng dụng | s | ungdung | *I use some {apps} on my phone to learn English. | Tớ dùng vài ứng dụng trên điện thoại để học tiếng Anh. | vaccines, inventors
breakout rooms | /ˈbreɪkaʊt ruːmz/ | phòng thảo luận nhóm trực tuyến | s | nhomnho | *In online lessons, we work in groups in {breakout rooms}. | Khi học trực tuyến, chúng tớ làm nhóm trong phòng thảo luận. | contact lenses, vaccines
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Alexander Bell {invented} the telephone. | Alexander Bell phát minh ra điện thoại. | discovered, checked | invent = phát minh (tạo ra cái mới)
Scientists {discovered} a new planet last year. | Năm ngoái các nhà khoa học phát hiện một hành tinh mới. | invented, developed | discover = phát hiện (cái đã có sẵn)
The computer is a great {invention}. | Máy tính là một phát minh vĩ đại. | inventor, invent | invention = phát minh (danh từ)
We need a {solution} to this problem. | Ta cần giải pháp cho vấn đề này. | screen, epidemic | solution = giải pháp
Many people got ill during the {epidemic}. | Nhiều người bị bệnh trong đợt dịch. | platform, solution | epidemic = dịch bệnh
This is a popular {platform} for online lessons. | Đây là nền tảng học trực tuyến phổ biến. | epidemic, fingerprint | platform = nền tảng
The {attendance} check shows who is in class today. | Điểm danh cho biết hôm nay ai có mặt. | invention, solution | attendance = sự có mặt
# Câu tường thuật: lùi thì | say, tell ở quá khứ: am/is → was, are → were, do → did, will → would, can → could
She said that she {was} tired. | Bạn ấy nói bạn ấy mệt. | is, be
He said that robots {would} teach us one day. | Ông ấy nói một ngày nào đó rô-bốt sẽ dạy ta. | will, can
Lan said that she {could} fix the computer. | Lan nói bạn ấy sửa được máy tính. | can, cans
They said that they {were doing} an experiment. | Họ nói họ đang làm thí nghiệm. | are doing, was doing
Tom said that he {liked} science. | Tom nói bạn ấy thích môn Khoa học. | likes, like
# Câu tường thuật: đổi ngôi | I → he, she; we → they; my → his, her; you → người nghe
"I love my robot," Mai said. → Mai said that {she} loved her robot. | Mai nói bạn ấy yêu con rô-bốt của mình. | I, you
"We use apps," they said. → They said that {they} used apps. | Họ nói họ dùng ứng dụng. | we, you
# Câu tường thuật: đổi thời gian | today → that day; tomorrow → the next day; yesterday → the day before; now → then
"I will call you tomorrow," he said. → He said he would call me {the next day}. | Anh ấy nói hôm sau sẽ gọi cho tớ. | yesterday, the day before
"I'm busy today," she said. → She said she was busy {that day}. | Cô ấy nói hôm đó cô ấy bận. | the next day, tomorrow
# Say hay tell? | say + (that); tell + người + (that)
He {told} me that the test was easy. | Bạn ấy bảo tớ bài kiểm tra dễ. | said, says
She {said} that the app was free. | Bạn ấy nói ứng dụng đó miễn phí. | told, tells`,
    { experiment: { dung: "He is doing an experiment.", dungvi: "Bạn ấy đang làm thí nghiệm." }, inventor: { dung: "This man is an inventor.", dungvi: "Người này là nhà phát minh." }, "eye tracking": { dung: "This is eye tracking.", dungvi: "Đây là công nghệ theo dõi mắt." } });

  U(12, `
# hanhtinh | Các hành tinh
Mercury | /ˈmɜːkjəri/ | Sao Thủy | - | saothuy | *{Mercury} is the smallest planet and the closest to the Sun. | Sao Thủy là hành tinh nhỏ nhất và gần Mặt Trời nhất. | Saturn, Neptune
Venus | /ˈviːnəs/ | Sao Kim | - | saokim | *{Venus} is the hottest planet, the second from the Sun. | Sao Kim là hành tinh nóng nhất, thứ hai tính từ Mặt Trời. | Neptune, Saturn
Earth | /ɜːθ/ | Trái Đất | - | trai-dat | *We live on {Earth}. | Chúng ta sống trên Trái Đất. | Mars, Saturn
Mars | /mɑːz/ | Sao Hỏa | - | saohoa | *{Mars} is called the Red Planet. | Sao Hỏa được gọi là hành tinh đỏ. | Neptune, Uranus
Jupiter | /ˈdʒuːpɪtə/ | Sao Mộc | - | saomoc | *{Jupiter} is the biggest planet. | Sao Mộc là hành tinh lớn nhất. | Mercury, Neptune
Saturn | /ˈsætən/ | Sao Thổ | - | sao-tho | *{Saturn} is famous for its big, bright rings. | Sao Thổ nổi tiếng với vành đai lớn và sáng. | Mercury, Mars
Uranus | /ˈjʊərənəs/ | Sao Thiên Vương | - | saothienvuong | *{Uranus} is the seventh planet from the Sun. | Sao Thiên Vương là hành tinh thứ bảy tính từ Mặt Trời. | Mercury, Mars
Neptune | /ˈneptjuːn/ | Sao Hải Vương | - | saohaivuong | *{Neptune} is the farthest planet from the Sun. | Sao Hải Vương là hành tinh xa Mặt Trời nhất. | Mercury, Mars
# khongian | Khám phá không gian
galaxy | /ˈɡæləksi/ | thiên hà | a | dai-ngan-ha | *There are billions of stars in our {galaxy}. | Có hàng tỉ ngôi sao trong thiên hà của ta. | telescope, crater
crater | /ˈkreɪtə/ | hố, miệng hố (thiên thạch) | a | mieng-ho | *A big rock hit the Moon and made this {crater}. | Một tảng đá lớn đâm vào Mặt Trăng tạo ra cái hố này. | telescope, rocket
rocket | /ˈrɒkɪt/ | tên lửa | a | phongtenlua | *The {rocket} flew into space with three people. | Tên lửa bay vào không gian cùng ba người. | telescope, crater
telescope | /ˈtelɪskəʊp/ | kính thiên văn | a | kinhthvan | *Look at the stars through a {telescope}. | Hãy ngắm sao qua kính thiên văn. | rocket, crater
astronaut | /ˈæstrənɔːt/ | phi hành gia | - | phihanhgia | *The {astronaut} is wearing a white space suit. | Phi hành gia mặc bộ đồ du hành màu trắng. | telescope, galaxy
alien | /ˈeɪliən/ | người ngoài hành tinh | - | nguoingoaiht | *In the film, an {alien} came from another planet. | Trong phim, người ngoài hành tinh đến từ hành tinh khác. | telescope, crater
UFO | /ˌjuː ef ˈəʊ/ | vật thể bay không xác định | a | ufo | *He saw a strange light in the sky. Was it a {UFO}? | Bạn ấy thấy ánh sáng lạ trên trời. Có phải UFO không? | crater, telescope
gravity | /ˈɡrævəti/ | trọng lực, lực hút | - | trongluc | *Apples fall down because of {gravity}. | Táo rơi xuống là do trọng lực. | galaxies, aliens
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Is Mars {habitable}? Can people live there? | Sao Hỏa có ở được không? Người ta sống ở đó được chứ? | advanced, closest | habitable = có thể sống được
Scientists found {traces} of water on Mars. | Nhà khoa học tìm thấy dấu vết của nước trên Sao Hỏa. | telescopes, rockets | trace = dấu vết
There is a {possibility} of life on other planets. | Có khả năng có sự sống trên các hành tinh khác. | commander, crater | possibility = khả năng
Strange {creatures} live at the bottom of the sea. | Những sinh vật lạ sống dưới đáy biển. | craters, possibilities | creature = sinh vật
The {commander} leads the space team. | Chỉ huy dẫn dắt đội du hành vũ trụ. | creature, crater | commander = người chỉ huy
The new results are {promising}. We are hopeful. | Kết quả mới đầy triển vọng. Chúng tôi rất hi vọng. | habitable, empty | promising = đầy triển vọng
# Câu hỏi tường thuật Yes / No | asked + (người) + if / whether + chủ ngữ + động từ lùi thì
He asked me {if} there was life on Mars. | Bạn ấy hỏi tớ có sự sống trên Sao Hỏa không. | that, what
She asked {whether} aliens could speak. | Bạn ấy hỏi người ngoài hành tinh có biết nói không. | that, do
"Do you like space films?" → She asked if I {liked} space films. | Bạn ấy hỏi tớ có thích phim không gian không. | like, did like
"Is Venus hot?" → He asked if {Venus was} hot. | Bạn ấy hỏi Sao Kim có nóng không. | was Venus, is Venus | Câu tường thuật: chủ ngữ đứng trước động từ.
# Câu hỏi tường thuật có từ để hỏi | asked + (người) + từ để hỏi + chủ ngữ + động từ lùi thì; không đảo ngữ, không dùng do, does, did
"Where do aliens live?" → He asked where aliens {lived}. | Bạn ấy hỏi người ngoài hành tinh sống ở đâu. | live did, did live
"What is a crater?" → I asked what {a crater was}. | Tớ hỏi crater là gì. | was a crater, is a crater
They asked how far {Mars was} from Earth. | Họ hỏi Sao Hỏa cách Trái Đất bao xa. | was Mars, is Mars
She asked me why I {wanted} to be an astronaut. | Bạn ấy hỏi vì sao tớ muốn làm phi hành gia. | want, did want
The teacher asked {who} was the first man on the Moon. | Cô giáo hỏi ai là người đầu tiên lên Mặt Trăng. | if, that
"When will the rocket leave?" → He asked when the rocket {would} leave. | Anh ấy hỏi khi nào tên lửa rời đi. | will, did
# Ask, say, tell | ask + (người) + câu hỏi; say, tell dùng cho câu kể
He {asked} me what gravity was. | Bạn ấy hỏi tớ trọng lực là gì. | said, spoke`,
    Object.assign(cau("This planet is |Hành tinh này là |Mercury=Sao Thủy|Venus=Sao Kim|Earth=Trái Đất|Mars=Sao Hỏa|Jupiter=Sao Mộc|Saturn=Sao Thổ|Uranus=Sao Thiên Vương|Neptune=Sao Hải Vương"), { astronaut: { dung: "This is an astronaut.", dungvi: "Đây là phi hành gia." }, alien: { dung: "This is an alien.", dungvi: "Đây là người ngoài hành tinh." }, gravity: { dung: "The apple falls because of gravity.", dungvi: "Quả táo rơi vì trọng lực." } }));

  boUnit("tieng-anh-8", { so: 10, xepMax: 10, be: true, on: 3 });
})();

/* Nội dung Tiếng Anh 9, Unit 1–12 (cách ghi ở ../starters/bai.js). Tên unit, từ và phần ngữ pháp theo sách, câu do Rùa 3C tự viết.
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
  var LAN = [["craft village", "handicrafts", "pottery", "making conical hats"], ["police officer", "firefighter", "electrician", "garbage collector"], ["suburb", "tourist attraction"], ["concrete jungle", "skyscraper", "construction site"], ["traffic jam", "rush hour"], ["public transport", "traffic jam", "metro"], ["litter", "air pollution"],
    ["stressed out", "depressed"], ["fast food", "well-balanced diet"], ["getting enough sleep", "doing yoga"], ["communal house", "temple", "castle"], ["monument", "pyramids"], ["fish and chips", "takeaway food"],
    ["snorkelling", "coral reef", "exploring the seabed"], ["riding a jeep", "climbing a mountain", "eco-tour"], ["putting up a tent", "eco-tour"], ["nuclear family", "extended family"], ["taking notes", "privacy"],
    ["mountain peak", "volcano", "mountain hiking"], ["canyon", "desert"], ["rainforest", "island", "limestone islands"], ["brochure", "itinerary"], ["homestay", "hotel"], ["plane ticket", "passport"], ["bilingual", "exchange students", "translate"], ["borrowed words", "translate", "dictionary"], ["immigrants", "exchange students"], ["copy", "exchange students"], ["fluent", "pronunciation"],
    ["Solar System", "orbit", "outer space", "Earth"], ["food chain", "flora and fauna", "grassland"], ["pesticides", "fertilizer"], ["touchscreen", "e-reader", "portable music player"], ["wireless earphones", "portable music player"], ["leaflet", "e-reader"], ["garment worker", "tailor", "assembly worker"], ["mechanic", "assembly worker"], ["chef", "bartender"], ["bartender", "cashier"]];
  var U = function (n, bang, np, rieng) {
    bang.split("\n").forEach(function (d) { var w = d.split("|")[0].trim(), t = []; LAN.forEach(function (l) { if (l.indexOf(w) >= 0) t = t.concat(l.filter(function (x) { return x !== w; })); }); if (t.length) (rieng[w] = rieng[w] || {}).tranh = t; });
    taoBai("unit-" + n, bang, rieng, np, "tieng-anh-9");
  };

  U(1, `
# nguoi | Người giúp đỡ cộng đồng
police officer | /pəˈliːs ˌɒfɪsə/ | công an, cảnh sát | a | canhsat | *The {police officer} keeps our streets safe. | Chú công an giữ cho đường phố an toàn. | artisan, tourist
firefighter | /ˈfaɪəfaɪtə/ | lính cứu hỏa | a | linhchuachay | *A {firefighter} puts out fires and saves people. | Lính cứu hỏa dập lửa và cứu người. | artisan, driver
electrician | /ɪˌlekˈtrɪʃn/ | thợ điện | - | thodien | *The lights don't work. Call an {electrician}. | Đèn không sáng. Hãy gọi thợ điện. | artisan, farmer
garbage collector | /ˈɡɑːbɪdʒ kəˌlektə/ | người thu gom rác | a | congnhanrac | *The {garbage collector} takes our rubbish away. | Cô chú lao công mang rác của chúng ta đi. | suburb, artisan
delivery person | /dɪˈlɪvəri ˌpɜːsn/ | người giao hàng | a | giaohang | *The {delivery person} brought my new shoes to the door. | Người giao hàng mang đôi giày mới đến tận cửa. | electrician, firefighter
# noi | Địa phương em
craft village | /ˈkrɑːft ˌvɪlɪdʒ/ | làng nghề | a | langnghe | *Bat Trang is a famous {craft village}. | Bát Tràng là làng nghề nổi tiếng. | suburb, firefighter
pottery | /ˈpɒtəri/ | đồ gốm | 0 | binhgom | *They make {pottery} from clay. | Họ làm đồ gốm từ đất sét. | paper, silk
making conical hats | /ˌmeɪkɪŋ ˌkɒnɪkl ˈhæts/ | làm nón lá | - | lamnon | *The women in Chuong Village are good at {making conical hats}. | Các cô ở làng Chuông làm nón rất khéo. | collecting garbage, fixing lights
handicrafts | /ˈhændikrɑːfts/ | đồ thủ công | s | domynghe | *Tourists buy {handicrafts} like baskets and pots. | Khách du lịch mua đồ thủ công như giỏ và bình. | suburbs, police officers
suburb | /ˈsʌbɜːb/ | vùng ngoại ô | a | ngoaio | *We live in a quiet {suburb} outside the city. | Nhà tớ ở vùng ngoại ô yên tĩnh, ngoài thành phố. | speciality, handicraft
speciality | /ˌspeʃiˈæləti/ | đặc sản | a | xoi5mau | *Coloured sticky rice is a {speciality} of this area. | Xôi nhiều màu là đặc sản của vùng này. | suburb, facility
tourist attraction | /ˈtʊərɪst əˌtrækʃn/ | điểm du lịch | a | danhlam | *Many people visit this {tourist attraction} every day. | Mỗi ngày nhiều người đến thăm điểm du lịch này. | electrician, speciality
`, `
# Từ hay dùng | Từ không vẽ được thành hình
My father is a skilled {artisan}. He makes drums by hand. | Bố tớ là nghệ nhân lành nghề, làm trống bằng tay. | suburb, facility | artisan = nghệ nhân, thợ thủ công
Our town has good {facilities}: a park, a library and a pool. | Thị trấn có cơ sở vật chất tốt: công viên, thư viện và bể bơi. | artisans, collectors | facility = cơ sở vật chất
They {handed} the skill down to their children. | Họ truyền nghề lại cho con cái. | looked, ran | hand down = truyền lại
We've {run} out of milk. Let's buy some. | Nhà hết sữa rồi, đi mua thôi. | cut, handed | run out of = hết, cạn
You should {cut} down on sweets. | Bạn nên ăn bớt đồ ngọt. | run, look | cut down on = cắt giảm
Let's look {around} the village. | Mình đi xem quanh làng đi. | down, out of | look around = đi xem quanh
I {get} on well with my neighbours. | Tớ hòa thuận với hàng xóm. | hand, cut | get on with = hòa thuận với
# Từ để hỏi + to V | ask, know, tell, wonder… + what / where / how / when + to + động từ nguyên
I don't know {what to buy} as a souvenir. | Tớ không biết mua gì làm quà lưu niệm. | what buy, to buy what
She asked me {how to make} a paper fan. | Bạn ấy hỏi tớ cách làm quạt giấy. | how make, how making
Can you tell me {where to find} the pottery village? | Bạn chỉ tớ chỗ tìm làng gốm được không? | where find, where finding
We are wondering {when to start} the clean-up. | Chúng tớ đang phân vân khi nào bắt đầu dọn. | when starting, when start
He doesn't know {who to ask} for help. | Bạn ấy không biết nhờ ai giúp. | who ask, whom asking
# Không dùng why + to V | Sau why phải là một mệnh đề
I don't understand {why he left} the village. | Tớ không hiểu vì sao anh ấy rời làng. | why to leave, why leaving
# Cụm động từ | động từ + giới từ hoặc trạng từ, mang nghĩa mới
She {takes care of} her little brother. | Bạn ấy chăm sóc em trai. | takes care, takes care for
Turn {off} the lights before you leave. | Tắt đèn trước khi đi. | on, of`,
    { electrician: { dung: "This is an electrician.", dungvi: "Đây là thợ điện." }, "making conical hats": { dung: "This person is making conical hats.", dungvi: "Người này đang làm nón lá." } });

  U(2, `
# canh | Cảnh thành phố
skyscraper | /ˈskaɪskreɪpə/ | nhà chọc trời | a | nhachoctroi | *A {skyscraper} has more than forty floors. | Nhà chọc trời có hơn bốn mươi tầng. | metro, litter
construction site | /kənˈstrʌkʃn saɪt/ | công trường xây dựng | a | congtruong | *The {construction site} next to my house is noisy all day. | Công trường cạnh nhà tớ ồn suốt ngày. | metro, park
concrete jungle | /ˌkɒŋkriːt ˈdʒʌŋɡl/ | rừng bê tông | a | rung-betong | *With no trees, the city becomes a {concrete jungle}. | Không có cây xanh, thành phố thành rừng bê tông. | metro, playground
metro | /ˈmetrəʊ/ | tàu điện ngầm | a | ga-metro | *The {metro} runs under the ground. | Tàu điện ngầm chạy dưới lòng đất. | skyscraper, plane
public transport | /ˌpʌblɪk ˈtrænspɔːt/ | phương tiện công cộng | 0 | xebuyt | *Buses are a cheap kind of {public transport}. | Xe buýt là phương tiện công cộng giá rẻ. | construction site, pollution
Ferris wheel | /ˈferɪs wiːl/ | vòng đu quay | a | vongquay | *You can see the whole city from the {Ferris wheel}. | Từ vòng đu quay bạn thấy cả thành phố. | metro, traffic jam
# vande | Vấn đề của thành phố
traffic jam | /ˈtræfɪk dʒæm/ | tắc đường | a | tacduong | *We were stuck in a {traffic jam} for an hour. | Chúng tớ kẹt xe một tiếng. | skyscraper, park
rush hour | /ˈrʌʃ aʊə/ | giờ cao điểm | - | giocaodiem | *At 5 p.m., it's {rush hour}. Everyone is going home. | 5 giờ chiều là giờ cao điểm, ai cũng đang về nhà. | public transport, midnight
overcrowded | /ˌəʊvəˈkraʊdɪd/ | quá đông đúc | - | dongnghet | *The square is {overcrowded}. We can't move. | Quảng trường đông nghẹt, không nhúc nhích được. | quiet, empty
air pollution | /ˈeə pəˌluːʃn/ | ô nhiễm không khí | 0 | onhiem | *Factories cause {air pollution}. | Nhà máy gây ô nhiễm không khí. | public transport, rush hour
noise | /nɔɪz/ | tiếng ồn | 0 | tiengon | *I can't sleep because of the {noise} from the street. | Tớ không ngủ được vì tiếng ồn ngoài phố. | litter, metro
litter | /ˈlɪtə/ | rác vứt bừa bãi | 0 | xaracbuabai | *There is {litter} all over the park. | Rác vứt khắp công viên. | metro, noise
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The old market is {bustling} with shoppers. | Khu chợ cũ nhộn nhịp người mua sắm. | concrete, urban | bustling = nhộn nhịp
The roads are often {congested} at 7 a.m. | Đường phố hay tắc lúc 7 giờ sáng. | empty, urban | congested = tắc nghẽn
{Urban} areas have more jobs than the countryside. | Khu vực đô thị có nhiều việc làm hơn nông thôn. | Quiet, Reliable | urban = thuộc đô thị
City life can be {hectic}. We are always in a hurry. | Cuộc sống thành phố có thể hối hả, lúc nào cũng vội. | peaceful, reliable | hectic = bận rộn, hối hả
The metro is {reliable}. It's always on time. | Tàu điện đáng tin cậy, luôn đúng giờ. | congested, late | reliable = đáng tin cậy
He came down {with} the flu last week. | Tuần trước bạn ấy bị cúm. | to, for | come down with = bị (bệnh)
The city will {carry} out a plan to plant more trees. | Thành phố sẽ thực hiện kế hoạch trồng thêm cây. | come, hang | carry out = tiến hành
# So sánh kép | The + so sánh hơn + mệnh đề, the + so sánh hơn + mệnh đề: càng… càng…
The bigger the city is, {the noisier} it gets. | Thành phố càng lớn càng ồn. | noisier, the noisiest
{The more} trees we plant, the cleaner the air is. | Càng trồng nhiều cây, không khí càng sạch. | More, The most
The more crowded the bus is, {the more uncomfortable} I feel. | Xe buýt càng đông, tớ càng khó chịu. | more uncomfortable, the most uncomfortable
{The faster} you drive, the more dangerous it is. | Bạn lái càng nhanh càng nguy hiểm. | Faster, The fastest
The earlier we leave, the sooner {we will arrive}. | Đi càng sớm, ta càng đến sớm. | will we arrive, arriving we
The higher the rent is, {the less} money we save. | Tiền thuê nhà càng cao, ta tiết kiệm được càng ít. | less, the least
# Cụm động từ | get around: đi lại; find out: tìm hiểu; hang out with: đi chơi với; cut down on: cắt giảm
It's easy to get {around} the city by metro. | Đi lại trong thành phố bằng tàu điện rất dễ. | out, down
I often hang {out} with my friends at the mall. | Tớ hay đi chơi với bạn ở trung tâm thương mại. | in, down
We need to find {out} the price of the ticket. | Ta cần tìm hiểu giá vé. | with, down
The city should cut {down on} air pollution. | Thành phố nên cắt giảm ô nhiễm không khí. | out with, up with`,
    { "rush hour": { dung: "This is rush hour.", dungvi: "Đây là giờ cao điểm." }, overcrowded: { dung: "This place is overcrowded.", dungvi: "Nơi này quá đông đúc." } });

  U(3, `
# vande | Vấn đề của tuổi teen
stressed out | /ˌstrest ˈaʊt/ | căng thẳng | - | cangthang | *With so many books to read, he feels {stressed out}. | Quá nhiều sách phải đọc làm bạn ấy căng thẳng. | relaxed, optimistic
depressed | /dɪˈprest/ | buồn chán, trầm cảm | - | sad | *She feels {depressed} because she lost her best friend. | Bạn ấy buồn chán vì mất người bạn thân. | cheerful, well-balanced
deadline | /ˈdedlaɪn/ | hạn chót | a | hanchot | *The {deadline} for this project is Friday. | Hạn chót của dự án này là thứ Sáu. | mood, counsellor
distraction | /dɪˈstrækʃn/ | điều gây xao nhãng | a | xaonhang | *Turn off your phone. It's a {distraction} when you study. | Tắt điện thoại đi. Nó gây xao nhãng khi học. | deadline, counsellor
assignment | /əˈsaɪnmənt/ | bài tập được giao | - | homework | *I must finish my maths {assignment} tonight. | Tối nay tớ phải làm xong bài Toán được giao. | counsellor, mood
fast food | /ˌfɑːst ˈfuːd/ | đồ ăn nhanh | 0 | doannhanh | *{Fast food} is fattening. Don't eat it every day. | Đồ ăn nhanh dễ gây béo, đừng ăn mỗi ngày. | Mental health, Water
# tot | Sống khỏe
counsellor | /ˈkaʊnsələ/ | chuyên viên tư vấn tâm lí | a | tuvan | *Talk to the school {counsellor} about your problems. | Hãy nói chuyện với cô tư vấn tâm lí về vấn đề của bạn. | deadline, assignment
mental health | /ˌmentl ˈhelθ/ | sức khỏe tinh thần | 0 | suckhoetinhthan | *Talking to friends is good for your {mental health}. | Trò chuyện với bạn bè tốt cho sức khỏe tinh thần. | deadline, distraction
well-balanced diet | /ˌwel ˌbælənst ˈdaɪət/ | chế độ ăn cân bằng | a | antotkhoe | *A {well-balanced diet} has vegetables, meat, fish and fruit. | Chế độ ăn cân bằng có rau, thịt, cá và hoa quả. | deadline, distraction
getting enough sleep | /ˌɡetɪŋ ɪˌnʌf ˈsliːp/ | ngủ đủ giấc | - | inbed | *{Getting enough sleep} helps your body rest. | Ngủ đủ giấc giúp cơ thể nghỉ ngơi. | Eating fast food, Staying up late
doing yoga | /ˌduːɪŋ ˈjəʊɡə/ | tập yoga | - | yoga | *She relaxes by {doing yoga}. | Bạn ấy thư giãn bằng cách tập yoga. | eating fast food, working all night
working out | /ˌwɜːkɪŋ ˈaʊt/ | tập luyện thể lực | - | phongtap | *He keeps fit by {working out} at the gym. | Bạn ấy giữ dáng nhờ tập ở phòng gym. | staying up late, sleeping
`, `
# Từ hay dùng | Từ không vẽ được thành hình
She is {optimistic}. She always thinks things will get better. | Bạn ấy lạc quan, luôn nghĩ mọi việc sẽ tốt lên. | depressed, stressed | optimistic = lạc quan
Give {priority} to important tasks first. | Hãy ưu tiên việc quan trọng trước. | mood, anxiety | priority = sự ưu tiên
He suffers from {anxiety} before exams. | Bạn ấy hay lo âu trước kì thi. | priority, balance | anxiety = sự lo âu
I'm in a good {mood} today. | Hôm nay tâm trạng tớ rất tốt. | deadline, priority | mood = tâm trạng
You can {accomplish} a lot if you plan your time. | Bạn hoàn thành được nhiều việc nếu biết sắp xếp thời gian. | delay, distract | accomplish = hoàn thành, đạt được
Turn off notifications to {minimise} distractions. | Tắt thông báo để giảm tối đa sự xao nhãng. | accomplish, increase | minimise = giảm đến mức thấp nhất
Peer {pressure} can make teens do silly things. | Áp lực bạn bè có thể khiến tuổi teen làm điều dại dột. | mood, diet | peer pressure = áp lực từ bạn bè
# Động từ khuyết thiếu trong câu điều kiện loại 1 | If + hiện tại đơn, S + can / must / should / may / might + động từ nguyên
If you feel tired, you {should} take a break. | Nếu thấy mệt, bạn nên nghỉ một lát. | should to, are should
If you want to lose weight, you {must stop} eating fast food. | Muốn giảm cân, bạn phải ngừng ăn đồ ăn nhanh. | must stopping, must to stop
If he finishes early, he {can join} us. | Nếu xong sớm, bạn ấy có thể đi cùng chúng tớ. | can joins, can to join
If you don't sleep enough, you {might} get sick. | Nếu ngủ không đủ, bạn có thể bị ốm. | must to, are
If it {rains}, we may stay inside. | Nếu trời mưa, ta có thể ở trong nhà. | will rain, rained
You shouldn't drink coffee if you {can't sleep}. | Không nên uống cà phê nếu bạn khó ngủ. | couldn't slept, can't sleeping
# Nghĩa của động từ khuyết thiếu | must: bắt buộc; should: nên; can: có thể, được phép; may / might: có lẽ
You {must} stop at a red light. | Bạn phải dừng khi đèn đỏ. | may, might
She's not at school. She {might} be ill. | Bạn ấy không đến lớp. Có lẽ bạn ấy ốm. | must to, should to
{Can} you swim? – Yes, very well. | Bạn biết bơi không? – Có, bơi giỏi. | Must, Should
You {shouldn't} stay up late before an exam. | Không nên thức khuya trước kì thi. | mustn't to, don't should`,
    Object.assign(cau("He feels |Bạn ấy thấy |stressed out=căng thẳng", "She feels |Bạn ấy thấy |depressed=buồn chán", "This healthy habit is |Thói quen tốt này là |getting enough sleep=ngủ đủ giấc|doing yoga=tập yoga|working out=tập luyện thể lực"), { assignment: { dung: "This is an assignment.", dungvi: "Đây là bài tập được giao." } }));

  U(4, `
# ditich | Công trình xưa
castle | /ˈkɑːsl/ | lâu đài | a | laudai | *The king lived in this {castle} long ago. | Ngày xưa vua sống trong lâu đài này. | takeaway, cyclo
temple | /ˈtempl/ | đền | a | denchua | *People go to the {temple} to pray. | Mọi người đến đền để cầu nguyện. | cyclo, takeaway
communal house | /ˈkɒmjənl haʊs/ | đình làng | a | dinhlang | *Village festivals take place at the {communal house}. | Hội làng tổ chức ở đình làng. | pyramid, cyclo
monument | /ˈmɒnjumənt/ | tượng đài | a | tuongdai | *They built a {monument} to remember the heroes. | Họ dựng tượng đài để tưởng nhớ các anh hùng. | generation, takeaway
pyramids | /ˈpɪrəmɪdz/ | kim tự tháp | s | kimtuthap | *The {pyramids} are in Egypt. | Kim tự tháp ở Ai Cập. | communal houses, cyclos
# xua | Ngày xưa và ngày nay
barefoot | /ˈbeəfʊt/ | đi chân đất | - | chandat | *Children in the past often walked {barefoot}. | Trẻ em ngày xưa hay đi chân đất. | face to face, by plane
cyclo | /ˈsaɪkləʊ/ | xe xích lô | a | xe-xichlo | *We went around the old town in a {cyclo}. | Chúng tớ đi quanh phố cổ bằng xích lô. | castle, monument
writing letters | /ˌraɪtɪŋ ˈletəz/ | viết thư tay | - | butmuc | *People kept in touch by {writing letters} with a pen. | Người ta giữ liên lạc bằng cách viết thư tay. | walking barefoot, eating takeaways
face to face | /ˌfeɪs tə ˈfeɪs/ | trực tiếp, mặt đối mặt | - | noichuyen | *I like talking {face to face}, not on the phone. | Tớ thích nói chuyện trực tiếp, không phải qua điện thoại. | barefoot, online
fish and chips | /ˌfɪʃ ən ˈtʃɪps/ | cá và khoai tây chiên | 0 | ca-khoaitay | *{Fish and chips} is a famous English dish. | Cá và khoai tây chiên là món nổi tiếng của Anh. | Spring rolls, Sticky rice
takeaway food | /ˈteɪkəweɪ fuːd/ | đồ ăn mua mang về | 0 | doanmangve | *We were too tired to cook, so we bought {takeaway food}. | Mệt quá không nấu nổi nên chúng tớ mua đồ mang về. | home-made meals, monuments
anniversary | /ˌænɪˈvɜːsəri/ | ngày kỉ niệm | - | kiniem | *It's our school's 50th {anniversary}. | Hôm nay kỉ niệm 50 năm thành lập trường. | generation, structure
`, `
# Từ hay dùng | Từ không vẽ được thành hình
This {ancient} town is 2,000 years old. | Thị trấn cổ này 2.000 năm tuổi. | modern, basic | ancient = cổ xưa
Older {generations} tell stories about the past. | Thế hệ trước kể chuyện ngày xưa. | structures, anniversaries | generation = thế hệ
The view from the castle is {magnificent}. | Khung cảnh nhìn từ lâu đài thật tráng lệ. | basic, occupied | magnificent = tráng lệ
We should {preserve} our heritage. | Ta nên gìn giữ di sản. | destroy, occupy | preserve = gìn giữ
Festivals help {promote} our culture. | Lễ hội giúp quảng bá văn hóa. | occupy, forget | promote = quảng bá
Drinking tea is a {deep-rooted} habit of my family. | Uống trà là thói quen lâu đời của nhà tớ. | modern, barefoot | deep-rooted = ăn sâu, lâu đời
Life in the village was {basic}. There was no electricity. | Cuộc sống ở làng rất đơn sơ, không có điện. | magnificent, religious | basic = cơ bản, đơn sơ
# Thì quá khứ tiếp diễn | was / were + V-ing: việc đang diễn ra tại một lúc trong quá khứ, hoặc hai việc cùng diễn ra
At 8 p.m. last night, Grandpa {was telling} us a story. | 8 giờ tối qua ông đang kể chuyện cho chúng tớ. | told us, were telling
They {were visiting} the temple when it began to rain. | Họ đang thăm đền thì trời mưa. | visit, was visiting
While Mum was cooking, Dad {was reading} a newspaper. | Trong khi mẹ nấu ăn, bố đọc báo. | reads, were reading
What {were} you doing at this time yesterday? | Giờ này hôm qua bạn đang làm gì? | was, did
We were walking home when we {saw} a cyclo. | Chúng tớ đang đi bộ về thì thấy một chiếc xích lô. | were seeing, see
# Wish + quá khứ đơn | Điều ước trái với hiện tại: S + wish + S + động từ quá khứ (be → were)
I wish I {had} a time machine. | Ước gì tớ có cỗ máy thời gian. | have, will have
She wishes she {could} speak to her great-grandmother. | Bạn ấy ước nói chuyện được với cụ. | can, will
He wishes he {lived} in the countryside. | Bạn ấy ước được sống ở nông thôn. | lives, live
I wish today {were} a holiday. | Ước gì hôm nay là ngày nghỉ. | is, be
They wish they {didn't have} to get up so early. | Họ ước không phải dậy sớm thế. | don't have, won't have`,
    { barefoot: { dung: "They are walking barefoot.", dungvi: "Họ đang đi chân đất." }, "writing letters": { dung: "This is for writing letters.", dungvi: "Cái này dùng để viết thư tay." }, "face to face": { dung: "They are talking face to face.", dungvi: "Họ đang nói chuyện trực tiếp." }, anniversary: { dung: "This is for a 50th anniversary.", dungvi: "Đây là để kỉ niệm 50 năm." } });

  U(5, `
# hoatdong | Những trải nghiệm
snorkelling | /ˈsnɔːkəlɪŋ/ | lặn có ống thở | - | lanongtho | *You need a mask to go {snorkelling}. | Muốn lặn ống thở bạn cần có kính lặn. | camping, climbing
exploring the seabed | /ɪkˌsplɔːrɪŋ ðə ˈsiːbed/ | khám phá đáy biển | - | daybien | *They are {exploring the seabed} in a small submarine. | Họ đang khám phá đáy biển bằng tàu ngầm nhỏ. | climbing a mountain, riding a jeep
riding a jeep | /ˌraɪdɪŋ ə ˈdʒiːp/ | đi xe jeep | - | dixejeep | *{Riding a jeep} up the bumpy hill was exciting. | Đi xe jeep lên đồi gập ghềnh thật thích. | Snorkelling, Taking photos
climbing a mountain | /ˌklaɪmɪŋ ə ˈmaʊntən/ | leo núi | - | climber | *He is {climbing a mountain} with a rope. | Anh ấy đang leo núi bằng dây. | exploring the seabed, giving a performance
putting up a tent | /ˌpʊtɪŋ ʌp ə ˈtent/ | dựng lều | - | dunglieu | *We are {putting up a tent} to sleep in tonight. | Chúng tớ đang dựng lều để tối nay ngủ. | riding a jeep, snorkelling
taking photos | /ˌteɪkɪŋ ˈfəʊtəʊz/ | chụp ảnh | - | chupanh | *She loves {taking photos} with her new camera. | Bạn ấy thích chụp ảnh bằng máy ảnh mới. | putting up tents, snorkelling
giving a performance | /ˌɡɪvɪŋ ə pəˈfɔːməns/ | biểu diễn | - | hoanhac | *The band is {giving a performance} on stage. | Ban nhạc đang biểu diễn trên sân khấu. | climbing a mountain, taking photos
gong show | /ˈɡɒŋ ʃəʊ/ | buổi diễn cồng chiêng | a | xemcongchieng | *We watched a {gong show} by the fire in the Central Highlands. | Chúng tớ xem diễn cồng chiêng bên đống lửa ở Tây Nguyên. | coral reef, puppet show
eco-tour | /ˈiːkəʊ tʊə/ | chuyến du lịch sinh thái | - | tourtunhien | *On the {eco-tour}, we learned about forest plants. | Trong chuyến du lịch sinh thái, chúng tớ học về cây rừng. | concert, jeep
coral reef | /ˈkɒrəl riːf/ | rạn san hô | a | sanho-bien | *Many colourful fish live in the {coral reef}. | Nhiều loài cá sặc sỡ sống ở rạn san hô. | gong show, tent
# camxuc | Cảm xúc
thrilling | /ˈθrɪlɪŋ/ | hồi hộp, li kì | - | tauluon | *The roller coaster ride was {thrilling}. | Chuyến tàu lượn thật hồi hộp. | boring, exhausting
embarrassing | /ɪmˈbærəsɪŋ/ | gây xấu hổ | - | xauho | *I called my teacher "Mum". It was so {embarrassing}! | Tớ gọi cô giáo là "Mẹ". Xấu hổ quá! | thrilling, exhausting
exhausting | /ɪɡˈzɔːstɪŋ/ | mệt lử | - | kietsuc | *The ten-hour walk was {exhausting}. | Mười tiếng đi bộ thật mệt lử. | embarrassing, relaxing
`, `
# Từ hay dùng | Từ không vẽ được thành hình
It was a {memorable} trip. I'll never forget it. | Đó là chuyến đi đáng nhớ, tớ không bao giờ quên. | boring, unpleasant | memorable = đáng nhớ
The view from the top was {breathtaking}. | Khung cảnh trên đỉnh đẹp đến nín thở. | embarrassing, tired | breathtaking = đẹp ngoạn mục
The food made me sick. It was an {unpleasant} experience. | Đồ ăn làm tớ ốm. Đó là trải nghiệm khó chịu. | enjoyable, thrilling | unpleasant = khó chịu
Teaching children is a {rewarding} job. | Dạy trẻ em là công việc đáng làm, nhiều ý nghĩa. | exhausted, embarrassed | rewarding = bổ ích, đáng làm
The museum was {fascinating}. We stayed for hours. | Bảo tàng rất cuốn hút, chúng tớ ở lại hàng giờ. | dull, unpleasant | fascinating = cuốn hút
# Thì hiện tại hoàn thành | have / has + V3: trải nghiệm, việc vừa xong, việc kéo dài đến nay
I {have been} to Da Lat twice. | Tớ đã đến Đà Lạt hai lần. | was, has been
She {has never tried} snorkelling. | Bạn ấy chưa bao giờ thử lặn ống thở. | have never tried, never has try
{Have} you ever ridden an elephant? | Bạn đã bao giờ cưỡi voi chưa? | Did, Has
We have lived here {for} ten years. | Chúng tớ sống ở đây được mười năm. | since, ago
They have known each other {since} 2020. | Họ quen nhau từ năm 2020. | for, in
He has {just} finished his homework. | Bạn ấy vừa làm xong bài tập. | yet, ago
I haven't seen that film {yet}. | Tớ chưa xem phim đó. | already, just
This is the {first} time I have seen a gong show. | Đây là lần đầu tớ xem diễn cồng chiêng. | one, once
# Hiện tại hoàn thành hay quá khứ đơn? | Có mốc thời gian đã qua (yesterday, last…, in 2020): quá khứ đơn
We {went} to Phu Quoc last summer. | Hè trước chúng tớ đi Phú Quốc. | have gone, go
I {lost} my camera yesterday. | Hôm qua tớ làm mất máy ảnh. | have lost, lose
She {has visited} five countries so far. | Đến nay bạn ấy đã thăm năm nước. | visited, visits`,
    Object.assign(cau("They are |Họ đang |snorkelling=lặn có ống thở|exploring the seabed=khám phá đáy biển|riding a jeep=đi xe jeep|putting up a tent=dựng lều|taking photos=chụp ảnh|giving a performance=biểu diễn", "He is |Anh ấy đang |climbing a mountain=leo núi", "The experience was |Trải nghiệm đó |thrilling=hồi hộp|embarrassing=gây xấu hổ|exhausting=mệt lử"), { "eco-tour": { dung: "They are on an eco-tour.", dungvi: "Họ đang đi du lịch sinh thái." } }));

  U(6, `
# giadinh | Gia đình
nuclear family | /ˌnjuːkliə ˈfæməli/ | gia đình hạt nhân (bố mẹ và con) | a | giadinhnho | *Parents and children live in a {nuclear family}. | Gia đình hạt nhân có bố mẹ và các con. | monk, ox cart
extended family | /ɪkˌstendɪd ˈfæməli/ | đại gia đình (nhiều thế hệ) | - | giadinhlon | *My grandparents, parents and uncles live together in an {extended family}. | Ông bà, bố mẹ và các chú sống chung trong đại gia đình. | monk, ox cart
housework | /ˈhaʊswɜːk/ | việc nhà | 0 | viecnha | *Now both men and women share the {housework}. | Ngày nay cả nam và nữ cùng làm việc nhà. | privacy, generation
privacy | /ˈprɪvəsi/ | sự riêng tư | - | riengtu | *Teens need {privacy}. Knock before you come in. | Tuổi teen cần riêng tư. Hãy gõ cửa trước khi vào. | housework, notes
# xua | Ngày xưa
ox cart | /ˈɒks kɑːt/ | xe bò kéo | - | xebo | *In the past, farmers carried rice by {ox cart}. | Ngày xưa nông dân chở lúa bằng xe bò. | electric fan, smartphone
oil lamp | /ˈɔɪl læmp/ | đèn dầu | - | dendau | *There was no electricity, so she studied by an {oil lamp}. | Không có điện nên bà học bên đèn dầu. | electric fan, ox cart
old television | /ˌəʊld ˈtelɪvɪʒn/ | ti vi đời cũ | - | tvdentrang | *The {old television} showed only black and white pictures. | Ti vi đời cũ chỉ chiếu hình đen trắng. | ox cart, oil lamp
monk | /mʌŋk/ | nhà sư | a | nhasu | *Long ago, children learned to read from a {monk} at the pagoda. | Xưa kia trẻ em học chữ từ nhà sư ở chùa. | screen, trend
# nay | Ngày nay
electric fan | /ɪˌlektrɪk ˈfæn/ | quạt điện | - | quatdien | *It's hot. Turn on the {electric fan}. | Nóng quá. Bật quạt điện lên. | oil lamp, ox cart
taking notes | /ˌteɪkɪŋ ˈnəʊts/ | ghi chép | - | ghichep | *He is {taking notes} while the teacher is speaking. | Bạn ấy ghi chép khi cô giảng bài. | dyeing hair, doing housework
dyed hair | /ˌdaɪd ˈheə/ | tóc nhuộm | 0 | nhuomtoc | *Some young people have {dyed hair}: purple, red or blue. | Vài bạn trẻ nhuộm tóc: tím, đỏ hoặc xanh. | privacy, oil lamps
online learning | /ˌɒnlaɪn ˈlɜːnɪŋ/ | học trực tuyến | 0 | hoconline | *{Online learning} lets us study at home. | Học trực tuyến cho phép ta học ở nhà. | Housework, Ox carts
`, `
# Từ hay dùng | Từ không vẽ được thành hình
There is a generation {gap} between parents and children. | Có khoảng cách thế hệ giữa bố mẹ và con cái. | trend, note | generation gap = khoảng cách thế hệ
Young people have more {opportunities} to study abroad. | Người trẻ có nhiều cơ hội đi du học hơn. | gaps, monks | opportunity = cơ hội
She wants to {pursue} her dream of being a doctor. | Bạn ấy muốn theo đuổi ước mơ làm bác sĩ. | memorise, dye | pursue = theo đuổi
We had to {memorise} long lessons. | Chúng tôi từng phải học thuộc những bài dài. | replace, dye | memorise = học thuộc lòng
Smartphones have {replaced} cameras for many people. | Với nhiều người, điện thoại đã thay máy ảnh. | memorised, promised | replace = thay thế
Children are too {dependent} on their phones. | Trẻ em quá phụ thuộc vào điện thoại. | democratic, private | dependent on = phụ thuộc vào
{Western} fashion is popular with teens here. | Thời trang phương Tây được tuổi teen ở đây ưa chuộng. | Democratic, Nuclear | western = thuộc phương Tây
# Động từ + to V | want, decide, hope, plan, agree, promise, learn, offer, refuse + to + động từ nguyên
He promised {to help} me with my project. | Bạn ấy hứa giúp tớ làm dự án. | helping, help
They decided {to move} to the city. | Họ quyết định chuyển lên thành phố. | moving, move
She agreed {to share} her room. | Bạn ấy đồng ý ở chung phòng. | sharing, share
We hope {to see} you again. | Chúng tớ mong gặp lại bạn. | seeing, see
My parents plan {to buy} a new house. | Bố mẹ tớ dự định mua nhà mới. | buying, buy
# Động từ + V-ing | enjoy, finish, avoid, mind, suggest, practise, keep + V-ing
I enjoy {listening} to old stories. | Tớ thích nghe chuyện xưa. | to listen, listen
Do you mind {opening} the window? | Bạn mở giúp cửa sổ được không? | to open, open
She avoids {eating} late at night. | Bạn ấy tránh ăn khuya. | to eat, eat
We practise {speaking} English every day. | Ngày nào chúng tớ cũng luyện nói tiếng Anh. | to speak, speak
He suggested {going} by train. | Bạn ấy gợi ý đi bằng tàu hỏa. | to go, go`,
    { "extended family": { dung: "This is an extended family.", dungvi: "Đây là đại gia đình." }, privacy: { dung: "This person wants privacy.", dungvi: "Người này muốn riêng tư." }, "ox cart": { dung: "This is an ox cart.", dungvi: "Đây là xe bò kéo." }, "oil lamp": { dung: "This is an oil lamp.", dungvi: "Đây là đèn dầu." }, "old television": { dung: "This is an old television.", dungvi: "Đây là ti vi đời cũ." }, "electric fan": { dung: "This is an electric fan.", dungvi: "Đây là quạt điện." }, "taking notes": { dung: "He is taking notes.", dungvi: "Bạn ấy đang ghi chép." } });

  U(7, `
# kiquan | Kì quan thiên nhiên
waterfall | /ˈwɔːtəfɔːl/ | thác nước | a | waterfall | *The water falls fifty metres down the {waterfall}. | Nước đổ xuống năm mươi mét ở thác nước. | desert, canyon
canyon | /ˈkænjən/ | hẻm núi | a | hemnui | *A river cut this deep {canyon} through the rock. | Dòng sông xẻ hẻm núi sâu này qua đá. | peak, rainforest
mountain peak | /ˈmaʊntən piːk/ | đỉnh núi | a | dinhnui | *Fansipan is the highest {mountain peak} in Viet Nam. | Phan-xi-păng là đỉnh núi cao nhất Việt Nam. | desert, cave
volcano | /vɒlˈkeɪnəʊ/ | núi lửa | a | nuiluaphun | *Fire and smoke are coming out of the {volcano}. | Lửa và khói đang phun ra từ núi lửa. | cave, waterfall
cave | /keɪv/ | hang động | a | phongnha | *It is dark inside the {cave}. | Trong hang động rất tối. | peak, desert
limestone islands | /ˌlaɪmstəʊn ˈaɪləndz/ | đảo đá vôi | s | vinhdao | *Ha Long Bay has thousands of {limestone islands}. | Vịnh Hạ Long có hàng nghìn đảo đá vôi. | deserts, volcanoes
desert | /ˈdezət/ | sa mạc | a | sa-mac | *It almost never rains in the {desert}. | Sa mạc hầu như không bao giờ mưa. | waterfall, rainforest
rainforest | /ˈreɪnfɒrɪst/ | rừng mưa nhiệt đới | a | rungmua | *Monkeys, parrots and snakes live in the {rainforest}. | Khỉ, vẹt và rắn sống trong rừng mưa. | desert, canyon
northern lights | /ˌnɔːðən ˈlaɪts/ | cực quang | s | cucquang | *The {northern lights} make the night sky green and purple. | Cực quang làm trời đêm có màu xanh và tím. | limestone islands, waterfalls
# khampha | Khám phá
mountain hiking | /ˈmaʊntən ˌhaɪkɪŋ/ | đi bộ leo núi | - | dibonui | *Wear strong boots for {mountain hiking}. | Đi bộ leo núi phải mang giày chắc chắn. | snorkelling, shopping
map | /mæp/ | bản đồ | a | map | *Look at the {map} to locate the cave. | Nhìn bản đồ để xác định vị trí hang động. | peak, reef
`, `
# Từ hay dùng | Từ không vẽ được thành hình
The mountains look {majestic} in the morning light. | Dãy núi trông hùng vĩ trong nắng sớm. | annual, urgent | majestic = hùng vĩ
You need {permission} to enter this cave. | Cần có giấy phép mới được vào hang này. | paradise, peak | permission = sự cho phép
Ha Giang is a popular {destination} for young travellers. | Hà Giang là điểm đến được các bạn trẻ yêu thích. | permission, support | destination = điểm đến
The forest is famous for its rich {biodiversity}. | Khu rừng nổi tiếng vì đa dạng sinh học. | location, permission | biodiversity = đa dạng sinh học
This {annual} festival takes place every March. | Lễ hội thường niên này diễn ra vào tháng Ba hằng năm. | urgent, sustainable | annual = hằng năm
We need {urgent} action to save the reef. | Cần hành động khẩn cấp để cứu rạn san hô. | annual, majestic | urgent = khẩn cấp
The island is a {paradise} for divers. | Hòn đảo là thiên đường của người mê lặn. | permission, feature | paradise = thiên đường
# Câu hỏi Yes / No tường thuật | asked + (người) + if / whether + S + động từ lùi thì
She asked me {if} I liked hiking. | Bạn ấy hỏi tớ có thích đi bộ leo núi không. | that, what
"Do you have a map?" → He asked if I {had} a map. | Anh ấy hỏi tớ có bản đồ không. | have, did have
"Is the cave dark?" → They asked whether the cave {was} dark. | Họ hỏi hang có tối không. | is, were
"Can we swim here?" → We asked if we {could swim} there. | Chúng tớ hỏi có được bơi ở đó không. | can swim, could swam
"Will it rain tomorrow?" → She asked if it would rain {the next day}. | Bạn ấy hỏi hôm sau trời có mưa không. | tomorrow, yesterday
"Are you tired?" → Mum asked me if {I was} tired. | Mẹ hỏi tớ có mệt không. | was I, are you | Câu tường thuật không đảo ngữ.
# Đổi từ chỉ nơi chốn, thời gian | here → there, now → then, today → that day, this → that
"Do you live here?" → He asked if I lived {there}. | Anh ấy hỏi tôi có sống ở đó không. | here, where
"Are you busy now?" → She asked if I was busy {then}. | Cô ấy hỏi lúc đó tôi có bận không. | now, today
"Is there a tour today?" → I asked if there was a tour {that day}. | Tôi hỏi hôm đó có chuyến tham quan không. | today, the next day`,
    { "mountain hiking": { dung: "This man is mountain hiking.", dungvi: "Người này đang đi bộ leo núi." } });

  U(8, `
# chuanbi | Chuẩn bị chuyến đi
travel agency | /ˈtrævl ˌeɪdʒənsi/ | công ty du lịch | a | daily-dulich | *We booked our tour at a {travel agency}. | Chúng tớ đặt tour ở công ty du lịch. | passport, brochure
brochure | /ˈbrəʊʃə/ | tờ quảng cáo du lịch | a | toroi | *The {brochure} has nice photos of the beach. | Tờ quảng cáo có ảnh bãi biển đẹp. | passport, travel agent
itinerary | /aɪˈtɪnərəri/ | lịch trình chuyến đi | - | lichtrinh | *According to the {itinerary}, we visit the beach on Day 2. | Theo lịch trình, ngày 2 ta đi biển. | passport, homestay
passport | /ˈpɑːspɔːt/ | hộ chiếu | a | ho-chieu | *You need a {passport} to travel to another country. | Cần có hộ chiếu để đi nước khác. | brochure, homestay
plane ticket | /ˈpleɪn ˌtɪkɪt/ | vé máy bay | a | vemaybay | *My seat number is on the {plane ticket}. | Số ghế của tớ ghi trên vé máy bay. | brochure, homestay
suitcase | /ˈsuːtkeɪs/ | va li | a | vali2 | *Pack your clothes in the {suitcase}. | Xếp quần áo vào va li. | passport, ticket
# loai | Các kiểu du lịch
package holiday | /ˌpækɪdʒ ˈhɒlədeɪ/ | du lịch trọn gói | a | tourtrongoi | *A {package holiday} includes flights, hotel and meals. | Du lịch trọn gói gồm vé máy bay, khách sạn và ăn uống. | passport, homestay
food tourism | /ˈfuːd ˌtʊərɪzəm/ | du lịch ẩm thực | - | dulichamthuc | *He loves {food tourism}. He tries local dishes everywhere. | Anh ấy mê du lịch ẩm thực, đi đâu cũng thử món địa phương. | shopping tourism, a passport
shopping tourism | /ˈʃɒpɪŋ ˌtʊərɪzəm/ | du lịch mua sắm | - | muasam | *She came home from her {shopping tourism} trip with ten bags. | Cô ấy về sau chuyến du lịch mua sắm với mười cái túi. | food, sports
hop-on hop-off bus | /ˌhɒp ɒn ˌhɒp ˈɒf bʌs/ | xe buýt tham quan lên xuống tự do | a | buyt2tang | *See the city from the top of a {hop-on hop-off bus}. | Ngắm thành phố từ tầng trên của xe buýt tham quan. | homestay, plane ticket
# o | Nơi ở
homestay | /ˈhəʊmsteɪ/ | nhà dân cho khách ở | a | nha-san | *We stayed with a local family in a {homestay}. | Chúng tớ ở nhà dân bản địa. | brochure, passport
hotel | /həʊˈtel/ | khách sạn | a | khachsan2 | *Our {hotel} has two hundred rooms and a pool. | Khách sạn có hai trăm phòng và một bể bơi. | brochure, ticket
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Hotels are cheaper in the {low} season. | Mùa thấp điểm khách sạn rẻ hơn. | high, short | low season = mùa thấp điểm
We need to work {out} the cost of the trip. | Ta cần tính ra chi phí chuyến đi. | in, on | work out = tính toán, lên kế hoạch
{Domestic} tourism means travelling in your own country. | Du lịch trong nước là đi trong chính nước mình. | Foreign, International | domestic = trong nước
We {wandered} around the old streets all afternoon. | Chúng tớ lang thang quanh phố cổ cả chiều. | estimated, booked | wander = đi lang thang
I like {self-guided} tours. I can go where I want. | Tớ thích tour tự túc, muốn đi đâu cũng được. | fixed, expensive | self-guided = tự túc, không có hướng dẫn viên
Sa Pa is {world-famous} for its terraced fields. | Sa Pa nổi tiếng thế giới về ruộng bậc thang. | unknown, domestic | world-famous = nổi tiếng thế giới
The tour has a {fixed} price. You can't change it. | Tour có giá cố định, không đổi được. | smooth, self-guided | fixed = cố định
# Đại từ quan hệ who, whom | Thay cho người: who làm chủ ngữ hoặc tân ngữ; whom làm tân ngữ
The guide {who} showed us around was friendly. | Hướng dẫn viên đưa chúng tớ đi rất thân thiện. | which, whose
People {who} love nature should visit Cuc Phuong. | Ai yêu thiên nhiên nên đến Cúc Phương. | which, whom they
# Đại từ quan hệ which, that | which: thay cho vật; that: thay cho cả người và vật
The hotel {which} we booked is near the sea. | Khách sạn chúng tớ đặt gần biển. | who, whose
This is the app {that} helps you find homestays. | Đây là ứng dụng giúp tìm nhà dân cho thuê. | who, whose
The museum {which} opened last year is free. | Bảo tàng mở cửa năm ngoái vào miễn phí. | who, whom
# Đại từ quan hệ whose | whose + danh từ: chỉ sự sở hữu
I met a man {whose} job is writing travel books. | Tớ gặp một người có nghề viết sách du lịch. | who, which
The girl {whose} passport was lost is crying. | Cô bé bị mất hộ chiếu đang khóc. | who, whom
Is that the family {whose} house is a homestay? | Kia có phải gia đình cho khách ở tại nhà không? | who, that`,
    { itinerary: { dung: "This is an itinerary.", dungvi: "Đây là lịch trình chuyến đi." }, "food tourism": { dung: "This man enjoys food tourism.", dungvi: "Người này thích du lịch ẩm thực." }, "shopping tourism": { dung: "This picture shows shopping tourism.", dungvi: "Hình này nói về du lịch mua sắm." } });

  U(9, `
# hoc | Học và dùng tiếng Anh
dictionary | /ˈdɪkʃənri/ | từ điển | a | tratudien | *Look up new words in a {dictionary}. | Tra từ mới trong từ điển. | accent, variety
pronunciation | /prəˌnʌnsiˈeɪʃn/ | cách phát âm | - | phatam | *Listen and repeat to improve your {pronunciation}. | Nghe và nhắc lại để phát âm tốt hơn. | dictionary, immigrant
translate | /trænzˈleɪt/ | dịch | - | bandich | *Can you {translate} this letter into Vietnamese? | Bạn dịch lá thư này sang tiếng Việt được không? | borrow, pick
copy | /ˈkɒpi/ | chép lại | - | chepbai | *Don't {copy} your friend's homework. | Đừng chép bài của bạn. | speak, consist
borrowed words | /ˌbɒrəʊd ˈwɜːdz/ | từ mượn | s | tumuon | *"Cà phê" and "ga" are {borrowed words} from French. | "Cà phê" và "ga" là từ mượn của tiếng Pháp. | first languages, dictionaries
English lesson | /ˈɪŋɡlɪʃ ˌlesn/ | giờ học tiếng Anh | - | mon-english | *We learn ten new words in each {English lesson}. | Mỗi giờ tiếng Anh chúng tớ học mười từ mới. | accent, immigrant
# nguoi | Người nói tiếng Anh
bilingual | /baɪˈlɪŋɡwəl/ | nói được hai thứ tiếng | - | songngu | *She speaks English and Vietnamese very well. She's {bilingual}. | Bạn ấy nói giỏi cả tiếng Anh và tiếng Việt. | official, standard
fluent | /ˈfluːənt/ | lưu loát, trôi chảy | - | noitroichay | *He speaks English without stopping. He is {fluent}. | Bạn ấy nói tiếng Anh không vấp. Bạn ấy nói rất lưu loát. | borrowed, official
exchange students | /ɪksˈtʃeɪndʒ ˌstjuːdnts/ | học sinh trao đổi | s | hssv-traodoi | *Two {exchange students} from England are studying at my school. | Hai học sinh trao đổi từ Anh đang học ở trường tớ. | dictionaries, languages
immigrants | /ˈɪmɪɡrənts/ | người nhập cư | s | nhapcu | *Many {immigrants} came to live in the USA. | Nhiều người nhập cư đến Mỹ sinh sống. | dictionaries, accents
three circles of English | /ˌθriː ˌsɜːklz əv ˈɪŋɡlɪʃ/ | ba vòng tròn tiếng Anh | - | vongtron3 | *In the {three circles of English}, the UK is in the inner one. | Trong ba vòng tròn tiếng Anh, nước Anh ở vòng trong. | borrowed words, official language
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Vietnamese is my {first} language. | Tiếng Việt là tiếng mẹ đẻ của tớ. | second, foreign | first language = tiếng mẹ đẻ
English is an {official} language in Singapore. | Tiếng Anh là ngôn ngữ chính thức ở Singapore. | bilingual, fluent | official language = ngôn ngữ chính thức
American English is a {variety} of English. | Tiếng Anh Mỹ là một biến thể của tiếng Anh. | dictionary, immigrant | variety = biến thể
I {picked} up some English from watching films. | Tớ học lỏm được ít tiếng Anh nhờ xem phim. | looked, went | pick up = học lỏm, tự nhiên biết
Please {go} over your notes before the test. | Hãy xem lại ghi chép trước bài kiểm tra. | look, pick | go over = xem lại, ôn lại
You can look {up} this word online. | Bạn có thể tra từ này trên mạng. | over, down | look up = tra cứu
The English course {consists} of ten lessons. | Khóa học tiếng Anh gồm mười bài. | establishes, means | consist of = bao gồm
# Mệnh đề quan hệ xác định | Bổ sung thông tin cần thiết để biết đang nói về ai, cái gì; không có dấu phẩy
The student {who won the contest} speaks three languages. | Bạn học sinh thắng cuộc thi nói ba thứ tiếng. | which won the contest, who she won the contest
English is a language {which} many people use. | Tiếng Anh là ngôn ngữ nhiều người dùng. | who, whose
Words {that} come from other languages are borrowed words. | Từ đến từ ngôn ngữ khác là từ mượn. | who, they
The teacher {whose} accent is Australian is very funny. | Cô giáo có giọng Úc rất vui tính. | who, which
This is the dictionary which my dad {gave me}. | Đây là cuốn từ điển bố tặng tớ. | gave it me, gave me it | Đã có which thì không lặp lại it.
I have a friend {who lives} in Canada. | Tớ có một người bạn sống ở Ca-na-đa. | which lives, who live
# where, when | where: thay cho nơi chốn; when: thay cho thời gian
This is the school {where} I learned English. | Đây là ngôi trường nơi tớ học tiếng Anh. | which, when
I remember the day {when} I met my first foreign friend. | Tớ nhớ ngày gặp người bạn nước ngoài đầu tiên. | where, which
# Bỏ đại từ quan hệ | Bỏ được who, which, that khi chúng làm tân ngữ
The book {I am reading} is in English. | Cuốn sách tớ đang đọc bằng tiếng Anh. | who I am reading, I am reading it
The girl {we met} yesterday is from India. | Cô bé chúng tớ gặp hôm qua đến từ Ấn Độ. | which we met, we met her`,
    { pronunciation: { dung: "This is about pronunciation.", dungvi: "Hình này nói về cách phát âm." }, translate: { dung: "You translate a text like this.", dungvi: "Dịch một bài viết như thế này." }, copy: { dung: "The boy copies the girl's work.", dungvi: "Bạn nam chép bài của bạn nữ." }, "English lesson": { dung: "This is an English lesson.", dungvi: "Đây là giờ học tiếng Anh." }, bilingual: { dung: "She is bilingual.", dungvi: "Cô ấy nói được hai thứ tiếng." }, fluent: { dung: "He is fluent in English.", dungvi: "Bạn ấy nói tiếng Anh lưu loát." }, "three circles of English": { dung: "These are the three circles of English.", dungvi: "Đây là ba vòng tròn tiếng Anh." } });

  U(10, `
# khongian | Trái Đất trong vũ trụ
Earth | /ɜːθ/ | Trái Đất | - | trai-dat | *{Earth} is the only planet with liquid water on it. | Trái Đất là hành tinh duy nhất có nước lỏng trên bề mặt. | Mars, Habitat
Solar System | /ˈsəʊlə ˌsɪstəm/ | Hệ Mặt Trời | - | hemattroi | *There are eight planets in our {Solar System}. | Có tám hành tinh trong Hệ Mặt Trời. | food chain, grassland
orbit | /ˈɔːbɪt/ | quay quanh quỹ đạo | - | quydao | *Planets {orbit} the Sun. | Các hành tinh quay quanh Mặt Trời. | preserve, harm
outer space | /ˌaʊtə ˈspeɪs/ | ngoài vũ trụ | - | nguoitrenmattrang | *Astronauts travel to {outer space}. | Phi hành gia bay vào vũ trụ. | grassland, nature reserves
# tunhien | Thiên nhiên trên Trái Đất
ocean | /ˈəʊʃn/ | đại dương | - | daiduong | *The Pacific is the largest {ocean}. | Thái Bình Dương là đại dương lớn nhất. | grassland, pole
grassland | /ˈɡrɑːslænd/ | đồng cỏ | a | dongco | *Zebras and giraffes eat plants in the {grassland}. | Ngựa vằn và hươu cao cổ ăn cỏ cây trên đồng cỏ. | ocean, pole
South Pole | /ˌsaʊθ ˈpəʊl/ | Nam Cực | - | namcuc | *It's very cold at the {South Pole}, but penguins like it. | Nam Cực rất lạnh nhưng chim cánh cụt thích. | grassland, nature reserve
flora and fauna | /ˌflɔːrə ən ˈfɔːnə/ | hệ thực vật và động vật | - | dongthucvat | *The forest has rich {flora and fauna}: many plants and animals. | Khu rừng có hệ động thực vật phong phú. | water and air, pesticides
food chain | /ˈfuːd tʃeɪn/ | chuỗi thức ăn | a | chuoithucan | *Grass, rabbit, tiger: this is a {food chain}. | Cỏ, thỏ, hổ: đây là một chuỗi thức ăn. | nature reserve, landform
nature reserve | /ˈneɪtʃə rɪˌzɜːv/ | khu bảo tồn thiên nhiên | a | khubaoton | *Hunting is not allowed in the {nature reserve}. | Không được săn bắn trong khu bảo tồn. | food chain, orbit
# tacdong | Tác động của con người
pesticides | /ˈpestɪsaɪdz/ | thuốc trừ sâu | s | phunthuoc | *Farmers use {pesticides} to kill insects. | Nông dân dùng thuốc trừ sâu để diệt côn trùng. | food chains, oceans
fertilizer | /ˈfɜːtəlaɪzə/ | phân bón | 0 | phanbon | *{Fertilizer} helps plants grow faster. | Phân bón giúp cây lớn nhanh hơn. | Pesticide, Climate
cutting down trees | /ˌkʌtɪŋ daʊn ˈtriːz/ | chặt cây | - | chatcay | *{Cutting down trees} destroys animal habitats. | Chặt cây phá hủy nơi ở của động vật. | Planting trees, Observing birds
`, `
# Từ hay dùng | Từ không vẽ được thành hình
Forests are the natural {habitat} of many animals. | Rừng là môi trường sống tự nhiên của nhiều loài. | orbit, threat | habitat = môi trường sống
{Climate} change is making the Earth hotter. | Biến đổi khí hậu làm Trái Đất nóng lên. | Orbit, Liquid | climate change = biến đổi khí hậu
Pollution is a serious {threat} to wildlife. | Ô nhiễm là mối đe dọa nghiêm trọng với động vật hoang dã. | balance, landform | threat = mối đe dọa
Water is {essential} for life. | Nước rất cần thiết cho sự sống. | harmful, outer | essential = thiết yếu
We must keep the ecological {balance}. | Ta phải giữ cân bằng sinh thái. | threat, pole | ecological balance = cân bằng sinh thái
Mountains and valleys are {landforms}. | Núi và thung lũng là các dạng địa hình. | habitats, threats | landform = địa hình
Scientists {observe} birds through telescopes. | Nhà khoa học quan sát chim qua kính viễn vọng. | harm, orbit | observe = quan sát
# Mệnh đề quan hệ không xác định | Thêm thông tin phụ về người, vật đã rõ; có dấu phẩy; không dùng that
Mars, {which} is called the Red Planet, is very cold. | Sao Hỏa, còn gọi là hành tinh đỏ, rất lạnh. | that, who
My uncle, {who} is a scientist, studies volcanoes. | Chú tớ là nhà khoa học, nghiên cứu núi lửa. | that, which
Cuc Phuong, {which} is a national park, has many old trees. | Cúc Phương là vườn quốc gia, có nhiều cây cổ thụ. | where, that
Neil Armstrong, {who} walked on the Moon in 1969, was American. | Neil Armstrong, người đi trên Mặt Trăng năm 1969, là người Mỹ. | which, that
Ms Lan, {whose} son is my classmate, works for a nature reserve. | Cô Lan, có con học cùng lớp tớ, làm ở khu bảo tồn. | who, that
The Pacific, which {covers} a third of the Earth, is the largest ocean. | Thái Bình Dương phủ một phần ba Trái Đất, là đại dương lớn nhất. | it covers, cover
# Xác định hay không xác định? | Danh từ riêng, vật duy nhất: không xác định (có dấu phẩy, không dùng that)
Da Nang, {where} my aunt lives, has beautiful beaches. | Đà Nẵng, nơi cô tớ sống, có những bãi biển đẹp. | which, that
Animals {that} eat only plants are called herbivores. | Động vật chỉ ăn thực vật gọi là động vật ăn cỏ. | whose, where`,
    { "Solar System": { dung: "This is the Solar System.", dungvi: "Đây là Hệ Mặt Trời." }, orbit: { dung: "Planets orbit the Sun like this.", dungvi: "Các hành tinh quay quanh Mặt Trời như thế này." }, "outer space": { dung: "The astronaut is in outer space.", dungvi: "Phi hành gia ở ngoài vũ trụ." }, ocean: { dung: "This is an ocean.", dungvi: "Đây là đại dương." }, "South Pole": { dung: "This is the South Pole.", dungvi: "Đây là Nam Cực." }, "flora and fauna": { dung: "This picture shows flora and fauna.", dungvi: "Hình này có thực vật và động vật." }, "cutting down trees": { dung: "The problem here is cutting down trees.", dungvi: "Vấn đề ở đây là chặt cây." } });

  U(11, `
# thietbi | Thiết bị điện tử
3D printer | /ˌθriː ˈdiː ˌprɪntə/ | máy in 3D | a | mayin3d | *A {3D printer} can make a real toy, not just a picture. | Máy in 3D làm ra đồ chơi thật, không chỉ là hình. | camcorder, e-reader
camcorder | /ˈkæmkɔːdə/ | máy quay phim cầm tay | a | quayphim | *Use the {camcorder} to record our family party. | Dùng máy quay để quay buổi tiệc gia đình. | e-reader, 3D printer
e-reader | /ˈiː ˌriːdə/ | máy đọc sách điện tử | - | mayanhdocsach | *I have hundreds of books on my {e-reader}. | Máy đọc sách của tớ có hàng trăm cuốn sách. | camcorder, smartwatch
portable music player | /ˌpɔːtəbl ˈmjuːzɪk ˌpleɪə/ | máy nghe nhạc cầm tay | a | maynghenhac | *She listens to songs on her {portable music player}. | Bạn ấy nghe nhạc bằng máy nghe nhạc cầm tay. | camcorder, 3D printer
robotic vacuum cleaner | /rəʊˌbɒtɪk ˈvækjuəm ˌkliːnə/ | rô-bốt hút bụi | a | robothutbui | *The {robotic vacuum cleaner} cleans the floor by itself. | Rô-bốt hút bụi tự lau dọn sàn nhà. | smartwatch, camcorder
smartwatch | /ˈsmɑːtwɒtʃ/ | đồng hồ thông minh | a | donghothongminh | *A {smartwatch} on your wrist can check your heart. | Đồng hồ thông minh trên cổ tay theo dõi được nhịp tim. | 3D printer, camcorder
touchscreen | /ˈtʌtʃskriːn/ | màn hình cảm ứng | a | mannhincamung | *Touch the picture on the {touchscreen} to open it. | Chạm vào hình trên màn hình cảm ứng để mở. | leaflet, camcorder
wireless earphones | /ˌwaɪələs ˈɪəfəʊnz/ | tai nghe không dây | s | tainghekd | *These {wireless earphones} don't have any cables. | Tai nghe không dây này không có dây cáp. | touchscreens, leaflets
VR headset | /ˌviː ˈɑː ˌhedset/ | kính thực tế ảo | a | kinhvr | *With a {VR headset}, you can walk in a virtual world. | Đeo kính thực tế ảo, bạn đi trong thế giới ảo. | leaflet, camcorder
# chatlieu | Chất liệu và khác
copper | /ˈkɒpə/ | đồng | 0 | dongdo | *Electric wires are made of {copper}. | Dây điện làm bằng đồng. | cardboard, rubber
steel | /stiːl/ | thép | 0 | thep | *Bridges need strong {steel}. | Cầu cần thép chắc khỏe. | cardboard, rubber
rubber | /ˈrʌbə/ | cao su | 0 | ungcaosu | *Boots and tyres are made of {rubber}. | Ủng và lốp xe làm bằng cao su. | copper, steel
cardboard | /ˈkɑːdbɔːd/ | bìa các-tông | 0 | thungcarton | *The phone comes in a {cardboard} box. | Điện thoại được đựng trong hộp bìa các-tông. | copper, steel
leaflet | /ˈliːflət/ | tờ rơi | a | totay-roi | *This {leaflet} tells you about the phone sale. | Tờ rơi này nói về đợt giảm giá điện thoại. | touchscreen, camcorder
`, `
# Từ hay dùng | Từ không vẽ được thành hình
This laptop is light and {portable}. | Máy tính này nhẹ và dễ mang theo. | heavy, virtual | portable = dễ mang theo
Her new glasses are very {stylish}. | Kính mới của bạn ấy rất hợp thời trang. | wireless, ugly | stylish = hợp thời trang
In the {virtual} museum, you can see paintings online. | Ở bảo tàng ảo, bạn xem tranh qua mạng. | copper, portable | virtual = ảo
Cans of soft drink are made of {aluminium}. | Lon nước ngọt làm bằng nhôm. | rubber, cardboard | aluminium = nhôm
The machine {sucks} up dust from the floor. | Máy hút bụi trên sàn. | touches, prints | suck up = hút
# Suggest, advise, recommend + V-ing | gợi ý, khuyên làm gì
I suggest {buying} a cheaper phone. | Tớ gợi ý mua điện thoại rẻ hơn. | to buy, buy
She recommended {reading} the reviews first. | Bạn ấy khuyên đọc đánh giá trước. | to read, read
He advised {turning off} the device at night. | Anh ấy khuyên tắt thiết bị vào ban đêm. | turn off, turned off
They suggested {going} to the electronics shop. | Họ gợi ý đến cửa hàng điện tử. | to go, went
# Suggest, advise, recommend + (that) + S + (should) + động từ nguyên | động từ sau should luôn là nguyên mẫu, kể cả với he, she, it
I suggest that he {should get} a new battery. | Tớ gợi ý bạn ấy nên mua pin mới. | should gets, getting
She recommends that we {should try} the e-reader. | Bạn ấy khuyên chúng tớ nên thử máy đọc sách. | should trying, tried
The shop assistant advised that she {should not buy} the old model. | Nhân viên khuyên cô ấy không nên mua mẫu cũ. | should not buys, not should buy
Dad suggests that Nam {use} his smartwatch when jogging. | Bố gợi ý Nam dùng đồng hồ thông minh khi chạy bộ. | uses, using
# Advise + người + to V | advise dùng được với người; suggest thì không
The doctor advised me {to rest} my eyes. | Bác sĩ khuyên tớ cho mắt nghỉ ngơi. | resting, rest
My teacher advised us {not to use} phones in class. | Cô khuyên chúng tớ không dùng điện thoại trong lớp. | not using, to not using
Mum {advised} me to save money. | Mẹ khuyên tớ tiết kiệm tiền. | suggested, said`,
    { "e-reader": { dung: "This is an e-reader.", dungvi: "Đây là máy đọc sách điện tử." } });

  U(12, `
# nghe | Nghề nghiệp
mechanic | /məˈkænɪk/ | thợ máy | a | tho-suamay | *The {mechanic} is repairing my dad's car. | Bác thợ máy đang sửa xe của bố tớ. | tailor, cashier
software engineer | /ˈsɒftweə ˌendʒɪˌnɪə/ | kĩ sư phần mềm | a | kysuphanmem | *A {software engineer} writes computer programs. | Kĩ sư phần mềm viết chương trình máy tính. | tailor, surgeon
surgeon | /ˈsɜːdʒən/ | bác sĩ phẫu thuật | a | bspt | *The {surgeon} is operating on a patient. | Bác sĩ phẫu thuật đang mổ cho bệnh nhân. | bartender, tailor
cashier | /kæˈʃɪə/ | nhân viên thu ngân | a | thungan | *Pay the {cashier} at the front of the shop. | Hãy trả tiền cho thu ngân ở phía trước cửa hàng. | surgeon, mechanic
tailor | /ˈteɪlə/ | thợ may (đo) | a | thomayvest | *The {tailor} made this suit for my father. | Bác thợ may đã may bộ vét này cho bố tớ. | surgeon, cashier
garment worker | /ˈɡɑːmənt ˌwɜːkə/ | công nhân may | a | thomay | *The {garment worker} sews hundreds of shirts a day. | Công nhân may khâu hàng trăm cái áo mỗi ngày. | bartender, surgeon
assembly worker | /əˈsembli ˌwɜːkə/ | công nhân lắp ráp | - | thodaychuyen | *An {assembly worker} puts parts of phones together in a factory. | Công nhân lắp ráp ghép các bộ phận điện thoại trong nhà máy. | surgeon, bartender
bartender | /ˈbɑːtendə/ | người pha chế | a | phache | *The {bartender} makes fruit drinks for the guests. | Người pha chế làm đồ uống trái cây cho khách. | mechanic, tailor
hairdresser | /ˈheədresə/ | thợ làm tóc | a | lamtoc | *The {hairdresser} cut my hair too short! | Thợ làm tóc cắt tóc tớ ngắn quá! | cashier, mechanic
chef | /ʃef/ | đầu bếp | a | nghedaubep | *The {chef} cooks for a five-star hotel. | Đầu bếp nấu ăn cho khách sạn năm sao. | cashier, surgeon
agricultural engineer | /ˌæɡrɪˌkʌltʃərəl ˌendʒɪˈnɪə/ | kĩ sư nông nghiệp | - | nongnghiepcao | *An {agricultural engineer} helps farmers grow better crops. | Kĩ sư nông nghiệp giúp nông dân trồng cây tốt hơn. | tailor, bartender
`, `
# Từ hay dùng | Từ không vẽ được thành hình
He goes to a {vocational} school to learn cooking. | Bạn ấy học trường nghề để học nấu ăn. | repetitive, primary | vocational = thuộc dạy nghề
The work is {repetitive}. You do the same thing all day. | Công việc lặp đi lặp lại, cả ngày làm một việc. | decisive, well-paid | repetitive = lặp đi lặp lại
Being a surgeon is a {demanding} job. It takes a lot of effort. | Làm bác sĩ phẫu thuật rất vất vả, tốn nhiều công sức. | lazy, easy | demanding = đòi hỏi cao
Software engineers are {well-paid}. They earn a lot. | Kĩ sư phần mềm được trả lương cao. | repetitive, vocational | well-paid = lương cao
A good leader must be {decisive}. | Người lãnh đạo giỏi phải quyết đoán. | repetitive, vocational | decisive = quyết đoán
Ask her about history. She's very {knowledgeable}. | Cứ hỏi cô ấy về lịch sử, cô ấy hiểu biết rộng. | well-paid, lazy | knowledgeable = hiểu biết rộng
We learn by doing in this {hands-on} course. | Khóa học thực hành này học bằng cách làm. | boring, decisive | hands-on = thực hành
# Mệnh đề nhượng bộ | although, though, even though + mệnh đề: mặc dù
{Although} the job is hard, she loves it. | Dù công việc vất vả, cô ấy vẫn yêu nó. | Because, So
He became a chef {though} his parents wanted a doctor. | Anh ấy làm đầu bếp dù bố mẹ muốn anh làm bác sĩ. | because, so
{Even though} he was tired, he kept working. | Dù mệt, anh ấy vẫn làm tiếp. | Because, So that
# Mệnh đề chỉ nguyên nhân | because, since, as + mệnh đề: bởi vì
She wants to be a surgeon {because} she likes helping people. | Bạn ấy muốn làm bác sĩ phẫu thuật vì thích giúp người. | although, so
{Since} he is good at maths, he will study engineering. | Vì giỏi Toán, bạn ấy sẽ học kĩ thuật. | Although, So
{As} it was late, the shop was closed. | Vì đã muộn, cửa hàng đóng cửa. | Although, So
# Mệnh đề chỉ kết quả | so + tính từ, trạng từ + that; such + (a / an) + tính từ + danh từ + that: đến nỗi
The job was {so} boring that he left. | Việc chán đến nỗi anh ấy nghỉ. | such, too
It was {such} a good job that everyone applied. | Việc tốt đến nỗi ai cũng nộp đơn. | so, very
She works so {hard} that she never has free time. | Cô ấy làm việc chăm đến nỗi không có lúc rảnh. | hardly, a hard
He spoke so fast that I {couldn't} understand. | Anh ấy nói nhanh đến nỗi tôi không hiểu. | can't to, could
They are such skilled workers {that} the boss pays them well. | Họ là công nhân giỏi đến nỗi sếp trả lương cao. | so, because`,
    { "assembly worker": { dung: "This is an assembly worker.", dungvi: "Đây là công nhân lắp ráp." }, "agricultural engineer": { dung: "This is an agricultural engineer.", dungvi: "Đây là kĩ sư nông nghiệp." }});

  boUnit("tieng-anh-9", { so: 10, xepMax: 10, be: true, on: 3 });
})();

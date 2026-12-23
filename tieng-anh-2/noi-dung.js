/* Nội dung 16 unit Tiếng Anh 2 (cách ghi ở ../starters/bai.js). Tên unit và từ theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo. */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["pasta", "This is pasta.", "Đây là mì Ý."], ["popcorn", "This is popcorn.", "Đây là bỏng ngô."], ["sand", "This is sand.", "Đây là cát."], ["sea", "This is the sea.", "Đây là biển."],
   ["juice", "This is juice.", "Đây là nước ép."], ["jelly", "This is jelly.", "Đây là thạch."], ["jam", "This is jam.", "Đây là mứt."], ["yogurt", "This is yogurt.", "Đây là sữa chua."],
   ["sliding", "He's sliding.", "Bạn ấy đang trượt cầu trượt."], ["riding", "He's riding a bike.", "Bạn ấy đang đi xe đạp."], ["driving", "He's driving a car.", "Bạn ấy đang lái ô tô."],
   ["brother", "This is my brother.", "Đây là anh (em) trai của tớ."], ["sister", "This is my sister.", "Đây là chị (em) gái của tớ."], ["grandmother", "This is my grandmother.", "Đây là bà của tớ."], ["zoo", "This is a zoo.", "Đây là một sở thú."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  ["eleven mười một", "twelve mười hai", "thirteen mười ba", "fourteen mười bốn", "fifteen mười lăm", "sixteen mười sáu", "seventeen mười bảy", "eighteen mười tám", "nineteen mười chín", "twenty hai mươi"].forEach(function (x) {
    var w = x.split(" ")[0]; them[w] = { dung: "This is number " + w + ".", dungvi: "Đây là số " + x.slice(w.length + 1) + "." };
  });
  them["yo-yos"] = { loai: ["nghe", "nhin", "ds", "dien"] };   /* có dấu gạch nối: không xếp chữ */
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["bike riding", "sail sea", "sand sea", "river sea", "box square", "ox zebu", "van driving", "brother sliding", "brother riding", "brother driving", "sister sliding", "yogurt grapes", "yogurt jelly", "juice grapes", "question quiz"].forEach(function (c) {
    c = c.split(" "); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  var U = function (n, bang, np) { taoBai("unit-" + n, bang, them, np, "tieng-anh-2"); };

  U(1, `
# tu | Chữ P p
pasta | /ˈpæstə/ | mì Ý | - | pasta | *The {pasta} is yummy. | Món mì Ý ngon tuyệt. | popcorn, pizza
popcorn | /ˈpɒpkɔːn/ | bỏng ngô | - | popcorn | *The {popcorn} is yummy. | Bỏng ngô ngon tuyệt. | pizza, pasta
pizza | /ˈpiːtsə/ | bánh pizza | a | pizza | *The {pizza} is yummy. | Bánh pizza ngon tuyệt. | pasta, popcorn`, `
# The … is yummy. | The … is yummy. = Món … ngon tuyệt
The pizza {is} yummy. | Bánh pizza ngon tuyệt. | am, I
The popcorn is {yummy}. | Bỏng ngô ngon tuyệt. | pasta, like
I {like} pasta. | Tớ thích mì Ý. | is, am`);

  U(2, `
# tu | Chữ K k
bike | /baɪk/ | xe đạp | a | bike | *This is my {bike}. | Đây là xe đạp của tớ. | kite, kitten
kite | /kaɪt/ | con diều | a | kite | *This is my {kite}. | Đây là con diều của tớ. | kitten, bike
kitten | /ˈkɪtn/ | mèo con | a | kitten | *This is my {kitten}. | Đây là mèo con của tớ. | bike, kite`, `
# He's flying a kite. | Is he flying a kite? = Bạn nam đang thả diều à?; Yes, he is. / No, he isn't. = Đúng thế. / Không phải.
She's {flying} a kite. | Bạn nữ đang thả diều. | riding, bike
He's {riding} a bike. | Bạn nam đang đi xe đạp. | flying, kite
{Is} he flying a kite? | Bạn nam đang thả diều à? | Are, Am
Is she riding a bike? – Yes, she {is}. | Bạn nữ đang đi xe đạp à? – Đúng thế. | isn't, am`);

  U(3, `
# tu | Chữ S s
sail | /seɪl/ | cánh buồm | a | sail | *Let's look at the {sail}! | Mình cùng ngắm cánh buồm nhé! | kite, sand
sand | /sænd/ | cát | - | sand | *Let's play on the {sand}! | Mình cùng chơi trên cát nhé! | kite, sail
sea | /siː/ | biển | - | sea | *Let's look at the {sea}! | Mình cùng ngắm biển nhé! | bike, kitten`, `
# Let's …! | Let's …! = Mình cùng … nhé!
{Let's} look at the sea! | Mình cùng ngắm biển nhé! | He's, She's
Let's {play} on the sand! | Mình cùng chơi trên cát nhé! | playing, is
Let's look {at} the sail! | Mình cùng ngắm cánh buồm nhé! | a, is`);

  U(4, `
# tu | Chữ R r
rainbow | /ˈreɪnbəʊ/ | cầu vồng | a | rainbow | *I can see a {rainbow}. | Tớ nhìn thấy một cái cầu vồng. | river, road
river | /ˈrɪvə/ | dòng sông | a | river | *I can see a {river}. | Tớ nhìn thấy một dòng sông. | road, rainbow
road | /rəʊd/ | con đường | a | road | *I can see a {road}. | Tớ nhìn thấy một con đường. | rainbow, river`, `
# What can you see? | What can you see? = Bạn nhìn thấy gì?; I can see … = Tớ nhìn thấy …
{What} can you see? | Bạn nhìn thấy gì? | Let's, I
What can you {see}? | Bạn nhìn thấy gì? | is, river
I {can} see a rainbow. | Tớ nhìn thấy một cái cầu vồng. | am, is`);

  U(5, `
# tu | Chữ Qu qu
question | /ˈkwestʃən/ | câu hỏi | a | question | *He's answering a {question}. | Bạn ấy đang trả lời một câu hỏi. | square, kite
quiz | /kwɪz/ | bài đố vui | a | quiz | *She's doing a {quiz}. | Bạn ấy đang làm một bài đố vui. | square, bike
square | /skweə/ | hình vuông | a | square | *He's colouring a {square}. | Bạn ấy đang tô màu một hình vuông. | question, quiz`, `
# What's he doing? | What's he doing? = Bạn nam đang làm gì?; What's she doing? = Bạn nữ đang làm gì?
What's {she} doing? | Bạn nữ đang làm gì? | he, I
What's he {doing}? | Bạn nam đang làm gì? | see, quiz
{He's} doing a quiz. | Bạn nam đang làm một bài đố vui. | She's, I'm
She's {colouring} a square. | Bạn nữ đang tô màu một hình vuông. | flying, riding`);

  U(6, `
# tu | Chữ X x
box | /bɒks/ | cái hộp | a | box | *There's a {box}. | Có một cái hộp. | fox, ox
fox | /fɒks/ | con cáo | a | fox | *There's a {fox}. | Có một con cáo. | ox, box
ox | /ɒks/ | con bò đực | a | ox | *There's an {ox}. | Có một con bò đực. | fox, box`, `
# Is there a …? | Is there a …? = Có một … không?; Yes, there is. = Có; No, there isn't. = Không có
{Is} there a fox? | Có một con cáo không? | Are, Am
Is there a box? – Yes, there {is}. | Có một cái hộp không? – Có. | isn't, am
Is there a fox? – No, there {isn't}. | Có một con cáo không? – Không có. | is, am
There's {an} ox. | Có một con bò đực. | a, is`);

  U(7, `
# tu | Chữ J j
jam | /dʒæm/ | mứt | - | jam | *Pass me the {jam}, please. | Đưa giúp tớ lọ mứt nhé. | jelly, juice
jelly | /ˈdʒeli/ | thạch | - | jelly | *Pass me the {jelly}, please. | Đưa giúp tớ đĩa thạch nhé. | juice, jam
juice | /dʒuːs/ | nước ép | - | juice | *Pass me the {juice}, please. | Đưa giúp tớ nước ép nhé. | jam, jelly`, `
# Pass me the …, please. | Pass me the …, please. = Đưa giúp tớ … nhé; Here you are. = Của bạn đây
{Pass} me the jam, please. | Đưa giúp tớ lọ mứt nhé. | Is, See
Pass me the jelly, {please}. | Đưa giúp tớ đĩa thạch nhé. | yummy, doing
Pass {me} the juice, please. | Đưa giúp tớ nước ép nhé. | I, he
Here you {are}. | Của bạn đây. | is, am`);

  U(8, `
# tu | Chữ V v
van | /væn/ | xe tải nhỏ | a | van | *I can draw a {van}. | Tớ biết vẽ xe tải nhỏ. | village, volleyball
village | /ˈvɪlɪdʒ/ | ngôi làng | a | houses | *I can draw a {village}. | Tớ biết vẽ ngôi làng. | volleyball, van
volleyball | /ˈvɒlibɔːl/ | bóng chuyền | a | volleyball | *I can draw a {volleyball}. | Tớ biết vẽ quả bóng chuyền. | van, village`, `
# Can you draw a …? | Can you draw a …? = Bạn có biết vẽ … không?; Yes, I can. = Có; No, I can't. = Không
{Can} you draw a van? | Bạn có biết vẽ xe tải nhỏ không? | Is, Am
Can you draw a village? – Yes, I {can}. | Bạn có biết vẽ ngôi làng không? – Có. | can't, am
Can you draw a kitten? – No, I {can't}. | Bạn có biết vẽ mèo con không? – Không. | can, is
Can you {draw} a fox? | Bạn có biết vẽ con cáo không? | pass, is`);

  U(9, `
# tu | Chữ Y y
yams | /jæmz/ | khoai lang | s | yam*3 | *I want some {yams}. | Tớ muốn mua khoai lang. | yogurt, yo-yos
yogurt | /ˈjɒɡət/ | sữa chua | - | yogurt | *I want some {yogurt}. | Tớ muốn mua sữa chua. | yams, yo-yos
yo-yos | /ˈjəʊjəʊz/ | đồ chơi yo-yo | s | yoyo*3 | *I want some {yo-yos}. | Tớ muốn mua mấy cái yo-yo. | yogurt, yams`, `
# What do you want? | What do you want? = Bạn muốn gì?; I want some … = Tớ muốn mua (một ít) …
What {do} you want? | Bạn muốn gì? | is, am
What do you {want}? | Bạn muốn gì? | doing, yams
I {want} some yogurt. | Tớ muốn mua sữa chua. | am, can
I want {some} yams. | Tớ muốn mua khoai lang. | a, an`);

  U(10, `
# tu | Chữ Z z
zebra | /ˈzebrə/ | ngựa vằn | a | zebra | *I like the {zebra}. | Tớ thích con ngựa vằn. | zebu, zoo
zebu | /ˈziːbuː/ | bò u (bò có bướu) | a | zebu | *I like the {zebu}. | Tớ thích con bò u. | zoo, zebra
zoo | /zuː/ | sở thú | a | zoo | *I like the {zoo}. | Tớ thích sở thú. | zebra, zebu`, `
# Do you like the …? | Do you like the …? = Bạn có thích … không?; Yes, I do. = Có; No, I don't. = Không
{Do} you like the zoo? | Bạn có thích sở thú không? | Is, Am
Do you {like} the zebra? | Bạn có thích con ngựa vằn không? | doing, are
Do you like the zebu? – Yes, I {do}. | Bạn có thích con bò u không? – Có. | don't, am
Do you like the zoo? – No, I {don't}. | Bạn có thích sở thú không? – Không. | do, is`);

  U(11, `
# tu | Chữ I i
driving | /ˈdraɪvɪŋ/ | đang lái xe | - | driving | *He's {driving} a car. | Bạn ấy đang lái ô tô. | sliding, riding
riding | /ˈraɪdɪŋ/ | đang đạp xe | - | riding | *He's {riding} a bike. | Bạn ấy đang đi xe đạp. | driving, sliding
sliding | /ˈslaɪdɪŋ/ | đang trượt cầu trượt | - | sliding | *He's {sliding}. | Bạn ấy đang trượt cầu trượt. | kitten, zebra`, `
# What are they doing? | What are they doing? = Các bạn ấy đang làm gì?; They're … = Các bạn ấy đang …
What are {they} doing? | Các bạn ấy đang làm gì? | he, she
What {are} they doing? | Các bạn ấy đang làm gì? | is, am
{They're} riding bikes. | Các bạn ấy đang đi xe đạp. | He's, I'm
They're {driving} cars. | Các bạn ấy đang lái ô tô. | flying, sliding`);

  U(12, `
# tu | Chữ A a
cake | /keɪk/ | bánh ngọt | a | cake | *The {cake} is yummy. | Cái bánh ngọt ngon tuyệt. | table, zebra
grapes | /ɡreɪps/ | nho | s | grapes | *I want some {grapes}. | Tớ muốn mua nho. | cake, table
table | /ˈteɪbl/ | cái bàn | a | table | *Look at the {table}. | Hãy nhìn cái bàn. | cake, grapes`, `
# The … is on the table. | on = ở trên; is dùng cho một vật; are dùng cho nhiều vật
The cake is {on} the table. | Cái bánh ngọt ở trên bàn. | a, are
The cake {is} on the table. | Cái bánh ngọt ở trên bàn. | are, am
The grapes {are} on the table. | Chùm nho ở trên bàn. | is, am
Is the cake on the table? – Yes, it {is}. | Cái bánh ngọt ở trên bàn à? – Đúng thế. | isn't, are`);

  U(13, `
# tu | Số 11–15
eleven | /ɪˈlevn/ | số mười một | - | n11 | *It's {eleven}. | Đó là số mười một. | twelve, fifteen
twelve | /twelv/ | số mười hai | - | n12 | *It's {twelve}. | Đó là số mười hai. | eleven, thirteen
thirteen | /ˌθɜːˈtiːn/ | số mười ba | - | n13 | *It's {thirteen}. | Đó là số mười ba. | fourteen, twelve
fourteen | /ˌfɔːˈtiːn/ | số mười bốn | - | n14 | *It's {fourteen}. | Đó là số mười bốn. | fifteen, thirteen
fifteen | /ˌfɪfˈtiːn/ | số mười lăm | - | n15 | *It's {fifteen}. | Đó là số mười lăm. | fourteen, eleven`, `
# What number is it? | What number is it? = Đó là số mấy?; It's … = Đó là số …
What {number} is it? | Đó là số mấy? | table, want
{What} number is it? | Đó là số mấy? | Let's, Can
What number is it? – It's {twelve}. | Đó là số mấy? – Đó là số mười hai. | eleven, fifteen
What number is it? – {It's} eleven. | Đó là số mấy? – Đó là số mười một. | He's, I'm`);

  U(14, `
# tu | Âm er: brother, sister
brother | /ˈbrʌðə/ | anh trai / em trai | - | brother | *He's my {brother}. | Đó là anh (em) trai của tớ. | sister, grandmother
sister | /ˈsɪstə/ | chị gái / em gái | - | sister | *She's my {sister}. | Đó là chị (em) gái của tớ. | grandmother, brother
grandmother | /ˈɡrænmʌðə/ | bà | - | grandmother | *She's my {grandmother}. | Đó là bà của tớ. | brother, sister
# so | Số 16–20
sixteen | /ˌsɪksˈtiːn/ | số mười sáu | - | n16 | *It's {sixteen}. | Đó là số mười sáu. | seventeen, twenty
seventeen | /ˌsevnˈtiːn/ | số mười bảy | - | n17 | *It's {seventeen}. | Đó là số mười bảy. | sixteen, nineteen
eighteen | /ˌeɪˈtiːn/ | số mười tám | - | n18 | *It's {eighteen}. | Đó là số mười tám. | twenty, sixteen
nineteen | /ˌnaɪnˈtiːn/ | số mười chín | - | n19 | *It's {nineteen}. | Đó là số mười chín. | eighteen, seventeen
twenty | /ˈtwenti/ | số hai mươi | - | n20 | *It's {twenty}. | Đó là số hai mươi. | nineteen, eighteen`, `
# How old is your …? | How old is your …? = … của bạn bao nhiêu tuổi?; He's … (nam); She's … (nữ)
How {old} is your brother? | Anh trai bạn bao nhiêu tuổi? | number, doing
{How} old is your sister? | Chị gái bạn bao nhiêu tuổi? | What, Can
How old is your brother? – {He's} nineteen. | Anh trai bạn bao nhiêu tuổi? – Anh ấy mười chín tuổi. | She's, I'm
How old is your sister? – {She's} eighteen. | Chị gái bạn bao nhiêu tuổi? – Chị ấy mười tám tuổi. | He's, I'm`);

  U(15, `
# tu | Chữ Sh sh
shirts | /ʃɜːts/ | những cái áo sơ mi | s | shirts | *Look at the {shirts}. | Hãy nhìn những cái áo sơ mi. | shoes, shorts
shoes | /ʃuːz/ | giày | s | shoes*2 | *Look at the {shoes}. | Hãy nhìn đôi giày. | shorts, shirts
shorts | /ʃɔːts/ | quần soóc, quần đùi | s | shorts | *Look at the {shorts}. | Hãy nhìn cái quần soóc. | shirts, shoes`, `
# Where are the …? | Where are the …? = … ở đâu?; Over there. = Ở đằng kia
{Where} are the shoes? | Đôi giày ở đâu? | What, Can
Where {are} the shirts? | Những cái áo sơ mi ở đâu? | is, am
Where are the shorts? – Over {there}. | Cái quần soóc ở đâu? – Ở đằng kia. | the, they`);

  U(16, `
# tu | Chữ T t
blanket | /ˈblæŋkɪt/ | cái chăn | a | blanket | *I have a {blanket}. | Tớ có một cái chăn. | teapot, tent
teapot | /ˈtiːpɒt/ | ấm trà | a | teapot | *I have a {teapot}. | Tớ có một cái ấm trà. | tent, blanket
tent | /tent/ | cái lều | a | tent | *I have a {tent}. | Tớ có một cái lều. | blanket, teapot`, `
# Is the … near the …? | near = ở gần; in = ở trong; on = ở trên; Yes, it is. / No, it isn't. = Đúng thế. / Không phải.
Is the teapot {near} the tent? | Cái ấm trà ở gần cái lều à? | on, in
Is the blanket {in} the tent? | Cái chăn ở trong lều à? | near, on
Is the blanket near the tent? – Yes, it {is}. | Cái chăn ở gần cái lều à? – Đúng thế. | isn't, are
Is the teapot in the tent? – No, it {isn't}. | Cái ấm trà ở trong lều à? – Không phải. | is, are`);

  boUnit("tieng-anh-2", { so: 10, xepMax: 8, be: true });
})();

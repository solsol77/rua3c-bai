/* Nội dung 16 unit Tiếng Anh 1 (cách ghi ở ../starters/bai.js). Tên unit và từ theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["red", "It is red.", "Nó màu đỏ."], ["chicken", "This is chicken.", "Đây là thịt gà."], ["chips", "These are chips.", "Đây là khoai tây chiên."], ["milk", "This is milk.", "Đây là sữa."],
   ["mother", "This is a mother.", "Đây là một người mẹ."], ["father", "This is a father.", "Đây là một người bố."], ["running", "He is running.", "Bạn ấy đang chạy."], ["washing", "She is washing her hands.", "Bạn ấy đang rửa tay."],
   ["sun", "This is the sun.", "Đây là mặt trời."], ["water", "This is water.", "Đây là nước."], ["hair", "This is my hair.", "Đây là tóc của tớ."], ["head", "This is my head.", "Đây là đầu của tớ."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  ["one một", "two hai", "three ba", "four bốn", "five năm", "six sáu", "seven bảy", "eight tám", "nine chín", "ten mười"].forEach(function (x) { x = x.split(" "); them[x[0]] = { dung: "This is number " + x[0] + ".", dungvi: "Đây là số " + x[1] + "." }; });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["head hair", "head face", "hair face", "face father", "face mother", "face girl", "father head", "father hair", "mother head", "mother hair", "girl head", "girl hair", "girl mother", "hair washing", "head washing", "face washing", "girl washing", "hand washing", "running head", "running hair", "running face",
   "ball football", "lake water", "lake duck", "washing water", "garden gate", "milk water"
  ].concat(["apple", "bag", "ball", "book", "can", "car", "chips", "cup", "top", "truck"].map(function (x) { return "red " + x; }),   /* hình có màu đỏ nên "It is red." cũng đúng */
    [].concat.apply([], ["one", "two", "three", "four", "five"].map(function (x) { return ["clocks", "locks", "mops", "pots", "lemons", "bananas", "nuts"].map(function (y) { return x + " " + y; }); }))
  ).forEach(function (c) {
    c = c.split(" "); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  var U = function (n, bang, np) { taoBai("unit-" + n, bang, them, np, "tieng-anh-1"); };

  U(1, `
# tu | Chữ B b
ball | /bɔːl/ | quả bóng | a | ball | *This is a {ball}. | Đây là một quả bóng. | bike, book
bike | /baɪk/ | xe đạp | a | bike | *This is a {bike}. | Đây là một chiếc xe đạp. | ball, book
book | /bʊk/ | quyển sách | a | book | *This is a {book}. | Đây là một quyển sách. | ball, bike`, `
# Hi – Bye | Hi = xin chào; Bye = tạm biệt; I'm … = Tớ là …
{Hi}, I'm Bill. | Xin chào, tớ là Bill. | Bye, Book
It's time to go. {Bye}, Bill! | Đến giờ về rồi. Tạm biệt Bill nhé! | Hi, Ball
Hi, {I'm} Ben. | Xin chào, tớ là Ben. | Bye, Bike`);

  U(2, `
# tu | Chữ C c
cake | /keɪk/ | bánh ngọt | a | cake | *I have a {cake}. | Tớ có một cái bánh ngọt. | car, cat
car | /kɑː/ | ô tô | a | car | *I have a {car}. | Tớ có một chiếc ô tô. | cat, cup
cat | /kæt/ | con mèo | a | cat | *I have a {cat}. | Tớ có một con mèo. | cup, cake
cup | /kʌp/ | cái cốc, cái tách | a | cup | *I have a {cup}. | Tớ có một cái cốc. | cake, car`, `
# I have a … | I have a … = Tớ có một …
I {have} a car. | Tớ có một chiếc ô tô. | am, is
{I} have a cat. | Tớ có một con mèo. | A, Is
I have {a} cake. | Tớ có một cái bánh ngọt. | am, I`);

  U(3, `
# tu | Chữ A a
apple | /ˈæpl/ | quả táo | a | apple | *This is my {apple}. | Đây là quả táo của tớ. | bag, can
bag | /bæɡ/ | cái cặp, cái túi | a | bag | *This is my {bag}. | Đây là cái cặp của tớ. | hat, apple
can | /kæn/ | cái lon, cái hộp thiếc | a | can | *This is my {can}. | Đây là cái lon của tớ. | hat, bag
hat | /hæt/ | cái mũ | a | hat | *This is my {hat}. | Đây là cái mũ của tớ. | can, apple`, `
# This is my … | This is my … = Đây là … của tớ
This is {my} bag. | Đây là cái cặp của tớ. | I, am
{This} is my hat. | Đây là cái mũ của tớ. | I, My
This {is} my apple. | Đây là quả táo của tớ. | am, have`);

  U(4, `
# tu | Chữ D d
desk | /desk/ | bàn học | a | desk | *This is a {desk}. | Đây là một cái bàn học. | door, duck
dog | /dɒɡ/ | con chó | a | dog | *This is a {dog}. | Đây là một con chó. | duck, desk
door | /dɔː/ | cánh cửa | a | door | *This is a {door}. | Đây là một cánh cửa. | desk, dog
duck | /dʌk/ | con vịt | a | duck | *This is a {duck}. | Đây là một con vịt. | dog, door`, `
# This is a … | This is a … = Đây là một …; on = ở trên; near = ở gần
This is {a} desk. | Đây là một cái bàn học. | an, I
The cat is {on} the desk. | Con mèo ở trên bàn học. | near, a
The dog is {near} the door. | Con chó ở gần cánh cửa. | on, my
{This} is a duck. | Đây là một con vịt. | I, A`);

  U(5, `
# tu | Chữ I i
chicken | /ˈtʃɪkɪn/ | thịt gà | - | drumstick | *I like {chicken}. | Tớ thích thịt gà. | fish, chips
chips | /tʃɪps/ | khoai tây chiên | - | chips | *I like {chips}. | Tớ thích khoai tây chiên. | milk, fish
fish | /fɪʃ/ | cá | a | fish | *I like {fish}. | Tớ thích cá. | chicken, milk
milk | /mɪlk/ | sữa | - | milk | *I like {milk}. | Tớ thích sữa. | chips, chicken`, `
# I like … | I like … = Tớ thích …
I {like} milk. | Tớ thích sữa. | am, is
{I} like chips. | Tớ thích khoai tây chiên. | Is, A
I {like} fish. | Tớ thích cá. | have, am`);

  U(6, `
# tu | Chữ E e
bell | /bel/ | cái chuông | a | bell | *This is a {bell}. | Đây là một cái chuông. | pen, pencil
pen | /pen/ | bút mực, bút bi | a | pen | *This is a {pen}. | Đây là một cái bút. | bell, pencil
pencil | /ˈpensl/ | bút chì | a | pencil | *This is a {pencil}. | Đây là một cái bút chì. | pen, bell
red | /red/ | màu đỏ | - | red | *It's {red}. | Nó màu đỏ. | pen, bell`, `
# It's a red … | It's a red … = Đó là một … màu đỏ. Từ chỉ màu đứng trước đồ vật.
It's a {red} pen. | Đó là một cái bút màu đỏ. | bell, milk
{It's} a red pencil. | Đó là một cái bút chì màu đỏ. | I'm, I
It's {a} red desk. | Đó là một cái bàn học màu đỏ. | an, am`);

  U(7, `
# tu | Chữ G g
garden | /ˈɡɑːdn/ | khu vườn | a | garden | *This is a {garden}. | Đây là một khu vườn. | goat, girl
gate | /ɡeɪt/ | cái cổng | a | gate | *There's a {gate}. | Có một cái cổng. | goat, girl
girl | /ɡɜːl/ | bạn gái | a | girl | *There's a {girl}. | Có một bạn gái. | gate, goat
goat | /ɡəʊt/ | con dê | a | goat | *There's a {goat}. | Có một con dê. | gate, girl`, `
# There's a … | There's a … = Có một …; in = ở trong
{There's} a goat in the garden. | Có một con dê ở trong vườn. | I'm, I
There's a girl {in} the garden. | Có một bạn gái ở trong vườn. | a, is
There's {a} gate. | Có một cái cổng. | an, am`);

  U(8, `
# tu | Chữ H h
hair | /heə/ | tóc | - | hair | *This is my {hair}. | Đây là tóc của tớ. | hand, horse
hand | /hænd/ | bàn tay | a | hand | *This is my {hand}. | Đây là bàn tay của tớ. | head, horse
head | /hed/ | cái đầu | - | head | *This is my {head}. | Đây là đầu của tớ. | hand, horse
horse | /hɔːs/ | con ngựa | a | horse | *This is a {horse}. | Đây là một con ngựa. | hand, hair`, `
# Touch your … | Touch your … = Em hãy chạm vào … của em
{Touch} your hair. | Em hãy chạm vào tóc của em. | Is, Have
Touch {your} hand. | Em hãy chạm vào bàn tay của em. | I, is
Touch your {head}. | Em hãy chạm vào đầu của em. | hand, hair`);

  U(9, `
# tu | Chữ O o
clocks | /klɒks/ | những cái đồng hồ | s | clock*2 | *Two {clocks}. | Hai cái đồng hồ. | locks, mops
locks | /lɒks/ | những cái ổ khóa | s | lock*3 | *Three {locks}. | Ba cái ổ khóa. | clocks, pots
mops | /mɒps/ | những cây lau nhà | s | mop*5 | *Five {mops}. | Năm cây lau nhà. | pots, locks
pots | /pɒts/ | những cái nồi | s | pot*4 | *Four {pots}. | Bốn cái nồi. | mops, clocks
# so | Số 1–5
one | /wʌn/ | số một | - | so1 | *Number {one}. | Số một. | two, four
two | /tuː/ | số hai | - | so2 | *Number {two}. | Số hai. | three, five
three | /θriː/ | số ba | - | so3 | *Number {three}. | Số ba. | one, four
four | /fɔː/ | số bốn | - | so4 | *Number {four}. | Số bốn. | five, two
five | /faɪv/ | số năm | - | so5 | *Number {five}. | Số năm. | three, one`, `
# How many …? | How many …? = Có bao nhiêu …?; There are … = Có … (từ hai trở lên)
How {many} clocks? | Có bao nhiêu cái đồng hồ? | my, is
{How} many pots? | Có bao nhiêu cái nồi? | Hi, This
How many locks? – {Two}. | Có bao nhiêu ổ khóa? – Hai. | Four, Five
There {are} five mops. | Có năm cây lau nhà. | am, is`);

  U(10, `
# tu | Chữ M m
mango | /ˈmæŋɡəʊ/ | quả xoài | a | mango | *That's a {mango}. | Kia là một quả xoài. | mouse, mother
monkey | /ˈmʌŋki/ | con khỉ | a | monkey | *That's a {monkey}. | Kia là một con khỉ. | mouse, mango
mother | /ˈmʌðə/ | mẹ | - | mother | *That's my {mother}. | Kia là mẹ của tớ. | monkey, mango
mouse | /maʊs/ | con chuột | a | mouse | *That's a {mouse}. | Kia là một con chuột. | monkey, mother`, `
# That's a … | That's a … = Kia là một …; That's my … = Kia là … của tớ
{That's} a monkey. | Kia là một con khỉ. | I'm, I
That's {my} mother. | Kia là mẹ của tớ. | I, am
That's {a} mango. | Kia là một quả xoài. | an, I`);

  U(11, `
# tu | Chữ U u
bus | /bʌs/ | xe buýt | a | bus | *That's a {bus}. | Kia là một chiếc xe buýt. | truck, sun
running | /ˈrʌnɪŋ/ | đang chạy | - | run | *He's {running}. | Bạn ấy đang chạy. | truck, bus
sun | /sʌn/ | mặt trời | - | sun | *That's the {sun}. | Kia là mặt trời. | bus, truck
truck | /trʌk/ | xe tải | a | lorry | *That's a {truck}. | Kia là một chiếc xe tải. | bus, sun`, `
# He's running. | He's … = Bạn nam đang …; She's … = Bạn nữ đang …
{He's} running. | Bạn nam đang chạy. | She's, I'm
{She's} running. | Bạn nữ đang chạy. | He's, I'm
Ba is {running}. | Bạn Ba đang chạy. | bus, truck`);

  U(12, `
# tu | Chữ L l
lake | /leɪk/ | cái hồ | a | wlake | *Look at the {lake}. | Hãy nhìn cái hồ. | leaf, lemons
leaf | /liːf/ | chiếc lá | a | leaf | *Look at the {leaf}. | Hãy nhìn chiếc lá. | lake, lemons
lemons | /ˈlemənz/ | những quả chanh vàng | s | lemon*3 | *Look at the {lemons}. | Hãy nhìn những quả chanh. | leaf, lake`, `
# Look at … | Look at … = Hãy nhìn …
{Look} at the leaf. | Hãy nhìn chiếc lá. | Is, Have
Look {at} the lake. | Hãy nhìn cái hồ. | a, is
Look at {the} lemons. | Hãy nhìn những quả chanh. | a, is`);

  U(13, `
# tu | Chữ N n
bananas | /bəˈnɑːnəz/ | những quả chuối | s | banana*3 | *I like {bananas}. | Tớ thích chuối. | noodles, nuts
noodles | /ˈnuːdlz/ | mì, bún, phở | s | noodles | *I like {noodles}. | Tớ thích mì. | nuts, bananas
nuts | /nʌts/ | các loại hạt | s | nuts*3 | *I like {nuts}. | Tớ thích các loại hạt. | bananas, noodles`, `
# He's having … | He's having … = Bạn nam đang ăn …; She's having … = Bạn nữ đang ăn …
He's {having} noodles. | Bạn nam đang ăn mì. | running, red
{She's} having bananas. | Bạn nữ đang ăn chuối. | He's, I'm
{He's} having nuts. | Bạn nam đang ăn các loại hạt. | She's, I'm`);

  U(14, `
# tu | Chữ T t
teddy bear | /ˈtedi beə/ | gấu bông | a | teddy | *I can see a {teddy bear}. | Tớ nhìn thấy một con gấu bông. | tiger, turtle
tiger | /ˈtaɪɡə/ | con hổ | a | tiger | *I can see a {tiger}. | Tớ nhìn thấy một con hổ. | top, teddy bear
top | /tɒp/ | con quay | a | top | *I can see a {top}. | Tớ nhìn thấy một con quay. | turtle, tiger
turtle | /ˈtɜːtl/ | con rùa | a | turtle | *I can see a {turtle}. | Tớ nhìn thấy một con rùa. | teddy bear, top`, `
# I can see … | I can see a … = Tớ nhìn thấy một …
I {can} see a tiger. | Tớ nhìn thấy một con hổ. | am, is
I can {see} a turtle. | Tớ nhìn thấy một con rùa. | red, is
{I} can see a top. | Tớ nhìn thấy một con quay. | A, Is`);

  U(15, `
# tu | Chữ F f
face | /feɪs/ | khuôn mặt | a | face | *This is my {face}. | Đây là khuôn mặt của tớ. | foot, football
father | /ˈfɑːðə/ | bố | - | father | *That's my {father}. | Kia là bố của tớ. | foot, football
foot | /fʊt/ | bàn chân | a | foot | *This is my {foot}. | Đây là bàn chân của tớ. | face, father
football | /ˈfʊtbɔːl/ | quả bóng đá | a | football | *I have a {football}. | Tớ có một quả bóng đá. | father, face`, `
# Point to your … | Point to your … = Em hãy chỉ vào … của em
{Point} to your face. | Em hãy chỉ vào khuôn mặt của em. | Is, Have
Point to {your} foot. | Em hãy chỉ vào bàn chân của em. | I, is
Point {to} your hand. | Em hãy chỉ vào bàn tay của em. | is, am`);

  U(16, `
# tu | Chữ W w
washing | /ˈwɒʃɪŋ/ | đang rửa, đang giặt | - | washing | *She's {washing}. | Bạn ấy đang rửa tay. | window, running
water | /ˈwɔːtə/ | nước | - | water | *This is {water}. | Đây là nước. | window, running
window | /ˈwɪndəʊ/ | cửa sổ | a | window | *This is a {window}. | Đây là một cái cửa sổ. | water, washing
# so | Số 6–10
six | /sɪks/ | số sáu | - | so6 | *Number {six}. | Số sáu. | seven, nine
seven | /ˈsevn/ | số bảy | - | so7 | *Number {seven}. | Số bảy. | six, ten
eight | /eɪt/ | số tám | - | so8 | *Number {eight}. | Số tám. | nine, six
nine | /naɪn/ | số chín | - | so9 | *Number {nine}. | Số chín. | ten, eight
ten | /ten/ | số mười | - | so10 | *Number {ten}. | Số mười. | seven, eight`, `
# How many … can you see? | How many … can you see? = Em nhìn thấy bao nhiêu …?
How many windows {can} you see? | Em nhìn thấy bao nhiêu cái cửa sổ? | am, is
I can {see} six. | Tớ nhìn thấy sáu cái. | red, is
How many pens can you see? – {Seven}. | Em nhìn thấy bao nhiêu cái bút? – Bảy. | Six, Ten`);

  var gop = function (a, k) { return [].concat.apply([], a.map(function (b) { return b[k]; })); };
  function dat(b, kho) { b.so = 10; b.xepMax = 6; b.be = true; b.kho = kho; window.BAI = b; }
  window.baiUnit = function (n) { dat(CAC_BAI[n - 1], gop(CAC_BAI.slice(0, Math.max(n, 4)), "tu")); };
  window.baiOn = function (n) { var a = CAC_BAI.slice(n * 4 - 4, n * 4), tu = gop(a, "tu"); dat({ ma: "on-tap-" + n, bo: "tieng-anh-1", chiLuyen: true, nhom: [], tu: tu, np: gop(a, "np") }, tu); };
})();

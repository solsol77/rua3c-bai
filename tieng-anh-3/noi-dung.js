/* Nội dung Tiếng Anh 3, Unit 1–20 (cách ghi ở ../starters/bai.js). Tên unit, từ và mẫu câu theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (5 unit một bài ôn). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["hello", "They say hello.", "Các bạn ấy chào nhau."], ["goodbye", "She says goodbye.", "Bạn ấy chào tạm biệt."], ["fine", "He is fine.", "Bạn ấy khỏe."], ["thank you", "He says thank you.", "Bạn ấy nói cảm ơn."],
   ["name", "This is a name card.", "Đây là một tấm thẻ tên."], ["friend", "They are friends.", "Các bạn ấy là bạn của nhau."], ["yes", "The answer is yes.", "Câu trả lời là có."], ["no", "The answer is no.", "Câu trả lời là không."],
   ["open", "The book is open.", "Quyển sách đang mở."], ["close", "The book is closed.", "Quyển sách đang đóng."], ["come in", "He is coming in.", "Bạn ấy đang đi vào."], ["go out", "She is going out.", "Bạn ấy đang đi ra."],
   ["sit down", "He is sitting down.", "Bạn ấy đang ngồi xuống."], ["stand up", "He is standing up.", "Bạn ấy đang đứng lên."], ["speak", "He is speaking.", "Bạn ấy đang nói."], ["chat", "They are chatting.", "Các bạn ấy đang nói chuyện."],
   ["hair", "This is hair.", "Đây là tóc."],
   ["father", "This is my father.", "Đây là bố của tớ."], ["mother", "This is my mother.", "Đây là mẹ của tớ."], ["brother", "This is my brother.", "Đây là anh (em) trai của tớ."], ["sister", "This is my sister.", "Đây là chị (em) gái của tớ."],
   ["big", "It is big.", "Nó to."], ["small", "It is small.", "Nó nhỏ."], ["new", "It is new.", "Nó mới."], ["old", "It is old.", "Nó cũ."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  ["one một", "two hai", "three ba", "four bốn", "five năm", "six sáu", "seven bảy", "eight tám", "nine chín", "ten mười",
   "eleven mười một", "twelve mười hai", "thirteen mười ba", "fourteen mười bốn", "fifteen mười lăm", "sixteen mười sáu", "seventeen mười bảy", "eighteen mười tám", "nineteen mười chín", "twenty hai mươi"].forEach(function (x) { var w = x.split(" ")[0]; them[w] = { dung: "This is number " + w + ".", dungvi: "Đây là số " + x.slice(w.length + 1) + "." }; });
  ["cooking nấu ăn", "dancing nhảy múa", "drawing vẽ", "painting tô vẽ bằng màu", "running chạy bộ", "singing ca hát", "swimming bơi lội", "walking đi bộ"].forEach(function (x) {
    var w = x.split(" ")[0]; them[w] = { dung: "This hobby is " + w + ".", dungvi: "Sở thích này là " + x.slice(w.length + 1) + "." };
  });
  ["black đen", "blue xanh da trời", "brown nâu", "green xanh lá cây", "orange cam", "red đỏ", "white trắng", "yellow vàng"].forEach(function (x) {
    var w = x.split(" ")[0]; them[w] = { dung: "This is the colour " + w + ".", dungvi: "Đây là màu " + x.slice(w.length + 1) + "." };
  });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["hello,friend", "hello,fine", "hello,goodbye", "fine,friend", "fine,goodbye", "fine,thank you", "fine,name", "fine,yes", "fine,face", "fine,hair", "friend,goodbye", "face,hair", "face,mouth", "face,nose", "face,ear", "face,eye", "face,friend", "face,name",
   "drawing,painting", "running,walking", "art room,painting", "art room,drawing", "music room,singing", "school,goodbye", "classroom,teacher", "library,book", "gym,basketball", "open,book", "close,book", "come in,go out",
   "chat,hello", "chat,friend", "chat,speak", "chat,fine", "red,book", "red,close", "red,school bag", "red,no", "green,yes", "green,classroom", "blue,pen", "blue,ruler", "yellow,notebook", "yellow,pencil", "orange,basketball", "white,volleyball",
   "father,brother", "mother,sister", "father,face", "brother,face", "brother,fine", "sister,friend", "brother,friend", "father,friend", "mother,friend", "cook,cooking", "singer,singing", "house,school", "living room,lamp", "bedroom,bed", "bedroom,window", "desk,table", "table,classroom",
   "fish,goldfish", "goldfish,swimming", "bird,parrot", "train,red", "car,red", "bus,yellow", "ship,red", "black,peacock", "drawing a picture,drawing", "meat,red", "bread,brown", "door,brown", "teddy bear,brown", "beans,green", "parrot,green", "lamp,yellow", "bird,blue",
   "reading,open", "reading,book", "writing,drawing a picture", "writing,pencil", "drawing a picture,painting", "playing basketball,basketball", "playing basketball,gym", "playing badminton,badminton", "flying a kite,kite", "listening to music,singing", "watching TV,living room",
   "elephant,dancing", "elephant,big", "monkey,swinging", "tiger,climbing", "parrot,counting"
  ].forEach(function (c) {
    c = c.split(","); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  /* rieng: câu Đúng/Sai chỉ dùng trong unit đó (từ đã học ở unit trước với câu khác) */
  var U = function (n, bang, np, rieng) { taoBai("unit-" + n, bang, Object.assign({}, them, rieng), np, "tieng-anh-3"); };
  var nguoi = function (dau, dauvi, ds) {
    var r = {}; ds.forEach(function (x) { var c = x.split("="); r[c[0]] = Object.assign({}, them[c[0]], { dung: dau + c[0] + ".", dungvi: dauvi + c[1] + "." }); }); return r;
  };

  U(1, `
# tu | Lời chào
hello | /həˈləʊ/ | xin chào | - | chao | *{Hello}, I'm Anna. | Xin chào, tớ là Anna. | thank you, bye
goodbye | /ˌɡʊdˈbaɪ/ | chào tạm biệt | - | tambiet | *{Goodbye}, Tom. See you! | Tạm biệt Tom. Hẹn gặp lại! | yes, thank you
fine | /faɪn/ | khỏe, tốt | - | khoe | *I'm {fine}, thank you. | Tớ khỏe, cảm ơn bạn. | hi, bye
thank you | /ˈθæŋk ju/ | cảm ơn | - | camon | *A gift for me? {Thank you}! | Quà cho tớ à? Cảm ơn bạn! | goodbye, hello`, `
# How are you? | How are you? = Bạn có khỏe không?; Fine, thank you. = Tớ khỏe, cảm ơn bạn; hi = hello; bye = goodbye
How {are} you? | Bạn có khỏe không? | is, am
How are you? – {Fine}, thank you. | Bạn có khỏe không? – Tớ khỏe, cảm ơn bạn. | Bye, Hi
{Hi}, Anna. I'm Tom. | Chào Anna. Tớ là Tom. | Bye, Fine
Hello, {I'm} Nga. | Xin chào, tớ là Nga. | You, How
{How} are you? – Fine, thank you. | Bạn có khỏe không? – Tớ khỏe, cảm ơn bạn. | What, Hi
Goodbye, Anna. – {Bye}, Tom. | Tạm biệt Anna. – Tạm biệt Tom. | How, Fine`);

  U(2, `
# tu | Tên của em
name | /neɪm/ | tên | a | ten | *What's your {name}? | Tên bạn là gì? | old, years
# so | Số 1–10 (bài Starter)
one | /wʌn/ | số một | - | so1 | *Number {one}. | Số một. | two, four
two | /tuː/ | số hai | - | so2 | *Number {two}. | Số hai. | three, five
three | /θriː/ | số ba | - | so3 | *Number {three}. | Số ba. | one, four
four | /fɔː/ | số bốn | - | so4 | *Number {four}. | Số bốn. | five, two
five | /faɪv/ | số năm | - | so5 | *Number {five}. | Số năm. | three, nine
six | /sɪks/ | số sáu | - | so6 | *I'm {six} years old. | Tớ sáu tuổi. | seven, nine
seven | /ˈsevn/ | số bảy | - | so7 | *I'm {seven} years old. | Tớ bảy tuổi. | six, ten
eight | /eɪt/ | số tám | - | so8 | *I'm {eight} years old. | Tớ tám tuổi. | nine, six
nine | /naɪn/ | số chín | - | so9 | *I'm {nine} years old. | Tớ chín tuổi. | ten, eight
ten | /ten/ | số mười | - | so10 | *I'm {ten} years old. | Tớ mười tuổi. | seven, eight`, `
# What's your name? | What's your name? = Tên bạn là gì?; My name's … = Tên tớ là …
{What's} your name? | Tên bạn là gì? | How, I'm
What's {your} name? – My name's Tom. | Tên bạn là gì? – Tên tớ là Tom. | you, I
{My} name's Nga. | Tên tớ là Nga. | You, I
# How old are you? | How old are you? = Bạn bao nhiêu tuổi?; I'm … years old. = Tớ … tuổi
How {old} are you? | Bạn bao nhiêu tuổi? | name, my
{How} old are you? | Bạn bao nhiêu tuổi? | What, My
I'm eight {years} old. | Tớ tám tuổi. | name, how`);

  U(3, `
# tu | Bạn bè và thầy cô
friend | /frend/ | bạn, bạn bè | a | ban | *This is my {friend}, Nga. | Đây là bạn của tớ, bạn Nga. | teacher, name
teacher | /ˈtiːtʃə/ | giáo viên | a | teacher | *That's my {teacher}, Ms Lan. | Kia là cô giáo của tớ, cô Lan. | friend, name
yes | /jes/ | đúng, vâng | - | co | *{Yes}, it is. | Đúng rồi. | no, hi
no | /nəʊ/ | không | - | khong | *{No}, it isn't. | Không phải. | yes, hello`, `
# This is … / That's … | This is … = Đây là … (ở gần); That's … = Kia là … (ở xa); Mr = thầy, ông; Ms = cô, bà
{This} is my friend, Tom. | Đây là bạn của tớ, bạn Tom. | They, These
{That's} my teacher, Mr Hung. | Kia là thầy giáo của tớ, thầy Hùng. | Is, Yes
# Is this …? / Is that …? | Yes, it is. = Đúng rồi.; No, it isn't. It's … = Không phải. Đó là …
{Is} that Ms Lan? | Kia có phải cô Lan không? | Are, Am
Is this Anna? – Yes, it {is}. | Đây có phải Anna không? – Đúng rồi. | isn't, are
Is that Tom? – No, it {isn't}. | Kia có phải Tom không? – Không phải. | is, am
No, it isn't. {It's} Nga. | Không phải. Đó là Nga. | Is, I`);

  U(4, `
# tu | Các bộ phận cơ thể
ear | /ɪə/ | tai | a | ear | *It's an {ear}. | Đó là một cái tai. | eye, nose
eye | /aɪ/ | mắt | a | mat1 | *It's an {eye}. | Đó là một con mắt. | ear, hand
face | /feɪs/ | mặt | a | face | *It's a {face}. | Đó là một khuôn mặt. | hand, open
hair | /heə/ | tóc | - | hair | *Touch your {hair}! | Em hãy chạm vào tóc! | hand, nose
hand | /hænd/ | bàn tay | a | hand | *It's a {hand}. | Đó là một bàn tay. | mouth, face
mouth | /maʊθ/ | miệng | a | mouth | *Open your {mouth}! | Em hãy há miệng ra! | nose, hair
nose | /nəʊz/ | mũi | a | nose | *Touch your {nose}! | Em hãy chạm vào mũi! | ear, mouth`, `
# What's this? | What's this? / What's that? = Đây / Kia là cái gì?; It's … = Đó là …
What's {this}? – It's a nose. | Đây là cái gì? – Đó là cái mũi. | my, you
What's that? – {It's} an ear. | Kia là cái gì? – Đó là cái tai. | Is, I'm
It's {an} eye. | Đó là một con mắt. | a, am | Dùng an trước từ bắt đầu bằng nguyên âm: an eye, an ear.
# Touch …! / Open …! | touch = chạm; open = mở, há (miệng)
{Touch} your hair! | Em hãy chạm vào tóc! | Is, It's
{Open} your mouth! | Em hãy há miệng ra! | What, Is
Touch {your} face! | Em hãy chạm vào mặt! | you, I`);

  U(5, `
# tu | Sở thích
cooking | /ˈkʊkɪŋ/ | nấu ăn | - | cooking | *My hobby is {cooking}. | Sở thích của tớ là nấu ăn. | running, walking
dancing | /ˈdɑːnsɪŋ/ | nhảy, múa | - | dancing | *My hobby is {dancing}. | Sở thích của tớ là nhảy múa. | singing, drawing
drawing | /ˈdrɔːɪŋ/ | vẽ | - | drawing | *My hobby is {drawing}. | Sở thích của tớ là vẽ. | swimming, dancing
painting | /ˈpeɪntɪŋ/ | tô vẽ (bằng màu) | - | painting | *I like {painting}. | Tớ thích tô vẽ. | running, cooking
running | /ˈrʌnɪŋ/ | chạy | - | run | *I like {running}. | Tớ thích chạy. | swimming, painting
singing | /ˈsɪŋɪŋ/ | hát | - | singing | *I like {singing}. | Tớ thích hát. | swimming, walking
swimming | /ˈswɪmɪŋ/ | bơi | - | swimming | *I like {swimming}. | Tớ thích bơi. | singing, cooking
walking | /ˈwɔːkɪŋ/ | đi bộ | - | walking | *I like {walking}. | Tớ thích đi bộ. | dancing, singing`, `
# What's your hobby? | What's your hobby? = Sở thích của bạn là gì?; It's … = Đó là …; I like … = Tớ thích …
What's your {hobby}? – It's dancing. | Sở thích của bạn là gì? – Đó là nhảy múa. | name, old
{What's} your hobby? | Sở thích của bạn là gì? | How, It's
What's your hobby? – {It's} swimming. | Sở thích của bạn là gì? – Đó là bơi. | I, Is
I {like} cooking. | Tớ thích nấu ăn. | is, are
{I} like walking. | Tớ thích đi bộ. | It's, My
I like {singing}. | Tớ thích hát. | sing, hobby | Sau I like dùng từ có đuôi -ing: I like singing.`);

  U(6, `
# tu | Các phòng ở trường
school | /skuːl/ | trường học | a | school | *This is our {school}. | Đây là trường của chúng tớ. | gym, library
classroom | /ˈklɑːsruːm/ | lớp học | a | lophoc | *This is our {classroom}. | Đây là lớp học của chúng tớ. | playground, music room
library | /ˈlaɪbrəri/ | thư viện | a | library | *Let's go to the {library}. | Chúng mình cùng đến thư viện nhé. | gym, playground
playground | /ˈpleɪɡraʊnd/ | sân chơi | a | playground | *Let's go to the {playground}. | Chúng mình cùng ra sân chơi nhé. | classroom, library
computer room | /kəmˈpjuːtə ruːm/ | phòng tin học | a | phongmay | *This is our {computer room}. | Đây là phòng tin học của chúng tớ. | art room, music room
art room | /ˈɑːt ruːm/ | phòng mĩ thuật | a | phongve | *This is our {art room}. | Đây là phòng mĩ thuật của chúng tớ. | computer room, gym
music room | /ˈmjuːzɪk ruːm/ | phòng âm nhạc | a | phongnhac | *Let's go to the {music room}. | Chúng mình cùng đến phòng âm nhạc nhé. | art room, library
gym | /dʒɪm/ | nhà thể chất | a | nhathechat | *Let's go to the {gym}. | Chúng mình cùng đến nhà thể chất nhé. | school, computer room`, `
# Is this our …? | Is this our …? = Đây có phải … của chúng ta không?; Yes, it is. / No, it isn't. = Đúng rồi. / Không phải.
Is this {our} school? | Đây có phải trường của chúng ta không? | you, I
Is this our library? – Yes, it {is}. | Đây có phải thư viện của chúng ta không? – Đúng rồi. | isn't, are
Is this our gym? – No, {it} isn't. | Đây có phải nhà thể chất của chúng ta không? – Không phải. | I, you
# Let's go to the … | Let's go to the … = Chúng mình cùng đến … nhé; OK, let's go. = Được, mình đi thôi
{Let's} go to the music room. | Chúng mình cùng đến phòng âm nhạc nhé. | Is, It's
Let's {go} to the playground. | Chúng mình cùng ra sân chơi nhé. | is, going
Let's go {to} the art room. – OK, let's go. | Chúng mình cùng đến phòng mĩ thuật nhé. – Được, mình đi thôi. | is, a`);

  U(7, `
# tu | Hiệu lệnh trong lớp
sit down | /ˈsɪt daʊn/ | ngồi xuống | - | ngoi | *{Sit down}, please! | Mời em ngồi xuống! | stand up, go out
stand up | /ˈstænd ʌp/ | đứng lên | - | dung | *{Stand up}, please! | Mời em đứng lên! | sit down, come in
come in | /kʌm ɪn/ | đi vào | - | divao | *{Come in}, please! | Mời em vào! | stand up, speak
go out | /ɡəʊ aʊt/ | đi ra | - | dira | *May I {go out}? | Em xin phép ra ngoài được không ạ? | sit down, speak
open | /ˈəʊpən/ | mở | - | sachmo | *{Open} your book, please! | Em hãy mở sách ra! | close, speak
close | /kləʊz/ | đóng, gấp (sách) | - | sachdong | *{Close} your book, please! | Em hãy gấp sách lại! | open, speak
speak | /spiːk/ | nói | - | noi | *May I {speak} English? | Em nói tiếng Anh được không ạ? | close, go out`, `
# …, please! | please = mời, xin mời (nói cho lịch sự)
Stand up, {please}! | Mời em đứng lên! | hello, hobby
Sit {down}, please! | Mời em ngồi xuống! | go, to
# May I …? | May I …? = Em xin phép … được không ạ?; Yes, you can. = Được.; No, you can't. = Không được.
{May} I come in? | Em xin phép vào được không ạ? | Is, Am
May {I} open the book? | Em mở sách được không ạ? | my, is
May I go out? – Yes, you {can}. | Em xin phép ra ngoài được không ạ? – Được. | can't, are
May I speak Vietnamese? – No, you {can't}. | Em nói tiếng Việt được không ạ? – Không được. | can, is`);

  U(8, `
# tu | Đồ dùng học tập
book | /bʊk/ | quyển sách | a | book | *I have a {book}. | Tớ có một quyển sách. | pen, ruler
notebook | /ˈnəʊtbʊk/ | vở viết | a | vo | *I have a {notebook}. | Tớ có một quyển vở. | pencil, school bag
pen | /pen/ | bút | a | pen | *I have a {pen}. | Tớ có một cái bút. | book, ruler
pencil | /ˈpensl/ | bút chì | a | pencil | *I have a {pencil}. | Tớ có một cái bút chì. | pencil case, notebook
pencil case | /ˈpensl keɪs/ | hộp bút | a | pencilcase | *I have a {pencil case}. | Tớ có một cái hộp bút. | pencil, ruler
eraser | /ɪˈreɪzə/ | cục tẩy | a | rubber | *I have an {eraser}. | Tớ có một cục tẩy. | pen, book
ruler | /ˈruːlə/ | thước kẻ | a | ruler | *I have a {ruler}. | Tớ có một cái thước kẻ. | pen, school bag
school bag | /ˈskuːl bæɡ/ | cặp sách | a | bag | *I have a {school bag}. | Tớ có một cái cặp sách. | pencil case, book`, `
# I have … | I have … = Tớ có …
I {have} a ruler. | Tớ có một cái thước kẻ. | is, am
I have {an} eraser. | Tớ có một cục tẩy. | a, am | Dùng an trước từ bắt đầu bằng nguyên âm: an eraser.
# Do you have …? | Do you have …? = Bạn có … không?; Yes, I do. = Có.; No, I don't. = Không.
{Do} you have a pen? | Bạn có cái bút nào không? | Are, Is
Do you {have} a notebook? | Bạn có quyển vở nào không? | are, is
Do you have a pencil? – Yes, I {do}. | Bạn có bút chì không? – Có. | don't, am
Do you have a school bag? – No, I {don't}. | Bạn có cặp sách không? – Không. | do, am`);

  U(9, `
# tu | Màu sắc
black | /blæk/ | màu đen | - | mau-black | *It's {black}. | Nó màu đen. | blue, brown
blue | /bluː/ | màu xanh da trời | - | mau-blue | *It's {blue}. | Nó màu xanh da trời. | black, green
brown | /braʊn/ | màu nâu | - | mau-brown | *It's {brown}. | Nó màu nâu. | black, yellow
green | /ɡriːn/ | màu xanh lá cây | - | mau-green | *It's {green}. | Nó màu xanh lá cây. | red, blue
orange | /ˈɒrɪndʒ/ | màu da cam | - | mau-orange | *It's {orange}. | Nó màu da cam. | white, green
red | /red/ | màu đỏ | - | mau-red | *It's {red}. | Nó màu đỏ. | blue, white
white | /waɪt/ | màu trắng | - | mau-white | *It's {white}. | Nó màu trắng. | yellow, black
yellow | /ˈjeləʊ/ | màu vàng | - | mau-yellow | *It's {yellow}. | Nó màu vàng. | red, brown`, `
# What colour is it? | What colour is it? = Nó màu gì?; It's … = Nó màu … (một đồ vật)
What {colour} is it? | Nó màu gì? | name, hobby
What colour {is} it? | Nó màu gì? | are, am
What colour is the ruler? – {It's} yellow. | Cái thước kẻ màu gì? – Nó màu vàng. | They're, I'm
# What colour are they? | What colour are they? = Chúng màu gì?; They're … = Chúng màu … (từ hai đồ vật trở lên)
What colour {are} they? | Chúng màu gì? | is, am
What colour are the pens? – {They're} blue. | Những cái bút màu gì? – Chúng màu xanh da trời. | It's, I'm
The pencils {are} brown. | Những cái bút chì màu nâu. | is, am`);

  U(10, `
# tu | Giờ ra chơi
badminton | /ˈbædmɪntən/ | cầu lông | 0 | badminton | *I play {badminton}. | Tớ chơi cầu lông. | football, chess
basketball | /ˈbɑːskɪtbɔːl/ | bóng rổ | 0 | bongro2 | *I play {basketball}. | Tớ chơi bóng rổ. | volleyball, badminton
chess | /tʃes/ | cờ | 0 | covua | *I play {chess}. | Tớ chơi cờ. | table tennis, football
football | /ˈfʊtbɔːl/ | bóng đá | 0 | football | *I play {football}. | Tớ chơi bóng đá. | basketball, chess
table tennis | /ˈteɪbl tenɪs/ | bóng bàn | 0 | tabletennis | *I play {table tennis}. | Tớ chơi bóng bàn. | badminton, volleyball
volleyball | /ˈvɒlibɔːl/ | bóng chuyền | 0 | volleyball | *I play {volleyball}. | Tớ chơi bóng chuyền. | table tennis, football
word puzzle | /ˈwɜːd pʌzl/ | trò chơi ô chữ | a | ochu | *I like this {word puzzle}. | Tớ thích trò chơi ô chữ này. | football, badminton
chat | /tʃæt/ | nói chuyện | - | noichuyen | *I {chat} with my friends. | Tớ nói chuyện với các bạn. | chess, volleyball`, `
# What do you do at break time? | What do you do at break time? = Bạn làm gì vào giờ ra chơi?; I play … at break time. = Tớ chơi … vào giờ ra chơi
{What} do you do at break time? | Bạn làm gì vào giờ ra chơi? | Is, My
What do you {do} at break time? | Bạn làm gì vào giờ ra chơi? | is, are
I {play} chess at break time. | Tớ chơi cờ vào giờ ra chơi. | is, are
I play football {at} break time. | Tớ chơi bóng đá vào giờ ra chơi. | is, to
I play word puzzles at {break} time. | Tớ chơi trò ô chữ vào giờ ra chơi. | name, colour
I chat {with} my friends. | Tớ nói chuyện với các bạn. | at, is`);

  U(11, `
# tu | Người thân trong nhà
father | /ˈfɑːðə/ | bố | - | father | *It's my {father}. | Đó là bố của tớ. | sister, mother
mother | /ˈmʌðə/ | mẹ | - | mother | *It's my {mother}. | Đó là mẹ của tớ. | brother, father
brother | /ˈbrʌðə/ | anh trai, em trai | - | brother | *It's my {brother}. | Đó là anh (em) trai của tớ. | sister, mother
sister | /ˈsɪstə/ | chị gái, em gái | - | sister | *It's my {sister}. | Đó là chị (em) gái của tớ. | father, brother
# so | Số 11–20
eleven | /ɪˈlevn/ | mười một | - | n11 | *He's {eleven} years old. | Anh ấy mười một tuổi. | twelve, seven
twelve | /twelv/ | mười hai | - | n12 | *She's {twelve} years old. | Chị ấy mười hai tuổi. | eleven, twenty
thirteen | /ˌθɜːˈtiːn/ | mười ba | - | n13 | *He's {thirteen} years old. | Anh ấy mười ba tuổi. | three, fourteen
fourteen | /ˌfɔːˈtiːn/ | mười bốn | - | n14 | *She's {fourteen} years old. | Chị ấy mười bốn tuổi. | four, fifteen
fifteen | /ˌfɪfˈtiːn/ | mười lăm | - | n15 | *He's {fifteen} years old. | Anh ấy mười lăm tuổi. | five, sixteen
sixteen | /ˌsɪksˈtiːn/ | mười sáu | - | n16 | *She's {sixteen} years old. | Chị ấy mười sáu tuổi. | six, eighteen
seventeen | /ˌsevnˈtiːn/ | mười bảy | - | n17 | *He's {seventeen} years old. | Anh ấy mười bảy tuổi. | seven, nineteen
eighteen | /ˌeɪˈtiːn/ | mười tám | - | n18 | *She's {eighteen} years old. | Chị ấy mười tám tuổi. | eight, thirteen
nineteen | /ˌnaɪnˈtiːn/ | mười chín | - | n19 | *He's {nineteen} years old. | Anh ấy mười chín tuổi. | nine, sixteen
twenty | /ˈtwenti/ | hai mươi | - | n20 | *She's {twenty} years old. | Chị ấy hai mươi tuổi. | twelve, ten`, `
# Who's this? / Who's that? | Who's this? / Who's that? = Đây / Kia là ai?; It's my … = Đó là … của tớ
{Who's} this? – It's my father. | Đây là ai? – Đó là bố của tớ. | How, Where
Who's that? – {It's} my sister. | Kia là ai? – Đó là chị gái của tớ. | I'm, Is
# How old is he? | How old is he / she? = Anh ấy / Chị ấy bao nhiêu tuổi?; He's … / She's … = Anh ấy / Chị ấy … tuổi
How old is {he}? – He's fifteen. | Anh ấy bao nhiêu tuổi? – Anh ấy mười lăm tuổi. | she, you
How old is she? – {She's} eleven. | Chị ấy bao nhiêu tuổi? – Chị ấy mười một tuổi. | He's, I'm
How {old} is your brother? | Anh trai bạn bao nhiêu tuổi? | name, years
{How} old is your sister? | Chị gái bạn bao nhiêu tuổi? | Who, What`);

  U(12, `
# tu | Nghề nghiệp
cook | /kʊk/ | đầu bếp | a | cook | *He's a {cook}. | Chú ấy là đầu bếp. | nurse, driver
doctor | /ˈdɒktə/ | bác sĩ | a | doctor | *She's a {doctor}. | Cô ấy là bác sĩ. | farmer, singer
driver | /ˈdraɪvə/ | tài xế | a | driver | *He's a {driver}. | Chú ấy là tài xế. | doctor, cook
farmer | /ˈfɑːmə/ | nông dân | a | farmer | *He's a {farmer}. | Chú ấy là nông dân. | teacher, worker
nurse | /nɜːs/ | y tá | a | nurse | *She's a {nurse}. | Cô ấy là y tá. | driver, farmer
singer | /ˈsɪŋə/ | ca sĩ | a | singing | *I'm a {singer}. | Tớ là ca sĩ. | nurse, worker
teacher | /ˈtiːtʃə/ | giáo viên | a | teacher | *She's a {teacher}. | Cô ấy là giáo viên. | cook, farmer
worker | /ˈwɜːkə/ | công nhân | a | congnhan | *I'm a {worker}. | Tôi là công nhân. | doctor, teacher`, `
# What's his / her job? | What's his job? = Chú ấy làm nghề gì?; What's her job? = Cô ấy làm nghề gì?; He's / She's a … = Chú ấy / Cô ấy là …
What's {his} job? – He's a doctor. | Chú ấy làm nghề gì? – Chú ấy là bác sĩ. | her, he
What's {her} job? – She's a nurse. | Cô ấy làm nghề gì? – Cô ấy là y tá. | his, she
What's his {job}? – He's a farmer. | Chú ấy làm nghề gì? – Chú ấy là nông dân. | old, years
He's {a} driver. | Chú ấy là tài xế. | an, is
# Is he / she a …? | Is she a …? = Cô ấy có phải là … không?; Yes, she is. / No, she isn't. = Đúng rồi. / Không phải.
Is she a teacher? – Yes, she {is}. | Cô ấy có phải là giáo viên không? – Đúng rồi. | isn't, are
Is he a cook? – No, he {isn't}. | Chú ấy có phải là đầu bếp không? – Không phải. | is, are`);

  U(13, `
# tu | Các phòng trong nhà
house | /haʊs/ | ngôi nhà | a | house | *This is my {house}. | Đây là ngôi nhà của tớ. | table, lamp
living room | /ˈlɪvɪŋ ruːm/ | phòng khách | a | livingroom | *This is the {living room}. | Đây là phòng khách. | kitchen, bathroom
bedroom | /ˈbedruːm/ | phòng ngủ | a | bedroom | *This is the {bedroom}. | Đây là phòng ngủ. | bathroom, kitchen
kitchen | /ˈkɪtʃɪn/ | phòng bếp | a | kitchen | *This is the {kitchen}. | Đây là phòng bếp. | bedroom, living room
bathroom | /ˈbɑːθruːm/ | phòng tắm | a | bathroom | *This is the {bathroom}. | Đây là phòng tắm. | living room, bedroom
# do | Đồ trong nhà
table | /ˈteɪbl/ | cái bàn | a | table | *Where's the {table}? | Cái bàn ở đâu? | chair, house
chair | /tʃeə/ | cái ghế | a | chair | *Where's the {chair}? | Cái ghế ở đâu? | lamp, table
lamp | /læmp/ | cái đèn | a | lamp | *Where's the {lamp}? | Cái đèn ở đâu? | chair, house`, `
# Where's the …? | Where's the …? = … ở đâu? (một đồ vật); It's here. / It's there. = Ở đây. / Ở kia.
{Where's} the kitchen? – It's here. | Phòng bếp ở đâu? – Ở đây. | What's, Who's
Where's the bathroom? – It's {there}. | Phòng tắm ở đâu? – Ở kia. | this, they
# Where are the …? | Where are the …? = Những … ở đâu? (từ hai đồ vật); They're in / on … = Chúng ở trong / ở trên …
Where {are} the chairs? | Những cái ghế ở đâu? | is, am
Where are the books? – {They're} on the table. | Những quyển sách ở đâu? – Chúng ở trên bàn. | It's, I'm
The lamp is {on} the table. | Cái đèn ở trên bàn. | in, there
The table is {in} the living room. | Cái bàn ở trong phòng khách. | on, there`);

  U(14, `
# tu | Đồ đạc trong phòng ngủ
bed | /bed/ | cái giường | a | bed | *There's a {bed} in the room. | Có một cái giường trong phòng. | door, window
desk | /desk/ | cái bàn học | a | desk | *There's a {desk} in the room. | Có một cái bàn học trong phòng. | bed, door
door | /dɔː/ | cửa ra vào | a | door | *There's a {door} in the room. | Có một cái cửa ra vào trong phòng. | window, desk
window | /ˈwɪndəʊ/ | cửa sổ | a | window | *There's a {window} in the room. | Có một cái cửa sổ trong phòng. | bed, desk
# ta | Từ tả đồ vật
big | /bɪɡ/ | to, lớn | - | big | *The elephant is {big}. | Con voi thì to. | small, new
small | /smɔːl/ | nhỏ | - | small | *The mouse is {small}. | Con chuột thì nhỏ. | big, old
new | /njuː/ | mới | - | moi | *The chair is {new}. | Cái ghế thì mới. | old, big
old | /əʊld/ | cũ | - | cu | *The chair is {old}. | Cái ghế thì cũ. | new, small`, `
# There's … / There are … | There's a … = Có một …; There are … = Có … (từ hai đồ vật)
{There's} a desk in the room. | Có một cái bàn học trong phòng. | There are, They're
There {are} two windows in the room. | Có hai cái cửa sổ trong phòng. | is, am
There {is} a bed in the room. | Có một cái giường trong phòng. | are, am
# The … is / are … | The door is big. = Cái cửa thì to.; The doors are big. = Những cái cửa thì to.
The door {is} big. | Cái cửa thì to. | are, am
The beds {are} new. | Những cái giường thì mới. | is, am
The {windows} are small. | Những cái cửa sổ thì nhỏ. | window, is`);

  U(15, `
# an | Đồ ăn
beans | /biːnz/ | đậu quả | s | dau | *Would you like some {beans}? | Bạn ăn đậu quả nhé? | eggs, bread
bread | /bred/ | bánh mì | 0 | bread | *Would you like some {bread}? | Bạn ăn bánh mì nhé? | rice, fish
chicken | /ˈtʃɪkɪn/ | thịt gà | 0 | drumstick | *Would you like some {chicken}? | Bạn ăn thịt gà nhé? | fish, bread
eggs | /eɡz/ | những quả trứng | s | egg*3 | *I'd like some {eggs}, please. | Cho tớ mấy quả trứng ạ. | beans, meat
fish | /fɪʃ/ | cá | 0 | fish | *I'd like some {fish}, please. | Cho tớ một ít cá ạ. | chicken, rice
meat | /miːt/ | thịt | 0 | meat | *I'd like some {meat}, please. | Cho tớ một ít thịt ạ. | bread, eggs
rice | /raɪs/ | cơm | 0 | rice | *I'd like some {rice}, please. | Cho tớ một ít cơm ạ. | meat, beans
# uong | Đồ uống
juice | /dʒuːs/ | nước hoa quả | 0 | juice | *I'd like some {juice}, please. | Cho tớ một ít nước hoa quả ạ. | water, milk
milk | /mɪlk/ | sữa | 0 | milk | *I'd like some {milk}, please. | Cho tớ một ít sữa ạ. | juice, water
water | /ˈwɔːtə/ | nước | 0 | water | *I'd like some {water}, please. | Cho tớ một ít nước ạ. | milk, juice`, `
# Would you like some …? | Would you like some …? = Bạn ăn (uống) một ít … nhé?; Yes, please. = Vâng ạ.; No, thanks. = Không, cảm ơn.
{Would} you like some bread? | Bạn ăn bánh mì nhé? | Are, Is
Would you like some rice? – Yes, {please}. | Bạn ăn cơm nhé? – Vâng ạ. | hello, no
Would you like some fish? – No, {thanks}. | Bạn ăn cá nhé? – Không, cảm ơn. | hello, yes
# What would you like to eat / drink? | eat = ăn; drink = uống; I'd like some …, please. = Cho tớ một ít … ạ
What would you like to {drink}? – I'd like some juice, please. | Bạn muốn uống gì? – Cho tớ một ít nước hoa quả ạ. | eat, read
What would you like to {eat}? – I'd like some chicken, please. | Bạn muốn ăn gì? – Cho tớ một ít thịt gà ạ. | drink, write
I'd {like} some eggs, please. | Cho tớ mấy quả trứng ạ. | am, is`);

  U(16, `
# tu | Thú cưng
bird | /bɜːd/ | con chim | a | bird | *I have a {bird}. | Tớ có một con chim. | cat, rabbit
cat | /kæt/ | con mèo | a | cat | *I have a {cat}. | Tớ có một con mèo. | dog, bird
dog | /dɒɡ/ | con chó | a | dog | *I have a {dog}. | Tớ có một con chó. | rabbit, goldfish
goldfish | /ˈɡəʊldfɪʃ/ | cá vàng | a | cavang | *I have a {goldfish}. | Tớ có một con cá vàng. | parrot, dog
parrot | /ˈpærət/ | con vẹt | a | parrot | *I have a {parrot}. | Tớ có một con vẹt. | goldfish, cat
rabbit | /ˈræbɪt/ | con thỏ | a | rabbit | *I have a {rabbit}. | Tớ có một con thỏ. | bird, parrot`, `
# Do you have any …? | Do you have any …? = Bạn có … nào không?; Yes, I do. / No, I don't. = Có. / Không.
Do you have {any} cats? | Bạn có con mèo nào không? | a, an
Do you have any rabbits? – Yes, I {do}. | Bạn có con thỏ nào không? – Có. | don't, am
Do you have any birds? – No, I {don't}. | Bạn có con chim nào không? – Không. | do, am
# How many … do you have? | How many …? = Bao nhiêu …?; some = một vài; many = nhiều
How {many} dogs do you have? | Bạn có bao nhiêu con chó? | old, is
How many parrots do you have? – I have {some}. | Bạn có bao nhiêu con vẹt? – Tớ có một vài con. | any, how
I have {many} goldfish. | Tớ có nhiều cá vàng. | any, a`);

  U(17, `
# tu | Đồ chơi
bus | /bʌs/ | xe buýt | a | bus | *He has a {bus}. | Bạn ấy có một chiếc xe buýt. | car, plane
car | /kɑː/ | ô tô | a | car | *He has a {car}. | Bạn ấy có một chiếc ô tô. | truck, ship
doll | /dɒl/ | búp bê | a | doll | *She has a {doll}. | Bạn ấy có một con búp bê. | teddy bear, kite
kite | /kaɪt/ | con diều | a | kite | *She has a {kite}. | Bạn ấy có một con diều. | doll, train
plane | /pleɪn/ | máy bay | a | plane | *He has a {plane}. | Bạn ấy có một chiếc máy bay. | bus, ship
ship | /ʃɪp/ | tàu thủy | a | ship | *She has a {ship}. | Bạn ấy có một chiếc tàu thủy. | plane, car
teddy bear | /ˈtedi beə/ | gấu bông | a | teddy | *She has a {teddy bear}. | Bạn ấy có một con gấu bông. | doll, kite
train | /treɪn/ | tàu hỏa | a | train | *He has a {train}. | Bạn ấy có một đoàn tàu hỏa. | truck, bus
truck | /trʌk/ | xe tải | a | lorry | *He has a {truck}. | Bạn ấy có một chiếc xe tải. | car, train`, `
# He has … / She has … | He / She has … = Bạn ấy có …
He {has} a car. | Bạn ấy có một chiếc ô tô. | have, is
She {has} two dolls. | Bạn ấy có hai con búp bê. | have, are
My brother {has} a kite. | Anh trai tớ có một con diều. | have, am
# They have … | They have … = Các bạn ấy có … (từ hai người trở lên)
They {have} three trains. | Các bạn ấy có ba đoàn tàu hỏa. | has, is
My friends {have} many ships. | Các bạn tớ có nhiều tàu thủy. | has, am
{They} have some teddy bears. | Các bạn ấy có một vài con gấu bông. | He, She`);

  U(18, `
# tu | Đang làm gì?
dancing | /ˈdɑːnsɪŋ/ | đang nhảy, múa | - | dancing | *I'm {dancing}. | Tớ đang nhảy múa. | reading, writing
drawing a picture | /ˈdrɔːɪŋ ə ˈpɪktʃə/ | đang vẽ tranh | - | vetranh | *I'm {drawing a picture}. | Tớ đang vẽ tranh. | watching TV, singing
listening to music | /ˈlɪsnɪŋ tə ˈmjuːzɪk/ | đang nghe nhạc | - | nghenhac | *I'm {listening to music}. | Tớ đang nghe nhạc. | drawing a picture, writing
playing basketball | /ˈpleɪɪŋ ˈbɑːskɪtbɔːl/ | đang chơi bóng rổ | - | choibongro | *I'm {playing basketball}. | Tớ đang chơi bóng rổ. | listening to music, reading
reading | /ˈriːdɪŋ/ | đang đọc | - | docsach | *I'm {reading}. | Tớ đang đọc sách. | writing, dancing
singing | /ˈsɪŋɪŋ/ | đang hát | - | singing | *I'm {singing}. | Tớ đang hát. | playing basketball, reading
watching TV | /ˈwɒtʃɪŋ ˌtiː ˈviː/ | đang xem ti vi | - | tvxem | *I'm {watching TV}. | Tớ đang xem ti vi. | singing, drawing a picture
writing | /ˈraɪtɪŋ/ | đang viết | - | viet | *I'm {writing}. | Tớ đang viết. | dancing, watching TV`, `
# What are you doing? | What are you doing? = Bạn đang làm gì?; I'm … = Tớ đang … (động từ thêm -ing)
What are you {doing}? | Bạn đang làm gì? | do, does
{What} are you doing? – I'm reading. | Bạn đang làm gì? – Tớ đang đọc sách. | Who, How
What {are} you doing? | Bạn đang làm gì? | is, am
I'm {writing}. | Tớ đang viết. | write, writes
{I'm} watching TV. | Tớ đang xem ti vi. | He's, She's
I'm listening {to} music. | Tớ đang nghe nhạc. | at, in`,
    nguoi("This person is ", "Người này đang ", ["dancing=nhảy múa", "drawing a picture=vẽ tranh", "listening to music=nghe nhạc", "playing basketball=chơi bóng rổ", "reading=đọc sách", "singing=hát", "watching TV=xem ti vi", "writing=viết"]));

  U(19, `
# tu | Hoạt động ngoài trời
cycling | /ˈsaɪklɪŋ/ | đang đạp xe | - | xedap | *He's {cycling}. | Bạn ấy đang đạp xe. | walking, painting
flying a kite | /ˈflaɪɪŋ ə kaɪt/ | đang thả diều | - | thadieu | *He's {flying a kite}. | Bạn ấy đang thả diều. | skating, running
painting | /ˈpeɪntɪŋ/ | đang tô vẽ | - | painting | *Look! I'm {painting}. | Nhìn này! Tớ đang tô vẽ. | skipping, cycling
playing badminton | /ˈpleɪɪŋ ˈbædmɪntən/ | đang chơi cầu lông | - | choicaulong | *He's {playing badminton}. | Bạn ấy đang chơi cầu lông. | flying a kite, walking
running | /ˈrʌnɪŋ/ | đang chạy | - | run | *He's {running}. | Bạn ấy đang chạy. | skipping, painting
skating | /ˈskeɪtɪŋ/ | đang trượt patin | - | truotpatin | *He's {skating}. | Bạn ấy đang trượt patin. | cycling, playing badminton
skipping | /ˈskɪpɪŋ/ | đang nhảy dây | - | skip | *He's {skipping}. | Bạn ấy đang nhảy dây. | running, skating
walking | /ˈwɔːkɪŋ/ | đang đi bộ | - | walking | *He's {walking}. | Bạn ấy đang đi bộ. | flying a kite, painting`, `
# What's he / she doing? | What's he doing? = Bạn nam đang làm gì?; What's she doing? = Bạn nữ đang làm gì?; He's / She's … = Bạn ấy đang …
What's {he} doing? – He's running. | Bạn nam đang làm gì? – Bạn ấy đang chạy. | she, they
What's {she} doing? – She's skipping. | Bạn nữ đang làm gì? – Bạn ấy đang nhảy dây. | he, you
{He's} cycling. | Bạn nam đang đạp xe. | She's, I'm
She's {flying} a kite. | Bạn nữ đang thả diều. | fly, flies
He's {playing} badminton. | Bạn nam đang chơi cầu lông. | play, plays
{What's} she doing? | Bạn nữ đang làm gì? | Who's, Where's`,
    nguoi("This person is ", "Người này đang ", ["cycling=đạp xe", "flying a kite=thả diều", "painting=tô vẽ", "playing badminton=chơi cầu lông", "running=chạy", "skating=trượt patin", "skipping=nhảy dây", "walking=đi bộ"]));

  U(20, `
# tu | Con vật ở sở thú
elephant | /ˈelɪfənt/ | con voi | a | elephant | *I can see an {elephant}. | Tớ nhìn thấy một con voi. | horse, tiger
horse | /hɔːs/ | con ngựa | a | horse | *I can see a {horse}. | Tớ nhìn thấy một con ngựa. | monkey, peacock
monkey | /ˈmʌŋki/ | con khỉ | a | monkey | *I can see a {monkey}. | Tớ nhìn thấy một con khỉ. | tiger, horse
peacock | /ˈpiːkɒk/ | con công | a | cong | *I can see a {peacock}. | Tớ nhìn thấy một con công. | monkey, horse
tiger | /ˈtaɪɡə/ | con hổ | a | tiger | *I can see a {tiger}. | Tớ nhìn thấy một con hổ. | peacock, monkey
# lam | Con vật đang làm gì?
climbing | /ˈklaɪmɪŋ/ | đang leo trèo | - | leocay | *The tiger is {climbing}. | Con hổ đang trèo cây. | counting, dancing
counting | /ˈkaʊntɪŋ/ | đang đếm | - | demso | *The parrot is {counting}. | Con vẹt đang đếm. | swinging, climbing
dancing | /ˈdɑːnsɪŋ/ | đang nhảy múa | - | voimua | *The elephant is {dancing}. | Con voi đang nhảy múa. | counting, swinging
swinging | /ˈswɪŋɪŋ/ | đang đu | - | dudua | *The monkey is {swinging}. | Con khỉ đang đu cành cây. | dancing, counting`, `
# What can you see? | What can you see? = Bạn nhìn thấy gì?; I can see a … = Tớ nhìn thấy một …
{What} can you see? | Bạn nhìn thấy gì? | How, Is
What can you {see}? | Bạn nhìn thấy gì? | is, doing
I {can} see a tiger. | Tớ nhìn thấy một con hổ. | am, is
I can see {an} elephant. | Tớ nhìn thấy một con voi. | a, am | Dùng an trước từ bắt đầu bằng nguyên âm: an elephant.
# What's the … doing? | What's the monkey doing? = Con khỉ đang làm gì?; It's … = Nó đang …
What's the monkey {doing}? | Con khỉ đang làm gì? | do, does
What's the parrot doing? – {It's} counting. | Con vẹt đang làm gì? – Nó đang đếm. | I'm, They're`,
    nguoi("This animal is ", "Con vật này đang ", ["climbing=leo trèo", "counting=đếm", "dancing=nhảy múa", "swinging=đu cành cây"]));

  /* big, small, new, old: hình nào cũng có thể "to" hay "cũ", nên chỉ đưa ra cùng nhau */
  var ta = ["big", "small", "new", "old"];
  CAC_BAI.forEach(function (b) { b.tu.forEach(function (t) { if (ta.indexOf(t.w) >= 0) t.doi = ta; else t.tranh = t.tranh.concat(ta); }); });

  boUnit("tieng-anh-3", { so: 10, xepMax: 10, be: true, on: 5 });
})();

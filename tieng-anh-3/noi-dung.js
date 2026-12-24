/* Nội dung Tiếng Anh 3 tập 1, Unit 1–10 (cách ghi ở ../starters/bai.js). Tên unit, từ và mẫu câu theo sách, câu do Rùa 3C tự viết.
   Mỗi trang unit-N.html gọi baiUnit(N), mỗi trang on-tap-N.html gọi baiOn(N) – hai hàm này do boUnit trong bai.js tạo (5 unit một bài ôn). */
(function () {
  var them = {};
  /* câu Đúng/Sai riêng */
  [["hello", "They say hello.", "Các bạn ấy chào nhau."], ["goodbye", "She says goodbye.", "Bạn ấy chào tạm biệt."], ["fine", "He is fine.", "Bạn ấy khỏe."], ["thank you", "He says thank you.", "Bạn ấy nói cảm ơn."],
   ["name", "This is a name card.", "Đây là một tấm thẻ tên."], ["friend", "They are friends.", "Các bạn ấy là bạn của nhau."], ["yes", "The answer is yes.", "Câu trả lời là có."], ["no", "The answer is no.", "Câu trả lời là không."],
   ["open", "The book is open.", "Quyển sách đang mở."], ["close", "The book is closed.", "Quyển sách đang đóng."], ["come in", "He is coming in.", "Bạn ấy đang đi vào."], ["go out", "She is going out.", "Bạn ấy đang đi ra."],
   ["sit down", "He is sitting down.", "Bạn ấy đang ngồi xuống."], ["stand up", "He is standing up.", "Bạn ấy đang đứng lên."], ["speak", "He is speaking.", "Bạn ấy đang nói."], ["chat", "They are chatting.", "Các bạn ấy đang nói chuyện."],
   ["hair", "This is hair.", "Đây là tóc."]
  ].forEach(function (x) { them[x[0]] = { dung: x[1], dungvi: x[2] }; });
  ["one một", "two hai", "three ba", "four bốn", "five năm", "six sáu", "seven bảy", "eight tám", "nine chín", "ten mười"].forEach(function (x) { x = x.split(" "); them[x[0]] = { dung: "This is number " + x[0] + ".", dungvi: "Đây là số " + x[1] + "." }; });
  ["cooking nấu ăn", "dancing nhảy múa", "drawing vẽ", "painting tô vẽ bằng màu", "running chạy bộ", "singing ca hát", "swimming bơi lội", "walking đi bộ"].forEach(function (x) {
    var w = x.split(" ")[0]; them[w] = { dung: "This hobby is " + w + ".", dungvi: "Sở thích này là " + x.slice(w.length + 1) + "." };
  });
  ["black đen", "blue xanh da trời", "brown nâu", "green xanh lá cây", "orange cam", "red đỏ", "white trắng", "yellow vàng"].forEach(function (x) {
    var w = x.split(" ")[0]; them[w] = { dung: "This is the colour " + w + ".", dungvi: "Đây là màu " + x.slice(w.length + 1) + "." };
  });
  /* các cặp dễ lẫn hình: không đưa ra cùng một câu */
  ["hello,friend", "hello,fine", "hello,goodbye", "fine,friend", "fine,goodbye", "fine,thank you", "fine,name", "fine,yes", "fine,face", "fine,hair", "friend,goodbye", "face,hair", "face,mouth", "face,nose", "face,ear", "face,eye", "face,friend", "face,name",
   "drawing,painting", "running,walking", "art room,painting", "art room,drawing", "music room,singing", "school,goodbye", "classroom,teacher", "library,book", "gym,basketball", "open,book", "close,book", "come in,go out",
   "chat,hello", "chat,friend", "chat,speak", "chat,fine", "red,book", "red,close", "red,school bag", "red,no", "green,yes", "green,classroom", "blue,pen", "blue,ruler", "yellow,notebook", "yellow,pencil", "orange,basketball", "white,volleyball"
  ].forEach(function (c) {
    c = c.split(","); [[0, 1], [1, 0]].forEach(function (i) { var t = them[c[i[0]]] = them[c[i[0]]] || {}; (t.tranh = t.tranh || []).push(c[i[1]]); });
  });
  var U = function (n, bang, np) { taoBai("unit-" + n, bang, them, np, "tieng-anh-3"); };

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

  boUnit("tieng-anh-3", { so: 10, xepMax: 10, be: true, on: 5 });
})();

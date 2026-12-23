taoBai("family", `
# nguoi | Family – Gia đình
mother | /ˈmʌðə/ | mẹ | - | mother | Mum is another word for {mother}. | "Mum" là cách gọi khác của "mother" (mẹ). | brother, father
father | /ˈfɑːðə/ | bố | - | father | Dad is another word for {father}. | "Dad" là cách gọi khác của "father" (bố). | sister, mother
brother | /ˈbrʌðə/ | anh trai / em trai | - | brother | He is a boy. He is my {brother}. | Cậu ấy là con trai. Cậu ấy là anh (em) trai của tớ. | sister, mother
sister | /ˈsɪstə/ | chị gái / em gái | - | sister | She is a girl. She is my {sister}. | Bạn ấy là con gái. Bạn ấy là chị (em) gái của tớ. | brother, grandfather
grandmother | /ˈɡrænmʌðə/ | bà | - | grandmother | My father's mother is my {grandmother}. | Mẹ của bố là bà của tớ. | brother, grandfather
grandfather | /ˈɡrænfɑːðə/ | ông | - | grandfather | My mother's father is my {grandfather}. | Bố của mẹ là ông của tớ. | sister, grandmother
baby | /ˈbeɪbi/ | em bé | - | baby | The {baby} is very small. It can't walk or talk. | Em bé rất nhỏ. Em chưa biết đi, chưa biết nói. | grandfather, father
# tinhtu | What are they like? – Trông như thế nào?
happy | /ˈhæpi/ | vui | - | happy | *He is {happy}. | Bạn ấy vui. | sad, angry
sad | /sæd/ | buồn | - | sad | *He is {sad}. | Bạn ấy buồn. | happy, clean
angry | /ˈæŋɡri/ | tức giận | - | angry | *He is {angry}. | Bạn ấy tức giận. | happy, clean
big | /bɪɡ/ | to, lớn | - | big | *The elephant is {big}. | Con voi to. | small, short
small | /smɔːl/ | nhỏ, bé | - | small | *The mouse is {small}. | Con chuột nhỏ. | big, tall
tall | /tɔːl/ | cao | - | tall | *Look at the arrow. This boy is {tall}. | Nhìn mũi tên nhé. Bạn này cao. | short, small
short | /ʃɔːt/ | thấp | - | short | *Look at the arrow. This boy is {short}. | Nhìn mũi tên nhé. Bạn này thấp. | tall, big
old | /əʊld/ | già | - | grandfather | *My grandfather is {old}. | Ông của tớ đã già. | young, dirty
young | /jʌŋ/ | trẻ, còn nhỏ tuổi | - | baby | *The baby is {young}. | Em bé còn rất nhỏ tuổi. | old, tall
clean | /kliːn/ | sạch | - | clean | *The T-shirt is {clean}. | Cái áo phông sạch. | dirty, angry
dirty | /ˈdɜːti/ | bẩn | - | dirty | *The T-shirt is {dirty}. | Cái áo phông bẩn. | clean, happy
`, (function () {
  var o = {};
  [["mother", "mẹ"], ["father", "bố"], ["brother", "anh (em) trai"], ["sister", "chị (em) gái"], ["grandmother", "bà"], ["grandfather", "ông"]].forEach(function (x) { o[x[0]] = { dung: "This is my " + x[0] + ".", dungvi: "Đây là " + x[1] + " của tớ." }; });
  o.baby = { dung: "This is a baby.", dungvi: "Đây là một em bé." };
  [["happy", "He is", "sad", "Bạn ấy vui.", "sad angry dirty"], ["sad", "He is", "happy", "Bạn ấy buồn.", "happy angry clean"], ["angry", "He is", "happy", "Bạn ấy tức giận.", "happy sad clean"], ["big", "The elephant is", "small", "Con voi to.", "small dirty angry"], ["small", "The mouse is", "big", "Con chuột nhỏ.", "big dirty angry"], ["tall", "This boy is", "short", "Bạn này cao.", "short dirty angry"], ["short", "This boy is", "tall", "Bạn này thấp.", "tall dirty angry"], ["old", "My grandfather is", "young", "Ông của tớ đã già.", "young sad dirty"], ["young", "The baby is", "old", "Em bé còn rất nhỏ tuổi.", "old angry dirty"], ["clean", "The T-shirt is", "dirty", "Cái áo phông sạch.", "dirty sad angry"], ["dirty", "The T-shirt is", "clean", "Cái áo phông bẩn.", "clean sad angry"]]
    .forEach(function (x) { o[x[0]] = { dung: x[1] + " " + x[0] + ".", sai: x[1] + " " + x[2] + ".", dungvi: x[3], doi: x[4].split(" ") }; });
  return o;
})());

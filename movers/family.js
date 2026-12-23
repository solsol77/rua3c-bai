taoBai("family", `
# hohang | My family – Họ hàng của em
parents | /ˈpeərənts/ | bố mẹ | ~These are my~Đây là | parents | Mum and Dad are my {parents}. | Mẹ và bố là bố mẹ của tớ. | grandparents, cousin
grandparents | /ˈɡrænpeərənts/ | ông bà | ~These are my~Đây là | grandparents | My dad's parents are my {grandparents}. | Bố mẹ của bố là ông bà của tớ. | parents, aunt
aunt | /ɑːnt/ | cô, dì, bác gái | ~This is my~Đây là | aunt | My mum's sister is my {aunt}. | Em gái của mẹ là dì của tớ. | uncle, cousin
uncle | /ˈʌŋkl/ | chú, cậu, bác trai | ~This is my~Đây là | uncle | My dad's brother is my {uncle}. | Em trai của bố là chú của tớ. | aunt, cousin
cousin | /ˈkʌzn/ | anh chị em họ | ~This is my~Đây là | cousin | My aunt's son is my {cousin}. | Con trai của dì là anh em họ của tớ. | uncle, parents
# concai | Children and grandchildren – Con và cháu
son | /sʌn/ | con trai | ~He is her~Bạn ấy là | son | *Mrs Hill's got one boy. He's her {son}. | Cô Hill có một cậu bé. Đó là con trai cô. | daughter, granddaughter
daughter | /ˈdɔːtə/ | con gái | ~She is her~Bạn ấy là | daughter | *Mrs Hill's got one girl. She's her {daughter}. | Cô Hill có một bé gái. Đó là con gái cô. | son, grandson
grandson | /ˈɡrænsʌn/ | cháu trai | ~He is her~Bạn ấy là | grandson | *Ben is a boy. He's his grandma's {grandson}. | Ben là con trai. Bạn ấy là cháu trai của bà. | granddaughter, daughter
granddaughter | /ˈɡrændɔːtə/ | cháu gái | ~She is her~Bạn ấy là | granddaughter | *Lucy is a girl. She's her grandma's {granddaughter}. | Lucy là con gái. Bạn ấy là cháu gái của bà. | grandson, son
# nghe | Jobs – Nghề nghiệp
farmer | /ˈfɑːmə/ | nông dân | a | farmer | The {farmer} gets up early and feeds the cows. | Bác nông dân dậy sớm và cho bò ăn. | driver, clown
driver | /ˈdraɪvə/ | tài xế | a | driver | My uncle is a bus {driver}. | Chú tớ là tài xế xe buýt. | teacher, farmer
cook | /kʊk/ | đầu bếp | a | cook | The {cook} is making soup in the kitchen. | Đầu bếp đang nấu canh trong bếp. | driver, teacher
teacher | /ˈtiːtʃə/ | giáo viên | a | teacher | The {teacher} helps the children in the classroom. | Cô giáo giúp các bạn nhỏ trong lớp học. | farmer, driver
doctor | /ˈdɒktə/ | bác sĩ | a | doctor | I was ill, so Mum took me to the {doctor}. | Tớ bị ốm nên mẹ đưa tớ đi bác sĩ. | driver, farmer
pop star | /ˈpɒp stɑː/ | ca sĩ nổi tiếng | a | popstar | My cousin sings very well. She wants to be a {pop star}. | Chị họ tớ hát rất hay. Chị muốn làm ca sĩ nổi tiếng. | driver, farmer
clown | /klaʊn/ | chú hề | a | clown | My uncle works in a circus. He's a {clown}. | Chú tớ làm ở rạp xiếc. Chú là chú hề. | teacher, doctor
`, { "son": { dung: "He is her son.", dungvi: "Bạn ấy là con trai của cô.", sai: "He is her uncle." }, "daughter": { dung: "She is her daughter.", dungvi: "Bạn ấy là con gái của cô.", sai: "She is her aunt." }, "grandson": { dung: "He is her grandson.", dungvi: "Bạn ấy là cháu trai của bà.", sai: "He is her uncle." }, "granddaughter": { dung: "She is her granddaughter.", dungvi: "Bạn ấy là cháu gái của bà.", sai: "She is her aunt." },
  "parents": { sai: "These are my grandparents." }, "grandparents": { sai: "These are my parents." }, "aunt": { sai: "This is my uncle." }, "uncle": { sai: "This is my aunt." }, "cousin": { sai: "This is my grandma." }, "teacher": { tranh: ["doctor", "pop star"] }, "doctor": { tranh: ["teacher"] } }, `
# Sở hữu 's | người + 's + đồ vật / người thân: Tom's bike, my aunt's house
This is my {uncle's} car. | Đây là xe của chú tớ. | uncle, uncles
My {mum's} brother is my uncle. | Em trai của mẹ là cậu của tớ. | mum, mums
Is this {Ben's} hat? | Đây có phải mũ của Ben không? | Ben, he's
# Whose…? và mine, yours | Whose = của ai; mine = của tớ, yours = của cậu, hers = của cô ấy
{Whose} bag is this? – It's Grandma's. | Túi này của ai? – Của bà. | Who, Where
This book is {mine}. I bought it. | Quyển sách này của tớ. Tớ mua nó. | my, me
Is this phone {yours}, Dad? | Điện thoại này của bố ạ? | your, you
That's Aunt Mary's coat. It's {hers}. | Đó là áo khoác của dì Mary. Nó là của dì. | her, she
# me, him, her, us, them | đứng sau động từ: I love him.
My grandparents are kind. I love {them}. | Ông bà tớ hiền lắm. Tớ yêu ông bà. | they, their
That's my uncle. Do you know {him}? | Kia là chú tớ. Cậu có biết chú không? | he, his
We're thirsty. Can you give {us} some water? | Bọn cháu khát. Cô cho bọn cháu ít nước được không? | we, our
# when = khi | I smile when I see my cousin.
My dad sings {when} he cooks. | Bố tớ hát khi nấu ăn. | who, what
I was happy {when} my cousin came. | Tớ rất vui khi anh họ đến. | who, where
`, "movers");

taoBai("grandparents", `
# que | In the countryside – Ở quê ông bà
farm | /fɑːm/ | trang trại | a | farm | There are cows and chickens on the {farm}. | Có bò và gà ở trang trại. | cloud, moon
house | /haʊs/ | ngôi nhà | a | house | My grandparents live in this {house}. | Ông bà tớ sống trong ngôi nhà này. | flower, cloud
garden | /ˈɡɑːdn/ | khu vườn | a | garden | Grandma has got flowers and trees in her {garden}. | Bà có hoa và cây trong vườn. | tractor, cloud
tree | /triː/ | cái cây | a | tree | A {tree} is tall and it has got green leaves. | Cái cây cao và có lá xanh. | tractor, cloud
flower | /ˈflaʊə/ | bông hoa | a | tulip | This {flower} is pink. It smells good. | Bông hoa này màu hồng. Nó thơm lắm. | tractor, moon
tractor | /ˈtræktə/ | máy cày | a | tractor | Grandpa drives a {tractor} on the farm. | Ông lái máy cày ở trang trại. | flower, tree
sun | /sʌn/ | mặt trời | - | sun | The {sun} is yellow and very hot. | Mặt trời màu vàng và rất nóng. | moon, rain
moon | /muːn/ | mặt trăng | - | moon | At night, we can see the {moon}. | Ban đêm, ta thấy mặt trăng. | sun, rainbow
star | /stɑː/ | ngôi sao | a | star | *Look at that {star} in the sky! | Nhìn ngôi sao trên trời kìa! | rainbow, cloud
cloud | /klaʊd/ | đám mây | a | cloud | *There is a white {cloud} in the sky. | Có đám mây trắng trên bầu trời. | star, tree
rain | /reɪn/ | mưa | 0 | rain | I need my umbrella in the {rain}. | Tớ cần ô khi trời mưa. | star, moon
rainbow | /ˈreɪnbəʊ/ | cầu vồng | a | rainbow | A {rainbow} has got a lot of colours. | Cầu vồng có rất nhiều màu. | cloud, moon
# viec | Helping Grandma and Grandpa – Giúp ông bà
feed the chickens | /fiːd ðə ˈtʃɪkɪnz/ | cho gà ăn | - | feed | The chickens are hungry. Let's {feed the chickens}. | Đàn gà đói rồi. Mình cho gà ăn đi. | drink tea, read a book
pick apples | /pɪk ˈæplz/ | hái táo | - | pick | There are red apples on the tree. Let's {pick apples}. | Có táo đỏ trên cây. Mình hái táo đi. | cook dinner, go fishing
water the flowers | /ˈwɔːtə ðə ˈflaʊəz/ | tưới hoa | - | waterflowers | The flowers are dry. Let's {water the flowers}. | Hoa khô rồi. Mình tưới hoa đi. | feed the chickens, ride a horse
go fishing | /ɡəʊ ˈfɪʃɪŋ/ | đi câu cá | - | fishing | Grandpa and I {go fishing} at the river. | Ông và tớ đi câu cá ở sông. | pick apples, cook dinner
ride a horse | /raɪd ə ˈhɔːs/ | cưỡi ngựa | - | horseride | I sit on its back and {ride a horse}. | Tớ ngồi lên lưng và cưỡi ngựa. | read a book, drink tea
cook dinner | /kʊk ˈdɪnə/ | nấu bữa tối | - | cooking | Grandma and I are in the kitchen. We {cook dinner}. | Bà và tớ ở trong bếp. Hai bà cháu nấu bữa tối. | ride a horse, go fishing
drink tea | /drɪŋk ˈtiː/ | uống trà | - | tea | *Grandpa and Grandma {drink tea}. | Ông bà uống trà. | pick apples, ride a horse
read a book | /riːd ə ˈbʊk/ | đọc sách | - | reading | *Grandma and I {read a book}. | Bà và tớ đọc sách. | drink tea, go fishing
`, (function () {
  var o = { sun: { dung: "This is the sun.", dungvi: "Đây là mặt trời." }, moon: { dung: "This is the moon.", dungvi: "Đây là mặt trăng." }, rain: { dungvi: "Đây là mưa.", tranh: ["cloud"] }, cloud: { tranh: ["rain"] }, garden: { tranh: ["tree", "flower"] }, farm: { tranh: ["tractor", "house"] } };
  [["feed the chickens", "cho gà ăn"], ["pick apples", "hái táo"], ["water the flowers", "tưới hoa"], ["go fishing", "đi câu cá"], ["ride a horse", "cưỡi ngựa"], ["cook dinner", "nấu bữa tối"], ["drink tea", "uống trà"], ["read a book", "đọc sách"]].forEach(function (x) { o[x[0]] = { dung: "We " + x[0] + ".", dungvi: "Chúng tớ " + x[1] + "." }; });
  return o;
})());

taoBai("weather", `
# thoitiet | What's the weather like? – Thời tiết thế nào?
sunny | /ˈsʌni/ | nắng | ~It's~Trời | sunny | It's {sunny}. Put on your sunglasses. | Trời nắng. Đeo kính râm vào. | snowing, raining
cloudy | /ˈklaʊdi/ | nhiều mây | ~It's~Trời | cloudy | *It's {cloudy}. I can't see the sun. | Trời nhiều mây. Tớ không thấy mặt trời. | sunny, hot
raining | /ˈreɪnɪŋ/ | đang mưa | ~It's~Trời | rain | It's {raining}. Take your umbrella. | Trời đang mưa. Cầm ô đi. | sunny, hot
snowing | /ˈsnəʊɪŋ/ | đang có tuyết rơi | ~It's~Trời | snowing | It's {snowing}. Let's make a snowman! | Tuyết đang rơi. Mình đắp người tuyết nào! | sunny, hot
windy | /ˈwɪndi/ | có gió | ~It's~Trời | windy | It's very {windy}. My hat flew away! | Trời gió to quá. Mũ tớ bay mất rồi! | hot, sunny
hot | /hɒt/ | nóng | ~It's~Trời | hot | It's {hot} today. I'd like an ice cream. | Hôm nay trời nóng. Tớ muốn ăn kem. | cold, snowing
cold | /kəʊld/ | lạnh | ~It's~Trời | cold | It's {cold}. Put on your coat and gloves. | Trời lạnh. Mặc áo khoác và đeo găng tay vào. | hot, sunny
# bautroi | Look up! – Trên bầu trời
sky | /skaɪ/ | bầu trời | ~This is the~Đây là | sky | *The {sky} is blue and there are two clouds in it. | Bầu trời xanh và có hai đám mây. | ice, rainbow
cloud | /klaʊd/ | đám mây | a | cloud | Look at that white {cloud}. It looks like a sheep. | Nhìn đám mây trắng kìa. Trông như con cừu. | rainbow, moon
rainbow | /ˈreɪnbəʊ/ | cầu vồng | a | rainbow | A {rainbow} has got seven colours. | Cầu vồng có bảy màu. | cloud, moon
moon | /muːn/ | mặt trăng | ~This is the~Đây là | moon | At night, we can see the {moon}. | Ban đêm, chúng ta nhìn thấy mặt trăng. | sun, rainbow
star | /stɑː/ | ngôi sao | a | star | *At night, I can see a small {star} next to the moon. | Ban đêm, tớ thấy một ngôi sao nhỏ cạnh mặt trăng. | sun, rainbow
sun | /sʌn/ | mặt trời | ~This is the~Đây là | sun | The {sun} is yellow and very hot. | Mặt trời màu vàng và rất nóng. | moon, ice
snow | /snəʊ/ | tuyết | 0 | snowflake | Everything is white. There's {snow} on the houses. | Mọi thứ trắng xóa. Có tuyết trên các mái nhà. | sun, rainbow
ice | /aɪs/ | nước đá | 0 | ice | *Put some {ice} in my juice, please. It's too warm. | Cho ít đá vào nước ép giúp tớ. Nước ấm quá. | cloud, star
# mac | What do you need? – Em cần gì?
umbrella | /ʌmˈbrelə/ | cái ô | a | umbrella | I don't want to get wet. Where's my {umbrella}? | Tớ không muốn bị ướt. Ô của tớ đâu? | sunglasses, sweater
coat | /kəʊt/ | áo khoác dài | a | jacket | *It's snowing. Wear your long {coat}. | Tuyết rơi rồi. Mặc áo khoác dài vào. | sunglasses, umbrella
sweater | /ˈswetə/ | áo len | a | sweater | *This {sweater} is warm. Put it on over your shirt. | Áo len này ấm. Mặc ra ngoài áo sơ mi nhé. | boots, gloves
gloves | /ɡlʌvz/ | găng tay | s | gloves | My hands are cold. I need my {gloves}. | Tay tớ lạnh. Tớ cần găng tay. | boots, sunglasses
boots | /buːts/ | đôi ủng, bốt | s | boots | There's water in the street. Put your {boots} on your feet. | Đường có nước. Đi ủng vào chân. | gloves, scarf
sunglasses | /ˈsʌnɡlɑːsɪz/ | kính râm | s | sunglasses | It's sunny. Wear {sunglasses} for your eyes. | Trời nắng. Đeo kính râm cho mắt. | gloves, boots
scarf | /skɑːf/ | khăn quàng cổ | a | scarf | *My neck is cold. I need a {scarf}. | Cổ tớ lạnh. Tớ cần khăn quàng. | umbrella, boots
`, { "sunny": { doi: ["raining", "snowing", "cloudy", "cold"] }, "cloudy": { doi: ["sunny", "hot", "snowing", "raining"] }, "raining": { doi: ["sunny", "hot", "snowing", "windy"] }, "snowing": { doi: ["sunny", "hot", "raining", "windy"] }, "windy": { doi: ["sunny", "hot", "snowing", "raining"] }, "hot": { doi: ["cold", "snowing", "raining", "windy"] }, "cold": { doi: ["hot", "sunny", "raining", "cloudy"] },
  "sky": { doi: ["moon", "rainbow", "star", "ice"] }, "cloud": { tranh: ["sky"] }, "rainbow": { tranh: ["sky"] }, "moon": { tranh: ["sky"] }, "star": { tranh: ["sky", "snow"] }, "sun": { tranh: ["sky"] }, "snow": { tranh: ["ice", "star", "sky"] }, "ice": { tranh: ["snow"] } }, `
# was và were | quá khứ của am / is / are: I, he, she, it + was; you, we, they + were
It {was} very cold yesterday. | Hôm qua trời rất lạnh. | is, were
We {were} at the beach last Sunday. | Chủ nhật trước nhà tớ ở bãi biển. | was, are
The children {were} happy in the snow yesterday. | Hôm qua bọn trẻ rất vui khi chơi tuyết. | was, are
{Was} it windy last night? | Đêm qua trời có gió không? | Were, Is
They {weren't} at home yesterday. | Hôm qua họ không ở nhà. | wasn't, aren't
There {was} a rainbow in the sky last week. | Tuần trước có cầu vồng trên trời. | is, were
# Hỏi về thời tiết | What is / was the weather like? – It's sunny. / It was sunny.
What's the weather {like} today? | Hôm nay thời tiết thế nào? | likes, look
What {was} the weather like yesterday? | Hôm qua thời tiết thế nào? | is, were
{How} about going for a walk? It's sunny. | Đi dạo nhé? Trời đang nắng. | Who, Where
# so và but | so = nên, but = nhưng
It was raining, {so} I took my umbrella. | Trời mưa nên tớ mang ô. | but, or
It's sunny, {but} it's very cold. | Trời nắng nhưng rất lạnh. | so, because
`, "movers");

taoBai("holiday", `
# noi | Holiday places – Nơi đi nghỉ
beach | /biːtʃ/ | bãi biển | a | beach | *We sit on the sand at the {beach}. | Nhà tớ ngồi trên cát ở bãi biển. | mountain, city
island | /ˈaɪlənd/ | hòn đảo | a | island | There is sea all round an {island}. | Xung quanh hòn đảo toàn là biển. | city, mountain
mountain | /ˈmaʊntɪn/ | ngọn núi | a | mountain | It's hard to climb that high {mountain}. | Leo ngọn núi cao đó khó lắm. | beach, city
city | /ˈsɪti/ | thành phố | a | city | *There are lots of tall buildings in the {city}. | Trong thành phố có nhiều nhà cao tầng. | beach, island
sea | /siː/ | biển | ~This is the~Đây là | sea | Dolphins and whales live in the {sea}. | Cá heo và cá voi sống ở biển. | city, mountain
# phuongtien | How do we go? – Phương tiện
by plane | /baɪ ˈpleɪn/ | bằng máy bay | ~We go~Nhà tớ đi | byplane | We went to the airport and travelled {by plane}. | Nhà tớ ra sân bay và đi bằng máy bay. | by ship, by train
by train | /baɪ ˈtreɪn/ | bằng tàu hỏa | ~We go~Nhà tớ đi | train | Go to platform 2 at the station. We're going {by train}. | Ra sân ga số 2. Mình đi bằng tàu hỏa. | by plane, by ship
by ship | /baɪ ˈʃɪp/ | bằng tàu thủy | ~We go~Nhà tớ đi | ship | We crossed the sea {by ship}. | Nhà tớ vượt biển bằng tàu thủy. | by bus, by motorbike
by bus | /baɪ ˈbʌs/ | bằng xe buýt | ~We go~Nhà tớ đi | bus | *There are forty people with us. We're going {by bus}. | Có bốn mươi người đi cùng. Nhà tớ đi bằng xe buýt. | by plane, by motorbike
by motorbike | /baɪ ˈməʊtəbaɪk/ | bằng xe máy | ~We go~Nhà tớ đi | motorbike | Put on your helmet. We're going {by motorbike}. | Đội mũ bảo hiểm vào. Mình đi bằng xe máy. | by plane, by ship
by helicopter | /baɪ ˈhelɪkɒptə/ | bằng trực thăng | ~We go~Nhà tớ đi | helicopter | *We flew over the city {by helicopter}. | Nhà tớ bay trên thành phố bằng trực thăng. | by train, by bus
# mangtheo | Things to take – Đồ mang theo
ticket | /ˈtɪkɪt/ | cái vé | a | ticket | You need a {ticket} to get on the train. | Em cần có vé để lên tàu. | sunglasses, swimsuit
map | /mæp/ | bản đồ | a | map | Where are we? Let's look at the {map}. | Mình đang ở đâu nhỉ? Xem bản đồ nào. | ticket, swimsuit
camera | /ˈkæmərə/ | máy ảnh | a | camera | Smile! I've got my {camera}. | Cười lên! Tớ có máy ảnh đây. | swimsuit, map
sunglasses | /ˈsʌnɡlɑːsɪz/ | kính râm | s | sunglasses | The sun is in my eyes. Where are my {sunglasses}? | Nắng chói mắt quá. Kính râm của tớ đâu? | ticket, camera
swimsuit | /ˈswɪmsuːt/ | đồ bơi | a | swimsuit | Put on your {swimsuit} and jump in the sea. | Mặc đồ bơi vào rồi nhảy xuống biển nào. | map, camera
# lam | Things to do – Việc trong kỳ nghỉ
sail a boat | /seɪl ə ˈbəʊt/ | chèo thuyền buồm | ~We can~Mình có thể | sail | *It's windy on the lake. We can {sail a boat}. | Trên hồ có gió. Mình có thể đi thuyền buồm. | build a sandcastle, take photos
take photos | /teɪk ˈfəʊtəʊz/ | chụp ảnh | ~We can~Mình có thể | photo | Have you got a camera? Let's {take photos}. | Cậu có máy ảnh không? Mình chụp ảnh nhé. | go swimming, sail a boat
build a sandcastle | /bɪld ə ˈsændkɑːsl/ | xây lâu đài cát | ~We can~Mình có thể | suncastle | We've got sand and a bucket. Let's {build a sandcastle}. | Có cát và xô rồi. Mình xây lâu đài cát nào. | go fishing, take photos
go fishing | /ɡəʊ ˈfɪʃɪŋ/ | đi câu cá | ~We can~Mình có thể | fishing | I want fish for dinner. Let's {go fishing}. | Tớ muốn ăn cá tối nay. Mình đi câu cá nhé. | take photos, build a sandcastle
go swimming | /ɡəʊ ˈswɪmɪŋ/ | đi bơi | ~We can~Mình có thể | swimming | The water is warm. Let's {go swimming}. | Nước ấm lắm. Mình đi bơi nào. | take photos, build a sandcastle
`, { "beach": { doi: ["mountain", "city", "island"], sai: "This is a mountain." }, "island": { doi: ["mountain", "city", "beach"], sai: "This is a mountain." }, "mountain": { doi: ["island", "city", "beach", "sea"] }, "city": { doi: ["island", "mountain", "beach", "sea"] }, "sea": { doi: ["mountain", "city", "island"], loai: ["dien", "nhin"] } }, `
# Quá khứ đơn: động từ bất quy tắc | go → went, see → saw, have → had, take → took, buy → bought, eat → ate, swim → swam
Last summer we {went} to the beach. | Mùa hè năm ngoái nhà tớ đi biển. | go, going
I {saw} a dolphin yesterday. | Hôm qua tớ nhìn thấy một con cá heo. | see, seen
We {had} a great holiday last year. | Năm ngoái nhà tớ có kỳ nghỉ tuyệt vời. | have, has
Dad {took} a lot of photos on Sunday. | Chủ nhật bố chụp rất nhiều ảnh. | take, taking
Mum {bought} the tickets last week. | Tuần trước mẹ đã mua vé. | buy, buys
We {ate} ice cream every day last week. | Tuần trước ngày nào bọn tớ cũng ăn kem. | eat, eating
Yesterday I {swam} in the sea. | Hôm qua tớ bơi ở biển. | swim, swimming
# didn't và Did…? | sau did / didn't dùng động từ nguyên mẫu: didn't go, Did you go?
We didn't {go} by plane. | Nhà tớ không đi bằng máy bay. | went, going
{Did} you see any fish? | Cậu có thấy con cá nào không? | Do, Were
Where did you {stay}? – On a small island. | Cậu ở đâu? – Trên một hòn đảo nhỏ. | stayed, staying
She {didn't} buy a map. | Cô ấy đã không mua bản đồ. | wasn't, not
`, "movers");

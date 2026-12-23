taoBai("home", `
# ngoinha | Parts of a house – Các phần của ngôi nhà
roof | /ruːf/ | mái nhà | ~This is the~Đây là | roof | *There's a bird on the {roof} of the house. | Có con chim trên mái nhà. | basement, stairs
balcony | /ˈbælkəni/ | ban công | ~This is the~Đây là | balcony | We stand on the {balcony} and look down at the street. | Nhà tớ đứng ở ban công nhìn xuống phố. | basement, lift
upstairs | /ˌʌpˈsteəz/ | tầng trên | ~This is~Đây là | upstairs | *My bedroom is {upstairs}. | Phòng ngủ của tớ ở tầng trên. | downstairs, basement
downstairs | /ˌdaʊnˈsteəz/ | tầng dưới | ~This is~Đây là | downstairs | *The kitchen is {downstairs}. | Bếp ở tầng dưới. | upstairs, roof
basement | /ˈbeɪsmənt/ | tầng hầm | ~This is the~Đây là | basement | It's dark in the {basement}. It's under the house. | Tầng hầm tối. Nó ở dưới ngôi nhà. | roof, balcony
stairs | /steəz/ | cầu thang bộ | s | stairs | Don't run up the {stairs}! Walk, please. | Đừng chạy lên cầu thang! Đi bộ thôi. | roof, balcony
lift | /lɪft/ | thang máy | a | lift | We live on the tenth floor, so we go up in the {lift}. | Nhà tớ ở tầng mười nên đi lên bằng thang máy. | basement, roof
# dodung | Things at home – Đồ dùng trong nhà
shower | /ˈʃaʊə/ | vòi sen | a | shower | *I wash my body and hair in the {shower}. | Tớ tắm và gội đầu dưới vòi sen. | blanket, towel
towel | /ˈtaʊəl/ | khăn tắm | a | towel | After a swim, dry your body with a {towel}. | Bơi xong, lau khô người bằng khăn tắm. | toothbrush, shower
toothbrush | /ˈtuːθbrʌʃ/ | bàn chải đánh răng | a | toothbrush | I clean my teeth with a {toothbrush}. | Tớ đánh răng bằng bàn chải. | towel, blanket
toothpaste | /ˈtuːθpeɪst/ | kem đánh răng | 0 | toothpaste | Put some {toothpaste} on your toothbrush. | Cho ít kem đánh răng lên bàn chải. | towel, blanket
blanket | /ˈblæŋkɪt/ | cái chăn | a | blanket | It's a cold night. I need a {blanket} on my bed. | Đêm lạnh. Tớ cần một cái chăn trên giường. | shower, toothbrush
lamp | /læmp/ | cái đèn | a | lamp | It's dark. Turn on the {lamp}, please. | Tối rồi. Bật đèn lên giúp nhé. | towel, blanket
laptop | /ˈlæptɒp/ | máy tính xách tay | a | laptop | Mum writes emails on her {laptop}. | Mẹ viết email trên máy tính xách tay. | blanket, shower
sofa | /ˈsəʊfə/ | ghế sofa | a | sofa | Three people can sit on this {sofa}. | Ghế sofa này ngồi được ba người. | toothbrush, lamp
mirror | /ˈmɪrə/ | cái gương | a | mirror | I look at my face in the {mirror}. | Tớ soi mặt trong gương. | blanket, sofa
`, { "roof": { doi: ["downstairs", "basement", "lift", "stairs"] }, "balcony": { doi: ["roof", "basement", "lift", "stairs"] }, "upstairs": { doi: ["downstairs", "basement", "roof", "lift"], dung: "This is upstairs." }, "downstairs": { doi: ["upstairs", "basement", "roof", "lift"] }, "basement": { doi: ["roof", "upstairs", "balcony", "lift"] }, "stairs": { doi: ["roof", "balcony", "lift", "basement"] }, "lift": { doi: ["roof", "balcony", "stairs", "basement"] } }, `
# have to | phải làm gì: I / you / we / they have to, he / she has to + động từ
I {have to} clean my bedroom today. | Hôm nay tớ phải dọn phòng ngủ. | has to, having to
She {has to} go to bed at nine o'clock. | Bạn ấy phải đi ngủ lúc chín giờ. | have to, having to
We don't {have to} get up early on Sunday. | Chủ nhật bọn tớ không phải dậy sớm. | has to, had to
Do you {have to} wash the dishes? | Cậu có phải rửa bát không? | has to, had to
He has to {make} his bed every day. | Ngày nào bạn ấy cũng phải dọn giường. | makes, making
# before và after | before = trước khi, after = sau khi
Wash your hands {before} you eat. | Rửa tay trước khi ăn nhé. | after, than
I brush my teeth {before} I go to sleep. | Tớ đánh răng trước khi đi ngủ. | than, who
I dry my hair {after} I have a shower. | Tớ sấy tóc sau khi tắm. | before, than
Take off your shoes {before} you go to bed. | Cởi giày trước khi lên giường nhé. | after, than
# Việc đang diễn ra | am / is / are + V-ing: đang làm gì ngay lúc này
Look! Dad {is painting} the balcony. | Nhìn kìa! Bố đang sơn ban công. | paints, paint
What {are} you doing? – I'm having a shower. | Cậu đang làm gì đấy? – Tớ đang tắm. | do, is
Be quiet! The baby is {sleeping} upstairs. | Khẽ thôi! Em bé đang ngủ trên tầng. | sleeps, slept
`, "movers");

taoBai("town", `
# noichon | Places in town – Các nơi trong thị trấn
supermarket | /ˈsuːpəmɑːkɪt/ | siêu thị | a | supermarket | We buy milk, rice and soap at the {supermarket}. | Nhà tớ mua sữa, gạo và xà phòng ở siêu thị. | library, cinema
library | /ˈlaɪbrəri/ | thư viện | a | library | Be quiet, please! People are reading in the {library}. | Giữ trật tự nhé! Mọi người đang đọc sách trong thư viện. | funfair, market
cinema | /ˈsɪnəmə/ | rạp chiếu phim | a | cinema | We watch films at the {cinema}. | Nhà tớ xem phim ở rạp. | hospital, market
café | /ˈkæfeɪ/ | quán cà phê | a | cafe | Let's drink some tea and eat cake at the {café}. | Mình uống trà và ăn bánh ở quán cà phê nhé. | library, car park
hospital | /ˈhɒspɪtl/ | bệnh viện | a | hospital | Doctors and nurses work in a {hospital}. | Bác sĩ và y tá làm việc ở bệnh viện. | cinema, funfair
station | /ˈsteɪʃn/ | nhà ga | a | station | We wait for the train at the {station}. | Nhà tớ đợi tàu ở nhà ga. | library, café
bus stop | /ˈbʌs stɒp/ | trạm xe buýt | a | busstop | Wait here at the {bus stop}. The number 9 bus is coming. | Đợi ở trạm xe buýt này. Xe số 9 sắp tới. | swimming pool, circus
market | /ˈmɑːkɪt/ | chợ | a | market | *You can buy fruit and vegetables at the {market}. | Em có thể mua trái cây và rau ở chợ. | swimming pool, library
shopping centre | /ˈʃɒpɪŋ sentə/ | trung tâm mua sắm | a | shoppingcentre | There are fifty shops in the {shopping centre}. | Có năm mươi cửa hàng trong trung tâm mua sắm. | swimming pool, bus stop
sports centre | /ˈspɔːts sentə/ | trung tâm thể thao | a | sportscentre | We play basketball and badminton at the {sports centre}. | Bọn tớ chơi bóng rổ và cầu lông ở trung tâm thể thao. | library, café
swimming pool | /ˈswɪmɪŋ puːl/ | bể bơi | a | pool | The water in the {swimming pool} is blue. Jump in! | Nước trong bể bơi xanh quá. Nhảy xuống nào! | car park, bus stop
car park | /ˈkɑː pɑːk/ | bãi đỗ xe | a | carpark | Dad, there's a place for our car in this {car park}. | Bố ơi, bãi đỗ xe này còn chỗ cho xe mình. | swimming pool, library
funfair | /ˈfʌnfeə/ | hội chợ vui chơi | a | wheel | We went on the big wheel at the {funfair}. | Nhà tớ đi đu quay khổng lồ ở hội chợ vui chơi. | library, hospital
circus | /ˈsɜːkəs/ | rạp xiếc | a | circus | The clowns at the {circus} are very funny. | Các chú hề ở rạp xiếc rất vui. | supermarket, library
# vitri | Where is it? – Ở đâu?
above | /əˈbʌv/ | phía trên | - | above | *The ball is {above} the box. | Quả bóng ở phía trên cái hộp. | below, behind
below | /bɪˈləʊ/ | phía dưới | - | below | *The ball is {below} the box. | Quả bóng ở phía dưới cái hộp. | above, between
near | /nɪə/ | gần | - | near | *The ball is {near} the box. | Quả bóng ở gần cái hộp. | above, below
between | /bɪˈtwiːn/ | ở giữa | - | p-between | *The ball is {between} the boxes. | Quả bóng ở giữa hai cái hộp. | above, behind
behind | /bɪˈhaɪnd/ | phía sau | - | p-behind | *The ball is {behind} the box. | Quả bóng ở phía sau cái hộp. | below, between
opposite | /ˈɒpəzɪt/ | đối diện | - | opposite | *The shop is {opposite} the house. | Cửa hàng ở đối diện ngôi nhà. | above, below
`, (function () {
  var o = {};
  [["above", "box", "ở phía trên cái hộp"], ["below", "box", "ở phía dưới cái hộp"], ["near", "box", "ở gần cái hộp"], ["between", "boxes", "ở giữa hai cái hộp"], ["behind", "box", "ở phía sau cái hộp"]].forEach(function (x) {
    o[x[0]] = { dung: "The ball is " + x[0] + " the " + x[1] + ".", dungvi: "Quả bóng " + x[2] + ".", tranh: ["near", "opposite"], sai: "The ball is " + (x[0] === "above" ? "below" : "above") + " the " + x[1] + "." };
  });
  o.near.tranh = ["opposite"];
  o.opposite = { doi: ["above", "below", "behind", "between"], dung: "The shop is opposite the house.", dungvi: "Cửa hàng ở đối diện ngôi nhà.", sai: "The shop is behind the house." };
  o["shopping centre"] = { tranh: ["supermarket", "market"] }; o.supermarket = { tranh: ["shopping centre", "market"] }; o.market = { tranh: ["supermarket", "shopping centre"] };
  return o;
})(), `
# There is / There are | There is + một; There are + nhiều
There {is} a library in our town. | Thị trấn của tớ có một thư viện. | are, be
There {are} two cinemas near here. | Gần đây có hai rạp chiếu phim. | is, be
{Is} there a bus stop near the school? | Có trạm xe buýt nào gần trường không? | Are, Do
There {aren't} any shops in this street. | Phố này không có cửa hàng nào. | isn't, don't
# to + động từ chỉ mục đích | I go to the library to read = đi thư viện để đọc
We go to the cinema {to watch} films. | Bọn tớ đến rạp để xem phim. | watch, watching
She went to the market {to buy} fish. | Cô ấy ra chợ để mua cá. | buy, buys
I went to the pool {to swim}. | Tớ đến bể bơi để bơi. | swims, swam
# where để tả nơi chốn | a place where… = nơi mà…
A library is a place {where} you can read books. | Thư viện là nơi em có thể đọc sách. | who, what
This is the park {where} we play football. | Đây là công viên nơi bọn tớ đá bóng. | who, what
A hospital is a place {where} doctors work. | Bệnh viện là nơi bác sĩ làm việc. | who, when
`, "movers");

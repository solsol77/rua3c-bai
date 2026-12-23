taoBai("birthday", `
# tiec | At the party – Tiệc sinh nhật
birthday cake | /ˈbɜːθdeɪ keɪk/ | bánh sinh nhật | a | bcake | There are five candles on the {birthday cake}. | Có năm cây nến trên bánh sinh nhật. | balloon, camera
present | /ˈpreznt/ | món quà | a | present | Happy birthday! Open your {present}. | Chúc mừng sinh nhật! Mở quà đi. | candle, balloon
balloon | /bəˈluːn/ | bóng bay | a | balloon | *I've got a big red {balloon}. | Tớ có quả bóng bay to màu đỏ. | candle, present
candle | /ˈkændl/ | cây nến | a | candle | The {candle} is on the cake. It is hot! | Cây nến ở trên bánh. Nóng đấy! | balloon, camera
card | /kɑːd/ | tấm thiệp | a | card | I write "Happy birthday" in the {card}. | Tớ viết "Chúc mừng sinh nhật" vào thiệp. | candle, balloon
sweets | /swiːts/ | kẹo | s | sweets | *Would you like some {sweets}? | Bạn có muốn ăn kẹo không? | balloons, cards
chocolate | /ˈtʃɒklət/ | sô-cô-la | 0 | chocolate | This {chocolate} is brown and sweet. | Thanh sô-cô-la này màu nâu và ngọt. | camera, balloon
biscuit | /ˈbɪskɪt/ | bánh quy | a | biscuit | *I eat a {biscuit} with my milk. | Tớ ăn bánh quy với sữa. | lollipop, balloon
lollipop | /ˈlɒlipɒp/ | kẹo mút | a | lollipop | A {lollipop} is a sweet on a stick. | Kẹo mút là viên kẹo gắn trên que. | candle, card
crown | /kraʊn/ | vương miện | a | crown | I'm the birthday queen. I've got a {crown} on my head. | Tớ là nữ hoàng sinh nhật. Tớ đội vương miện trên đầu. | present, candle
camera | /ˈkæmərə/ | máy ảnh | a | camera | Mum takes photos with her {camera}. | Mẹ chụp ảnh bằng máy ảnh. | crown, candle
juice | /dʒuːs/ | nước ép trái cây | 0 | juice | I'm thirsty. Can I drink some {juice}? | Tớ khát. Tớ uống nước ép được không? | chocolate, sweets
# tuoi | Numbers 11–20 – Số đếm 11–20
${[["eleven", "ɪˈlevn", 11, "twelve", "seven"], ["twelve", "twelv", 12, "twenty", "eleven"], ["thirteen", "ˌθɜːˈtiːn", 13, "fourteen", "eighteen"], ["fourteen", "ˌfɔːˈtiːn", 14, "fifteen", "eleven"], ["fifteen", "ˌfɪfˈtiːn", 15, "sixteen", "thirteen"], ["sixteen", "ˌsɪksˈtiːn", 16, "seventeen", "twelve"], ["seventeen", "ˌsevnˈtiːn", 17, "sixteen", "twenty"], ["eighteen", "ˌeɪˈtiːn", 18, "nineteen", "thirteen"], ["nineteen", "ˌnaɪnˈtiːn", 19, "eighteen", "fourteen"], ["twenty", "ˈtwenti", 20, "twelve", "fifteen"]].map(function (x) { return x[0] + " | /" + x[1] + "/ | số " + x[2] + " | - | n" + x[2] + " | *My cousin is {" + x[0] + "} today. | Hôm nay anh họ tớ tròn " + x[2] + " tuổi. | " + (x[4] === "seven" ? "nineteen" : x[4]) + ", " + x[3]; }).join("\n")}
`, (function () {
  var o = { sweets: { tranh: ["lollipop", "chocolate"] }, lollipop: { tranh: ["sweets"] }, "birthday cake": { tranh: ["candle"] }, candle: { tranh: ["birthday cake"] }, chocolate: { dungvi: "Đây là thanh sô-cô-la." } };
  "eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ").forEach(function (x, i) { o[x] = { dung: "This is number " + x + ".", dungvi: "Đây là số " + (i + 11) + "." }; });
  return o;
})());

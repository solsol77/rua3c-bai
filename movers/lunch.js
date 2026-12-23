taoBai("lunch", `
# doan | Food – Đồ ăn
soup | /suːp/ | món súp, canh | 0 | soup | *I eat hot {soup} with a spoon. | Tớ ăn súp nóng bằng thìa. | cheese, sandwich
pasta | /ˈpæstə/ | mì Ý | 0 | pasta | *I like {pasta} with tomatoes and cheese. | Tớ thích mì Ý với cà chua và phô mai. | pancakes, soup
noodles | /ˈnuːdlz/ | mì, bún | s | noodles | *We eat {noodles} with chopsticks. | Nhà tớ ăn mì bằng đũa. | cheese, pancakes
salad | /ˈsæləd/ | món rau trộn | 0 | salad | *There are tomatoes and green leaves in the {salad}. | Món rau trộn có cà chua và lá xanh. | cheese, pancakes
cheese | /tʃiːz/ | phô mai | 0 | cheese | This yellow {cheese} is made from milk. | Miếng phô mai vàng này làm từ sữa. | salad, pasta
pancakes | /ˈpænkeɪks/ | bánh kếp | s | pancakes | *We make {pancakes} with eggs, milk and flour. | Nhà tớ làm bánh kếp với trứng, sữa và bột. | salad, soup
sandwich | /ˈsænwɪtʃ/ | bánh mì kẹp | a | sandwich | Put the egg between two pieces of bread to make a {sandwich}. | Kẹp trứng giữa hai lát bánh mì để làm bánh mì kẹp. | soup, salad
pizza | /ˈpiːtsə/ | bánh pizza | 0 | pizza | *Cut the {pizza} into eight pieces. | Cắt bánh pizza thành tám miếng. | soup, noodles
vegetables | /ˈvedʒtəblz/ | rau củ | s | vegetables | Carrots, onions and potatoes are {vegetables}. | Cà rốt, hành tây và khoai tây là rau củ. | noodles, pancakes
sauce | /sɔːs/ | nước xốt | 0 | sauce | *Can I have some tomato {sauce} on my chips? | Cho con ít xốt cà chua lên khoai chiên được không? | pancakes, sandwich
# douong | Drinks – Đồ uống
coffee | /ˈkɒfi/ | cà phê | 0 | coffee | Dad drinks black {coffee} in the morning. | Buổi sáng bố uống cà phê đen. | juice, milk
tea | /tiː/ | trà | 0 | tea | *Would you like a cup of green {tea}? | Bà uống một chén trà xanh nhé? | coffee, milk
milkshake | /ˈmɪlkʃeɪk/ | sữa lắc | a | milkshake | *I'd like a strawberry {milkshake}, please. | Cho cháu một ly sữa lắc dâu ạ. | tea, coffee
juice | /dʒuːs/ | nước ép | 0 | juice | Orange {juice} is made from fruit. | Nước cam ép làm từ trái cây. | milk, coffee
milk | /mɪlk/ | sữa | 0 | milk | Cows give us {milk}. | Bò cho chúng ta sữa. | juice, tea
# batdia | On the table – Trên bàn ăn
bowl | /bəʊl/ | cái bát | a | bowl | *Put the soup in a {bowl}. | Múc súp vào bát. | plate, glass
plate | /pleɪt/ | cái đĩa | a | plateve | *Put the sandwich on a {plate}. | Đặt bánh mì kẹp lên đĩa. | bottle, glass
cup | /kʌp/ | cái tách, cái cốc | a | cup | *Grandma drinks a {cup} of hot tea. | Bà uống một tách trà nóng. | plate, basket
glass | /ɡlɑːs/ | cái ly thủy tinh | a | glass | *I drink a {glass} of cold water. | Tớ uống một ly nước lạnh. | plate, bowl
bottle | /ˈbɒtl/ | cái chai | a | bottle | *Open the {bottle} and give me some water. | Mở chai ra và cho tớ ít nước. | plate, basket
basket | /ˈbɑːskɪt/ | cái giỏ | a | basket | *Put the bread and fruit in the picnic {basket}. | Cho bánh mì và trái cây vào giỏ đi dã ngoại. | glass, bottle
`, { "pasta": { tranh: ["noodles"] }, "noodles": { tranh: ["pasta", "soup"] }, "soup": { tranh: ["vegetables", "noodles"] }, "salad": { tranh: ["vegetables"] }, "vegetables": { tranh: ["salad"] }, "coffee": { tranh: [] },
  "pancakes": { dungvi: "Đây là những chiếc bánh kếp." } }, `
# some và any | some: câu khẳng định; any: câu phủ định và câu hỏi
We've got {some} bread. | Nhà mình có ít bánh mì. | any, a
There isn't {any} milk in the bottle. | Trong chai không có chút sữa nào. | some, a
Are there {any} eggs? | Có quả trứng nào không? | a, much
I bought {some} apples for the picnic. | Tớ mua vài quả táo cho buổi dã ngoại. | any, an
# How much và How many | How many + đếm được (apples); How much + không đếm được (milk)
How {many} pancakes would you like? | Cậu muốn mấy cái bánh kếp? | much, old
How {much} juice is there? | Có bao nhiêu nước ép? | many, old
How {many} sandwiches did you make? | Cậu làm mấy cái bánh mì kẹp? | much, any
How {much} cheese do we need? | Mình cần bao nhiêu phô mai? | many, any
# Would you like…? | lời mời lịch sự: Would you like + đồ ăn / to + động từ
{Would} you like some soup? – Yes, please. | Cậu ăn chút súp nhé? – Có, cho tớ xin. | Are, Does
I'd like {to have} pasta for lunch. | Tớ muốn ăn mì Ý cho bữa trưa. | have, having
What {would} you like to drink? – Tea, please. | Cậu muốn uống gì? – Cho tớ trà. | are, does
`, "movers");

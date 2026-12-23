taoBai("food", `
# qua | Fruit – Trái cây
apple | /ˈæpl/ | quả táo | a | apple | *This {apple} is red. | Quả táo này màu đỏ. | banana, orange
banana | /bəˈnɑːnə/ | quả chuối | a | banana | A {banana} is long and yellow. Monkeys like it. | Quả chuối dài và màu vàng. Khỉ rất thích. | apple, coconut
orange | /ˈɒrɪndʒ/ | quả cam | a | orange | This fruit and its colour have got the same name: {orange}. | Loại quả này và màu của nó cùng một tên: orange. | banana, pear
lemon | /ˈlemən/ | quả chanh vàng | a | lemon | A {lemon} is yellow. It isn't sweet. | Quả chanh màu vàng. Nó không ngọt. | coconut, watermelon
mango | /ˈmæŋɡəʊ/ | quả xoài | a | mango | *I like this {mango}. | Tớ thích quả xoài này. | lemon, coconut
pear | /peə/ | quả lê | a | pear | *I like this {pear}. | Tớ thích quả lê này. | apple, orange
pineapple | /ˈpaɪnæpl/ | quả dứa | a | pineapple | *Would you like some {pineapple}? | Bạn có muốn ăn dứa không? | watermelon, mango
coconut | /ˈkəʊkənʌt/ | quả dừa | a | coconut | A {coconut} is brown and white. We can drink its water. | Quả dừa màu nâu và trắng. Ta uống được nước của nó. | banana, lemon
watermelon | /ˈwɔːtəmelən/ | quả dưa hấu | a | watermelon | A {watermelon} is big. It is green outside and red inside. | Quả dưa hấu to. Vỏ xanh, ruột đỏ. | lemon, banana
grapes | /ɡreɪps/ | quả nho | s | grapes | {Grapes} are small and round. | Những quả nho nhỏ và tròn. | bananas, pineapples
# monan | Food and drink – Đồ ăn, thức uống
tomato | /təˈmɑːtəʊ/ | quả cà chua | a | tomato | A {tomato} is red and round. | Quả cà chua màu đỏ và tròn. | carrot, sandwich
potato | /pəˈteɪtəʊ/ | củ khoai tây | a | potato | We make chips from a {potato}. | Ta làm khoai tây chiên từ củ khoai tây. | tomato, cake
carrot | /ˈkærət/ | củ cà rốt | a | carrot | A {carrot} is long and orange. Rabbits like it. | Củ cà rốt dài và màu cam. Thỏ rất thích. | potato, burger
onion | /ˈʌnjən/ | củ hành tây | a | onion | *Put this {onion} in the soup. | Cho củ hành tây này vào canh nhé. | carrot, tomato
egg | /eɡ/ | quả trứng | a | egg | A chicken gives us an {egg}. | Con gà cho ta quả trứng. | onion, ice cream
bread | /bred/ | bánh mì | 0 | bread | I eat {bread} and an egg for breakfast. | Tớ ăn bánh mì và trứng vào bữa sáng. | juice, milk
rice | /raɪs/ | cơm | 0 | rice | *We eat {rice} every day. | Ngày nào nhà tớ cũng ăn cơm. | pizza, bread
noodles | /ˈnuːdlz/ | mì, bún, phở | s | noodles | Pho is a soup with long, white {noodles}. | Phở là món nước có những sợi bánh dài, màu trắng. | burgers, eggs
chicken | /ˈtʃɪkɪn/ | thịt gà | 0 | drumstick | *I'd like some {chicken}, please. | Cho tớ một ít thịt gà nhé. | rice, noodles
meat | /miːt/ | thịt | 0 | meat | Lions eat {meat}. | Sư tử ăn thịt. | cake, bread
burger | /ˈbɜːɡə/ | bánh mì kẹp thịt | a | burger | *I'd like a {burger}, please. | Cho tớ một cái bánh mì kẹp thịt nhé. | pizza, cake
sandwich | /ˈsænwɪtʃ/ | bánh kẹp (sandwich) | a | sandwich | *I've got a {sandwich} for lunch. | Bữa trưa của tớ là bánh sandwich. | pizza, burger
pizza | /ˈpiːtsə/ | bánh pizza | a | pizza | *This {pizza} is for you. | Miếng pizza này cho bạn. | cake, burger
chips | /tʃɪps/ | khoai tây chiên | s | chips | {Chips} are long, yellow pieces of potato. | Khoai tây chiên là những miếng khoai dài, màu vàng. | eggs, cakes
cake | /keɪk/ | bánh ngọt | a | cake | *Would you like some {cake}? | Bạn có muốn ăn bánh ngọt không? | bread, ice cream
ice cream | /ˌaɪs ˈkriːm/ | kem | an | icecream | {Ice cream} is very cold and sweet. | Kem rất lạnh và ngọt. | bread, rice
milk | /mɪlk/ | sữa | 0 | milk | {Milk} is white. We drink it. | Sữa màu trắng. Ta uống sữa. | rice, bread
juice | /dʒuːs/ | nước ép trái cây | 0 | juice | We can make {juice} from oranges. | Ta có thể làm nước ép từ cam. | milk, bread
`, { chicken: { tranh: ["meat"] }, meat: { tranh: ["chicken"] }, "ice cream": { dung: "This is an ice cream.", dungvi: "Đây là cây kem." }, burger: { tranh: ["sandwich"] }, sandwich: { tranh: ["burger", "bread"] }, bread: { tranh: ["sandwich"] } });

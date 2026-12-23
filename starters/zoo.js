taoBai("zoo", `
# convat | At the zoo – Ở vườn thú
bear | /beə/ | con gấu nâu | a | bear | The {bear} is big and brown. It likes honey. | Con gấu to và màu nâu. Nó thích mật ong. | penguin, owl
panda | /ˈpændə/ | gấu trúc | a | panda | The {panda} is a black and white bear. | Gấu trúc là loài gấu màu đen và trắng. | camel, kangaroo
penguin | /ˈpeŋɡwɪn/ | chim cánh cụt | a | penguin | The {penguin} is a bird, but it can't fly. It can swim. | Chim cánh cụt là loài chim nhưng không biết bay. Nó biết bơi. | camel, bat
kangaroo | /ˌkæŋɡəˈruː/ | chuột túi | a | kangaroo | The {kangaroo} can jump very far. | Chuột túi nhảy rất xa. | penguin, camel
camel | /ˈkæml/ | con lạc đà | a | camel | The {camel} lives in hot, dry places. | Lạc đà sống ở nơi nóng và khô. | penguin, panda
koala | /kəʊˈɑːlə/ | gấu túi koala | a | koala | The {koala} is small and grey. It sleeps in trees. | Koala nhỏ và màu xám. Nó ngủ trên cây. | camel, penguin
owl | /aʊl/ | con cú | a | owl | The {owl} is a bird. It has got two big eyes. | Con cú là loài chim. Nó có hai mắt to. | bat, bear
bat | /bæt/ | con dơi | a | bat | The {bat} can fly, but it isn't a bird. | Con dơi biết bay nhưng không phải là chim. | owl, camel
elephant | /ˈelɪfənt/ | con voi | a | elephant | The {elephant} is grey and very big. | Con voi màu xám và rất to. | koala, owl
giraffe | /dʒəˈrɑːf/ | hươu cao cổ | a | giraffe | The {giraffe} is very tall. It eats leaves from trees. | Hươu cao cổ rất cao. Nó ăn lá trên cây. | bat, penguin
monkey | /ˈmʌŋki/ | con khỉ | a | monkey | *The {monkey} has got a long tail. | Con khỉ có cái đuôi dài. | panda, bear
tiger | /ˈtaɪɡə/ | con hổ | a | tiger | The {tiger} has got black stripes. It eats meat. | Con hổ có sọc đen. Nó ăn thịt. | koala, camel
# hanhdong | What can they do? – Chúng biết làm gì?
fly | /flaɪ/ | bay | - | bird | A bird can {fly}. | Con chim biết bay. | read, drive
swim | /swɪm/ | bơi | - | dolphin | A dolphin can {swim} in the sea. | Cá heo biết bơi ở biển. | walk, climb
jump | /dʒʌmp/ | nhảy | - | kangaroo | A kangaroo can {jump}. | Chuột túi biết nhảy. | fly, sing
climb | /klaɪm/ | leo trèo | - | climb | A monkey can {climb} a tree. | Con khỉ biết trèo cây. | swim, read
run | /rʌn/ | chạy | - | horse | A horse can {run} fast. | Con ngựa chạy rất nhanh. | read, fly
sing | /sɪŋ/ | hót, hát | - | sing | Listen! A bird can {sing} a song. | Nghe này! Con chim biết hót một bài. | drive, read
sleep | /sliːp/ | ngủ | - | sleep | It's night. The koala wants to {sleep}. | Đêm rồi. Koala muốn ngủ. | drive, read
walk | /wɔːk/ | đi bộ | - | elephant | An elephant can {walk} on its four big legs. | Con voi biết đi bằng bốn chân to. | fly, sing
read | /riːd/ | đọc | - | reading | Animals can't {read} a book, but I can! | Động vật không biết đọc sách, nhưng tớ biết! | eat, sleep
drive | /draɪv/ | lái xe | - | car | My dad can {drive} a car. | Bố tớ biết lái ô tô. | sing, climb
eat | /iːt/ | ăn | - | carrot | Rabbits like to {eat} carrots. | Thỏ thích ăn cà rốt. | drive, read
`, (function () {
  var o = { bear: { tranh: ["koala", "panda"] }, panda: { tranh: ["bear"] }, koala: { tranh: ["bear"] } };
  [["fly", "A bird can fly.", "A fish can fly.", "Con chim biết bay."], ["swim", "A dolphin can swim.", "A dolphin can walk.", "Cá heo biết bơi."], ["jump", "A kangaroo can jump.", "A kangaroo can fly.", "Chuột túi biết nhảy."], ["climb", "A monkey can climb.", "A monkey can drive.", "Con khỉ biết leo trèo."], ["run", "A horse can run.", "A horse can read.", "Con ngựa biết chạy."], ["sing", "A bird can sing.", "A bird can drive.", "Con chim biết hót."], ["sleep", "The koala can sleep in a tree.", "The koala can read in a tree.", "Koala ngủ được trên cây."], ["walk", "An elephant can walk.", "An elephant can fly.", "Con voi biết đi."], ["read", "I can read a book.", "I can eat a book.", "Tớ đọc được sách."], ["drive", "My dad can drive a car.", "A cat can drive a car.", "Bố tớ biết lái ô tô."], ["eat", "Rabbits can eat carrots.", "Rabbits can read carrots.", "Thỏ ăn được cà rốt."]]
    .forEach(function (x) { o[x[0]] = { dung: x[1], sai: x[2], dungvi: x[3], loai: ["ds", "dien", "xep"] }; });
  return o;
})());

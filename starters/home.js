taoBai("home", `
# phong | Rooms – Các phòng
bedroom | /ˈbedruːm/ | phòng ngủ | a | bedroom | I sleep in my {bedroom}. | Tớ ngủ trong phòng ngủ. | kitchen, garden
bathroom | /ˈbɑːθruːm/ | phòng tắm | a | bathroom | I have a bath in the {bathroom}. | Tớ tắm trong phòng tắm. | kitchen, garden
living room | /ˈlɪvɪŋ ruːm/ | phòng khách | a | livingroom | The sofa and the TV are in the {living room}. | Ghế sofa và ti vi ở trong phòng khách. | bathroom, garden
kitchen | /ˈkɪtʃɪn/ | nhà bếp | a | kitchen | Mum cooks in the {kitchen}. | Mẹ nấu ăn trong nhà bếp. | bathroom, bedroom
dining room | /ˈdaɪnɪŋ ruːm/ | phòng ăn | a | diningroom | We eat dinner in the {dining room}. | Cả nhà ăn tối trong phòng ăn. | bathroom, garden
garden | /ˈɡɑːdn/ | khu vườn | a | garden | There are trees and flowers in the {garden}. | Có cây và hoa trong vườn. | bathroom, kitchen
# do | Furniture – Đồ đạc trong nhà
bed | /bed/ | cái giường | a | bed | I sleep in a {bed}. | Tớ ngủ trên giường. | lamp, door
sofa | /ˈsəʊfə/ | ghế sofa | a | sofa | Three people can sit on this {sofa}. | Ba người có thể ngồi trên ghế sofa này. | clock, lamp
chair | /tʃeə/ | cái ghế | a | chair | One person sits on this {chair}. | Một người ngồi trên cái ghế này. | mirror, clock
table | /ˈteɪbl/ | cái bàn | a | table | We put the plates on the {table}. | Chúng tớ đặt đĩa lên bàn. | window, clock
lamp | /læmp/ | cái đèn | a | lamp | It is dark. Turn on the {lamp}. | Trời tối rồi. Bật đèn lên nhé. | chair, bookcase
door | /dɔː/ | cửa ra vào | a | door | Open the {door} and come in. | Hãy mở cửa và đi vào. | picture, lamp
window | /ˈwɪndəʊ/ | cửa sổ | a | window | I can see the garden from my {window}. | Tớ nhìn thấy khu vườn từ cửa sổ. | cupboard, rug
mirror | /ˈmɪrə/ | cái gương | a | mirror | I can see my face in the {mirror}. | Tớ thấy khuôn mặt mình trong gương. | rug, bed
bookcase | /ˈbʊkkeɪs/ | tủ sách | a | bookcase | There are a lot of books in the {bookcase}. | Có rất nhiều sách trong tủ sách. | mirror, bed
cupboard | /ˈkʌbəd/ | tủ đựng đồ | a | cupboard | The cups and plates are in the {cupboard}. | Cốc và đĩa ở trong tủ. | mirror, radio
rug | /rʌɡ/ | tấm thảm | a | rug | The {rug} is on the floor. We can sit on it. | Tấm thảm ở trên sàn. Chúng ta có thể ngồi lên. | window, lamp
clock | /klɒk/ | đồng hồ | a | clock | Look at the {clock}. It is ten o'clock. | Nhìn đồng hồ kìa. Mười giờ rồi. | sofa, rug
television | /ˈtelɪvɪʒn/ | ti vi | a | tv | We watch cartoons on {television}. | Chúng tớ xem phim hoạt hình trên ti vi. | radio, mirror
radio | /ˈreɪdiəʊ/ | cái đài | a | radio | Grandpa listens to the {radio}. | Ông nghe đài. | bed, window
picture | /ˈpɪktʃə/ | bức tranh | a | picture | There is a {picture} of mountains on the wall. | Có một bức tranh vẽ núi ở trên tường. | rug, sofa
phone | /fəʊn/ | điện thoại | a | phone | I talk to Grandma on the {phone}. | Tớ nói chuyện với bà qua điện thoại. | chair, lamp
# vitri | Where is the ball? – Quả bóng ở đâu?
in | /ɪn/ | ở trong | - | p-in | *The ball is {in} the box. | Quả bóng ở trong cái hộp. | next to, behind
on | /ɒn/ | ở trên | - | p-on | *The ball is {on} the table. | Quả bóng ở trên bàn. | under, in
under | /ˈʌndə/ | ở dưới | - | p-under | *The ball is {under} the table. | Quả bóng ở dưới gầm bàn. | on, in
behind | /bɪˈhaɪnd/ | ở đằng sau | - | p-behind | *The ball is {behind} the box. | Quả bóng ở đằng sau cái hộp. | in front of, under
in front of | /ɪn ˈfrʌnt əv/ | ở đằng trước | - | p-front | *The ball is {in front of} the box. | Quả bóng ở đằng trước cái hộp. | behind, in
next to | /ˈnekst tə/ | ở bên cạnh | - | p-next | *The ball is {next to} the box. | Quả bóng ở bên cạnh cái hộp. | on, in
between | /bɪˈtwiːn/ | ở giữa (hai vật) | - | p-between | *The ball is {between} the two boxes. | Quả bóng ở giữa hai cái hộp. | on, under
`, {
  
  in: { dung: "The ball is in the box.", dungvi: "Quả bóng ở trong cái hộp.", sai: "The ball is under the box." },
  on: { dung: "The ball is on the table.", dungvi: "Quả bóng ở trên bàn.", sai: "The ball is under the table." },
  under: { dung: "The ball is under the table.", dungvi: "Quả bóng ở dưới gầm bàn.", sai: "The ball is on the table." },
  behind: { dung: "The ball is behind the box.", dungvi: "Quả bóng ở đằng sau cái hộp.", sai: "The ball is in front of the box.", tranh: ["on", "next to"] },
  "in front of": { dung: "The ball is in front of the box.", dungvi: "Quả bóng ở đằng trước cái hộp.", sai: "The ball is behind the box.", tranh: ["next to"] },
  "next to": { dung: "The ball is next to the box.", dungvi: "Quả bóng ở bên cạnh cái hộp.", sai: "The ball is in the box.", tranh: ["between", "in front of", "behind"] },
  between: { dung: "The ball is between the two boxes.", dungvi: "Quả bóng ở giữa hai cái hộp.", sai: "The ball is in the box.", tranh: ["next to", "in front of"] }
});

/* Bản mẫu trò chơi: Tiếng Anh 9, Unit 6. Từ và câu ngữ pháp trong sách lấy từ ../tieng-anh-9/noi-dung.js (nạp trước). Định nghĩa, câu mới và từ ngoài sách do Rùa 3C tự viết. */
(function () {
  var tu = [], cu = {};
  CAC_BAI.slice(0, 6).forEach(function (b) { b.tu.forEach(function (x) { cu[x.w] = x; }); });
  /* từ | loại | định nghĩa | phiên âm | nghĩa | câu | nghĩa câu | từ dễ lẫn. Từ có hình trong sách thì bỏ trống từ cột phiên âm. */
  var dat = function (src, bang) {
    bang.trim().split("\n").forEach(function (d) {
      var c = d.split("|").map(function (x) { return x.trim(); }), x = cu[c[0]];
      tu.push({ w: c[0], loai: c[1], dn: c[2], src: src, g: src, ipa: x ? x.ipa : c[3], vi: x ? x.vi : c[4], cau: x ? x.cau : c[5], cauvi: x ? x.cauvi : c[6], tranh: (c[7] || "").split(",").map(function (y) { return y.trim(); }) });
    });
  };
  dat("bai", `
nuclear family | n | a family with only parents and their children | | | | | extended family
extended family | n | a family with grandparents, uncles or aunts living together | | | | | nuclear family
housework | n | jobs like cooking, cleaning and washing clothes at home
privacy | n | being alone, with nobody watching you or reading your messages
ox cart | n | a simple vehicle pulled by a strong farm animal
oil lamp | n | a light that burns a liquid and needs no electricity
monk | n | a religious man who lives in a pagoda
electric fan | n | a machine that moves the air to keep you cool
taking notes | n | writing down the main points while you listen
dyed hair | n | hair that has been changed to another colour
online learning | n | studying over the Internet, not in a classroom
opportunity | n | a chance to do something good | /ˌɒpəˈtjuːnəti/ | cơ hội | Young people have more opportunities to study abroad. | Người trẻ có nhiều cơ hội đi du học hơn.
memorise | v | to learn something so well that you can say it without looking | /ˈmeməraɪz/ | học thuộc lòng | We had to memorise long lessons. | Chúng tôi từng phải học thuộc những bài dài.
pursue | v | to keep trying to reach a goal or a dream | /pəˈsjuː/ | theo đuổi | She wants to pursue her dream of being a doctor. | Bạn ấy muốn theo đuổi ước mơ làm bác sĩ.
replace | v | to take the place of something | /rɪˈpleɪs/ | thay thế | Smartphones may replace cameras one day. | Có ngày điện thoại sẽ thay máy ảnh.
dependent | adj | needing help from someone or something | /dɪˈpendənt/ | phụ thuộc | Children are too dependent on their phones. | Trẻ em quá phụ thuộc vào điện thoại.
western | adj | from Europe or North America | /ˈwestən/ | thuộc phương Tây | Western fashion is popular with teens here. | Thời trang phương Tây được tuổi teen ở đây ưa chuộng.
`);
  dat("on", `
artisan | n | a person who makes beautiful things by hand | /ˌɑːtɪˈzæn/ | nghệ nhân | My father is a skilled artisan. | Bố tớ là nghệ nhân lành nghề.
suburb | n | an area outside the centre of a city where people live
pottery | n | pots, bowls and dishes made from clay
litter | n | rubbish that people leave on the ground
metro | n | a train system that runs under or above a city
deadline | n | the last day or time to finish a piece of work
distraction | n | something that takes your attention away from your work
castle | n | a large, strong building where kings lived long ago
anniversary | n | the date when you remember a special event from an earlier year
barefoot | adj | without shoes or socks
ancient | adj | very old, from thousands of years ago | /ˈeɪnʃənt/ | cổ xưa | This ancient town is 2,000 years old. | Thị trấn cổ này đã 2.000 năm tuổi. | old-fashioned
preserve | v | to keep something safe for the future | /prɪˈzɜːv/ | gìn giữ | We should preserve our heritage. | Chúng ta nên gìn giữ di sản.
thrilling | adj | very exciting
`);
  dat("them", `
ancestor | n | a person in your family who lived a very long time ago | /ˈænsestə/ | tổ tiên | My ancestor built this house two hundred years ago. | Tổ tiên tớ xây ngôi nhà này hai trăm năm trước.
hardship | n | a difficult life without enough money or food | /ˈhɑːdʃɪp/ | sự gian khổ | People lived through great hardship during the war. | Người dân đã trải qua bao gian khổ trong chiến tranh.
childhood | n | the time when you are a child | /ˈtʃaɪldhʊd/ | tuổi thơ | Grandpa spent his childhood in a small village. | Ông có tuổi thơ ở một ngôi làng nhỏ.
wisdom | n | good judgement that comes from experience | /ˈwɪzdəm/ | sự thông thái | Young people can learn from the wisdom of old people. | Người trẻ học được từ sự thông thái của người già.
nostalgic | adj | happy and a little sad when you think about the past | /nɒˈstældʒɪk/ | hoài niệm | Old songs make my parents feel nostalgic. | Những bài hát cũ khiến bố mẹ tớ thấy hoài niệm.
old-fashioned | adj | not modern; no longer in style | /ˌəʊld ˈfæʃnd/ | lỗi thời | My sister thinks this dress is old-fashioned. | Chị tớ nghĩ chiếc váy này lỗi thời. | ancient
inherit | v | to receive money or a house from someone in your family who has died | /ɪnˈherɪt/ | thừa kế | They will inherit their grandparents' house. | Họ sẽ thừa kế ngôi nhà của ông bà.
`);

  var muc = { dien: [], loi: [] };
  var np = function (ds, src) { ds.forEach(function (x) { muc.dien.push({ src: src, cau: x.cau, vi: x.cauvi, nhieu: x.nhieu, ghi: x.ghi, w: "" }); }); };
  np(CAC_BAI[5].tu.filter(function (x) { return x.w !== "old television"; }), "bai"); np(CAC_BAI[5].np, "bai"); np(CAC_BAI[2].np.concat(CAC_BAI[3].np, CAC_BAI[4].np), "on");
  /* câu | nghĩa | hai đáp án sai */
  var dien = function (src, bang) { bang.trim().split("\n").forEach(function (d) { var c = d.split("|").map(function (x) { return x.trim(); }); muc.dien.push({ src: src, cau: c[0], vi: c[1], nhieu: c[2].split(",").map(function (x) { return x.trim(); }) }); }); };
  dien("bai", `
There are only four people in my {nuclear family}: Mum, Dad, my brother and me. | Gia đình hạt nhân của tớ chỉ có bốn người: bố, mẹ, em trai và tớ. | extended family, ox cart
Our {extended family} has eleven people from three generations. | Đại gia đình tớ có mười một người thuộc ba thế hệ. | nuclear family, oil lamp
On Sundays I do the {housework} while Mum has a rest. | Chủ nhật tớ làm việc nhà để mẹ nghỉ ngơi. | privacy, monk
She locks her diary because she wants some {privacy}. | Bạn ấy khóa nhật ký vì muốn có sự riêng tư. | housework, online learning
The {ox cart} moved slowly along the village road. | Chiếc xe bò đi chậm rãi trên đường làng. | oil lamp, electric fan
The room was dark, so Grandma lit the {oil lamp}. | Phòng tối nên bà thắp đèn dầu. | electric fan, ox cart
The {monk} gets up at 4 a.m. and prays at the pagoda. | Nhà sư dậy lúc 4 giờ sáng và tụng kinh ở chùa. | privacy, ox cart
Before the {electric fan}, people used paper fans to keep cool. | Trước khi có quạt điện, người ta dùng quạt giấy cho mát. | oil lamp, ox cart
{Taking notes} helps you remember the lesson. | Ghi chép giúp bạn nhớ bài. | Dyed hair, An ox cart
Her {dyed hair} was black last week and is pink today. | Tóc nhuộm của cô ấy tuần trước màu đen, hôm nay màu hồng. | privacy, housework
You need a good Internet connection for {online learning}. | Cần mạng tốt để học trực tuyến. | oil lamps, ox carts
`);
  dien("them", `
Every spring we visit the grave of an {ancestor}. | Mỗi mùa xuân nhà tớ đi thăm mộ tổ tiên. | electric fan, opportunity
Grandma grew up in {hardship}: there was never enough rice. | Bà lớn lên trong gian khổ: chẳng bao giờ đủ gạo. | privacy, wisdom
Looking at old photos makes Dad feel {nostalgic}. | Nhìn ảnh cũ, bố thấy hoài niệm. | dependent, western
He will {inherit} his grandfather's old house one day. | Một ngày nào đó cậu ấy sẽ thừa kế ngôi nhà cũ của ông. | memorise, pursue
`);
  /* các phần của câu cách nhau bằng /, phần sai trong ngoặc [ ] | sửa thành | giải thích */
  var loi = function (src, bang) {
    bang.trim().split("\n").forEach(function (d) {
      var c = d.split("|").map(function (x) { return x.trim(); }), a = c[0].split("/").map(function (x) { return x.trim(); }), k = a.findIndex(function (x) { return x[0] === "["; });
      a[k] = a[k].slice(1, -1); muc.loi.push({ src: src, doan: a, sai: k, dung: c[1], vi: c[2], goiy: c[3] });
    });
  };
  loi("bai", `
My parents / plan / [buying] / a new house. | to buy | plan + to V: dự định làm gì
She / agreed / [sharing] / her room. | to share | agree + to V: đồng ý làm gì
We / hope / [seeing] / you again. | to see | hope + to V: mong được làm gì
I / enjoy / [to listen] / to old stories. | listening | enjoy + V-ing: thích làm gì
He / suggested / [to go] / by train. | going | suggest + V-ing: gợi ý làm gì
She / avoids / [to eat] / late at night. | eating | avoid + V-ing: tránh làm gì
They / decided / [moving] / to the city. | to move | decide + to V: quyết định làm gì
We practise / [to speak] / English / every day. | speaking | practise + V-ing: luyện làm gì
Do you / mind / [to open] / the window? | opening | mind + V-ing: phiền làm gì
Children / are too dependent / [at] / their phones. | on | dependent on: phụ thuộc vào
Now / both men and women / [shares] / the housework. | share | Chủ ngữ số nhiều (men and women) thì động từ không thêm s
Online learning / [let] / us / study at home. | lets | Online learning là chủ ngữ số ít nên động từ thêm s
There was no electricity, / so she / [studies] / by an oil lamp. | studied | Chuyện đã qua dùng quá khứ đơn: study thành studied
`);
  loi("on", `
I wish / I / [have] / a time machine. | had | wish + quá khứ đơn: điều ước trái với hiện tại
While Mum was cooking, / Dad / [were reading] / a newspaper. | was reading | Dad là số ít nên dùng was
We / have lived here / [since] / ten years. | for | for + khoảng thời gian; since + mốc thời gian
She / [have never tried] / snorkelling / before. | has never tried | She đi với has
We / [have gone] / to Phu Quoc / last summer. | went | last summer là mốc đã qua nên dùng quá khứ đơn
`);
  loi("them", `
Old songs / make / my parents / [to feel nostalgic.] | feel nostalgic. | make + ai + động từ nguyên không to | Nhìn vào phần đứng sau “make my parents”
The older he gets, / [the most nostalgic] / he / feels. | the more nostalgic | càng … càng …: the + so sánh hơn, the + so sánh hơn | Câu theo mẫu “càng … càng …”
`);

  window.TRO = {
    ma: "tieng-anh-9/unit-6", lop: 9, kieu: "lon", phieu: "../tieng-anh-9/unit-6.html", tu: tu, muc: muc,
    /* động từ + dạng đúng, dạng sai */
    nhanh: "want decide hope plan agree promise learn offer refuse".split(" ").map(function (v) { return [v, "to do", "doing"]; }).concat("enjoy finish avoid mind suggest practise keep".split(" ").map(function (v) { return [v, "doing", "to do"]; })),
    tro: [
      { ma: "tron", ten: "Chơi trộn 10 câu", bt: "🎯", mau: "#ffc531", ta: "Định nghĩa, điền từ, tìm lỗi và một câu bất ngờ", dang: ["dn", "dien", "loi"] },
      { ma: "giay", ten: "Thử thách 60 giây", bt: "⏱", mau: "#ff9d8a", ta: "Phá kỷ lục của chính mình" },
      { ma: "doantu", ten: "Đoán từ bí ẩn", bt: "🕵️", mau: "#8fd3c1", ta: "6 lượt để tìm ra từ" },
      { ma: "ochu", ten: "Ô chữ nhỏ", bt: "✏️", mau: "#a9c4ff", ta: "Đọc định nghĩa, điền từ cắt nhau" },
      { ma: "timloi", ten: "Tìm lỗi sai", bt: "🔍", mau: "#d9b8ff", ta: "Mỗi câu có đúng một chỗ sai", dang: ["loi"] },
      { ma: "ghep", ten: "Ghép định nghĩa", bt: "🔗", mau: "#ffd0e4", ta: "Nối 6 từ với nghĩa tiếng Anh" }
    ]
  };
})();

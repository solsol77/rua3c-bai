(function () {
  // từ | phiên âm | nghĩa | nhóm | câu | nghĩa câu | 2 từ gây nhiễu | số nhiều (nếu đặc biệt)
  var ds = [
    ["cat", "/kæt/", "con mèo", "nha", "The {cat} says “meow”.", "Con mèo kêu “meo meo”.", "dog,duck"],
    ["dog", "/dɒɡ/", "con chó", "nha", "The {dog} says “woof”.", "Con chó sủa “gâu gâu”.", "cat,sheep"],
    ["rabbit", "/ˈræbɪt/", "con thỏ", "nha", "The {rabbit} has got long ears. It can hop.", "Con thỏ có tai dài. Nó biết nhảy.", "duck,chicken"],
    ["mouse", "/maʊs/", "con chuột", "nha", "The {mouse} is very small. It has got a long tail.", "Con chuột rất nhỏ. Nó có cái đuôi dài.", "cow,horse", "mice"],
    ["chicken", "/ˈtʃɪkɪn/", "con gà", "nha", "The {chicken} gives us eggs.", "Con gà cho chúng ta trứng.", "cow,dog"],
    ["duck", "/dʌk/", "con vịt", "nha", "The {duck} says “quack”. It can swim.", "Con vịt kêu “cạp cạp”. Nó biết bơi.", "cat,goat"],
    ["cow", "/kaʊ/", "con bò", "nha", "The {cow} gives us milk.", "Con bò cho chúng ta sữa.", "duck,chicken"],
    ["horse", "/hɔːs/", "con ngựa", "nha", "The {horse} is big. We can ride it.", "Con ngựa to. Chúng ta có thể cưỡi nó.", "mouse,rabbit"],
    ["donkey", "/ˈdɒŋki/", "con lừa", "nha", "The {donkey} looks like a small horse with long ears.", "Con lừa trông giống con ngựa nhỏ có tai dài.", "duck,cat"],
    ["goat", "/ɡəʊt/", "con dê", "nha", "The {goat} has got two horns and a beard.", "Con dê có hai cái sừng và bộ râu.", "rabbit,chicken"],
    ["sheep", "/ʃiːp/", "con cừu", "nha", "The {sheep} gives us wool.", "Con cừu cho chúng ta len.", "dog,duck", "sheep"],
    ["fish", "/fɪʃ/", "con cá", "nha", "The {fish} lives in water. It has got no legs.", "Con cá sống dưới nước. Nó không có chân.", "horse,cat", "fish"],
    ["elephant", "/ˈelɪfənt/", "con voi", "hoang", "The {elephant} is very big. It has got a long trunk.", "Con voi rất to. Nó có cái vòi dài.", "tiger,monkey"],
    ["tiger", "/ˈtaɪɡə/", "con hổ", "hoang", "The {tiger} is orange with black stripes.", "Con hổ màu cam có sọc đen.", "lion,elephant"],
    ["lion", "/ˈlaɪən/", "con sư tử", "hoang", "The {lion} is a big yellow cat.", "Sư tử là một loài mèo lớn màu vàng.", "zebra,hippo"],
    ["monkey", "/ˈmʌŋki/", "con khỉ", "hoang", "The {monkey} likes bananas. It can climb trees.", "Con khỉ thích chuối. Nó biết leo cây.", "zebra,crocodile"],
    ["giraffe", "/dʒəˈrɑːf/", "con hươu cao cổ", "hoang", "The {giraffe} has got a very long neck.", "Hươu cao cổ có cái cổ rất dài.", "hippo,lion"],
    ["zebra", "/ˈzebrə/", "con ngựa vằn", "hoang", "The {zebra} is black and white. It looks like a horse.", "Ngựa vằn có màu đen và trắng. Nó trông giống con ngựa.", "tiger,elephant"],
    ["hippo", "/ˈhɪpəʊ/", "con hà mã", "hoang", "The {hippo} is big and grey. It has got a very big mouth.", "Hà mã to và màu xám. Nó có cái miệng rất to.", "giraffe,parrot"],
    ["polar bear", "/ˌpəʊlə ˈbeə/", "gấu trắng Bắc Cực", "hoang", "The {polar bear} is big and white. It lives in a very cold place.", "Gấu trắng to và màu trắng. Nó sống ở nơi rất lạnh.", "lion,giraffe"],
    ["parrot", "/ˈpærət/", "con vẹt", "hoang", "The {parrot} is a bird. It can say “hello”.", "Con vẹt là một loài chim. Nó biết nói “hello”.", "snake,tiger"],
    ["crocodile", "/ˈkrɒkədaɪl/", "con cá sấu", "hoang", "The {crocodile} is long. It has got a lot of big teeth.", "Cá sấu dài. Nó có rất nhiều răng to.", "parrot,spider"],
    ["snake", "/sneɪk/", "con rắn", "hoang", "The {snake} is long. It has got no legs.", "Con rắn dài. Nó không có chân.", "lizard,crocodile"],
    ["lizard", "/ˈlɪzəd/", "con thằn lằn", "hoang", "The {lizard} is small. It has got four legs and a long tail.", "Thằn lằn nhỏ. Nó có bốn chân và cái đuôi dài.", "snake,spider"],
    ["frog", "/frɒɡ/", "con ếch", "hoang", "The {frog} is small and green. It can jump.", "Con ếch nhỏ và màu xanh lá. Nó biết nhảy.", "snake,elephant"],
    ["spider", "/ˈspaɪdə/", "con nhện", "hoang", "The {spider} has got eight legs.", "Con nhện có tám chân.", "frog,lizard"]
  ];
  var tu = ds.map(function (d, i) {
    var file = d[0].replace(" ", "-"), n = 2 + i % 4, so = ["", "", "two", "three", "four", "five"][n];
    var nhieu = function (w) { var x = ds.find(function (y) { return y[0] === w; }); return x[7] || w + "s"; };
    var demDuoc = file !== "lizard" && file !== "polar-bear"; // hai hình này nặng, không lặp nhiều lần
    var c = demDuoc && i % 2 ? function (w) { return "I can see " + so + " " + nhieu(w) + "."; } : function (w) { return "This is " + (/^[aeiou]/.test(w) ? "an " : "a ") + w + "."; };
    var dem = demDuoc && i % 2;
    return { w: d[0], ipa: d[1], vi: d[2], g: d[3], pic: { h: file }, picds: dem ? { h: file, n: n } : null, cau: d[4], cauvi: d[5], nhieu: d[6].split(","), dung: c(d[0]), dungvi: dem ? "Em thấy " + n + " " + d[2] + "." : "Đây là " + d[2] + ".", sai: function (x) { return c(x.w); } };
  });
  window.BAI = { ma: "animals", nhom: [["nha", "Con vật quanh ta"], ["hoang", "Động vật hoang dã"]], tu: tu };
  (window.CAC_BAI = window.CAC_BAI || []).push(window.BAI);
})();

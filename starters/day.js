taoBai("day", `
# viec | My day – Một ngày của em
wake up | /weɪk ˈʌp/ | thức dậy | - | alarm | The clock rings. I {wake up}. | Đồng hồ reo. Tớ thức dậy. | go to bed, have dinner
brush my teeth | /brʌʃ maɪ ˈtiːθ/ | đánh răng | - | toothbrush | My mouth is clean. I {brush my teeth} every day. | Miệng tớ sạch. Ngày nào tớ cũng đánh răng. | watch TV, go to school
have breakfast | /hæv ˈbrekfəst/ | ăn sáng | - | breakfast | I {have breakfast} in the morning. | Tớ ăn sáng vào buổi sáng. | have dinner, go to bed
go to school | /ɡəʊ tə ˈskuːl/ | đi học | - | school | I take my bag and {go to school}. | Tớ cầm cặp và đi học. | have a bath, go to bed
have lunch | /hæv ˈlʌntʃ/ | ăn trưa | - | lunchtime | At twelve o'clock, I {have lunch}. | Lúc mười hai giờ trưa, tớ ăn trưa. | have breakfast, wake up
do homework | /duː ˈhəʊmwɜːk/ | làm bài tập | - | homework | I sit at my desk and {do homework}. | Tớ ngồi vào bàn và làm bài tập. | have a bath, go to bed
watch TV | /wɒtʃ tiː ˈviː/ | xem ti vi | - | tv | I sit on the sofa and {watch TV}. | Tớ ngồi trên ghế sofa và xem ti vi. | have a bath, go to school
have dinner | /hæv ˈdɪnə/ | ăn tối | - | dinner | We {have dinner} in the evening. | Cả nhà ăn tối vào buổi tối. | have breakfast, wake up
have a bath | /hæv ə ˈbɑːθ/ | tắm | - | bathing | I {have a bath} in the bathroom. | Tớ tắm trong phòng tắm. | have lunch, watch TV
go to bed | /ɡəʊ tə ˈbed/ | đi ngủ | - | inbed | It's night. I {go to bed}. | Đêm rồi. Tớ đi ngủ. | go to school, have lunch
# buoi | Parts of the day – Các buổi trong ngày
morning | /ˈmɔːnɪŋ/ | buổi sáng | 0 | morning | Good {morning}! It's time for breakfast. | Chào buổi sáng! Đến giờ ăn sáng rồi. | night, evening
afternoon | /ˌɑːftəˈnuːn/ | buổi chiều | 0 | afternoon | It's three o'clock in the {afternoon}. The sun is hot. | Ba giờ chiều rồi. Trời nắng nóng. | night, evening
evening | /ˈiːvnɪŋ/ | buổi tối | 0 | evening | We have dinner at seven o'clock in the {evening}. | Cả nhà ăn tối lúc bảy giờ tối. | morning, afternoon
night | /naɪt/ | ban đêm | 0 | night | Good {night}! See you tomorrow. | Chúc ngủ ngon! Mai gặp nhé. | lunch, breakfast
# gio | What time is it? – Mấy giờ rồi?
${[["one", "wʌn", 1, "two", "seven"], ["two", "tuː", 2, "ten", "one"], ["three", "θriː", 3, "nine", "four"], ["four", "fɔː", 4, "eight", "five"], ["five", "faɪv", 5, "seven", "one"], ["six", "sɪks", 6, "twelve", "three"], ["seven", "ˈsevn", 7, "five", "six"], ["eight", "eɪt", 8, "four", "ten"], ["nine", "naɪn", 9, "three", "six"], ["ten", "ten", 10, "two", "eleven"], ["eleven", "ɪˈlevn", 11, "ten", "one"], ["twelve", "twelv", 12, "six", "eleven"]].map(function (x) { return x[0] + " o'clock | /" + x[1] + " əˈklɒk/ | " + x[2] + " giờ | - | t" + x[2] + " | *It's {" + x[0] + " o'clock}. | Bây giờ là " + x[2] + " giờ. | " + x[3] + " o'clock, " + x[4] + " o'clock"; }).join("\n")}
`, (function () {
  var o = {};
  [["wake up", "thức dậy"], ["brush my teeth", "đánh răng"], ["have breakfast", "ăn sáng"], ["go to school", "đi học"], ["have lunch", "ăn trưa"], ["do homework", "làm bài tập"], ["watch TV", "xem ti vi"], ["have dinner", "ăn tối"], ["have a bath", "tắm"], ["go to bed", "đi ngủ"]].forEach(function (x) { o[x[0]] = { dung: "I " + x[0] + ".", dungvi: "Tớ " + x[1] + "." }; });
  [["morning", "buổi sáng", ["evening"]], ["afternoon", "buổi chiều", ["morning"]], ["evening", "buổi tối", ["night"]], ["night", "ban đêm", ["evening"]]].forEach(function (x) { o[x[0]] = { dung: "It's " + x[0] + ".", dungvi: "Bây giờ là " + x[1] + ".", tranh: x[2] }; });
  "one two three four five six seven eight nine ten eleven twelve".split(" ").forEach(function (x, i) { o[x + " o'clock"] = { dung: "It's " + x + " o'clock.", dungvi: "Bây giờ là " + (i + 1) + " giờ." }; });
  return o;
})());

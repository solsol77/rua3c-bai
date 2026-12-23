taoBai("matter", `
# om | I'm not well – Em không khỏe
headache | /ˈhedeɪk/ | đau đầu | ~I've got a~Tớ bị | headache | *My head hurts. I've got a {headache}. | Đầu tớ đau. Tớ bị đau đầu. | cough, toothache
toothache | /ˈtuːθeɪk/ | đau răng | ~I've got~Tớ bị | toothache | I ate too many sweets. Now I've got {toothache}. | Tớ ăn nhiều kẹo quá. Giờ tớ bị đau răng. | earache, backache
earache | /ˈɪəreɪk/ | đau tai | ~I've got~Tớ bị | earache | My ear hurts and I can't hear well. I've got {earache}. | Tai tớ đau và nghe không rõ. Tớ bị đau tai. | toothache, backache
stomach-ache | /ˈstʌmək eɪk/ | đau bụng | ~I've got~Tớ bị | stomachache | I ate ten pancakes! Now I've got {stomach-ache}. | Tớ ăn mười cái bánh kếp! Giờ tớ bị đau bụng. | earache, headache
backache | /ˈbækeɪk/ | đau lưng | ~I've got~Tớ bị | backache | Grandpa carried a heavy box. Now he's got {backache}. | Ông vác cái hộp nặng. Giờ ông bị đau lưng. | toothache, earache
cold | /kəʊld/ | cảm lạnh | ~I've got a~Tớ bị | sneeze | *My nose is red. "Atishoo!" I've got a {cold}. | Mũi tớ đỏ. "Hắt xì!" Tớ bị cảm lạnh. | headache, backache
cough | /kɒf/ | ho | ~I've got a~Tớ bị | cough | *My throat hurts and I've got a bad {cough}. | Tớ đau họng và ho nhiều. | toothache, backache
temperature | /ˈtemprətʃə/ | sốt | ~I've got a~Tớ bị | thermo | *I'm very hot. Mum says I've got a {temperature}. | Người tớ nóng ran. Mẹ bảo tớ bị sốt. | cough, toothache
# cothe | My body – Cơ thể
neck | /nek/ | cái cổ | ~This is my~Đây là | neck | A giraffe has got a very long {neck}. | Hươu cao cổ có cái cổ rất dài. | shoulder, stomach
shoulder | /ˈʃəʊldə/ | cái vai | ~This is my~Đây là | shoulder | *The parrot sat on the pirate's {shoulder}. | Con vẹt đậu trên vai tên cướp biển. | stomach, tooth
back | /bæk/ | cái lưng | ~This is my~Đây là | back | I carry my school bag on my {back}. | Tớ đeo cặp trên lưng. | neck, tooth
stomach | /ˈstʌmək/ | cái bụng | ~This is my~Đây là | stomach | When you eat, the food goes into your {stomach}. | Khi em ăn, thức ăn đi xuống bụng. | shoulder, back
ear | /ɪə/ | cái tai | ~This is my~Đây là | ear | I hear with my {ear}. | Tớ nghe bằng tai. | tooth, neck
tooth | /tuːθ/ | cái răng | ~This is my~Đây là | tooth | The dentist looked at my {tooth}. | Nha sĩ khám răng cho tớ. | ear, back
# chuabenh | Who can help? – Ai giúp em?
doctor | /ˈdɒktə/ | bác sĩ | a | doctor | When I'm ill, I see the {doctor}. | Khi ốm, tớ đi khám bác sĩ. | medicine, hospital
nurse | /nɜːs/ | y tá | a | nurse | *The {nurse} in the hospital was very kind. | Cô y tá ở bệnh viện rất tốt bụng. | dentist, medicine
dentist | /ˈdentɪst/ | nha sĩ | a | dentist | The {dentist} looks at your teeth. | Nha sĩ khám răng cho em. | hospital, medicine
hospital | /ˈhɒspɪtl/ | bệnh viện | a | hospital | An ambulance took the man to {hospital}. | Xe cứu thương đưa chú ấy tới bệnh viện. | medicine, dentist
medicine | /ˈmedsn/ | thuốc | 0 | medicine | Take this {medicine} after breakfast. | Uống thuốc này sau bữa sáng. | hospital, dentist
`, { "headache": { sai: "I've got stomach-ache." }, "cold": { tranh: ["cough", "temperature"] }, "cough": { tranh: ["cold", "temperature"] }, "temperature": { tranh: ["cold", "cough", "headache"], loai: ["nghe", "nhin", "ds", "dien"] }, "stomach-ache": { loai: ["nghe", "nhin", "ds", "dien"] }, "neck": { sai: "This is my ear." } }, `
# must và mustn't | must = phải; mustn't = không được; sau đó là động từ nguyên mẫu
You're ill. You {must} stay in bed. | Cậu ốm rồi. Cậu phải nằm nghỉ. | mustn't, are
You {mustn't} eat a lot of sweets. They're bad for your teeth. | Em không được ăn nhiều kẹo. Kẹo hại răng. | must, aren't
You must {take} your medicine. | Con phải uống thuốc. | takes, taking
We {mustn't} shout in the hospital. | Chúng ta không được la hét trong bệnh viện. | must, aren't
She must {see} a dentist. | Bạn ấy phải đi khám nha sĩ. | sees, saw
# What's the matter? | Hỏi: What's the matter? Trả lời: I've got a cold. / My leg hurts.
What's the {matter}? – I've got a headache. | Cậu bị sao thế? – Tớ bị đau đầu. | weather, time
My arm {hurts}. | Tay tớ đau. | to hurt, hurting
He {has got} a temperature. | Bạn ấy bị sốt. | have got, is got
My feet {hurt}. I walked a lot. | Chân tớ đau. Tớ đã đi bộ nhiều. | hurts, hurting
# because | because = bởi vì
I didn't go to school {because} I was ill. | Tớ không đi học vì bị ốm. | but, so
She's crying {because} her leg hurts. | Bạn ấy khóc vì chân đau. | so, or
`, "movers");

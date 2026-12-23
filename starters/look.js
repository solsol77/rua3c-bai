taoBai("look", `
# cothe | My body – Cơ thể
head | /hed/ | cái đầu | - | head | I put my hat on my {head}. | Tớ đội mũ lên đầu. | foot, nose
hair | /heə/ | mái tóc | - | hair | Her {hair} is long and black. | Mái tóc bạn ấy dài và đen. | tooth, ear
eyes | /aɪz/ | đôi mắt | - | eyes | I see with my two {eyes}. | Tớ nhìn bằng hai mắt. | ears, hands
ear | /ɪə/ | cái tai | - | ear | My {ear} is on the side of my head. I hear with it. | Tai ở bên cạnh đầu. Tớ nghe bằng tai. | mouth, nose
nose | /nəʊz/ | cái mũi | - | nose | I smell flowers with my {nose}. | Tớ ngửi hoa bằng mũi. | ear, foot
mouth | /maʊθ/ | cái miệng | - | mouth | Open your {mouth} and say "aaah". | Há miệng ra và nói "a a a". | nose, ear
tooth | /tuːθ/ | cái răng | - | tooth | A {tooth} is white and it is in your mouth. | Cái răng màu trắng và ở trong miệng. | foot, nose
arm | /ɑːm/ | cánh tay | - | arm | My hand is at the end of my {arm}. | Bàn tay ở cuối cánh tay. | head, leg
hand | /hænd/ | bàn tay | - | hand | I've got five fingers on my {hand}. | Bàn tay tớ có năm ngón. | head, leg
leg | /leɡ/ | cái chân | - | leg | My foot is at the end of my {leg}. | Bàn chân ở cuối cẳng chân. | arm, ear
foot | /fʊt/ | bàn chân | - | foot | I kick the ball with my {foot}. | Tớ đá bóng bằng bàn chân. | nose, tooth
body | /ˈbɒdi/ | thân người | - | body | Arms, legs and a head are parts of the {body}. | Tay, chân và đầu là các phần của cơ thể. | nose, tooth
# dongtu | What can you do? – Em làm được gì?
see | /siː/ | nhìn thấy | - | eyes | I {see} with my eyes. | Tớ nhìn bằng mắt. | hear, smell
hear | /hɪə/ | nghe thấy | - | hear | I {hear} with my ears. | Tớ nghe bằng tai. | see, taste
smell | /smel/ | ngửi | - | smell | I {smell} with my nose. | Tớ ngửi bằng mũi. | hear, clap
taste | /teɪst/ | nếm | - | tongue | I {taste} the soup with my mouth. | Tớ nếm canh bằng miệng. | hear, wave
run | /rʌn/ | chạy | - | run | I {run} with my legs. | Tớ chạy bằng chân. | taste, smile
wave | /weɪv/ | vẫy tay | - | wave | I {wave} my hand and say goodbye. | Tớ vẫy tay và nói tạm biệt. | hear, taste
clap | /klæp/ | vỗ tay | - | clap | Great song! Let's {clap} our hands. | Bài hát hay quá! Cùng vỗ tay nào. | taste, smell
smile | /smaɪl/ | mỉm cười | - | smile | I'm happy, so I {smile}. | Tớ vui nên tớ mỉm cười. | hear, taste
`, (function () {
  var o = {};
  [["head", "This is my", "Đây là đầu của tớ."], ["hair", "This is my", "Đây là tóc của tớ."], ["eyes", "These are my", "Đây là đôi mắt của tớ."], ["ear", "This is my", "Đây là tai của tớ."], ["nose", "This is my", "Đây là mũi của tớ."], ["mouth", "This is my", "Đây là miệng của tớ."], ["tooth", "This is a", "Đây là một cái răng."], ["arm", "This is my", "Đây là cánh tay của tớ."], ["hand", "This is my", "Đây là bàn tay của tớ."], ["leg", "This is my", "Đây là chân của tớ."], ["foot", "This is my", "Đây là bàn chân của tớ."], ["body", "This is my", "Đây là thân người của tớ."]]
    .forEach(function (x) { o[x[0]] = { dung: x[1] + " " + x[0] + ".", dungvi: x[2] }; });
  o.head.tranh = ["hair", "body"]; o.hair.tranh = ["head", "body"]; o.body.tranh = ["head", "hair", "arm", "leg"];
  o.arm.tranh = ["hand"]; o.hand.tranh = ["arm"]; o.leg.tranh = ["foot"]; o.foot.tranh = ["leg"]; o.mouth.tranh = ["tooth"];
  [["see", "I see with my eyes.", "I see with my ears."], ["hear", "I hear with my ears.", "I hear with my nose."], ["smell", "I smell with my nose.", "I smell with my hands."], ["taste", "I taste with my mouth.", "I taste with my feet."], ["run", "I run with my legs.", "I run with my ears."], ["wave", "I wave my hand.", "I wave my nose."], ["clap", "I clap my hands.", "I clap my eyes."], ["smile", "I smile with my mouth.", "I smile with my foot."]]
    .forEach(function (x, i) { o[x[0]] = { dung: x[1], sai: x[2], dungvi: ["Tớ nhìn bằng mắt.", "Tớ nghe bằng tai.", "Tớ ngửi bằng mũi.", "Tớ nếm bằng miệng.", "Tớ chạy bằng chân.", "Tớ vẫy tay.", "Tớ vỗ tay.", "Tớ mỉm cười bằng miệng."][i] }; });
  o.clap.tranh = ["wave"]; o.wave.tranh = ["clap"]; o.smile.tranh = ["taste"];
  return o;
})());

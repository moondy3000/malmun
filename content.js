/* 학습 내용. 영어 문장 | 장면. 장면 문법은 scene.js 위쪽 설명 참고.
   문장을 바꾸면 자료/제작도구/make_audio.py 를 다시 돌려 음성을 만들어야 합니다. */
(function (root) {
const L = s => s.trim().split('\n').map(r => { const [t, ...sc] = r.split(' | '); return { t: t.trim(), s: sc.join(' | ').trim() }; });

const AGES = [
  { n: 0, ko: '듣는 때',        note: '말하지 않아도 됩니다. 듣고 그림을 고르세요.' },
  { n: 1, ko: '첫 단어',        note: '이제 조금씩 소리 내어 따라 합니다.' },
  { n: 2, ko: '두 단어',        note: '단어 둘을 붙여 뜻을 만듭니다.' },
  { n: 3, ko: '문장',           note: '지금 보이는 일을 문장으로 듣고 말합니다.' },
  { n: 4, ko: '이야기와 질문',  note: '지난 일, 앞으로의 일, 이유를 주고받습니다.' },
  { n: 5, ko: '소리와 글자',    note: '귀로 아는 단어에 처음으로 글자를 붙입니다.' },
  { n: 6, ko: '읽기',           note: '이미 말할 줄 아는 문장을 눈으로 읽습니다.' },
  { n: 7, ko: '쓰기',           note: '들은 말과 하고 싶은 말을 글로 만듭니다.' },
];

const U = [];
const unit = (id, ko, kind, items, extra) => U.push(Object.assign({ id, age: +id[0], ko, kind, items: typeof items === 'string' ? L(items) : items }, extra));

/* ───────── 0살 ───────── */
unit('0-1', '우리 가족', 'learn', `
This is Mommy. | rose; mom:stand
This is Daddy. | sky; dad:stand
This is Grandma. | mint; grandma:stand
This is Grandpa. | sand; grandpa:stand
This is Mia. | lilac; mia:stand
This is Leo. | mint; leo:stand
Look, a baby! | sand; baby:sit
Look, a dog! | sky; dog@50,82,58`);
unit('0-2', '얼굴과 몸', 'learn', `
Nose. This is a nose. | mint; nose@50,78,56
Eye. This is an eye. | rose; eye@50,78,56
Ear. This is an ear. | sky; ear@50,78,56
Mouth. This is a mouth. | sand; mouth@50,78,56
Hand. This is a hand. | lilac; raised-hand@50,80,60
Foot. This is a foot. | mint; foot@50,80,60
Tooth. This is a tooth. | sky; tooth@50,78,56
Leg. This is a leg. | rose; leg@50,80,60`);
unit('0-3', '동물 소리', 'learn', `
The dog says, woof woof! | park; dog@50,86,54,hop
The cat says, meow! | room; cat@50,88,54
The duck says, quack quack! | lake; duck@50,82,48,float
The cow says, moo! | park; cow@50,88,60
The pig says, oink oink! | park; pig@50,86,54
The bird says, tweet tweet! | sky; branch@50,112,100; bird@50,46,34,hop
The sheep says, baa! | park; ewe@50,86,54
The frog says, ribbit! | lake; frog@50,82,48,hop`);
unit('0-4', '맘마', 'learn', `
Milk. Here's your milk. | table; glass-of-milk@50,72,42
Apple. Do you want an apple? | table; red-apple@50,72,42
Banana. Yummy banana! | table; banana@50,72,44
Bread. Do you want some bread? | table; bread@50,72,44
Water. Here's some water. | table; waterglass@50,72,42
Egg. It's an egg. | table; egg@50,72,40
Cookie. Mmm, a cookie! | table; cookie@50,72,40
Rice. Here's your rice. | table; cooked-rice@50,72,44`);
unit('0-5', '안녕, 까꿍', 'learn', `
Hello! | sky; mom:wave
Bye-bye! | street; dad:wave@34; mia:wave@72
Night-night. Sleep tight. | night; baby:bed
Oh no! | kitchen; leo:shock@34; milkspill@72,92,34
Yay! You did it! | rose; mia:cheer; party-popper@84,40,22; confetti-ball@16,38,20
Peekaboo! | mint; mia:peek
Up you go! | park; dad:lift
All gone! | table; plate@50,72,56`);
unit('0-6', '그림책 · 아침', 'story', `
Good morning, sun! | hill; sunrise-sun@50,58,40,grow
Good morning, baby! | room; baby:sit@62,88; window@24,56,30
Here comes Mommy. | room; mom:walk@36; baby:sit@76,88
Up you go! | room; mom:hug
Here is your milk. | room; mom:give@34,88,,h-baby-bottle; baby:sit@74,88
Yummy, yummy milk. | sand; baby:drink@50,88,,h-baby-bottle
All gone! | rose; baby:cheer@50,88; baby-bottle@84,88,20
What a good baby! | rose; mom:hug; red-heart@80,34,18,grow`, { titleEn: 'Good Morning, Baby' });

/* ───────── 1살 ───────── */
unit('1-1', '집 안', 'learn', `
a chair | room; chair@50,88,58
a table | room; tableobj@50,88,64
a bed | room; bedobj@50,88,76
a door | room; door-red@50,88,60
a window | room; window@50,70,48
a cup | table; cup-blue@50,72,38
a spoon | table; spoon@50,70,42
a book | table; blue-book@50,72,42`);
unit('1-2', '장난감', 'learn', `
a ball | room; ball-red@50,86,42,hop
a car | room; car-blue@50,86,56,go
a teddy bear | room; teddy-bear@50,88,56
a kite | sky; kite@50,72,54,float
a balloon | sky; balloon-red@50,84,58,float
a drum | room; drum@50,88,54
a train | room; locomotive@50,88,56,go
a puzzle | room; puzzle-piece@50,84,48`);
unit('1-3', '입어요', 'learn', `
shoes | room; running-shoe@34,84,36; running-shoe@66,88,36
socks | sky; socks@50,80,54
a hat | sand; hat-red@50,72,54
a shirt | mint; shirt-yellow@50,82,58
pants | rose; jeans@50,82,58
a dress | sky; dress@50,84,62
a coat | mint; coat@50,82,58
gloves | sky; gloves@50,80,54`);
unit('1-4', '밖에 나가면', 'learn', `
the sun | hill; sun@50,56,42,grow
the moon | night; crescent-moon@50,62,42
a star | night; star@50,62,42,grow
a tree | park; deciduous-tree@50,88,68
a flower | park; tulip@50,88,54
rain | rain; umbrella-with-rain-drops@50,84,48
snow | snow; snowman@50,88,56
a cloud | sky; cloud@50,68,56,float`);
unit('1-5', '움직여요', 'learn', `
Run! | park; leo:run
Jump! | park; mia:jump
Eat. | table2; leo:eat@50,,,h-red-apple
Drink. | table2; mia:drink@50,,,h-glass-of-milk
Sleep. | night; leo:bed
Sit down. | room; mia:chair
Clap! | rose; mom:clap
Dance! | lilac; dad:dance@45; musical-notes@86,28,16,float`);
unit('1-6', '그림책 · 곰돌이 어디 있지?', 'story', `
Where is Teddy? | room; mia:shrug; red-question-mark@80,36,20
Is Teddy in the box? | room; mia:point@28; box@70,88,44
No! It's a cat! | room; mia:shock@26; boxin:cat@70,88,46
Is Teddy under the bed? | room; bedobj@60,88,66; mia:point@16
No! It's a dog! | room; bedobj@52,80,72; dog@52,92,26
Is Teddy behind the door? | room; door-red@66,88,52; mia:point@24
Yes! Here is Teddy! | room; door-red@70,88,52; teddy-bear@48,90,34; mia:cheer@20
Good night, Teddy. | night; mia:bed; teddy-bear@82,88,24`, { titleEn: 'Where Is Teddy?' });

/* ───────── 2살 ───────── */
unit('2-1', '색깔', 'learn', `
a red ball | mint; ball-red@50,80,48
a blue ball | mint; ball-blue@50,80,48
a yellow ball | mint; ball-yellow@50,80,48
a green ball | sand; ball-green@50,80,48
a red car | street; car-red@50,86,62,go
a blue car | street; car-blue@50,86,62,go
a yellow hat | sky; hat-yellow@50,74,54
a green hat | sky; hat-green@50,74,54`);
unit('2-2', '크다 작다, 뜨겁다 차갑다', 'learn', `
a big dog | park; dog@52,90,78; lady-beetle@14,90,9
a little dog | park; deciduous-tree@70,86,74; dog@26,90,20
a big fish | sea; fish@50,80,74,float
a little fish | sea; fish@50,60,18,float; coral@82,94,30
a big box | room; box@50,90,76; mouse@90,92,12
a little box | room; box@30,90,18; chair@68,88,58
hot soup | table; steaming-bowl@50,72,50; fire@84,72,18,grow
cold ice cream | snow; soft-ice-cream@50,84,58`);
unit('2-3', '하나 둘 셋', 'learn', `
one apple | table; red-apple@50,72,34
two apples | table; red-apple@32,72,32; red-apple@68,72,32
three apples | table; red-apple@22,72,27; red-apple@50,72,27; red-apple@78,72,27
four apples | table; red-apple@32,46,25; red-apple@68,46,25; red-apple@32,74,25; red-apple@68,74,25
five apples | table; red-apple@24,46,23; red-apple@50,46,23; red-apple@76,46,23; red-apple@36,74,23; red-apple@64,74,23
one dog | park; dog@50,88,42
two dogs | park; dog@30,88,36; dog@70,88,36
three dogs | park; dog@20,88,30; dog@50,88,30; dog@80,88,30`);
unit('2-4', '누구 거야?', 'learn', `
Mommy's hat | rose; mom:stand@50,94,70,hat-red
Daddy's hat | rose; dad:stand@50,94,72,hat-red
the baby's hat | rose; baby:sit@50,,,hat-red
Mia's ball | park; mia:carry@50,,,h-ball-blue
Leo's ball | park; leo:carry@50,,,h-ball-blue
Grandma's book | room; grandma:read
Grandpa's book | room; grandpa:read
the dog's bone | park; dog@42,88,52; bone@80,88,26`);
unit('2-5', '어디에?', 'learn', `
in the box | room; boxin:cat@50,88,62
on the box | room; box@50,90,46; cat@50,58,38
under the table | room; tableobj@50,86,78; cat@50,86,32
on the table | room; tableobj@50,90,74; cat@50,43,34
in the water | sea; fish@50,72,46,float
in the tree | park; deciduous-tree@50,90,86; bird@52,46,22
in the car | street; car-red@50,88,72; dog-face@49,59,19
on the bed | room; bedobj@50,90,82; dog@56,60,34`, { doTask: true });
unit('2-6', '그림책 · 고양이가 너무 많아', 'story', `
One cat on the bed. | room; bedobj@50,90,82; cat@52,60,28
Two cats on the bed. | room; bedobj@50,90,82; cat@38,60,26; black-cat@64,60,26
Three cats on the bed! | room; bedobj@50,90,82; cat@30,60,24; black-cat@52,60,24; cat@74,60,24
One cat on my head! | rose; leo:shock@50,94,54; cat@50,42,28
Too many cats! | room; cat@30,81,19; black-cat@70,81,19; leo:shock@50; cat@15,93,24; black-cat@85,93,24
Look! A big fish! | room; mia:carry@36,,,h-fish; cat@78,90,26
Bye-bye, cats! | room; door-red@20,88,48; cat@46,90,20,go; black-cat@66,90,20,go; cat@86,90,20,go
Good night, Leo. | night; leo:bed`, { titleEn: 'Too Many Cats' });

/* ───────── 3살 ───────── */
unit('3-1', '지금 뭐 해?', 'learn', `
Mia is eating an apple. | room; mia:eat@50,,,h-red-apple
Leo is drinking milk. | room; leo:drink@50,,,h-glass-of-milk
Mommy is reading a book. | room; mom:read
Daddy is cooking. | kitchen; stove@72,92,42; dad:cook@33
The baby is crying. | rose; baby:cry
Grandma is sleeping. | night; grandma:bed
Leo is kicking the ball. | park; leo:kick@38
Mia is brushing her teeth. | bath; mia:brush`);
unit('3-2', '그 애, 그 애들', 'learn', `
She is running. | park; mia:run
He is running. | park; leo:run
They are running. | park; mia:run@28; leo:run@70
She is jumping. | park; mia:jump
He is jumping. | park; leo:jump
They are jumping. | park; mia:jump@28; leo:jump@72
She is singing. | lilac; mia:sing
They are singing. | lilac; mia:sing@28; leo:sing@70`);
unit('3-3', '내 마음', 'learn', `
I want some water. | room; think:waterglass; leo:stand@36
I like ice cream. | sky; think:soft-ice-cream; mia:cheer@36; red-heart@14,40,16,grow
I don't like onions. | kitchen; think:onion; leo:yuck@36
I have a kite. | park; mia:hand@40,,,h-kite
I'm hungry. | kitchen; think:hamburger; dad:hungry@24
I'm tired. | night; leo:tired; zzz@76,40,18,float
I'm cold. | snow; mia:cold; snowflake@84,34,14; snowflake@16,44,12
I'm happy. | rose; leo:cheer; sun-with-face@84,30,20`);
unit('3-4', '어디 있어?', 'learn', `
The cat is on the chair. | room; chair@50,90,66; cat@48,63,30
The cat is under the chair. | room; chair@50,86,72; cat@50,90,24
The cat is next to the chair. | room; chair@34,88,58; cat@76,88,32
The ball is in the box. | room; boxin:ball-red@50,88,60
The ball is next to the box. | room; box@34,88,46; ball-red@76,88,26
The bird is in the tree. | park; deciduous-tree@50,90,86; bird@52,46,22
The dog is under the table. | room; tableobj@50,86,82; dog@50,86,32
The keys are on the table. | room; tableobj@50,90,78; key@50,41,24`, { doTask: true });
unit('3-5', '이렇게 해 줘', 'learn', `
Open the door. | room; dooropen@68,90,68; mom:knob@15
Close the door. | room; door-red@35,90,68; mom:knob@72,,,flip
Put on your hat. | sky; leo:hatup@50,,,hat-green
Wash your hands. | bath; mia:wash@50,88; sink@47,98,39; bubbles@24,58,16,float
Brush your teeth. | bath; leo:brush
Throw the ball. | park; leo:throw@34
Give the ball to Leo. | park; mia:give@24,,,h-ball-red; leo:reach@80,,,flip
Turn off the light. | night; lampon@30,40,30; switch@92,43,15; dad:point@52`);
unit('3-6', '그림책 · 빨간 모자', 'story', `
Mia has a red hat. | park; mia:stand@50,,,hat-red
It's a windy day. | park; deciduous-tree@28,88,52,shake; windlines@68,56,42,float; leaf-fluttering-in-wind@72,78,20,float
Oh no! The hat is flying away! | park; mia:reach@26; hat-red@76,34,24,float
The hat is in the tree. | park; deciduous-tree@62,90,82; hat-red@62,34,22; mia:point@16
Leo is climbing the tree. | park; deciduous-tree@60,92,88; leo:climb@34,78,40
Now the dog has the hat! | park; dog@54,88,56; hat-red@41,78,22
Come back, dog! | park; mia:run@24; dog@72,88,36,flip; hat-red@80.500,81.500,14
Thank you, dog. Good dog! | park; mia:cheer@32,,,hat-red; dog@74,88,38; red-heart@74,42,14,grow`, { titleEn: 'The Red Hat' });

/* ───────── 4살 ───────── */
unit('4-1', '아까 있었던 일', 'learn', `
Mia fell down. | park; mia:fallen@50,90; rock@86,93,12
Leo ate all the cake. | table2; leo:full; crumbs@50,90,36
The dog ran away. | park; dog@80,84,26,go,flip; leo:reach@22
We went to the beach. | beach; mia:cheer@28; leo:cheer@72; beach-with-umbrella@50,84,24
Mommy made a cake. | kitchen; mom:carry@50,,,h-birthday-cake
Grandpa caught a fish. | lake; dock@50,160,100; grandpa:carry@50,91,,h-fish
The egg hatched. | sand; hatching-chick@50,82,52,shake
It snowed last night. | snow; house@50,86,56; snowman@86,90,24`);
unit('4-2', '왜냐하면', 'learn', `
He's crying because he fell down. | park; leo:sitcry; rock@86,92,12
She's happy because it's her birthday. | rose; mia:cheer@34; birthday-cake@74,88,36
He's wet because it's raining. | rain; leo:cold
She's tired because it's late. | night; mia:tired; mantelpiece-clock@82,88,26
The dog is dirty because it played in the mud. | park; mud@50,94,70; dog@50,88,50; mudspots@50,88,50
He can't sleep because the music is too loud. | night; leo:awake; loudspeaker@82,44,24,shake
She's wearing a coat because it's cold. | snow; mia:coat; snowflake@84,34,14
The baby is laughing because Daddy is funny. | sand; dad:dance@38; baby:cheer@82,88`);
unit('4-3', '이제 뭐 할까?', 'learn', `
We're going to go to the zoo. | park; think:elephant; mia:cheer@22,,40; leo:cheer@46,,40
It's going to rain. | sky; darkcloud@50,52,64; dad:look@50,97,40
She's going to jump into the water. | pool; mia:ready@24,62,42
He's going to eat the whole pizza. | table2; leo:hungry@32; pizza@74,88,40
I'm going to take the bus. | street; mom:wave@20; bus@70,88,46
The egg is going to hatch. | sand; egg@50,80,46,shake
They're going to plant a tree. | park; mia:carry@28,,,h-seedling; leo:dig@72
He's going to fly a kite. | park; leo:hand@40,,,h-kite; leaf-fluttering-in-wind@84,40,18,float`);
unit('4-4', '더 크고, 제일 빠르고', 'learn', `
The elephant is bigger than the dog. | park; elephant@36,88,62; dog@84,88,24
The dog is bigger than the mouse. | park; dog@36,88,52; mouse@82,88,18
The giraffe is the tallest. | park; giraffe@50,88,74; dog@18,88,22; ewe@84,88,26
The mouse is the smallest. | park; elephant@30,86,50; cow@72,86,36; mouse@50,96,11
Leo is faster than Mia. | park; mia:run@22; leo:run@76; dashing-away@52,88,16
Mia is faster than Leo. | park; leo:run@22; mia:run@76; dashing-away@52,88,16
The turtle is slower than the rabbit. | park; turtle@18,88,26; rabbit@76,86,34,hop
The house is older than the car. | street; derelict-house@32,86,48; car-red@76,88,36`);
unit('4-5', '묻고 대답하기', 'answer', [
  { t: 'What is she eating?',        a: "She's eating a banana.",       w: "She's in the kitchen.",     s: 'room; mia:eat@50,,,h-banana' },
  { t: 'Where is the cat?',          a: "It's under the bed.",          w: "It's a black cat.",         s: 'room; bedobj@50,78,80; black-cat@50,92,26' },
  { t: 'Why is he crying?',          a: 'Because he fell down.',        w: 'He is five years old.',     s: 'park; leo:sitcry; rock@86,92,12' },
  { t: 'How many dogs are there?',   a: 'There are three.',             w: "They're brown.",            s: 'park; dog@20,88,30; dog@50,88,30; dog@80,88,30' },
  { t: "What's in the box?",         a: "It's a teddy bear!",           w: "It's next to the door.",    s: 'room; boxin:teddy-bear@50,88,62' },
  { t: 'Who is cooking dinner?',     a: 'Daddy is.',                    w: "At six o'clock.",      s: 'kitchen; stove@72,92,42; dad:cook@33' },
  { t: 'What did you do yesterday?', a: 'We went to the beach.',        w: "I'm going to the beach.",   s: 'beach; mia:cheer@28; leo:cheer@72; beach-with-umbrella@50,84,24' },
  { t: 'Can I have some milk, please?', a: 'Sure. Here you are.',       w: 'Yes, I am.',                s: 'kitchen; mom:give@30,,,h-glass-of-milk; leo:reach@85,,,flip' },
]);
unit('4-6', '그림책 · 비 오는 소풍', 'story', `
On Saturday, we wanted to have a picnic. | room; think:sandwich; mia:cheer@22,,42; leo:cheer@48,,42
Mommy made sandwiches, and Daddy packed the car. | street; mom:give@22,,,h-sandwich; car-blue@72,88,46
But then it started to rain. | rain; mia:sad@34; leo:sad@68
"I'm so sad," said Mia. "We can't have a picnic." | room; mia:sad@40; rainwindow@80,56,28
Then Leo had a great idea. | room; leo:cheer; light-bulb@50,30,20,grow
"Let's have a picnic under the table!" | room; tableobj@50,88,86; leo:sit@37,88,38; mia:sit@63,88,38
So we sat on the floor and ate our sandwiches. | room; mia:floor@25,,50,h-sandwich; leo:floor@75,,50,h-sandwich
It was the best picnic ever. | rose; dad:cheer@74,,72; mia:cheer@17,,48; leo:cheer@46,,48; red-heart@32,34,18,grow`, { titleEn: 'The Rainy Picnic' });

/* ───────── 5살 : 단어에 글자가 붙는다 ───────── */
const W = (t, ic) => ({ t, s: ic.includes(';') ? ic : 'white; ' + (ic.includes('@') ? ic : ic + '@50,82,64') });
const ONSETS = {
  s: [W('sun', 'sun'), W('sock', 'socks'), W('snake', 'snake')],
  m: [W('moon', 'crescent-moon'), W('milk', 'glass-of-milk'), W('mouse', 'mouse')],
  b: [W('ball', 'ball-red'), W('bed', 'bedobj'), W('bear', 'bear')],
  c: [W('cat', 'cat'), W('car', 'car-blue'), W('cup', 'cup-blue')],
  d: [W('dog', 'dog'), W('duck', 'duck'), W('door', 'door-red@50,90,64')],
  f: [W('fish', 'fish'), W('fox', 'fox'), W('foot', 'foot')],
  p: [W('pig', 'pig'), W('pen', 'pen'), W('pear', 'pear')],
  h: [W('hat', 'hat-red'), W('house', 'house'), W('hand', 'raised-hand')],
  t: [W('tiger', 'tiger'), W('tent', 'tent'), W('tooth', 'tooth')],
  r: [W('rabbit', 'rabbit'), W('ring', 'ring'), W('robot', 'robot')],
  l: [W('lion', 'lion'), W('lemon', 'lemon'), W('leaf', 'fallen-leaf')],
  g: [W('goat', 'goat'), W('guitar', 'guitar'), W('girl', 'white; mia:stand')],
};
unit('5-1', '첫소리가 같아요', 'onset', [], { onsets: 'smbcdfph'.split('') });
unit('5-2', '글자 s m b c d f', 'letters', [], { onsets: 'smbcdf'.split('') });
unit('5-3', '글자 p h t r l g', 'letters', [], { onsets: 'phtrlg'.split('') });
const A_WORDS = [W('cat', 'cat'), W('hat', 'hat-red'), W('bat', 'bat'), W('map', 'world-map'), W('bag', 'handbag'), W('man', 'white; dad:stand'), W('can', 'canned-food'), W('rat', 'rat')];
const V_WORDS = [W('pig', 'pig'), W('dog', 'dog'), W('sun', 'sun'), W('bed', 'bedobj'), W('pen', 'pen'), W('fox', 'fox'), W('bus', 'bus'), W('cup', 'cup-blue')];
unit('5-4', '짧은 낱말 · a', 'words', A_WORDS);
unit('5-5', '짧은 낱말 · i o u e', 'words', V_WORDS);
unit('5-6', '그림책 · 고양이 낮잠', 'story', `
The cat is on the bed. | room; bedobj@50,90,82; cat@52,60,28
The dog is on the bed. | room; bedobj@50,90,82; cat@36,60,26; dog@66,60,28
The pig is on the bed! | room; bedobj@50,90,82; cat@28,60,22; dog@50,60,24; pig@74,60,26
Get up, pig! | rose; pig@50,86,56,hop
Get up, dog! | mint; dog@50,86,56,hop
The pig and the dog run. | park; pig@30,88,32,go,flip; dog@72,88,32,go,flip
The cat is on the bed. | room; bedobj@50,90,82; cat@52,60,28
The cat has a nap. | night; bedobj@50,90,82; cat-nap@50,60,28; zzz@52,38,16,float`, { titleEn: 'The Cat Has a Nap' });

/* ───────── 6살 : 말할 줄 아는 문장을 읽는다 ───────── */
unit('6-1', '짧은 말 읽기', 'read', [], { from: ['2-1', '2-2'] });
unit('6-2', '두 글자가 한 소리', 'words', [W('ship', 'ship'), W('shoe', 'running-shoe'), W('cheese', 'cheese-wedge'), W('chair', 'chair@50,90,64'), W('three', 'white; red-apple@22,68,28; red-apple@50,68,28; red-apple@78,68,28'), W('moon', 'crescent-moon'), W('sheep', 'ewe'), W('book', 'blue-book')]);
unit('6-3', '지금 하는 일 읽기', 'read', [], { from: ['3-1', '3-2'] });
unit('6-4', '어디 있는지 읽기', 'read', [], { from: ['3-4'] });
unit('6-5', '지난 일 읽기', 'read', [], { from: ['4-1', '4-3'] });
unit('6-6', '그림책 · 잃어버린 열쇠', 'story', `
Grandpa lost his key. | room; grandpa:shrug; red-question-mark@80,34,18
He looked under the bed. He found a sock. | room; bedobj@66,84,60; socks@66,88,10; grandpa:point@18,,66
He looked in the box. He found a ball. | room; boxin:ball-red@68,88,46; grandpa:point@24
He looked behind the door. He found the cat. | room; door-red@74,88,52; cat@50,90,24; grandpa:point@20
"Where is my key?" said Grandpa. | rose; grandpa:sad@24; think:key
"Grandpa," said Mia, "look at your hat!" | park; mia:point@28; grandpa:stand@70,,,hat-green
The key was in his hat! | sand; hat-green@50,86,50; key@50,42,24,float
Everyone laughed and laughed. | rose; mia:cheer@20; grandpa:cheer@50; leo:cheer@80`, { titleEn: 'The Lost Key' });

/* ───────── 7살 : 쓴다 ───────── */
unit('7-1', '낱말 쓰기', 'spell', [], { from: ['5-4', '5-5'] });
unit('7-2', '문장 만들기 · 지금', 'build', [], { from: ['3-1', '3-3'] });
unit('7-3', '문장 만들기 · 지난 일과 이유', 'build', [], { from: ['4-1', '4-2'] });
unit('7-4', '듣고 받아쓰기', 'dictate', [], { from: ['3-2', '3-4'] });
unit('7-5', '내 문장 놀이터', 'play', []);
unit('7-6', '그림책 · 레오의 편지', 'story', `
Leo wanted to write a letter to his grandma. | room; leo:stand@36; think:envelope
"Dear Grandma," he wrote, "I miss you." | table; memo@50,72,46
"Yesterday I climbed a big tree, and I wasn't scared." | park; deciduous-tree@60,92,88; leo:climb@34,78,40
"Mia lost a tooth. She is very proud of it." | rose; mia:cheer; tooth@82,44,22
He put the letter in the mailbox and waited. | street; postbox@74,88,46; leo:give@26,,,h-envelope
He waited for three days. | sky; calendar@50,78,56
Then someone knocked on the door. | room; door-red@64,88,56,shake; leo:shock@22
It was Grandma! "I missed you too," she said. | room; grandma:cheer@36; leo:cheer@72; red-heart@54,30,18,grow`, { titleEn: "Leo's Letter" });

/* 문장 놀이터: 고른 대로 그림이 그려진다 */
const PLAY = {
  who:   [['Mia', 'mia'], ['Leo', 'leo'], ['Grandma', 'grandma'], ['The cat', 'cat'], ['The dog', 'dog'], ['The penguin', 'penguin']],
  doing: [['is sleeping', 'sleep'], ['is jumping', 'jump'], ['is singing', 'sing'], ['is reading', 'read'], ['is eating pizza', 'pizza']],
  where: [['on the bed', 'bed'], ['in the park', 'park'], ['under the table', 'table'], ['in the rain', 'rain'], ['on the moon', 'moon']],
};

/* 부모가 말하듯 돌려주는 짧은 말 */
const PRAISE = ['Yes!', "That's right!", 'You got it!', 'Good listening!', 'Wonderful!'];
const RECAST = ['Hmm, listen again.', 'Almost! Listen.'];
const DO = {
  objs:   [['ball', 'ball-red'], ['cat', 'cat'], ['apple', 'red-apple'], ['book', 'blue-book']],
  places: [['on the table', 'ontable'], ['under the table', 'undertable'], ['in the box', 'inbox'], ['on the chair', 'onchair']],
};

const LETTER_LINE = (l, w) => `${l.toUpperCase()} is for ${w}.`;
const byId = Object.fromEntries(U.map(u => [u.id, u]));
for (const u of U) if (u.from) u.items = u.from.flatMap(f => byId[f].items);

/* 음성으로 만들어야 하는 모든 문장 */
function allLines() {
  const s = new Set();
  for (const u of U) {
    for (const i of u.items) { s.add(i.t); if (i.a) { s.add(i.a); s.add(i.w); } }
    if (u.titleEn) s.add(u.titleEn);
  }
  for (const [l, ws] of Object.entries(ONSETS)) for (const w of ws) { s.add(w.t); s.add(LETTER_LINE(l, w.t)); }
  for (const p of [...PRAISE, ...RECAST]) s.add(p);
  for (const [o] of DO.objs) for (const [p] of DO.places) s.add(`Put the ${o} ${p}.`);
  for (const [a] of PLAY.who) for (const [b] of PLAY.doing) for (const [c] of PLAY.where) s.add(`${a} ${b} ${c}.`);
  return [...s];
}
const slug = t => { let h = 5381; for (const c of t) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36) + '-' + h.toString(36); };

root.CONTENT = { AGES, UNITS: U, byId, ONSETS, PLAY, PRAISE, RECAST, DO, LETTER_LINE, allLines, slug };
})(typeof window !== 'undefined' ? window : globalThis);

const schoolEnglishSets = [
  {
    level: "Junior High", category: "Grammar", title: "三単現・do/does",
    english: "Present Simple",
    review: [
      ["肯定文", "主語が he / she / it などのとき、一般動詞に -s や -es を付けます。", "She watches TV after dinner."],
      ["疑問文・否定文", "he / she / it には does / doesn't を使い、後ろの動詞は原形にします。I / you / we / they には do / don't を使います。", "Does she watch TV after dinner?"]
    ],
    questions: [
      ["My brother ___ soccer after school. (play)", "plays", "My brother は he と同じ扱いです。play に -s を付けます。", "空欄に入る英語を選ぼう", ["play", "playes"]],
      ["Mina ___ TV every evening. (watch)", "watches", "watch は -ch で終わるので -es を付けます。", "空欄に入る英語を選ぼう", ["watch", "watchs"]],
      ["I ___ English every day. (study)", "study", "主語が I のときは動詞の原形を使います。", "空欄に入る英語を選ぼう", ["studies", "studying"]],
      ["My sister ___ English every day. (study)", "studies", "子音字＋y で終わる study は y を i に変えて -es を付けます。", "空欄に入る英語を選ぼう", ["studys", "study"]],
      ["___ your father cook on Sundays?", "Does", "your father は he と同じ扱いなので Does を使います。", "空欄に入る英語を選ぼう", ["Do"]],
      ["___ your friends walk to school?", "Do", "your friends は複数なので Do を使います。", "空欄に入る英語を選ぼう", ["Does"]],
      ["Leo doesn't ___ coffee. (drink)", "drink", "doesn't の後ろには動詞の原形を置きます。", "空欄に入る英語を選ぼう", ["drinks", "drinking"]],
      ["My parents ___ like spicy food.", "don't", "my parents は複数なので don't を使います。", "空欄に入る英語を選ぼう", ["doesn't"]],
      ["She plays tennis after school.", "Does she play tennis after school?", "Does を文頭に置き、plays を原形 play に戻します。", "正しい疑問文を選ぼう", ["Does she plays tennis after school?", "Do she play tennis after school?"]],
      ["every morning / he / to school / walks", "He walks to school every morning.", "主語 He、動詞 walks、場所・方向、時を表す語句の順が自然です。", "語句を正しく並べた文を選ぼう", ["He walk to school every morning.", "He walks every to school morning."]]
    ]
  },
  {
    level: "Junior High", category: "Grammar", title: "比較級・最上級",
    english: "Comparatives & Superlatives",
    review: [
      ["比較級", "２つを比べるときは、形容詞に -er を付けるか、形容詞の前に more を置きます。比較の相手は than で示します。", "This bag is heavier than mine."],
      ["最上級", "グループで一番を表すときは the ＋ -est、または the most ＋形容詞を使います。good は better / best に変わります。", "This is the most interesting book in the library."]
    ],
    questions: [
      ["This box is ___ than that one. (small)", "smaller", "短い形容詞 small は -er を付けます。", "空欄に入る英語を選ぼう", ["smalest", "smallest"]],
      ["My bag is ___ than yours. (heavy)", "heavier", "heavy は y を i に変えて -er を付けます。", "空欄に入る英語を選ぼう", ["heavyer", "heaviest"]],
      ["This book is ___ than that one. (interesting)", "more interesting", "interesting の比較級は more interesting です。", "空欄に入る英語を選ぼう", ["interestinger", "most interesting"]],
      ["This test was easier ___ the last one.", "than", "比較の相手の前に than を置きます。", "空欄に入る英語を選ぼう", ["as", "from"]],
      ["This is the ___ building in town. (tall)", "tallest", "建物の中で一番高いので tallest を使います。", "空欄に入る英語を選ぼう", ["taller", "most tall"]],
      ["That is the ___ watch in the shop. (expensive)", "most expensive", "expensive の最上級は most expensive です。", "空欄に入る英語を選ぼう", ["more expensive", "expensivest"]],
      ["Your plan is ___ than mine. (good)", "better", "good の比較級は better です。", "空欄に入る英語を選ぼう", ["gooder", "best"]],
      ["Of the three ideas, yours is the ___. (good)", "best", "good の最上級は best です。", "空欄に入る英語を選ぼう", ["better", "goodest"]],
      ["lake / deepest / the / is / this / in the area", "This is the deepest lake in the area.", "the deepest lake で「一番深い湖」を表します。", "語句を正しく並べた文を選ぼう", ["This is the deeper lake in the area.", "This the deepest lake is in the area."]],
      ["Riku is more taller than Kai.", "Riku is taller than Kai.", "tall の比較級は taller です。more を重ねません。", "誤りを直した文を選ぼう", ["Riku is tallest than Kai.", "Riku is more tall than Kai."]]
    ]
  },
  {
    level: "High School", category: "Grammar", title: "関係代名詞",
    english: "Relative Pronouns",
    review: [
      ["先行詞と関係詞節", "関係詞節は直前の名詞（先行詞）を説明します。人には who、物には which が使えます。限定用法では that も使えます。", "The laptop that I use at school is light."],
      ["主格・目的格とコンマ", "関係詞が節の主語なら省略できません。コンマのない節では目的格を省略できます。コンマで補足する文には that を使いません。", "My aunt, who lives in Kyoto, is visiting us."]
    ],
    questions: [
      ["The student ___ won the contest is in my class.", "who", "先行詞 student は人で、関係詞は won の主語です。", "空欄に入る英語を選ぼう", ["which"]],
      ["I bought a camera ___ can record in low light.", "which", "先行詞 camera は物で、関係詞は can record の主語です。", "空欄に入る英語を選ぼう", ["who"]],
      ["Mr. Ito, ___ teaches history, is retiring.", "who", "コンマで区切られた補足説明で、人を指すので who を使います。", "空欄に入る英語を選ぼう", ["that"]],
      ["I know a student ___ sister studies abroad.", "whose", "「その生徒の姉・妹」という所有を表すため whose を使います。", "空欄に入る英語を選ぼう", ["who"]],
      ["I returned the book that you lent me.", "book", "that you lent me は直前の book を説明します。", "that の先行詞を１語で書こう", ["me", "you"]],
      ["We met the artist who painted the mural.", "artist", "who painted the mural は直前の artist を説明します。", "who の先行詞を１語で書こう", ["mural", "we"]],
      ["The bag that I bought yesterday is already broken.", "The bag I bought yesterday is already broken.", "that は bought の目的語に当たり、コンマのない節では省略できます。", "関係代名詞を省略した文を選ぼう", ["The bag that bought yesterday is already broken.", "The bag I bought it yesterday is already broken."]],
      ["This is the bag. I found it on the bus.", "This is the bag that I found on the bus.", "bag を説明する節を後ろに置きます。that は it の役割を果たします。", "that を使ってつないだ文を選ぼう", ["This is the bag that I found it on the bus.", "This is that the bag I found on the bus."]],
      ["The woman is my aunt. She is talking to the coach.", "The woman who is talking to the coach is my aunt.", "who は先行詞 woman を指し、is talking の主語になります。", "The woman で始めて who を使い、つないだ文を選ぼう", ["The woman who she is talking to the coach is my aunt.", "The woman which is talking to the coach is my aunt."]],
      ["Hana lent me a guidebook that shows walking routes. I used it to plan our trip.", "guidebook", "that shows walking routes は guidebook の内容を説明します。", "that の先行詞を１語で書こう", ["routes", "Hana"]]
    ]
  },
  {
    level: "Junior High", category: "Vocabulary", title: "学校生活・日常生活",
    english: "School Life & Daily Routines",
    review: [
      ["学校生活", "subject（教科）・classmate（クラスメート）・library（図書館）・practice（練習する）・be good at（〜が得意だ）", "My classmate is good at drawing."],
      ["日常生活", "get up（起きる）・on foot（徒歩で）・after school（放課後）・usually（ふだん）・before（〜の前に）・wake up（目を覚ます）・get ready（準備する）", "I usually go to school on foot."]
    ],
    questions: [
      ["What is your favorite ___? Mine is science. （教科）", "subject", "science は教科の１つです。subject は「教科」です。", "空欄に入る英語を選ぼう", ["classmate", "library"]],
      ["Yuki is my ___. We are in the same class. （クラスメート）", "classmate", "同じクラスの仲間は classmate です。", "空欄に入る英語を選ぼう", ["subject", "teacher"]],
      ["I borrowed this book from the ___. （図書館）", "library", "本を借りる場所は library（図書館）です。", "空欄に入る英語を選ぼう", ["classmate", "classroom"]],
      ["I ___ the piano every day to play better. （練習する）", "practice", "practice the piano は「ピアノを練習する」です。", "空欄に入る英語を選ぼう", ["borrow", "watch"]],
      ["My brother is good ___ cooking.", "at", "be good at の後ろには名詞や -ing の形を置けます。", "空欄に入る英語を選ぼう", ["on", "in"]],
      ["I ___ at six every morning. （起きる）", "get up", "get up は「起きる」です。", "空欄に入る英語を選ぼう", ["get on", "get back"]],
      ["We go to school ___. （徒歩で）", "on foot", "「徒歩で」は on foot です。", "空欄に入る英語を選ぼう", ["by foot", "in foot"]],
      ["I play basketball ___. （放課後）", "after school", "after school は「放課後」です。", "空欄に入る英語を選ぼう", ["before school", "at school"]],
      ["I ___ eat breakfast at seven. （ふだん）", "usually", "usually は「ふだん」を表し、一般動詞の前に置けます。", "空欄に入る英語を選ぼう", ["yesterday", "tomorrow"]],
      ["I wash my hands ___ dinner. （〜の前に）", "before", "before dinner は「夕食の前に」です。", "空欄に入る英語を選ぼう", ["after", "during"]]
    ]
  },
  {
    level: "High School", category: "Vocabulary", title: "読解・英作文の表現",
    english: "Reading & Writing Phrases",
    review: [
      ["例・追加・結果・対比", "for example（たとえば）・in addition（さらに）・as a result（その結果）・however（しかし）・on the other hand（一方で）", "The roads were icy. As a result, school started late."],
      ["条件・理由・目的・要約", "unless（〜しない限り）・because of（〜が理由で）・in order to（〜するために）・according to（〜によると）・in short（要するに）・in contrast（対照的に）・therefore（したがって）", "According to the report, more students are cycling to school."]
    ],
    questions: [
      ["Some birds cannot fly. ___, penguins cannot fly. （たとえば）", "For example", "for example の後ろに具体例を示します。", "空欄に入る英語を選ぼう", ["As a result", "However"]],
      ["The course includes weekly quizzes. ___, students write a short report. （さらに）", "In addition", "in addition は、すでに述べた情報に別の情報を加えます。", "空欄に入る英語を選ぼう", ["However", "In short"]],
      ["It snowed all night. ___, several trains were canceled. （その結果）", "As a result", "as a result は前の文の内容から生じた結果を示します。", "空欄に入る英語を選ぼう", ["For example", "On the other hand"]],
      ["The room was small. ___, it was comfortable. （しかし）", "However", "however は前の内容との対比を示します。", "空欄に入る英語を選ぼう", ["In addition", "As a result"]],
      ["Online classes save travel time. ___, classroom lessons make group work easier. （一方で）", "On the other hand", "on the other hand は別の立場や側面を示します。", "空欄に入る英語を選ぼう", ["For example", "In short"]],
      ["We will have the picnic ___ it rains. （雨が降らない限り）", "unless", "unless it rains は if it does not rain と同じ意味です。", "空欄に入る英語を選ぼう", ["because", "when"]],
      ["The match was canceled ___ heavy rain. （大雨が理由で）", "because of", "because of の後ろには名詞や名詞句を置きます。", "空欄に入る英語を選ぼう", ["according to", "in order to"]],
      ["She left early ___ catch the first train. （始発に乗るために）", "in order to", "in order to ＋動詞の原形で目的を表します。", "空欄に入る英語を選ぼう", ["because of", "according to"]],
      ["___ the forecast, it will rain tomorrow. （予報によると）", "According to", "according to の後ろに情報源を置きます。", "空欄に入る英語を選ぼう", ["In short", "Because of"]],
      ["The plan costs less and takes less time. ___, it is our best option. （要するに）", "In short", "in short は直前の内容を短くまとめます。", "空欄に入る英語を選ぼう", ["For example", "On the other hand"]]
    ]
  }
];

const wordCategories = [
  ["名詞", "Nouns", "Aa", [
    ["subject", "教科", "Science is my favorite subject."],
    ["classmate", "クラスメート", "My classmate helped me."],
    ["library", "図書館", "We studied at the library."],
    ["lunchtime", "昼食の時間", "I'll see you at lunchtime."],
    ["schedule", "予定表", "Check your schedule before class."],
    ["assignment", "課題", "I finished the assignment."],
    ["entrance", "入り口", "Meet me at the entrance."],
    ["journey", "旅", "The journey took two hours."],
    ["environment", "環境", "We learned about the environment."],
    ["experience", "経験", "It was a wonderful experience."],
    ["notice", "掲示", "Please read the notice."],
    ["equipment", "用具", "Put away the sports equipment."],
    ["audience", "観客", "The audience clapped."],
    ["solution", "解決策", "We found a solution."]
  ]],
  ["動詞", "Verbs", "→", [
    ["practice", "練習する", "I practice the piano after school."],
    ["borrow", "借りる", "May I borrow your pen?"],
    ["return", "返す", "Please return the book tomorrow."],
    ["choose", "選ぶ", "Choose a topic for your project."],
    ["explain", "説明する", "Can you explain the rule?"],
    ["compare", "比べる", "Let's compare the two pictures."],
    ["improve", "上達する", "You can improve by reading every day."],
    ["invite", "招待する", "Let's invite Mai to the party."],
    ["prepare", "準備する", "We need to prepare for the test."],
    ["discover", "発見する", "We hope to discover something new."],
    ["collect", "集める", "We collect old books."],
    ["describe", "描写する", "Describe what you saw."],
    ["decide", "決める", "We need to decide today."],
    ["continue", "続ける", "Please continue reading."]
  ]],
  ["形容詞・副詞・前置詞", "Adjectives, Adverbs & Prepositions", "±", [
    ["available", "利用できる", "Is this room available today?"],
    ["familiar", "よく知っている", "That name sounds familiar."],
    ["crowded", "混雑した", "The train was crowded."],
    ["patient", "辛抱強い", "Our teacher is very patient."],
    ["usually", "ふだんは", "I usually walk to school."],
    ["recently", "最近", "I recently read that book."],
    ["especially", "特に", "I like sports, especially tennis."],
    ["during", "〜の間に", "We stayed inside during the storm."],
    ["without", "〜なしで", "I left home without my umbrella."],
    ["toward", "〜の方へ", "We walked toward the station."],
    ["necessary", "必要な", "Sleep is necessary."],
    ["carefully", "注意深く", "Read the directions carefully."],
    ["beside", "〜のそばに", "Sit beside me."],
    ["immediately", "すぐに", "Please reply immediately."]
  ]],
  ["英語表現", "Expressions", "↗", [
    ["be good at", "〜が得意だ", "Mika is good at drawing."],
    ["look for", "〜を探す", "I'm looking for my keys."],
    ["take care of", "〜の世話をする", "I take care of my dog."],
    ["get up", "起きる", "I get up at six."],
    ["on foot", "徒歩で", "We went to the museum on foot."],
    ["after school", "放課後に", "Let's play basketball after school."],
    ["for example", "たとえば", "Some birds, for example penguins, cannot fly."],
    ["in addition", "さらに", "In addition, the hotel has a pool."],
    ["as a result", "その結果", "It snowed. As a result, school started late."],
    ["on the other hand", "一方で", "Buses are cheap. On the other hand, trains are faster."],
    ["take part in", "〜に参加する", "I want to take part in the contest."],
    ["be interested in", "〜に興味がある", "She is interested in art."],
    ["find out", "調べて知る", "Let’s find out what happened."],
    ["make sure", "確かめる", "Make sure the door is locked."]
  ]]
];

const schoolEnglishCategories = wordCategories.map(([title, english, symbol, words]) => ({
  category: "Vocabulary", title, english, symbol, wordPractice: true,
  level: "中学・高校",
  review: words,
  questions: words.map(([word, meaning, example], index) => [
    word, meaning, example, "英語の意味を選ぼう",
    [1, 3, 7].map(offset => words[(index + offset) % words.length][1])
  ])
}));

const pastContinuousSet = {
  category: "Grammar", title: "過去進行形", english: "Past Continuous", level: "Junior High", symbol: "◷",
  review: [
    ["過去のある時点の動作", "was / were ＋ 動詞の -ing 形で「〜していた」を表します。", "I was reading at eight last night."],
    ["疑問文・否定文", "疑問文は was / were を主語の前に置きます。否定文では was / were の後ろに not を置きます。", "Were you studying when I called?"]
  ],
  questions: [
    ["I ___ reading at eight last night.", "was", "主語が I のときは was を使います。", "空欄に入る英語を選ぼう", ["were", "am", "did"]],
    ["They ___ playing when it started to rain.", "were", "主語が they のときは were を使います。", "空欄に入る英語を選ぼう", ["was", "are", "did"]],
    ["Mika was ___ a letter. (write)", "writing", "write は最後の e を取って -ing を付けます。", "空欄に入る英語を選ぼう", ["write", "wrote", "writeing"]],
    ["We were ___ in the pool. (swim)", "swimming", "swim は m を重ねて -ing を付けます。", "空欄に入る英語を選ぼう", ["swim", "swam", "swiming"]],
    ["___ you sleeping when I called?", "Were", "you を使う過去進行形の疑問文は Were you ～? です。", "空欄に入る英語を選ぼう", ["Was", "Do", "Did"]],
    ["Ken ___ watching TV then. （見ていなかった）", "wasn't", "Ken は単数なので否定形は wasn't です。", "空欄に入る英語を選ぼう", ["weren't", "isn't", "didn't"]],
    ["What were you ___ at noon yesterday?", "doing", "were の後ろには -ing 形を使います。", "空欄に入る英語を選ぼう", ["do", "did", "done"]],
    ["She was walking home when it ___ to rain.", "started", "進行中に起きた出来事はここでは過去形で表します。", "空欄に入る英語を選ぼう", ["start", "starts", "starting"]],
    ["He ___ while I was studying. （料理していた）", "was cooking", "彼が料理していた途中の様子は was cooking で表します。", "空欄に入る英語を選ぼう", ["is cooking", "were cooking", "was cook"]],
    ["The students ___ to the teacher at that moment. （聞いていた）", "were listening", "複数主語の過去進行形は were listening です。", "空欄に入る英語を選ぼう", ["are listening", "was listening", "were listen"]]
  ]
};

schoolEnglishSets.splice(1, 0, pastContinuousSet);
schoolEnglishSets.push(...schoolEnglishCategories);

const grammarExamples = {
  "三単現・do/does": [
    ["-s", "ふつうは動詞に -s を付けます。", "Ken likes music."],
    ["-es", "-sh で終わる動詞には -es を付けます。", "She washes the dishes."],
    ["子音字＋y", "y を i に変え、-es を付けます。", "He carries a blue bag."],
    ["have → has", "have の三単現は has です。", "Aya has a pet rabbit."],
    ["do の疑問文", "複数主語の疑問文は Do で始めます。", "Do your friends play tennis?"],
    ["does の疑問文", "Does の後ろでは動詞を原形にします。", "Does Leo go to your school?"],
    ["don't", "we の否定文は don't ＋原形です。", "We don't watch TV at night."],
    ["doesn't", "she の否定文は doesn't ＋原形です。", "She doesn't eat meat."],
    ["短い答え", "Does で聞かれたら does / doesn't で答えます。", "Does he cook? Yes, he does."]
  ],
  "過去進行形": [
    ["I / he / she", "単数主語には was を使います。", "She was playing the piano."],
    ["you / we / they", "you や複数主語には were を使います。", "We were studying together."],
    ["-ing のつづり", "make の e を取って -ing を付けます。", "He was making dinner."],
    ["子音字を重ねる", "run の n を重ねて -ing を付けます。", "They were running in the park."],
    ["否定文", "wasn't / weren't ＋ -ing を使います。", "I wasn't listening."],
    ["疑問文", "were を主語の前に出します。", "Were they waiting for us?"],
    ["疑問詞", "What の後は were ＋主語＋ -ing です。", "What were you drawing?"],
    ["when", "進行中に起きた出来事を過去形で表します。", "I was reading when the phone rang."],
    ["while", "同時に進行していた動作を表せます。", "She was cooking while I was cleaning."]
  ],
  "比較級・最上級": [
    ["-er", "短い形容詞にはふつう -er を付けます。", "This river is longer than that one."],
    ["子音字を重ねる", "big の g を重ねて -er を付けます。", "This room is bigger than mine."],
    ["y → i", "easy は easier になります。", "This question is easier than the last one."],
    ["more", "長い形容詞には more を使います。", "This chair is more comfortable than that one."],
    ["the ＋ -est", "一番を表すときは the tallest のように言います。", "Ken is the tallest student in his class."],
    ["the most", "長い形容詞の最上級には the most を使います。", "This is the most useful app on my phone."],
    ["better / best", "good は better / best に変わります。", "Your second answer is better than your first."],
    ["as … as", "同じ程度なら as ＋原級＋ as を使います。", "My bag is as heavy as yours."],
    ["not as … as", "同じ程度ではないことを表します。", "This train isn't as fast as that one."]
  ],
  "関係代名詞": [
    ["人・主格", "who は人を指し、節の主語になります。", "I know a girl who plays the trumpet."],
    ["物・主格", "which は物を指し、節の主語になります。", "We saw a machine which sorts bottles."],
    ["that・主格", "節が名詞を特定するときは that を使えます。", "I want a camera that works underwater."],
    ["物・目的格", "which が節の目的語になることもあります。", "This is the photo which I took."],
    ["目的格の省略", "コンマのない節では目的格を省略できます。", "I liked the song you played."],
    ["whose", "先行詞と後ろの名詞の所有関係を表します。", "I met a student whose father is a chef."],
    ["コンマ＋who", "補足説明をコンマで区切ります。", "Ms. Ito, who teaches art, is from Osaka."],
    ["コンマ＋which", "物を指して追加情報を伝えます。", "My bike, which is ten years old, still works."],
    ["先行詞", "関係詞節がどの名詞を説明するか確認します。", "The museum that we visited is near the station."]
  ]
};

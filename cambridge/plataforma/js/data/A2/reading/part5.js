// A2 Key · Reading Part 5 (preguntas 25-30): mensaje con seis huecos, una palabra en cada uno.
// En "answer" se separan con / todas las palabras que se aceptan.

export const EXERCISES_A2_READING_P5 = [
  {
    title: "A new flat",
    text_preview: "An email from Carla to her friend Megan about her new flat. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Carla<br><strong>To:</strong> Megan</p>
<p>Hi Megan,</p>
<p>We moved to our new flat last week! It's on (25)___ fifth floor and we can see the sea from the kitchen. My bedroom is bigger (26)___ my old one, so I've got space for a desk. The only problem is that there (27)___ a lot of boxes everywhere. I can't find my clothes!</p>
<p>Our neighbours are very friendly. One of (28)___ has a dog, and I'm going to take it for a walk this afternoon.</p>
<p>Would you like (29)___ come and stay next weekend? You can sleep in my room, and we can go to the beach (30)___ the weather is good.</p>
<p>Write soon!<br>Carla</p>`,
    questions: [
      { id: "a2_r_p5_e1_q25", number: 25, text: "It's on (25) ___ fifth floor.", answer: "the", explanation: "We use 'the' with ordinal numbers: 'the fifth floor'." },
      { id: "a2_r_p5_e1_q26", number: 26, text: "My bedroom is bigger (26) ___ my old one.", answer: "than", explanation: "We use 'than' after a comparative: 'bigger than'." },
      { id: "a2_r_p5_e1_q27", number: 27, text: "There (27) ___ a lot of boxes everywhere.", answer: "are", explanation: "'Boxes' is plural and the email is about now, so we say 'there are'." },
      { id: "a2_r_p5_e1_q28", number: 28, text: "One of (28) ___ has a dog.", answer: "them", explanation: "'Them' means the neighbours. After 'of' we use an object pronoun." },
      { id: "a2_r_p5_e1_q29", number: 29, text: "Would you like (29) ___ come and stay next weekend?", answer: "to", explanation: "'Would you like' is followed by 'to' + verb." },
      { id: "a2_r_p5_e1_q30", number: 30, text: "We can go to the beach (30) ___ the weather is good.", answer: "if/when", explanation: "We use 'if' for something that may happen: 'if the weather is good'. 'When' is also possible." }
    ]
  },
  {
    title: "Help with a project",
    text_preview: "Two messages between classmates about a geography project. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Hugo<br><strong>To:</strong> Lily</p>
<p>Hi Lily! I wasn't at school today because I had (25)___ bad cold. What did we do in geography? (26)___ we have any homework for tomorrow? I hope you can help me!</p>
<hr style="margin:1rem 0;border:0;border-top:1px solid var(--color-border)">
<p><strong>From:</strong> Lily<br><strong>To:</strong> Hugo</p>
<p>Hi Hugo! I'm sorry you're ill. We have to do a project (27)___ rivers, and we can work in pairs. Do you want to do it with (28)___? I haven't got a partner yet. We need to write two pages, and we have to finish (29)___ before next Friday.</p>
<p>I'm going to the library tomorrow afternoon to look for some information. You can come too if you feel better. How (30)___ meeting there at five o'clock?</p>`,
    questions: [
      { id: "a2_r_p5_e2_q25", number: 25, text: "I had (25) ___ bad cold.", answer: "a", explanation: "We say 'have a cold', with the article 'a'." },
      { id: "a2_r_p5_e2_q26", number: 26, text: "(26) ___ we have any homework for tomorrow?", answer: "do/did", explanation: "To make a question in the present simple with 'we' we use 'do': 'Do we have...?' 'Did' is also possible." },
      { id: "a2_r_p5_e2_q27", number: 27, text: "We have to do a project (27) ___ rivers.", answer: "about/on", explanation: "'A project about rivers' or 'a project on rivers': the subject of the project is rivers." },
      { id: "a2_r_p5_e2_q28", number: 28, text: "Do you want to do it with (28) ___?", answer: "me", explanation: "After 'with' we use an object pronoun. Lily hasn't got a partner, so she says 'with me'." },
      { id: "a2_r_p5_e2_q29", number: 29, text: "We have to finish (29) ___ before next Friday.", answer: "it/everything/this/them", explanation: "'It' means the project. 'Them' (the two pages) is also possible." },
      { id: "a2_r_p5_e2_q30", number: 30, text: "How (30) ___ meeting there at five o'clock?", answer: "about", explanation: "'How about' + verb with -ing is used to make a suggestion." }
    ]
  },
  {
    title: "Greetings from Scotland",
    text_preview: "A message from Paul to his grandparents about his holiday. Write one word in each gap",
    reading_text: `<p>Dear Grandma and Grandpa,</p>
<p>We're having a wonderful time in Scotland. We arrived here three days (25)___ and we're staying in a small hotel next (26)___ a lake. It's very beautiful, but the water is (27)___ cold to swim in!</p>
<p>Yesterday we went to an old castle. Dad took a lot (28)___ photos, and Mum bought a book about its history. I didn't buy (29)___ because the shop was very expensive.</p>
<p>Tomorrow we're going to climb a mountain. I hope the weather (30)___ be good! I'll call you when we get home on Sunday.</p>
<p>Love,<br>Paul</p>`,
    questions: [
      { id: "a2_r_p5_e3_q25", number: 25, text: "We arrived here three days (25) ___.", answer: "ago", explanation: "We use 'ago' with the past simple to say how long before now something happened." },
      { id: "a2_r_p5_e3_q26", number: 26, text: "We're staying in a small hotel next (26) ___ a lake.", answer: "to", explanation: "'Next to' means very near, at the side of." },
      { id: "a2_r_p5_e3_q27", number: 27, text: "The water is (27) ___ cold to swim in!", answer: "too", explanation: "'Too cold to swim in' means that they can't swim because it is very cold." },
      { id: "a2_r_p5_e3_q28", number: 28, text: "Dad took a lot (28) ___ photos.", answer: "of", explanation: "The expression is 'a lot of' + noun." },
      { id: "a2_r_p5_e3_q29", number: 29, text: "I didn't buy (29) ___ because the shop was very expensive.", answer: "anything/one/it/much", explanation: "In negative sentences we use 'anything'. 'One', 'it' (a book, the book) and 'much' are also correct." },
      { id: "a2_r_p5_e3_q30", number: 30, text: "I hope the weather (30) ___ be good!", answer: "will", explanation: "We use 'will' after 'I hope' to talk about the future." }
    ]
  },
  {
    title: "Joining the music club",
    text_preview: "Two emails about a school music club. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Alex Turner<br><strong>To:</strong> Miss Bright</p>
<p>Dear Miss Bright,</p>
<p>I (25)___ like to join the music club. I can play the piano, and I'm learning to play the guitar (26)___ well. My brother says that the club meets after school, but I don't know which day. Could you tell me, please?</p>
<hr style="margin:1rem 0;border:0;border-top:1px solid var(--color-border)">
<p><strong>From:</strong> Miss Bright<br><strong>To:</strong> Alex Turner</p>
<p>Dear Alex,</p>
<p>We meet every week (27)___ Wednesday at four o'clock, in Room 10. There are twelve students in the club (28)___ the moment, and they are all very nice.</p>
<p>(29)___ you need to bring a guitar? No, you can use one of ours. We're going to give a concert in June, so you've joined us at (30)___ very good time!</p>`,
    questions: [
      { id: "a2_r_p5_e4_q25", number: 25, text: "I (25) ___ like to join the music club.", answer: "would", explanation: "'I would like to' is a polite way to say 'I want to'." },
      { id: "a2_r_p5_e4_q26", number: 26, text: "I'm learning to play the guitar (26) ___ well.", answer: "as", explanation: "'As well' means 'too' or 'also'." },
      { id: "a2_r_p5_e4_q27", number: 27, text: "We meet every week (27) ___ Wednesday.", answer: "on", explanation: "We use 'on' with days of the week." },
      { id: "a2_r_p5_e4_q28", number: 28, text: "There are twelve students in the club (28) ___ the moment.", answer: "at/for", explanation: "'At the moment' means now." },
      { id: "a2_r_p5_e4_q29", number: 29, text: "(29) ___ you need to bring a guitar?", answer: "do", explanation: "To make a question in the present simple with 'you' we use 'do'." },
      { id: "a2_r_p5_e4_q30", number: 30, text: "You've joined us at (30) ___ very good time!", answer: "a", explanation: "'Time' here means a moment, so it is countable: 'a very good time'." }
    ]
  },
  {
    title: "A birthday surprise",
    text_preview: "An email from Ravi to his cousin about a party for his dad. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Ravi<br><strong>To:</strong> Anita</p>
<p>Hi Anita,</p>
<p>(25)___ you doing anything on 14 March? It's my dad's birthday, and Mum and I are going to have a surprise party (26)___ him. He doesn't know anything about it, so please don't tell him!</p>
<p>The party starts at six, but try to be here (27)___ half past five because Dad gets home at six. Everyone has to hide in the living room (28)___ wait for him in the dark!</p>
<p>I'm making a cake, but I don't know (29)___ to buy him as a present. He's got lots of books and he never wears ties. Have you got (30)___ ideas?</p>
<p>See you soon,<br>Ravi</p>`,
    questions: [
      { id: "a2_r_p5_e5_q25", number: 25, text: "(25) ___ you doing anything on 14 March?", answer: "are", explanation: "We use the present continuous to ask about plans: 'Are you doing anything...?'" },
      { id: "a2_r_p5_e5_q26", number: 26, text: "Mum and I are going to have a surprise party (26) ___ him.", answer: "for", explanation: "We use 'for' to say who something is for: 'a party for him'." },
      { id: "a2_r_p5_e5_q27", number: 27, text: "Try to be here (27) ___ half past five.", answer: "at/by/before/around/about", explanation: "We use 'at' with the time. 'By' and 'before' are also possible: you can arrive then or earlier." },
      { id: "a2_r_p5_e5_q28", number: 28, text: "Everyone has to hide in the living room (28) ___ wait for him in the dark!", answer: "and", explanation: "'And' joins the two things that everyone has to do: hide and wait." },
      { id: "a2_r_p5_e5_q29", number: 29, text: "I don't know (29) ___ to buy him as a present.", answer: "what", explanation: "'I don't know what to buy' means that he hasn't got an idea for the present." },
      { id: "a2_r_p5_e5_q30", number: 30, text: "Have you got (30) ___ ideas?", answer: "any/some", explanation: "We usually use 'any' with plural nouns in questions. 'Some' is also possible." }
    ]
  },
  {
    title: "A day at the beach",
    text_preview: "An email from Emma to her friend Lucía about a trip. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Emma<br><strong>To:</strong> Lucía</p>
<p>Hi Lucía,</p>
<p>Thanks for your email. How (25)___ you? I'm very happy because we have a holiday next Monday!</p>
<p>My family is going to the beach. Would you like (26)___ come with us? There is one more place (27)___ our car. We'll leave at nine o'clock and come back at (28)___ seven in the evening.</p>
<p>You don't need to bring (29)___ food because my mum is making sandwiches for everyone. Just bring your swimming things and a hat. It's going to (30)___ really hot!</p>
<p>Write soon,<br>Emma</p>`,
    questions: [
      {
        id: "a2_r_p5_e6_q25",
        number: 25,
        text: "How (25) ___ you?",
        answer: "are",
        explanation: "\"How are you?\" is the usual question at the start of an email."
      },
      {
        id: "a2_r_p5_e6_q26",
        number: 26,
        text: "Would you like (26) ___ come with us?",
        answer: "to",
        explanation: "\"Would you like to\" + verb is used for invitations."
      },
      {
        id: "a2_r_p5_e6_q27",
        number: 27,
        text: "There is one more place (27) ___ our car.",
        answer: "in",
        explanation: "We say \"in the car\" / \"in our car\"."
      },
      {
        id: "a2_r_p5_e6_q28",
        number: 28,
        text: "We'll leave at nine o'clock and come back at (28) ___ seven in the evening.",
        answer: "about/around",
        explanation: "\"At about seven\" = more or less at seven."
      },
      {
        id: "a2_r_p5_e6_q29",
        number: 29,
        text: "You don't need to bring (29) ___ food because my mum is making sandwiches for everyone.",
        answer: "any/much",
        explanation: "We use \"any\" with a negative verb: \"You don't need to bring any food\". \"Much\" is also possible."
      },
      {
        id: "a2_r_p5_e6_q30",
        number: 30,
        text: "It's going to (30) ___ really hot!",
        answer: "be",
        explanation: "\"Going to\" + infinitive: \"It's going to be hot\"."
      }
    ]
  },
  {
    title: "My new neighbour",
    text_preview: "A message from Tim to his cousin about a new friend. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Tim<br><strong>To:</strong> Oscar</p>
<p>Hi Oscar,</p>
<p>Guess what! A new family has moved into the house next (25)___ ours. They've got a son called Milo, and he's the same age (26)___ me. He's really friendly.</p>
<p>They're from Canada, and they (27)___ only been here for two weeks. Milo doesn't know many people, so I'm going to take (28)___ to our football club on Saturday. He's (29)___ played football in his life, but he's great at ice hockey!</p>
<p>Do you want to meet him? (30)___ you're free on Sunday, come to my house and we can play video games.</p>
<p>See you,<br>Tim</p>`,
    questions: [
      {
        id: "a2_r_p5_e7_q25",
        number: 25,
        text: "A new family has moved into the house next (25) ___ ours.",
        answer: "to",
        explanation: "\"Next to\" = beside."
      },
      {
        id: "a2_r_p5_e7_q26",
        number: 26,
        text: "They've got a son called Milo, and he's the same age (26) ___ me.",
        answer: "as",
        explanation: "We say \"the same age as\"."
      },
      {
        id: "a2_r_p5_e7_q27",
        number: 27,
        text: "They're from Canada, and they (27) ___ only been here for two weeks.",
        answer: "have",
        explanation: "Present perfect: \"they have only been here for two weeks\"."
      },
      {
        id: "a2_r_p5_e7_q28",
        number: 28,
        text: "Milo doesn't know many people, so I'm going to take (28) ___ to our football club on Saturday.",
        answer: "him",
        explanation: "We need an object pronoun for Milo: \"him\"."
      },
      {
        id: "a2_r_p5_e7_q29",
        number: 29,
        text: "He's (29) ___ played football in his life, but he's great at ice hockey!",
        answer: "never",
        explanation: "\"He's never played\" = he hasn't played at any time."
      },
      {
        id: "a2_r_p5_e7_q30",
        number: 30,
        text: "(30) ___ you're free on Sunday, come to my house and we can play video games.",
        answer: "If",
        explanation: "\"If you're free...\" gives a condition."
      }
    ]
  },
  {
    title: "Lost at the airport",
    text_preview: "An email from Kate to a friend about her journey. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Kate<br><strong>To:</strong> Megan</p>
<p>Dear Megan,</p>
<p>We're in New York! But the journey (25)___ terrible. When we arrived at the airport, my dad couldn't find (26)___ passport. We looked in all the bags, but it wasn't (27)___.</p>
<p>Then a woman came to us and asked, 'Is this yours?' My dad had left it in the taxi! She was (28)___ taxi driver's sister, and she worked at the airport. We were (29)___ happy that my mum gave her a big box of chocolates.</p>
<p>Tomorrow we're going to see the Statue of Liberty. I'll send you (30)___ photos!</p>
<p>Love,<br>Kate</p>`,
    questions: [
      {
        id: "a2_r_p5_e8_q25",
        number: 25,
        text: "But the journey (25) ___ terrible.",
        answer: "was",
        explanation: "Past simple of \"be\" with a singular subject: \"the journey was\"."
      },
      {
        id: "a2_r_p5_e8_q26",
        number: 26,
        text: "When we arrived at the airport, my dad couldn't find (26) ___ passport.",
        answer: "his",
        explanation: "The passport belongs to her dad: \"his passport\"."
      },
      {
        id: "a2_r_p5_e8_q27",
        number: 27,
        text: "We looked in all the bags, but it wasn't (27) ___.",
        answer: "there",
        explanation: "\"It wasn't there\" = it wasn't in that place."
      },
      {
        id: "a2_r_p5_e8_q28",
        number: 28,
        text: "She was (28) ___ taxi driver's sister, and she worked at the airport.",
        answer: "the/our",
        explanation: "We use \"the\" because we know which driver: the one who took them."
      },
      {
        id: "a2_r_p5_e8_q29",
        number: 29,
        text: "We were (29) ___ happy that my mum gave her a big box of chocolates.",
        answer: "so/very/really",
        explanation: "\"So happy that...\" shows the result. \"Very\" and \"really\" are also accepted."
      },
      {
        id: "a2_r_p5_e8_q30",
        number: 30,
        text: "I'll send you (30) ___ photos!",
        answer: "some",
        explanation: "We use \"some\" with plural nouns in positive sentences."
      }
    ]
  },
  {
    title: "A cooking problem",
    text_preview: "Two messages between friends about a school dinner. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Hugo<br><strong>To:</strong> Bea</p>
<p>Hi Bea,</p>
<p>I need your help! I (25)___ to make a dish from another country for the school food festival, and I don't know (26)___ to cook! Is there anything easy that I can make? It's (27)___ Friday!</p>
<p>Hugo</p>
<p><strong>From:</strong> Bea<br><strong>To:</strong> Hugo</p>
<p>Don't worry! Why don't (28)___ make guacamole? It's from Mexico and it's easier (29)___ making a sandwich. You only need avocados, onion, tomato and a lemon. I can show you what to (30)___ tomorrow after school. Bring the avocados!</p>
<p>Bea</p>`,
    questions: [
      {
        id: "a2_r_p5_e9_q25",
        number: 25,
        text: "I (25) ___ to make a dish from another country for the school food festival, and I don't know (26)___ to cook!",
        answer: "have",
        explanation: "\"Have to\" + verb = it is necessary."
      },
      {
        id: "a2_r_p5_e9_q26",
        number: 26,
        text: "I (25) ___ to make a dish from another country for the school food festival, and I don't know (26)___ to cook!",
        answer: "how",
        explanation: "\"I don't know how to cook\" = I am not able to cook."
      },
      {
        id: "a2_r_p5_e9_q27",
        number: 27,
        text: "It's (27) ___ Friday!",
        answer: "on",
        explanation: "We use \"on\" with days."
      },
      {
        id: "a2_r_p5_e9_q28",
        number: 28,
        text: "Why don't (28) ___ make guacamole?",
        answer: "you",
        explanation: "\"Why don't you...?\" is used to give an idea."
      },
      {
        id: "a2_r_p5_e9_q29",
        number: 29,
        text: "It's from Mexico and it's easier (29) ___ making a sandwich.",
        answer: "than",
        explanation: "Comparative + \"than\": \"easier than\"."
      },
      {
        id: "a2_r_p5_e9_q30",
        number: 30,
        text: "I can show you what to (30) ___ tomorrow after school.",
        answer: "do",
        explanation: "\"What to do\" = the things that you have to do."
      }
    ]
  },
  {
    title: "Back from summer camp",
    text_preview: "An email from Alex to his grandmother about his summer. Write one word in each gap",
    reading_text: `<p><strong>From:</strong> Alex<br><strong>To:</strong> Grandma</p>
<p>Hi Grandma,</p>
<p>I got back (25)___ summer camp yesterday. It was fantastic! There (26)___ forty children, and I shared a room with three boys. We got up (27)___ seven every morning, but I wasn't tired because there was so (28)___ to do.</p>
<p>My favourite activity was sailing. I (29)___ never been on a boat before, and I fell into the water twice! I also learned to cook pasta, so I can make lunch (30)___ you next Sunday.</p>
<p>Thank you for the torch. I used it every night!</p>
<p>Lots of love,<br>Alex</p>`,
    questions: [
      {
        id: "a2_r_p5_e10_q25",
        number: 25,
        text: "I got back (25) ___ summer camp yesterday.",
        answer: "from",
        explanation: "We say \"get back from\" a place."
      },
      {
        id: "a2_r_p5_e10_q26",
        number: 26,
        text: "There (26) ___ forty children, and I shared a room with three boys.",
        answer: "were",
        explanation: "\"There were\" + plural noun in the past."
      },
      {
        id: "a2_r_p5_e10_q27",
        number: 27,
        text: "We got up (27) ___ seven every morning, but I wasn't tired because there was so (28)___ to do.",
        answer: "at",
        explanation: "We use \"at\" with times."
      },
      {
        id: "a2_r_p5_e10_q28",
        number: 28,
        text: "We got up (27) ___ seven every morning, but I wasn't tired because there was so (28)___ to do.",
        answer: "much",
        explanation: "\"So much to do\" = a lot of things to do."
      },
      {
        id: "a2_r_p5_e10_q29",
        number: 29,
        text: "I (29) ___ never been on a boat before, and I fell into the water twice!",
        answer: "had",
        explanation: "Past perfect: \"I had never been on a boat before\"."
      },
      {
        id: "a2_r_p5_e10_q30",
        number: 30,
        text: "I also learned to cook pasta, so I can make lunch (30) ___ you next Sunday.",
        answer: "for/with",
        explanation: "\"Make lunch for you\" = you will eat it. \"With you\" = we will make it together."
      }
    ]
  }
];

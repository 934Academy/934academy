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
  }
];

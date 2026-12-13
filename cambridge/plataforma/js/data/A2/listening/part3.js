// A2 Key · Listening Part 3 (preguntas 11-15): una conversación con cinco preguntas de tres opciones.

const AUDIO = 'js/data/A2/listening/audio';

export const EXERCISES_A2_LISTENING_P3 = [
  {
    title: "The photography club",
    text_preview: "You will hear Mia talking to her friend Oscar about a photography club",
    audio: `${AUDIO}/p3_1.mp3`,
    first_question: 11,
    questions: [
      {
        id: "a2_l_p3_e1_q11",
        context: "You will hear Mia talking to her friend Oscar about a photography club.",
        question: "How did Mia find out about the club?",
        options: ["from a teacher", "from her cousin", "from a website"],
        answer: 1,
        explanation: "Mia says that her cousin told her about it."
      },
      {
        id: "a2_l_p3_e1_q12",
        question: "The club meets",
        options: ["on Monday evenings.", "on Wednesday afternoons.", "on Saturday mornings."],
        answer: 2,
        explanation: "They can't use the room on Mondays now, so the club meets on Saturday mornings. Wednesday is Oscar's swimming day."
      },
      {
        id: "a2_l_p3_e1_q13",
        question: "What did Mia take photos of last week?",
        options: ["old buildings", "food", "flowers"],
        answer: 0,
        explanation: "Last week they went to the city centre and took photos of old buildings. Next week they're going to take photos of food."
      },
      {
        id: "a2_l_p3_e1_q14",
        question: "What does Oscar need to bring?",
        options: ["a good camera", "some money", "his phone"],
        answer: 2,
        explanation: "Oscar hasn't got a camera, but he can use his phone. The club is free."
      },
      {
        id: "a2_l_p3_e1_q15",
        question: "Where will Mia and Oscar meet?",
        options: ["at Mia's house", "at the bus stop", "outside the club"],
        answer: 1,
        explanation: "Oscar doesn't know where the club is, so they will meet at the bus stop and go together."
      }
    ],
    script: [
      ["B", "Oscar", "Hi, Mia. That's a great photo! Did you take it?"],
      ["G", "Mia", "Yes, Oscar! I've joined a photography club. I didn't see it on the school website. My cousin told me about it. She's been a member for a year."],
      ["B", "Oscar", "It sounds fun. When does it meet? I'm free on Mondays, but I go swimming on Wednesdays."],
      ["G", "Mia", "Well, it was on Monday evenings, but we can't use the room then any more. So now it's on Saturday mornings."],
      ["B", "Oscar", "That's good for me. And what do you do there?"],
      ["G", "Mia", "Something different every time. Last week we went to the city centre and took photos of old buildings. Next week we're going to take photos of food. I hope we can eat it after that!"],
      ["B", "Oscar", "I'd love to come, but I haven't got a camera."],
      ["G", "Mia", "That's OK. A lot of people just use their phones, so bring yours. And you don't have to pay. It's free."],
      ["B", "Oscar", "Excellent! Where is the club? Is it near your house?"],
      ["G", "Mia", "Not really. It's in Hill Street, behind the hospital. It's difficult to find the first time, so let's meet at the bus stop and go together."],
      ["B", "Oscar", "Great. See you on Saturday, then!"]
    ]
  },
  {
    title: "A birthday party",
    text_preview: "You will hear Harry talking to his sister Molly about a party for their mum",
    audio: `${AUDIO}/p3_2.mp3`,
    first_question: 11,
    questions: [
      {
        id: "a2_l_p3_e2_q11",
        context: "You will hear Harry talking to his sister Molly about a birthday party for their mum.",
        question: "Where will they have the party?",
        options: ["in the garden", "in a restaurant", "at their aunt's house"],
        answer: 2,
        explanation: "The restaurant is too expensive and it may rain in the garden, so they will have it at Aunt Sue's house."
      },
      {
        id: "a2_l_p3_e2_q12",
        question: "How many people will come?",
        options: ["12", "20", "25"],
        answer: 1,
        explanation: "Molly's list had twenty-five people, but five of them can't come, so there will be twenty."
      },
      {
        id: "a2_l_p3_e2_q13",
        question: "Who will make the cake?",
        options: ["Harry", "Molly", "their dad"],
        answer: 0,
        explanation: "Dad's cakes are terrible and Molly is going to do the music. Harry says that he'll make the cake."
      },
      {
        id: "a2_l_p3_e2_q14",
        question: "What present are they going to buy?",
        options: ["a bag", "a necklace", "a plant"],
        answer: 0,
        explanation: "She already has a lot of plants and the necklace costs too much, so they choose a bag."
      },
      {
        id: "a2_l_p3_e2_q15",
        question: "What will Harry do this afternoon?",
        options: ["go shopping", "phone their aunt", "write the invitations"],
        answer: 1,
        explanation: "Molly will write the invitations and they will go shopping tomorrow. Harry will phone Aunt Sue this afternoon."
      }
    ],
    script: [
      ["B", "Harry", "Molly, it's Mum's birthday in two weeks. Where shall we have the party? In a restaurant?"],
      ["G", "Molly", "That's too expensive, Harry. And it often rains in April, so I don't want to have it in our garden. But Aunt Sue says that we can use her house. She's got a huge living room."],
      ["B", "Harry", "Perfect! How many people are coming?"],
      ["G", "Molly", "There were twenty-five on my list, but five of them can't come. So there'll be twenty."],
      ["B", "Harry", "OK. And what about the cake? Dad wants to make it."],
      ["G", "Molly", "Oh no! Do you remember the last one? It was terrible. And I'm going to be busy with the music."],
      ["B", "Harry", "Don't worry. I'll do it. I've got a good recipe for a chocolate one."],
      ["G", "Molly", "Great. Now, the present. I saw a beautiful necklace, but it was ninety pounds."],
      ["B", "Harry", "That's too much. She loves plants."],
      ["G", "Molly", "She's already got about fifty! What about a bag? Hers is really old."],
      ["B", "Harry", "Yes, let's get her that. We can go shopping tomorrow after school."],
      ["G", "Molly", "Good. I'll write the invitations this afternoon. Can you phone Aunt Sue and tell her the date?"],
      ["B", "Harry", "Sure. I'll do that now."]
    ]
  },
  {
    title: "Back from holiday",
    text_preview: "You will hear Laura telling her friend Mark about her holiday",
    audio: `${AUDIO}/p3_3.mp3`,
    first_question: 11,
    questions: [
      {
        id: "a2_l_p3_e3_q11",
        context: "You will hear Laura telling her friend Mark about her holiday in Ireland.",
        question: "Who did Laura go on holiday with?",
        options: ["her parents", "a friend", "her brother"],
        answer: 1,
        explanation: "She usually goes with her brother, but this year she went with Jenny, a friend from work."
      },
      {
        id: "a2_l_p3_e3_q12",
        question: "Where did they stay?",
        options: ["on a farm", "in a hotel", "on a campsite"],
        answer: 0,
        explanation: "The hotels were full, so they stayed in a room on a farm."
      },
      {
        id: "a2_l_p3_e3_q13",
        question: "What was the problem with the bikes?",
        options: ["They were too heavy.", "They were expensive.", "One of them broke."],
        answer: 2,
        explanation: "Laura says that the bikes were cheap, but hers broke on the second day."
      },
      {
        id: "a2_l_p3_e3_q14",
        question: "What did Laura enjoy most?",
        options: ["the beaches", "the music", "the food"],
        answer: 1,
        explanation: "The beaches were beautiful and the food was good, but the best thing was the music."
      },
      {
        id: "a2_l_p3_e3_q15",
        question: "Where does Laura want to go next year?",
        options: ["Ireland", "Italy", "Portugal"],
        answer: 2,
        explanation: "Mark suggests Italy, but she's been there twice. She wants to go to Portugal."
      }
    ],
    script: [
      ["M", "Mark", "Hi, Laura! How was your holiday in Ireland? Did you go with your brother again?"],
      ["F", "Laura", "Hello, Mark. No, he's got a new job, so he couldn't come this year. I went with Jenny, a friend from work."],
      ["M", "Mark", "And did you take your tent?"],
      ["F", "Laura", "No, it rains too much there! We looked for a hotel, but they were all full. So we got a room on a farm. Every morning we had fresh eggs for breakfast."],
      ["M", "Mark", "Lovely! How did you travel around?"],
      ["F", "Laura", "By bike. They only cost ten euros a day and they were quite light. But on the second day mine broke, and I had to walk for two hours!"],
      ["M", "Mark", "Oh dear! What did you like best? The beaches, I'm sure."],
      ["F", "Laura", "They were beautiful, and the food was better than I expected. But the best thing was the music. There were people singing and playing in the cafés every night. I loved it!"],
      ["M", "Mark", "So are you going back next year?"],
      ["F", "Laura", "I'd like to see somewhere new."],
      ["M", "Mark", "What about Italy?"],
      ["F", "Laura", "I've been there twice. I'm thinking about Portugal. Would you like to come with us?"],
      ["M", "Mark", "Yes, please!"]
    ]
  },
  {
    title: "Buying a laptop",
    text_preview: "You will hear Adam talking to a shop assistant about buying a laptop",
    audio: `${AUDIO}/p3_4.mp3`,
    first_question: 11,
    questions: [
      {
        id: "a2_l_p3_e4_q11",
        context: "You will hear Adam talking to an assistant in a computer shop.",
        question: "Why does Adam need a new laptop?",
        options: ["His old one is broken.", "He is going to start university.", "He wants to play games."],
        answer: 1,
        explanation: "His old laptop still works, but he is starting university in September and it is too slow."
      },
      {
        id: "a2_l_p3_e4_q12",
        question: "What is most important for Adam?",
        options: ["The laptop must be light.", "The laptop must be cheap.", "The laptop must have a big screen."],
        answer: 0,
        explanation: "He is going to carry it every day, so it must be light. He doesn't need a big screen."
      },
      {
        id: "a2_l_p3_e4_q13",
        question: "How much does the laptop that Adam chooses cost?",
        options: ["£350", "£420", "£500"],
        answer: 1,
        explanation: "It was £500 last month, but now it is £420. The laptop for £350 is too heavy."
      },
      {
        id: "a2_l_p3_e4_q14",
        question: "What will Adam get for free?",
        options: ["a bag", "a mouse", "some headphones"],
        answer: 0,
        explanation: "The bag is free with the laptop. He has to pay for the mouse and the headphones."
      },
      {
        id: "a2_l_p3_e4_q15",
        question: "When will Adam come back to the shop?",
        options: ["this evening", "tomorrow", "on Monday"],
        answer: 2,
        explanation: "The shop closes early today and it is closed tomorrow, so he will come back on Monday with his dad."
      }
    ],
    script: [
      ["W", "Assistant", "Good afternoon. Can I help you?"],
      ["B", "Adam", "Yes, please. I'm looking for a laptop. Mine still works, but it's very slow, and I'm starting university in September."],
      ["W", "Assistant", "Congratulations! Do you play a lot of games? This one has a very big screen."],
      ["B", "Adam", "No, I don't really play games, and I don't need a big screen. I'm going to carry it every day, so the most important thing is that it's light. The price isn't a big problem, because my dad is going to help me."],
      ["W", "Assistant", "I see. Well, this one is only three hundred and fifty pounds."],
      ["B", "Adam", "Oh, it's really heavy!"],
      ["W", "Assistant", "Try this one, then. It was five hundred pounds last month, but it's four hundred and twenty now."],
      ["B", "Adam", "That's much better! I like it. Does it come with a mouse?"],
      ["W", "Assistant", "I'm afraid you have to buy that, and the headphones too. But we'll give you this bag for free."],
      ["B", "Adam", "Great. I need to come back with my dad to pay. Are you open this evening?"],
      ["W", "Assistant", "No, we close at four today, and tomorrow is Sunday, so we're closed."],
      ["B", "Adam", "OK, we'll come on Monday, then. Thank you for your help!"]
    ]
  },
  {
    title: "A new sports centre",
    text_preview: "You will hear Chloe telling her friend Ryan about a new sports centre",
    audio: `${AUDIO}/p3_5.mp3`,
    first_question: 11,
    questions: [
      {
        id: "a2_l_p3_e5_q11",
        context: "You will hear Chloe telling her friend Ryan about a new sports centre.",
        question: "Where is the new sports centre?",
        options: ["next to the school", "near the river", "opposite the cinema"],
        answer: 2,
        explanation: "The old one was near the river. The new one is opposite the cinema."
      },
      {
        id: "a2_l_p3_e5_q12",
        question: "What does Chloe like most about it?",
        options: ["the swimming pool", "the climbing wall", "the café"],
        answer: 1,
        explanation: "The pool is nice, but her favourite thing is the climbing wall."
      },
      {
        id: "a2_l_p3_e5_q13",
        question: "Which sport did Chloe do yesterday?",
        options: ["badminton", "climbing", "swimming"],
        answer: 0,
        explanation: "Yesterday there were too many people at the climbing wall, so she played badminton with her sister."
      },
      {
        id: "a2_l_p3_e5_q14",
        question: "What does Chloe say about the teachers?",
        options: ["They are friendly.", "They are very young.", "They shout a lot."],
        answer: 0,
        explanation: "The teacher at the old centre shouted a lot, but the new teachers are really friendly."
      },
      {
        id: "a2_l_p3_e5_q15",
        question: "How much will Ryan pay for a month?",
        options: ["£10", "£18", "£30"],
        answer: 1,
        explanation: "Adults pay £30, but for people under sixteen it is £18. The sports bag costs £10."
      }
    ],
    script: [
      ["B", "Ryan", "Hi, Chloe! Is it true that there's a new sports centre? Is it near the river, like the old one?"],
      ["G", "Chloe", "No, Ryan, it's in the city centre, opposite the cinema. I can walk there from school in ten minutes."],
      ["B", "Ryan", "And what's it like? Has it got a swimming pool?"],
      ["G", "Chloe", "Yes, and it's really nice. But the thing I love most is the climbing wall. It's twelve metres high!"],
      ["B", "Ryan", "Wow! Did you go climbing yesterday? I saw you with your sports bag."],
      ["G", "Chloe", "I wanted to, but there were too many people waiting. So I played badminton with my sister. She won, of course!"],
      ["B", "Ryan", "What about the teachers? I didn't like the one at the old centre. He shouted all the time."],
      ["G", "Chloe", "I remember him! No, the new ones are really friendly. They help you if you don't know what to do."],
      ["B", "Ryan", "I'd like to join. Is it expensive?"],
      ["G", "Chloe", "It's thirty pounds a month for adults, but if you're under sixteen, it's only eighteen."],
      ["B", "Ryan", "That's me. I'm fifteen until December!"],
      ["G", "Chloe", "Great! And if you want, you can buy one of their sports bags for ten pounds. Shall we go together on Friday?"],
      ["B", "Ryan", "Good idea!"]
    ]
  }
];

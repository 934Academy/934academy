export const EXERCISES_B1_LISTENING_P2 = [
  {
    title: "Set 1",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    // Aquí pondrás la ruta a tu audio de la Parte 2
    audio: "js/data/B1/listening/audio/p2_1.mp3", 
    questions: [
      {
        id: "b1_l_p2_e1_q8",
        context: "You will hear two friends talking about their school website.",
        question: "The friends agree that",
        options: [
          "the information is confusing.",
          "the photos are attractive.",
          "the articles seem interesting."
        ],
        answer: 2, // 0=A, 1=B, 2=C. ¡Cámbialo según el audio!
        explanation: "They agree that the articles seem interesting, so the correct answer is C."
      },
      {
        id: "b1_l_p2_e1_q9",
        context: "You will hear a girl telling her friend about a documentary on space travel.",
        question: "What surprised her about it?",
        options: [
          "Nobody has been to the Moon in recent years.",
          "It has taken a long time to prepare for the trip.",
          "Space travel for tourists is expensive."
        ],
        answer: 0, 
        explanation: "They were surprised that nobody has been to the Moon in recent years, so the correct answer is A."
      },
      {
        id: "b1_l_p2_e1_q10",
        context: "You will hear a boy telling his friend about a cookery course.",
        question: "What did he enjoy most about it?",
        options: [
          "something his classmate did",
          "something his teacher taught them",
          "something he made"
        ],
        answer: 0, 
        explanation: "His classmate was a photographer and took photos of the dishes they made, so the correct answer is A."
      },
      {
        id: "b1_l_p2_e1_q11",
        context: "You will hear two friends talking about singing in a concert.",
        question: "The girl is worried because she thinks that",
        options: [
          "her clothes are wrong.",
          "she'll make a mistake.",
          "the other singers need to prepare more."
        ],
        answer: 1, 
        explanation: "She is worried that she'll make a mistake, so the correct answer is B."
      },
      {
        id: "b1_l_p2_e1_q12",
        context: "You will hear a boy telling his friend about a maths test.",
        question: "The boy recommends",
        options: [
          "working with the class book.",
          "working with a friend.",
          "working with an app."
        ],
        answer: 2, 
        explanation: "He recommends working with an app, so the correct answer is C."
      },
      {
        id: "b1_l_p2_e1_q13",
        context: "You will hear a girl talking about a new snowboard.",
        question: "How does she feel about it?",
        options: [
          "satisfied with the colour",
          "pleased she bought it",
          "confident it'll help her win"
        ],
        answer: 1, 
        explanation: "She is pleased she bought it, so the correct answer is B."
      }
    ]
  },
  {
    title: "Set 2",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    audio: "js/data/B1/listening/audio/p2_2.mp3",
    questions: [
      {
        id: "b1_l_p2_e2_q8",
        context: "You will hear two friends talking about a new café.",
        question: "What do they both like about it?",
        options: ["the design", "the drinks", "the service"],
        answer: 0,
        explanation: "They both love the old maps on the walls. They disagree about the coffee and the service.",
        script: [
          ["F", "Woman", "Have you tried that new café on Bridge Street?"],
          ["M", "Man", "Yes, I went on Tuesday. The coffee was a bit weak, but I love the way they've decorated it. All those old maps on the walls!"],
          ["F", "Woman", "They're gorgeous, aren't they? I could look at them for hours. I actually thought the coffee was fine, but I waited twenty minutes for it."],
          ["M", "Man", "Really? They served me straight away."]
        ]
      },
      {
        id: "b1_l_p2_e2_q9",
        context: "You will hear a boy telling his friend about a guitar competition.",
        question: "How did he feel after he had played?",
        options: ["disappointed with the result", "satisfied with his performance", "nervous about what people thought"],
        answer: 1,
        explanation: "He couldn't stop smiling because he had played without a mistake. He was only nervous before.",
        script: [
          ["G", "Girl", "How did the competition go, Aaron?"],
          ["B", "Aaron", "I didn't win, but I never expected to. The others had been playing for years."],
          ["G", "Girl", "Were you nervous?"],
          ["B", "Aaron", "Terribly, beforehand. My hands were shaking. But then I played the whole piece without a single mistake. When I walked off the stage, I couldn't stop smiling. I'd done exactly what I wanted to do."]
        ]
      },
      {
        id: "b1_l_p2_e2_q10",
        context: "You will hear a woman phoning a hotel.",
        question: "Why is she calling?",
        options: ["to check the price of a room", "to cancel her stay", "to ask for a change to her booking"],
        answer: 2,
        explanation: "She wants to add an extra bed for her sister.",
        script: [
          ["W", "Woman", "Hello, I've booked a double room for the weekend of the ninth."],
          ["M", "Receptionist", "Let me see. Yes, Mrs Field, two nights. Do you need to cancel?"],
          ["W", "Woman", "No, no, we're looking forward to it! It's just that my sister has decided to come along. Is there any chance of an extra bed in the room?"],
          ["M", "Receptionist", "Of course. There's a small charge of fifteen pounds a night."],
          ["W", "Woman", "That's fine."]
        ]
      },
      {
        id: "b1_l_p2_e2_q11",
        context: "You will hear a teacher talking to a student about her essay.",
        question: "What does the teacher advise her to do?",
        options: ["write longer texts", "organise her ideas first", "study more grammar"],
        answer: 1,
        explanation: "Her ideas and grammar are good, but the reader gets lost. He tells her to make a plan.",
        script: [
          ["M", "Teacher", "Well, Carmen, I enjoyed reading this. Your ideas are original, and your grammar has improved a lot."],
          ["G", "Carmen", "Thank you! But I only got a B."],
          ["M", "Teacher", "That's because you have so much to say that the reader gets lost. Before you start writing next time, make a plan. Decide what goes in each paragraph. Then you won't need to write more, just in a better order."]
        ]
      },
      {
        id: "b1_l_p2_e2_q12",
        context: "You will hear two colleagues talking about cycling to work.",
        question: "What does the man find difficult?",
        options: ["finding a place for his bike", "riding in bad weather", "dealing with the traffic"],
        answer: 0,
        explanation: "There is nowhere to leave the bike, so he has to carry it up three floors.",
        script: [
          ["F", "Woman", "I see you've come by bike again, Sean. Even in this rain!"],
          ["M", "Sean", "I don't mind getting wet. I've got good clothes for that. And the traffic isn't as frightening as people say."],
          ["F", "Woman", "So you'd recommend it?"],
          ["M", "Sean", "Definitely. The only trouble is that there's nowhere to leave the bike here. I have to carry it up three floors to the office!"]
        ]
      },
      {
        id: "b1_l_p2_e2_q13",
        context: "You will hear a girl talking to her brother about a film.",
        question: "What did she think of it?",
        options: ["It was badly acted.", "It was too long.", "It was easy to predict."],
        answer: 2,
        explanation: "She guessed the ending after ten minutes, and she likes to be surprised.",
        script: [
          ["B", "Brother", "What was the film like? The trailer looked amazing."],
          ["G", "Girl", "That's the problem. The trailer had all the best bits in it! The actors did their best, but I guessed the ending after about ten minutes."],
          ["B", "Brother", "So you were bored?"],
          ["G", "Girl", "Not bored exactly. The special effects were good. I just like to be surprised, and I wasn't."]
        ]
      }
    ]
  },
  {
    title: "Set 3",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    audio: "js/data/B1/listening/audio/p2_3.mp3",
    questions: [
      {
        id: "b1_l_p2_e3_q8",
        context: "You will hear two friends talking about a shopping trip.",
        question: "What did the boy buy?",
        options: ["something for his father to wear", "something for himself", "something in the wrong size"],
        answer: 1,
        explanation: "He didn't find a present, but he bought trainers for himself.",
        script: [
          ["G", "Girl", "Did you find a present for your dad, Hugo?"],
          ["B", "Hugo", "Not really. I looked at some ties, but he never wears one. Then I saw some nice gloves, but they didn't have his size."],
          ["G", "Girl", "So you came home with nothing?"],
          ["B", "Hugo", "Well, not exactly. There was a big sale on, and I got myself a pair of trainers. I'll have to go again on Saturday!"]
        ]
      },
      {
        id: "b1_l_p2_e3_q9",
        context: "You will hear a man talking about his first day in a new job.",
        question: "What surprised him?",
        options: ["how friendly his boss was", "how modern the office was", "how quickly he started real work"],
        answer: 2,
        explanation: "He expected to fill in forms, but he was in a meeting with a customer by eleven.",
        script: [
          ["M", "Man", "I expected to spend my first day filling in forms, like in my last job. But by eleven o'clock, I was already in a meeting with a customer! My boss was as friendly as she'd been in the interview, and the office is just how I remembered it. I certainly didn't think I'd have to do so much so soon, but I loved it."]
        ]
      },
      {
        id: "b1_l_p2_e3_q10",
        context: "You will hear two neighbours talking about a noise.",
        question: "What was making the noise?",
        options: ["an animal", "the wind", "a thief"],
        answer: 0,
        explanation: "The man went downstairs and saw a cat trying to open the bins.",
        script: [
          ["F", "Woman", "Did you hear that strange noise last night? I thought someone was trying to get into the building."],
          ["M", "Man", "I heard it too. At first I thought it was the wind, moving the gate."],
          ["F", "Woman", "That's what my husband said."],
          ["M", "Man", "But then I went downstairs with a torch, and there was a cat trying to open the rubbish bins! It looked at me as if I was the one causing trouble."]
        ]
      },
      {
        id: "b1_l_p2_e3_q11",
        context: "You will hear a girl leaving a message for a friend.",
        question: "What does she want her friend to do?",
        options: ["speak instead of her", "finish the pictures", "write the introduction"],
        answer: 0,
        explanation: "She is losing her voice, so she wants Poppy to do her part of the talking.",
        script: [
          ["G", "Girl", "Hi, Poppy, it's Fern. You know we're doing that presentation on Monday? Well, I've finished the pictures, and Zak is writing the introduction. The thing is, I've got a terrible cold, and I'm losing my voice. Do you think you could do my part of the talking? I'll send you my notes. You can call me back, but I might not be able to answer!"]
        ]
      },
      {
        id: "b1_l_p2_e3_q12",
        context: "You will hear a couple talking about their garden.",
        question: "What do they decide to do?",
        options: ["build a pool", "grow vegetables", "make a place to eat"],
        answer: 2,
        explanation: "A pool is too expensive and rabbits ate the vegetables. They like the idea of a table and chairs.",
        script: [
          ["F", "Woman", "We really need to do something about this garden. What about a small pool?"],
          ["M", "Man", "It would cost a fortune, and we'd only use it for two months. I'd prefer more vegetables."],
          ["F", "Woman", "You said that last year, and the rabbits ate them all. Look, that corner gets the sun all afternoon. If we put a table and some chairs there, we could eat outside."],
          ["M", "Man", "Now that is a good idea."]
        ]
      },
      {
        id: "b1_l_p2_e3_q13",
        context: "You will hear a boy talking about learning to swim.",
        question: "Why did he decide to learn?",
        options: ["His parents made him do it.", "He wanted to go on a trip.", "He wanted to get fit."],
        answer: 1,
        explanation: "His cousins invited him on a sailing trip where everybody had to be able to swim.",
        script: [
          ["B", "Boy", "I only learned to swim last year, when I was fourteen. My parents had tried to teach me before, but I wasn't interested. Then my cousins invited me on a sailing trip, and the rule was that everybody on the boat had to be able to swim. I really wanted to go, so I had lessons every day for a month. Now I even swim for fun!"]
        ]
      }
    ]
  },
  {
    title: "Set 4",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    audio: "js/data/B1/listening/audio/p2_4.mp3",
    questions: [
      {
        id: "b1_l_p2_e4_q8",
        context: "You will hear two friends talking about a music festival.",
        question: "What do they agree about?",
        options: ["The food was too expensive.", "Leaving the festival was difficult.", "The bands were excellent."],
        answer: 1,
        explanation: "They disagree about the bands and the food, but both say that getting out of the car park was awful.",
        script: [
          ["M", "Man", "So, what did you think of the festival?"],
          ["F", "Woman", "The music was brilliant! I've never seen so many good bands in one day."],
          ["M", "Man", "Hmm, I only liked two or three of them. The food was good, though."],
          ["F", "Woman", "Good? I paid nine pounds for a burger!"],
          ["M", "Man", "True, but it was a great burger. The worst thing was getting home. Two hours to get out of the car park!"],
          ["F", "Woman", "Oh, don't remind me! That was awful."]
        ]
      },
      {
        id: "b1_l_p2_e4_q9",
        context: "You will hear a woman talking about moving to a smaller house.",
        question: "How does she feel about it?",
        options: ["She misses her old home.", "She is worried about being lonely.", "She is glad that she did it."],
        answer: 2,
        explanation: "She thought she would be sad, but she says that she should have done it years ago.",
        script: [
          ["W", "Woman", "People keep asking me if I'm sad about leaving the big house. After all, my children grew up there. To be honest, I thought I would be. But all those empty rooms needed cleaning, and the stairs were getting harder every year. Now I can do the housework in an hour and go out with my friends. I should have done it years ago!"]
        ]
      },
      {
        id: "b1_l_p2_e4_q10",
        context: "You will hear a boy asking about a course.",
        question: "What does he want to know?",
        options: ["what equipment he needs", "when the course starts", "how much he has to pay"],
        answer: 0,
        explanation: "He knows the date and the price. He asks if the camera on his phone is good enough.",
        script: [
          ["B", "Boy", "Hello, I've got a question about the photography course. I've seen on your website that it starts on the fourth and costs sixty pounds."],
          ["F", "Woman", "That's right. Would you like to join?"],
          ["B", "Boy", "I'd love to, but I've only got the camera on my phone. Would that be a problem?"],
          ["F", "Woman", "Not at all. For the first course, a phone is fine."]
        ]
      },
      {
        id: "b1_l_p2_e4_q11",
        context: "You will hear two people talking at a bus stop.",
        question: "Why is the man annoyed?",
        options: ["The bus was full.", "The driver didn't let him get on.", "He has been waiting a long time."],
        answer: 1,
        explanation: "The driver saw him, closed the doors and left, although there were plenty of seats.",
        script: [
          ["F", "Woman", "Have you been waiting long?"],
          ["M", "Man", "About five minutes. That's not the problem. I ran all the way from the office, and the bus was still here. The driver looked straight at me, closed the doors and drove off!"],
          ["F", "Woman", "That's terrible! Was it full?"],
          ["M", "Man", "No, there were plenty of seats. Well, the next one's in a quarter of an hour. I just can't believe that he didn't wait."]
        ]
      },
      {
        id: "b1_l_p2_e4_q12",
        context: "You will hear a girl telling her dad about a school trip.",
        question: "What was the best part of the trip?",
        options: ["meeting an astronaut", "watching a film", "seeing a rocket"],
        answer: 0,
        explanation: "She will never forget the woman who had been in space and answered their questions.",
        script: [
          ["D", "Dad", "How was the space museum, Alice?"],
          ["G", "Alice", "Great! We saw a real rocket, but you couldn't touch it. The film about Mars was interesting too, although some people fell asleep."],
          ["D", "Dad", "Not you, I hope!"],
          ["G", "Alice", "No! And then a woman who had actually been in space came and answered our questions. She told us how astronauts wash their hair! I'll never forget it."]
        ]
      },
      {
        id: "b1_l_p2_e4_q13",
        context: "You will hear a man talking to his doctor.",
        question: "What does the doctor tell him to do?",
        options: ["take some medicine", "stay in bed", "do some light exercise"],
        answer: 2,
        explanation: "He doesn't need medicine or bed. He should go for a gentle walk every day.",
        script: [
          ["M", "Man", "So, is it anything serious, doctor?"],
          ["W", "Doctor", "Not at all. You've just been doing too much exercise after months of doing nothing. You don't need any medicine, and I don't want you to stay in bed, either. That would make your back worse. Go for a gentle walk every day, and leave the gym for a couple of weeks."],
          ["M", "Man", "A walk? Is that all?"],
          ["W", "Doctor", "That's all."]
        ]
      }
    ]
  },
  {
    title: "Set 5",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    audio: "js/data/B1/listening/audio/p2_5.mp3",
    questions: [
      {
        id: "b1_l_p2_e5_q8",
        context: "You will hear two students talking about their new teacher.",
        question: "What do they like about him?",
        options: ["He is funny.", "He doesn't give much homework.", "He is good at explaining."],
        answer: 2,
        explanation: "Both of them understand physics now because he makes it seem simple.",
        script: [
          ["B", "Boy", "What do you think of Mr Kemp? He gives us so much homework!"],
          ["G", "Girl", "I know, and he never smiles."],
          ["B", "Boy", "But when he explains something, I actually understand it. That's never happened to me in physics before."],
          ["G", "Girl", "Me neither. He makes it all seem so simple. I just wish we didn't have to do ten exercises every night."]
        ]
      },
      {
        id: "b1_l_p2_e5_q9",
        context: "You will hear a woman talking on the radio about a lost dog.",
        question: "Where was the dog found?",
        options: ["in a park", "on a train", "near a river"],
        answer: 1,
        explanation: "A train driver found her asleep on his jacket in his cabin.",
        script: [
          ["F", "Woman", "And here's a story with a happy ending. Remember Pepper, the little dog who disappeared from a garden in Milltown last week? Her owners looked in the park and in the fields near the river. Well, yesterday a train driver opened the door of his cabin and there she was, fast asleep on his jacket! She had travelled over a hundred kilometres."]
        ]
      },
      {
        id: "b1_l_p2_e5_q10",
        context: "You will hear a man talking to a shop assistant about a laptop.",
        question: "Why doesn't he want the laptop she shows him?",
        options: ["It is too expensive.", "It is too heavy.", "The screen is too small."],
        answer: 1,
        explanation: "He likes the price and the screen, but he has to carry it every day and it weighs over two kilos.",
        script: [
          ["F", "Assistant", "This one's very popular. It's fast, and it's twenty per cent off this week."],
          ["M", "Man", "It's a very good price, and I like the big screen. But I travel by train every day, and I'd be carrying it in my backpack."],
          ["F", "Assistant", "It weighs just over two kilos."],
          ["M", "Man", "That's the thing. I need something lighter, even if I have to pay a bit more."]
        ]
      },
      {
        id: "b1_l_p2_e5_q11",
        context: "You will hear two friends making plans for the evening.",
        question: "What are they going to do?",
        options: ["eat on the beach", "see a film", "have dinner at the boy's house"],
        answer: 2,
        explanation: "The beach is full on Fridays, so they will make food and eat in the boy's garden.",
        script: [
          ["G", "Girl", "Are we still going to the cinema tonight?"],
          ["B", "Boy", "It's such a warm evening. Why don't we do something outside?"],
          ["G", "Girl", "We could take a pizza to the beach."],
          ["B", "Boy", "The beach is always full on Fridays. My parents are away, so we could make some food at my house and eat in the garden."],
          ["G", "Girl", "As long as you do the washing-up!"],
          ["B", "Boy", "Deal!"]
        ]
      },
      {
        id: "b1_l_p2_e5_q12",
        context: "You will hear a sports trainer talking to her team.",
        question: "What is she doing?",
        options: ["encouraging them after a defeat", "explaining what they did wrong", "telling them the plan for a match"],
        answer: 0,
        explanation: "They lost, but she tells them that they played well and that nobody will beat them next week.",
        script: [
          ["W", "Trainer", "OK, girls, listen. We lost today, and I know that you're upset. But I don't want to hear anyone saying sorry. The other team were older and stronger, and you never stopped running. If you play like that next week, nobody will beat you. Now, go and have a shower, and then I'm buying everybody an ice cream."]
        ]
      },
      {
        id: "b1_l_p2_e5_q13",
        context: "You will hear a girl talking about living with her grandparents.",
        question: "What does she find strange?",
        options: ["the time they eat", "the food they cook", "the music they play"],
        answer: 0,
        explanation: "She can't get used to having dinner at half past five.",
        script: [
          ["G", "Girl", "I'm staying with my grandparents while my parents are working abroad. People think it must be very quiet, but Grandpa plays rock music all morning! The food's wonderful too. What I can't get used to is dinner time. They eat at half past five! I'm hungry again before I go to bed, so I keep biscuits in my room."]
        ]
      }
    ]
  },
  {
    title: "Set 6",
    text_preview: "Listen to six short recordings. For each question, choose the correct answer.",
    audio: "js/data/B1/listening/audio/p2_6.mp3",
    questions: [
      {
        id: "b1_l_p2_e6_q8",
        context: "You will hear two friends talking about a present.",
        question: "Why is the girl unhappy with her present?",
        options: ["It doesn't work properly.", "It tells her what to do all the time.", "She already has one like it."],
        answer: 1,
        explanation: "It keeps telling her to stand up, drink water or go to bed.",
        script: [
          ["B", "Boy", "Is that the watch you got for your birthday? It's really cool."],
          ["G", "Girl", "Thanks. It tells you how far you've walked and how you've slept."],
          ["B", "Boy", "So why the long face?"],
          ["G", "Girl", "It never stops talking to me! Stand up, drink water, go to bed. I've already got a mother! I'm going to change it for a normal one."]
        ]
      },
      {
        id: "b1_l_p2_e6_q9",
        context: "You will hear a man talking about a cooking programme.",
        question: "Why does he watch it?",
        options: ["to be entertained", "to get ideas for meals", "to learn about ingredients"],
        answer: 0,
        explanation: "He never cooks. He watches because the presenter tells funny stories.",
        script: [
          ["M", "Man", "My wife can't understand why I love this programme, because I never cook anything! The recipes are far too complicated for me, and half of the ingredients aren't sold in our supermarket. But the presenter tells such funny stories about his family that I laugh all the way through. It's the only programme that I never miss."]
        ]
      },
      {
        id: "b1_l_p2_e6_q10",
        context: "You will hear a woman talking to a friend about her flight.",
        question: "What happened?",
        options: ["Her plane was late.", "She missed her meeting.", "Her luggage was sent to the wrong place."],
        answer: 2,
        explanation: "Her suitcase is in Madrid and she is in Rome. The flight was on time.",
        script: [
          ["F", "Friend", "You look exhausted! Was your flight delayed again?"],
          ["W", "Woman", "No, it left on time, and it even arrived early."],
          ["F", "Friend", "So what went wrong?"],
          ["W", "Woman", "I'm in Rome, but my suitcase is in Madrid! They say it'll be here tomorrow. I've got a meeting at nine, and I'm wearing a T-shirt with a dinosaur on it."],
          ["F", "Friend", "Come on, you can borrow something of mine."]
        ]
      },
      {
        id: "b1_l_p2_e6_q11",
        context: "You will hear a boy and a girl talking about a science project.",
        question: "What problem do they have?",
        options: ["They can't find something that they need.", "They don't have enough time.", "They don't agree about the design."],
        answer: 0,
        explanation: "They need a stronger battery, but the shop and Mr Todd don't have one.",
        script: [
          ["G", "Girl", "Our project is due on Friday, and we haven't tested the machine yet."],
          ["B", "Boy", "We've got three days. That's enough time."],
          ["G", "Girl", "I know, and it looks great. But it needs a stronger battery, and the shop doesn't have any until next week."],
          ["B", "Boy", "Could we borrow one from Mr Todd?"],
          ["G", "Girl", "He's lent his to the other class."]
        ]
      },
      {
        id: "b1_l_p2_e6_q12",
        context: "You will hear a guide talking to a group of tourists.",
        question: "What does he recommend?",
        options: ["visiting the tower immediately", "eating on the other side of the river", "buying souvenirs in the area"],
        answer: 1,
        explanation: "He tells them to cross the bridge and have lunch in the old quarter.",
        script: [
          ["M", "Guide", "We've got two free hours now. Most people go straight up the tower, but at this time of day you'll spend an hour in the queue. The shops here are overpriced, so I'd leave those as well. What I'd do is walk across the bridge and have lunch in the old quarter. The tower will be much quieter after three, and we'll go up together then."]
        ]
      },
      {
        id: "b1_l_p2_e6_q13",
        context: "You will hear two friends talking about running.",
        question: "How has running helped the woman?",
        options: ["She has lost weight.", "She works harder.", "She sleeps better."],
        answer: 2,
        explanation: "She used to lie awake every night, but now she falls asleep immediately.",
        script: [
          ["M", "Man", "You've been running for a year now, haven't you? You must be really fit."],
          ["F", "Woman", "I'm not much faster than when I started, and I haven't lost any weight! But I used to lie awake every night, thinking about work. Now I fall asleep as soon as my head touches the pillow."],
          ["M", "Man", "Maybe I should try it."],
          ["F", "Woman", "Come with me tomorrow. Six o'clock!"],
          ["M", "Man", "On second thoughts..."]
        ]
      }
    ]
  }
];

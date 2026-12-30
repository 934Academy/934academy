import { icon, iconOn, clock, digital, price, calendar, building, someone, house } from '../../A2/art.js';

export const EXERCISES_B1_LISTENING_P1 = [
  {
    title: "Set 1",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    questions: [
      {
        id: "b1_l_p1_e1_q1",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "Where does Danny usually keep his sports bag?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/1_A.png",
          "js/data/B1/listening/images/part 1/ex1/1_B.png",
          "js/data/B1/listening/images/part 1/ex1/1_C.png"
        ],
        
        answer: 2,
        explanation: "The boy says he usually puts it on the hall table, so the correct answer is image C."
      },{
        id: "b1_l_p1_e1_q2",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "Which T-shirt did Tammy wear?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/2_A.png",
          "js/data/B1/listening/images/part 1/ex1/2_B.png",
          "js/data/B1/listening/images/part 1/ex1/2_C.png"
        ],
        
        answer: 0,
        explanation: "She says she wore a plain one, so the correct answer is image A."
      },
      {
        id: "b1_l_p1_e1_q3",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "What's the girl's brother's new hobby?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/3_A.png",
          "js/data/B1/listening/images/part 1/ex1/3_B.png",
          "js/data/B1/listening/images/part 1/ex1/3_C.png"
        ],
        
        answer: 1,
        explanation: "She says their friends introduced him to surfing, so the correct answer is image B."
      },
      {
        id: "b1_l_p1_e1_q4",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "Who gave the girl her purse back?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/4_A.png",
          "js/data/B1/listening/images/part 1/ex1/4_B.png",
          "js/data/B1/listening/images/part 1/ex1/4_C.png"
        ],
        
        answer: 2,
        explanation: "She says the taxi driver called her to return it, so the correct answer is image C."
      },
      {
        id: "b1_l_p1_e1_q5",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "Why does the boy like the café?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/5_A.png",
          "js/data/B1/listening/images/part 1/ex1/5_B.png",
          "js/data/B1/listening/images/part 1/ex1/5_C.png"
        ],
        
        answer: 0,
        explanation: "He says \"What I think is really wonderful is the band\""
      },
      {
        id: "b1_l_p1_e1_q6",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "What does the boy have to wear for the school play?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/6_A.png",
          "js/data/B1/listening/images/part 1/ex1/6_B.png",
          "js/data/B1/listening/images/part 1/ex1/6_C.png"
        ],
        
        answer: 1,
        explanation: "The grandmother realizes he plays a mad scientist and says \"so you need a lab coat.\""
    
      },{
        id: "b1_l_p1_e1_q7",
        
        // Ruta relativa desde index.html
        audio: "js/data/B1/listening/audio/p1_1.mp3",

        question: "Why is the train late?",
        
        // Rutas relativas desde index.html (asegúrate de haber quitado el espacio a la carpeta 'part1')
        images: [
          "js/data/B1/listening/images/part 1/ex1/7_A.png",
          "js/data/B1/listening/images/part 1/ex1/7_B.png",
          "js/data/B1/listening/images/part 1/ex1/7_C.png"
        ],
        
        answer: 0,
        explanation: "The announcer states that the delay is due to the storm they had last night. The fallen tree (B) was already cleared and the heavy snow (C) didn't happen."
      }
    ]
  },
  {
    title: "Set 2",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    audio: "js/data/B1/listening/audio/p1_2.mp3",
    questions: [
      {
        id: "b1_l_p1_e2_q1",
        question: "What did the woman buy at the airport?",
        images: [icon('📖'), icon('🍫'), icon('🧣')],
        answer: 2,
        explanation: "The queue for chocolate was too long and the books were expensive. She bought a scarf because it was cold.",
        script: [
          ["M", "Man", "Welcome home! Did you get me some chocolate at the airport?"],
          ["F", "Woman", "I'm afraid not. The queue was so long. I wanted to buy a book for the flight too, but they were very expensive."],
          ["M", "Man", "So you came back with nothing?"],
          ["F", "Woman", "Well, it was freezing when I got there, so I did buy this scarf. Do you like it?"]
        ]
      },
      {
        id: "b1_l_p1_e2_q2",
        question: "What time will the concert finish?",
        images: [clock(10,0), clock(8,0), clock(10,30)],
        answer: 2,
        explanation: "It should finish at ten, but with another band it will be half an hour longer: half past ten.",
        script: [
          ["G", "Girl", "Dad, can you pick me up after the concert tonight? It starts at eight."],
          ["D", "Dad", "Sure. What time does it finish? Ten o'clock?"],
          ["G", "Girl", "It should be ten, but they've added another band, so it'll go on for half an hour longer."],
          ["D", "Dad", "Fine. I'll wait for you outside the main entrance."]
        ]
      },
      {
        id: "b1_l_p1_e2_q3",
        question: "What is the weather forecast for tomorrow afternoon?",
        images: [icon('🌫️'), icon('⛈️'), icon('☀️')],
        answer: 1,
        explanation: "There will be fog early in the morning and sun later, but storms are expected from two o'clock.",
        script: [
          ["W", "Woman", "Now for tomorrow's weather. Drivers should take care early in the morning, as there will be thick fog in many areas. This will clear by ten, and the rest of the morning will be bright and sunny. Don't put your umbrella away, though, because by two o'clock we're expecting some heavy storms."]
        ]
      },
      {
        id: "b1_l_p1_e2_q4",
        question: "How did the boy hurt himself?",
        images: [icon('🚲'), icon('⚽'), icon('🛹')],
        answer: 0,
        explanation: "He wasn't playing football or skateboarding. He was cycling when a cat ran in front of him.",
        script: [
          ["F", "Woman", "What have you done to your arm, Ethan? Did it happen at football practice?"],
          ["B", "Ethan", "No, I wasn't even playing this week. And before you ask, it wasn't my skateboard either. My mum has hidden it!"],
          ["F", "Woman", "So what happened?"],
          ["B", "Ethan", "I was cycling to school and a cat ran in front of me."]
        ]
      },
      {
        id: "b1_l_p1_e2_q5",
        question: "Which sport is the girl going to try?",
        images: [icon('🏹'), icon('🏐'), icon('🏓')],
        answer: 0,
        explanation: "She has stopped volleyball and thought about table tennis, but her first archery class is next week.",
        script: [
          ["B", "Boy", "Are you still playing volleyball on Thursdays?"],
          ["G", "Girl", "I've had to stop because the group was too big. I was thinking of table tennis, since my brother has a table at home, but then I saw a poster for archery. You know, with a bow and arrows."],
          ["B", "Boy", "Really? That sounds difficult."],
          ["G", "Girl", "That's why I like it! My first class is next week."]
        ]
      },
      {
        id: "b1_l_p1_e2_q6",
        question: "What will they have for dessert?",
        images: [icon('🍓'), icon('🥧'), icon('🍨')],
        answer: 2,
        explanation: "The children ate the pie and the strawberries aren't fresh, so they will finish the ice cream.",
        script: [
          ["M", "Man", "There's some apple pie left from yesterday. Shall we have that?"],
          ["F", "Woman", "I gave it to the children for lunch. What about some strawberries? They're in the fridge."],
          ["M", "Man", "Mmm, I've just looked, and they don't look very fresh. We could finish the ice cream."],
          ["F", "Woman", "Good idea. I'll get the bowls."]
        ]
      },
      {
        id: "b1_l_p1_e2_q7",
        question: "What does the man want to change in the living room?",
        images: [icon('🛋️'), icon('🖼️'), icon('💡')],
        answer: 1,
        explanation: "He is happy with the sofa and the lamp, but he can't stand the picture.",
        script: [
          ["F", "Woman", "I love this sofa. Is it new?"],
          ["M", "Man", "No, it's my grandmother's old one. I had it cleaned."],
          ["F", "Woman", "It goes really well with the lamp."],
          ["M", "Man", "Yes, I'm happy with both of them. It's the picture that I can't stand. It's too dark for this room, so I'm looking for something more cheerful."]
        ]
      }
    ]
  },
  {
    title: "Set 3",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    audio: "js/data/B1/listening/audio/p1_3.mp3",
    questions: [
      {
        id: "b1_l_p1_e3_q1",
        question: "Where are they going to meet?",
        images: [building("BANK","#15803d"), building("CAFÉ","#b45309"), building("MUSEUM","#1d4ed8")],
        answer: 2,
        explanation: "The bank is too crowded and the café opens too late, so they will meet at the museum.",
        script: [
          ["B", "Boy", "So, where shall we meet tomorrow? In front of the bank?"],
          ["G", "Girl", "There's always a crowd there on Saturdays. What about the café next to it?"],
          ["B", "Boy", "It doesn't open until eleven. We could just meet at the museum. That's where we're going anyway."],
          ["G", "Girl", "True! See you there at ten, then."]
        ]
      },
      {
        id: "b1_l_p1_e3_q2",
        question: "What has the man lost?",
        images: [icon('💳'), icon('🔑'), icon('📱')],
        answer: 1,
        explanation: "He has his phone and his new bank card. He can't find his house keys.",
        script: [
          ["F", "Receptionist", "Good evening, sir. Can I help you?"],
          ["M", "Man", "Yes. I think I left something in my room this morning. I've already checked with the taxi driver."],
          ["F", "Receptionist", "Is it a phone? Someone has just handed one in."],
          ["M", "Man", "No, I'm holding mine. I had to cancel my bank card last week, but I've got the new one. It's my house keys that I can't find."]
        ]
      },
      {
        id: "b1_l_p1_e3_q3",
        question: "Which animal did the girl see on the walk?",
        images: [icon('🦊'), icon('🦌'), icon('🦉')],
        answer: 0,
        explanation: "She heard owls but didn't see them, and there were no deer. A fox walked in front of them.",
        script: [
          ["M", "Dad", "Did you enjoy your night walk with the school, Ivy? I bet you heard some owls."],
          ["G", "Ivy", "We heard lots of them, but they stayed in the trees. Our teacher showed us where the deer sleep, but there weren't any there."],
          ["M", "Dad", "What a pity!"],
          ["G", "Ivy", "No, it was great! On the way back a fox walked right in front of us!"]
        ]
      },
      {
        id: "b1_l_p1_e3_q4",
        question: "How much did the boy pay for the tickets?",
        images: [price("£30"), price("£24"), price("£12")],
        answer: 1,
        explanation: "They were £12 each online, so he paid £24 for the two tickets.",
        script: [
          ["G", "Girl", "Did you get the tickets for the theme park?"],
          ["B", "Boy", "Yes, both of them. They're usually fifteen pounds each."],
          ["G", "Girl", "So I owe you fifteen?"],
          ["B", "Boy", "No, because I booked them online, so they were only twelve. That's twenty-four altogether, instead of thirty. You can buy the ice creams!"]
        ]
      },
      {
        id: "b1_l_p1_e3_q5",
        question: "What does the woman do in her free time now?",
        images: [icon('🧶'), icon('🎾'), icon('🪴')],
        answer: 0,
        explanation: "She can't play tennis and was hopeless at knitting. Now she grows plants on her balcony.",
        script: [
          ["M", "Man", "Are you still playing tennis every weekend, Linda?"],
          ["F", "Linda", "Not since I hurt my knee. The doctor told me to rest, so a friend tried to teach me to knit, but I was hopeless at it!"],
          ["M", "Man", "You must be bored."],
          ["F", "Linda", "Not at all! I've started growing plants on my balcony. I've got tomatoes and lots of flowers."]
        ]
      },
      {
        id: "b1_l_p1_e3_q6",
        question: "What did the family do on Sunday afternoon?",
        images: [icon('🎬'), icon('🏰'), icon('🚣')],
        answer: 2,
        explanation: "The castle was closed and it was too nice for the cinema. They hired a boat.",
        script: [
          ["F", "Woman", "Did you have a good weekend, Greg?"],
          ["D", "Greg", "Yes, thanks. On Sunday we were going to visit the castle, but it was closed for repairs. The kids wanted to see a film instead, but the weather was too nice to be inside. So we hired a boat and spent the afternoon on the lake."],
          ["F", "Woman", "That sounds lovely."]
        ]
      },
      {
        id: "b1_l_p1_e3_q7",
        question: "What is the boy going to take to school today?",
        images: [icon('🎻'), icon('🧪'), icon('🥪')],
        answer: 2,
        explanation: "He doesn't need his violin or sandwiches. He is taking his science project.",
        script: [
          ["F", "Mum", "Leo, don't forget your violin. It's by the door."],
          ["B", "Leo", "I don't need it, Mum. The music teacher's away today. And I'm having lunch in the canteen, so I don't need sandwiches either."],
          ["F", "Mum", "What's in that bag, then?"],
          ["B", "Leo", "It's my science project. Please don't touch it! It could explode!"],
          ["F", "Mum", "Leo!"]
        ]
      }
    ]
  },
  {
    title: "Set 4",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    audio: "js/data/B1/listening/audio/p1_4.mp3",
    questions: [
      {
        id: "b1_l_p1_e4_q1",
        question: "Which photo is the girl talking about?",
        images: [icon('🏔️'), icon('🏖️'), icon('🏜️')],
        answer: 0,
        explanation: "They climbed for six hours and there was snow at the top, so it is a mountain.",
        script: [
          ["B", "Boy", "Are these your holiday photos? Is that the desert?"],
          ["G", "Girl", "No, that was my cousin's trip. We went to the coast, but I didn't take many pictures at the beach. This one is my favourite. We climbed for six hours to get there, and there was still snow at the top, in July!"],
          ["B", "Boy", "Wow! What a view!"]
        ]
      },
      {
        id: "b1_l_p1_e4_q2",
        question: "What will the woman do first?",
        images: [icon('🛒'), icon('📧'), icon('🐕')],
        answer: 2,
        explanation: "The man will do the shopping. She will walk the dog before doing the emails.",
        script: [
          ["F", "Woman", "I've got so much to do today. I have to answer about twenty emails, and there's no food in the house."],
          ["M", "Man", "I can go to the supermarket, if you like."],
          ["F", "Woman", "That would be great, thanks. Then I'll take the dog out before it gets too hot, and do the emails when I get back."]
        ]
      },
      {
        id: "b1_l_p1_e4_q3",
        question: "What is broken?",
        images: [icon('🚿'), icon('💡'), icon('📺')],
        answer: 0,
        explanation: "The television works now, and the lights are in a restaurant. The man's shower is broken.",
        script: [
          ["M", "Man", "Hello, is that the repair company? You fixed our television last month."],
          ["W", "Woman", "Is there another problem with it?"],
          ["M", "Man", "No, it's working perfectly. It's the shower this time. There's no hot water. Could somebody come today?"],
          ["W", "Woman", "We're repairing some lights at the restaurant in your street, so someone could come after that."]
        ]
      },
      {
        id: "b1_l_p1_e4_q4",
        question: "When is the boy's exam?",
        images: [calendar("JUNE","7"), calendar("JUNE","17"), calendar("JUNE","20")],
        answer: 1,
        explanation: "It was on the 7th, but they have changed it to the 17th. He will get the result on the 20th.",
        script: [
          ["G", "Girl", "Are you ready for your music exam? It's on the seventh of June, isn't it?"],
          ["B", "Boy", "That was the first date, but my teacher is going to a wedding that week, so they've changed it to the seventeenth."],
          ["G", "Girl", "So you've got ten more days to practise!"],
          ["B", "Boy", "Yes. And I'll know the result on the twentieth."]
        ]
      },
      {
        id: "b1_l_p1_e4_q5",
        question: "What does the girl's aunt do?",
        images: [icon('👩‍🚒'), icon('👩‍🍳'), icon('👩‍⚕️')],
        answer: 0,
        explanation: "Her aunt came in a red engine and brought her helmet: she is a firefighter. Her mum is the nurse.",
        script: [
          ["B", "Boy", "My aunt is coming to talk to our class about her job. She's a chef."],
          ["G", "Girl", "Lucky you! Mine came last year. She arrived at the school in a huge red engine, and we all tried on her helmet."],
          ["B", "Boy", "That's brilliant! I'd love to be a firefighter."],
          ["G", "Girl", "She says it's hard work. My mum's a nurse, and they're both always tired!"]
        ]
      },
      {
        id: "b1_l_p1_e4_q6",
        question: "What will the students make in the art class?",
        images: [icon('🎭'), icon('🏺'), icon('🪁')],
        answer: 2,
        explanation: "The masks and the vases are for later. Today they are going to make kites.",
        script: [
          ["F", "Teacher", "Good morning, everyone. I know I promised that we'd make masks today, but the paint hasn't arrived. We'll do those next week, and then finish the vases that you started. Today it's nice and windy outside, so we're going to make kites. If we're quick, we can fly them after lunch!"]
        ]
      },
      {
        id: "b1_l_p1_e4_q7",
        question: "How will the man travel to the meeting?",
        images: [icon('✈️'), icon('🚆'), icon('🚗')],
        answer: 1,
        explanation: "Flying takes as long as the train and he doesn't want to drive. He has bought a train ticket.",
        script: [
          ["F", "Woman", "Have you booked your flight to the meeting in Edinburgh?"],
          ["M", "Man", "I looked, but by the time you get to the airport and wait, it takes just as long as going by train. And I can work on the train."],
          ["F", "Woman", "You could drive."],
          ["M", "Man", "Seven hours in the car? No, thanks! I've already bought my ticket. I leave at eight."]
        ]
      }
    ]
  },
  {
    title: "Set 5",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    audio: "js/data/B1/listening/audio/p1_5.mp3",
    questions: [
      {
        id: "b1_l_p1_e5_q1",
        question: "What did the girl leave at her friend's house?",
        images: [icon('🧥'), icon('📚'), icon('🎧')],
        answer: 2,
        explanation: "She is wearing her coat, and the books are Mia's. She left her headphones next to the bed.",
        script: [
          ["G", "Girl", "Hi, Mia, it's me. I think I left something at your house last night."],
          ["F", "Mia", "Your coat? I thought that was my sister's."],
          ["G", "Girl", "No, I'm wearing my coat. I was listening to music in your room, so my headphones must be next to your bed, near your schoolbooks."],
          ["F", "Mia", "Oh, yes, I can see them."]
        ]
      },
      {
        id: "b1_l_p1_e5_q2",
        question: "Where is the hotel?",
        images: [icon('🏙️'), icon('🏝️'), icon('🌲')],
        answer: 1,
        explanation: "They don't want the forest or the city again. They have booked a hotel on an island.",
        script: [
          ["F", "Woman", "So, where are you going this summer? Back to that hotel in the forest?"],
          ["M", "Man", "No, the children found it a bit boring. My wife wanted a city break, but we get enough traffic here! So we've booked a small hotel on an island. It has only ten rooms, and you have to take a boat to get there."]
        ]
      },
      {
        id: "b1_l_p1_e5_q3",
        question: "What does the boy need for the school play?",
        images: [icon('🎩'), icon('👑'), icon('🕶️')],
        answer: 1,
        explanation: "He isn't the detective any more. He is the king, so he needs a crown.",
        script: [
          ["W", "Mum", "How's the school play going, Noah? Do you still need Grandpa's black hat?"],
          ["B", "Noah", "No, they've changed my part. I'm not the detective any more, so I don't need the hat or the sunglasses. I'm going to be the king!"],
          ["W", "Mum", "So you need something gold for your head. We can make one out of card."]
        ]
      },
      {
        id: "b1_l_p1_e5_q4",
        question: "What time does the shop open on Sundays?",
        images: [digital("11:00"), digital("9:00"), digital("10:00")],
        answer: 0,
        explanation: "It opens at nine on weekdays, at ten on Saturdays and at eleven on Sundays.",
        script: [
          ["M", "Man", "Thank you for calling Watson's Furniture Store. We are closed at the moment. Our opening hours are nine to six, Monday to Friday. On Saturdays we open an hour later, at ten, and on Sundays you can visit us from eleven until four. Please leave a message after the tone."]
        ]
      },
      {
        id: "b1_l_p1_e5_q5",
        question: "What is the girl's favourite subject now?",
        images: [icon('🧮'), icon('🌍'), icon('🎨')],
        answer: 0,
        explanation: "She used to like art and geography most. This year it is maths.",
        script: [
          ["D", "Man", "You used to love drawing, Zara. Is art still your favourite subject?"],
          ["G", "Zara", "I still like it, but we only have it once a week. Geography was my favourite last year, because of the teacher. This year, believe it or not, it's maths!"],
          ["D", "Man", "Maths? You always hated it!"],
          ["G", "Zara", "I know, but I finally understand it!"]
        ]
      },
      {
        id: "b1_l_p1_e5_q6",
        question: "What is the woman going to repair?",
        images: [icon('⏰'), icon('👖'), icon('🪑')],
        answer: 2,
        explanation: "She has watched a video about mending chairs. The trousers and the clock can go to the shop.",
        script: [
          ["M", "Man", "What are you doing with that old chair? I thought you were going to throw it away."],
          ["F", "Woman", "I was, but then I watched a video about how to mend them. Look, it only needs a new leg."],
          ["M", "Man", "Could you mend my trousers too? There's a hole in them."],
          ["F", "Woman", "Take them to the shop! And tell them your alarm clock is broken as well."]
        ]
      },
      {
        id: "b1_l_p1_e5_q7",
        question: "Which instrument does the boy's sister play?",
        images: [icon('🎻'), icon('🎺'), icon('🥁')],
        answer: 1,
        explanation: "The boy plays the drums. His sister started with the violin, but now she plays the trumpet.",
        script: [
          ["G", "Girl", "Was that your sister I heard last night? She's getting really good at the drums."],
          ["B", "Boy", "That was me! My sister plays the trumpet. She started with the violin when she was six, but it nearly drove us all mad."],
          ["G", "Girl", "Your poor neighbours!"],
          ["B", "Boy", "They've bought themselves some very good earplugs."]
        ]
      }
    ]
  },
  {
    title: "Set 6",
    text_preview: "Listen to seven short recordings and choose the correct image.",
    audio: "js/data/B1/listening/audio/p1_6.mp3",
    questions: [
      {
        id: "b1_l_p1_e6_q1",
        question: "What did the woman order?",
        images: [icon('🍜'), icon('🥗'), icon('🍕')],
        answer: 0,
        explanation: "The pizza is for another table and the salad is for her husband. She ordered noodles.",
        script: [
          ["M", "Waiter", "Here you are, madam. One pizza."],
          ["F", "Woman", "Oh, I think there's been a mistake. I asked for the noodles."],
          ["M", "Waiter", "I'm so sorry. The pizza is for the next table. And did you want a salad with that?"],
          ["F", "Woman", "No, just the noodles, thank you. My husband ordered the salad."]
        ]
      },
      {
        id: "b1_l_p1_e6_q2",
        question: "How is the girl going to spend the summer?",
        images: [icon('🐴'), icon('🗼'), icon('🧑‍💻')],
        answer: 0,
        explanation: "She isn't going to Paris and doesn't want an office job. She will help at a riding school.",
        script: [
          ["B", "Boy", "Are you going to Paris again this summer, Rose?"],
          ["G", "Rose", "No, my French has got much better, so I don't need another course. My dad offered me a job in his office, but I don't want to sit in front of a computer. I'm going to help at a riding school. I'll clean the horses and learn to ride for free!"]
        ]
      },
      {
        id: "b1_l_p1_e6_q3",
        question: "Which programme will they watch?",
        images: [icon('🎤'), icon('🍳'), icon('🦈')],
        answer: 2,
        explanation: "They don't want the singing competition or the cooking programme. They will watch the one about sharks.",
        script: [
          ["F", "Woman", "What's on television tonight?"],
          ["M", "Man", "There's that singing competition, but it's the same every week."],
          ["F", "Woman", "What about the cooking programme?"],
          ["M", "Man", "It makes me hungry! Look, there's a documentary about sharks at nine."],
          ["F", "Woman", "Perfect. I'll make some popcorn."]
        ]
      },
      {
        id: "b1_l_p1_e6_q4",
        question: "What was the problem with the boy's holiday?",
        images: [icon('🌧️'), icon('🤒'), icon('🦟')],
        answer: 2,
        explanation: "It only rained on the first day, and he wasn't ill. The problem was the mosquitoes.",
        script: [
          ["G", "Girl", "How was your camping trip? Did it rain?"],
          ["B", "Boy", "Only on the first day. I was worried that my cold would get worse, but I felt fine once we got there. No, the problem was the mosquitoes! We were next to a lake and they came every night. Look at my legs!"],
          ["G", "Girl", "Oh, you poor thing!"]
        ]
      },
      {
        id: "b1_l_p1_e6_q5",
        question: "What present will they give their teacher?",
        images: [icon('🖊️'), icon('🪴'), icon('🎂')],
        answer: 1,
        explanation: "Another class is giving him a pen, and there will be cake at the party. They will give him a plant.",
        script: [
          ["B", "Boy", "Mr Grant is leaving on Friday. What shall we give him? A nice pen?"],
          ["G", "Girl", "Class 3B are giving him one of those. I could make a cake."],
          ["B", "Boy", "We'll have cake at the party anyway. What about a plant? He always looked after the ones in our classroom."],
          ["G", "Girl", "That's perfect! It will remind him of us."]
        ]
      },
      {
        id: "b1_l_p1_e6_q6",
        question: "Where did the man find his wallet?",
        images: [iconOn("👛","🧥"), iconOn("👛","🚗"), iconOn("👛","🛏️")],
        answer: 1,
        explanation: "It wasn't in his coat or under the bed. It was on the floor of the car.",
        script: [
          ["F", "Woman", "Have you found your wallet?"],
          ["M", "Man", "Yes, at last! I looked in the pockets of my coat about ten times."],
          ["F", "Woman", "I thought it was under the bed."],
          ["M", "Man", "I looked there too. Then I remembered that I'd paid for petrol, and there it was, on the floor of the car."]
        ]
      },
      {
        id: "b1_l_p1_e6_q7",
        question: "What does the girl want to buy?",
        images: [icon('🎒'), icon('🥾'), icon('🧢')],
        answer: 0,
        explanation: "She has boots, and her mum is lending her a cap. She needs a bigger backpack.",
        script: [
          ["M", "Assistant", "Hi there. Do you need any help?"],
          ["G", "Girl", "Yes, please. I'm going on a hiking trip with my school. I've already got some good boots."],
          ["M", "Assistant", "We've got these caps. They're very light."],
          ["G", "Girl", "Thanks, but my mum's lending me hers. What I really need is a backpack. Mine's too small for three days."]
        ]
      }
    ]
  }
];

// A2 Key · Listening Part 1 (preguntas 1-5): cinco diálogos cortos, tres dibujos por pregunta.
// script: [voz, quién habla, texto]. Es el guion del audio y la transcripción que se ve al corregir.
// Voces: M y D = hombres, F y W = mujeres, B = chico, G = chica.
import { icon, iconOn, clock, digital, price, calendar, building, someone, house } from '../art.js';

const AUDIO = 'js/data/A2/listening/audio';

export const EXERCISES_A2_LISTENING_P1 = [
  {
    title: "Short conversations – Set 1",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: `${AUDIO}/p1_1.mp3`,
    questions: [
      {
        id: "a2_l_p1_e1_q1",
        question: "What time does the film start?",
        images: [clock(7, 15), clock(7, 30), clock(8, 0)],
        answer: 1,
        explanation: "Dan says that the film doesn't start until half past seven. It's quarter past seven now, and the film was at eight last week.",
        script: [
          ["G", "Zoe", "Hurry up, Dan! It's already quarter past seven."],
          ["B", "Dan", "Don't worry. The film doesn't start until half past."],
          ["G", "Zoe", "Are you sure? I thought it was at eight."],
          ["B", "Dan", "That was last week. Look at the tickets."]
        ]
      },
      {
        id: "a2_l_p1_e1_q2",
        question: "What will Lucy take to the party?",
        images: [icon("🎂"), icon("🍕"), icon("🧃")],
        answer: 2,
        explanation: "Ben's mum is making a cake and his dad is buying pizzas. Lucy will take some orange juice.",
        script: [
          ["F", "Mum", "Are you going to make a cake for Ben's party, Lucy?"],
          ["G", "Lucy", "No, his mum is making one."],
          ["F", "Mum", "What about some pizza, then?"],
          ["G", "Lucy", "His dad is buying pizzas for everyone. But nobody is bringing any drinks, so I said I'd take some orange juice."]
        ]
      },
      {
        id: "a2_l_p1_e1_q3",
        question: "What did Max buy?",
        images: [icon("👕"), icon("👟"), icon("🎒")],
        answer: 0,
        explanation: "The shop didn't have trainers in his size and the bags were too expensive, so he bought a T-shirt.",
        script: [
          ["G", "Anna", "Did you get those new trainers you wanted, Max?"],
          ["B", "Max", "They didn't have my size. And the school bags were too expensive."],
          ["G", "Anna", "So did you come home with nothing?"],
          ["B", "Max", "No, I got this T-shirt. It was only six pounds!"]
        ]
      },
      {
        id: "a2_l_p1_e1_q4",
        question: "How will they get to the museum?",
        images: [icon("🚌"), icon("🚲"), icon("🚶")],
        answer: 2,
        explanation: "There aren't any buses and the woman's bike is broken, so they are going to walk.",
        script: [
          ["M", "Man", "Shall we take the bus to the museum?"],
          ["F", "Woman", "There aren't any buses today because there's a race in the city centre."],
          ["M", "Man", "We could ride our bikes, then."],
          ["F", "Woman", "Mine is broken. But it's only twenty minutes on foot, so let's walk. It's a lovely day."]
        ]
      },
      {
        id: "a2_l_p1_e1_q5",
        question: "What is the weather like now?",
        images: [icon("☀️"), icon("🌧️"), icon("❄️")],
        answer: 1,
        explanation: "It snowed on Monday and it will be sunny tomorrow, but it's raining at the moment.",
        script: [
          ["M", "Dad", "Hello, Sophie. How's your holiday in the mountains?"],
          ["G", "Sophie", "Great, Dad! It snowed on Monday and we went skiing."],
          ["M", "Dad", "Lovely! Is it still snowing?"],
          ["G", "Sophie", "No, it's raining at the moment, so we're in the hotel. But they say it'll be sunny tomorrow."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 2",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: `${AUDIO}/p1_2.mp3`,
    questions: [
      {
        id: "a2_l_p1_e2_q1",
        question: "How much does the jacket cost today?",
        images: [price("£15"), price("£25"), price("£35")],
        answer: 1,
        explanation: "The label says £35, but it is £10 cheaper today, so it costs £25. The man has got £15 with him.",
        script: [
          ["M", "Man", "Excuse me, how much is this jacket? The label says thirty-five pounds."],
          ["F", "Assistant", "All the jackets are ten pounds cheaper today, so it's twenty-five pounds."],
          ["M", "Man", "Oh, good! I've only got fifteen pounds with me. Can I pay by card?"],
          ["F", "Assistant", "Yes, of course."]
        ]
      },
      {
        id: "a2_l_p1_e2_q2",
        question: "Where is the girl's phone?",
        images: [iconOn("📱", "🎒"), iconOn("📱", "🛋️"), iconOn("📱", "🛏️")],
        answer: 2,
        explanation: "It isn't in her bag or on the sofa. She finds it on the bed in her room.",
        script: [
          ["G", "Girl", "Dad, have you seen my phone? It isn't in my bag."],
          ["M", "Dad", "You were on the sofa with it last night."],
          ["G", "Girl", "I've already looked there."],
          ["M", "Dad", "Well, I can hear it ringing upstairs. I think it's in your room."],
          ["G", "Girl", "Oh yes! Here it is, on the bed."]
        ]
      },
      {
        id: "a2_l_p1_e2_q3",
        question: "Which girl is Tom's sister?",
        images: [
          someone({ hair: "#2f2118", shirt: "#16a34a", glasses: true }),
          someone({ hair: "#2f2118", shirt: "#16a34a", long: true }),
          someone({ hair: "#eab308", shirt: "#16a34a", glasses: true })
        ],
        answer: 0,
        explanation: "Tom's sister has short, dark hair and she is wearing glasses. The girl with long hair is his cousin.",
        script: [
          ["G", "Girl", "Is that your sister over there, Tom? The girl with long, dark hair?"],
          ["B", "Tom", "No, that's my cousin. My sister's hair is dark too, but it's short now. She cut it last week."],
          ["G", "Girl", "Oh, I can see her. Is she wearing glasses?"],
          ["B", "Tom", "Yes, that's her."]
        ]
      },
      {
        id: "a2_l_p1_e2_q4",
        question: "What will they have for dinner?",
        images: [icon("🍝"), icon("🍔"), icon("🍗")],
        answer: 0,
        explanation: "The boy had a burger for lunch and his mum forgot to buy chicken, so she will make pasta.",
        script: [
          ["B", "Boy", "What's for dinner, Mum? Can we have burgers?"],
          ["F", "Mum", "You had a burger for lunch! I wanted to cook some chicken, but I forgot to buy it."],
          ["B", "Boy", "So what is there?"],
          ["F", "Mum", "Well, we've got some tomatoes and cheese, so I'll make pasta."]
        ]
      },
      {
        id: "a2_l_p1_e2_q5",
        question: "When is the school trip?",
        images: [calendar("MAY", "12"), calendar("MAY", "20"), calendar("MAY", "22")],
        answer: 1,
        explanation: "The farm is closed on 12 May, so the new date is 20 May. The exams start on 22 May.",
        script: [
          ["W", "Teacher", "Listen, everyone. Our trip to the farm was on the twelfth of May, but the farm is closed that day. The new date is the twentieth of May. Please bring the money before then. And remember, your exams start on the twenty-second of May, so don't forget to study!"]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 3",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: `${AUDIO}/p1_3.mp3`,
    questions: [
      {
        id: "a2_l_p1_e3_q1",
        question: "What did Tom do at the weekend?",
        images: [icon("🎣"), icon("⛺"), icon("🏊")],
        answer: 1,
        explanation: "His grandfather was ill, so they didn't go fishing. Tom went camping, but the water was too cold for swimming.",
        script: [
          ["F", "Woman", "Did you go fishing with your grandfather at the weekend, Tom?"],
          ["B", "Tom", "No, he was ill, so I went camping with my friend's family."],
          ["F", "Woman", "How nice! Did you swim in the lake?"],
          ["B", "Tom", "No, the water was too cold!"]
        ]
      },
      {
        id: "a2_l_p1_e3_q2",
        question: "What is Peter's job now?",
        images: [icon("👨‍🍳"), icon("👨‍🏫"), icon("👨‍🌾")],
        answer: 2,
        explanation: "Peter was a teacher and then a cook in a hotel. Now he has a farm.",
        script: [
          ["F", "Woman", "Hello, Peter! Are you still teaching at the school?"],
          ["M", "Peter", "No, I left two years ago. I worked as a cook in a hotel for a while, but I didn't like working at night."],
          ["F", "Woman", "So what are you doing now?"],
          ["M", "Peter", "I've got a small farm. I grow vegetables and sell them to restaurants."]
        ]
      },
      {
        id: "a2_l_p1_e3_q3",
        question: "What time does the next train to Brighton leave?",
        images: [digital("10:05"), digital("10:15"), digital("10:50")],
        answer: 2,
        explanation: "The 10:15 train isn't running today, so the next train to Brighton is at 10:50. The train at 10:05 goes to Dover.",
        script: [
          ["W", "Announcement", "This is an announcement for passengers travelling to Brighton. We are sorry, but the ten fifteen train is not running today. The next train to Brighton leaves at ten fifty from platform two. Passengers for Dover, your train is now at platform five. It leaves at five past ten."]
        ]
      },
      {
        id: "a2_l_p1_e3_q4",
        question: "Which animals did Amy like best?",
        images: [icon("🐘"), icon("🦁"), icon("🐒")],
        answer: 0,
        explanation: "The monkeys were noisy and the lions were asleep. Her favourites were the elephants.",
        script: [
          ["M", "Grandpa", "Did you enjoy the zoo, Amy? I'm sure you loved the monkeys."],
          ["G", "Amy", "They were funny, but they were very noisy. And the lions were asleep, so that was a bit boring."],
          ["M", "Grandpa", "What was your favourite, then?"],
          ["G", "Amy", "The elephants! There was a baby one, and it was playing in the water."]
        ]
      },
      {
        id: "a2_l_p1_e3_q5",
        question: "What will the man buy?",
        images: [icon("🥚"), icon("🥛"), icon("🧀")],
        answer: 0,
        explanation: "They have milk and enough cheese. The woman only needs eggs for a cake.",
        script: [
          ["M", "Man", "I'm going to the shop. Do we need any milk?"],
          ["F", "Woman", "No, I bought some yesterday. But could you get some eggs? I want to make a cake."],
          ["M", "Man", "OK. And cheese? There isn't much left."],
          ["F", "Woman", "There's enough for today. Just the eggs, please."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 4",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: `${AUDIO}/p1_4.mp3`,
    questions: [
      {
        id: "a2_l_p1_e4_q1",
        question: "What sport will Leo do at the camp this summer?",
        images: [icon("🎾"), icon("⛵"), icon("🧗")],
        answer: 1,
        explanation: "He played tennis last year and he is too young for climbing, so he has chosen sailing.",
        script: [
          ["G", "Girl", "Are you going to the sports camp this summer, Leo?"],
          ["B", "Leo", "Yes! Last year I played tennis there every day."],
          ["G", "Girl", "Are you going to do that again?"],
          ["B", "Leo", "No, I want to try something new. I'd like to go climbing, but you have to be fourteen. So I've chosen sailing."]
        ]
      },
      {
        id: "a2_l_p1_e4_q2",
        question: "What will they give Grandma for her birthday?",
        images: [icon("📖"), icon("💐"), icon("🧣")],
        answer: 2,
        explanation: "They gave her flowers last year and it is difficult for her to read, so they will buy a scarf.",
        script: [
          ["F", "Mum", "What shall we get Grandma for her birthday? Flowers?"],
          ["B", "Boy", "We gave her flowers last year. How about a book?"],
          ["F", "Mum", "It's difficult for her to read now. Her house is always cold, so let's buy her a nice, warm scarf."],
          ["B", "Boy", "Good idea! A red one."]
        ]
      },
      {
        id: "a2_l_p1_e4_q3",
        question: "Where will they meet?",
        images: [building("LIBRARY", "#1d4ed8"), building("CAFÉ", "#b45309"), building("STATION", "#15803d")],
        answer: 2,
        explanation: "The café is always full and the library is too far for the girl, so Jack will go to the station.",
        script: [
          ["G", "Girl", "Shall we meet at the café before the concert, Jack?"],
          ["B", "Jack", "It's always full on Saturdays. I'll be in the library until five, so you could come there."],
          ["G", "Girl", "That's too far for me. My train arrives at quarter past five. Can you come to the station?"],
          ["B", "Jack", "OK, I'll see you there."]
        ]
      },
      {
        id: "a2_l_p1_e4_q4",
        question: "How much is a student ticket today?",
        images: [price("£6"), price("£8"), price("£12")],
        answer: 0,
        explanation: "Adults pay £12 and students usually pay £8, but on Wednesdays student tickets are only £6.",
        script: [
          ["M", "Man", "Two tickets for the museum, please. One adult and one student."],
          ["F", "Assistant", "The adult ticket is twelve pounds. Students usually pay eight pounds, but it's Wednesday, so student tickets are only six pounds today."],
          ["M", "Man", "That's great! Here you are."]
        ]
      },
      {
        id: "a2_l_p1_e4_q5",
        question: "What can't Ella find?",
        images: [icon("🧤"), icon("🧢"), icon("🔑")],
        answer: 0,
        explanation: "Her keys are in her pocket and her cap is on the chair. She can't find her gloves.",
        script: [
          ["M", "Dad", "Are you ready to go, Ella? Have you got your keys?"],
          ["G", "Ella", "Yes, they're in my pocket. But I can't find my gloves."],
          ["M", "Dad", "Aren't they on the chair, under your cap?"],
          ["G", "Ella", "No, those are Mum's. Mine are blue."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 5",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: `${AUDIO}/p1_5.mp3`,
    questions: [
      {
        id: "a2_l_p1_e5_q1",
        question: "Which is David's house?",
        images: [house({ floors: 1, trees: 1 }), house({ floors: 2, trees: 1 }), house({ floors: 2, trees: 0 })],
        answer: 1,
        explanation: "David's house has got two floors and there is a big tree next to it.",
        script: [
          ["F", "Woman", "Which one is your house, David? Is it the one with only one floor?"],
          ["M", "David", "No, ours has got two floors."],
          ["F", "Woman", "Oh, the one without any trees?"],
          ["M", "David", "No, there's a big tree next to it. My daughter loves climbing it!"]
        ]
      },
      {
        id: "a2_l_p1_e5_q2",
        question: "What will Nina drink?",
        images: [icon("🥛"), icon("🍵"), icon("🧃")],
        answer: 0,
        explanation: "She doesn't want tea because it's hot, and there isn't any juice. She will have cold milk.",
        script: [
          ["M", "Dad", "What would you like with your breakfast, Nina? Some tea?"],
          ["G", "Nina", "No, thanks. It's too hot today. Is there any orange juice?"],
          ["M", "Dad", "Sorry, your brother drank it all. There's some cold milk in the fridge."],
          ["G", "Nina", "That's fine. I'll have that."]
        ]
      },
      {
        id: "a2_l_p1_e5_q3",
        question: "What is Sam learning to play now?",
        images: [icon("🎸"), icon("🥁"), icon("🎹")],
        answer: 2,
        explanation: "He stopped playing the guitar and the flat is too small for drums. He is learning the piano.",
        script: [
          ["F", "Woman", "I can hear music! Is that Sam playing his guitar?"],
          ["M", "Man", "No, he stopped playing the guitar last year. He wanted to learn the drums, but our flat is too small."],
          ["F", "Woman", "So what's that?"],
          ["M", "Man", "He's learning the piano. His teacher is with him at the moment."]
        ]
      },
      {
        id: "a2_l_p1_e5_q4",
        question: "Which day is Kate's party?",
        images: [calendar("JUNE", "FRI", 42), calendar("JUNE", "SAT", 42), calendar("JUNE", "SUN", 42)],
        answer: 1,
        explanation: "Her birthday is on Friday and she is visiting her grandparents on Sunday. The party is on Saturday.",
        script: [
          ["G", "Kate", "Hi, Ben. It's Kate. My birthday is on Friday, but I've got a dance class that evening, so I'm having my party on Saturday, at my house. Please don't bring any food. I can't have it on Sunday because I'm going to see my grandparents. I hope you can come. Call me!"]
        ]
      },
      {
        id: "a2_l_p1_e5_q5",
        question: "What did the woman leave on the bus?",
        images: [icon("👛"), icon("👓"), icon("📷")],
        answer: 2,
        explanation: "The man has found a purse and some glasses, but the woman is looking for her camera.",
        script: [
          ["M", "Man", "Good morning. Can I help you?"],
          ["F", "Woman", "Yes, I left something on the number nine bus yesterday."],
          ["M", "Man", "We've got a purse and some glasses from that bus. Is one of them yours?"],
          ["F", "Woman", "No, I'm looking for a small, black camera. All my holiday photos are on it!"]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 6",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: "js/data/A2/listening/audio/p1_6.mp3",
    questions: [
      {
        id: "a2_l_p1_e6_q1",
        question: "What did the girl eat for breakfast?",
        images: [icon('🍞'), icon('🥣'), icon('🍌')],
        answer: 2,
        explanation: "There was no bread and no milk, so she just had a banana.",
        script: [
          ["M", "Dad", "Did you have some toast this morning, Anna?"],
          ["G", "Anna", "There wasn't any bread, Dad. I looked in the kitchen."],
          ["M", "Dad", "What about cereal?"],
          ["G", "Anna", "There was no milk for the cereal, so I just had a banana. I'm still hungry!"]
        ]
      },
      {
        id: "a2_l_p1_e6_q2",
        question: "How will they travel to the beach?",
        images: [icon('🚗'), icon('🚆'), icon('🚌')],
        answer: 1,
        explanation: "It is difficult to park and the bus takes two hours, so they will get the train.",
        script: [
          ["F", "Woman", "Shall we drive to the beach tomorrow?"],
          ["M", "Man", "It's always impossible to park there in August. What about the bus?"],
          ["F", "Woman", "The bus takes two hours. Let's get the train. It's faster and we can read."],
          ["M", "Man", "Good idea."]
        ]
      },
      {
        id: "a2_l_p1_e6_q3",
        question: "What time does the swimming lesson start?",
        images: [clock(4,0), clock(5,0), clock(4,30)],
        answer: 2,
        explanation: "It was at four last term, but now it starts at half past four.",
        script: [
          ["G", "Girl", "Mum, is my swimming lesson at four today?"],
          ["W", "Mum", "It was at four last term. Now it starts at half past four."],
          ["G", "Girl", "And when does it finish?"],
          ["W", "Mum", "I'll come and get you at a quarter past five."]
        ]
      },
      {
        id: "a2_l_p1_e6_q4",
        question: "Which is Mr Brown?",
        images: [
          someone({glasses:true,hair:'#5b3a1e',shirt:'#16a34a'}),
          someone({hair:'#5b3a1e',shirt:'#16a34a'}),
          someone({glasses:true,hair:'#5b3a1e',long:true,shirt:'#16a34a'})
        ],
        answer: 0,
        explanation: "Mr Brown has short hair and wears glasses.",
        script: [
          ["B", "Boy", "Excuse me, I'm looking for Mr Brown. Is he the man with long hair?"],
          ["F", "Woman", "No, Mr Brown's hair is short."],
          ["B", "Boy", "Does he wear glasses?"],
          ["F", "Woman", "Yes, he does. And he always wears a green shirt."]
        ]
      },
      {
        id: "a2_l_p1_e6_q5",
        question: "What will they buy for the party?",
        images: [icon('🎈'), icon('🍿'), icon('🌹')],
        answer: 0,
        explanation: "They already have popcorn and the flowers are too expensive, so they will buy balloons.",
        script: [
          ["G", "Girl", "What do we still need for the party? My mum has already bought popcorn."],
          ["B", "Boy", "Perhaps we could get some flowers for the table?"],
          ["G", "Girl", "They're too expensive. Let's buy some balloons."],
          ["B", "Boy", "OK. We can put them near the door."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 7",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: "js/data/A2/listening/audio/p1_7.mp3",
    questions: [
      {
        id: "a2_l_p1_e7_q1",
        question: "What is the boy's homework about?",
        images: [icon('🐝'), icon('🐟'), icon('🐦')],
        answer: 0,
        explanation: "Birds are for Lily and fish are for Tom. Harry's homework is about bees.",
        script: [
          ["W", "Teacher", "Have you finished your homework about birds, Harry?"],
          ["B", "Harry", "My homework isn't about birds, Miss. That's Lily's homework. Mine is about bees."],
          ["W", "Teacher", "Oh yes, of course. And who is writing about fish?"],
          ["B", "Harry", "I think that's Tom."]
        ]
      },
      {
        id: "a2_l_p1_e7_q2",
        question: "How much are the trainers?",
        images: [price("£14"), price("£50"), price("£40")],
        answer: 2,
        explanation: "The black ones are £50, and the white ones, which he buys, are ten pounds less.",
        script: [
          ["B", "Boy", "Excuse me. Are these trainers fifty pounds?"],
          ["F", "Assistant", "The black ones are fifty. The white ones are ten pounds less."],
          ["B", "Boy", "So the white ones are forty pounds?"],
          ["F", "Assistant", "That's right."],
          ["B", "Boy", "Great. I'll take the white ones, please."]
        ]
      },
      {
        id: "a2_l_p1_e7_q3",
        question: "Where is the cat?",
        images: [iconOn("🐈","🛏️"), iconOn("🐈","🌳"), iconOn("🐈","🚗")],
        answer: 1,
        explanation: "She isn't on the bed or on the car. The woman can hear her in the tree.",
        script: [
          ["F", "Woman", "Have you seen the cat? She isn't on my bed."],
          ["M", "Man", "She was on the car this morning."],
          ["F", "Woman", "I've just looked there. Oh, wait! I can hear her. Look, she's in the tree!"],
          ["M", "Man", "Not again! I'll get the ladder."]
        ]
      },
      {
        id: "a2_l_p1_e7_q4",
        question: "What did Jack break?",
        images: [icon('🪞'), icon('🏺'), icon('🪑')],
        answer: 2,
        explanation: "He was standing on a chair, and it broke. The mirror and the vase are fine.",
        script: [
          ["W", "Mum", "What was that noise, Jack? Did you break the mirror?"],
          ["B", "Jack", "No, Mum, the mirror's fine. I was standing on a chair, and it broke."],
          ["W", "Mum", "Are you all right?"],
          ["B", "Jack", "Yes, and I didn't hit your vase. It's still on the table."]
        ]
      },
      {
        id: "a2_l_p1_e7_q5",
        question: "When is the football match?",
        images: [calendar("OCT","SUN",42), calendar("OCT","SAT",42), calendar("OCT","WED",42)],
        answer: 0,
        explanation: "They usually play on Saturdays, but this week the match is on Sunday.",
        script: [
          ["B", "Boy", "Are you coming to the match on Saturday?"],
          ["G", "Girl", "I thought it was on Sunday."],
          ["B", "Boy", "Oh, you're right! They changed it. We usually play on Saturdays, but this week it's on Sunday."],
          ["G", "Girl", "OK. And I'll see you at practice on Wednesday."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 8",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: "js/data/A2/listening/audio/p1_8.mp3",
    questions: [
      {
        id: "a2_l_p1_e8_q1",
        question: "What will the girl wear to the wedding?",
        images: [icon('👖'), icon('👗'), icon('👚')],
        answer: 1,
        explanation: "It is going to be hot, so she will wear her dress.",
        script: [
          ["F", "Mum", "Are you going to wear your new trousers to the wedding, Molly?"],
          ["G", "Molly", "I wanted to, Mum, but it's going to be very hot. I'll wear my yellow dress."],
          ["F", "Mum", "You could wear your pink blouse."],
          ["G", "Molly", "I don't like that one. The dress is better."]
        ]
      },
      {
        id: "a2_l_p1_e8_q2",
        question: "What is the man's job?",
        images: [icon('👨‍✈️'), icon('👨‍🚒'), icon('👨‍⚕️')],
        answer: 0,
        explanation: "His brother is the doctor. He is a pilot.",
        script: [
          ["F", "Woman", "You must be tired. Do you work at the hospital?"],
          ["M", "Man", "No, my brother is the doctor. I'm a pilot. I got home from Japan last night."],
          ["F", "Woman", "How interesting! My son wants to be a firefighter."],
          ["M", "Man", "That's a great job too."]
        ]
      },
      {
        id: "a2_l_p1_e8_q3",
        question: "What did they see at the zoo?",
        images: [icon('🐻'), icon('🦒'), icon('🐧')],
        answer: 2,
        explanation: "The bears were inside and there are no giraffes. They saw the penguins.",
        script: [
          ["M", "Dad", "How was the zoo, Ben? Did you see the bears?"],
          ["B", "Ben", "They were sleeping inside, so we couldn't see them. And there aren't any giraffes at that zoo."],
          ["M", "Dad", "So what did you see?"],
          ["B", "Ben", "The penguins! It was their lunch time, and we watched them eat."]
        ]
      },
      {
        id: "a2_l_p1_e8_q4",
        question: "Which bus goes to the hospital?",
        images: [digital("16"), digital("60"), digital("6")],
        answer: 0,
        explanation: "The number six goes to the station. She needs the sixteen.",
        script: [
          ["W", "Woman", "Excuse me, does the number six go to the hospital?"],
          ["M", "Man", "No, the six goes to the station. You need the sixteen."],
          ["W", "Woman", "Did you say sixty?"],
          ["M", "Man", "No, sixteen. One, six. Look, it's coming now."],
          ["W", "Woman", "Thank you!"]
        ]
      },
      {
        id: "a2_l_p1_e8_q5",
        question: "What does Sofia want to do this evening?",
        images: [icon('🎳'), icon('📺'), icon('🎨')],
        answer: 2,
        explanation: "She wants to finish the picture that she is painting.",
        script: [
          ["B", "Boy", "Do you want to go bowling tonight, Sofia?"],
          ["G", "Sofia", "Sorry, I'm really tired."],
          ["B", "Boy", "We could watch TV at my house."],
          ["G", "Sofia", "Thanks, but I want to finish the picture that I'm painting. It's for my art class tomorrow."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 9",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: "js/data/A2/listening/audio/p1_9.mp3",
    questions: [
      {
        id: "a2_l_p1_e9_q1",
        question: "What did the boy forget?",
        images: [icon('🎒'), icon('☂️'), icon('👟')],
        answer: 0,
        explanation: "He has his umbrella and his trainers, but he left his school bag at his grandma's.",
        script: [
          ["F", "Mum", "Have you got everything for school, Dan? It's raining, so take your umbrella."],
          ["B", "Dan", "It's here. And I've got my trainers for sport in this bag."],
          ["F", "Mum", "But where's your school bag?"],
          ["B", "Dan", "Oh no! I left it at Grandma's house!"]
        ]
      },
      {
        id: "a2_l_p1_e9_q2",
        question: "What will they eat at the café?",
        images: [icon('🍦'), icon('🍰'), icon('🥪')],
        answer: 1,
        explanation: "It is too cold for ice cream and she had a sandwich for lunch. They will both have cake.",
        script: [
          ["G", "Girl", "I'd like an ice cream, please."],
          ["M", "Dad", "In this weather? It's too cold. Have a sandwich."],
          ["G", "Girl", "I had a sandwich for lunch. Can we have some chocolate cake?"],
          ["M", "Dad", "All right. Let's both have some."]
        ]
      },
      {
        id: "a2_l_p1_e9_q3",
        question: "Where did the family stay on holiday?",
        images: [icon('🏨'), icon('⛺'), icon('🚢')],
        answer: 1,
        explanation: "The hotel was full and the ship cost too much, so they took a tent.",
        script: [
          ["B", "Boy", "Did you stay in the same hotel this year, Kim?"],
          ["G", "Kim", "No, it was full. My dad wanted to go on a ship, but it cost too much."],
          ["B", "Boy", "So what did you do?"],
          ["G", "Kim", "We took a tent! It was the best holiday ever."]
        ]
      },
      {
        id: "a2_l_p1_e9_q4",
        question: "What time will the woman arrive?",
        images: [clock(9,0), clock(8,45), clock(9,15)],
        answer: 2,
        explanation: "She should be there at nine, but the train is fifteen minutes late, so she will arrive at 9.15.",
        script: [
          ["W", "Woman", "Hi, Paul. I'm sorry, my train is late."],
          ["M", "Paul", "No problem. Will you be here at nine?"],
          ["W", "Woman", "I should be there at nine, but the train left fifteen minutes late."],
          ["M", "Paul", "So, a quarter past nine. That's fine. I'll wait in the car."]
        ]
      },
      {
        id: "a2_l_p1_e9_q5",
        question: "Which present did Tim like best?",
        images: [icon('🚲'), icon('⌚'), icon('🎮')],
        answer: 0,
        explanation: "He got a game and a watch, but the best present was his grandpa's old bike.",
        script: [
          ["F", "Aunt", "Did you get some nice presents, Tim?"],
          ["B", "Tim", "Yes! My sister gave me a video game, and Mum and Dad gave me a watch."],
          ["F", "Aunt", "And what about Grandpa?"],
          ["B", "Tim", "He gave me his old bike. He painted it red for me! That was the best one."]
        ]
      }
    ]
  },
  {
    title: "Short conversations – Set 10",
    text_preview: "Listen to five short conversations and choose the correct picture",
    audio: "js/data/A2/listening/audio/p1_10.mp3",
    questions: [
      {
        id: "a2_l_p1_e10_q1",
        question: "What is wrong with the kitchen?",
        images: [icon('🚪'), icon('💡'), icon('🪟')],
        answer: 2,
        explanation: "The light is fine. She can't close the window.",
        script: [
          ["M", "Man", "Is there a problem with the light in the kitchen?"],
          ["F", "Woman", "No, the light is fine now. It's the window. I can't close it."],
          ["M", "Man", "Is that why it's so cold in here?"],
          ["F", "Woman", "Yes. So please keep the door closed tonight."]
        ]
      },
      {
        id: "a2_l_p1_e10_q2",
        question: "What does the girl want to be?",
        images: [icon('👩‍🏫'), icon('👩‍🌾'), icon('👩‍🔬')],
        answer: 0,
        explanation: "She loves science, but she wants to teach it in a school.",
        script: [
          ["M", "Man", "Your mum's a scientist, isn't she, Eva? Do you want to be one too?"],
          ["G", "Eva", "I love science, but I'd like to teach it. I want to work in a school."],
          ["M", "Man", "And what about your sister?"],
          ["G", "Eva", "She wants to live on a farm with lots of animals!"]
        ]
      },
      {
        id: "a2_l_p1_e10_q3",
        question: "What will the weather be like on Saturday?",
        images: [icon('☀️'), icon('🌬️'), icon('🌧️')],
        answer: 1,
        explanation: "It will rain on Friday and be sunny on Sunday. Saturday will be windy.",
        script: [
          ["F", "Woman", "And now the weather for the weekend. It will rain all day on Friday, so take an umbrella. On Saturday the rain will stop, but it will be very windy. Sunday will be the best day, with lots of sunshine."]
        ]
      },
      {
        id: "a2_l_p1_e10_q4",
        question: "What did the boy do last night?",
        images: [icon('🎬'), icon('♟️'), icon('🏀')],
        answer: 1,
        explanation: "There were no cinema tickets and it was too late for basketball, so he played chess.",
        script: [
          ["G", "Girl", "Did you go to the cinema last night, Will?"],
          ["B", "Will", "I wanted to, but there were no tickets."],
          ["G", "Girl", "So did you play basketball?"],
          ["B", "Will", "No, it was too late. I stayed at home and played chess with my dad. I won!"]
        ]
      },
      {
        id: "a2_l_p1_e10_q5",
        question: "How many people are coming to dinner?",
        images: [digital("8"), digital("6"), digital("10")],
        answer: 0,
        explanation: "She says six, but his parents are coming too, so that is eight.",
        script: [
          ["W", "Woman", "We need six plates for dinner tonight."],
          ["M", "Man", "Six? What about my parents? They're coming too."],
          ["W", "Woman", "Oh yes! So that's eight. Do we have ten chairs?"],
          ["M", "Man", "Yes, we do. We only need eight."]
        ]
      }
    ]
  }
];

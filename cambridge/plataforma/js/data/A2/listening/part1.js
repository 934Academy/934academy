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
  }
];

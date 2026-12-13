// A2 Key · Listening Part 4 (preguntas 16-20): cinco grabaciones cortas con tres opciones cada una.

const AUDIO = 'js/data/A2/listening/audio';

export const EXERCISES_A2_LISTENING_P4 = [
  {
    title: "Five short recordings – Set 1",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: `${AUDIO}/p4_1.mp3`,
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e1_q16",
        context: "You will hear two friends talking about a film.",
        question: "What did the girl think of it?",
        options: ["It was too long.", "It was very funny.", "It was sad."],
        answer: 0,
        explanation: "She says that it was good at the beginning, but three hours is too long for a film.",
        script: [
          ["B", "Boy", "Did you enjoy the film last night? My brother said it was really funny."],
          ["G", "Girl", "Funny? I didn't laugh once! It was good at the beginning, but after two hours I just wanted to go home. Nobody needs three hours to tell a story like that!"]
        ]
      },
      {
        id: "a2_l_p4_e1_q17",
        context: "You will hear a teacher talking to her class.",
        question: "What does she want the students to do?",
        options: ["work in groups", "finish an exercise at home", "open the windows"],
        answer: 1,
        explanation: "There isn't enough time, so she asks them to finish the last exercise at home.",
        script: [
          ["W", "Teacher", "OK, everyone, stop writing, please. I know some of you haven't finished the last exercise, but it's nearly time for lunch. Please do it at home tonight, and tomorrow we'll look at the answers together, in groups. And Daniel, can you close the windows before you go?"]
        ]
      },
      {
        id: "a2_l_p4_e1_q18",
        context: "You will hear a man leaving a message for his wife.",
        question: "Why is he calling?",
        options: ["He has lost his keys.", "He will be late.", "He needs some information."],
        answer: 2,
        explanation: "He is at the shop and he needs to know what size their son's shoes are.",
        script: [
          ["M", "Man", "Hi, it's me. I'm in the shoe shop, and they've got some great football boots for Tim. The problem is, I can't remember what size he is. Is it thirty-eight or thirty-nine? Call me back soon, please. The shop closes in twenty minutes, and then I'm coming straight home."]
        ]
      },
      {
        id: "a2_l_p4_e1_q19",
        context: "You will hear two friends talking about the weekend.",
        question: "What are they going to do on Saturday?",
        options: ["visit a museum", "go for a bike ride", "watch a football match"],
        answer: 1,
        explanation: "The boy suggests a bike ride because the weather will be good, and the girl agrees.",
        script: [
          ["G", "Girl", "Shall we go to the new museum on Saturday?"],
          ["B", "Boy", "It's going to be warm and sunny, so I don't want to be inside. How about a bike ride by the river?"],
          ["G", "Girl", "OK, that sounds good. But I want to be back at five. There's a football match on TV that my dad wants me to watch with him."],
          ["B", "Boy", "No problem!"]
        ]
      },
      {
        id: "a2_l_p4_e1_q20",
        context: "You will hear a woman talking to a waiter.",
        question: "What is wrong with her meal?",
        options: ["It is cold.", "It isn't what she asked for.", "There isn't enough of it."],
        answer: 1,
        explanation: "She asked for chicken, but the waiter has brought her fish.",
        script: [
          ["F", "Woman", "Excuse me. I'm sorry, but I think there's a mistake."],
          ["M", "Waiter", "Oh dear. Is your food cold, madam?"],
          ["F", "Woman", "No, it's hot, and it looks very good. But this is fish, and I asked for chicken."],
          ["M", "Waiter", "I'm so sorry. I'll change it for you now."]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 2",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: `${AUDIO}/p4_2.mp3`,
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e2_q16",
        context: "You will hear a girl talking about her new bedroom.",
        question: "What does she like best about it?",
        options: ["the colour", "the size", "the view"],
        answer: 2,
        explanation: "The room is small and she doesn't like the colour, but she loves what she can see from the window.",
        script: [
          ["G", "Girl", "We moved house last week, so I've got a new bedroom. It's smaller than my old one, and the walls are brown. I'm going to paint them! But when I wake up in the morning, I can see the sea and all the boats from my bed. It's amazing! I don't want to live anywhere else."]
        ]
      },
      {
        id: "a2_l_p4_e2_q17",
        context: "You will hear two friends talking at a bus stop.",
        question: "Why is the boy worried?",
        options: ["He has got an exam.", "He has forgotten his homework.", "He has missed the bus."],
        answer: 0,
        explanation: "He has got a maths exam this morning and he didn't sleep well.",
        script: [
          ["G", "Girl", "You look tired, Nick. Don't worry, the bus will be here in a minute."],
          ["B", "Nick", "It isn't that. I've got a maths exam this morning, and I couldn't sleep last night."],
          ["G", "Girl", "But you're good at maths! You always help me with my homework."],
          ["B", "Nick", "I know, but this one is really important."]
        ]
      },
      {
        id: "a2_l_p4_e2_q18",
        context: "You will hear an announcement in a supermarket.",
        question: "What is cheaper today?",
        options: ["fruit", "bread", "cheese"],
        answer: 0,
        explanation: "All the fruit is half price today. The cheese offer starts tomorrow.",
        script: [
          ["W", "Announcement", "Good morning, customers! Today we've got some fantastic apples, bananas and oranges, and they're all half price. They're next to the bread, at the back of the shop. And if you like cheese, come back tomorrow, because we'll have some great offers for you then. Thank you for shopping with us."]
        ]
      },
      {
        id: "a2_l_p4_e2_q19",
        context: "You will hear a brother and sister talking about a present for their dad.",
        question: "What do they decide to buy?",
        options: ["a shirt", "a football ticket", "a book"],
        answer: 1,
        explanation: "He has got lots of shirts and he doesn't read much, so they decide to buy a ticket for a match.",
        script: [
          ["B", "Boy", "What shall we get Dad? He needs something to wear to work. A shirt?"],
          ["G", "Girl", "He's got hundreds of shirts! And we can't buy him a book, because he hasn't read the last one yet."],
          ["B", "Boy", "I know! Let's get him a ticket for the football next month."],
          ["G", "Girl", "Brilliant! He'll love that."]
        ]
      },
      {
        id: "a2_l_p4_e2_q20",
        context: "You will hear a woman talking about her job.",
        question: "Where does she work?",
        options: ["in a school", "in a hospital", "on a plane"],
        answer: 2,
        explanation: "She visits different countries, brings people drinks and asks them to sit down when there is bad weather, so she works on a plane.",
        script: [
          ["F", "Woman", "I love my job because every day is different. Yesterday I had breakfast in London and dinner in Athens! I bring people their drinks and help them with their bags. Sometimes small children are afraid, so I talk to them. And when the weather is bad, I have to ask everyone to sit down again."]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 3",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: `${AUDIO}/p4_3.mp3`,
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e3_q16",
        context: "You will hear a boy talking to his mum.",
        question: "What does he want to do?",
        options: ["have a party", "stay at a friend's house", "go to the cinema"],
        answer: 1,
        explanation: "He asks if he can sleep at Joe's house on Friday.",
        script: [
          ["B", "Boy", "Mum, what are we doing on Friday night?"],
          ["F", "Mum", "Nothing special. We could go to the cinema, if you want. Why?"],
          ["B", "Boy", "Well, Joe has got a new computer game, and he says I can sleep at his house. Is that OK?"],
          ["F", "Mum", "Yes, but only if you do your homework first."]
        ]
      },
      {
        id: "a2_l_p4_e3_q17",
        context: "You will hear a man talking on the radio about the weather.",
        question: "What will the weather be like this afternoon?",
        options: ["windy", "wet", "sunny"],
        answer: 2,
        explanation: "It's raining now, but the rain will stop before lunch and it will be sunny in the afternoon. The wind will come tonight.",
        script: [
          ["D", "Man", "Good morning! If you're going to work, don't forget your umbrella, because it's raining in most parts of the country. The good news is that the rain will stop before lunch, and we'll have lots of sun this afternoon. It'll be quite windy tonight, so close your windows before you go to bed."]
        ]
      },
      {
        id: "a2_l_p4_e3_q18",
        context: "You will hear two friends talking about a guitar lesson.",
        question: "How does the girl feel about her teacher?",
        options: ["She thinks he is kind.", "She thinks he is boring.", "She thinks he speaks too fast."],
        answer: 0,
        explanation: "She says that he never gets angry when she makes mistakes and that he waits for her.",
        script: [
          ["B", "Boy", "How was your first guitar lesson? My old teacher was so boring that I fell asleep!"],
          ["G", "Girl", "Really? Mine is lovely. I made a lot of mistakes, but he never got angry. He just smiled and waited for me to try again. My fingers hurt now, but I can't wait for the next lesson."]
        ]
      },
      {
        id: "a2_l_p4_e3_q19",
        context: "You will hear a woman talking to a man in a hotel.",
        question: "What is the problem with her room?",
        options: ["It is dirty.", "It is noisy.", "It is too hot."],
        answer: 1,
        explanation: "There is a disco under her window and she couldn't sleep.",
        script: [
          ["F", "Woman", "Good morning. I'm in room fifteen. I'd like to change my room, please."],
          ["M", "Man", "I'm sorry to hear that. Is it too hot? There's a machine to make it cooler."],
          ["F", "Woman", "No, it's a nice, clean room. But there's a disco under my window, and the music didn't stop until four!"],
          ["M", "Man", "I see. I can give you a room on the other side of the hotel."]
        ]
      },
      {
        id: "a2_l_p4_e3_q20",
        context: "You will hear a sports teacher talking to his team.",
        question: "What does he tell them to do before the match?",
        options: ["eat something", "run around the field", "drink some water"],
        answer: 2,
        explanation: "He tells them to drink some water now. They shouldn't eat or run before the match.",
        script: [
          ["M", "Teacher", "Right, team, the match starts in fifteen minutes. It's a very hot day, so go and drink some water now. Don't eat anything, or you'll feel ill when you run. You've already practised enough this morning, so sit down in the shade and rest until I call you. Good luck, everybody!"]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 4",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: `${AUDIO}/p4_4.mp3`,
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e4_q16",
        context: "You will hear two friends talking about a school subject.",
        question: "Why does the boy like geography?",
        options: ["It is easy.", "The teacher is good.", "He wants to travel."],
        answer: 2,
        explanation: "He says that he wants to visit all the countries they learn about.",
        script: [
          ["G", "Girl", "Why are you still reading that geography book? The lesson has finished."],
          ["B", "Boy", "I know, but I love it. When we learn about a country, I always think, one day I'm going to go there!"],
          ["G", "Girl", "I think it's really difficult."],
          ["B", "Boy", "It is. And Mr Green isn't the best teacher in the world. But I don't mind."]
        ]
      },
      {
        id: "a2_l_p4_e4_q17",
        context: "You will hear a girl leaving a message for her friend.",
        question: "What does she want her friend to do?",
        options: ["bring something to wear", "buy some food", "arrive earlier"],
        answer: 0,
        explanation: "They are going to paint her room, so she asks her friend to bring an old T-shirt.",
        script: [
          ["G", "Girl", "Hi, Emma, it's Kelly. Thanks for helping me to paint my room tomorrow. You don't need to bring any lunch, because my dad is going to make us some sandwiches. But can you bring an old T-shirt? I don't want you to get paint on your nice clothes! See you at ten o'clock, as we said. Bye!"]
        ]
      },
      {
        id: "a2_l_p4_e4_q18",
        context: "You will hear a man and a woman talking about a journey.",
        question: "How did the man travel to work today?",
        options: ["by car", "by train", "on foot"],
        answer: 1,
        explanation: "His car didn't start and it was too far to walk, so he took the train.",
        script: [
          ["F", "Woman", "Good morning, Steve. You're early today! Was the traffic good?"],
          ["M", "Steve", "I don't know! My car didn't start this morning, so I left it at home."],
          ["F", "Woman", "You didn't walk here, did you? It's eight kilometres!"],
          ["M", "Steve", "No, I took the train. It was fast, and I read my book. I think I'll do it every day!"]
        ]
      },
      {
        id: "a2_l_p4_e4_q19",
        context: "You will hear a guide talking to visitors in a castle.",
        question: "What can't the visitors do?",
        options: ["take photos", "go up the tower", "sit on the chairs"],
        answer: 2,
        explanation: "The chairs are five hundred years old, so nobody can sit on them.",
        script: [
          ["D", "Guide", "Welcome to the castle. This was the king's dining room. You can take as many photos as you like, but please don't sit on the chairs. They're five hundred years old! When we finish here, we'll go up the tower. There are two hundred stairs, but you'll get a wonderful view of the city from the top."]
        ]
      },
      {
        id: "a2_l_p4_e4_q20",
        context: "You will hear two friends talking about a concert.",
        question: "What was wrong with the concert?",
        options: ["They couldn't see well.", "It started very late.", "The tickets were expensive."],
        answer: 0,
        explanation: "There were very tall people in front of them, so they only saw the singer's hat.",
        script: [
          ["B", "Boy", "How was the concert on Saturday? It's great that you got cheap tickets!"],
          ["G", "Girl", "Yes, we were lucky. And the band sounded fantastic. It started at eight, like it said on the ticket. But there were some very tall people in front of us, so I only saw the singer's hat!"],
          ["B", "Boy", "Oh no! Next time, get there earlier."]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 5",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: `${AUDIO}/p4_5.mp3`,
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e5_q16",
        context: "You will hear a mother talking to her son.",
        question: "What does she want him to do?",
        options: ["tidy his room", "take the dog out", "wash the dishes"],
        answer: 1,
        explanation: "He has already tidied his room and his sister will wash the dishes. She wants him to take the dog out.",
        script: [
          ["F", "Mum", "Are you playing that game again, Luke? I need some help."],
          ["B", "Luke", "But I tidied my room this morning, Mum!"],
          ["F", "Mum", "I know, and it looks great. Your sister is going to wash the dishes, but the dog hasn't been out all day. Can you take him to the park, please?"],
          ["B", "Luke", "All right. Where's my coat?"]
        ]
      },
      {
        id: "a2_l_p4_e5_q17",
        context: "You will hear two friends in a clothes shop.",
        question: "Why doesn't the girl buy the dress?",
        options: ["It is the wrong colour.", "It is too big.", "It costs too much."],
        answer: 2,
        explanation: "She likes the colour and the size is right, but she only has thirty pounds and the dress is fifty.",
        script: [
          ["B", "Boy", "That dress looks great on you! And green is your favourite colour."],
          ["G", "Girl", "I love it, and it's the right size. But look at the price! It's fifty pounds, and I've only got thirty."],
          ["B", "Boy", "Why don't you wait? It may be cheaper next month."],
          ["G", "Girl", "You're right. Let's go."]
        ]
      },
      {
        id: "a2_l_p4_e5_q18",
        context: "You will hear a boy talking about a camping trip.",
        question: "What did he forget to take?",
        options: ["his jacket", "his torch", "his sleeping bag"],
        answer: 0,
        explanation: "He had his sleeping bag and his torch, but he left his jacket at home and he was cold.",
        script: [
          ["B", "Boy", "We went camping last weekend and it was great fun, but at night it was so cold! Everybody had a jacket, but mine was at home, on my bed. I had a warm sleeping bag, so I got into it and sat by the fire like that. My friends laughed at me all night! Then we took our torches and went to look at the lake."]
        ]
      },
      {
        id: "a2_l_p4_e5_q19",
        context: "You will hear a man phoning a dentist.",
        question: "When will he see the dentist?",
        options: ["on Tuesday", "on Wednesday", "on Friday"],
        answer: 1,
        explanation: "He works on Tuesday and his tooth hurts too much to wait until Friday, so he will go on Wednesday.",
        script: [
          ["W", "Receptionist", "Good morning, City Dentist. How can I help you?"],
          ["M", "Man", "Hello. My tooth hurts and I'd like to see the dentist, please."],
          ["W", "Receptionist", "She's free on Tuesday morning or on Friday afternoon."],
          ["M", "Man", "I'm working all day on Tuesday, and I can't wait until Friday. It really hurts!"],
          ["W", "Receptionist", "Let me see. Can you come on Wednesday, at nine?"],
          ["M", "Man", "Yes, that's perfect. Thank you."]
        ]
      },
      {
        id: "a2_l_p4_e5_q20",
        context: "You will hear a woman talking about a book.",
        question: "What kind of book is it?",
        options: ["a travel book", "a history book", "a detective story"],
        answer: 2,
        explanation: "Someone has stolen a painting and the reader has to find out who did it, so it is a detective story.",
        script: [
          ["F", "Woman", "You must read this book! It happens on a ship in 1920, when a group of rich people are travelling to New York. One night somebody steals a very expensive painting, and a young police officer has to find out who did it. I was sure it was the captain, but I was wrong! I read it in two days."]
        ]
      }
    ]
  }
];

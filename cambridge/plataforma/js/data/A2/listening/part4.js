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
  },
  {
    title: "Five short recordings – Set 6",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: "js/data/A2/listening/audio/p4_6.mp3",
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e6_q16",
        context: "You will hear a girl talking to her friend.",
        question: "What does the girl want to borrow?",
        options: ["a dictionary", "a laptop", "some headphones"],
        answer: 0,
        explanation: "She has a laptop. She left her dictionary at school and wants to use his.",
        script: [
          ["G", "Girl", "Hi, Alex. Are you using your laptop this afternoon?"],
          ["B", "Alex", "Yes, I'm doing my history project. Why? Do you need it?"],
          ["G", "Girl", "No, I've got mine. But I left my dictionary at school. Can I have yours for an hour?"],
          ["B", "Alex", "Sure. It's in my bag, next to the headphones."]
        ]
      },
      {
        id: "a2_l_p4_e6_q17",
        context: "You will hear a man talking about his weekend.",
        question: "What did he enjoy most?",
        options: ["playing a sport", "working in the house", "having a special meal"],
        answer: 2,
        explanation: "He painted and played tennis, but the wonderful thing was the dinner that his daughter cooked.",
        script: [
          ["M", "Man", "It was a busy weekend. On Saturday I painted the kitchen, which took all day. On Sunday morning I played tennis and lost, as usual. But then my daughter cooked dinner for the family for the first time. It was wonderful! I was so proud of her."]
        ]
      },
      {
        id: "a2_l_p4_e6_q18",
        context: "You will hear an announcement at a station.",
        question: "What should passengers for London do?",
        options: ["go to a different platform", "wait for a later train", "buy a new ticket"],
        answer: 0,
        explanation: "The train will leave from platform five, not two. It is on time.",
        script: [
          ["F", "Woman", "This is an announcement for passengers going to London. The ten fifteen train will not leave from platform two today. Please go to platform five. The train will leave on time. There is no café on this train, so if you want food or drink, please buy it before you get on."]
        ]
      },
      {
        id: "a2_l_p4_e6_q19",
        context: "You will hear two friends talking about a computer game.",
        question: "What does the boy say about the game?",
        options: ["It is hard to play.", "It doesn't last long.", "It is boring."],
        answer: 1,
        explanation: "He liked it, but it was too short: he finished it in one afternoon.",
        script: [
          ["G", "Girl", "Is that the new game, Ryan? Is it difficult?"],
          ["B", "Ryan", "Not at all. I finished it in one afternoon!"],
          ["G", "Girl", "So you didn't like it?"],
          ["B", "Ryan", "I did like it, but it was too short. And it cost forty pounds!"]
        ]
      },
      {
        id: "a2_l_p4_e6_q20",
        context: "You will hear a woman talking to a shop assistant.",
        question: "Why is she taking the shoes back?",
        options: ["They hurt her feet.", "There is something wrong with them.", "She doesn't like the colour."],
        answer: 1,
        explanation: "They are comfortable and she loves the colour, but one has a hole in it.",
        script: [
          ["W", "Woman", "Hello. I bought these shoes yesterday, and I'd like to change them."],
          ["M", "Assistant", "Are they the wrong size?"],
          ["W", "Woman", "No, they're very comfortable, and I love the colour. But look, there's a hole in this one."],
          ["M", "Assistant", "Oh dear! I'll get you another pair."]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 7",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: "js/data/A2/listening/audio/p4_7.mp3",
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e7_q16",
        context: "You will hear a boy leaving a message for his mum.",
        question: "Where is he going now?",
        options: ["to the library", "to the park", "to Finn's house"],
        answer: 0,
        explanation: "He is going to the library first. They will go to the park after that.",
        script: [
          ["B", "Boy", "Hi, Mum, it's me. I've finished school, but I'm not coming home yet. I need a book for my project, so I'm going to the library with Finn. After that we'll play football in the park for a bit. I'll be home at six. Bye!"]
        ]
      },
      {
        id: "a2_l_p4_e7_q17",
        context: "You will hear two people talking in a restaurant.",
        question: "What will the woman have to drink?",
        options: ["water", "orange juice", "apple juice"],
        answer: 0,
        explanation: "There is no orange juice and she doesn't like apple juice, so she will have water.",
        script: [
          ["M", "Waiter", "Would you like some wine with your meal?"],
          ["F", "Woman", "No, thank you. I'm driving. Do you have orange juice?"],
          ["M", "Waiter", "I'm sorry, we don't have any left. We've got apple juice."],
          ["F", "Woman", "I don't like apple juice. I'll just have some water, please."]
        ]
      },
      {
        id: "a2_l_p4_e7_q18",
        context: "You will hear a teacher talking about homework.",
        question: "What do the students have to do?",
        options: ["write about a story", "watch a film", "read part of a book"],
        answer: 2,
        explanation: "They don't have to write, and they shouldn't watch the film. They have to read chapter four.",
        script: [
          ["W", "Teacher", "OK, everyone. For homework, I don't want you to write anything this time. Read chapter four of the book and think about it. On Monday, you'll talk about it in groups. And please don't watch the film, because it's very different from the book!"]
        ]
      },
      {
        id: "a2_l_p4_e7_q19",
        context: "You will hear two friends talking about a holiday.",
        question: "How long was the girl's holiday?",
        options: ["ten days", "seven days", "fourteen days"],
        answer: 1,
        explanation: "They wanted to stay for ten days, but it was only a week.",
        script: [
          ["B", "Boy", "You look great! Were you on holiday for two weeks?"],
          ["G", "Girl", "I wish! We wanted to stay for ten days, but my dad had to go back to work, so it was only a week."],
          ["B", "Boy", "Well, a week in the sun is better than nothing!"]
        ]
      },
      {
        id: "a2_l_p4_e7_q20",
        context: "You will hear a man phoning a friend.",
        question: "Why can't he play tennis today?",
        options: ["He has hurt his arm.", "He has a problem with his car.", "He has to work."],
        answer: 1,
        explanation: "His arm is better and he finished work early, but his car won't start.",
        script: [
          ["M", "Man", "Hi, Rob. I'm really sorry, but I can't play tennis this afternoon."],
          ["D", "Rob", "Is your arm still bad?"],
          ["M", "Man", "No, that's better now, thanks. And I finished work early. But my car won't start, and there's no bus to the tennis club."],
          ["D", "Rob", "Don't worry. I'll come and get you!"]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 8",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: "js/data/A2/listening/audio/p4_8.mp3",
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e8_q16",
        context: "You will hear a girl talking about her brother.",
        question: "What is her brother like?",
        options: ["He is noisy.", "He is unkind.", "He is shy."],
        answer: 2,
        explanation: "He is very quiet when he meets new people, but he isn't unfriendly.",
        script: [
          ["G", "Girl", "My brother Jake starts at our school tomorrow. He's twelve. Everybody thinks he's like me, because I talk to everyone! But Jake is very quiet when he meets new people. He isn't unfriendly, he just needs time. Please say hello to him if you see him."]
        ]
      },
      {
        id: "a2_l_p4_e8_q17",
        context: "You will hear a man asking for information.",
        question: "Where is the bank?",
        options: ["opposite the school", "next to the post office", "behind the hospital"],
        answer: 0,
        explanation: "The one next to the post office closed. There is another one opposite the school.",
        script: [
          ["D", "Man", "Excuse me, is there a bank near here?"],
          ["F", "Woman", "Yes. There was one next to the post office, but it closed. There's another one opposite the school."],
          ["D", "Man", "Is that far?"],
          ["F", "Woman", "No, just walk past the hospital and you'll see it."]
        ]
      },
      {
        id: "a2_l_p4_e8_q18",
        context: "You will hear two friends talking about a film.",
        question: "What kind of film did they see?",
        options: ["a love story", "a science fiction film", "a comedy"],
        answer: 2,
        explanation: "The poster had a spaceship, but they laughed from beginning to end, so it was a comedy.",
        script: [
          ["G", "Girl", "Well, I didn't expect that! The poster had a spaceship on it."],
          ["B", "Boy", "I know! I thought it was going to be science fiction, but I laughed from beginning to end."],
          ["G", "Girl", "Me too. The bit with the dog was so funny!"],
          ["B", "Boy", "My sister thought it was a love story!"]
        ]
      },
      {
        id: "a2_l_p4_e8_q19",
        context: "You will hear a woman talking to her neighbour.",
        question: "What does she ask him to do?",
        options: ["take a parcel", "feed the cat", "drive her to the airport"],
        answer: 0,
        explanation: "Her sister will look after the cat. She wants him to take a parcel on Friday.",
        script: [
          ["F", "Woman", "Hi, Mr Cole. I'm going away for a few days tomorrow. My sister is going to look after the cat, but she can't come on Friday, and that's when a parcel is arriving. Could you take it for me, please?"],
          ["M", "Mr Cole", "Of course. Have a good trip!"]
        ]
      },
      {
        id: "a2_l_p4_e8_q20",
        context: "You will hear a boy talking about his Saturday job.",
        question: "What does he like about it?",
        options: ["the money", "being with a friend", "starting early"],
        answer: 1,
        explanation: "The money isn't great and he hates getting up at six, but he works with his best friend.",
        script: [
          ["B", "Boy", "I work in a garden centre on Saturdays. I have to get up at six, which is terrible, and the money isn't great. But I work with my best friend, and we have a really good time together. I carry heavy things all day, so I'm always tired in the evening!"]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 9",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: "js/data/A2/listening/audio/p4_9.mp3",
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e9_q16",
        context: "You will hear two friends talking about a school test.",
        question: "How does the girl feel?",
        options: ["unhappy with her work", "surprised by her mark", "angry with the teacher"],
        answer: 0,
        explanation: "She studied all weekend, but she didn't understand three questions, so she is sad.",
        script: [
          ["B", "Boy", "That maths test was easy, wasn't it?"],
          ["G", "Girl", "Easy? I didn't understand the last three questions. I studied all weekend, so I'm quite sad about it."],
          ["B", "Boy", "Don't be. I'm sure you did well."],
          ["G", "Girl", "I don't think so."]
        ]
      },
      {
        id: "a2_l_p4_e9_q17",
        context: "You will hear an announcement in a swimming pool.",
        question: "What is closed today?",
        options: ["the café", "the small pool", "some of the showers"],
        answer: 2,
        explanation: "The small pool is still open for ten minutes and the café is open. The first-floor showers are closed all day.",
        script: [
          ["M", "Man", "Good afternoon, swimmers. The small pool will close today at four o'clock, in ten minutes, and open again at five after the children's class. The café is open until eight as usual, but the showers on the first floor are not working, so they're closed all day. Please use the ones on the ground floor."]
        ]
      },
      {
        id: "a2_l_p4_e9_q18",
        context: "You will hear a father and daughter talking.",
        question: "What are they going to make?",
        options: ["a cake", "a box", "a card"],
        answer: 1,
        explanation: "Her aunt is bringing a cake, and she made a card last year. They will make a box for photos.",
        script: [
          ["G", "Daughter", "Dad, can we make a cake for Mum's birthday?"],
          ["M", "Dad", "Your aunt is bringing one. Why don't we make her a card?"],
          ["G", "Daughter", "I made her a card last year. I know! She needs a box for all her photos. We've got some wood in the garage."],
          ["M", "Dad", "That's a lovely idea. Let's start now, before she gets home."]
        ]
      },
      {
        id: "a2_l_p4_e9_q19",
        context: "You will hear a girl talking on the phone.",
        question: "When will she meet her friend?",
        options: ["at 6.30", "at 6.45", "at 7.00"],
        answer: 1,
        explanation: "Her lesson finishes at half past six, so they will meet at a quarter to seven.",
        script: [
          ["G", "Girl", "Hi, Meg! I'm so happy that you can come. The film starts at seven, but I'd like to buy some popcorn, so shall we meet at half past six? No, wait, my piano lesson finishes at half past six. Is a quarter to seven OK? Great! See you outside the cinema."]
        ]
      },
      {
        id: "a2_l_p4_e9_q20",
        context: "You will hear a man talking about his new flat.",
        question: "What doesn't he like about it?",
        options: ["It is noisy.", "It is small.", "It is high up."],
        answer: 0,
        explanation: "The size is fine and he loves the view, but the people upstairs play loud music.",
        script: [
          ["D", "Man", "I moved into my new flat last week. It's not very big, but that's fine because I live alone. It's on the sixth floor, and I love the view. The only problem is the people upstairs. They play loud music every night! My street is really quiet, but I can't sleep."]
        ]
      }
    ]
  },
  {
    title: "Five short recordings – Set 10",
    text_preview: "Listen to five short recordings and choose the correct answer for each one",
    audio: "js/data/A2/listening/audio/p4_10.mp3",
    first_question: 16,
    questions: [
      {
        id: "a2_l_p4_e10_q16",
        context: "You will hear a woman talking to a taxi driver.",
        question: "Where does she want to go?",
        options: ["to the hospital", "to the airport", "to the theatre"],
        answer: 0,
        explanation: "She is a nurse and she is late for work at the children's hospital.",
        script: [
          ["W", "Woman", "Good morning. Can you take me to Hill Street, please?"],
          ["M", "Driver", "Hill Street? Is that near the airport?"],
          ["W", "Woman", "No, it's in the centre, next to the theatre. I'm late for work. I'm a nurse at the children's hospital there."],
          ["M", "Driver", "Oh, I know it. We'll be there in ten minutes."]
        ]
      },
      {
        id: "a2_l_p4_e10_q17",
        context: "You will hear two friends talking about a cat.",
        question: "Why is the boy sad?",
        options: ["His cat is ill.", "He has lost his cat.", "He can't take his cat with him."],
        answer: 2,
        explanation: "He is moving to another country and his cat can't go with him.",
        script: [
          ["G", "Girl", "What's the matter, Olly? Is your cat ill again?"],
          ["B", "Olly", "No, she's very well, thanks. But we're going to live in another country next month, and she can't come with us. My grandparents are going to look after her."],
          ["G", "Girl", "Oh, I'm sorry. But you can see her when you visit them."]
        ]
      },
      {
        id: "a2_l_p4_e10_q18",
        context: "You will hear a man talking on the radio.",
        question: "What can people win?",
        options: ["a short holiday", "concert tickets", "a radio"],
        answer: 0,
        explanation: "Concert tickets were last week's prize. This week it is a weekend in a hotel.",
        script: [
          ["D", "Man", "And now it's time for our Friday quiz! Last week, Sandra from Leeds won two concert tickets. This week we have something different: a weekend for two in a lovely hotel by the sea! To win, just answer this question. Which singer recorded this song? Phone us now. The first ten callers get a radio T-shirt too."]
        ]
      },
      {
        id: "a2_l_p4_e10_q19",
        context: "You will hear a girl talking to a shop assistant.",
        question: "What does the girl buy?",
        options: ["a notebook", "a pencil case", "two pens"],
        answer: 1,
        explanation: "The notebook is too expensive. She takes the pencil case, which has a pen inside.",
        script: [
          ["G", "Girl", "Excuse me, how much is this notebook?"],
          ["W", "Assistant", "It's six pounds."],
          ["G", "Girl", "Oh, that's too much for me. What about these pens?"],
          ["W", "Assistant", "They're two pounds each, but if you buy the pencil case for four pounds, you get a pen inside."],
          ["G", "Girl", "That's perfect. I'll have that, please."]
        ]
      },
      {
        id: "a2_l_p4_e10_q20",
        context: "You will hear a mother and son talking about dinner.",
        question: "What is the boy going to do?",
        options: ["wash the salad", "clean the dishes", "put things on the table"],
        answer: 2,
        explanation: "He has already washed the salad. Now he will put the plates on the table.",
        script: [
          ["F", "Mum", "Dinner's nearly ready, Theo. Can you wash the salad?"],
          ["B", "Theo", "I've already done that, Mum."],
          ["F", "Mum", "Oh, thank you! Then can you put the plates on the table?"],
          ["B", "Theo", "OK. And Dad can wash the dishes after dinner!"]
        ]
      }
    ]
  }
];

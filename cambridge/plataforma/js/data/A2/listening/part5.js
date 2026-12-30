// A2 Key · Listening Part 5 (preguntas 21-25): una conversación; relacionar cinco personas o cosas con ocho opciones.

const AUDIO = 'js/data/A2/listening/audio';

export const EXERCISES_A2_LISTENING_P5 = [
  {
    title: "Presents from a trip",
    text_preview: "You will hear Julia telling her friend about the presents she has bought for her family",
    audio: `${AUDIO}/p5_1.mp3`,
    context: "You will hear Julia telling her friend Ben about the presents she has bought for her family. What has she bought for each person?",
    left_title: "People",
    right_title: "Presents",
    questions: [
      { id: "a2_l_p5_e1_q21", num: 21, item: "her mother", answer: "F", explanation: "She saw some nice scarves, but she bought her mother a pair of earrings." },
      { id: "a2_l_p5_e1_q22", num: 22, item: "her father", answer: "B", explanation: "Her father loves cooking, so she got him a cookery book." },
      { id: "a2_l_p5_e1_q23", num: 23, item: "her brother", answer: "H", explanation: "He has got too many T-shirts, so she bought him a toy car for his collection." },
      { id: "a2_l_p5_e1_q24", num: 24, item: "her grandmother", answer: "A", explanation: "Her doctor says no chocolate, so Julia got her a blanket." },
      { id: "a2_l_p5_e1_q25", num: 25, item: "her cousin", answer: "D", explanation: "He has broken three cups this month, so she bought him a new one." }
    ],
    options: { A: "a blanket", B: "a book", C: "chocolates", D: "a cup", E: "a scarf", F: "earrings", G: "a T-shirt", H: "a toy car" },
    script: [
      ["B", "Ben", "Hi, Julia. Welcome back! What's in that big bag?"],
      ["G", "Julia", "Presents for my family, Ben. It took me a whole day to find them."],
      ["B", "Ben", "What did you get for your mum? A scarf, like last year?"],
      ["G", "Julia", "There were some lovely ones, but she's got lots. I chose these earrings for her. Do you like them?"],
      ["B", "Ben", "They're beautiful! And your dad?"],
      ["G", "Julia", "Well, he's started to cook on Sundays, so I bought him a book with a hundred recipes from Mexico."],
      ["B", "Ben", "I hope he invites me! Did you find anything for your brother?"],
      ["G", "Julia", "That was easy. He loves toy cars, so I got him another one. He's got sixty now! I nearly bought him a T-shirt, but he never wears the ones he's got."],
      ["B", "Ben", "And are the chocolates for your grandmother?"],
      ["G", "Julia", "No, those are for us to eat now! The doctor told her to stop eating sweet things. I got her a soft, blue blanket, because she's always cold when she watches TV."],
      ["B", "Ben", "That's nice. And what's this? It's heavy."],
      ["G", "Julia", "Be careful! It's a cup for my cousin. He's broken three this month!"]
    ]
  },
  {
    title: "The end-of-year show",
    text_preview: "You will hear two students planning a school show. What will each person do?",
    audio: `${AUDIO}/p5_2.mp3`,
    context: "You will hear Tina and Jacob planning a show at their school. What will each person do in the show?",
    left_title: "People",
    right_title: "Jobs",
    questions: [
      { id: "a2_l_p5_e2_q21", num: 21, item: "Maria", answer: "G", explanation: "Maria has a sore throat, so she can't sing. She will sell the tickets." },
      { id: "a2_l_p5_e2_q22", num: 22, item: "Alfie", answer: "C", explanation: "Alfie wants to play the drums, but there's no space. He is going to dance with his sister." },
      { id: "a2_l_p5_e2_q23", num: 23, item: "Sophie", answer: "E", explanation: "Sophie is good at art, so she will make the posters." },
      { id: "a2_l_p5_e2_q24", num: 24, item: "Omar", answer: "H", explanation: "Omar has a good camera and he is going to take the photos." },
      { id: "a2_l_p5_e2_q25", num: 25, item: "Jacob", answer: "A", explanation: "Jacob says that he'll bring the food and drinks, because his mum has a café." }
    ],
    options: { A: "bring the food", B: "clean the hall", C: "dance", D: "play the drums", E: "make the posters", F: "sing", G: "sell the tickets", H: "take the photos" },
    script: [
      ["G", "Tina", "Jacob, the school show is in three weeks! Let's decide who does what."],
      ["B", "Jacob", "OK, Tina. Is Maria going to sing again? She was brilliant last year."],
      ["G", "Tina", "She'd love to, but she's got a problem with her throat. She says she can sell the tickets at the door."],
      ["B", "Jacob", "Good. What about Alfie? He wants to play his drums."],
      ["G", "Tina", "I know, but there isn't enough space for them. I spoke to him yesterday, and he's going to dance with his sister. They're really good!"],
      ["B", "Jacob", "Great! Who can tell people about the show?"],
      ["G", "Tina", "We need some big posters. Sophie is the best in our class at art, so I've asked her to make them."],
      ["B", "Jacob", "Excellent. And Omar? Is he going to clean the hall after the show?"],
      ["G", "Tina", "No, the teachers will do that. Omar has got a new camera, so he'll take the photos."],
      ["B", "Jacob", "Perfect, we can put them on the website. And I can bring the food. My mum has got a café, so she'll help me to make some sandwiches."],
      ["G", "Tina", "Thanks, Jacob. I think it's going to be a great show!"]
    ]
  },
  {
    title: "Sports and friends",
    text_preview: "You will hear a boy telling his aunt about his friends. Which sport does each friend do?",
    audio: `${AUDIO}/p5_3.mp3`,
    context: "You will hear Daniel telling his aunt about the sports that his friends do. Which sport does each friend do now?",
    left_title: "Friends",
    right_title: "Sports",
    questions: [
      { id: "a2_l_p5_e3_q21", num: 21, item: "Lily", answer: "H", explanation: "Lily stopped doing gymnastics. Now she plays volleyball." },
      { id: "a2_l_p5_e3_q22", num: 22, item: "Marcus", answer: "D", explanation: "Marcus lives near the stables and he goes horse-riding every weekend." },
      { id: "a2_l_p5_e3_q23", num: 23, item: "Freya", answer: "A", explanation: "Freya is very tall and she is in the basketball team." },
      { id: "a2_l_p5_e3_q24", num: 24, item: "Hamid", answer: "G", explanation: "Hamid can't play football because of his knee, so he goes swimming." },
      { id: "a2_l_p5_e3_q25", num: 25, item: "Rosie", answer: "E", explanation: "Rosie gets up early to go running before school." }
    ],
    options: { A: "basketball", B: "football", C: "gymnastics", D: "horse-riding", E: "running", F: "skiing", G: "swimming", H: "volleyball" },
    script: [
      ["F", "Aunt", "Is this a photo of your friends, Daniel? They look very fit!"],
      ["B", "Daniel", "They are, Aunt Jane! They all do some sport. That's Lily, on the left. She did gymnastics for years, but now she plays volleyball at the beach."],
      ["F", "Aunt", "And who's the boy with the big boots? Does he go skiing?"],
      ["B", "Daniel", "That's Marcus. No, those are his riding boots! He lives next to a farm, and he goes horse-riding every weekend."],
      ["F", "Aunt", "How lovely! And this girl is very tall."],
      ["B", "Daniel", "Yes, Freya is taller than our teacher! She's the best player in the school basketball team."],
      ["F", "Aunt", "And is that Hamid? I remember him. He was always playing football in your garden."],
      ["B", "Daniel", "He hurt his knee last year, so he had to stop. The doctor told him to go swimming, and now he goes three times a week."],
      ["F", "Aunt", "Poor Hamid! And what about the girl with red hair?"],
      ["B", "Daniel", "That's Rosie. She gets up at six every day and goes running before school. I prefer to stay in bed!"]
    ]
  },
  {
    title: "Dinner at a restaurant",
    text_preview: "You will hear a woman talking about a family dinner. What did each person eat?",
    audio: `${AUDIO}/p5_4.mp3`,
    context: "You will hear Helen telling her friend Paul about a family dinner in a restaurant. What did each person eat?",
    left_title: "People",
    right_title: "Food",
    questions: [
      { id: "a2_l_p5_e4_q21", num: 21, item: "Helen", answer: "F", explanation: "Helen wanted fish, but there wasn't any left, so she had soup." },
      { id: "a2_l_p5_e4_q22", num: 22, item: "her husband", answer: "H", explanation: "He usually has a burger, but this time he had a steak." },
      { id: "a2_l_p5_e4_q23", num: 23, item: "her son", answer: "D", explanation: "Her son doesn't eat meat, so he had an omelette." },
      { id: "a2_l_p5_e4_q24", num: 24, item: "her daughter", answer: "B", explanation: "She didn't want pizza because she'd had it for lunch. She had chicken." },
      { id: "a2_l_p5_e4_q25", num: 25, item: "her father", answer: "E", explanation: "Her father wasn't very hungry, so he only had a salad." }
    ],
    options: { A: "a burger", B: "chicken", C: "fish", D: "an omelette", E: "a salad", F: "soup", G: "pizza", H: "steak" },
    script: [
      ["M", "Paul", "Hi, Helen. Did you try that new restaurant by the river?"],
      ["F", "Helen", "Yes, Paul, we all went on Saturday. It's famous for its fish, so I really wanted that. But they didn't have any left!"],
      ["M", "Paul", "Oh no! So what did you have?"],
      ["F", "Helen", "I had a big bowl of vegetable soup, and it was delicious."],
      ["M", "Paul", "And your husband? He always has a burger, doesn't he?"],
      ["F", "Helen", "Not this time! He chose the steak, and he said it was the best in the city."],
      ["M", "Paul", "Did your son find anything? I know he doesn't eat meat."],
      ["F", "Helen", "That's right. He asked for an omelette. It wasn't on the menu, but the cook was very kind and made one for him."],
      ["M", "Paul", "That's good. And I'm sure your daughter had pizza."],
      ["F", "Helen", "She loves it, but she'd had it at school for lunch. So she had chicken with rice."],
      ["M", "Paul", "And was your father there too?"],
      ["F", "Helen", "Yes, but he wasn't very hungry, so he only had a salad. But then he ate two pieces of chocolate cake!"]
    ]
  },
  {
    title: "A week in London",
    text_preview: "You will hear two friends planning their holiday. What will they do each day?",
    audio: `${AUDIO}/p5_5.mp3`,
    context: "You will hear Amy and Jack talking about their holiday in London. What will they do on each day?",
    left_title: "Days",
    right_title: "Activities",
    questions: [
      { id: "a2_l_p5_e5_q21", num: 21, item: "Monday", answer: "C", explanation: "The museum is closed on Mondays, so they will go on a boat trip." },
      { id: "a2_l_p5_e5_q22", num: 22, item: "Tuesday", answer: "E", explanation: "They will go to the museum on Tuesday, when it is open." },
      { id: "a2_l_p5_e5_q23", num: 23, item: "Wednesday", answer: "H", explanation: "Jack's cousin is free on Wednesday, so they will visit her." },
      { id: "a2_l_p5_e5_q24", num: 24, item: "Thursday", answer: "G", explanation: "They want to see a show, and the theatre is cheaper on Thursdays." },
      { id: "a2_l_p5_e5_q25", num: 25, item: "Friday", answer: "B", explanation: "Amy doesn't want to go shopping on the last day, so they will have a bike ride in the park." }
    ],
    options: { A: "go to a football match", B: "go for a bike ride", C: "go on a boat trip", D: "go shopping", E: "go to a museum", F: "go to the zoo", G: "go to the theatre", H: "visit a family member" },
    script: [
      ["G", "Amy", "Only two weeks until our trip to London, Jack! Let's plan what to do each day."],
      ["B", "Jack", "Good idea, Amy. I'd like to start with the Science Museum on Monday."],
      ["G", "Amy", "It's closed on Mondays. Why don't we take a boat along the river that day? We can see all the famous places."],
      ["B", "Jack", "Great. Then we'll go to the museum on Tuesday. And what about Wednesday? We could go to the zoo."],
      ["G", "Amy", "I don't really like zoos. And didn't you want to see your cousin?"],
      ["B", "Jack", "Oh yes! She isn't working on Wednesday, so we can go to her house for lunch."],
      ["G", "Amy", "Lovely. I'd really like to see a show too."],
      ["B", "Jack", "The theatre is cheaper on Thursdays. Shall we go then? There's a football match the same night, but the tickets are too expensive."],
      ["G", "Amy", "Yes, let's do that. And Friday is our last day."],
      ["B", "Jack", "Do you want to go shopping?"],
      ["G", "Amy", "No, the shops will be full of people. Let's get some bikes and ride around the park."],
      ["B", "Jack", "Perfect! I can't wait!"]
    ]
  },
  {
    title: "A day at the festival",
    text_preview: "You will hear two friends talking about a food festival. What did each person eat?",
    audio: "js/data/A2/listening/audio/p5_6.mp3",
    context: "You will hear Sara telling Dylan about a food festival. What did each person in her family eat?",
    left_title: "People",
    right_title: "Food",
    questions: [
      {
        id: "a2_l_p5_e6_q21",
        num: 21,
        item: "Sara",
        answer: "F",
        explanation: "She wanted the curry, but it was finished, so she had noodles."
      },
      {
        id: "a2_l_p5_e6_q22",
        num: 22,
        item: "Her mum",
        answer: "E",
        explanation: "She doesn't like hot food when the weather is hot, so she had a salad."
      },
      {
        id: "a2_l_p5_e6_q23",
        num: 23,
        item: "Her dad",
        answer: "B",
        explanation: "He always has steak, but this time he tried the fish."
      },
      {
        id: "a2_l_p5_e6_q24",
        num: 24,
        item: "Her brother",
        answer: "C",
        explanation: "He only wanted something sweet: pancakes with chocolate."
      },
      {
        id: "a2_l_p5_e6_q25",
        num: 25,
        item: "Her grandmother",
        answer: "H",
        explanation: "She had soup because she had a problem with a tooth."
      }
    ],
    options: {
      A: "pizza",
      B: "fish",
      C: "pancakes",
      D: "steak",
      E: "salad",
      F: "noodles",
      G: "curry",
      H: "soup"
    },
    script: [
      ["B", "Dylan", "Hi, Sara. How was the food festival yesterday? Did you eat a lot?"],
      ["G", "Sara", "Yes! There was food from all over the world. I wanted to try the Indian curry, but it was finished when I got there. So I had some noodles. They were delicious."],
      ["B", "Dylan", "And your mum? Did she have noodles too?"],
      ["G", "Sara", "No, it was very hot, and she doesn't like hot food in the summer. She just had a big salad."],
      ["B", "Dylan", "I'm sure your dad had a steak. He always has steak!"],
      ["G", "Sara", "Not this time! There was a man cooking fish on a fire, and it smelled so good. Dad had two plates of it!"],
      ["B", "Dylan", "And what about your little brother? He only eats pizza, doesn't he?"],
      ["G", "Sara", "There was a pizza stand, but he wanted something sweet. He had pancakes with chocolate. It was all over his face!"],
      ["B", "Dylan", "That sounds like Billy! And did your grandmother go with you?"],
      ["G", "Sara", "Yes, but she had a problem with a tooth, so she couldn't eat much. She had some soup. She said it was the best soup of her life."],
      ["B", "Dylan", "I want to go next year!"]
    ]
  },
  {
    title: "Jobs at home",
    text_preview: "You will hear a father and daughter talking about jobs at home. What will each person do?",
    audio: "js/data/A2/listening/audio/p5_7.mp3",
    context: "You will hear Mia and her dad talking about jobs at home. What will each person do today?",
    left_title: "People",
    right_title: "Jobs",
    questions: [
      {
        id: "a2_l_p5_e7_q21",
        num: 21,
        item: "Mia",
        answer: "D",
        explanation: "She washed the car last week, so today she will clean the windows."
      },
      {
        id: "a2_l_p5_e7_q22",
        num: 22,
        item: "Dad",
        answer: "B",
        explanation: "He says that he will cook lunch."
      },
      {
        id: "a2_l_p5_e7_q23",
        num: 23,
        item: "Mum",
        answer: "G",
        explanation: "She will go to the supermarket on her way home from work."
      },
      {
        id: "a2_l_p5_e7_q24",
        num: 24,
        item: "Harry",
        answer: "H",
        explanation: "Harry always walks the dog, and he will do it today."
      },
      {
        id: "a2_l_p5_e7_q25",
        num: 25,
        item: "Aunt Sue",
        answer: "C",
        explanation: "She likes gardens, so she will cut the grass."
      }
    ],
    options: {
      A: "wash the clothes",
      B: "cook lunch",
      C: "cut the grass",
      D: "clean the windows",
      E: "wash the car",
      F: "make the beds",
      G: "do the shopping",
      H: "walk the dog"
    },
    script: [
      ["M", "Dad", "Right, Mia. Your grandparents are coming this afternoon, and the house is terrible! Everybody has to help."],
      ["G", "Mia", "OK, Dad. What shall I do? I washed the car last week."],
      ["M", "Dad", "Yes, the car is still clean. Can you clean the windows, please? I can't see the garden!"],
      ["G", "Mia", "No problem. And what are you going to do?"],
      ["M", "Dad", "I'll cook lunch. I'm going to make a big chicken pie."],
      ["G", "Mia", "Is there any chicken?"],
      ["M", "Dad", "Not yet! Your mum will do the shopping on her way home from work. She finishes at eleven."],
      ["G", "Mia", "What about Harry? He never makes his bed!"],
      ["M", "Dad", "I made all the beds this morning. But the dog needs a long walk before the visitors arrive. Harry can do that. He likes walking the dog."],
      ["G", "Mia", "And the garden, Dad? The grass is so long!"],
      ["M", "Dad", "Aunt Sue is coming early. She loves gardens, and she says she'll cut the grass for us."],
      ["G", "Mia", "Great! And who's going to wash all these clothes?"],
      ["M", "Dad", "Nobody! We'll put them in the bedroom and close the door."]
    ]
  },
  {
    title: "Where are they from?",
    text_preview: "You will hear two friends talking about a language school. Where is each student from?",
    audio: "js/data/A2/listening/audio/p5_8.mp3",
    context: "You will hear Nora telling Luke about her new classmates at a language school. Which country is each person from?",
    left_title: "Classmates",
    right_title: "Countries",
    questions: [
      {
        id: "a2_l_p5_e8_q21",
        num: 21,
        item: "Kenji",
        answer: "E",
        explanation: "His name is Japanese, but he was born in Brazil."
      },
      {
        id: "a2_l_p5_e8_q22",
        num: 22,
        item: "Paula",
        answer: "H",
        explanation: "She lived in Spain, but she is Italian."
      },
      {
        id: "a2_l_p5_e8_q23",
        num: 23,
        item: "Omar",
        answer: "G",
        explanation: "He showed them photos of his home in Cairo, in Egypt."
      },
      {
        id: "a2_l_p5_e8_q24",
        num: 24,
        item: "Lena",
        answer: "D",
        explanation: "People think she is German, but she is from Norway."
      },
      {
        id: "a2_l_p5_e8_q25",
        num: 25,
        item: "Chloe",
        answer: "F",
        explanation: "She speaks French, but she is from Canada."
      }
    ],
    options: {
      A: "Spain",
      B: "France",
      C: "Japan",
      D: "Norway",
      E: "Brazil",
      F: "Canada",
      G: "Egypt",
      H: "Italy"
    },
    script: [
      ["B", "Luke", "How's your new language school, Nora? Have you made any friends?"],
      ["G", "Nora", "Yes, lots! They're all from different countries. I sit next to a boy called Kenji."],
      ["B", "Luke", "Is he from Japan?"],
      ["G", "Nora", "That's what I thought! His grandparents were Japanese, but he was born in Brazil and he lives there."],
      ["B", "Luke", "Interesting! And who's this in the photo?"],
      ["G", "Nora", "That's Paula. She's so funny. She lived in Spain for a year, so she speaks good Spanish, but she's from Italy."],
      ["B", "Luke", "And the tall boy with the camera?"],
      ["G", "Nora", "That's Omar. He takes photos of everything. He showed us some beautiful pictures of his home in Egypt. I'd love to go there!"],
      ["B", "Luke", "What about the teacher?"],
      ["G", "Nora", "She's English, of course! But the girl next to her is Lena. Everybody thinks she's German, but she's from Norway. She says it's dark there all day in winter."],
      ["B", "Luke", "Wow! Is there anyone from France?"],
      ["G", "Nora", "No. Chloe speaks French, but she isn't French. She comes from Canada. She's going to teach me to skate!"],
      ["B", "Luke", "Can I come to your school too?"]
    ]
  },
  {
    title: "School clubs",
    text_preview: "You will hear two friends talking about new clubs at school. Which club will each person join?",
    audio: "js/data/A2/listening/audio/p5_9.mp3",
    context: "You will hear Ella and Jacob talking about school clubs. Which club will each person join this year?",
    left_title: "Students",
    right_title: "Clubs",
    questions: [
      {
        id: "a2_l_p5_e9_q21",
        num: 21,
        item: "Ella",
        answer: "A",
        explanation: "She did drama last year, but she wants to do something different: chess."
      },
      {
        id: "a2_l_p5_e9_q22",
        num: 22,
        item: "Jacob",
        answer: "E",
        explanation: "He loves food, so he is going to join the cooking club."
      },
      {
        id: "a2_l_p5_e9_q23",
        num: 23,
        item: "Marcus",
        answer: "D",
        explanation: "He wants to get fit for football, so he will do running."
      },
      {
        id: "a2_l_p5_e9_q24",
        num: 24,
        item: "Freya",
        answer: "F",
        explanation: "She got a camera for her birthday."
      },
      {
        id: "a2_l_p5_e9_q25",
        num: 25,
        item: "Daniel",
        answer: "H",
        explanation: "He can't sing, but he draws very well, so he will do art."
      }
    ],
    options: {
      A: "chess",
      B: "football",
      C: "drama",
      D: "running",
      E: "cooking",
      F: "photography",
      G: "music",
      H: "art"
    },
    script: [
      ["G", "Ella", "Look, Jacob, here's the list of school clubs for this year. What are you going to do?"],
      ["B", "Jacob", "I don't know. Are you going to do drama again, Ella?"],
      ["G", "Ella", "No, I did that last year. I want to do something different. My grandpa taught me to play chess this summer, so I'm going to join the chess club."],
      ["B", "Jacob", "Cool! Well, I love food, so maybe I'll do cooking."],
      ["G", "Ella", "You always burn the toast!"],
      ["B", "Jacob", "That's why I need a club! OK, I'm going to write my name down for cooking."],
      ["G", "Ella", "What about Marcus? He's in the football team, isn't he?"],
      ["B", "Jacob", "Yes, but the trainer says he's too slow! So he's going to go to the running club."],
      ["G", "Ella", "Poor Marcus! And Freya? She plays the piano so well."],
      ["B", "Jacob", "She does, but she doesn't want to do music at school. She got a camera for her birthday, so she'll do photography."],
      ["G", "Ella", "And your brother, Daniel? Is he going to sing?"],
      ["B", "Jacob", "Daniel can't sing at all! But he draws really well, so he wants to join the art club."],
      ["G", "Ella", "We'll all have lots of things to talk about!"]
    ]
  },
  {
    title: "Finding things",
    text_preview: "You will hear a teacher talking to a student about lost things. Where was each thing?",
    audio: "js/data/A2/listening/audio/p5_10.mp3",
    context: "You will hear a teacher, Mrs Young, talking to Robbie about lost things. Where did they find each thing?",
    left_title: "Things",
    right_title: "Places",
    questions: [
      {
        id: "a2_l_p5_e10_q21",
        num: 21,
        item: "the umbrella",
        answer: "D",
        explanation: "The driver found the umbrella on the school bus."
      },
      {
        id: "a2_l_p5_e10_q22",
        num: 22,
        item: "the watch",
        answer: "B",
        explanation: "It was in the bathroom, next to the soap."
      },
      {
        id: "a2_l_p5_e10_q23",
        num: 23,
        item: "the football boots",
        answer: "F",
        explanation: "They were in the car park, under a car."
      },
      {
        id: "a2_l_p5_e10_q24",
        num: 24,
        item: "the glasses",
        answer: "H",
        explanation: "They were inside a book in the library."
      },
      {
        id: "a2_l_p5_e10_q25",
        num: 25,
        item: "the jacket",
        answer: "C",
        explanation: "It was on the piano in the music room."
      }
    ],
    options: {
      A: "playground",
      B: "bathroom",
      C: "music room",
      D: "bus",
      E: "kitchen",
      F: "car park",
      G: "gym",
      H: "library"
    },
    script: [
      ["B", "Robbie", "Good morning, Mrs Young. Did you want to see me?"],
      ["F", "Mrs Young", "Yes, Robbie. Can you help me? This box is full of lost things. I want to write where we found them all."],
      ["B", "Robbie", "OK. That umbrella is mine! I thought I left it in the playground."],
      ["F", "Mrs Young", "No, it was on the bus. The driver gave it to me yesterday."],
      ["B", "Robbie", "Thank you! And whose is that watch?"],
      ["F", "Mrs Young", "I don't know. The cleaner found it in the bathroom, next to the soap."],
      ["B", "Robbie", "I think it's Miss Hill's. And these football boots are Jamie's. Were they in the gym?"],
      ["F", "Mrs Young", "No. It's very strange. They were in the car park, under my car!"],
      ["B", "Robbie", "That sounds like Jamie! What about the glasses?"],
      ["F", "Mrs Young", "Oh, they were in the library, inside a book about sharks. Somebody was really tired!"],
      ["B", "Robbie", "And that's a nice jacket. It's too big for a student. Is it the cook's?"],
      ["F", "Mrs Young", "Yes, I think so. But it wasn't in the kitchen. It was in the music room, on the piano."],
      ["B", "Robbie", "Perhaps he's learning to play!"],
      ["F", "Mrs Young", "Perhaps he is! Thanks, Robbie. You can take your umbrella now."]
    ]
  }
];

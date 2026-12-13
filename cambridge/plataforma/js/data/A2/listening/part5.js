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
  }
];

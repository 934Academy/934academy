// A2 Key · Listening Part 2 (preguntas 6-10): una persona habla y el alumno completa cinco datos.
// En "answers" la primera es la que se enseña como correcta; las demás también se aceptan.

const AUDIO = 'js/data/A2/listening/audio';
const HOW = 'For each question, write the correct answer in the gap. Write one word or a number or a date or a time.';

export const EXERCISES_A2_LISTENING_P2 = [
  {
    title: "Lakeside Sports Camp",
    text_preview: "You will hear a man talking about a sports camp for young people",
    audio: `${AUDIO}/p2_1.mp3`,
    context: `You will hear a man talking about a sports camp for young people. ${HOW}`,
    questions: [
      { id: "a2_l_p2_e1_q6", num: 6, text_before: "First day of the camp:", text_after: "July", answers: ["8", "8th", "eight", "eighth", "8 july", "8th july", "8th of july"], explanation: "He says: 'This year the camp starts on the eighth of July.' The first of July was the old date." },
      { id: "a2_l_p2_e1_q7", num: 7, text_before: "Age: from 10 to", text_after: "years old", answers: ["15", "fifteen"], explanation: "The camp is for young people 'from ten to fifteen years old'." },
      { id: "a2_l_p2_e1_q8", num: 8, text_before: "Bring a", text_after: "with you", answers: ["towel"], explanation: "He says: 'The only thing you must bring is a towel.'" },
      { id: "a2_l_p2_e1_q9", num: 9, text_before: "Price for one week: £", text_after: "", answers: ["95", "ninety-five", "ninety five", "95.00"], explanation: "One week costs ninety-five pounds. Two weeks cost a hundred and seventy." },
      { id: "a2_l_p2_e1_q10", num: 10, text_before: "Name of camp manager: Mr", text_after: "", answers: ["Barlow", "Mr Barlow"], explanation: "He spells the name: B-A-R-L-O-W." }
    ],
    script: [
      ["M", "Man", "Hello, and thank you for your interest in the Lakeside Sports Camp. This year the camp starts on the eighth of July. We usually start on the first of July, but some schools are still open then."],
      ["M", "Man", "The camp is for young people from ten to fifteen years old. If you're older than that, we have a different camp for you in August."],
      ["M", "Man", "You'll play lots of sports, like basketball, tennis and swimming. We give you lunch every day, and we've got all the balls and rackets. So the only thing you must bring is a towel."],
      ["M", "Man", "The price for one week is ninety-five pounds. If you stay for two weeks, you pay a hundred and seventy pounds."],
      ["M", "Man", "If you have any questions, please speak to the camp manager, Mr Barlow. That's B, A, R, L, O, W. We hope to see you soon!"]
    ]
  },
  {
    title: "A trip to the theatre",
    text_preview: "You will hear a teacher telling her class about a trip to the theatre",
    audio: `${AUDIO}/p2_2.mp3`,
    context: `You will hear a teacher telling her class about a trip to the theatre. ${HOW}`,
    questions: [
      { id: "a2_l_p2_e2_q6", num: 6, text_before: "Travel by:", text_after: "", answers: ["train", "by train", "the train"], explanation: "She says: 'We're going by train because the coach is too slow at that time of day.'" },
      { id: "a2_l_p2_e2_q7", num: 7, text_before: "Meet at the station at:", text_after: "p.m.", answers: ["5.45", "5:45", "5,45", "quarter to six", "a quarter to six", "quarter to 6", "17:45", "17.45", "five forty-five", "five forty five"], explanation: "They have to meet at quarter to six. Six o'clock is when the train leaves." },
      { id: "a2_l_p2_e2_q8", num: 8, text_before: "Name of the play: The Blue", text_after: "", answers: ["Door", "The Blue Door", "Blue Door"], explanation: "The play is called 'The Blue Door'." },
      { id: "a2_l_p2_e2_q9", num: 9, text_before: "Cost of ticket: £", text_after: "", answers: ["14.50", "14,50", "14.5", "14:50", "fourteen fifty", "fourteen pounds fifty"], explanation: "The tickets cost fourteen pounds fifty for students. Other people pay twenty-two pounds." },
      { id: "a2_l_p2_e2_q10", num: 10, text_before: "Wear a warm", text_after: "", answers: ["jacket"], explanation: "It's an old building and it's cold inside, so students should wear a warm jacket." }
    ],
    script: [
      ["W", "Teacher", "Good morning, everyone. I'd like to tell you about our trip to the theatre next Tuesday. This time we're going by train, because the coach is too slow at that time of day."],
      ["W", "Teacher", "The train leaves at six o'clock, so please be at the station at quarter to six. Don't be late, because the train won't wait for you!"],
      ["W", "Teacher", "We're going to see a play called The Blue Door. It's about a family who find a secret room in their house. Some of you have read the book, I think."],
      ["W", "Teacher", "Tickets usually cost twenty-two pounds, but for students they're only fourteen pounds fifty. Please give me the money before Friday."],
      ["W", "Teacher", "And one last thing. The theatre is a very old building and it can be cold inside, so wear a warm jacket. You can buy drinks there, but you can't take any food in with you."]
    ]
  },
  {
    title: "A cooking course",
    text_preview: "You will hear a woman on the phone giving information about a cooking course",
    audio: `${AUDIO}/p2_3.mp3`,
    context: `You will hear a message with information about a cooking course. ${HOW}`,
    questions: [
      { id: "a2_l_p2_e3_q6", num: 6, text_before: "Day of the classes:", text_after: "", answers: ["Thursday", "Thursdays", "on Thursday", "on Thursdays"], explanation: "The classes were on Tuesdays last year, but this year they are on Thursdays." },
      { id: "a2_l_p2_e3_q7", num: 7, text_before: "Classes are in room number", text_after: "", answers: ["27", "twenty-seven", "twenty seven"], explanation: "She says: 'We'll be in room twenty-seven, on the second floor.'" },
      { id: "a2_l_p2_e3_q8", num: 8, text_before: "In the first class, students will make", text_after: "", answers: ["bread"], explanation: "In the first class they will make bread. They will make soup in the second class." },
      { id: "a2_l_p2_e3_q9", num: 9, text_before: "Bring a", text_after: "to take your food home", answers: ["box"], explanation: "She says: 'Please bring a box, so you can take your food home with you.'" },
      { id: "a2_l_p2_e3_q10", num: 10, text_before: "Name of the teacher: Mrs", text_after: "", answers: ["Fenton", "Mrs Fenton"], explanation: "She spells the name: F-E-N-T-O-N." }
    ],
    script: [
      ["F", "Woman", "Hello. This is a message for students on the beginners' cooking course at Park College. The course starts next week, and I'd like to give you some information."],
      ["F", "Woman", "Last year the classes were on Tuesdays, but this year they're on Thursdays, from six to eight in the evening. We'll be in room twenty-seven, on the second floor."],
      ["F", "Woman", "In your first class, you'll learn to make bread. It's easier than you think! After that, in week two, you'll make vegetable soup."],
      ["F", "Woman", "You don't need to buy any food, because we've got everything here. But please bring a box, so you can take your food home with you."],
      ["F", "Woman", "Your teacher will be Mrs Fenton. That's F, E, N, T, O, N. She worked in a restaurant in France for ten years, so you'll learn a lot from her. See you next week!"]
    ]
  },
  {
    title: "A photo competition",
    text_preview: "You will hear a man on the radio talking about a photo competition",
    audio: `${AUDIO}/p2_4.mp3`,
    context: `You will hear a man on the radio talking about a photo competition. ${HOW}`,
    questions: [
      { id: "a2_l_p2_e4_q6", num: 6, text_before: "Photos must show:", text_after: "", answers: ["animals", "animal", "an animal"], explanation: "Last year the photos were of people. This year they have to be of animals." },
      { id: "a2_l_p2_e4_q7", num: 7, text_before: "Number of photos you can send:", text_after: "", answers: ["3", "three"], explanation: "He says: 'You can send us three photos, but no more.'" },
      { id: "a2_l_p2_e4_q8", num: 8, text_before: "Last day to send photos:", text_after: "March", answers: ["21", "21st", "twenty-first", "twenty-one", "twenty first", "twenty one", "21 march", "21st march", "21st of march"], explanation: "They must get the photos before or on the twenty-first of March. The winner's name will be on the radio on the thirtieth." },
      { id: "a2_l_p2_e4_q9", num: 9, text_before: "First prize: a new", text_after: "", answers: ["camera"], explanation: "The first prize is a new camera. The second and third prizes are books." },
      { id: "a2_l_p2_e4_q10", num: 10, text_before: "For more information, call 555", text_after: "", answers: ["0163", "0 1 6 3", "01 63", "555 0163", "5550163"], explanation: "The phone number is 555 0163." }
    ],
    script: [
      ["D", "Presenter", "Do you enjoy taking photos? Then listen to this! Here at Radio Nine, we're looking for the best young photographer in the city."],
      ["D", "Presenter", "Last year we asked for photos of people. This year, we want to see your pictures of animals. It can be your cat at home, or a bird in the park. You can send us three photos, but no more."],
      ["D", "Presenter", "You have to send them by email. The last day is the twenty-first of March. We'll say the name of the winner on this programme on the thirtieth of March."],
      ["D", "Presenter", "And what can you win? Well, the first prize is a new camera. The second and third prizes are books about photography."],
      ["D", "Presenter", "If you'd like more information, look at our website or call us. The number is five, five, five, zero, one, six, three. That's five, five, five, zero, one, six, three. Good luck!"]
    ]
  },
  {
    title: "A city bus tour",
    text_preview: "You will hear a guide giving tourists information about a city bus tour",
    audio: `${AUDIO}/p2_5.mp3`,
    context: `You will hear a guide giving tourists information about a city bus tour. ${HOW}`,
    questions: [
      { id: "a2_l_p2_e5_q6", num: 6, text_before: "Colour of the tour buses:", text_after: "", answers: ["yellow"], explanation: "The tour buses are yellow. The normal city buses are red." },
      { id: "a2_l_p2_e5_q7", num: 7, text_before: "There is a bus every", text_after: "minutes", answers: ["20", "twenty"], explanation: "She says: 'There's a bus every twenty minutes.' The complete tour takes ninety minutes." },
      { id: "a2_l_p2_e5_q8", num: 8, text_before: "The first stop is the", text_after: "", answers: ["market"], explanation: "The first stop is the market, and after that the bus goes to the castle." },
      { id: "a2_l_p2_e5_q9", num: 9, text_before: "Price of a child's ticket: £", text_after: "", answers: ["7.50", "7,50", "7.5", "7:50", "seven fifty", "seven pounds fifty"], explanation: "Adults pay fifteen pounds and children pay seven pounds fifty." },
      { id: "a2_l_p2_e5_q10", num: 10, text_before: "With your ticket you get a free", text_after: "", answers: ["map"], explanation: "She says: 'When you buy your ticket, we'll give you a free map.'" }
    ],
    script: [
      ["F", "Guide", "Good morning, and welcome to our city! Let me tell you about our bus tour. It's the best way to see everything in one day."],
      ["F", "Guide", "First, look for the right bus. Our tour buses are yellow. The red ones are normal city buses, so don't get on one of those!"],
      ["F", "Guide", "The complete tour takes ninety minutes, but you can get off at any stop, walk around and then take another bus. It's easy, because there's a bus every twenty minutes."],
      ["F", "Guide", "The tour starts here, at the station. The first stop is the market, where you can try some of our famous cheese. After that, the bus goes up the hill to the castle."],
      ["F", "Guide", "Tickets are fifteen pounds for adults and seven pounds fifty for children. When you buy your ticket, we'll give you a free map. There are umbrellas in the shop too, but you have to pay for those! Any questions?"]
    ]
  },
  {
    title: "A school trip to a farm",
    text_preview: "You will hear a teacher telling students about a trip to a farm",
    audio: "js/data/A2/listening/audio/p2_6.mp3",
    context: "You will hear a teacher telling students about a trip to a farm. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
    questions: [
      {
        id: "a2_l_p2_e6_q6",
        num: 6,
        text_before: "Name of the farm:",
        text_after: "Farm",
        answers: ["Greenhill", "Green Hill"],
        explanation: "She spells the name: G, R, double E, N, H, I, double L."
      },
      {
        id: "a2_l_p2_e6_q7",
        num: 7,
        text_before: "Bus leaves at:",
        text_after: "a.m.",
        answers: ["8.15", "8:15", "quarter past eight", "eight fifteen"],
        explanation: "The bus leaves at a quarter past eight. Half past eight is too late!"
      },
      {
        id: "a2_l_p2_e6_q8",
        num: 8,
        text_before: "Students will make:",
        text_after: "",
        answers: ["cheese"],
        explanation: "They will learn to make cheese. They made bread last year."
      },
      {
        id: "a2_l_p2_e6_q9",
        num: 9,
        text_before: "Wear old:",
        text_after: "",
        answers: ["boots"],
        explanation: "She says that they must wear old boots because the ground is wet."
      },
      {
        id: "a2_l_p2_e6_q10",
        num: 10,
        text_before: "Bring money to buy:",
        text_after: "",
        answers: ["honey"],
        explanation: "They can buy honey from the farm to take home."
      }
    ],
    script: [
      ["W", "Teacher", "Listen, everybody. I want to tell you about our trip next Tuesday."],
      ["W", "Teacher", "We're going to visit a farm. It's called Greenhill Farm. That's G, R, double E, N, H, I, double L. You can look at its website tonight."],
      ["W", "Teacher", "The bus will leave from the school gate at a quarter past eight. Please don't be late. If you get here at half past eight, the bus won't be here!"],
      ["W", "Teacher", "In the morning we'll see the animals. Then, after lunch, the farmer is going to show us how to make cheese. Last year we made bread, but this year it's something new."],
      ["W", "Teacher", "It rained a lot last week, and the ground at the farm is very wet, so don't wear your best trainers. You need to wear old boots."],
      ["W", "Teacher", "You don't have to pay for anything, but the farm has a small shop. They make their own honey, and it's delicious, so bring some money if you want to buy some for your family."]
    ]
  },
  {
    title: "A talk about a museum",
    text_preview: "You will hear a man telling visitors about a toy museum",
    audio: "js/data/A2/listening/audio/p2_7.mp3",
    context: "You will hear a man telling visitors about a toy museum. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
    questions: [
      {
        id: "a2_l_p2_e7_q6",
        num: 6,
        text_before: "Museum opened in:",
        text_after: "",
        answers: ["1987"],
        explanation: "It opened in 1987. The building was made in 1920."
      },
      {
        id: "a2_l_p2_e7_q7",
        num: 7,
        text_before: "Oldest toy: a wooden",
        text_after: "",
        answers: ["horse"],
        explanation: "The oldest toy is a wooden horse. The oldest teddy bear is not as old."
      },
      {
        id: "a2_l_p2_e7_q8",
        num: 8,
        text_before: "Room for video games: number",
        text_after: "",
        answers: ["7", "seven"],
        explanation: "The video games are in room seven. Room six is closed."
      },
      {
        id: "a2_l_p2_e7_q9",
        num: 9,
        text_before: "Don't:",
        text_after: "",
        answers: ["run"],
        explanation: "You can take photos and touch some toys, but you can't run on the stairs."
      },
      {
        id: "a2_l_p2_e7_q10",
        num: 10,
        text_before: "Café is near the:",
        text_after: "",
        answers: ["garden"],
        explanation: "The café is downstairs, near the garden."
      }
    ],
    script: [
      ["M", "Guide", "Good morning, and welcome to the Toy Museum! Before you start, let me give you some information."],
      ["M", "Guide", "This building is very old. It was made in 1920, and at first it was a hospital. The museum opened in 1987, with only two rooms. Now we have twelve!"],
      ["M", "Guide", "The oldest toy in the museum is in room one. People often think it's the teddy bear, but it's the wooden horse next to it. A father made it for his daughter more than two hundred years ago."],
      ["M", "Guide", "If you like video games, you'll love room seven. You can play with games from the nineteen eighties. Room six is closed today, I'm afraid."],
      ["M", "Guide", "You can take photos, and you can touch the toys with a green card next to them. But please don't run. The stairs are old, and last month a boy fell and hurt his arm."],
      ["M", "Guide", "If you're hungry, there's a café downstairs, near the garden. They make great sandwiches. Enjoy your visit!"]
    ]
  },
  {
    title: "A message about a job",
    text_preview: "You will hear a woman leaving a phone message about a summer job",
    audio: "js/data/A2/listening/audio/p2_8.mp3",
    context: "You will hear a woman leaving a phone message about a summer job. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
    questions: [
      {
        id: "a2_l_p2_e8_q6",
        num: 6,
        text_before: "Job is in a:",
        text_after: "",
        answers: ["bookshop", "book shop"],
        explanation: "The job is in her bookshop. The café next door is her brother's."
      },
      {
        id: "a2_l_p2_e8_q7",
        num: 7,
        text_before: "Days: Monday to",
        text_after: "",
        answers: ["Thursday"],
        explanation: "He will work from Monday to Thursday. The shop is closed on Friday."
      },
      {
        id: "a2_l_p2_e8_q8",
        num: 8,
        text_before: "Start work at:",
        text_after: "a.m.",
        answers: ["9.30", "9:30", "half past nine", "nine thirty"],
        explanation: "He starts at half past nine, and the shop opens at ten."
      },
      {
        id: "a2_l_p2_e8_q9",
        num: 9,
        text_before: "Money for one hour: £",
        text_after: "",
        answers: ["8", "eight"],
        explanation: "She will pay him eight pounds an hour."
      },
      {
        id: "a2_l_p2_e8_q10",
        num: 10,
        text_before: "Woman's surname:",
        text_after: "",
        answers: ["Wells"],
        explanation: "She spells it: W, E, double L, S."
      }
    ],
    script: [
      ["F", "Woman", "Hello, this is a message for Daniel. Thanks for your email about the summer job."],
      ["F", "Woman", "You asked about the café, but that's my brother's, and he doesn't need anyone. The job is in my bookshop, next door. I need someone to help customers and put the new books on the shelves."],
      ["F", "Woman", "I'd like you to work four days a week, from Monday to Thursday. The shop is closed on Friday, and my daughter helps me on Saturday."],
      ["F", "Woman", "We open at ten, but you should start at half past nine, because there's always a lot to do before the first customers come. You can go home at two."],
      ["F", "Woman", "I can pay you eight pounds an hour. After the first month, it will be nine."],
      ["F", "Woman", "If you want the job, please phone me tonight. My name is Julia Wells. That's W, E, double L, S. My number is on the website. Thank you, Daniel. Goodbye."]
    ]
  },
  {
    title: "A dance show",
    text_preview: "You will hear a boy telling his class about a dance show",
    audio: "js/data/A2/listening/audio/p2_9.mp3",
    context: "You will hear a boy telling his class about a dance show. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
    questions: [
      {
        id: "a2_l_p2_e9_q6",
        num: 6,
        text_before: "Show is on:",
        text_after: "",
        answers: ["Friday"],
        explanation: "The show is on Friday. Thursday is the last practice."
      },
      {
        id: "a2_l_p2_e9_q7",
        num: 7,
        text_before: "Place: the",
        text_after: "",
        answers: ["sports hall", "hall"],
        explanation: "It is in the sports hall, because the theatre is too small."
      },
      {
        id: "a2_l_p2_e9_q8",
        num: 8,
        text_before: "Number of dancers:",
        text_after: "",
        answers: ["35", "thirty-five", "thirty five"],
        explanation: "There are thirty-five dancers. Last year there were twenty."
      },
      {
        id: "a2_l_p2_e9_q9",
        num: 9,
        text_before: "Price of student ticket: £",
        text_after: "",
        answers: ["2.50", "2,50", "two fifty", "two pounds fifty"],
        explanation: "Tickets are four pounds for adults and £2.50 for students."
      },
      {
        id: "a2_l_p2_e9_q10",
        num: 10,
        text_before: "Money will help to buy a new:",
        text_after: "",
        answers: ["piano"],
        explanation: "The school needs a new piano for the music room."
      }
    ],
    script: [
      ["B", "Boy", "Hi, everyone. My name's Leon, and I'm in the school dance club. I want to invite you all to our show."],
      ["B", "Boy", "It's this Friday at seven o'clock. We're practising every day this week, and Thursday is our last practice, so I'm a bit nervous!"],
      ["B", "Boy", "Last year we did the show in the theatre, but it was too small and some people couldn't come in. So this year it's in the sports hall. There will be lots of chairs."],
      ["B", "Boy", "Last year there were only twenty dancers. Now there are thirty-five of us, from all the classes. We're going to do hip hop, salsa and even some ballet."],
      ["B", "Boy", "Tickets are four pounds for adults. If you're a student, you only pay two pounds fifty. You can buy them from me or at the school office."],
      ["B", "Boy", "We're not keeping the money. The music room needs a new piano, because the old one sounds terrible. So please come, and bring your parents too!"]
    ]
  },
  {
    title: "A walking holiday",
    text_preview: "You will hear a woman telling a group about a walking holiday",
    audio: "js/data/A2/listening/audio/p2_10.mp3",
    context: "You will hear a woman telling a group about a walking holiday. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
    questions: [
      {
        id: "a2_l_p2_e10_q6",
        num: 6,
        text_before: "First walk is:",
        text_after: "kilometres long",
        answers: ["12", "twelve"],
        explanation: "The first walk is twelve kilometres. The longest one is twenty."
      },
      {
        id: "a2_l_p2_e10_q7",
        num: 7,
        text_before: "Lunch every day will be by the:",
        text_after: "",
        answers: ["river"],
        explanation: "They will stop by the river, not in the village."
      },
      {
        id: "a2_l_p2_e10_q8",
        num: 8,
        text_before: "Everybody must carry two bottles of:",
        text_after: "",
        answers: ["water"],
        explanation: "She says that everybody must carry two bottles of water."
      },
      {
        id: "a2_l_p2_e10_q9",
        num: 9,
        text_before: "On Wednesday the group will visit a:",
        text_after: "",
        answers: ["castle"],
        explanation: "On Wednesday they will rest and visit a castle."
      },
      {
        id: "a2_l_p2_e10_q10",
        num: 10,
        text_before: "Dinner is at:",
        text_after: "p.m.",
        answers: ["7.45", "7:45", "quarter to eight", "seven forty-five"],
        explanation: "Dinner is at a quarter to eight."
      }
    ],
    script: [
      ["F", "Guide", "Hello, and welcome to your walking holiday! My name's Rita, and I'm your guide this week."],
      ["F", "Guide", "Tomorrow we'll start with an easy walk. It's twelve kilometres long, and it isn't difficult. On the last day we'll walk twenty kilometres, but don't worry, you'll be stronger then!"],
      ["F", "Guide", "We'll have a picnic for lunch every day. There's a village with a nice restaurant, but it's always full, so we'll stop by the river. You can swim there, if you like cold water."],
      ["F", "Guide", "It's going to be hot this week, so there is one important rule. Everybody must carry two bottles of water. You can get them from the hotel kitchen in the morning."],
      ["F", "Guide", "On Wednesday we won't walk. Your legs will need a rest! We'll take a bus and visit a castle. It's six hundred years old, and you can see the sea from the top."],
      ["F", "Guide", "In the evening we'll all eat together at the hotel. Dinner is at a quarter to eight, so you'll have time for a shower. Are there any questions?"]
    ]
  }
];

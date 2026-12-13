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
  }
];

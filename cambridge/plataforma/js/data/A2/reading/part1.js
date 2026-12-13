// A2 Key · Reading Part 1 (preguntas 1-6): seis textos cortos con tres opciones.

const box = (html, align = 'left') => `<div style="border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:${align}">${html}</div>`;
// Cartel o aviso
const sign  = (title, text) => box(`<p style="font-weight:700">${title}</p><p>${text}</p>`, 'center');
// Mensaje de móvil
const msg   = (from, text) => box(`<p style="font-weight:700">💬 ${from}</p><p>${text}</p>`);
// Email
const email = (to, from, text) => box(`<p><strong>To:</strong> ${to}<br><strong>From:</strong> ${from}</p><p style="margin-top:.5rem">${text}</p>`);

export const EXERCISES_A2_READING_P1 = [
  {
    title: "Signs, notices and messages – Set 1",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e1_q1",
        reading_text: sign("CITY SWIMMING POOL", "Closed for cleaning this morning.<br>Open again at 2 p.m."),
        text: "What does this notice say?",
        options: [
          "You can't swim here until the afternoon.",
          "The pool closes at two o'clock today.",
          "The pool needs people to help with the cleaning."
        ],
        answer: 0,
        explanation: "The pool is closed in the morning and opens again at 2 p.m., so you can only swim in the afternoon."
      },
      {
        id: "a2_r_p1_e1_q2",
        reading_text: msg("Sam", "Hi Leo! I left my maths book at your house last night. Can you put it in your bag and give it to me in class tomorrow? Thanks!"),
        text: "What does Sam want Leo to do?",
        options: [
          "help him with his maths homework",
          "take something to school for him",
          "go to his house tomorrow"
        ],
        answer: 1,
        explanation: "Sam's book is at Leo's house. He asks Leo to give it to him in class, so Leo has to take it to school."
      },
      {
        id: "a2_r_p1_e1_q3",
        reading_text: sign("SCHOOL PLAY", "Do you want to act in it?<br>Write your name on the list outside Room 12 before Friday."),
        text: "What is this notice for?",
        options: [
          "to tell students when they can see the play",
          "to sell tickets for the play",
          "to find students who want to be in the play"
        ],
        answer: 2,
        explanation: "'Do you want to act in it?' shows that the school is looking for students to be in the play."
      },
      {
        id: "a2_r_p1_e1_q4",
        reading_text: email("Class 8B", "Mrs Hart", "Our coach to the castle tomorrow leaves at 8.30, not 9.00 as I told you. Please don't be late!"),
        text: "Why did Mrs Hart write this email?",
        options: [
          "to say that the class will visit a different place",
          "to tell the class about a new time",
          "to ask why some students were late"
        ],
        answer: 1,
        explanation: "The coach now leaves at 8.30 and not at 9.00, so she is telling them about a change of time."
      },
      {
        id: "a2_r_p1_e1_q5",
        reading_text: sign("👟 BEST FEET SHOE SHOP", "Buy two pairs of shoes and get the cheaper pair half price!<br>This week only."),
        text: "What does the shop say?",
        options: [
          "All the shoes are half price this week.",
          "If you buy one pair, the second pair is free.",
          "You pay less for one of the pairs if you buy two."
        ],
        answer: 2,
        explanation: "When you buy two pairs, the cheaper one is half price. It isn't free, and shoes are not half price if you only buy one pair."
      },
      {
        id: "a2_r_p1_e1_q6",
        reading_text: msg("Mum", "Ella, I have to work late tonight. There's some pizza in the fridge. Put it in the oven for ten minutes and eat without me. See you at nine!"),
        text: "What should Ella do?",
        options: [
          "have dinner before her mum gets home",
          "buy a pizza for dinner",
          "wait for her mum and then eat"
        ],
        answer: 0,
        explanation: "Her mum says 'eat without me', so Ella should have dinner before her mum arrives at nine."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 2",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e2_q1",
        reading_text: sign("GREEN PARK", "🚲 Please get off your bike and walk near the children's playground."),
        text: "What does this sign tell you?",
        options: [
          "You can't take your bike into the park.",
          "You mustn't ride your bike in one part of the park.",
          "Children can't ride bikes here without an adult."
        ],
        answer: 1,
        explanation: "You can take your bike into the park, but you have to walk with it near the playground."
      },
      {
        id: "a2_r_p1_e2_q2",
        reading_text: msg("Nina", "Hi Kate, I can't come shopping on Saturday because my cousins are visiting us. Are you free on Sunday? We could go then."),
        text: "What is Nina doing in this message?",
        options: [
          "suggesting a different day",
          "inviting Kate to meet her cousins",
          "asking Kate to buy something for her"
        ],
        answer: 0,
        explanation: "Nina isn't free on Saturday, so she asks if they can go shopping on Sunday."
      },
      {
        id: "a2_r_p1_e2_q3",
        reading_text: sign("LIBRARY", "You can borrow up to six books for three weeks.<br>DVDs: one week only."),
        text: "What does this notice say?",
        options: [
          "You can only borrow books or DVDs, not both.",
          "You must bring everything back after three weeks.",
          "You can keep books for longer than DVDs."
        ],
        answer: 2,
        explanation: "You can have books for three weeks but DVDs for only one week."
      },
      {
        id: "a2_r_p1_e2_q4",
        reading_text: sign("GUITAR FOR SALE", "Only one year old. Good for beginners. I need a bigger one now!<br>£45 – call Ben after 5 p.m. on 555 0142"),
        text: "Why is Ben selling his guitar?",
        options: [
          "It is too small for him.",
          "It is very old.",
          "He doesn't want to play any more."
        ],
        answer: 0,
        explanation: "Ben says he needs a bigger guitar now, so this one is too small. He still wants to play."
      },
      {
        id: "a2_r_p1_e2_q5",
        reading_text: email("Oliver", "Grandma", "Thank you for the photos of your school trip. I love the one of you on the boat! Can you print it for me? I'd like to put it in my kitchen."),
        text: "What does Oliver's grandma want?",
        options: [
          "to see more photos of the trip",
          "to have one of his photos on paper",
          "to go on a boat trip with him"
        ],
        answer: 1,
        explanation: "She asks Oliver to print the photo on the boat so that she can put it in her kitchen."
      },
      {
        id: "a2_r_p1_e2_q6",
        reading_text: sign("☕ RIVER CAFÉ", "Students! Free hot drink with any sandwich from Monday to Friday.<br>Show your student card."),
        text: "What can students do at the River Café?",
        options: [
          "get a free sandwich when they buy a drink",
          "have a cheaper lunch at the weekend",
          "have a drink without paying if they buy some food"
        ],
        answer: 2,
        explanation: "The hot drink is free when a student buys a sandwich. The offer is from Monday to Friday, not at the weekend."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 3",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e3_q1",
        reading_text: sign("🚆 PLATFORM 4", "The 10.15 train to Oxford is 20 minutes late.<br>We are sorry for the problem."),
        text: "What does this notice tell passengers?",
        options: [
          "Their train will leave after 10.15.",
          "Their train will leave from a different platform.",
          "The journey to Oxford takes twenty minutes."
        ],
        answer: 0,
        explanation: "The train is 20 minutes late, so it will leave at about 10.35."
      },
      {
        id: "a2_r_p1_e3_q2",
        reading_text: msg("Dad", "Max, it's going to rain this afternoon. I put your umbrella by the front door. Don't forget it when you go to football practice!"),
        text: "What is Max's dad telling him to do?",
        options: [
          "stay at home this afternoon",
          "look for his umbrella",
          "take something with him"
        ],
        answer: 2,
        explanation: "His dad tells him where the umbrella is and says 'Don't forget it', so Max should take it with him."
      },
      {
        id: "a2_r_p1_e3_q3",
        reading_text: sign("FOUND!", "A blue jacket, in the gym after Tuesday's basketball match.<br>Is it yours? Speak to Mr Wood in the office."),
        text: "Who should speak to Mr Wood?",
        options: [
          "someone who wants to play basketball",
          "the person who lost a jacket",
          "anyone who finds some clothes in the gym"
        ],
        answer: 1,
        explanation: "The notice is about a jacket that somebody found. The person it belongs to should go to the office."
      },
      {
        id: "a2_r_p1_e3_q4",
        reading_text: sign("🍲 TOMATO SOUP", "Heat slowly for five minutes. Do not boil.<br>Once open, keep in the fridge and eat within two days."),
        text: "What does the label say about the soup?",
        options: [
          "You should eat it soon after you open it.",
          "You can eat it hot or cold.",
          "You have to cook it for a long time."
        ],
        answer: 0,
        explanation: "After you open it, you have to eat it in two days or less."
      },
      {
        id: "a2_r_p1_e3_q5",
        reading_text: email("All members", "Hill Tennis Club", "We need two people to help at the children's tennis day on 4 June. You don't have to play well, but you should enjoy being with kids!"),
        text: "The tennis club wants to find people who",
        options: [
          "are very good at tennis.",
          "want to learn to play tennis.",
          "like spending time with children."
        ],
        answer: 2,
        explanation: "The helpers don't have to play well, but they should 'enjoy being with kids'."
      },
      {
        id: "a2_r_p1_e3_q6",
        reading_text: msg("Lucy", "Hi Emma! I've got two tickets for the concert on Friday. My sister is ill so she can't use hers. Would you like to have it?"),
        text: "Why is Lucy writing to Emma?",
        options: [
          "to ask for information about a concert",
          "to invite her to a concert",
          "to tell her that she can't go to a concert"
        ],
        answer: 1,
        explanation: "Lucy has an extra ticket because her sister is ill, and she is offering it to Emma."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 4",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e4_q1",
        reading_text: sign("SCIENCE MUSEUM", "Entry is free for under-12s.<br>All children must be with an adult."),
        text: "What does this sign say?",
        options: [
          "Children don't pay if they are younger than twelve.",
          "Adults can go in free if they are with a child.",
          "Children over twelve can't visit the museum."
        ],
        answer: 0,
        explanation: "'Free for under-12s' means that children who are eleven or younger don't pay."
      },
      {
        id: "a2_r_p1_e4_q2",
        reading_text: email("Daniel", "Mr Price", "Your story about the old house is excellent, Daniel. I'd like to put it in the school magazine. Is that OK with you? Let me know by Thursday."),
        text: "What does Mr Price want Daniel to do?",
        options: [
          "write a story for the school magazine",
          "finish his homework before Thursday",
          "say if the magazine can use his story"
        ],
        answer: 2,
        explanation: "Daniel has already written the story. Mr Price wants to know if it is OK to put it in the magazine."
      },
      {
        id: "a2_r_p1_e4_q3",
        reading_text: sign("LIFT NOT WORKING", "Please use the stairs next to the café.<br>If you need help, ask at the information desk."),
        text: "What should most people do?",
        options: [
          "wait for the lift next to the café",
          "walk up the stairs",
          "go to the information desk"
        ],
        answer: 1,
        explanation: "The lift doesn't work, so people should use the stairs. Only people who need help should go to the desk."
      },
      {
        id: "a2_r_p1_e4_q4",
        reading_text: msg("Jack", "Sorry Tom, I'm still on the bus. There's a lot of traffic. Go into the cinema and I'll find you inside. Get me some popcorn!"),
        text: "Jack is telling Tom",
        options: [
          "not to wait for him outside.",
          "to take the bus to the cinema.",
          "that he can't see the film."
        ],
        answer: 0,
        explanation: "Jack is going to be late, so he tells Tom to go in. They will meet inside the cinema."
      },
      {
        id: "a2_r_p1_e4_q5",
        reading_text: sign("DRAWING COMPETITION", "Draw your favourite animal!<br>First prize: a day at the zoo for four people.<br>Last day to send us your picture: 30 April."),
        text: "What will the winner get?",
        options: [
          "a picture of an animal",
          "lessons with an artist",
          "a visit to a place with animals"
        ],
        answer: 2,
        explanation: "The first prize is a day at the zoo, which is a place with animals."
      },
      {
        id: "a2_r_p1_e4_q6",
        reading_text: sign("📱 PHONES", "Please turn off your phone before the lesson starts. You can use it again at break time."),
        text: "When can students use their phones?",
        options: [
          "at the start of the lesson",
          "between lessons",
          "only after school"
        ],
        answer: 1,
        explanation: "Phones must be off in the lesson, but students can use them 'at break time', which is between lessons."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 5",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e5_q1",
        reading_text: sign("SUNNY BEACH", "⚠️ Dangerous to swim when the red flag is up."),
        text: "What does this sign mean?",
        options: [
          "It is never safe to swim here.",
          "You shouldn't go into the water if you see a red flag.",
          "You need to bring a red flag when you swim."
        ],
        answer: 1,
        explanation: "It is only dangerous when the red flag is up, so you have to look at the flag before you swim."
      },
      {
        id: "a2_r_p1_e5_q2",
        reading_text: msg("Olga", "Hi Sara, thanks for helping me with my English project yesterday. I got 9 out of 10! Let me buy you an ice cream after school."),
        text: "Why does Olga want to buy Sara an ice cream?",
        options: [
          "because Sara got a good mark",
          "because it is Sara's birthday",
          "because Sara helped her"
        ],
        answer: 2,
        explanation: "Olga says thank you to Sara for helping her with the project. It was Olga who got the good mark."
      },
      {
        id: "a2_r_p1_e5_q3",
        reading_text: sign("🥪 LUNCH MENU", "Sandwich, fruit and a drink: £4.50<br>Add a piece of cake for £1 more."),
        text: "What does the menu say?",
        options: [
          "Cake is not included in the £4.50.",
          "You can have cake or fruit for £4.50.",
          "The drink costs £1."
        ],
        answer: 0,
        explanation: "For £4.50 you get a sandwich, fruit and a drink. If you want cake, you pay £1 more."
      },
      {
        id: "a2_r_p1_e5_q4",
        reading_text: email("All students", "Language Centre", "Anna Bell can't teach on Wednesday because she is ill. Mr Ford will teach her class in Room 6, at the usual time."),
        text: "What is different on Wednesday?",
        options: [
          "the time of the class",
          "the teacher of the class",
          "the subject of the class"
        ],
        answer: 1,
        explanation: "Anna Bell is ill, so Mr Ford will teach the class. The class is at the usual time."
      },
      {
        id: "a2_r_p1_e5_q5",
        reading_text: sign("DOG WALKER WANTED", "Can you walk our dog on weekday mornings before school? He's friendly but very strong!<br>£5 an hour. Call Mrs Lane: 555 0178"),
        text: "The person who does this job has to",
        options: [
          "be free early in the day.",
          "have a dog at home.",
          "work on Saturdays and Sundays."
        ],
        answer: 0,
        explanation: "The job is on 'weekday mornings before school', so the person must be free early from Monday to Friday."
      },
      {
        id: "a2_r_p1_e5_q6",
        reading_text: msg("Ben", "Mum, football finished early so I'm walking to Grandpa's house now. Can you get me from there and not from the sports centre?"),
        text: "What does Ben want his mum to do?",
        options: [
          "drive him to the sports centre",
          "phone his grandpa",
          "pick him up from a different place"
        ],
        answer: 2,
        explanation: "Ben will be at his grandpa's house, so he wants his mum to pick him up there and not at the sports centre."
      }
    ]
  }
];

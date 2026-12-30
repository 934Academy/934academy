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
  },
  {
    title: "Signs, notices and messages – Set 6",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e6_q1",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">CASTLE GARDENS</p><p>🐕 Dogs welcome, but keep them on a lead.</p></div>",
        text: "What does this sign say about dogs?",
        options: ["They must wait outside the gardens.", "They can run freely in the gardens.", "They can come in if you hold them on a lead."],
        answer: 2,
        explanation: "Dogs are welcome, but you have to keep them on a lead."
      },
      {
        id: "a2_r_p1_e6_q2",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">💬 Marta</p><p>Hi Leo! I left my blue jacket at your house last night. Can you bring it to school tomorrow? I need it for the trip on Friday. Thanks!</p></div>",
        text: "What does Marta want Leo to do?",
        options: ["lend her a jacket for the trip", "bring the jacket on Friday", "give her the jacket tomorrow"],
        answer: 2,
        explanation: "The jacket is hers and she wants Leo to bring it to school tomorrow. She needs it on Friday."
      },
      {
        id: "a2_r_p1_e6_q3",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">LIFT NOT WORKING</p><p>Please use the stairs next to the shop.</p></div>",
        text: "What should you do?",
        options: ["walk up or down", "wait next to the shop", "take a different lift"],
        answer: 0,
        explanation: "The lift is broken, so you have to use the stairs."
      },
      {
        id: "a2_r_p1_e6_q4",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">BIKES FOR HIRE</p><p>£5 an hour – £20 all day</p><p>Children under 8: half price</p></div>",
        text: "Which is correct?",
        options: [
          "It is cheaper to pay for the day than for six hours.",
          "Children under eight can hire a bike free.",
          "You can only hire a bike for one hour."
        ],
        answer: 0,
        explanation: "Six hours at £5 is £30, but the whole day is only £20. Children pay half, so it is not free."
      },
      {
        id: "a2_r_p1_e6_q5",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">✉️ To: Class 4B</p><p>There is no swimming class this Thursday because the pool is closed. We will play basketball in the gym, so bring your trainers, not your swimming things!</p><p>Mr Reed</p></div>",
        text: "Why did Mr Reed write this email?",
        options: [
          "to say that Thursday's class is at a different time",
          "to tell students about a change of activity",
          "to ask students to join the basketball team"
        ],
        answer: 1,
        explanation: "The pool is closed, so they will play basketball in the gym instead of swimming."
      },
      {
        id: "a2_r_p1_e6_q6",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">LOST</p><p>Small grey cat, white feet. Answers to the name of Smoky. Last seen in Park Street on Sunday.</p><p>Please call Anna: 0555 314 220</p></div>",
        text: "Who should phone Anna?",
        options: ["someone who wants to buy a cat", "someone who has seen Smoky", "someone who has lost a cat"],
        answer: 1,
        explanation: "Anna has lost her cat and wants to hear from anyone who has seen it."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 7",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e7_q1",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">CITY LIBRARY</p><p>New! Borrow up to 6 books for 3 weeks.</p></div>",
        text: "What is different at the library now?",
        options: ["the price of the books", "the days when it is open", "the number of books you can take home"],
        answer: 2,
        explanation: "The word \"New!\" goes with \"borrow up to 6 books for 3 weeks\"."
      },
      {
        id: "a2_r_p1_e7_q2",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">💬 Dad</p><p>I'm going to be home late today. There's soup in the fridge. Heat it for you and your sister, and don't forget to walk the dog before dinner. See you at 9!</p></div>",
        text: "What should the child do first?",
        options: ["take the dog out", "make some soup", "eat with Dad"],
        answer: 0,
        explanation: "Dad says to walk the dog before dinner."
      },
      {
        id: "a2_r_p1_e7_q3",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">CAFÉ BLU</p><p>Students: show your card and get a free drink with any sandwich.</p></div>",
        text: "Students can get a free drink if they",
        options: ["buy a sandwich.", "bring a friend.", "pay by card."],
        answer: 0,
        explanation: "The drink is free \"with any sandwich\". The card is the student card, not a bank card."
      },
      {
        id: "a2_r_p1_e7_q4",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">MUSEUM SHOP</p><p>Please pay here before you go up to the first floor.</p></div>",
        text: "What do you have to do?",
        options: ["pay on the first floor", "pay before going upstairs", "leave your shopping here"],
        answer: 1,
        explanation: "You must pay here, and then you can go up to the first floor."
      },
      {
        id: "a2_r_p1_e7_q5",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">✉️ From: Kim</p><p>Hi Ben,</p><p>Thanks for the invitation to your party! I'd love to come, but my football match doesn't finish until six. Is it OK if I get there at about half past six?</p><p>Kim</p></div>",
        text: "What is Kim asking Ben?",
        options: ["if the party can start later", "if she can arrive late", "if he can come to her match"],
        answer: 1,
        explanation: "Kim wants to come, but she can only get there at about 6.30."
      },
      {
        id: "a2_r_p1_e7_q6",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">DANGER!</p><p>Ice on path. Walk slowly.</p></div>",
        text: "What does this sign tell you?",
        options: ["You can't walk here in winter.", "Take a different path.", "Be careful when you walk here."],
        answer: 2,
        explanation: "The path is icy, so you have to walk slowly. It doesn't say that it is closed."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 8",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e8_q1",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">FOR SALE</p><p>Boy's bike, red, nearly new. Too small for my son now. £45.</p><p>Tel: 0555 782 116 after 5 p.m.</p></div>",
        text: "Why is the person selling the bike?",
        options: ["It is very old.", "It isn't the right size any more.", "Their son wants a different colour."],
        answer: 1,
        explanation: "The bike is \"too small for my son now\". It is nearly new."
      },
      {
        id: "a2_r_p1_e8_q2",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">💬 Priya</p><p>The cinema is full tonight! 😞 But there are tickets for tomorrow at 7. Shall I buy two? Tell me before 5 because the ticket office closes then.</p></div>",
        text: "What must Priya's friend do before five o'clock?",
        options: ["buy two tickets", "answer Priya's message", "go to the cinema"],
        answer: 1,
        explanation: "Priya will buy the tickets, but she needs an answer before 5."
      },
      {
        id: "a2_r_p1_e8_q3",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">HILL FARM SHOP</p><p>Fresh eggs every day.<br>Closed for lunch 1–2 p.m.</p></div>",
        text: "When can't you buy eggs?",
        options: ["at noon", "at three o'clock", "at half past one"],
        answer: 2,
        explanation: "The shop is closed from one to two."
      },
      {
        id: "a2_r_p1_e8_q4",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">SCHOOL TRIP</p><p>Bring a packed lunch and wear strong shoes. The coach will not wait for late students!</p></div>",
        text: "What must students do on the day of the trip?",
        options: ["be on time", "buy lunch at a café", "wait for other students"],
        answer: 0,
        explanation: "The coach will not wait, so they have to arrive on time. They must bring their own lunch."
      },
      {
        id: "a2_r_p1_e8_q5",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">✉️ To: Tom</p><p>Tom,</p><p>Your guitar lesson is on Wednesday this week, not Tuesday, because I have to go to the dentist. Same time, same place!</p><p>Mrs Hall</p></div>",
        text: "What is different about Tom's lesson?",
        options: ["the day", "the time", "the room"],
        answer: 0,
        explanation: "It is on Wednesday, not Tuesday. The time and the place are the same."
      },
      {
        id: "a2_r_p1_e8_q6",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">QUIET PLEASE</p><p>Exam in this room until 12.30</p></div>",
        text: "What does this notice say?",
        options: ["You can go in quietly now.", "The exam starts at 12.30.", "Don't make a noise before 12.30."],
        answer: 2,
        explanation: "The exam finishes at 12.30, so people outside must be quiet until then."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 9",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e9_q1",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">BUS 14</p><p>This bus does not stop at the hospital on Sundays.</p></div>",
        text: "You can use this bus to go to the hospital",
        options: ["only at the weekend.", "every day.", "from Monday to Saturday."],
        answer: 2,
        explanation: "It doesn't stop at the hospital on Sundays, but it does on the other days."
      },
      {
        id: "a2_r_p1_e9_q2",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">💬 Jack</p><p>Sorry, I can't find your maths book anywhere! I'll look again in my room tonight. If I don't find it, I'll buy you a new one.</p></div>",
        text: "What does Jack say about the book?",
        options: ["He has bought a new one.", "He will try to find it again.", "He gave it back."],
        answer: 1,
        explanation: "He is going to look again tonight. He will only buy a new one if he doesn't find it."
      },
      {
        id: "a2_r_p1_e9_q3",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">STAR GYM</p><p>Under 16? You can only use the gym with an adult.</p></div>",
        text: "Who can't use the gym alone?",
        options: ["a twenty-year-old", "a sixteen-year-old", "a fifteen-year-old"],
        answer: 2,
        explanation: "People under 16 need to be with an adult."
      },
      {
        id: "a2_r_p1_e9_q4",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">TODAY'S SPECIAL</p><p>Fish and rice £8</p><p>Sorry, no chicken today</p></div>",
        text: "What does the menu tell customers?",
        options: ["There is something they can't order.", "The chicken costs £8.", "The fish is finished."],
        answer: 0,
        explanation: "There is no chicken today. The fish and rice is £8."
      },
      {
        id: "a2_r_p1_e9_q5",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">✉️ From: Aunt Rosa</p><p>Dear Lucy,</p><p>I hope you like the scarf! If you don't like the colour, take it back to the shop and change it. The receipt is in the box.</p><p>Love, Aunt Rosa</p></div>",
        text: "What can Lucy do with the scarf?",
        options: ["send it back to her aunt", "change it for a different one", "get another one free"],
        answer: 1,
        explanation: "She can take it to the shop and change it if she doesn't like the colour."
      },
      {
        id: "a2_r_p1_e9_q6",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">PHOTO CLUB</p><p>Meeting moved from Room 6 to Room 9. Start time is still 4 p.m.</p></div>",
        text: "What information is new?",
        options: ["where the meeting is", "when the meeting starts", "who can come to the meeting"],
        answer: 0,
        explanation: "Only the room is different: 9, not 6."
      }
    ]
  },
  {
    title: "Signs, notices and messages – Set 10",
    text_preview: "Six short texts: signs, notices and messages. Choose the correct answer for each one",
    questions: [
      {
        id: "a2_r_p1_e10_q1",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">SWIMMING POOL</p><p>Please have a shower before you get into the water.</p></div>",
        text: "When do you have to have a shower?",
        options: ["before you swim", "after you swim", "before you go home"],
        answer: 0,
        explanation: "The sign asks people to have a shower before they get into the water."
      },
      {
        id: "a2_r_p1_e10_q2",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">💬 Ella</p><p>I'm at the station but my train is 40 minutes late. Don't wait for me outside, it's cold. Go to the café and I'll meet you there!</p></div>",
        text: "Where does Ella want to meet her friend?",
        options: ["in the café", "outside the station", "on the train"],
        answer: 0,
        explanation: "She tells her friend to go to the café because it is cold outside."
      },
      {
        id: "a2_r_p1_e10_q3",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">BOOK FAIR</p><p>All children's books £2 each.<br>Buy 3 and get 1 free!</p></div>",
        text: "How many books can you get if you pay for three?",
        options: ["three", "two", "four"],
        answer: 2,
        explanation: "If you buy three, you get one more free."
      },
      {
        id: "a2_r_p1_e10_q4",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">PLEASE DO NOT FEED THE DUCKS</p><p>Bread makes them ill.</p></div>",
        text: "Why shouldn't you give bread to the ducks?",
        options: ["They aren't hungry.", "It is bad for them.", "It makes the park dirty."],
        answer: 1,
        explanation: "Bread makes the ducks ill."
      },
      {
        id: "a2_r_p1_e10_q5",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:left\"><p style=\"font-weight:700\">✉️ To: All drama students</p><p>The costumes for the school play are here! Come to the hall at lunchtime on Monday to try yours on. If it doesn't fit, Miss Carter can make it bigger or smaller.</p><p>Mr Diaz</p></div>",
        text: "Why should students go to the hall on Monday?",
        options: ["to help Miss Carter make the costumes", "to practise the play", "to see if their costume is the right size"],
        answer: 2,
        explanation: "They have to try their costume on. If it doesn't fit, Miss Carter will change it."
      },
      {
        id: "a2_r_p1_e10_q6",
        reading_text: "<div style=\"border:2px solid var(--color-border);border-radius:8px;padding:1rem;background:var(--color-surface);max-width:340px;text-align:center\"><p style=\"font-weight:700\">MOUNTAIN HOTEL</p><p>Breakfast 7–10.<br>Leaving early? Ask for a breakfast box the night before.</p></div>",
        text: "Who should ask for a breakfast box?",
        options: ["guests who get up late", "guests who leave before seven", "guests who arrive at night"],
        answer: 1,
        explanation: "Breakfast starts at 7, so people who leave earlier can ask for a box."
      }
    ]
  }
];

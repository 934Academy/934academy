export const WRITING_PROMPTS_B1 = [
  {
    type: 'Email',
    icon: '💬',
    desc: 'Responde de forma interactiva siguiendo las indicaciones del mensaje',
    prompts: [
      {
        id: 'b1_w_email_1',
        title: 'Holiday Plans',
        task: `Read this email from your English friend Chris.

From: Chris
Subject: Holiday plans!
"I'm so glad our exams are finished! Tell me about your plans for the summer. Where are you going to go? Who are you going with? What do you want to do there?"

Write an email to Chris answering all the questions.
Write about 100 words.`,
        tips: ['Usa un saludo informal y cercano: Hi Chris, / Dear Chris,', 'Responde obligatoriamente a las tres preguntas del mensaje', 'Usa estructuras de futuro sencillas: I\'m going to go to..., I\'m travelling with...']
      },
      {
        id: 'b1_w_email_2',
        title: 'Birthday Party Invitation',
        task: `Read this email from your classmate Alex.

From: Alex
Subject: My Birthday Party!
"I'm having a party next Saturday afternoon at my house! Can you come? Would you prefer a barbecue in the garden or a pizza party inside? Let me know if you need a ride."

Write an email to Alex.
Write about 100 words.`,
        tips: ['Acepta la invitación mostrando entusiasmo: I\'d love to come!', 'Elige claramente una de las dos opciones propuestas', 'Usa conectores sencillos para unir tus ideas: because, so, but']
      },
      {
        id: 'b1_w_email_3',
        title: 'New Sports Club',
        task: `Read this email from your school friend Taylor.

From: Taylor
Subject: Sports Club
"Our school wants to start a new sports club next month. Which sport do you think is best for students? How often should we practice? Do you want to join it with me?"

Write an email to Taylor.
Write about 100 words.`,
        tips: ['Expresa tu opinión directamente: I think... / In my opinion...', 'Propón una frecuencia de tiempo clara: twice a week, on Mondays', 'Despídete con una frase amistosa: See you soon! / Best, [Your Name]']
      },
      {
        id: "b1_w_email_4",
        title: "The End-of-Year Party",
        task: `Read this email from your English teacher Mrs Lane.

From: Mrs Lane
Subject: Class party
"I would like to organise a party for our class at the end of the year. Would you prefer to have it at school or in the park? What food should we have? What games or activities could we do?"

Write an email to Mrs Lane answering all the questions.
Write about 100 words.`,
        tips: [
          "Escribes a una profesora: usa un tono educado (Dear Mrs Lane, / Best wishes,)",
          "Elige una de las dos opciones y explica por qué: I would prefer to... because...",
          "Para proponer actividades: We could... / It would be fun to..."
        ]
      },
      {
        id: "b1_w_email_5",
        title: "A Friend's Visit",
        task: `Read this email from your English friend Robin.

From: Robin
Subject: My visit!
"Great news! My parents say I can come and stay with you for a week. When is the best time to come? What kind of clothes should I bring? Is there anything special you would like from my country?"

Write an email to Robin answering all the questions.
Write about 100 words.`,
        tips: [
          "Reacciona a la noticia: That's fantastic news! I can't wait to see you!",
          "Para dar consejos: You should bring... / Don't forget...",
          "Contesta a las tres preguntas, una idea en cada párrafo"
        ]
      },
      {
        id: "b1_w_email_6",
        title: "Choosing a Present",
        task: `Read this email from your English friend Jo.

From: Jo
Subject: Help!
"It's my brother's birthday next week and I have no idea what to buy him. He's turning fifteen. Do you think I should get him clothes or something to do with music? Where can I buy it? How should we celebrate the day?"

Write an email to Jo answering all the questions.
Write about 100 words.`,
        tips: [
          "Da tu opinión con seguridad: If I were you, I would...",
          "Compara las dos opciones antes de elegir: ... is better because...",
          "Termina con una frase amable: Let me know what you decide!"
        ]
      },
      {
        id: "b1_w_email_7",
        title: "A School Magazine",
        task: `Read this email from your English teacher Mr Hart.

From: Mr Hart
Subject: New school magazine
"We are planning a new magazine for the school. What topics would students like to read about? Should it be on paper or online? Would you like to help, and what could you do?"

Write an email to Mr Hart answering all the questions.
Write about 100 words.`,
        tips: [
          "Tono educado: Dear Mr Hart, / Thank you for your email",
          "Da ejemplos de temas: sports news, interviews, film reviews",
          "Ofrece tu ayuda: I would be happy to write... / I am good at..."
        ]
      },
      {
        id: "b1_w_email_8",
        title: "Learning Something New",
        task: `Read this email from your English friend Lee.

From: Lee
Subject: Bored!
"I've got a lot of free time this month, so I want to learn something new. Should I learn to cook or to play an instrument? How did you learn your favourite hobby? Do you want to do a course with me?"

Write an email to Lee answering all the questions.
Write about 100 words.`,
        tips: [
          "Recomienda una opción y da un motivo",
          "Usa el pasado para contar cómo aprendiste: I started when I was... / My aunt taught me",
          "Acepta o rechaza la propuesta con una explicación"
        ]
      },
    ]
  },
  {
    type: 'Article',
    icon: '📰',
    desc: 'Escribe para una revista o web escolar con tono personal y entretenido',
    prompts: [
      {
        id: 'b1_w_article_1',
        title: 'My Favourite Hobby',
        task: `You see this notice on an international student website.

Articles wanted!
MY FAVOURITE HOBBY
What is your favourite hobby? Why did you start doing it and how often do you practice? Is it expensive?
Write an article answering these questions.

Write about 100 words.`,
        tips: ['Pon un título corto y llamativo al principio', 'Intenta captar la atención del lector con una pregunta: Do you have a favourite hobby?', 'Usa adjetivos descriptivos de nivel B1: exciting, relaxing, active, fun']
      },
      {
        id: 'b1_w_article_2',
        title: 'The Best Place to Live',
        task: `You see this notice in an English magazine for teenagers.

Articles wanted!
THE PERFECT PLACE
Where is the best town or city to live in your country? What can young people do there? Explain why you like it so much.
Write an article for our magazine.

Write about 100 words.`,
        tips: ['Describe el lugar usando frases claras de localización: It is located in..., It is near...', 'Usa verbos modales de posibilidad y consejo: You can visit, You should see', 'Organiza el contenido dividiéndolo en dos o tres párrafos cortos']
      },
      {
        id: 'b1_w_article_3',
        title: 'Keeping Fit and Healthy',
        task: `You see this notice on your school noticeboard.

Articles wanted!
HEALTHY LIVING
Is it easy for teenagers to stay healthy nowadays? What type of food and exercise are best for young people? Give your advice!
Write an article answering these questions.

Write about 100 words.`,
        tips: ['Usa verbos modales de recomendación: should, shouldn\'t', 'Utiliza vocabulario variado sobre comida y deportes de nivel B1', 'Termina con una conclusión breve o un mensaje de ánimo al lector']
      },
      {
        id: "b1_w_article_4",
        title: "The Perfect Weekend",
        task: `You see this notice on an English-language website.

Articles wanted!
MY PERFECT WEEKEND
What do you like doing at the weekend? Do you prefer to be with friends or family? Would you like weekends to be longer? Why or why not?
Write an article answering these questions and we will put the best ones on our website.

Write about 100 words.`,
        tips: [
          "Empieza con una pregunta que llame la atención: What makes a perfect weekend?",
          "Usa adverbios de frecuencia: usually, hardly ever, from time to time",
          "Termina respondiendo a la última pregunta con tu opinión"
        ]
      },
      {
        id: "b1_w_article_5",
        title: "A Person I Admire",
        task: `You see this notice on an English-language website.

Articles wanted!
SOMEONE SPECIAL
Who do you admire most: a famous person or somebody you know? What has this person done? What can other people learn from them?
Write an article answering these questions and we will put the best ones on our website.

Write about 100 words.`,
        tips: [
          "Preséntalo pronto: The person I admire most is...",
          "Usa el present perfect para sus logros: She has helped... / He has won...",
          "Usa adjetivos de carácter: brave, generous, hard-working, patient"
        ]
      },
      {
        id: "b1_w_article_6",
        title: "Life Without the Internet",
        task: `You see this notice on an English-language website.

Articles wanted!
A DAY WITHOUT THE INTERNET
Could you live without the internet for a day? What would you miss most? What would you do instead?
Write an article answering these questions and we will put the best ones on our website.

Write about 100 words.`,
        tips: [
          "Usa el segundo condicional: If I didn't have the internet, I would...",
          "Da ejemplos concretos de lo que echarías de menos",
          "Dale un toque personal o divertido al final"
        ]
      },
      {
        id: "b1_w_article_7",
        title: "Music in My Life",
        task: `You see this notice on an English-language website.

Articles wanted!
THE POWER OF MUSIC
What kind of music do you listen to? When and where do you listen to it? How does it make you feel?
Write an article answering these questions and we will put the best ones on our website.

Write about 100 words.`,
        tips: [
          "Usa adjetivos variados: relaxing, lively, moving, catchy",
          "Conecta la música con momentos: When I am studying, ...",
          "Evita repetir \"I like\": I'm keen on..., I can't stand..."
        ]
      },
      {
        id: "b1_w_article_8",
        title: "Food and Traditions",
        task: `You see this notice on an English-language website.

Articles wanted!
SPECIAL FOOD
What dish is special in your family or your country? When do people eat it? Is it better to eat at home or in a restaurant? Why?
Write an article answering these questions and we will put the best ones on our website.

Write about 100 words.`,
        tips: [
          "Explica qué lleva el plato: It is made with...",
          "Cuenta cuándo se come: We always have it at Christmas / on Sundays",
          "Da tu opinión y un motivo para la última pregunta"
        ]
      },
    ]
  },
  {
    type: 'Story',
    icon: '📖',
    desc: 'Crea una narración que continúe y dé sentido a la frase inicial obligatoria',
    prompts: [
      {
        id: 'b1_w_story_1',
        title: 'The Unexpected Message',
        task: `Your English teacher has asked you to write a story. Your story must begin with this sentence:

"As soon as I turned on my mobile phone, I saw a very strange message."

Write your story.
Write about 100 words.`,
        tips: ['Escribe la historia en primera persona ("I") porque así empieza la frase obligatoria', 'Usa los tiempos del pasado correctamente: past simple, past continuous y past perfect', 'Añade adverbios de tiempo para secuenciar las acciones: suddenly, then, after that, in the end']
      },
      {
        id: 'b1_w_story_2',
        title: 'A Great Day Out',
        task: `Your English teacher has asked you to write a story. Your story must begin with this sentence:

"When the train arrived at the station, Sam felt very excited."

Write your story.
Write about 100 words.`,
        tips: ['Escribe la historia en tercera persona ("he/she/they") ya que el protagonista es Sam', 'Describe brevemente cómo se siente el personaje o qué ve al bajar del tren', 'Asegúrate de que la historia tenga un principio, un nudo y un desenlace claro']
      },
      {
        id: 'b1_w_story_3',
        title: 'Lost in the City',
        task: `Your English teacher has asked you to write a story. Your story must begin with this sentence:

"I looked at the map, but I realized I was in the wrong place."

Write your story.
Write about 100 words.`,
        tips: ['Plantea un pequeño problema (estar perdido) y cuenta cómo se resolvió', 'Usa conectores temporales para dar fluidez: while, as soon as, when', 'Controla el número de palabras para no alargarte demasiado en la descripción']
      },
      {
        id: "b1_w_story_4",
        title: "The Old Key",
        task: `Your English teacher has asked you to write a story.

Your story must begin with this sentence:
"Sam found an old key at the bottom of the box."

Write about 100 words.`,
        tips: [
          "Piensa antes qué abre la llave y cómo termina la historia",
          "Usa past simple para las acciones y past continuous para el fondo",
          "Conecta los hechos: first, suddenly, after that, in the end"
        ]
      },
      {
        id: "b1_w_story_5",
        title: "The Wrong Bus",
        task: `Your English teacher has asked you to write a story.

Your story must begin with this sentence:
"When I got off the bus, I realised that I was in the wrong place."

Write about 100 words.`,
        tips: [
          "La historia es en primera persona: usa I, me, my",
          "Describe el lugar y cómo te sentías: confused, nervous, lost",
          "Explica cómo se resolvió el problema"
        ]
      },
      {
        id: "b1_w_story_6",
        title: "A Noise in the Night",
        task: `Your English teacher has asked you to write a story.

Your story must begin with this sentence:
"It was three o'clock in the morning when Kate heard a strange noise."

Write about 100 words.`,
        tips: [
          "Crea misterio: It was dark and everybody was sleeping",
          "Usa verbos de percepción: heard, saw, felt, noticed",
          "Un final inesperado hace la historia más interesante"
        ]
      },
      {
        id: "b1_w_story_7",
        title: "The Best Day of the Year",
        task: `Your English teacher has asked you to write a story.

Your story must begin with this sentence:
"As soon as I opened the letter, I knew that it was going to be a great day."

Write about 100 words.`,
        tips: [
          "Decide qué decía la carta y quién la escribió",
          "Usa el past perfect para lo que pasó antes: I had waited for months",
          "Incluye alguna frase de diálogo"
        ]
      },
      {
        id: "b1_w_story_8",
        title: "The Stranger",
        task: `Your English teacher has asked you to write a story.

Your story must begin with this sentence:
"The man on the train smiled at Lucas and gave him a small box."

Write about 100 words.`,
        tips: [
          "No hace falta describirlo todo: céntrate en qué había en la caja",
          "Añade emociones: surprised, curious, worried, excited",
          "Revisa los tiempos verbales: toda la historia va en pasado"
        ]
      },
    ]
  },
  {
    type: 'Review',
    icon: '⭐',
    desc: 'Evalúa un producto cultural o lugar dando tu opinión y recomendación',
    prompts: [
      {
        id: 'b1_w_review_1',
        title: 'A Movie Review',
        task: `You see this notice on an English website for students.

Reviews wanted!
A MOVIE I LOVE
Write a review of a film you watched recently. What is the story about? Why did you enjoy it? Who do you recommend it to?

Write your review.
Write about 100 words.`,
        tips: ['Menciona el género cinematográfico al principio: comedy, action film, sci-fi, horror', 'Usa adjetivos de opinión: entertaining, interesting, excellent, brilliant', 'No cuentes el final de la película para no arruinar la sorpresa (no spoilers)']
      },
      {
        id: 'b1_w_review_2',
        title: 'Great Places to Eat',
        task: `Write a review of a restaurant or café you visited recently for a local tourist guide website. 
Describe the type of food they serve, what the place looks like, and explain why you recommend it.

Write your review.
Write about 100 words.`,
        tips: ['Usa vocabulario sobre comida y servicio: delicious, tasty, friendly staff, fast service', 'Menciona si el precio es adecuado: cheap, expensive, reasonable price', 'Termina recomendando el lugar de forma directa: If you love pizza, you must go there!']
      },
      {
        id: 'b1_w_review_3',
        title: 'A Good Book',
        task: `Your teacher has asked you to write a review of a book you have read recently for the school library blog. 
Say what the book is about and explain why you think other students would enjoy reading it.

Write your review.
Write about 100 words.`,
        tips: ['Resume la trama principal en una o dos frases sin dar demasiados detalles', 'Usa la estructura condicional: If you like adventure stories, you will love this book', 'Menciona el nombre del autor o de los personajes principales si los recuerdas']
      },
      {
        id: "b1_w_review_4",
        title: "A TV Series",
        task: `You see this notice in an English magazine.

Reviews wanted!
A TV SERIES
Have you seen a good TV series recently? What is it about? What did you like or dislike about it? Would you recommend it to people of your age?
The best reviews will appear in next month's magazine.

Write about 100 words.`,
        tips: [
          "Di el título y el género: a comedy, a crime series, a documentary",
          "Cuenta el argumento en presente y sin revelar el final",
          "Termina con una recomendación clara: I would recommend it to..."
        ]
      },
      {
        id: "b1_w_review_5",
        title: "An App or a Video Game",
        task: `You see this notice in an English magazine.

Reviews wanted!
APPS AND GAMES
Which app or video game do you use most? What can you do with it? Is there anything you would like to change? Who would enjoy it?
The best reviews will appear in next month's magazine.

Write about 100 words.`,
        tips: [
          "Explica para qué sirve: It helps you to... / You can use it to...",
          "Da un punto positivo y uno negativo: However, ...",
          "Usa vocabulario del tema: easy to use, graphics, level, free"
        ]
      },
      {
        id: "b1_w_review_6",
        title: "A Concert or a Show",
        task: `You see this notice in an English magazine.

Reviews wanted!
LIVE ON STAGE
Have you been to a concert, a play or a show? Where was it? What was the best moment? Was it good value for money?
The best reviews will appear in next month's magazine.

Write about 100 words.`,
        tips: [
          "Usa el pasado para contar cómo fue",
          "Describe el ambiente: The atmosphere was... / The audience...",
          "Contesta a la pregunta del precio: It was worth it because..."
        ]
      },
      {
        id: "b1_w_review_7",
        title: "A Shop You Like",
        task: `You see this notice in an English magazine.

Reviews wanted!
THE BEST SHOPS
What is your favourite shop? What does it sell? What are the staff and the prices like? Why should our readers visit it?
The best reviews will appear in next month's magazine.

Write about 100 words.`,
        tips: [
          "Di dónde está y qué vende",
          "Describe el servicio: The staff are friendly and helpful",
          "Usa comparativos: It is cheaper than... / It has the best..."
        ]
      },
      {
        id: "b1_w_review_8",
        title: "A Place to Visit",
        task: `You see this notice in an English magazine.

Reviews wanted!
A GREAT DAY OUT
Which park, museum or attraction near you is worth visiting? What can people do there? How long should they stay? Is there anything they should know before they go?
The best reviews will appear in next month's magazine.

Write about 100 words.`,
        tips: [
          "Da información práctica: opening hours, tickets, transport",
          "Usa consejos: You should book in advance / Make sure you...",
          "Resume tu opinión en la última frase"
        ]
      },
    ]
  }
];
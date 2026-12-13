// A2 Key · Writing: Part 6 (email corto, 25 palabras o más) y Part 7 (historia con tres dibujos, 35 o más).
// "images" son los dibujos que ve el alumno; su descripción se guarda con el
// writing para que la teacher sepa qué había en ellos al corregir.
import { STORIES } from '../art.js';

const pictures = (story, descriptions) => story.map((src, i) => ({ src, alt: descriptions[i] }));

const STORY_TASK = `Look at the three pictures.
Write the story shown in the pictures.

Write 35 words or more.`;

export const WRITING_PROMPTS_A2 = [
  {
    type: 'Part 6: Email',
    icon: '✉️',
    desc: 'Short email or note: answer three points in 25 words or more',
    prompts: [
      {
        id: 'a2_w_email_1',
        title: 'Shopping with Robin',
        task: `You are going shopping with your English friend Robin on Saturday.

Write an email to Robin.

Say:
• where you want to meet
• what time you want to meet
• what you want to buy.

Write 25 words or more.`,
        tips: ['Empieza con Hi Robin, y despídete con See you on Saturday! y tu nombre', 'Contesta a los tres puntos: si falta uno, pierdes nota', 'Usa frases útiles: Let\'s meet at..., at ten o\'clock, I want to buy...'],
      },
      {
        id: 'a2_w_email_2',
        title: 'A film at the cinema',
        task: `Read this email from your English friend Jo.

From: Jo
"I'm going to the cinema on Friday with my sister. Would you like to come with us? What kind of films do you like? How can you get to the cinema?"

Write an email to Jo and answer the three questions.

Write 25 words or more.`,
        tips: ['Primero di si puedes ir o no: Yes, I\'d love to! / I\'m sorry, but I can\'t because...', 'Contesta a las tres preguntas', 'Para el transporte: by bus, by bike, on foot, my dad can take me'],
      },
      {
        id: 'a2_w_email_3',
        title: 'I can\'t come to class',
        task: `You can't go to your English class tomorrow.

Write an email to your English friend Sam, who is in the same class.

In your email:
• say why you can't go to the class
• ask Sam about the homework
• say when you will see Sam.

Write 25 words or more.`,
        tips: ['Explica el motivo con because: I can\'t come because...', 'Para preguntar por los deberes: Can you tell me...? / What is the homework?', 'Para el futuro: I will see you on... / See you next...'],
      },
      {
        id: 'a2_w_email_4',
        title: 'A lost jacket',
        task: `You went to your English friend Charlie's house yesterday and you left your jacket there.

Write a note to Charlie.

In your note:
• say where you think you left your jacket
• describe the jacket
• say when you can go to get it.

Write 25 words or more.`,
        tips: ['Usa el pasado: I left my jacket in...', 'Describe el color y cómo es: It is blue and it has big pockets', 'Para quedar: Can I come at...? / I can come on...'],
      },
      {
        id: 'a2_w_email_5',
        title: 'My favourite place',
        task: `Your English friend Alex is going to visit your town.

Write an email to Alex about your favourite place there.

Say:
• what your favourite place is
• why you like it
• what you can do there together.

Write 25 words or more.`,
        tips: ['Empieza con Hi Alex, y di qué lugar es: My favourite place is...', 'Da un motivo con because: I like it because...', 'Para hacer planes: We can... / Let\'s...'],
      },
    ],
  },
  {
    type: 'Part 7: Story',
    icon: '🖼️',
    desc: 'Write the story shown in three pictures in 35 words or more',
    prompts: [
      {
        id: 'a2_w_story_1',
        title: 'The dog in the park',
        task: STORY_TASK,
        images: pictures(STORIES.lostDog, [
          'A girl is playing with her dog and a ball in the park on a sunny day.',
          'The dog runs away after a cat. The girl is sad and shouts.',
          'An older person with glasses has found the dog. The girl is very happy.',
        ]),
        tips: ['Cuenta algo de los tres dibujos', 'Escribe en pasado: played, ran, saw, was', 'Une las frases con One day, then, but, so, in the end'],
      },
      {
        id: 'a2_w_story_2',
        title: 'The picnic',
        task: STORY_TASK,
        images: pictures(STORIES.picnic, [
          'A girl and a boy are having a picnic in the park. The weather is sunny.',
          'It starts to rain and they are surprised.',
          'They have the picnic at home, on the living room floor. It is still raining outside.',
        ]),
        tips: ['Cuenta algo de los tres dibujos', 'Habla del tiempo: It was sunny, but then it started to rain', 'Di cómo se sienten: happy, sad, surprised'],
      },
      {
        id: 'a2_w_story_3',
        title: 'The cake',
        task: STORY_TASK,
        images: pictures(STORIES.cake, [
          'A boy is making a cake in the kitchen.',
          'A dog has eaten the cake. The boy is sad.',
          'The boy and his mum are outside a cake shop. The boy has a new cake.',
        ]),
        tips: ['Cuenta algo de los tres dibujos', 'Puedes poner nombre a los personajes: Tom made a cake for...', 'Verbos útiles en pasado: made, ate, went, bought'],
      },
      {
        id: 'a2_w_story_4',
        title: 'Late for school',
        task: STORY_TASK,
        images: pictures(STORIES.late, [
          'A boy is in bed. The clock says quarter to nine and he is surprised.',
          'The boy runs after the bus, but the bus is leaving.',
          'The boy is at school, but it is closed because it is Sunday.',
        ]),
        tips: ['Cuenta algo de los tres dibujos', 'Verbos útiles en pasado: woke up, ran, missed, arrived, was', 'Termina la historia: In the end, he...'],
      },
      {
        id: 'a2_w_story_5',
        title: 'The broken window',
        task: STORY_TASK,
        images: pictures(STORIES.window, [
          'A boy and a girl are playing football in front of a house.',
          'The ball breaks a window of the house. The children are surprised.',
          'The children give flowers to the woman who lives in the house. She is smiling.',
        ]),
        tips: ['Cuenta algo de los tres dibujos', 'Verbos útiles en pasado: played, broke, said sorry, gave', 'Usa so y because para unir las ideas'],
      },
    ],
  },
];

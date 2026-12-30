// ════════════════════════════════════════════════════════════
// B2 FIRST — READING PART 6 (Gapped text)
// Formato Cambridge: artículo de ~550 palabras del que se han quitado
// 6 frases (huecos 31–36). Hay 7 frases (A–G): sobra una.
// reading_text: marcadores [31]…[36] donde iba cada frase
// sentences:    { letter, text }   ·   answers: { "31": "C", … }
// explanations: una por hueco + "extra" (por qué sobra la frase trampa)
// ════════════════════════════════════════════════════════════

export const EXERCISES_B2_READING_P6 = [

  // ─────────────────────────────────────────────
  // 1
  // ─────────────────────────────────────────────
  {
    title: "The Forgotten Craft of Bookbinding",
    text_preview: "Walk into almost any bookshop today and you will find thousands of books, all produced by machines in enormous printing works.",
    reading_text: `<h2>The Forgotten Craft of Bookbinding</h2>
    <p>Walk into almost any bookshop today and you will find thousands of books, all produced by machines in enormous printing works. [31] Yet a small number of craftspeople still make books entirely by hand, using techniques that have hardly changed in five hundred years.</p>
    <p>Emma Hartley is one of them. She runs a tiny workshop above a bakery in York, where she repairs old books and creates new ones for collectors. The room smells of glue and old paper, and every surface is covered with tools, some of which once belonged to her grandfather. "People often assume the job is mostly about beautiful leather and gold lettering," she says. [32] "In fact, the most important part is something you can't even see: the sewing."</p>
    <p>A hand-made book begins with folded sheets of paper called signatures. Each signature is carefully pierced along the fold and then stitched to the others with strong linen thread. [33] Emma admits that the first time she tried it, as a student, the result fell apart within a week. "Too loose, and the pages slide around. Too tight, and the paper tears. There's no machine that can tell you when it feels right."</p>
    <p>Once the pages are sewn together, the binder glues strips of cloth to the spine and attaches the covers, which are made of thick board. Only then is the book covered in leather or fabric. [34] Emma uses a brass tool heated over a small flame to press gold leaf into the leather, one letter at a time. A single mistake can ruin hours of work, so she practises each title on a scrap of leather first.</p>
    <p>Not surprisingly, hand-made books are expensive. A single volume can take Emma up to forty hours to complete, and her prices reflect that. [35] Many of her customers are ordinary families who want a damaged book, such as an old family Bible or a grandparent's diary, to last for another hundred years. "Those are my favourite jobs," she says. "You're looking after someone's memories."</p>
    <p>Despite the time involved, Emma has no shortage of work. In recent years there has been a growing interest in traditional crafts, and the weekend courses she runs are always fully booked. [36] By the end of the second day, however, each of them goes home with a small notebook they have sewn and bound themselves. "Once people have made one," Emma says, "they never look at a book in quite the same way again."</p>`,
    sentences: [
      { letter: "A", text: "It sounds simple, but getting the tension of the thread exactly right takes years of practice." },
      { letter: "B", text: "Most of the students have never done anything practical with their hands before." },
      { letter: "C", text: "Few of the people who buy them ever stop to wonder how they were put together." },
      { letter: "D", text: "However, she insists that her clients are not only wealthy collectors." },
      { letter: "E", text: "Machines, on the other hand, can now produce a finished paperback in less than a minute." },
      { letter: "F", text: "Those things matter, of course, but they come right at the end of the process." },
      { letter: "G", text: "The final stage is decorating the cover and the spine with the title." }
    ],
    answers: { "31": "C", "32": "F", "33": "A", "34": "G", "35": "D", "36": "B" },
    explanations: {
      "31": "'Them' refers to the thousands of books in the previous sentence, and 'Yet' in the next sentence contrasts machine-made books with books made by hand.",
      "32": "'Those things' refers to the 'beautiful leather and gold lettering' Emma has just mentioned, and 'In fact' introduces what really matters: the sewing.",
      "33": "'It sounds simple' comments on the stitching just described, and the next sentence ('the first time she tried it... fell apart') shows how difficult the tension is.",
      "34": "'The final stage' follows 'Only then is the book covered', and 'the title' is explained by the next sentence about pressing gold leaf 'one letter at a time'.",
      "35": "'However' contrasts with the high prices, and the next sentence gives the examples of clients who are not wealthy collectors: 'ordinary families'.",
      "36": "'The students' are the people on her weekend courses, and 'however' in the next sentence contrasts their lack of practical experience with what they achieve.",
      "extra": "Sentence E contrasts machines with something else ('on the other hand'), but no gap follows a description of hand-made books that it could be contrasted with."
    }
  },

  // ─────────────────────────────────────────────
  // 2
  // ─────────────────────────────────────────────
  {
    title: "Rewilding Britain",
    text_preview: "For centuries, the aim of farming in Britain was to control nature as tightly as possible.",
    reading_text: `<h2>Rewilding Britain</h2>
    <p>For centuries, the aim of farming in Britain was to control nature as tightly as possible: hedges were cut back, wetlands were drained and every field was made to produce as much food as it could. [31] Rewilding, as this approach is known, means stepping back and allowing natural processes to take over again, with as little human interference as possible.</p>
    <p>One of the best-known examples is the Knepp estate in West Sussex. Its owners, Charlie Burrell and Isabella Tree, had been losing money on their farm for years, despite investing in the latest machinery and chemicals. The heavy clay soil was simply too difficult to farm profitably. [32] They sold their machinery, stopped using fertilisers and let the fields grow wild.</p>
    <p>Instead of tractors, the land is now managed by animals. Old breeds of cattle and pigs, along with ponies and deer, are allowed to roam freely across the estate all year round, much as wild herds would have done thousands of years ago. [33] The pigs, for example, dig up the soil with their noses, creating patches of bare ground where new plants can take root, while the cattle push through thick bushes and open up paths for other creatures. Over time, these small disturbances create a patchwork of grassland, scrub and woodland that suits a huge variety of wildlife.</p>
    <p>The results have surprised even the experts. Birds that had almost disappeared from the area, such as nightingales and turtle doves, have returned in large numbers, and rare butterflies have been recorded for the first time in decades. [34] In 2020, white storks raised chicks on the estate, the first to do so in the wild in Britain for over six hundred years.</p>
    <p>Not everyone is enthusiastic, though. [35] They argue that, at a time when the world's population is still growing, it makes no sense to take good farmland out of production. Others worry that animals roaming freely will spread disease or damage neighbouring farms. There are also concerns about what will happen to the people who used to make a living from the land.</p>
    <p>Supporters reply that rewilding and farming do not have to compete. Knepp still earns money by selling meat from its free-roaming animals and by welcoming thousands of visitors who come to see the wildlife and stay in the campsite. [36] For them, the real question is not whether Britain can afford to rewild some of its land, but whether it can afford not to.</p>`,
    sentences: [
      { letter: "A", text: "The most spectacular arrival, however, has been a much larger bird." },
      { letter: "B", text: "Today, however, a growing number of landowners are trying something very different." },
      { letter: "C", text: "Wolves and bears, however, are unlikely to be seen there any time soon." },
      { letter: "D", text: "Its owners say the business is now more secure than it ever was when they were farming." },
      { letter: "E", text: "Each species changes the landscape in its own way." },
      { letter: "F", text: "Some farmers see rewilding as a waste of valuable land." },
      { letter: "G", text: "In 2001, they decided they could no longer carry on in the same way." }
    ],
    answers: { "31": "B", "32": "G", "33": "E", "34": "A", "35": "F", "36": "D" },
    explanations: {
      "31": "'However' contrasts with centuries of controlling nature, and 'something very different' is then named in the next sentence: 'Rewilding, as this approach is known'.",
      "32": "After explaining that the farm was losing money, this sentence gives the moment of decision, and 'They sold their machinery' describes what they did next.",
      "33": "'Each species' refers to the cattle, pigs, ponies and deer just listed, and the next sentence gives examples: 'The pigs, for example...'.",
      "34": "After nightingales, turtle doves and butterflies, 'a much larger bird' introduces the storks in the next sentence.",
      "35": "'They argue' in the next sentence needs a group of people to refer to: 'Some farmers'. It also explains 'Not everyone is enthusiastic'.",
      "36": "It continues the point that Knepp still earns money, and 'For them' in the next sentence refers to the owners.",
      "extra": "Sentence C mentions wolves and bears, but no gap is followed or preceded by a discussion of large predators, and 'however' has nothing to contrast with."
    }
  },

  // ─────────────────────────────────────────────
  // 3
  // ─────────────────────────────────────────────
  {
    title: "The Soundtrack of Commerce",
    text_preview: "Next time you go shopping, try to notice the music playing in the background.",
    reading_text: `<h2>The Soundtrack of Commerce</h2>
    <p>Next time you go shopping, try to notice the music playing in the background. [31] Retailers spend large amounts of time and money choosing it, because they know it can have a powerful effect on how long we stay in a shop and how much we spend there.</p>
    <p>One of the first people to study this scientifically was an American researcher who, in the early 1980s, changed the music in a large supermarket over a period of several weeks. [32] When the music was slow, shoppers walked more slowly through the aisles and, as a result, put more items in their baskets. When it was fast, they hurried round and left sooner, often spending noticeably less. He concluded that it was the speed of the music, rather than the songs themselves, that made the difference.</p>
    <p>Restaurants have found a similar pattern. Fast music encourages diners to chew more quickly, finish their meals and leave, which is useful when there is a queue at the door. [33] An expensive restaurant, on the other hand, is more likely to choose slow, relaxing music to keep customers at their tables, ordering another coffee or a dessert they had not planned to have. Some restaurants even change their playlists during the day, depending on how busy they expect to be.</p>
    <p>Music can even influence what we buy, not just how much. In a well-known experiment in a British supermarket, researchers placed French and German wines of similar price and quality side by side on the same shelf. [34] On days when French accordion music was played, the French wines sold far better, while traditional German music had exactly the opposite effect. The difference was far too large to be explained by chance.</p>
    <p>Perhaps the most surprising finding came when the researchers interviewed shoppers as they left the store. [35] Fewer still believed that it had influenced their choice of wine in any way. Most were convinced they had simply picked the bottle they preferred.</p>
    <p>Some people find this kind of hidden influence worrying. [36] Others argue that it is no different from a shop using attractive lighting or pleasant smells, and that shoppers are always free to walk out without buying anything. Either way, it seems that the songs we hardly notice may be doing more of our shopping than we think.</p>`,
    sentences: [
      { letter: "A", text: "Classical music, for example, makes customers feel that the products are of higher quality." },
      { letter: "B", text: "This is why many fast-food chains play lively, upbeat songs." },
      { letter: "C", text: "They feel that customers should be told when music is being used to persuade them." },
      { letter: "D", text: "On some days he played slow songs, on others fast ones." },
      { letter: "E", text: "Only a small number could remember what kind of music had been playing." },
      { letter: "F", text: "Most of us hardly hear it at all, but that does not mean it is unimportant." },
      { letter: "G", text: "Then they changed the music played in that part of the shop from one day to the next." }
    ],
    answers: { "31": "F", "32": "D", "33": "B", "34": "G", "35": "E", "36": "C" },
    explanations: {
      "31": "'It' refers to the background music, and 'not unimportant' leads into the next sentence: retailers spend a lot of money choosing it.",
      "32": "'He' is the American researcher, and 'slow songs... fast ones' prepares the results that follow: 'When the music was slow... When it was fast...'.",
      "33": "'This is why' follows the idea that fast music makes people leave quickly, and 'on the other hand' in the next sentence contrasts fast-food chains with expensive restaurants.",
      "34": "'They' are the researchers who placed the wines on the shelf, and changing the music 'from one day to the next' explains 'On days when French accordion music was played'.",
      "35": "'Fewer still' in the next sentence needs a small number to compare with: only a few could even remember the music.",
      "36": "'They' refers to the people who find the influence worrying, and 'Others argue' in the next sentence gives the opposite view.",
      "extra": "Sentence A starts with 'for example', but none of the gaps follows a general statement about music and product quality that it could illustrate."
    }
  },

  // ─────────────────────────────────────────────
  // 4
  // ─────────────────────────────────────────────
  {
    title: "The Enigma of the Mary Celeste",
    text_preview: "On 4 December 1872, the crew of a British ship spotted another vessel drifting in the Atlantic Ocean.",
    reading_text: `<h2>The Enigma of the Mary Celeste</h2>
    <p>On 4 December 1872, the crew of a British ship spotted another vessel drifting in the Atlantic Ocean, somewhere between the Azores and the coast of Portugal. It was the Mary Celeste, an American cargo ship that had left New York almost a month earlier. [31] When a small group of sailors rowed across and climbed on board, they discovered that there was nobody there. The ship was completely silent apart from the sound of the wind in the ropes.</p>
    <p>The ship had set off carrying ten people: the captain, Benjamin Briggs, his wife, their two-year-old daughter and a crew of seven experienced sailors. [32] Their clothes and personal belongings were still in their cabins, and there was enough food and fresh water on board to last for six months. Nothing appeared to have been stolen, which made the idea of an attack by pirates seem unlikely.</p>
    <p>At first, the mystery seemed to have a simple explanation. The ship's only lifeboat was missing, which suggested that everyone had left in a hurry. [33] The weather had not been especially bad, and although there was some water below deck, the Mary Celeste was in good enough condition for the British sailors to take her all the way to Gibraltar. Some people even suspected those sailors of foul play, although an official inquiry found no evidence against them.</p>
    <p>Over the following years, the story grew more and more dramatic. In 1884, a young writer called Arthur Conan Doyle, who would later become famous for his Sherlock Holmes stories, published a short story based on the case. In it, he added details such as half-eaten meals and cups of tea still warm on the table. [34] Many people still repeat them today, although they have no basis in fact.</p>
    <p>Historians have since suggested several theories. One of the most convincing concerns the ship's cargo of 1,701 barrels of industrial alcohol. [35] If Captain Briggs had smelled strong fumes coming from the hold, he might have feared an explosion and ordered everyone into the lifeboat until the danger had passed, planning to return once it was safe.</p>
    <p>If that was what happened, something must have gone badly wrong. [36] The tiny boat, carrying ten people and very few supplies, would have been no match for the Atlantic waves in winter. Whatever the truth, the sea has kept its secret for more than 150 years.</p>`,
    sentences: [
      { letter: "A", text: "When the barrels were unloaded, nine of them were found to be empty." },
      { letter: "B", text: "Sea monsters and pirates were also blamed by newspapers at the time." },
      { letter: "C", text: "Not one of them was ever seen again." },
      { letter: "D", text: "Perhaps the rope tying the lifeboat to the ship broke, leaving them unable to get back." },
      { letter: "E", text: "Its sails were partly set, but it was moving in a strange, uncontrolled way." },
      { letter: "F", text: "These invented details were soon being reported as if they were true." },
      { letter: "G", text: "What nobody could understand was why anyone would abandon a perfectly seaworthy ship." }
    ],
    answers: { "31": "E", "32": "C", "33": "G", "34": "F", "35": "A", "36": "D" },
    explanations: {
      "31": "'Its sails' refers to the Mary Celeste, and the strange movement explains why the sailors went over to investigate.",
      "32": "'Them' refers to the ten people just listed, and 'Their clothes and personal belongings' in the next sentence continues the idea that they had disappeared.",
      "33": "It questions the 'simple explanation' of the missing lifeboat, and the next sentence supports it: the weather was not bad and the ship was in good condition.",
      "34": "'These invented details' are the half-eaten meals and warm cups of tea, and 'them' in the next sentence refers back to the details.",
      "35": "Empty barrels of alcohol explain why the captain might have 'smelled strong fumes' in the next sentence.",
      "36": "It describes what 'went badly wrong', and 'The tiny boat' in the next sentence continues the idea of being stuck in the lifeboat.",
      "extra": "Sentence B says these were 'also blamed', but no gap follows a sentence about anything else being blamed, and the theories paragraph is about historians, not newspapers."
    }
  },

  // ─────────────────────────────────────────────
  // 5
  // ─────────────────────────────────────────────
  {
    title: "The Urban Farming Revolution",
    text_preview: "By 2050, around two-thirds of the world's population is expected to live in cities.",
    reading_text: `<h2>The Urban Farming Revolution</h2>
    <p>By 2050, around two-thirds of the world's population is expected to live in cities. [31] Feeding all these people will be one of the great challenges of the century, and some experts believe that part of the answer may be found on the roofs and in the basements of the cities themselves. The idea is not entirely new: during the Second World War, millions of people in Britain grew vegetables in parks and back gardens.</p>
    <p>Urban farms come in many shapes and sizes. Some are simple community gardens where local residents grow vegetables and fruit in raised beds, often on land that was once used as a car park. [32] Inside, plants are stacked on shelves many levels high and grown without soil, their roots sitting in water full of nutrients, under rows of pink LED lights. Some of these farms produce as much lettuce in a year as several hectares of ordinary farmland.</p>
    <p>The advantages are clear. Because the food is grown close to where it is eaten, it does not need to be transported long distances by lorry or plane. [33] Vertical farms also use far less water than traditional fields, since the water is collected and reused again and again, and they need no pesticides because insects cannot get in.</p>
    <p>Yet urban farming has its critics. [34] Lighting and heating an indoor farm uses a great deal of electricity, which can cancel out the environmental benefits if that electricity does not come from renewable sources. Several high-tech farms have already closed because their energy bills became impossible to pay. Building a vertical farm is also extremely expensive, so investors expect high prices for the food it produces.</p>
    <p>There are also limits to what can be grown. Lettuce, herbs and strawberries do very well indoors, because they grow quickly, take up little space and can be sold at a good price. [35] Wheat, rice and potatoes, which provide most of the world's calories, would need far too much room to be grown in this way, and would never make a profit.</p>
    <p>For now, then, urban farms are unlikely to replace traditional agriculture. [36] They give city children the chance to see where their food comes from, they bring neighbours together and they turn grey, unused spaces into places full of life and colour. In a world where more and more people have never seen a vegetable growing, that may be worth a great deal.</p>`,
    sentences: [
      { letter: "A", text: "Others are high-tech 'vertical farms' set up in empty warehouses." },
      { letter: "B", text: "Staple crops are a different matter." },
      { letter: "C", text: "Most of the food they eat, however, is still grown hundreds or even thousands of kilometres away." },
      { letter: "D", text: "Some restaurants now grow their own herbs in small gardens on their roofs." },
      { letter: "E", text: "Their supporters argue, however, that their value cannot be measured only in tonnes of food." },
      { letter: "F", text: "The biggest problem, they say, is energy." },
      { letter: "G", text: "This means it arrives fresher and with a smaller carbon footprint." }
    ],
    answers: { "31": "C", "32": "A", "33": "G", "34": "F", "35": "B", "36": "E" },
    explanations: {
      "31": "'They' refers to the people living in cities, and the distance their food travels explains why feeding them is a challenge.",
      "32": "'Others' contrasts with 'Some are simple community gardens', and 'Inside' in the next sentence needs a building: the warehouses.",
      "33": "'This means' follows from the food not needing to travel far, and 'also' in the next sentence adds another advantage.",
      "34": "'They' are the critics just mentioned, and 'energy' is explained by the next sentence about lighting and heating.",
      "35": "After the crops that grow well indoors, 'a different matter' introduces the staple crops named in the next sentence: wheat, rice and potatoes.",
      "36": "'However' contrasts with 'unlikely to replace traditional agriculture', and the next sentence lists the other kinds of value urban farms have.",
      "extra": "Sentence D is about restaurants growing herbs, but no gap is preceded by a sentence that it continues, and 'Inside' after gap 32 needs a building, not a roof garden."
    }
  },

  // ─────────────────────────────────────────────
  // 6
  // ─────────────────────────────────────────────
  {
    title: "Into the Eye of the Storm",
    text_preview: "Most pilots spend their careers doing everything they can to avoid bad weather.",
    reading_text: `<h2>Into the Eye of the Storm</h2>
    <p>Most pilots spend their careers doing everything they can to avoid bad weather. They change routes, delay departures and warn passengers to keep their seatbelts fastened at the first sign of turbulence. [31] They are the so-called 'hurricane hunters', and their job is to fly directly into the most powerful storms on Earth. The crews, many of whom are part-time volunteers, fly specially strengthened planes packed with scientific equipment.</p>
    <p>The flights are every bit as uncomfortable as they sound. As the plane approaches the centre of the storm, it is thrown around by violent winds and torrential rain, sometimes dropping hundreds of metres in a few seconds. [32] Then, quite suddenly, the turbulence stops and the aircraft enters the eye of the hurricane, a calm circle where the sky may even be clear and blue. Crews describe the moment as like stepping into a vast stadium surrounded by towering walls of cloud.</p>
    <p>Inside the eye, the crew get to work. They drop special instruments attached to small parachutes, which fall slowly through the storm towards the sea. [33] This information is sent back to the plane by radio every second and then passed on to weather forecasters on the ground. A single flight can last more than ten hours and pass through the eye several times.</p>
    <p>Why is all this necessary when satellites can photograph storms from space? [34] They cannot, for example, measure the air pressure at the centre of a hurricane, which is one of the best indicators of how strong it is and how it is likely to develop over the next few days. Planes, by contrast, can collect measurements from inside the storm itself.</p>
    <p>The data collected by the hurricane hunters has helped to make forecasts far more accurate. [35] This gives people more time to prepare their homes and allows the authorities to evacuate only the areas that are really in danger, rather than whole coastlines. Fewer unnecessary evacuations also mean that people are more likely to take warnings seriously.</p>
    <p>Not surprisingly, people often ask the crews whether they are afraid. [36] What they fear far more, they say, is a storm reaching the coast without warning because nobody was able to study it in time.</p>`,
    sentences: [
      { letter: "A", text: "The answer is that satellites can only show part of the picture." },
      { letter: "B", text: "For one small group of crews in the United States, however, the worse the weather, the better." },
      { letter: "C", text: "Most reply that they trust their aircraft and their training completely." },
      { letter: "D", text: "As they fall, these measure the temperature, pressure, humidity and wind speed." },
      { letter: "E", text: "Only a few people in the world have been trained to do this job." },
      { letter: "F", text: "Anything that has not been tied down can fly across the cabin." },
      { letter: "G", text: "Forecasters can now predict where a storm will reach land far more precisely than in the past." }
    ],
    answers: { "31": "B", "32": "F", "33": "D", "34": "A", "35": "G", "36": "C" },
    explanations: {
      "31": "'However' contrasts these crews with ordinary pilots who avoid bad weather, and 'They are the so-called hurricane hunters' in the next sentence names them.",
      "32": "It adds another detail of the violent part of the flight, which contrasts with 'Then, quite suddenly, the turbulence stops'.",
      "33": "'They' and 'these' refer to the instruments on parachutes, and 'This information' in the next sentence refers to the measurements.",
      "34": "It answers the question in the previous sentence, and 'They cannot, for example...' gives an example of what satellites cannot show.",
      "35": "It gives an example of more accurate forecasts, and 'This gives people more time to prepare' follows from knowing where the storm will hit.",
      "36": "It answers the question 'whether they are afraid', and 'What they fear far more' in the next sentence contrasts with their confidence.",
      "extra": "Sentence E refers to 'this job', but the only gap before the job is described (31) is followed by 'They are the so-called hurricane hunters', which needs a group of crews to refer to."
    }
  },

  // ─────────────────────────────────────────────
  // 7
  // ─────────────────────────────────────────────
  {
    title: "The Wolves of Yellowstone",
    text_preview: "In the early twentieth century, the grey wolf was seen as a dangerous pest in the United States.",
    reading_text: `<h2>The Wolves of Yellowstone</h2>
    <p>In the early twentieth century, the grey wolf was seen as a dangerous pest in the United States. Farmers feared for their animals, and hunters were paid by the government to kill as many wolves as they could, even inside Yellowstone, America's oldest national park. [31] For the next seventy years, the park was without its top predator. Few people at the time imagined that this would end up changing the landscape itself.</p>
    <p>Without wolves to hunt them, elk multiplied rapidly. Large herds spent the winter in the river valleys, where they ate the young willow and aspen trees before they had a chance to grow. [32] As the trees disappeared, so did the songbirds that nested in them and the beavers that depended on them for food and building material. Ecologists noticed that even the rivers were changing, becoming wider and shallower as their banks were washed away.</p>
    <p>In 1995, after years of argument, scientists brought fourteen wolves from Canada and released them in the park. More followed a year later, and the animals soon began to form packs and raise cubs. [33] Ranchers living near the park were furious, fearing that the wolves would leave Yellowstone and attack their cattle and sheep. Their fears were not entirely unfounded: over the following years, a small number of farm animals were killed.</p>
    <p>What happened next has become one of the most famous stories in ecology. The wolves killed some elk, of course, but their most important effect was on the way the elk behaved. [34] In areas where the trees were no longer being eaten, willows and aspens began to grow again, some of them reaching several metres in height within a few years.</p>
    <p>The changes spread through the whole ecosystem. [35] Their dams slowed the flow of the rivers and created new ponds, which in turn provided homes for fish, frogs, otters and birds. Scientists began to describe the process as a 'trophic cascade', in which a change at the top of the food chain affects every level below it.</p>
    <p>Some researchers now believe that this story has been simplified. [36] Even so, few people doubt that bringing back the wolves has made Yellowstone a richer and more varied place than it was before. Today, visitors come from all over the world in the hope of catching a glimpse of a wolf pack.</p>`,
    sentences: [
      { letter: "A", text: "With more trees along the rivers, beavers returned." },
      { letter: "B", text: "The last two wolves in the park were shot in 1926." },
      { letter: "C", text: "Today, wolves can be found in several other national parks as well." },
      { letter: "D", text: "Not everyone welcomed the new arrivals, however." },
      { letter: "E", text: "They point out that a series of dry years and a rise in the number of bears and human hunters also reduced the elk population." },
      { letter: "F", text: "Over time, the banks of many rivers became almost bare." },
      { letter: "G", text: "Afraid of being caught in the open, they began to avoid narrow valleys, where they could easily be trapped." }
    ],
    answers: { "31": "B", "32": "F", "33": "D", "34": "G", "35": "A", "36": "E" },
    explanations: {
      "31": "It gives the moment when wolves disappeared from the park, and 'For the next seventy years' takes us from 1926 to the 1990s.",
      "32": "It describes the result of the elk eating the young trees, and 'As the trees disappeared' in the next sentence continues the idea.",
      "33": "'The new arrivals' are the wolves just released, and 'Ranchers... were furious' gives an example of people who did not welcome them.",
      "34": "'They' are the elk, and avoiding certain valleys explains the next sentence: 'In areas where the trees were no longer being eaten...'.",
      "35": "It gives an example of the changes spreading, and 'Their dams' in the next sentence needs the beavers.",
      "36": "'They' are the researchers who believe the story is simplified, and 'Even so' in the next sentence answers their objection.",
      "extra": "Sentence C talks about other national parks, but the text is only about Yellowstone, and 'as well' has nothing to add to in any gap."
    }
  },

  // ─────────────────────────────────────────────
  // 8
  // ─────────────────────────────────────────────
  {
    title: "Secrets of the Parisian Catacombs",
    text_preview: "Beneath the busy streets of Paris lies a hidden world of tunnels stretching for hundreds of kilometres.",
    reading_text: `<h2>Secrets of the Parisian Catacombs</h2>
    <p>Beneath the busy streets of Paris lies a hidden world of tunnels stretching for hundreds of kilometres. [31] For centuries, the limestone used to build much of the city was dug out from underground, leaving huge empty spaces beneath homes, shops and churches. Occasionally the ground gave way, and whole streets collapsed into the holes below. After one such collapse in 1774, the authorities ordered a full inspection of the old quarries.</p>
    <p>By the late eighteenth century, Paris had another serious problem. The city's cemeteries were dangerously overcrowded, and people living nearby complained of terrible smells. [32] The authorities decided that the bones had to be moved somewhere else, and the empty quarries offered the perfect solution. In one cemetery, the ground had risen several metres above the surrounding streets because of the sheer number of people buried there.</p>
    <p>The work began in 1786 and continued, on and off, for decades. [33] Priests walked beside the carts, singing prayers for the dead as the slow procession made its way through the dark streets towards the entrance to the tunnels. Emptying the largest cemetery alone took well over a year.</p>
    <p>In total, the remains of around six million people were placed underground. At first they were simply piled up, but later workers arranged the skulls and bones into decorative walls and patterns, with signs and poems carved into the stone. [34] Since then, millions of tourists have walked through its silent passages, many of them queueing for hours to get in. A sign at the entrance warns them: 'Stop! This is the empire of death.'</p>
    <p>Visitors, however, see only a tiny fraction of the network. [35] Despite this, groups of explorers known as 'cataphiles' regularly enter through hidden entrances, spending whole nights underground. Some hold parties or concerts in the larger rooms, while others simply enjoy the silence. The police have a special unit whose job is to find them and escort them back to the surface.</p>
    <p>For the police who patrol the tunnels, these visits are a constant concern. Many passages are flooded, some are unstable, and there is no mobile phone signal. [36] Every year, a few explorers have to be rescued after getting lost in the maze of identical corridors. For the cataphiles, however, that sense of danger is part of the attraction.</p>`,
    sentences: [
      { letter: "A", text: "To avoid upsetting the public, the bones were transported at night in carts covered with black cloth." },
      { letter: "B", text: "It is also extremely easy to become disoriented in the dark." },
      { letter: "C", text: "Most of them are the remains of old quarries." },
      { letter: "D", text: "In the early nineteenth century, part of this underground cemetery was opened to visitors." },
      { letter: "E", text: "The bones of several famous writers were also brought here." },
      { letter: "F", text: "The rest has been closed to the public for decades, and entering it is against the law." },
      { letter: "G", text: "Some even blamed them for spreading disease." }
    ],
    answers: { "31": "C", "32": "G", "33": "A", "34": "D", "35": "F", "36": "B" },
    explanations: {
      "31": "'Them' refers to the tunnels, and 'old quarries' is explained by the next sentence about digging out the limestone.",
      "32": "'Them' refers to the overcrowded cemeteries, and 'even' adds a more serious complaint to the bad smells.",
      "33": "It describes how the work was done, and 'the carts' and 'the slow procession' in the next sentence refer back to this sentence.",
      "34": "'Since then' in the next sentence needs a moment in time: the opening to visitors in the early nineteenth century. 'Its silent passages' refers to the underground cemetery.",
      "35": "'The rest' is the part of the network that visitors don't see, and 'Despite this' in the next sentence contrasts the ban with the explorers who enter anyway.",
      "36": "'Also' adds another danger to the flooding and lack of signal, and getting disoriented explains why explorers get lost.",
      "extra": "Sentence E could seem to fit after gap 34's paragraph, but 'Since then' needs an event in time, and no paragraph mentions famous people."
    }
  },

  // ─────────────────────────────────────────────
  // 9
  // ─────────────────────────────────────────────
  {
    title: "The Coral Architects",
    text_preview: "At first glance, a coral reef looks like an underwater garden full of colourful plants.",
    reading_text: `<h2>The Coral Architects</h2>
    <p>At first glance, a coral reef looks like an underwater garden full of colourful plants swaying gently in the current. [31] Each reef is built by billions of tiny creatures called polyps, many of them no bigger than a grain of rice, which are related to jellyfish and sea anemones. Together, they create some of the largest structures ever built by living things, larger even than any human city.</p>
    <p>A polyp has a soft body and a ring of tentacles around its mouth, which it uses to catch passing plankton, usually at night. [32] When a polyp dies, its skeleton remains, and new polyps build on top of it. In this way the reef grows slowly, layer by layer, sometimes by only a few millimetres a year. The largest reefs on Earth have taken thousands of years to form. Some species grow in the shape of branches, while others form huge, rounded boulders.</p>
    <p>Most reef-building corals also depend on a remarkable partnership. [33] Like all plants, these algae use sunlight to produce food, and they share much of it with the coral. In return, the coral gives them a safe place to live and the nutrients they need. This is why most reefs are found in shallow, clear water where plenty of light can reach them.</p>
    <p>The algae are also responsible for the corals' bright colours. [34] If the sea becomes too warm for too long, the corals push the algae out of their bodies, and they turn completely white, a process known as bleaching. From a boat, a badly bleached reef can look almost like a field covered in snow.</p>
    <p>Bleached corals are not dead, but they are starving. [35] Scientists are particularly worried because periods of unusually warm water are becoming more frequent and lasting longer as the oceans heat up, leaving the corals less and less time to recover between them. On some reefs, more than half of the corals have died in a single summer.</p>
    <p>Losing reefs would be a disaster that went far beyond the corals themselves. [36] They also protect coastlines from storms and waves, and they provide food and income for hundreds of millions of people around the world. Several medicines have also been developed from substances found in reef creatures, and scientists believe many more are waiting to be discovered.</p>`,
    sentences: [
      { letter: "A", text: "To protect itself, it builds a hard skeleton of limestone around its body." },
      { letter: "B", text: "Some species of fish feed on the coral itself." },
      { letter: "C", text: "Although they cover less than one per cent of the ocean floor, reefs are home to around a quarter of all marine species." },
      { letter: "D", text: "In fact, corals are not plants at all, but animals." },
      { letter: "E", text: "This relationship, however, is extremely sensitive to temperature." },
      { letter: "F", text: "Living inside their tissues are microscopic algae." },
      { letter: "G", text: "If the water cools down quickly enough, the algae can return, but if the heat continues, the corals eventually die." }
    ],
    answers: { "31": "D", "32": "A", "33": "F", "34": "E", "35": "G", "36": "C" },
    explanations: {
      "31": "'In fact' corrects the idea that reefs are gardens of plants, and the next sentence explains what the animals are: polyps.",
      "32": "'It' refers to the polyp, and 'its skeleton' in the next sentence needs the skeleton to have been mentioned.",
      "33": "It introduces the 'remarkable partnership', and 'these algae' in the next sentence refers back to the algae.",
      "34": "'This relationship' is the partnership between coral and algae, and 'however' leads to the danger described next: water that is too warm.",
      "35": "It explains what happens to 'starving' corals, and the next sentence explains why scientists worry: the warm periods are becoming more frequent.",
      "36": "It explains why losing reefs would be a disaster, and 'They also protect coastlines' in the next sentence adds more reasons.",
      "extra": "Sentence B is about fish eating coral, but if it went in gap 36, 'They also protect coastlines' would refer to the fish, which makes no sense."
    }
  },

  // ─────────────────────────────────────────────
  // 10
  // ─────────────────────────────────────────────
  {
    title: "The Audiobook Boom",
    text_preview: "For most of history, reading a book meant holding it in your hands.",
    reading_text: `<h2>The Audiobook Boom</h2>
    <p>For most of history, reading a book meant holding it in your hands and following the words on the page with your eyes. [31] Audiobooks are now one of the fastest-growing areas of publishing, and millions of people listen to novels and biographies while driving, cooking or going for a run. Sales have risen steadily for more than a decade, even in years when printed books have struggled.</p>
    <p>Recorded books are not a new idea. In the 1930s, organisations for blind people began recording books onto records so that they too could enjoy literature. [32] Listening to a whole novel meant carrying around a large box of tapes and changing them every hour or so, which put many people off. For those who could no longer read printed books, however, the recordings were a lifeline.</p>
    <p>What changed everything was the smartphone. [33] Subscription services now offer hundreds of thousands of titles, which can be downloaded in seconds and listened to anywhere, from a crowded train to a quiet beach. Many people also discovered audiobooks through podcasts, which got them used to listening to long stories through headphones.</p>
    <p>The quality of the recordings has also improved enormously. Publishers now hire well-known actors to narrate their books, and some authors insist on reading their own work. [34] A good narrator can bring characters to life by giving each one a different voice, while a poor one can make even the most exciting story seem dull. Some recordings have even won awards in their own right.</p>
    <p>Not everyone is convinced, however. [35] They argue that it is impossible to concentrate properly on a complex book while doing something else at the same time, and that listeners miss details that readers would notice. Others feel that hearing a story in someone else's voice takes away the pleasure of imagining the characters for yourself.</p>
    <p>Research suggests the difference may be smaller than they think, at least for most stories. [36] And for people who struggle with reading, or who simply have no time to sit down with a book, audiobooks may be the only way to enjoy literature at all. Some teachers have even started using them in class to help reluctant readers follow a text.</p>`,
    sentences: [
      { letter: "A", text: "Listeners often say that the performance matters as much as the book itself." },
      { letter: "B", text: "That is no longer necessarily the case." },
      { letter: "C", text: "Several studies have found that people understand and remember a story just as well whether they read it or hear it." },
      { letter: "D", text: "Later, audiobooks were sold on cassettes, but they were bulky and expensive." },
      { letter: "E", text: "E-books, on the other hand, have not grown as quickly as many experts predicted." },
      { letter: "F", text: "Some teachers and critics insist that listening to a book is not the same as reading it." },
      { letter: "G", text: "Suddenly, people had a device in their pocket that could store an entire library." }
    ],
    answers: { "31": "B", "32": "D", "33": "G", "34": "A", "35": "F", "36": "C" },
    explanations: {
      "31": "'That' refers to reading as holding a book and following the words, and the next sentence describes the new situation: audiobooks.",
      "32": "'Later' moves on from the 1930s, and 'cassettes' explains 'a large box of tapes' in the next sentence.",
      "33": "It explains why the smartphone 'changed everything', and the next sentence describes the services that this made possible.",
      "34": "It follows the point about actors and authors narrating, and the next sentence explains why the performance matters so much.",
      "35": "'They argue' in the next sentence needs a group of people: 'Some teachers and critics'. It also explains 'Not everyone is convinced'.",
      "36": "It gives the research mentioned before the gap, and 'And for people who struggle with reading' adds a final argument.",
      "extra": "Sentence E contrasts e-books with something ('on the other hand'), but no gap follows a sentence about a type of book whose growth could be compared."
    }
  },

  // ─────────────────────────────────────────────
  // 11
  // ─────────────────────────────────────────────
  {
    title: "The World's Most Mysterious Manuscript",
    text_preview: "In 1912, a book dealer called Wilfrid Voynich bought a collection of old manuscripts from a religious college near Rome.",
    reading_text: `<h2>The World's Most Mysterious Manuscript</h2>
    <p>In 1912, a book dealer called Wilfrid Voynich bought a collection of old manuscripts from a religious college near Rome. [31] It contained around 240 pages of handwritten text, illustrated with strange drawings of plants, stars and human figures, and it had no title or author's name. Voynich spent the rest of his life trying to discover what it was, without success.</p>
    <p>The problem was that nobody could read it. [32] Some of the characters look a little like Latin letters, but most of them do not appear in any other document in the world. Even so, the writing flows smoothly, as if whoever wrote it knew the script well. Some words appear far more often than others, just as they would in a real language.</p>
    <p>For more than a century, experts have tried to crack the code. During the Second World War, some of the best codebreakers in the United States spent years studying the pages in their free time. [33] More recently, computer scientists have used powerful software to search for patterns in the text, with similarly disappointing results. Every few years someone announces that the mystery has finally been solved, but so far every claimed solution has been rejected by other experts.</p>
    <p>The pictures have not helped much either. [34] Many of the plants drawn on its pages, however, do not seem to match any species known to science, and nobody knows what the circular diagrams of stars are meant to show. Other pages show groups of women bathing in pools connected by strange tubes, which only add to the confusion.</p>
    <p>For a long time, many people believed the manuscript was a clever hoax, perhaps created by Voynich himself to make money. [35] In 2009, tests on the animal skin it is written on showed that it was made in the early fifteenth century, hundreds of years before Voynich was born. Whatever the manuscript is, it is not a modern forgery.</p>
    <p>Today the manuscript is kept at Yale University in the United States, and every page can be viewed online for free. [36] So far, though, the book has refused to give up its secrets, and it remains as mysterious as the day Voynich first opened it. Some scholars now believe the answer may never be found, while others are convinced it is only a matter of time.</p>`,
    sentences: [
      { letter: "A", text: "Scientific evidence, however, has ruled out this possibility." },
      { letter: "B", text: "None of them managed to translate a single word." },
      { letter: "C", text: "One of them was unlike anything he had ever seen." },
      { letter: "D", text: "They were finally able to read the first page in 1945." },
      { letter: "E", text: "As a result, thousands of amateur codebreakers around the world have joined the search for an answer." },
      { letter: "F", text: "The text is written in a script that has never been identified." },
      { letter: "G", text: "At first sight, the manuscript appears to be a kind of guide to herbs and medicines." }
    ],
    answers: { "31": "C", "32": "F", "33": "B", "34": "G", "35": "A", "36": "E" },
    explanations: {
      "31": "'Them' refers to the old manuscripts, and 'It contained' in the next sentence describes this particular one.",
      "32": "It explains why nobody could read it, and 'the characters' in the next sentence refers to the unknown script.",
      "33": "'Them' refers to the codebreakers, and 'similarly disappointing results' in the next sentence shows that they failed too.",
      "34": "'At first sight' prepares the contrast with 'however' in the next sentence: the plants do not match any known species.",
      "35": "'This possibility' is the hoax theory, and the 2009 tests in the next sentence are the scientific evidence.",
      "36": "'As a result' follows from the pages being available online, and 'though' in the next sentence contrasts the effort with the lack of success.",
      "extra": "Sentence D says the codebreakers could read a page, which contradicts 'nobody could read it' and 'similarly disappointing results'."
    }
  },

  // ─────────────────────────────────────────────
  // 12
  // ─────────────────────────────────────────────
  {
    title: "Preserving the Starry Night",
    text_preview: "Vincent van Gogh painted The Starry Night in June 1889, while he was a patient at a hospital in the south of France.",
    reading_text: `<h2>Preserving the Starry Night</h2>
    <p>Vincent van Gogh painted The Starry Night in June 1889, while he was a patient at a hospital in the south of France. [31] Today the painting hangs in the Museum of Modern Art in New York, where it is seen by millions of visitors every year and is one of the most photographed works of art in the world. Interestingly, Van Gogh himself was not particularly pleased with the result.</p>
    <p>Keeping such a famous painting in good condition is a constant challenge. [32] Over time, light, changes in temperature and even the breath of the crowds can slowly damage the paint and the canvas, and the effects are often impossible to reverse. Even the vibrations caused by traffic outside the building are monitored.</p>
    <p>Light is one of the biggest dangers. Some of the pigments Van Gogh used were not very stable, and certain reds and yellows in his paintings have faded or darkened since he used them. [33] For this reason, museums carefully control the type and strength of the lighting in their galleries, and many paintings are protected by special glass that filters out harmful rays. Visitors are also asked not to use the flash on their cameras.</p>
    <p>Temperature and humidity matter too. [34] To prevent this, the air in the gallery is kept at the same conditions day and night, all year round, by a system that constantly measures and adjusts it. Even small changes, if they happen often enough, can cause lasting damage.</p>
    <p>Every so often, conservators also need to carry out more delicate work. Over the decades, layers of varnish and dirt can build up on the surface of a painting, making the colours look yellow and flat. [35] Every step is photographed and recorded, so that future experts will know exactly what was done and why. The work is so delicate that a conservator may spend a whole day cleaning an area no bigger than a postage stamp.</p>
    <p>Because of all these risks, The Starry Night very rarely leaves New York. [36] For most people, then, the only way to see Van Gogh's swirling sky in person is to travel to the museum themselves. Many are surprised by how small it is: the canvas measures less than a metre across.</p>`,
    sentences: [
      { letter: "A", text: "Requests to borrow it for exhibitions in other countries are almost always refused." },
      { letter: "B", text: "Like all objects, paintings change as they age." },
      { letter: "C", text: "Visitors are allowed to touch the frame but not the canvas." },
      { letter: "D", text: "Removing them is a slow process that can take months and is done with tiny cotton swabs." },
      { letter: "E", text: "The swirling sky was based on the view from his bedroom window, although he painted it from memory." },
      { letter: "F", text: "If the air becomes too dry or too damp, the canvas can expand and shrink, causing the paint to crack." },
      { letter: "G", text: "Researchers have found that strong light can speed up these changes." }
    ],
    answers: { "31": "E", "32": "B", "33": "G", "34": "F", "35": "D", "36": "A" },
    explanations: {
      "31": "'His bedroom window' refers to Van Gogh at the hospital, and the sentence continues the story of how the painting was made before the text moves to the present.",
      "32": "It introduces the general idea that paintings age, and the next sentence lists what causes the damage.",
      "33": "'These changes' are the fading and darkening of the colours, and 'For this reason' in the next sentence explains why museums control the light.",
      "34": "It explains the danger of humidity, and 'To prevent this' in the next sentence refers to the canvas expanding and cracking.",
      "35": "'Them' refers to the layers of varnish and dirt, and 'Every step' in the next sentence refers to the removal process.",
      "36": "It explains 'very rarely leaves New York', and 'then' in the next sentence draws the conclusion.",
      "extra": "Sentence C contradicts the idea of a museum protecting the painting from visitors, and no gap is followed by anything about touching."
    }
  },
  {
    title: "The Seed Vault",
    text_preview: "Deep inside a frozen mountain in the Arctic, the world keeps a copy of its most important plants...",
    reading_text: `<h2>The Seed Vault</h2>
<p>On an island halfway between Norway and the North Pole, a narrow concrete entrance sticks out of the side of a mountain. There is no sign, and visitors are not allowed in. [31] It is the Svalbard Global Seed Vault, and it contains more than a million packets of seeds from almost every country on Earth.</p>
<p>The idea behind it is simple. Around the world there are about 1,700 seed banks, where scientists keep examples of the plants that we depend on for food. These collections are more fragile than you might imagine. [32] When that happens, varieties of wheat or rice that farmers developed over thousands of years can be lost overnight. Svalbard is the back-up copy.</p>
<p>The location was chosen with great care. The vault lies more than a hundred metres inside the mountain, where the rock is permanently frozen. [33] The site is also high enough above the sea to remain dry if all the ice in the world were to melt, and the island has very few earthquakes.</p>
<p>Each country remains the owner of the seeds that it sends. They arrive in sealed boxes, which the staff are not permitted to open. [34] As a result, boxes from countries that are hardly on speaking terms sit peacefully side by side on the same shelves.</p>
<p>Most people assumed that nobody would need to take anything out for centuries. They were wrong. In 2015, only seven years after the opening, scientists asked for some of their boxes back. [35] The seeds were planted in Lebanon and Morocco, and grew well. Two years later, the researchers were able to return fresh ones to Svalbard, and the gaps on the shelves were filled.</p>
<p>The vault has not been without its problems. During an unusually warm autumn, water got into the entrance tunnel and froze there. [36] They have since made the walls waterproof and moved some of the equipment that produced heat. It was an uncomfortable reminder that even a mountain in the Arctic is not completely safe from a changing climate.</p>`,
    sentences: [
      {
        letter: "A",
        text: "Some have been destroyed by wars and floods, and others by something as ordinary as a broken freezer."
      },
      {
        letter: "B",
        text: "Yet what lies behind that door may one day save millions of lives."
      },
      {
        letter: "C",
        text: "Their own collection, in the Syrian city of Aleppo, could no longer be reached because of the war."
      },
      {
        letter: "D",
        text: "No seeds were damaged, but the incident worried the engineers."
      },
      {
        letter: "E",
        text: "It works, in other words, rather like the safe of a bank."
      },
      {
        letter: "F",
        text: "Most of them prefer to visit in summer, when it is light all night."
      },
      {
        letter: "G",
        text: "Even if the electricity failed, the seeds would stay cold for many years."
      }
    ],
    answers: {
      "31": "B",
      "32": "A",
      "33": "G",
      "34": "E",
      "35": "C",
      "36": "D"
    },
    explanations: {
      "31": "\"That door\" refers to the entrance in the first sentence, and \"It is the... Seed Vault\" explains what lies behind it.",
      "32": "\"Some... others\" refers to \"these collections\", and \"When that happens\" refers to their being destroyed.",
      "33": "It gives the consequence of the rock being permanently frozen.",
      "34": "The staff can't open the boxes, just as a bank doesn't open what its customers keep in its safe.",
      "35": "\"Their own collection\" belongs to the scientists who asked for their boxes back, and explains why they did it.",
      "36": "\"The incident\" is the water in the tunnel. \"They have since...\" refers to the engineers.",
      extra: "The text says that visitors are not allowed in, so this sentence doesn't fit anywhere."
    }
  },
  {
    title: "The Rise of the Tiny House",
    text_preview: "More and more people are choosing to live in homes no bigger than a garage...",
    reading_text: `<h2>The Rise of the Tiny House</h2>
<p>When Megan Hollis tells people that her house is eighteen square metres, they usually think that they have misheard. 'They say, you mean your kitchen,' she laughs. [31] There is a kitchen, a bathroom, a sofa that hides a desk, and a bed under the roof that she reaches by a ladder. The entire building sits on wheels.</p>
<p>Megan is part of what has become known as the tiny house movement. It began in the United States and grew rapidly after the financial crisis of 2008, when many families could no longer afford their homes. [32] Today, however, a good number of the people who join have well-paid jobs and could easily rent something larger.</p>
<p>So what is the attraction? Money is certainly part of the answer. A tiny house costs a fraction of the price of an ordinary one, and it is cheap to heat. [33] Without a large debt to the bank, they can work less, travel more or change career. Megan herself used to be an accountant. She now makes furniture three days a week and spends the rest of her time as she pleases.</p>
<p>There is a price to pay, of course. Before moving in, she had to get rid of about eighty per cent of what she owned. [34] In the end she kept twenty of them, and she has a strict rule: if a new one comes in, an old one has to go out.</p>
<p>Living with another person in such a space presents a different challenge. Couples who have tried it say that you learn to be tidy, and you learn to be honest. [35] One pair told me that they had solved the problem by agreeing that whoever was wearing headphones was officially 'not at home'.</p>
<p>The greatest difficulty, though, is often a legal one. In many places the law says nothing about houses on wheels, or treats them as caravans that can be used only for holidays. [36] Some towns have begun to change the rules, in the hope that tiny houses might help young people who can't afford anything else. Megan, who has had to move three times, is optimistic. 'They'll catch up with us eventually,' she says.</p>`,
    sentences: [
      {
        letter: "A",
        text: "But ask the owners, and they will probably talk about freedom first."
      },
      {
        letter: "B",
        text: "Owners may therefore find that they have a home but nowhere to put it."
      },
      {
        letter: "C",
        text: "It is, in fact, the whole thing."
      },
      {
        letter: "D",
        text: "There is simply no room for a bad mood."
      },
      {
        letter: "E",
        text: "Clothes and kitchen equipment were easy, but the books nearly broke her heart."
      },
      {
        letter: "F",
        text: "For them, living in a smaller space was a necessity rather than a choice."
      },
      {
        letter: "G",
        text: "This is why most of them are built without any windows."
      }
    ],
    answers: {
      "31": "C",
      "32": "F",
      "33": "A",
      "34": "E",
      "35": "D",
      "36": "B"
    },
    explanations: {
      "31": "It corrects the people who think she means only her kitchen. The list of rooms follows.",
      "32": "\"For them\" refers to the families who couldn't afford their homes. \"Today, however\" introduces the contrast.",
      "33": "\"But\" contrasts freedom with money, and the next sentence gives examples of that freedom.",
      "34": "It explains what she had to get rid of. \"Twenty of them\" refers to the books.",
      "35": "It develops the idea of living with somebody else, and the headphones are the solution to \"a bad mood\".",
      "36": "\"Therefore\" gives the result of the legal problem, and Megan \"has had to move three times\".",
      extra: "Nothing in the text says that the houses have no windows."
    }
  },
  {
    title: "How the World Learned to Tell the Time",
    text_preview: "Before the railways, every town had its own time, and nobody minded...",
    reading_text: `<h2>How the World Learned to Tell the Time</h2>
<p>Two hundred years ago, a traveller going from London to Bristol had to do something that would seem very odd to us. On arriving, he had to change his watch by ten minutes. [31] Every town in Britain had its own time, and since the journey took most of the day, nobody considered it a problem.</p>
<p>Then came the railways. Trains were fast, and they needed a timetable. [32] It was also dangerous. When two trains shared the same track, a misunderstanding of a few minutes could end in disaster, and more than once it did.</p>
<p>In 1840 one of the railway companies decided to use London time at all its stations, and the others soon followed. The public did not welcome the change. [33] Several towns put a second minute hand on the clock in the main square, so that it showed both local time and 'railway time'. In Bristol, you can still see one of these today.</p>
<p>In larger countries the situation was far more complicated. The United States had over three hundred local times, and one station had six different clocks on its wall. [34] In 1883 the railway companies divided the country into zones, without asking the government for permission. On the day of the change, some towns had two noons.</p>
<p>The final step was to bring the whole planet into the system. [35] They agreed that the world's time would be measured from Greenwich, in London, largely because most of the world's ships already used British maps. France did not vote in favour, and continued to use Paris time for another twenty-seven years.</p>
<p>It is easy to smile at all this. We are now so used to living by the clock that we forget it was an invention, and one that people had to be persuaded to accept. [36] They believed that time belonged to the place where you were standing, and that there was no need to hurry it. Anyone who has ever run for a train may feel that they had a point.</p>`,
    sentences: [
      {
        letter: "A",
        text: "In some cities people felt that the capital was stealing their time."
      },
      {
        letter: "B",
        text: "If each station used a different clock, making one was a nightmare."
      },
      {
        letter: "C",
        text: "For this purpose, representatives of twenty-five nations met in Washington in 1884."
      },
      {
        letter: "D",
        text: "Noon, after all, was the moment when the sun was highest, and that happened later in the west."
      },
      {
        letter: "E",
        text: "A passenger who read the wrong one could easily miss his connection."
      },
      {
        letter: "F",
        text: "Fortunately, watches were much cheaper by then."
      },
      {
        letter: "G",
        text: "Perhaps we have something to learn from those who objected."
      }
    ],
    answers: {
      "31": "D",
      "32": "B",
      "33": "A",
      "34": "E",
      "35": "C",
      "36": "G"
    },
    explanations: {
      "31": "It explains why the traveller had to change his watch: noon was at a different moment in each place.",
      "32": "\"Making one\" refers to making a timetable. \"It was also dangerous\" adds a second problem.",
      "33": "It explains why the public didn't welcome London time.",
      "34": "\"The wrong one\" refers to one of the six clocks on the station wall.",
      "35": "\"For this purpose\" refers to bringing the whole planet into the system. \"They\" are the representatives.",
      "36": "\"Those who objected\" are the people who had to be persuaded, and \"They believed\" refers to them.",
      extra: "The text says nothing about the price of watches."
    }
  },
  {
    title: "The Accidental Beekeeper of Notre-Dame Street",
    text_preview: "A family find something unexpected in the wall of their new house...",
    reading_text: `<h2>The Accidental Beekeeper of Notre-Dame Street</h2>
<p>The estate agent had mentioned the damp, the old windows and the neighbours' piano. [31] It was faint, and seemed to come from the wall behind the bed. For the first week Claire and Hassan Dumont told each other that it must be the fridge.</p>
<p>It was their six-year-old, Inès, who worked it out. She came downstairs one morning with her ear red from being pressed against the wallpaper, and announced that the house was full of cats. [32] That afternoon, in the garden, Hassan looked up and saw a small dark cloud going in and out of a crack beneath the roof. They were not cats. They were bees.</p>
<p>Their first thought was to call somebody who would get rid of them. The man who came took one look and shook his head. Honeybees, he explained, were in enough trouble already, and he didn't kill them. [33] It belonged to a retired teacher named Odile, who arrived the next day on a bicycle with a box tied to the back and a saw under her arm.</p>
<p>She cut a neat square out of the bedroom wall. None of them was prepared for what they saw. [34] Odile thought that the bees had been there for at least fifteen years. There were about fifty thousand of them, and nearly forty kilos of honey.</p>
<p>Moving them took two days. Odile worked slowly, with bare hands, talking to the insects as if they were nervous guests. The essential thing was to find the queen. [35] And so they did, in a long, dark line that crossed the bedroom carpet, while the family watched from the doorway without daring to speak.</p>
<p>The plan had been for Odile to take the bees to a farm outside the city. But when the time came, nobody seemed to be in a hurry to say goodbye. The house, Claire noticed, had become terribly quiet. [36] Today there are three white boxes at the end of the garden, and a square of glass in the bedroom wall, where the hole used to be. Inès, who is now eleven, sells the honey at the school fair. On the label there is a picture of a cat.</p>`,
    sentences: [
      {
        letter: "A",
        text: "Once she was safely in the box, the others would follow her."
      },
      {
        letter: "B",
        text: "That evening, she asked Odile how hard it would be to keep them."
      },
      {
        letter: "C",
        text: "What he had not mentioned was the humming."
      },
      {
        letter: "D",
        text: "The whole space was filled with golden sheets of honeycomb, some of them taller than Inès."
      },
      {
        letter: "E",
        text: "Instead, he wrote a telephone number on the back of his card."
      },
      {
        letter: "F",
        text: "Her parents laughed, but they went up and listened again."
      },
      {
        letter: "G",
        text: "It was the third time that they had moved house that year."
      }
    ],
    answers: {
      "31": "C",
      "32": "F",
      "33": "E",
      "34": "D",
      "35": "A",
      "36": "B"
    },
    explanations: {
      "31": "\"What he had not mentioned\" contrasts with the list of things that he had mentioned. \"It was faint\" refers to the humming.",
      "32": "They laughed at the idea of cats, but it led Hassan to look up that afternoon.",
      "33": "\"Instead\" of killing the bees, he gave them a number. \"It belonged to...\" refers to the telephone number.",
      "34": "It describes what they saw inside the wall.",
      "35": "\"She\" is the queen. \"And so they did\" means that the others followed her.",
      "36": "Claire misses the noise, so she asks about keeping the bees. The boxes in the garden are the result.",
      extra: "Nothing in the text says that the family had moved several times."
    }
  },
  {
    title: "Why We Can't Resist a Queue",
    text_preview: "Standing in line is something that everybody hates, and everybody does...",
    reading_text: `<h2>Why We Can't Resist a Queue</h2>
<p>It has been calculated that the average person spends between one and two years of their life waiting in line. Nobody enjoys it. [31] We will forgive a stranger for stepping on our foot, but not for stepping in front of us.</p>
<p>Psychologists have long been interested in the subject. In one well-known study, researchers pushed into queues at railway stations and simply waited to see what would happen. About half of the time, somebody complained. [32] Those further back were losing just as much time, but seemed to feel that it wasn't their responsibility.</p>
<p>The most curious discovery, however, is that the length of the wait matters less than we think. An airport in Texas once received a stream of complaints about the time that passengers had to wait for their bags. [33] The complaints continued. Then somebody noticed that it took one minute to walk to the baggage hall and seven to stand there. So they moved the arrival gates further away. Passengers now had to walk for six minutes, and stood for only two. [34]</p>
<p>The lesson is that empty time feels longer than time that is filled. This is why there are mirrors next to so many lifts, and why theme parks show films to the people waiting for a ride. [35] We aren't necessarily hungry. We are bored, and it is there.</p>
<p>We also care deeply about fairness. Given the choice, most people prefer a single long queue that serves several desks to a number of short ones, even when it moves no faster. [36] With separate queues we are always certain that we have chosen the slow one, and we are usually right: if there are four lines, the chances are three to one that another will be quicker.</p>
<p>Machines may put an end to all this. We can already book, order and pay with our phones, and some shops have no checkouts at all. But I suspect that something would be lost. For a few minutes, a queue makes equals of us all, the rich and the poor, the patient and the impatient. And there is no feeling in the world quite like looking over your shoulder and seeing how many people are behind you.</p>`,
    sentences: [
      {
        letter: "A",
        text: "That way, at least, nobody who came after us can be served before us."
      },
      {
        letter: "B",
        text: "It also explains why we buy so much chocolate at the supermarket checkout."
      },
      {
        letter: "C",
        text: "And yet there is something about a queue that brings out surprisingly strong feelings in us."
      },
      {
        letter: "D",
        text: "For this reason, most airports no longer accept large bags."
      },
      {
        letter: "E",
        text: "The total time was exactly the same, but the complaints practically stopped."
      },
      {
        letter: "F",
        text: "It was nearly always the person directly behind the intruder."
      },
      {
        letter: "G",
        text: "The managers employed more staff, and the average wait fell to eight minutes."
      }
    ],
    answers: {
      "31": "C",
      "32": "F",
      "33": "G",
      "34": "E",
      "35": "B",
      "36": "A"
    },
    explanations: {
      "31": "\"And yet\" contrasts with \"Nobody enjoys it\". The next sentence is an example of the strong feelings.",
      "32": "It tells us who complained. \"Those further back\" contrasts with \"directly behind\".",
      "33": "It was the first attempt to solve the problem. \"The complaints continued\" shows that it failed.",
      "34": "It gives the result of moving the gates: six minutes walking and two standing is still eight.",
      "35": "\"It also explains\" adds another example of how we fill empty time. \"It is there\" refers to the chocolate.",
      "36": "\"That way\" refers to the single queue, and it explains why we find it fair.",
      extra: "The text is about waiting for bags, not about their size."
    }
  }
];

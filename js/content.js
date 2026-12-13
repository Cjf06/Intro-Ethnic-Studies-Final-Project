// All the text in the game is in this file.
// game.js reads these variables. Edit text here, not in game.js.

const TITLE = "Pocahontas - Who Gets to Tell the Story?";
const SUBTITLE = "Final Educational Resource for Ethnic Studies";

// Google Doc with our sources and who did what
const SOURCES_LINK = "https://docs.google.com/document/d/1wFTA83Hv8g3EJZV49z7cVHmErJ2_q_l-jwBapZggeCI/edit?usp=sharing";

// ---------- Intro screen ----------

const ABOUT = [
  "Disney's Pocahontas (1995) is a prominent depiction of a Native woman in mainstream American culture. Millions of children around the world learned about the Powhatan people from the film.",
  "In 1995, Disney released the film “Pocahontas.” What many forget is that the film is based on a true story which Disney falsely adapts. This game aims to teach about the representation of Indigenous people and how it has changed over time. Has Disney changed? To answer, we will compare to Disney’s more recent film, “Moana” (2016).",
  "How to win: Get to the end of the board before Disney can. Note: While you begin at the start of the board, Disney will start ahead to play on its large influence and advantage.",
];

const HOW_TO_PLAY = [
  "Roll the die and you will move how many spaces the die lands on.",
  "Whenever you land on a checkpoint, you will be presented with a short lesson followed by a mini-game that is based on the information shown. Each answer you get correct influences how many spaces Disney has to return to.",
  "Question Spaces will quiz you and allow you to progress on the board. You can either move safely to the next space or take a risk. Mess up and you’ll return a few spaces.",
  "Counter-Story Spaces give you the opportunity to move a space or save it as a shield to block Disney from moving.",
];

const TERMS = [
  ["Indigenous / Native", "The original peoples of a land."],
  ["Powhatan", "The group of about 30 tribes in eastern Virginia led by Pocahontas's father."],
  ["Representation", "How a group is shown in the media, and who gets to decide."],
  ["Stereotype", "A simplified, one-dimensional and easily repeated image of a group."],
  ["Authenticity", "Whether something is “real.” Who gets to decide what counts as a “real”  Native person?"],
  ["Sovereignty", "A Native Nation’s right to govern itself and its lands."],
];

// ---------- Board ----------
// start, cp = checkpoint, end = last checkpoint
// q = question, disney = Disney card, counter = counter-story, idea = key idea question, blank = nothing

const BOARD = [
  "start", "cp",
  "q", "disney", "q", "counter", "idea", "blank", "disney", "q", "idea", "counter", "q",
  "cp",
  "disney", "q", "idea", "blank", "counter", "q", "disney", "idea", "q", "blank", "disney", "q",
  "cp",
  "q", "disney", "idea", "counter", "q", "blank", "disney", "idea", "q", "counter", "disney", "q",
  "end",
];

const TILE_PICS = {
  start: "",
  q: "❓",
  disney: "🏰",
  counter: "📖",
  idea: "💡",
  blank: "",
  end: "🎤",
};
const CHECKPOINT_PICS = ["📜", "🎞️", "🌊"];

const DISNEY_HEAD_START = 10;
const DISNEY_MAX_ROLL = 3; // Disney rolls 1-3 each turn

// Question spaces
const SAFE_MOVE = 1;    // safe: right = +1
const RISKY_MOVE = 3;   // risky: right = +3
const RISKY_LOSS = -2;  // risky: wrong = back 2

// ---------- Key ideas (earned at checkpoints) ----------

const IDEAS = {
  record: { name: "The Real History", desc: "Exploring what actually happened to Pocahontas and not the movie falsely narrates." },
  formation: { name: "Racial Formation", desc: "Concept by Omi & Winant that claims society keeps creating and changing what race means." },
  ideal: { name: "The Ideal Indian", desc: "Term by Elliott which is defined as the calm, nature-loving Native person who asks for nothing." },
  other: { name: "The Other", desc: "Term by Said where the West makes up an image of other cultures and speaks for them." },
  playing: { name: "Playing Indian", desc: "Concept by Deloria where non-Native people use Native identity as entertainment or profit." },
  control: { name: "Advice vs. Control", desc: "The idea that there is a difference between giving advice and having the final say." },
};

// ---------- Checkpoints 1-3 ----------
// Each checkpoint: a lesson (a few short pages), then a mini-game, then a short takeaway.
// To add a picture to a lesson page: image: "images/filename.jpg"

const CHECKPOINTS = [
  {
    title: "The Real Pocahontas",
    lesson: [
      {
        heading: "Who she was",
        lines: [
          "Born in 1596, her real names were Amonute and Matoaka; \“Pocahontas\” was a childhood nickname.",
          "Her father was the paramount chief of the Powhatan and his land is now what we know as eastern Virginia.",
        ],
      },
      {
        heading: "1607: The English arrive",
        lines: [
          "In 1607, around 100 English colonists built Jamestown on Powhatan land in 1607.",
          "That same winter, John Smith was captured and years later, he said Pocahontas threw herself over him to save his life.",
          "The story of Pocahontas only became widespread after her death and there was no one to refute John Smith’s claims.",
        ],
      },
      {
        heading: "1613 to 1617: What the movie leaves out",
        lines: [
          "In 1613, Pocahontas would be kidnapped by the English and then held for ransom.",
          "While held, she would convert to Christianity and be renamed Rebecca.",
          "In 1614, she would marry colonist John Rolfe.",
          "In 1616, she would be taken to England as proof that the colony were successful in converting Native people to be \“civilized.\”",
        ],
      },
      {
        heading: "Why make this movie in 1995?",
        lines: [
          "1992 marked the 500th anniversary of Christopher Columbus’ arrival to the Americas, a which was a celebration that Native groups protested.",
          "Disney would make the film in 1995. And while they attempted to make an inclusive film, the main purpose was to make money likely because of how recent the anniversary (Samsonova).",
          "Fun fact: Berkeley was the first city in the United States that replaced Columbus Day with Indigenous Peoples Day!",
        ],
      },
      {
        heading: "Racial Formation (Omi and Winant)",
        lines: [
          "Sociologists Michael Omi and Howard Winant describe race as a way of “making up people (Omi and Winant 105)”, this indicates that society creates race and recreates it because over time, it changes. ",
          "They argue that social identities of marginalized groups are imposed from above and below. From above, dominant institutions or social groups such as governments, schools and media are able to rebuild. From below, marginalized groups are able to define themselves and resist dominant forms of categorization (Omi and Winant 106).",
          "An example of race-making from above is seen with Disney’s depiction of Pocahontas. Since Disney is a dominant western institution, millions of children all over the world watched Pocahontas and Disney’s representation of Indigeneity is the only representation they will ever know.",
        ],
        quote: { text: "the sociohistorical process by which racial identities are created, lived out, transformed, and destroyed", cite: "Omi & Winant's definition of racial formation, p. 109" },
      },
    ],
    gameName: "True or False",
    gameIntro: "True or false? Answer within the 8 seconds.",
    game: {
      type: "sort",
      seconds: 8,
      labels: ["False", "True"],
      items: [
        { text: "\"Pocahontas\" was her real name.", answer: 0, why: "Her real names were Amonute and Matoaka; \“Pocahontas\” was a childhood nickname." },
        { text: "She was not an adult when Jamestown was built.", answer: 1, why: "She was 10 or 11, but Disney made her a grown woman." },
        { text: "John Smith wrote about her saving him soon after he was captured.", answer: 0, why: "He said Pocahontas threw herself over him to save his life years later." },
        { text:"The English kidnapped and held her for ransom in 1613.", answer: 1, why: "It should be noted that the film does not include this." },
        { text: "Pocahontas married John Smith.", answer: 0, why: "In 1614, she married colonist John Rolfe." },
        { text: "She was renamed Rebecca after converting to Christianity.", answer: 1, why: "While held, she would convert to Christianity and be renamed Rebecca." },
        { text: "She went back to Virginia and lived to old age.", answer: 0, why: "In 1616, she would be taken to England. She would die at around the age of 21 in 1617 before she could return to Virginia" },
        { text: "Her father's people called their land Virginia.", answer: 0, why: "It was called Tsenacommacah. Virginia was name that the English used." },
        { text: "Berkeley was the first city in the United States that replaced Columbus Day with Indigenous Peoples Day.", answer: 1, why: "It did it in 1992, the same year as the 500th anniversary of Christopher Columbus’ arrival to the Americas" },
        { text: "Omi & Winant claim that race is a fixed and biological category.", answer: 0, why: "Omi & Winant argue that society keeps creating and changing race." },
      ],
    },
    takeaway: [
      "Many common misconceptions about Pocahontas were a result of Disney’s film.",
    ],
    ideas: ["record", "formation"],
  },

  {
    title: "The Movie",
    lesson: [
      {
        heading: "The Movie",
        lines: [
          "Released in June of 1995, Disney's Pocahontas was the first animated film about a real person.",
          "In the film, Pocahontas is a grown woman who falls in love with John Smith and has to prevent a war between her people and the English from occuring.",
          "The Powhatan Nation believes that the movie \"changes important historical details and presents a romanticized version of events that does not accurately represent Pocahontas or her people.\"",
        ],
      },
      {
        heading: "Alicia Elliott’s memoir \"A Mind Spread Out on the Ground\" and who gets to decide what’s considered \“authentic\”?",
        lines: [
          "Alicia Elliott is a Tuscarora (Haudenosaunee) writer. In her memoir, she explains how white settlers get to decide what a \“real\” or \“authentic\” Native person looks like. Disney did the same thing with Pocahontas. A studio with no Powhatan writers in charge decided how she looked, talked and acted.",
          "She says the dominant society wants Indigenous people to be the \“genuine artifact\” (Elliott 152). The idea of an \“artifact\” implies that Indigenous people are stagnant objects. This reveals how the dominant white literary community prefers portrayals of Indigeneity that never evolve.",
          "Also, an \“artifact\” is an object of the past that is often found in museums. Disney’s Pocahontas can be seen as an artifact in this sense. She’s frozen in 1607 and never ages past the film because she is forever sold as the image of a Disney Princess, when in reality there are Powhatan tribes in Virginia today with new identities.",
        ],
      },
      {
        heading: "Elliott's \"Ideal Indian\"",
        lines: [
          "The dominant society imposes conformity by controlling how Indigenous authors portray their identities. In \“Not Your Noble Savage,\” Elliott argues that the \“Ideal Indian is stoic, in regalia, and asks for nothing\” (Elliott 150), showing how writers like Elliott, who express anger or vulnerability, are punished for defying settler-imposed expectations.",
          "Settlers like this depiction of Indigeneity, as it doesn’t allow Indigenous peoples to assert sovereignty over their own lands or engage in Indigenous activism. The dominant society views Indigenous people as decorative artifacts from the past.",
          "Indigenous people are not seen as citizens with political power and their voices are silenced. Disney's Pocahontas conforms to the Ideal Indian as she is calm, talks to animals and a tree and asks for nothing, while the English colonizers take over the land.",
        ],
        quote: { text: "Ideal Indian is stoic, in regalia, and asks for nothing", cite: "Elliott, p. 150" },
      },
      {
        heading: "Elliott's \"Cultural Representative\"",
        lines: [
          "Native writers face a double standard, and this is further shown through Elliott’s own characters being criticized for not being \“Indian enough\” (Elliott 25). White writers are never asked to represent all white people. Native writers are expected to act as a \“cultural representative.\”",
          "Although Indigenous peoples endure a collective experience of histories of colonization and land dispossession, there are many groups with distinct cultures, languages, and identities.",
          "Despite Pocahontas’ death, she is forced to become the face of all Native women in American culture."
        ],
        },
      {
        heading: "\"Cultural Representative\" Continued",
        lines: [
          "Non-Native people are only supportive of Native identity when they are dressing up as Native people during halloween or attending Powwows. They want \“Indianness, not Indians\” (Deloria 90).",
          "This is further demonstrated through Pocahontas costumes. Disney sells her image as dolls and costumes.",
          "People can buy and wear her image without learning anything about the Powhatan people and Powhatan people never agreed to this representation or were compensated.",
        ],
        },
      {
        heading: "Edward Said's \"Orientalism\"",
        lines: [
          "In Orientalism, Edward Said looks at how Europe imagined \“the Orient.\” He states that the Orient \“is not an inert fact of nature\” (Said 4). The West built the idea of the Orient with its own \“tradition of thought, imagery, and vocabulary\” (Said 5). Disney’s Pocahontas is similar to the Disney princess, Pocahontas’ narrative was created by English colonists.",
          "Said discusses a French writer Flaubert, who wrote about an Egyptian woman named Kuchuk Hanem. He explains that \“she never spoke of herself, she never represented her emotions, presence, or history. He spoke for and represented her\” (Said 6). Flaubert could do that because he was \"foreign, comparatively wealthy, male\” (Said 6).",
          "John Smith’s retelling of the rescue story in 1624 after she’d passed away and couldn’t refute his claims is similar. Then Disney retold the same story again in 1995 through the film. This showcases a pattern where the more dominant and powerful group is able to represent and tell history about the less powerful or minority group.",
        ],
      },
      {
        heading: "Beginning: Meet Pocahontas",
        lines: [
          "When we first see Pocahontas in the film, she is presented on a cliff with wind flowing at her hair. Here we see her talking to animals and a talking tree named Grandmother Willow.",
          "It should immediately be noted that despite the real Pocahontas being 11, the film depicts her as a stylized grown woman.",
          "Pocahontas’ characteristics throughout this sequence highlight qualities that relate to Elliot’s \”ideal Indian,’\ being shown to be wise, peaceful, and having a strong connection to nature.",
        ],
      },
      {
        heading: "Middle: \"Savages\" and the rescue",
        lines: [
          "In the song \"Savages,\" both sides are preparing for war and are calling each other savages. This sequence gives the impression that both sides had an equal role but this is false as it was the English who invaded.",
          "Before Smith could be executed, Pocahontas jumps in to saves him out of her love for him. Scholar Rayna Green claims that this falls under the \"Princess\" stereotype in which a Native woman is \"good\" when she helps a white man.",
          "Edward Said explains in \”Orientalism\” that the West forms the image of an \"Other\" in order to speak for them. When Disney was making the film, they had no Powhatan writers but they still decided how to portray the Powhatan people, similar to Said’s argument.",
        ],
      },
      {
        heading: "End: She stays",
        lines: [
          "After Smith gets shot, he sails back to England while Pocahontas stays behind with her people.",
          "Like Elliot’s \”Ideal Indian,\” she does not ask for anything and the film ends with the English and the Powhatan seemingly being at peace.",
          "It is important to recognize that the kidnapping of Pocahontas, her conversion to Christianity, and her death at 21 are omitted from the film.",
        ],
      },
    ],
    gameName: "Connections",
    gameIntro: "Sort the 16 terms into 4 groups of 4 within 4 tries. As a hint of what to  look out for, these are the groups: Elliott's Ideal Indian, Only happens in the movie, What really happened, and Writers listed in this game.",
    game: {
      type: "connections",
      mistakes: 4,
      groups: [
        { name: "Elliott's Ideal Indian", words: ["Calm", "Close to nature", "Traditional clothes", "Asks for nothing"] },
        { name: "Only happens in the movie", words: ["Talking tree", "Grown woman", "Smith gets shot", "Falls in love"] },
        { name: "What really happened", words: ["Kidnapped", "Renamed Rebecca", "Taken to England", "Died at 21"] },
        { name: "Writers listed in this game", words: ["Elliott", "Said", "Green", "Omi & Winant"] },
      ],
    },
    takeaway: [
      "Disney's adaptation of Pocahontas highlights concepts like the Ideal Indian and Green's \"Princess.\"",
    ],
    ideas: ["ideal", "other"],
  },

  {
    title: "Following the film and Moana decades later",
    lesson: [
      {
        heading: "Selling Pocahontas",
        lines: [
          "In 1998, Disney would release the sequel titled Pocahontas II: Journey to a New World, which somewhat adapts her going to England and falling in love with John Rolfe.",
          "Pocahontas would join Disney's brand of princesses, resulting in the selling of dolls and costumes.",
          "Historian Philip Deloria introduces the idea of \"playing Indian,\" which is defined as the action of non-Native people using Native identities for entertainment or financial gain.",
        ],
      },
      {
        heading: "Connection to \"Playing Indian\"",
        lines: [
          "In Playing Indian, historian Philip Deloria writes about a group of privileged white men that called themselves the New Confederacy of the Iroquois. They dressed up as \“Indians\” for secret ceremonies and the leader wanted everyone to have \“the whole equipage,\” including a \“Chief’s bow, tomahawk and head dress of feathers\” (Deloria 86). Disney’s Pocahontas costume could be described the same way.",
          "The group transformed Indigenous people into a \“mythic-historical construction of American identity\” (Deloria 92). Disney does the same with Pocahontas as she becomes a romanticized narrative about the country’s origins, purposefully leaving out the kidnapping and dark consequences of colonization.",
          "The leader of the group, Lewis Henry Morgan claimed that \“nothing that may properly be called the Iroquois can now be found among us\” (Deloria 90). This is the same idea behind Disney’s Pocahontas, which refuses to accept Native people as people in the modern day, only viewing them as artifacts of the past. He said that while he and his friends were going to Iroquois ceremonies and engaging with their culture (Deloria 90-91).",
        ],
      },
      {
        heading: "Deloria's \"Salvage Ethnography\"",
        lines: [
          "Deloria says that \“salvage ethnography,\” is when someone tries to capture a culture they think is \“rapidly and inevitably disappearing\” (Deloria 90). Morgan only described the Iroquois culture as traditional and frozen in the past. Disney does something similar with Pocahontas.",
          "The movie keeps her one-dimensional personality in 1607 and the Powhatan people living today never appear in the film.  Morgan’s interest in capturing and engaging with Iroquois culture connects to Pocahontas and the dominant society.",
          "The dominant society expresses interest in Indigenous peoples only when their work aligns with stereotypical or easily palatable representations of Indigeneity. This further commodifies Indigeneity for white settler consumption.",
        ],
      },
      {
        heading: "Moana (2016)",
        lines: [
          "About twenty years after the release of Pocahontas, Disney would release \"Moana\" in 2016 which is about a Polynesian girl who has to sail the ocean with a demigod to save her island.",
          "Having heard previous criticsms, Disney would form the Oceanic Story Trust. This consisted of Indigenous culture consultants who provided advice in making the film to ensure the film could be authentic and representative of the culture.",
          "Most of the voice cast for this film were Pacific Islander. In this film, Moana is depicted with qualities of leadership, taking action instead of being a traditional Disney princess.",
        ],
      },
      {
        heading: "What didn't change",
        lines: [
          "Scholar Ida Yoshinaga argues while Indigenous Pacific Islanders helped in making this film appear more authentic, Disney still had control of the story and creative decisions.",
          "The control that Disney has leads to issues, as shown with Disney's products. In the same year of the film's release, Disney also made costumes based on the film, which were seen as problematic and \"brown face\" but were later pulled from shelves.",
          "Because Moana is still portayed as being connnected to the ocean and her ancestors, it raises questions if the film still presents themes introduced in Pocahontas.",
        ],
      },
      {
        heading: "The money",
        lines: [
          "Each time that Disney releases a film based on Indigenous stories, it always comes with ways to boost financial profits. This can come in the form of costumes, toys, sequels, or live action remakes.",
          "For example, Disney released Moana 2 in 2024 and this year was the release of a live action remake of Moana, only ten years after the original film.",
          "Based on this, our next game is about guessing which film made more.",
        ],
      },
    ],
    gameName: "Higher or Lower",
    gameIntro: "Based on the Worldwide box office is the film in comparison higher or lower?",
    game: {
      type: "higherlower",
      items: [
        { name: "Pocahontas (1995)", amount: 346, label: "$346 million" },
        { name: "Moana (2016)", amount: 687, label: "$687 million" },
        { name: "Moana 2 (2024)", amount: 1059, label: "$1.06 billion" },
        { name: "Moana (2026), the live-action remake", amount: 324, label: "$324 million" },
      ],
      after: "While representation improves, Disney is still profitting over these films.",
    },
    game2Name: "Advice or Control",
    game2Intro: "For our next game, guess who worked on what in the film in the form of \"Advice\" or \"Control.\" By selecting advice, it refers to the Indigenous culture consults who advised the making of the film. By choosing control, you are choosing Disney, who ultimately had the final word for the film. You get 8 seconds for each question.",
    game2: {
      type: "sort",
      seconds: 8,
      labels: ["Advice", "Control"],
      items: [
        { text: "Provided feedback on designing Maui.", answer: 0, why: "While the Oceanic Story Trust could suggest changes, they themselves were not able to make them." },
        { text: "Approved the final script.", answer: 1, why: "Disney has the final say." },
        { text: "Decided what toys and costumes should be made to sell.", answer: 1, why: "Disney is in charge of this, including the controversial Maui costume." },
        { text: "Highlighted inaccuracies in cultural representation in early drafts of the film.", answer: 0, why: "While these issues were brought up, only Disney can decide to correct them or not." },
        { text: "Received money based on film sales.", answer: 1, why: "Only Disney profits, which is one of Yoshinaga's main arguments." },
        { text: "Decided to remove the Maui costume from shelves.", answer: 1, why: "Disney did this only after receiving criticsms from Pacific Islanders." },
        { text: "Suggested changes to songs and dances.", answer: 0, why: "Similar to Maui's design, only the Oceanic Story Trust could suggest changes." },
      ],
    },
    takeaway: [
      "While Indigenous culture consultants played a large role behind the scenes of Moana, Disney ultimately had the final say and is the only one that profits.",
    ],
    ideas: ["playing", "control"],
  },
];

// ---------- Final checkpoint ----------

const FINAL = {
  title: "The pitch",
  lesson: [
    {
      heading: "Whose records count?",
      lines: [
        "Everything the dominant society knows about Pocahontas was written down by English men. She was never able to write her own story, as Smith started crafting a narrative that couldn’t be refuted after her death.",
        "Historian Kathleen Whiteley dealt with a similar struggle when she was studying the Wiyot people of Northern California. In \“History on the Lost Coast\”, Kathleen Whiteley focuses on how the survivors of the Tuluwat Massacre, Wiyot women Nancy and Matilda Spear, helped their community survive in the face of settler-led violence. Despite surviving the 1860 massacre, these women were erased from historical records. This was because in the historical records written by white settlers, Native people were unable to represent themselves.",
        "Whiteley searched for sources Wiyot people wrote themselves. After understanding their perspective, Whiteley was able to see these Wiyot women's resilience and the choices they made for survival.",
      ],
    },
    {
      heading: "A counter-story",
      lines: [
        "In 1995 the Powhatan Nation offered Disney to help make the film of Pocahontas be more accurate but Disney declined.",
        "An oral history of Pocahontas was passed down for generations by the Mattaponi, one of the Powhatan tribes.",
        "This would be published in 2007, titled as \"The True Story of Pocahontas: The Other Side of History,\" by Linwood \"Little Bear\" Custalow and Angela \"Silver Star\" Daniel.",
      ],
    },
    {
      heading: "Can Disney get it right?",
      lines: [
        "Throughout the years, Disney has been working to improve on representing indigenous people properly. This has come in forms like hiring Native and Pacific Islander actors, asking cultural advisors for help, and emphasizing stronger heroines and shifting away from the princess archetype.",
        "However, it should be noted that Disney still makes decisions of who's story gets told, how it gets told, and who gets to profit from such.",
        "We argue that while representation on screen has improved, Disney has not changed as much in comparison.",
      ],
    },
  ],
  pitchIntro: "Pretend that Disney wants to remake Pocahontas and need advice. Select the correct key idea card that relates to each bit of advice.",
  pitch: [
    { q: "\"Start with what really happened instead of the overly romanticized narrative John Smith decided to spin.\"", answer: "record" },
    { q: "\"Let her be a real person with her own wants.\"", answer: "ideal" },
    { q: "\"No costumes and toys of her culture.\"", answer: "playing" },
    { q: "\"Powhatan people should get the final say.\"", answer: "control" },
    { q: "\"Remember that this movie will shape how millions of kids think about Native people.\"", answer: "formation" },
  ],
  win: "Congrats, you beat Disney to the end of the board! Unfortunately, Disney has a head start that is way bigger than just 10 spaces in the real world.",
  lose: "Good try but Disney got to the end first. In the real world, this happens too with false adaptations of stories spreading more than the real history.",
  choice: {
    q: "Last question: who should tell Pocahontas's story?",
    options: [
      { text: "Disney but with better advisors", reply: "While better advice can help in telling the story, Disney has the final say which can still result in falsely adapting it." },
      { text: "Nobody as the story should be left alone.", reply: "By leaving the story alone, it leaves the 1995 film as the sole story, hiding the real history." },
      { text: "The Powhatan people should be the ones", reply: "We believe this is the best option, seeing how the Mattaponi had already published their own version in 2007." },
    ],
  },
  closing: [
    "Disney has come a long way since 1995 but there is still more work that needs to be done.",
    "We must recognize that no matter what Disney does, they are who decides on the story and earns profits.",
    "We leave you with these questions to think about for the next time you watch an adaptation of real stories or people: How accurate is this? Is the real story being told or just a false narrative? Who made this and who gets to profit from this?",
  ],
};

// ---------- Space cards ----------
// One set for each part of the board (after checkpoint 1, 2, and 3).
// Cards are used in order and start over if they run out.

const CARDS = [
  // after checkpoint 1
  {
    questions: [
      { q: "What did the Powhatan call their land?", options: ["Virginia", "Tsenacommacah", "Jamestown", "Wahunsenaca"], answer: 1 },
      { q: "Why was Pocahontas taken to England in 1616?", options: ["To marry John Smith", "To show proof that the colony was \"civilizing\" Native people", "To meet the king for a peace treaty", "To go to school"], answer: 1 },
      { q: "When did John Smith tell the story of Pocahontas saving him?", options: ["The day it happened", "Years later", "He never told it", "In a letter to her father"], answer: 1 },
      { q: "How old was Pocahontas when she died?", options: ["About 11", "About 21", "About 35", "About 60"], answer: 1 },
    ],
    disney: [
      { title: "Opening weekend", text: "Pocahontas hits theaters in June 1995.", move: 3 },
      { title: "Two Oscars", text: "The film won Oscars for its music and the song \"Colors of the Wind.\"", move: 2 },
    ],
    counter: [
      { title: "The Powhatan Nation speaks", text: "Chief Roy Crazy Horse says that Disney turned down the Powhatan Nation's offers to help make the film.", move: 2 },
      { title: "Smith's story changed", text: "John Smith's original account of his capture did not mention Pocahontas saving him.", move: 2 },
    ],
    ideas: [
      { q: "Millions of kids learn what \"Native American\" means from one Disney movie. What idea is related to this?", answer: "formation" },
      { q: "Someone claims that Pocahontas and Smith were a real couple. Which idea proves this statement wrong?", answer: "record" },
    ],
  },
  // after checkpoint 2
  {
    questions: [
      { q: "Why is it an issue that both sides sing \"Savages\" at each other?", options: ["It's too violent for kids", "It makes the invasion appear as if both sides were equally to blame", "It's historically accurate", "It makes the English look bad"], answer: 1 },
      { q: "What is Rayna Green's \"Princess\" stereotype refer to?", options: ["A Native woman who is \"good\" because she helps a white man", "A Native woman who becomes a queen", "Any Disney princess", "A Native woman who fights the English"], answer: 0 },
      { q: "According to Elliott, why do settlers like the \"Ideal Indian?\"", options: ["It's historically accurate", "It does not ask for land or rights", "Native people came up with it", "It comes from a famous movie"], answer: 1 },
      { q: "Who is Grandmother Willow?", options: ["Pocahontas's real grandmother", "A talking tree made up for the film", "A Powhatan leader", "John Smith's mother"], answer: 1 },
    ],
    disney: [
      { title: "Pocahontas II", text: "A 1998 sequel that sends her to England and falls in love with John Rolfe.", move: 2 },
      { title: "Disney Princess", text: "She joins the Disney Princess lineup.", move: 3 },
      { title: "Halloween", text: "Pocahontas costumes enter stores.", move: 2 },
    ],
    counter: [
      { title: "\"The Pocahontas Perplex\"", text: "Rayna Green brought awareness of the Princess stereotype in 1975, twenty years before the movie was made.", move: 2 },
    ],
    ideas: [
      { q: "A Native character is depicted as wise, peaceful, and never asking for anything. Which idea does this relate to?", answer: "ideal" },
      { q: "A studio with no Powhatan writers decide how Powhatan people are depicted. Which idea does this relate to?", answer: "other" },
    ],
  },
  // after checkpoint 3
  {
    questions: [
      { q: "What was the Oceanic Story Trust?", options: ["Pacific Islander consultants who provided feedback in the making of Moana", "The company that made Moana", "A charity paid for by Moana", "Moana's voice cast"], answer: 0 },
      { q: "According to Yoshinaga, what did Disney have control of on Moana?", options: ["The music", "The final decisions, including script and profits", "Nothing as the Oceanic Story Trust were in charge", "Only toys"], answer: 1 },
      { q: "Why did Disney pull the Maui costume?", options: ["It wasn't making sales", "Pacific Islanders called it \"brown face\"", "It cost too much to make", "Maui was cut from the movie"], answer: 1 },
      { q: "What did Deloria mean by \"playing Indian\"?", options: ["Native actors in movies", "Non-Native people using Native identities for entertainment or profit", "A kids' game", "Native people dancing at powwows"], answer: 1 },
    ],
    disney: [
      { title: "Moana", text: "Released in 2016 and is a major success.", move: 3 },
      { title: "Moana 2", text: "The 2024 sequel passes $1 billion at the box office.", move: 3 },
      { title: "Moana (2026)", text: "Live-action Moana releases in theaters, 10 years after the original.", move: 2 },
    ],
    counter: [
      { title: "The Mattaponi version", text: "One of the Powhatan tribes, the Mattaponi, would publish their own history of Pocahontas in 2007.", move: 2 },
      { title: "Pacific Islanders against Disney", text: "People call out the Maui costume for being \"brown face\" so Disney pulls it.", move: 2 },
    ],
    ideas: [
      { q: "A store sells a Halloween costume of a \"Native princess.\" Which idea does this relate to?", answer: "playing" },
      { q: "Experts and consultants provide notes and feedback but the studio still made the final call. Which idea does this relate to?", answer: "control" },
    ],
  },
];

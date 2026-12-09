/* ==========================================================================
   PORTFOLIO SETTINGS — edit this file to update the website.
   Anything left as "" (empty) shows up on the site as a "to be added" card.
   ========================================================================== */
window.PORTFOLIO = {
  student: "Mia Darr",
  course: "Exploring Children’s Literature",
  courseNumber: "ENED 2200-01",
  term: "Fall 2026",
  school: "Peabody College · Vanderbilt University",
  instructor: "Molly F. Collins, EdD",

  // Date you submit on Brightspace (final window: Dec 8–13, 2026)
  submitted: "December 2026",

  // Names of your Literature Discussion Group (LDG) members
  ldgGroup: ["Caitlin", "Grace", "Caroline"],

  // Short line in the footer. Edit or set to "" to remove.
  aiNote: "Website design and code built with help from Claude (AI). Coursework content by Mia Darr.",

  /* ---------- 3. Literature Discussion Groups ----------
     For each novel, add your notes as a list of strings in `notes`.
     `questions` are pulled automatically for Wishtree and Becoming Naomi León. */
  // PDF of all my LDG notes
  ldgPdf: "assets/docs/literature-discussion-notes.pdf",
  ldgPdfPages: 14,

  novels: [
    { id: "el-deafo", title: "El Deafo", author: "Cece Bell", date: "Thu, Sep 3", week: "Week 2 · Whole-class LDG", theme: "Digging into novels & features of good discussion questions", notes: [] },
    { id: "towers-falling", title: "Clementine", author: "Sara Pennypacker", date: "Thu, Sep 10", week: "Week 3 · Our group’s choice (Towers Falling, Clementine, or Olivetti)", theme: "History & future of children’s literature", notes: [] },
    { id: "merci-suarez", title: "Merci Suárez Changes Gears", author: "Meg Medina", date: "Thu, Sep 17", week: "Week 4", theme: "Messages about SES in children’s books", notes: [] },
    { id: "wishtree", title: "Wishtree", author: "Katherine Applegate", date: "Thu, Oct 1", week: "Week 6", theme: "Crafting the language of discussion to foster thinking", notes: [], questionsKey: "wishtree" },
    { id: "crossover", title: "The Crossover", author: "Kwame Alexander", date: "Thu, Oct 8", week: "Week 7", theme: "The power of poetry", notes: [] },
    { id: "where-the-mountain", title: "Where the Mountain Meets the Moon", author: "Grace Lin", date: "Thu, Oct 15", week: "Week 8", theme: "International picture books & global perspectives", notes: [] },
    { id: "eyes-impossible", title: "The Eyes and the Impossible", author: "Dave Eggers", date: "Tue, Oct 20", week: "Week 9", theme: "How fantasy & science fiction reflect our values", notes: [] },
    { id: "becoming-naomi-leon", title: "Becoming Naomi León", author: "Pam Muñoz Ryan", date: "Thu, Oct 29", week: "Week 10", theme: "Families & family structure", notes: [], questionsKey: "naomi" },
    { id: "ghost-boys", title: "Ghost Boys", author: "Jewell Parker Rhodes", date: "Thu, Nov 12", week: "Week 12", theme: "Historical fiction · how literature might seed understanding", notes: [] },
    { id: "refugee", title: "Refugee", author: "Alan Gratz", date: "Thu, Dec 3", week: "Week 15 · Final LDG", theme: "Newcomers & transnational lives", notes: [] }
  ],

  /* ---------- 4. Optional materials ---------- */
  optional: [
    { title: "Quiz #1", date: "Thu, Oct 8", text: "", link: "" },
    { title: "Quiz #2", date: "Thu, Nov 12", text: "", link: "" },
    { title: "Lambert Chapter Notes", date: "Thu, Sep 24", text: "", link: "" },
    { title: "Blog Blitz", date: "Tue, Sep 15", text: "", link: "" }
  ],

  /* ---------- 5. Learning Experiences (extra links) ---------- */
  leB: {
    title: "Reflection on The Lorax by Dr. Seuss",
    pdf: "assets/docs/learning-experience-b.pdf",
    slide: "assets/docs/learning-experience-b-slide.pptx",
    text: "The last time I read The Lorax, I was probably seven and only cared about the silly sounding words and the weird fuzzy trees that were bright colors. Rereading it now, as a sophomore in college, after almost an entire semester in Corporate Social Responsibility, it felt less like a bedtime story and more like a case study. I honestly didn't expect a Dr. Seuss book to match what we talk about in class so well, but it does. The thing that stood out to me the most is that the Once-ler is not really a cartoon bad guy. He's actually an entrepreneur. He has an idea, finds people who want it, grows the business, and brings his family into the business. If you took out the rhymes, his story would sound like a lot of startup success stories, until the part where it all goes wrong.\n\nThe clearest CSR concept in the book is externalities. The Once-ler's factory makes Thneeds, but it also makes smog that chases the Swomee-Swans away and runoff that ruins the pond for the Humming-Fish. While none of those costs show up on his balance sheet, the animals end up paying the price and never had a choice in the matter. That is exactly how we've defined a negative externality in class. A negative externality is a cost created by a business that impacts people (or animals, or ecosystems) who did not have a voice in the deal. Seeing it in a book made the idea click for me more than any textbook diagram. When the Bar-ba-loots leave because there's no food, it isn't a small detail. It's the real cost of every Thneed sold.\n\nThe part of the story that I keep thinking about is how the Once-ler's business fails. It isn't a competitor or a bad economy that takes him down. He cuts down the last Truffula tree, and the whole business stops because the one resource it needed is gone. He wanted to grow bigger and faster, and that destroyed the thing that made growth possible in the first place. This is a very strong business case for irresponsible sustainability. Even if you only cared about money, the Once-ler's strategy was terrible. It reminded me of our discussions in my CSR class about overfishing and deforestation, where companies chase short term results and end up hurting their own supply chains. Sustainability goes beyond the idea of being kind or respectful. Sustainability is about responsible stewardship or resources to ensure a business can scale and sustain itself for many years.\n\nIn Corporate Social Responsibility, we learned about the important role of stakeholder advocates: someone who speaks up for the people affected by a business's actions. In the story, the Lorax is the town of Thneedville's advocate, as he stands up for the trees and animals, who can't negotiate or make complaints. In stakeholder theory terms, they are affected by the business but have zero power over it. The Lorax tries to give them that power, and the Once-ler mostly brushes him off as an annoyance. This made me think about who plays the Lorax role in the real world. It could be environmental groups, regulators, activist shareholders, journalists, and sometimes employees inside the company. It also made me uncomfortable, because the Once-ler had someone telling him the truth the entire time and chose not to listen. That feels like a lot of the company scandals we've studied, where people gave warnings, but leadership ignored them because the numbers still looked good.\n\nWhat surprised me most is that the book doesn't end entirely on a bad note. The Once-ler, now alone and sad, hands the last Truffula seed to a kid and puts the responsibility for fixing things on the next generation. As a college student about to enter the workforce, the themes of social responsibility in The Lorax resonated and hit home in a much deeper way than the textbooks in class. At some point in my business future, I am likely going to be called to make decisions about growth, budgets, and evaluate trade-offs. In the pressure to hit goals and make numbers, being mindful and intentional about heeding the lessons from CSR and the Lorax will be important. Both have taught me that the concepts related to CSR are not separate from daily business decisions or simply part of a nice-sounding mission statement. Being a conscious corporate steward and citizen means asking every day who ends up dealing with the results of what a business does and the decisions it makes. And, most importantly, having the confidence and awareness to be the person in the room who is willing to speak up for them. I’d like to think that I will be the Lorax in that situation, but this book made me realize how easy it is to become the Once-ler without ever trying to. Ultimately, I hope to carry the idea of a Truffula seed with me into my career, knowing that the decisions I make today will influence the world someone inherits tomorrow."
  },
  leD: { video: "assets/media/poem-performance.mp4", poster: "assets/media/poem-poster.jpg", poem: "Homework! Oh, Homework!", poet: "Jack Prelutsky" },
  leE: { video: "" },                        // Link to the trailer video (YouTube, Drive, etc.)

  /* ---------- 7. Picture Book ---------- */
  pictureBook: {
    title: "Girls Can Ski!",
    blurb: "Lucy is a brand-new skier on a mountain full of women and girls who race, turn, and teach. When she falls, she gets back up, and finds out she’s already a skier.",
    shared: "Tue, Dec 8, 2026",
    dir: "assets/picture-book/",      // page-01.jpg … page-16.jpg (+ thumbs/)
    pages: 16,
    pdf: "assets/picture-book/girls-can-ski.pdf",
    link: "", cover: "",
    // Words on each page (used as image descriptions for screen readers)
    pageText: [
      "Cover: Girls Can Ski! By Mia Darr",
      "On the mountain were women and girls. An adventure awaited ahead of them!",
      "Some were learning to ski and some had been skiing for many, many years!",
      "Then came Lucy, a brand new skier! Her instructor helped buckle her boots, put on her helmet, and click into her skis.",
      "“I'm a little scared,” said Lucy. “That's okay,” said her ski instructor. “Everyone starts somewhere!”",
      "Lucy bent her knees and slowly slid down the snowy hill.",
      "Whoosh! She made her first turn. “I did it!” Lucy cheered.",
      "Then, she hit a big block of ice. “Ouch!” Lucy yelled. Lucy fell into the soft snow.",
      "She brushed off the cold, frosty snow, stood back up, and tried again.",
      "All around her, women were skiing. Some raced fast. Some made beautiful turns. Some taught others how to ski.",
      "They were strong. They were brave. They all helped each other.",
      "With every turn, Lucy became more confident.",
      "The mountain that once looked so big did not seem so scary anymore.",
      "“I want to be a great skier someday!” Lucy said. Her instructor smiled. “You are already a skier!”",
      "Big mountains or little hills, Fast turns or brand-new skills, There is a place for every girl In this wonderful, snowy world.",
      "Girls can ski. Girls can lead. Girls can do amazing things. And so can you!"
    ]
  },

  /* ---------- 8. Book Study Group Presentation ---------- */
  bookStudy: { topic: "Women Empowerment in Children’s Literature", group: ["Mia", "Cata", "Caroline", "Caitlin", "Grace"], slides: "https://www.canva.com/design/DAHcs1seZpo/YIw4Qbbv9I6gCMCGmhn5yQ/view", handout: "", books: [] }  // presented Mon, Dec 14
};

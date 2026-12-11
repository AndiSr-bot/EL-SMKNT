/* =====================================================================
   LEARNING CONTENT: lessons, questions, and game data
   ---------------------------------------------------------------------
   Every learning text shown in the app lives in this file.
   (Buttons and menus live in ui-text.js.)
   Rules:
   - Text is always wrapped in "double quotes".
   - Items are separated by commas.
   - "answer" is the number of the correct option, counted from 0
     (0 = A, 1 = B, 2 = C, 3 = D).
   - The whole app is in English. Write every text, question, option,
     and explanation in English. (Only the Word Match "id" meanings are
     Indonesian, because matching a word to its meaning is the game.)
   ===================================================================== */

window.APP_DATA = {

  /* ---------- GENERAL SETTINGS ---------- */
  settings: {
    appName: "Descriptive Text Explorer",
    // Paste the Google Apps Script web app URL here so student scores are
    // sent to the teacher's Google Sheet. Leave empty to download scores
    // as a CSV file instead.
    googleSheetsUrl: "",
    // TKA simulation time limit (minutes)
    tkaMinutes: 20
  },

  /* ---------- LESSON ---------- */
  materi: {
    definition: "Descriptive Text is a text that describes a particular person, place, or thing in detail — its appearance, characteristics, parts, colors, and functions — so the reader can clearly imagine it.",
    socialFunction: "To describe a particular person, place, or thing in specific detail so the reader can visualize it clearly.",
    structure: [
      {
        key: "identification",
        title: "Identification",
        nick: "Introduce it first",
        icon: "👋",
        desc: "Introduces the specific person, place, or thing that will be described.",
        example: "The Computer Laboratory at our school is a clean and modern room."
      },
      {
        key: "description",
        title: "Description",
        nick: "Then give the details",
        icon: "🔍",
        desc: "Describes the parts, qualities, sizes, colors, and functions in detail.",
        example: "This spacious room has thirty computers arranged in neat rows."
      }
    ],
    features: [
      {
        icon: "🎯",
        title: "Specific Participant",
        desc: "A particular object or place, not a general one.",
        examples: ["Our School Cooperative", "The Photo Studio", "Classroom XI TKJ 1"]
      },
      {
        icon: "⏱️",
        title: "Simple Present Tense",
        desc: "Used to state facts that are true now.",
        examples: ["It has 30 computers.", "The classroom is clean.", "It sells stationery."]
      },
      {
        icon: "🎨",
        title: "Adjectives",
        desc: "Words that describe how a thing or place looks or feels.",
        examples: ["clean", "bright", "neat", "spacious", "cozy"]
      },
      {
        icon: "🔗",
        title: "Linking Verbs",
        desc: "Verbs that connect the subject with its description.",
        examples: ["is / am / are", "has / have", "looks", "consists of"]
      }
    ],
    // Model texts. Special markers:
    //   {a|word} = adjective                  → highlighted yellow
    //   {v|word} = Simple Present verb        → highlighted green
    sampleTexts: [
      {
        key: "lab",
        label: "Computer Lab",
        icon: "💻",
        title: "Our School Computer Laboratory",
        ident: "The Computer Laboratory at our school {v|is} a {a|clean} and {a|modern} room for students to practice IT skills. It {v|is located} on the second floor next to the school library.",
        desc: "This {a|spacious} room {v|has} thirty computers arranged in {a|neat} rows. Each desk {v|has} a {a|bright} monitor, a {a|black} keyboard, and {a|fast} internet access. In front of the class, there {v|is} a {a|big} {a|white} projector screen and a teacher's desk. The room {v|is} {a|cool} and {a|comfortable} because it {v|has} two air conditioners.",
      },
      {
        key: "koperasi",
        label: "School Cooperative",
        icon: "🛒",
        title: "The Student Cooperative",
        ident: "The Student Cooperative {v|is} a {a|small} but {a|well-organized} shop near the main gate of our school. It {v|sells} stationery, notebooks, snacks, and bottled drinks for students and teachers.",
        desc: "Inside the shop, {a|wooden} shelves {v|stand} along the walls and {v|display} {a|colorful} pens, rulers, and school bags. A {a|neat} glass counter {v|sits} near the door where the cashier {v|serves} customers politely. The floor {v|is} {a|clean} and {a|shiny}, and a fan {v|keeps} the air {a|fresh}.",
      },
      {
        key: "studio",
        label: "Photo Studio",
        icon: "📸",
        title: "Our School Photo Studio",
        ident: "Our School Photo Studio {v|is} a {a|creative} room on the ground floor used by multimedia and photography students. It {v|is} a {a|quiet} and {a|well-lit} space for taking portraits and product photos.",
        desc: "In the center of the studio, there {v|is} a roll of {a|seamless} backdrop paper in {a|white} and {a|gray}. Two softbox studio lights {v|stand} on {a|tall} tripods beside a {a|digital} camera on a {a|sturdy} stand. A {a|small} table on the side {v|holds} {a|extra} lenses and memory cards.",
      }
    ],
    // Understanding check at the end of the lesson
    check: [
      {
        question: "The part of the text that INTRODUCES the place being described is called ....",
        options: ["Identification", "Description", "Orientation", "Resolution"],
        answer: 0,
        explanation: "Identification is the 'introduce it first' part. It tells the reader which place or thing the text is about.",
      },
      {
        question: "Which sentence uses Simple Present Tense correctly?",
        options: ["The library had tall shelves.", "The library has tall shelves.", "The library will having tall shelves.", "The library having tall shelves."],
        answer: 1,
        explanation: "'The library has tall shelves.' uses Simple Present (has) because it states a fact that is true now.",
      },
      {
        question: "The words 'spacious, neat, bright' are ....",
        options: ["Verbs", "Adverbs", "Adjectives", "Nouns"],
        answer: 2,
        explanation: "All three are adjectives: spacious (luas), neat (rapi), bright (terang).",
      }
    ]
  },

  /* ---------- GAME 1: DESCRIPTION DETECTIVE ---------- */
  detective: [
    { room: "School Cooperative", scene: "detCoop",
      options: [
        { text: "There are two red circles, one blue circle, and a green box on the brown shelf.", correct: true },
        { text: "There are three blue circles and a yellow box on the brown shelf.", correct: false },
        { text: "The glass counter is on the left side of the shelf.", correct: false }
      ],
      explanation: "The shelf has 2 red circles, 1 blue circle, and 1 green box. The glass counter is on the RIGHT." },
    { room: "Grade XI Classroom", scene: "detClass",
      options: [
        { text: "There are four brown desks and a round table in front of the board.", correct: false },
        { text: "The classroom has a dark board in the middle and two brown desks below it.", correct: true },
        { text: "The board is placed on the floor without a frame.", correct: false }
      ],
      explanation: "There is a dark board with a yellow frame at the top center, and TWO brown desks below it." },
    { room: "School Photo Studio", scene: "detStudio",
      options: [
        { text: "The camera is on the left side and the backdrop is black.", correct: false },
        { text: "There is no lamp in the studio room.", correct: false },
        { text: "A white backdrop is in the center, with a yellow light on the left and a black camera on the right.", correct: true }
      ],
      explanation: "The white backdrop is in the center, the yellow light is on the LEFT, and the black camera is on the RIGHT." },
    { room: "Library Corner", scene: "detLibrary",
      options: [
        { text: "A brown bookshelf holds red, blue, and green books on the left, and a window is on the right.", correct: true },
        { text: "All books on the shelf are black and there is no window.", correct: false },
        { text: "The window is on the left and the bookshelf is on the right.", correct: false }
      ],
      explanation: "The brown shelf with red, blue, and green books is on the LEFT, and the window is on the RIGHT." },
    { room: "Administration Office", scene: "detOffice",
      options: [
        { text: "The desk is pink and has three monitors on it.", correct: false },
        { text: "On the gray desk, there is a computer monitor on the left and a white printer on the right.", correct: true },
        { text: "There is no monitor or printer on the desk.", correct: false }
      ],
      explanation: "The gray desk has a computer monitor on the LEFT and a white printer on the RIGHT." }
  ],

  /* ---------- GAME 2: WORD MATCH ---------- */
  // "en" = English word, "id" = Indonesian meaning (keep it in Indonesian)
  vocabRounds: [
    {
      title: "Round 1 • Adjectives",
      subtitle: "Words to describe places",
      pairs: [
        { en: "spacious", id: "luas / lapang" },
        { en: "neat", id: "rapi" },
        { en: "bright", id: "terang / cerah" },
        { en: "cozy", id: "nyaman & hangat" },
        { en: "clean", id: "bersih" },
        { en: "quiet", id: "tenang / sepi" },
        { en: "sturdy", id: "kokoh" },
        { en: "crowded", id: "ramai / penuh sesak" }
      ]
    },
    {
      title: "Round 2 • Places & Objects",
      subtitle: "Positions and things at school",
      pairs: [
        { en: "next to", id: "di sebelah" },
        { en: "in front of", id: "di depan" },
        { en: "behind", id: "di belakang" },
        { en: "between", id: "di antara" },
        { en: "located", id: "terletak" },
        { en: "bookshelf", id: "rak buku" },
        { en: "stationery", id: "alat tulis" },
        { en: "main gate", id: "gerbang utama" }
      ]
    }
  ],

  /* ---------- GAME 3: SENTENCE ORDER ---------- */
  // Write the sentences in the CORRECT order. The app shuffles them itself.
  arrange: [
    {
      title: "School Cooperative",
      icon: "🛒",
      sentences: [
        "The Student Cooperative is a small shop near the main gate of our school.",
        "It helps students buy daily school supplies easily.",
        "Inside the room, neat shelves display notebooks, pens, and rulers.",
        "A friendly staff member stands behind the clean front counter.",
        "Overall, it is a helpful and tidy place for everyone at school."
      ]
    },
    {
      title: "Our Classroom",
      icon: "🏫",
      sentences: [
        "Our Grade XI classroom is a bright and airy room on the second floor.",
        "Wide windows on the left side let fresh air and sunlight come in.",
        "Twenty wooden desks and chairs are arranged in neat rows.",
        "A large whiteboard and a projector screen hang on the front wall.",
        "Because we clean it every morning, the room always looks tidy and welcoming."
      ]
    },
    {
      title: "Administration Office",
      icon: "🗂️",
      sentences: [
        "The School Administration Office is a quiet room near the principal's office.",
        "It is the place where student records and school letters are managed.",
        "Several metal filing cabinets stand neatly against the right wall.",
        "Each staff desk has a computer, a telephone, and organized folders.",
        "The office feels calm and orderly during school hours."
      ]
    }
  ],

  /* ---------- PRACTICE: LET'S CREATE YOUR OWN DESCRIPTIVE TEXT ---------- */
  // Students choose a picture, then write their own text about it.
  writing: {
    // Minimum number of words before the student can press "Finish"
    minWords: 40,
    // "scene" = picture name in illustrations.js
    // "keywords" = words that show the student introduced the place
    // "wordBank" = helpful words the student can tap to add to the text
    places: [
      { key: "library", name: "School Library", icon: "📚", scene: "writeLibrary",
        keywords: ["library"],
        wordBank: ["quiet", "comfortable", "tidy", "tall", "wooden", "bookshelves", "colorful books", "a long table", "a clock", "next to"] },
      { key: "classroom", name: "Classroom", icon: "🏫", scene: "writeClassroom",
        keywords: ["classroom", "class"],
        wordBank: ["bright", "clean", "spacious", "whiteboard", "desks and chairs", "neat rows", "bulletin board", "air conditioner", "in front of", "on the left"] },
      { key: "lab", name: "Computer Laboratory", icon: "💻", scene: "writeLab",
        keywords: ["laboratory", "lab"],
        wordBank: ["modern", "cool", "spacious", "computers", "monitors", "keyboards", "projector screen", "two rows", "purple chairs", "in front of"] },
      { key: "studio", name: "Photo Studio", icon: "📸", scene: "writeStudio",
        keywords: ["studio"],
        wordBank: ["creative", "well-lit", "white backdrop", "softbox lights", "digital camera", "tripod", "sturdy", "a small table", "in the center of", "beside"] }
    ],
    // Words the checklist counts as adjectives
    adjectives: ["clean", "bright", "neat", "spacious", "cozy", "quiet", "comfortable", "tidy", "big", "small",
      "large", "tall", "long", "short", "wide", "narrow", "modern", "old", "new", "beautiful", "nice", "cool",
      "warm", "fresh", "shiny", "colorful", "wooden", "white", "black", "red", "blue", "green", "yellow", "brown",
      "gray", "grey", "pink", "purple", "orange", "sturdy", "creative", "well-lit", "well-organized", "fast",
      "friendly", "calm", "busy", "crowded", "airy", "dark", "soft", "round", "square", "high", "useful",
      "helpful", "good", "great", "digital", "main", "silent", "huge", "tiny", "lovely", "pleasant"]
  },

  /* ---------- PRACTICE QUESTIONS ---------- */
  quizzes: {

    /* TP 1–5 practice (TP = learning objective) */
    tp: {
      title: "TP 1–5 Practice",
      subtitle: "Reading comprehension for each learning objective (TP)",
      icon: "🎯",
      questions: [
        { label: "TP 1 • Explicit Information", passageTitle: "Our School Library",
          passage: "The School Library is a quiet and comfortable room on the second floor beside the teachers' room. It opens every school day from 07.30 a.m. to 03.00 p.m. Inside the library, wooden bookshelves line the walls and hold storybooks, encyclopedias, and dictionaries. There are also six long wooden tables and twenty-four chairs for students who want to read or do homework.",
          question: "Where is the School Library located according to the text?",
          options: ["On the ground floor next to the canteen", "On the second floor beside the teachers' room", "Near the school parking area", "Behind the sports field"],
          answer: 1,
          explanation: "The first sentence says the library is 'on the second floor beside the teachers' room'." },
        { label: "TP 2 • Supporting Details", passageTitle: "The Student Cooperative",
          passage: "Our Student Cooperative is a neat shop near the main gate. It sells pencils, notebooks, rulers, and healthy snacks at affordable prices for students. On the counter, there is a small calculator and a jar of pens. Every break time, many students visit the cooperative to buy school supplies before the next lesson starts.",
          question: "Which supporting detail is stated in the passage about the cooperative?",
          options: ["It is open twenty-four hours every day.", "It only sells uniforms and shoes.", "There is a small calculator and a jar of pens on the counter.", "Students are not allowed to visit it during break time."],
          answer: 2,
          explanation: "The third sentence says that on the counter there is 'a small calculator and a jar of pens'." },
        { label: "TP 3 • Vocabulary in Context", passageTitle: "Our School Computer Lab",
          passage: "The Computer Lab is a spacious room with thirty computers arranged in neat rows. Each computer is connected to a high-speed internet network so students can search for references and practice digital design smoothly.",
          question: "The word 'spacious' in the first sentence is closest in meaning to ....",
          options: ["very narrow and dark", "wide and roomy", "old and broken", "noisy and crowded"],
          answer: 1,
          explanation: "A room that fits thirty computers in neat rows must be big. So 'spacious' means 'wide and roomy' (luas)." },
        { label: "TP 4 • Main Idea", passageTitle: "The School Photo Studio",
          passage: "Our Photo Studio is a bright room equipped with softbox lamps, a white backdrop, and digital cameras. Students use this room to take portrait photos, practice lighting techniques, and edit pictures for school magazines. The studio helps students learn photography in a practical way.",
          question: "What is the main idea of the text?",
          options: ["The school photo studio is a well-equipped room that supports students' photography practice.", "School magazines are printed only once every five years.", "Digital cameras cannot be used inside indoor rooms.", "Students rarely use the photo studio for school projects."],
          answer: 0,
          explanation: "The whole text describes a well-equipped photo studio that helps students practice photography." },
        { label: "TP 5 • Matching Statements", passageTitle: "Grade XI Classroom",
          passage: "Classroom XI TKJ 1 is a clean and well-organized room. Two air conditioners keep the room cool even at noon. A large whiteboard hangs in front of the class, and a bulletin board on the back wall displays students' English posters and schedules.",
          question: "Which statement is IN ACCORDANCE with the passage?",
          options: ["The room becomes very hot at noon because there is no air conditioner.", "Students' English posters are displayed on the bulletin board on the back wall.", "The whiteboard is placed on the ceiling.", "The classroom is messy and has no schedule."],
          answer: 1,
          explanation: "The last sentence says 'a bulletin board on the back wall displays students' English posters and schedules', so option B matches the text." }
      ]
    },

    /* TKA simulation (exam mode: timer, question numbers, and a "not sure" flag) */
    tka: {
      title: "TKA Simulation",
      subtitle: "Tes Kemampuan Akademik • English",
      icon: "🏆",
      stimuli: {
        bromo: {
          title: "Mount Bromo",
          paragraphs: [
            "Mount Bromo is one of the most iconic volcanoes in East Java, Indonesia. Standing at about 2,329 meters above sea level, it is famous not for its extreme height, but for its dramatic sunrise views and the vast sea of sand surrounding its crater.",
            "Unlike many towering peaks, Bromo features a wide, smoking crater at its summit and a flat sandy plain known as Pasir Berbisik (Whispering Sand). Visitors usually travel across the sand sea by jeep or on horseback before climbing the concrete stairs up to the crater rim. Early in the morning, cool mountain air and golden light over Mount Semeru in the distance create a memorable experience for travelers."
          ]
        },
        joglo: {
          title: "Traditional Javanese Joglo House",
          paragraphs: [
            "A Joglo is a traditional Javanese house known for its distinctive tall, pyramid-like roof and sturdy wooden pillars. Built mainly from durable teak wood, the house reflects harmony with nature and warm Indonesian hospitality.",
            "At the heart of the Joglo is the pendopo, a wide, open front pavilion without walls where guests are welcomed and traditional performances are often held. Four main central pillars called saka guru support the highest section of the roof, giving the building both strength and a graceful silhouette. Behind the open pavilion sit quieter inner rooms used by the family for daily life."
          ]
        },
        komodo: {
          title: "The Komodo Dragon",
          paragraphs: [
            "The Komodo dragon is the largest living lizard in the world. It lives on a few islands in East Nusa Tenggara, Indonesia, such as Komodo, Rinca, and Flores. An adult Komodo can grow up to three meters long and weigh around seventy kilograms.",
            "This giant reptile has rough, scaly skin in gray and brown colors. Its legs are short but strong, and each foot has sharp claws. The Komodo also has a long, yellow, forked tongue. It flicks its tongue in and out to detect the smell of food from far away. Because of its unique features, the Komodo dragon attracts many tourists from around the world."
          ]
        }
      },
      questions: [
        { stimulus: "bromo", label: "Explicit Information",
          question: "According to the text, what makes Mount Bromo famous besides its sunrise views?",
          options: ["Its extreme height compared to other volcanoes", "The vast sea of sand surrounding its crater", "Snow-covered peaks all year round", "Dense rainforests covering the crater rim"],
          answer: 1,
          explanation: "Paragraph 1 says Bromo is famous 'for its dramatic sunrise views and the vast sea of sand surrounding its crater'." },
        { stimulus: "bromo", label: "Vocabulary in Context",
          question: "The word 'vast' in 'the vast sea of sand' is closest in meaning to ....",
          options: ["narrow", "enormous", "shallow", "temporary"],
          answer: 1,
          explanation: "'Vast' means very wide or very large, so the closest word is 'enormous'." },
        { stimulus: "bromo", label: "Inference",
          question: "Why do visitors probably start their trip early in the morning?",
          options: ["The stairs to the crater are closed in the afternoon", "Jeeps only operate at midnight", "Early morning offers sunrise views and cool air", "Pasir Berbisik disappears after sunrise"],
          answer: 2,
          explanation: "The text mentions 'dramatic sunrise views' and 'Early in the morning, cool mountain air and golden light...'. So the morning gives sunrise views and cool air." },
        { stimulus: "bromo", label: "Reference",
          question: "The word 'its' in 'Bromo features a wide, smoking crater at its summit' refers to ....",
          options: ["Mount Semeru", "Mount Bromo", "Whispering Sand", "The concrete stairs"],
          answer: 1,
          explanation: "The subject of the sentence is 'Bromo', so 'its' refers to Mount Bromo." },
        { stimulus: "joglo", label: "Main Idea",
          question: "What is the main focus of the text?",
          options: ["Comparing modern apartments with office towers", "Describing the features and parts of a traditional Joglo house", "Explaining how to carve teak furniture", "Telling a story about a family trip"],
          answer: 1,
          explanation: "The whole text describes the features and parts of a Joglo house (pendopo, saka guru, inner rooms)." },
        { stimulus: "joglo", label: "Explicit Information",
          question: "What is the function of the 'pendopo'?",
          options: ["A wide, open front pavilion where guests are welcomed and events are held", "A locked storage room underground", "A narrow hallway connecting two bedrooms", "A stone wall around the backyard"],
          answer: 0,
          explanation: "The pendopo is 'a wide, open front pavilion without walls where guests are welcomed and traditional performances are often held'." },
        { stimulus: "joglo", label: "Details & Functions",
          question: "What role do the four main pillars ('saka guru') have?",
          options: ["They block sunlight from the front yard", "They support the highest part of the roof and add strength and beauty", "They replace the wooden floor in the kitchen", "They are used only during harvest festivals"],
          answer: 1,
          explanation: "The saka guru support the highest part of the roof and give the building strength and a graceful shape." },
        { stimulus: "joglo", label: "Text Structure",
          question: "How does the second paragraph support the first paragraph?",
          options: ["By giving specific details about the house's layout and main parts", "By telling a past event that happened last week", "By listing steps to paint a wooden wall", "By arguing that traditional houses are useless"],
          answer: 0,
          explanation: "Paragraph 2 is the Description part: it gives details about the layout and main parts of the Joglo house." },
        { stimulus: "komodo", label: "Explicit Information",
          question: "Where does the Komodo dragon live?",
          options: ["In the forests of Sumatra", "On some islands in East Nusa Tenggara", "In the rivers of Kalimantan", "On the beaches of Bali"],
          answer: 1,
          explanation: "Paragraph 1: 'It lives on a few islands in East Nusa Tenggara, Indonesia, such as Komodo, Rinca, and Flores.'" },
        { stimulus: "komodo", label: "Details & Functions",
          question: "What does the Komodo use its tongue for?",
          options: ["To climb tall trees", "To keep its body cool", "To detect the smell of food", "To make a loud sound"],
          answer: 2,
          explanation: "The text says: 'It flicks its tongue in and out to detect the smell of food from far away.'" },
        { stimulus: "komodo", label: "Matching Statements",
          question: "Which statement is NOT TRUE according to the text?",
          options: ["The Komodo has sharp claws.", "An adult Komodo can be three meters long.", "The Komodo has smooth skin without scales.", "The Komodo attracts many tourists."],
          answer: 2,
          explanation: "The text says the Komodo has 'rough, scaly skin', not smooth skin without scales." },
        { stimulus: "komodo", label: "Language Features",
          question: "The text mostly uses Simple Present Tense because ....",
          options: ["it tells a story that happened in the past", "it describes facts about the Komodo dragon", "it gives instructions to make something", "it predicts what will happen in the future"],
          answer: 1,
          explanation: "Descriptive Text uses Simple Present because it states general facts about its subject." }
      ]
    },

    /* Final quiz */
    kuis: {
      title: "Final Quiz",
      subtitle: "Everything about Descriptive Text",
      icon: "🎓",
      questions: [
        { label: "Social Function", question: "What is the main social function of a Descriptive Text?",
          options: ["To retell past events in order", "To describe a specific person, place, or thing in detail", "To persuade readers to buy a product", "To explain how to cook a dish"],
          answer: 1, explanation: "A Descriptive Text describes a particular person, place, or thing in detail." },
        { label: "Generic Structure", question: "Which part of a Descriptive Text introduces the specific place being described?",
          options: ["Identification", "Reorientation", "Resolution", "Events"],
          answer: 0, explanation: "'Identification' introduces the object or place that will be described." },
        { label: "Language Features", question: "Which tense is mostly used in Descriptive Text?",
          options: ["Simple Past Tense", "Present Continuous Tense", "Simple Present Tense", "Future Perfect Tense"],
          answer: 2, explanation: "Simple Present is used because the text states facts and permanent features." },
        { label: "Language Features", question: "Complete the sentence: 'Our school library ___ tall wooden bookshelves.'",
          options: ["have", "has", "having", "are"],
          answer: 1, explanation: "'Our school library' is singular (one), so we use 'has'." },
        { label: "Vocabulary", question: "The Indonesian meaning of 'spacious classroom' is ....",
          options: ["ruang kelas yang sempit", "ruang kelas yang luas", "ruang kelas yang kotor", "ruang kelas yang gelap"],
          answer: 1, explanation: "'Spacious' means luas, so 'spacious classroom' means ruang kelas yang luas." },
        { label: "Reading", passage: "The School Cooperative is a neat shop near the main gate. It sells stationery, notebooks, and healthy snacks for students.",
          question: "Where is the School Cooperative located?",
          options: ["Inside the science lab", "Near the main gate", "On the rooftop", "Behind the basketball court"],
          answer: 1, explanation: "The text says it is 'a neat shop near the main gate'." },
        { label: "Reading", passage: "Our Photo Studio is a bright room on the ground floor. Two softbox lights stand beside a digital camera on a tripod.",
          question: "Where is the digital camera placed?",
          options: ["On a tripod beside two softbox lights", "Inside a locked drawer", "On the school roof", "Under a wooden bench"],
          answer: 0, explanation: "The second sentence says: 'Two softbox lights stand beside a digital camera on a tripod'." },
        { label: "Language Features", question: "Which group of words consists ONLY of adjectives?",
          options: ["clean, bright, neat, cozy", "desk, monitor, shelf, gate", "reads, writes, opens, cleans", "quickly, loudly, carefully, slowly"],
          answer: 0, explanation: "Clean, bright, neat, and cozy are all adjectives." },
        { label: "Generic Structure", question: "In a text about a classroom, details about wall colors, desks, and lighting belong to ....",
          options: ["Identification", "Description", "Orientation", "Coda"],
          answer: 1, explanation: "Physical details (colors, desks, lighting) belong to the 'Description' part." },
        { label: "Vocabulary", question: "What does 'neat rows' mean in 'The computers are arranged in neat rows'?",
          options: ["Barisan yang rapi", "Tumpukan yang berantakan", "Kotak yang rusak", "Kabel yang panjang"],
          answer: 0, explanation: "'Neat' means rapi and 'rows' means barisan, so 'neat rows' means barisan yang rapi." }
      ]
    }
  }
};

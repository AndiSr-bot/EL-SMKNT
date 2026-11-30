/* =====================================================================
   LEARNING CONTENT: lessons, questions, and game data
   ---------------------------------------------------------------------
   Every learning text shown in the app lives in this file.
   (Buttons and menus live in i18n.js.)
   Rules:
   - Text is always wrapped in "double quotes".
   - Items are separated by commas.
   - "answer" is the number of the correct option, counted from 0
     (0 = A, 1 = B, 2 = C, 3 = D).
   - Fields ending in "Id" (explanationId, labelId, titleId, descId, ...)
     are the Indonesian version. They are shown when the student switches
     the app to Indonesian, or as translation aids. Write them in Indonesian.
   - Reading texts, questions, and answer options stay in English because
     they are the English learning material.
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
    tkaMinutes: 20,
    // Language shown the first time the app is opened: "en" or "id"
    defaultLanguage: "en"
  },

  /* ---------- LESSON ---------- */
  materi: {
    definition: {
      en: "Descriptive Text is a text that describes a particular person, place, or thing in detail — its appearance, characteristics, parts, colors, and functions — so the reader can clearly imagine it.",
      id: "Descriptive Text adalah teks yang menggambarkan orang, tempat, atau benda tertentu secara rinci (ciri fisik, bagian-bagian, warna, hingga fungsinya) agar pembaca seolah-olah bisa melihatnya langsung."
    },
    socialFunction: {
      en: "To describe a particular person, place, or thing in specific detail so the reader can visualize it clearly.",
      id: "Untuk menggambarkan orang, tempat (seperti lab, koperasi, studio), atau benda tertentu secara rinci agar pembaca bisa membayangkannya."
    },
    structure: [
      {
        key: "identification",
        title: "Identification",
        nick: "Introduce it first", nickId: "Kenalan dulu",
        icon: "👋",
        en: "Introduces the specific person, place, or thing that will be described.",
        id: "Memperkenalkan objek/tempat yang akan dideskripsikan secara umum.",
        example: "The Computer Laboratory at our school is a clean and modern room."
      },
      {
        key: "description",
        title: "Description",
        nick: "Then give the details", nickId: "Ceritakan detailnya",
        icon: "🔍",
        en: "Describes the parts, qualities, sizes, colors, and functions in detail.",
        id: "Menjabarkan ciri fisik, bagian, ukuran, warna, dan fungsi secara rinci.",
        example: "This spacious room has thirty computers arranged in neat rows."
      }
    ],
    features: [
      {
        icon: "🎯",
        title: "Specific Participant",
        desc: "A particular object or place, not a general one.",
        descId: "Objek/tempat tertentu, bukan umum.",
        examples: ["Our School Cooperative", "The Photo Studio", "Classroom XI TKJ 1"]
      },
      {
        icon: "⏱️",
        title: "Simple Present Tense",
        desc: "Used to state facts that are true now.",
        descId: "Dipakai untuk menyatakan fakta yang berlaku sekarang.",
        examples: ["It has 30 computers.", "The classroom is clean.", "It sells stationery."]
      },
      {
        icon: "🎨",
        title: "Adjectives",
        desc: "Words that describe how a thing or place looks or feels.",
        descId: "Kata sifat untuk menggambarkan keadaan benda/tempat.",
        examples: ["clean", "bright", "neat", "spacious", "cozy"]
      },
      {
        icon: "🔗",
        title: "Linking Verbs",
        desc: "Verbs that connect the subject with its description.",
        descId: "Kata kerja penghubung subjek dengan keterangannya.",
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
        identId: "Laboratorium Komputer di sekolah kami adalah ruangan yang bersih dan modern bagi siswa untuk mempraktikkan keterampilan TI. Ruangan ini terletak di lantai dua di sebelah perpustakaan sekolah.",
        desc: "This {a|spacious} room {v|has} thirty computers arranged in {a|neat} rows. Each desk {v|has} a {a|bright} monitor, a {a|black} keyboard, and {a|fast} internet access. In front of the class, there {v|is} a {a|big} {a|white} projector screen and a teacher's desk. The room {v|is} {a|cool} and {a|comfortable} because it {v|has} two air conditioners.",
        descId: "Ruangan yang luas ini memiliki tiga puluh komputer yang disusun dalam barisan yang rapi. Setiap meja memiliki monitor yang cerah, keyboard hitam, dan akses internet cepat. Di depan kelas, terdapat layar proyektor putih besar dan meja guru. Ruangan ini sejuk dan nyaman karena memiliki dua pendingin ruangan (AC)."
      },
      {
        key: "koperasi",
        label: "School Cooperative",
        icon: "🛒",
        title: "The Student Cooperative",
        ident: "The Student Cooperative {v|is} a {a|small} but {a|well-organized} shop near the main gate of our school. It {v|sells} stationery, notebooks, snacks, and bottled drinks for students and teachers.",
        identId: "Koperasi Siswa adalah toko kecil tetapi tertata rapi di dekat gerbang utama sekolah kami. Tempat ini menjual alat tulis, buku catatan, camilan, dan minuman kemasan untuk siswa dan guru.",
        desc: "Inside the shop, {a|wooden} shelves {v|stand} along the walls and {v|display} {a|colorful} pens, rulers, and school bags. A {a|neat} glass counter {v|sits} near the door where the cashier {v|serves} customers politely. The floor {v|is} {a|clean} and {a|shiny}, and a fan {v|keeps} the air {a|fresh}.",
        descId: "Di dalam toko, rak-rak kayu berdiri di sepanjang dinding dan memajang pulpen warna-warni, penggaris, serta tas sekolah. Sebuah etalase kaca yang rapi berada di dekat pintu tempat kasir melayani pembeli dengan sopan. Lantainya bersih dan berkilau, dan sebuah kipas angin membuat udara tetap segar."
      },
      {
        key: "studio",
        label: "Photo Studio",
        icon: "📸",
        title: "Our School Photo Studio",
        ident: "Our School Photo Studio {v|is} a {a|creative} room on the ground floor used by multimedia and photography students. It {v|is} a {a|quiet} and {a|well-lit} space for taking portraits and product photos.",
        identId: "Studio Foto Sekolah kami adalah ruangan kreatif di lantai dasar yang digunakan siswa multimedia dan fotografi. Ruangan ini tenang dan terang, cocok untuk memotret wajah dan produk.",
        desc: "In the center of the studio, there {v|is} a roll of {a|seamless} backdrop paper in {a|white} and {a|gray}. Two softbox studio lights {v|stand} on {a|tall} tripods beside a {a|digital} camera on a {a|sturdy} stand. A {a|small} table on the side {v|holds} {a|extra} lenses and memory cards.",
        descId: "Di tengah studio, terdapat gulungan kertas latar (backdrop) berwarna putih dan abu-abu. Dua lampu studio softbox berdiri di atas tripod tinggi di samping kamera digital pada penyangga yang kokoh. Sebuah meja kecil di samping menyimpan lensa tambahan dan kartu memori."
      }
    ],
    // Understanding check at the end of the lesson
    check: [
      {
        question: "The part of the text that INTRODUCES the place being described is called ....",
        options: ["Identification", "Description", "Orientation", "Resolution"],
        answer: 0,
        explanation: "Identification is the 'introduce it first' part. It tells the reader which place or thing the text is about.",
        explanationId: "Identification = bagian 'kenalan dulu'. Isinya memperkenalkan tempat/benda yang akan dibahas."
      },
      {
        question: "Which sentence uses Simple Present Tense correctly?",
        options: ["The library had tall shelves.", "The library has tall shelves.", "The library will having tall shelves.", "The library having tall shelves."],
        answer: 1,
        explanation: "'The library has tall shelves.' uses Simple Present (has) because it states a fact that is true now.",
        explanationId: "'The library has tall shelves.' memakai Simple Present (has) karena menyatakan fakta yang berlaku sekarang."
      },
      {
        question: "The words 'spacious, neat, bright' are ....",
        options: ["Verbs", "Adverbs", "Adjectives", "Nouns"],
        answer: 2,
        explanation: "All three are adjectives: spacious (luas), neat (rapi), bright (terang).",
        explanationId: "Ketiganya adalah kata sifat (adjectives): luas, rapi, terang."
      }
    ]
  },

  /* ---------- GAME 1: VIRTUAL TOUR ---------- */
  tour: [
    {
      key: "lab",
      name: "Computer Laboratory",
      nameId: "Lab Komputer",
      scene: "tourLab",
      hotspots: [
        { id: "lab-monitor", x: 21, y: 46, name: "Desktop Computer & Monitor", idMeaning: "Komputer meja & layar monitor",
          desc: "Each student desk has a bright monitor and a black keyboard for practicing office and coding tasks.",
          descId: "Setiap meja siswa memiliki monitor yang cerah dan keyboard hitam untuk berlatih tugas perkantoran dan pemrograman.",
          vocab: ["bright monitor", "black keyboard", "student desk"] },
        { id: "lab-projector", x: 50, y: 22, name: "Projector Screen", idMeaning: "Layar proyektor",
          desc: "A large white screen hangs on the front wall so the teacher can show clear instructions and slides.",
          descId: "Layar putih besar tergantung di dinding depan agar guru bisa menampilkan instruksi dan slide dengan jelas.",
          vocab: ["large white screen", "front wall", "instructions"] },
        { id: "lab-desk", x: 50, y: 70, name: "Teacher's Wooden Desk", idMeaning: "Meja kayu guru",
          desc: "The brown wooden desk stands in front of the room and holds the teacher's laptop and attendance book.",
          descId: "Meja kayu cokelat berada di depan ruangan dan memuat laptop guru serta buku absensi.",
          vocab: ["brown wooden desk", "in front of", "attendance book"] }
      ]
    },
    {
      key: "library",
      name: "School Library",
      nameId: "Perpustakaan",
      scene: "tourLibrary",
      hotspots: [
        { id: "lib-shelves", x: 20, y: 40, name: "Tall Wooden Bookshelves", idMeaning: "Rak buku kayu yang tinggi",
          desc: "Tall brown bookshelves hold hundreds of textbooks, dictionaries, and storybooks in neat order.",
          descId: "Rak buku kayu cokelat yang tinggi menyimpan ratusan buku pelajaran, kamus, dan buku cerita dengan rapi.",
          vocab: ["tall brown shelves", "dictionaries", "neat order"] },
        { id: "lib-table", x: 52, y: 66, name: "Round Reading Table", idMeaning: "Meja baca bundar",
          desc: "A round wooden table in the middle of the library gives students a quiet spot to read and discuss.",
          descId: "Meja kayu bundar di tengah perpustakaan memberi siswa tempat tenang untuk membaca dan berdiskusi.",
          vocab: ["round wooden table", "quiet spot", "in the middle"] },
        { id: "lib-window", x: 81, y: 28, name: "Wide Glass Window", idMeaning: "Jendela kaca yang lebar",
          desc: "The wide glass window lets natural sunlight enter the room so reading feels bright and pleasant.",
          descId: "Jendela kaca yang lebar membuat cahaya matahari masuk sehingga membaca terasa terang dan nyaman.",
          vocab: ["wide glass window", "natural sunlight", "pleasant"] }
      ]
    },
    {
      key: "studio",
      name: "Design & Photo Studio",
      nameId: "Studio Foto",
      scene: "tourStudio",
      hotspots: [
        { id: "stu-backdrop", x: 50, y: 40, name: "Clean White Backdrop", idMeaning: "Latar belakang putih bersih",
          desc: "A smooth white backdrop in the center creates a clean background for student portraits and product photos.",
          descId: "Latar putih yang halus di tengah menciptakan latar bersih untuk foto wajah siswa dan foto produk.",
          vocab: ["smooth white backdrop", "center", "portraits"] },
        { id: "stu-light", x: 18, y: 28, name: "Studio Softbox Light", idMeaning: "Lampu softbox studio",
          desc: "The yellow softbox lamp provides soft lighting so shadows on the subject look gentle.",
          descId: "Lampu softbox kuning memberi cahaya lembut sehingga bayangan pada objek terlihat halus.",
          vocab: ["soft lighting", "gentle shadows", "studio lamp"] },
        { id: "stu-camera", x: 81, y: 42, name: "Digital Camera on Tripod", idMeaning: "Kamera digital di atas tripod",
          desc: "A black digital camera sits steady on a three-legged tripod to capture sharp and clear pictures.",
          descId: "Kamera digital hitam berdiri stabil di atas tripod berkaki tiga untuk menghasilkan foto yang tajam dan jelas.",
          vocab: ["digital camera", "three-legged tripod", "sharp pictures"] }
      ]
    }
  ],

  /* ---------- GAME 2: DESCRIPTION DETECTIVE ---------- */
  detective: [
    { room: "School Cooperative", roomId: "Koperasi Sekolah", scene: "detCoop",
      options: [
        { text: "There are two red circles, one blue circle, and a green box on the brown shelf.", correct: true },
        { text: "There are three blue circles and a yellow box on the brown shelf.", correct: false },
        { text: "The glass counter is on the left side of the shelf.", correct: false }
      ],
      explanation: "The shelf has 2 red circles, 1 blue circle, and 1 green box. The glass counter is on the RIGHT.",
      explanationId: "Di rak ada 2 lingkaran merah, 1 lingkaran biru, dan 1 kotak hijau. Etalase kaca ada di sebelah KANAN." },
    { room: "Grade XI Classroom", roomId: "Ruang Kelas XI", scene: "detClass",
      options: [
        { text: "There are four brown desks and a round table in front of the board.", correct: false },
        { text: "The classroom has a dark board in the middle and two brown desks below it.", correct: true },
        { text: "The board is placed on the floor without a frame.", correct: false }
      ],
      explanation: "There is a dark board with a yellow frame at the top center, and TWO brown desks below it.",
      explanationId: "Di tengah atas ada papan gelap berbingkai kuning, dan di bawahnya ada DUA meja cokelat." },
    { room: "School Photo Studio", roomId: "Studio Foto", scene: "detStudio",
      options: [
        { text: "The camera is on the left side and the backdrop is black.", correct: false },
        { text: "There is no lamp in the studio room.", correct: false },
        { text: "A white backdrop is in the center, with a yellow light on the left and a black camera on the right.", correct: true }
      ],
      explanation: "The white backdrop is in the center, the yellow light is on the LEFT, and the black camera is on the RIGHT.",
      explanationId: "Latar putih di tengah, lampu kuning di KIRI, dan kamera hitam di KANAN." },
    { room: "Library Corner", roomId: "Sudut Perpustakaan", scene: "detLibrary",
      options: [
        { text: "A brown bookshelf holds red, blue, and green books on the left, and a window is on the right.", correct: true },
        { text: "All books on the shelf are black and there is no window.", correct: false },
        { text: "The window is on the left and the bookshelf is on the right.", correct: false }
      ],
      explanation: "The brown shelf with red, blue, and green books is on the LEFT, and the window is on the RIGHT.",
      explanationId: "Rak cokelat berisi buku merah, biru, dan hijau ada di KIRI, sedangkan jendela ada di KANAN." },
    { room: "Administration Office", roomId: "Kantor TU", scene: "detOffice",
      options: [
        { text: "The desk is pink and has three monitors on it.", correct: false },
        { text: "On the gray desk, there is a computer monitor on the left and a white printer on the right.", correct: true },
        { text: "There is no monitor or printer on the desk.", correct: false }
      ],
      explanation: "The gray desk has a computer monitor on the LEFT and a white printer on the RIGHT.",
      explanationId: "Meja abu-abu memuat monitor komputer di KIRI dan printer putih di KANAN." }
  ],

  /* ---------- GAME 3: WORD MATCH ---------- */
  // "en" = English word, "id" = Indonesian meaning (keep it in Indonesian)
  vocabRounds: [
    {
      title: "Round 1 • Adjectives", titleId: "Ronde 1 • Kata Sifat",
      subtitle: "Words to describe places", subtitleId: "Kata sifat untuk menggambarkan tempat",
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
      title: "Round 2 • Places & Objects", titleId: "Ronde 2 • Kata Tempat & Benda",
      subtitle: "Positions and things at school", subtitleId: "Posisi dan benda di sekolah",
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

  /* ---------- GAME 4: SENTENCE ORDER ---------- */
  // Write the sentences in the CORRECT order. The app shuffles them itself.
  arrange: [
    {
      title: "School Cooperative", titleId: "Koperasi Sekolah",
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
      title: "Our Classroom", titleId: "Ruang Kelas",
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
      title: "Administration Office", titleId: "Kantor TU",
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

  /* ---------- GAME 5: WHO AM I? ---------- */
  whoami: [
    { answer: "Printer", emoji: "🖨️",
      clues: ["I usually stand on a desk in the office.", "I am connected to a computer.", "I put words and pictures on paper."],
      options: ["Printer", "Projector", "Telephone", "Scanner"] },
    { answer: "Whiteboard", emoji: "📋",
      clues: ["I hang on the front wall of the classroom.", "I am white, flat, and wide.", "Teachers write on me with markers."],
      options: ["Window", "Whiteboard", "Bulletin board", "Door"] },
    { answer: "Library", emoji: "📚",
      clues: ["I am a quiet room in the school.", "I have many tall shelves.", "Students borrow books from me."],
      options: ["Canteen", "Office", "Library", "Laboratory"] },
    { answer: "Tripod", emoji: "📷",
      clues: ["I have three long legs.", "You can find me in the photo studio.", "I hold a camera steady."],
      options: ["Chair", "Tripod", "Softbox", "Table"] },
    { answer: "Canteen", emoji: "🍜",
      clues: ["I am a busy place during break time.", "I smell like fried rice and snacks.", "Students buy food and drinks here."],
      options: ["Cooperative", "Canteen", "Mosque", "Parking area"] },
    { answer: "Keyboard", emoji: "⌨️",
      clues: ["I am usually black and have many buttons.", "I lie in front of a monitor.", "You press my keys to type letters."],
      options: ["Mouse", "Speaker", "Keyboard", "Calculator"] }
  ],

  /* ---------- PRACTICE QUESTIONS ---------- */
  quizzes: {

    /* TP 1–5 practice (TP = learning objective) */
    tp: {
      title: "TP 1–5 Practice", titleId: "Latihan TP 1–5",
      subtitle: "Reading comprehension for each learning objective (TP)", subtitleId: "Pemahaman bacaan per Tujuan Pembelajaran",
      icon: "🎯",
      questions: [
        { label: "TP 1 • Explicit Information", labelId: "TP 1 • Informasi Tersurat", passageTitle: "Our School Library",
          passage: "The School Library is a quiet and comfortable room on the second floor beside the teachers' room. It opens every school day from 07.30 a.m. to 03.00 p.m. Inside the library, wooden bookshelves line the walls and hold storybooks, encyclopedias, and dictionaries. There are also six long wooden tables and twenty-four chairs for students who want to read or do homework.",
          question: "Where is the School Library located according to the text?",
          options: ["On the ground floor next to the canteen", "On the second floor beside the teachers' room", "Near the school parking area", "Behind the sports field"],
          answer: 1,
          explanation: "The first sentence says the library is 'on the second floor beside the teachers' room'.",
          explanationId: "Kalimat pertama menyebutkan perpustakaan ada 'on the second floor beside the teachers' room' (di lantai dua, di sebelah ruang guru)." },
        { label: "TP 2 • Supporting Details", labelId: "TP 2 • Detail Pendukung", passageTitle: "The Student Cooperative",
          passage: "Our Student Cooperative is a neat shop near the main gate. It sells pencils, notebooks, rulers, and healthy snacks at affordable prices for students. On the counter, there is a small calculator and a jar of pens. Every break time, many students visit the cooperative to buy school supplies before the next lesson starts.",
          question: "Which supporting detail is stated in the passage about the cooperative?",
          options: ["It is open twenty-four hours every day.", "It only sells uniforms and shoes.", "There is a small calculator and a jar of pens on the counter.", "Students are not allowed to visit it during break time."],
          answer: 2,
          explanation: "The third sentence says that on the counter there is 'a small calculator and a jar of pens'.",
          explanationId: "Kalimat ketiga menyebutkan di atas meja kasir ada 'a small calculator and a jar of pens'." },
        { label: "TP 3 • Vocabulary in Context", labelId: "TP 3 • Makna Kosakata", passageTitle: "Our School Computer Lab",
          passage: "The Computer Lab is a spacious room with thirty computers arranged in neat rows. Each computer is connected to a high-speed internet network so students can search for references and practice digital design smoothly.",
          question: "The word 'spacious' in the first sentence is closest in meaning to ....",
          options: ["very narrow and dark", "wide and roomy", "old and broken", "noisy and crowded"],
          answer: 1,
          explanation: "A room that fits thirty computers in neat rows must be big. So 'spacious' means 'wide and roomy' (luas).",
          explanationId: "Ruangan yang muat 30 komputer dalam barisan rapi pasti luas. Jadi 'spacious' = 'wide and roomy' (luas/lapang)." },
        { label: "TP 4 • Main Idea", labelId: "TP 4 • Gagasan Utama", passageTitle: "The School Photo Studio",
          passage: "Our Photo Studio is a bright room equipped with softbox lamps, a white backdrop, and digital cameras. Students use this room to take portrait photos, practice lighting techniques, and edit pictures for school magazines. The studio helps students learn photography in a practical way.",
          question: "What is the main idea of the text?",
          options: ["The school photo studio is a well-equipped room that supports students' photography practice.", "School magazines are printed only once every five years.", "Digital cameras cannot be used inside indoor rooms.", "Students rarely use the photo studio for school projects."],
          answer: 0,
          explanation: "The whole text describes a well-equipped photo studio that helps students practice photography.",
          explanationId: "Seluruh teks menggambarkan studio foto yang lengkap dan membantu siswa berlatih fotografi." },
        { label: "TP 5 • Matching Statements", labelId: "TP 5 • Kesesuaian Pernyataan", passageTitle: "Grade XI Classroom",
          passage: "Classroom XI TKJ 1 is a clean and well-organized room. Two air conditioners keep the room cool even at noon. A large whiteboard hangs in front of the class, and a bulletin board on the back wall displays students' English posters and schedules.",
          question: "Which statement is IN ACCORDANCE with the passage?",
          options: ["The room becomes very hot at noon because there is no air conditioner.", "Students' English posters are displayed on the bulletin board on the back wall.", "The whiteboard is placed on the ceiling.", "The classroom is messy and has no schedule."],
          answer: 1,
          explanation: "The last sentence says 'a bulletin board on the back wall displays students' English posters and schedules', so option B matches the text.",
          explanationId: "Kalimat terakhir: 'a bulletin board on the back wall displays students' English posters and schedules'. Jadi pilihan B sesuai bacaan." }
      ]
    },

    /* TKA simulation (exam mode: timer, question numbers, and a "not sure" flag) */
    tka: {
      title: "TKA Simulation", titleId: "Simulasi TKA",
      subtitle: "Tes Kemampuan Akademik • English", subtitleId: "Tes Kemampuan Akademik • Bahasa Inggris",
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
        { stimulus: "bromo", label: "Explicit Information", labelId: "Informasi Tersurat",
          question: "According to the text, what makes Mount Bromo famous besides its sunrise views?",
          options: ["Its extreme height compared to other volcanoes", "The vast sea of sand surrounding its crater", "Snow-covered peaks all year round", "Dense rainforests covering the crater rim"],
          answer: 1,
          explanation: "Paragraph 1 says Bromo is famous 'for its dramatic sunrise views and the vast sea of sand surrounding its crater'.",
          explanationId: "Paragraf 1: Bromo terkenal 'for its dramatic sunrise views and the vast sea of sand surrounding its crater'." },
        { stimulus: "bromo", label: "Vocabulary in Context", labelId: "Kosakata Kontekstual",
          question: "The word 'vast' in 'the vast sea of sand' is closest in meaning to ....",
          options: ["narrow", "enormous", "shallow", "temporary"],
          answer: 1,
          explanation: "'Vast' means very wide or very large, so the closest word is 'enormous'.",
          explanationId: "'Vast' artinya sangat luas, paling dekat dengan 'enormous' (sangat besar)." },
        { stimulus: "bromo", label: "Inference", labelId: "Makna Tersirat (Inferensi)",
          question: "Why do visitors probably start their trip early in the morning?",
          options: ["The stairs to the crater are closed in the afternoon", "Jeeps only operate at midnight", "Early morning offers sunrise views and cool air", "Pasir Berbisik disappears after sunrise"],
          answer: 2,
          explanation: "The text mentions 'dramatic sunrise views' and 'Early in the morning, cool mountain air and golden light...'. So the morning gives sunrise views and cool air.",
          explanationId: "Teks menyebut 'dramatic sunrise views' dan 'Early in the morning, cool mountain air and golden light...'. Jadi pagi hari memberi pemandangan matahari terbit dan udara sejuk." },
        { stimulus: "bromo", label: "Reference", labelId: "Rujukan Kata",
          question: "The word 'its' in 'Bromo features a wide, smoking crater at its summit' refers to ....",
          options: ["Mount Semeru", "Mount Bromo", "Whispering Sand", "The concrete stairs"],
          answer: 1,
          explanation: "The subject of the sentence is 'Bromo', so 'its' refers to Mount Bromo.",
          explanationId: "Subjek kalimatnya 'Bromo', jadi 'its' merujuk pada Mount Bromo." },
        { stimulus: "joglo", label: "Main Idea", labelId: "Gagasan Utama",
          question: "What is the main focus of the text?",
          options: ["Comparing modern apartments with office towers", "Describing the features and parts of a traditional Joglo house", "Explaining how to carve teak furniture", "Telling a story about a family trip"],
          answer: 1,
          explanation: "The whole text describes the features and parts of a Joglo house (pendopo, saka guru, inner rooms).",
          explanationId: "Seluruh teks menggambarkan ciri fisik dan bagian-bagian rumah Joglo (pendopo, saka guru, ruang dalam)." },
        { stimulus: "joglo", label: "Explicit Information", labelId: "Informasi Tersurat",
          question: "What is the function of the 'pendopo'?",
          options: ["A wide, open front pavilion where guests are welcomed and events are held", "A locked storage room underground", "A narrow hallway connecting two bedrooms", "A stone wall around the backyard"],
          answer: 0,
          explanation: "The pendopo is 'a wide, open front pavilion without walls where guests are welcomed and traditional performances are often held'.",
          explanationId: "Pendopo adalah 'a wide, open front pavilion without walls where guests are welcomed and traditional performances are often held'." },
        { stimulus: "joglo", label: "Details & Functions", labelId: "Detail & Fungsi Bagian",
          question: "What role do the four main pillars ('saka guru') have?",
          options: ["They block sunlight from the front yard", "They support the highest part of the roof and add strength and beauty", "They replace the wooden floor in the kitchen", "They are used only during harvest festivals"],
          answer: 1,
          explanation: "The saka guru support the highest part of the roof and give the building strength and a graceful shape.",
          explanationId: "Saka guru menopang atap tertinggi sekaligus memberi kekuatan dan bentuk yang anggun." },
        { stimulus: "joglo", label: "Text Structure", labelId: "Struktur Teks",
          question: "How does the second paragraph support the first paragraph?",
          options: ["By giving specific details about the house's layout and main parts", "By telling a past event that happened last week", "By listing steps to paint a wooden wall", "By arguing that traditional houses are useless"],
          answer: 0,
          explanation: "Paragraph 2 is the Description part: it gives details about the layout and main parts of the Joglo house.",
          explanationId: "Paragraf 2 adalah bagian Description: merinci tata letak dan bagian utama rumah Joglo." },
        { stimulus: "komodo", label: "Explicit Information", labelId: "Informasi Tersurat",
          question: "Where does the Komodo dragon live?",
          options: ["In the forests of Sumatra", "On some islands in East Nusa Tenggara", "In the rivers of Kalimantan", "On the beaches of Bali"],
          answer: 1,
          explanation: "Paragraph 1: 'It lives on a few islands in East Nusa Tenggara, Indonesia, such as Komodo, Rinca, and Flores.'",
          explanationId: "Paragraf 1: 'It lives on a few islands in East Nusa Tenggara, Indonesia, such as Komodo, Rinca, and Flores.'" },
        { stimulus: "komodo", label: "Details & Functions", labelId: "Detail & Fungsi Bagian",
          question: "What does the Komodo use its tongue for?",
          options: ["To climb tall trees", "To keep its body cool", "To detect the smell of food", "To make a loud sound"],
          answer: 2,
          explanation: "The text says: 'It flicks its tongue in and out to detect the smell of food from far away.'",
          explanationId: "Teks: 'It flicks its tongue in and out to detect the smell of food from far away.' (untuk mencium bau makanan)." },
        { stimulus: "komodo", label: "Matching Statements", labelId: "Kesesuaian Pernyataan",
          question: "Which statement is NOT TRUE according to the text?",
          options: ["The Komodo has sharp claws.", "An adult Komodo can be three meters long.", "The Komodo has smooth skin without scales.", "The Komodo attracts many tourists."],
          answer: 2,
          explanation: "The text says the Komodo has 'rough, scaly skin', not smooth skin without scales.",
          explanationId: "Teks menyebut kulit Komodo 'rough, scaly skin' (kasar dan bersisik), bukan halus tanpa sisik." },
        { stimulus: "komodo", label: "Language Features", labelId: "Kaidah Kebahasaan",
          question: "The text mostly uses Simple Present Tense because ....",
          options: ["it tells a story that happened in the past", "it describes facts about the Komodo dragon", "it gives instructions to make something", "it predicts what will happen in the future"],
          answer: 1,
          explanation: "Descriptive Text uses Simple Present because it states general facts about its subject.",
          explanationId: "Descriptive Text memakai Simple Present karena menyatakan fakta yang berlaku umum tentang objeknya." }
      ]
    },

    /* Final quiz */
    kuis: {
      title: "Final Quiz", titleId: "Kuis Akhir",
      subtitle: "Everything about Descriptive Text", subtitleId: "Semua materi Descriptive Text",
      icon: "🎓",
      questions: [
        { label: "Social Function", question: "What is the main social function of a Descriptive Text?",
          options: ["To retell past events in order", "To describe a specific person, place, or thing in detail", "To persuade readers to buy a product", "To explain how to cook a dish"],
          answer: 1, explanation: "A Descriptive Text describes a particular person, place, or thing in detail.",
          explanationId: "Tujuan Descriptive Text adalah menggambarkan orang, tempat, atau benda tertentu secara rinci." },
        { label: "Generic Structure", question: "Which part of a Descriptive Text introduces the specific place being described?",
          options: ["Identification", "Reorientation", "Resolution", "Events"],
          answer: 0, explanation: "'Identification' introduces the object or place that will be described.",
          explanationId: "'Identification' memperkenalkan objek atau tempat yang akan dideskripsikan." },
        { label: "Language Features", question: "Which tense is mostly used in Descriptive Text?",
          options: ["Simple Past Tense", "Present Continuous Tense", "Simple Present Tense", "Future Perfect Tense"],
          answer: 2, explanation: "Simple Present is used because the text states facts and permanent features.",
          explanationId: "Simple Present dipakai karena teks menyatakan fakta dan ciri yang tetap." },
        { label: "Language Features", question: "Complete the sentence: 'Our school library ___ tall wooden bookshelves.'",
          options: ["have", "has", "having", "are"],
          answer: 1, explanation: "'Our school library' is singular (one), so we use 'has'.",
          explanationId: "'Our school library' itu tunggal (satu), jadi memakai 'has'." },
        { label: "Vocabulary", question: "The Indonesian meaning of 'spacious classroom' is ....",
          options: ["ruang kelas yang sempit", "ruang kelas yang luas", "ruang kelas yang kotor", "ruang kelas yang gelap"],
          answer: 1, explanation: "'Spacious' means luas, so 'spacious classroom' means ruang kelas yang luas.",
          explanationId: "'Spacious' = luas, jadi 'spacious classroom' = ruang kelas yang luas." },
        { label: "Reading", passage: "The School Cooperative is a neat shop near the main gate. It sells stationery, notebooks, and healthy snacks for students.",
          question: "Where is the School Cooperative located?",
          options: ["Inside the science lab", "Near the main gate", "On the rooftop", "Behind the basketball court"],
          answer: 1, explanation: "The text says it is 'a neat shop near the main gate'.",
          explanationId: "Teks: 'a neat shop near the main gate' (di dekat gerbang utama)." },
        { label: "Reading", passage: "Our Photo Studio is a bright room on the ground floor. Two softbox lights stand beside a digital camera on a tripod.",
          question: "Where is the digital camera placed?",
          options: ["On a tripod beside two softbox lights", "Inside a locked drawer", "On the school roof", "Under a wooden bench"],
          answer: 0, explanation: "The second sentence says: 'Two softbox lights stand beside a digital camera on a tripod'.",
          explanationId: "Kalimat kedua: 'Two softbox lights stand beside a digital camera on a tripod'." },
        { label: "Language Features", question: "Which group of words consists ONLY of adjectives?",
          options: ["clean, bright, neat, cozy", "desk, monitor, shelf, gate", "reads, writes, opens, cleans", "quickly, loudly, carefully, slowly"],
          answer: 0, explanation: "Clean, bright, neat, and cozy are all adjectives.",
          explanationId: "Clean, bright, neat, cozy semuanya kata sifat (adjectives)." },
        { label: "Generic Structure", question: "In a text about a classroom, details about wall colors, desks, and lighting belong to ....",
          options: ["Identification", "Description", "Orientation", "Coda"],
          answer: 1, explanation: "Physical details (colors, desks, lighting) belong to the 'Description' part.",
          explanationId: "Rincian ciri fisik (warna, meja, cahaya) masuk bagian 'Description'." },
        { label: "Vocabulary", question: "What does 'neat rows' mean in 'The computers are arranged in neat rows'?",
          options: ["Barisan yang rapi", "Tumpukan yang berantakan", "Kotak yang rusak", "Kabel yang panjang"],
          answer: 0, explanation: "'Neat' means rapi and 'rows' means barisan, so 'neat rows' means barisan yang rapi.",
          explanationId: "'Neat' = rapi, 'rows' = barisan. Jadi 'neat rows' = barisan yang rapi." }
      ]
    }
  }
};

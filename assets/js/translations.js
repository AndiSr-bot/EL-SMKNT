/* =====================================================================
   INDONESIAN TRANSLATIONS for the "See translation" buttons
   ---------------------------------------------------------------------
   The app itself stays in English. Students can tap "See translation"
   next to a lesson text or an instruction to read it in Indonesian.

   Two lists:
   - ui:   translations of interface texts, by their key in ui-text.js
           (instructions, hints, headings).
   - data: translations of learning texts from data.js. The left side
           must be EXACTLY the same English text as in data.js
           (for the model texts: without the {a|...} / {v|...} markers).

   If a text has no translation here, its button simply does not appear.
   So when you change an English text in data.js, copy the new English
   text here too and update its translation.
   Text may use <b>bold</b>.
   ===================================================================== */

window.TRANSLATIONS = {

  /* ---------- INTERFACE TEXTS (key from ui-text.js) ---------- */
  ui: {
    /* home & general */
    'home.intro': 'Ayo belajar <b>Descriptive Text</b> sambil bermain. Kumpulkan XP, buka lencana, dan bersiaplah menghadapi TKA!',
    'home.tipTitle': 'Tips belajar',
    'home.tip': 'Baca materinya dulu, lalu mainkan game untuk menambah kosakata. Terakhir, coba latihan soal dan simulasi TKA.',
    'hub.gamesDesc': 'Belajar kosakata dan struktur teks sambil bermain.',
    'hub.practiceDesc': 'Asah kemampuan membacamu dengan descriptive text dan bersiaplah menghadapi TKA.',
    'id.sub': 'Isi data dirimu dulu, ya. Nilai dan progresmu akan tersimpan otomatis.',
    'rep.sub': 'Ringkasan nilai, XP, dan lencanamu.',

    /* lesson */
    'les.sub': 'Ayo pelajari materinya!',
    'les.defTitle': 'Apa itu Descriptive Text?',
    'les.eg': 'contoh:',
    'les.focus': '💡 Di modul ini kita fokus mendeskripsikan <b>tempat-tempat di sekolah</b>: laboratorium komputer, koperasi, studio foto, ruang kelas, dan kantor.',
    'les.whyTitle': 'Mengapa kita menulis teks ini?',
    'les.rememberTitle': '🎯 Cara mudah mengingatnya',
    'les.remember': 'Bayangkan kamu adalah "kamera" yang terbuat dari kata-kata. Tugasmu adalah membantu pembaca <b>membayangkan</b> tempat itu tanpa melihatnya langsung.',
    'les.structTitle': 'Descriptive text punya 2 bagian',
    'les.structSub': 'Ingat urutannya: <b>perkenalkan dulu</b>, lalu <b>berikan rinciannya</b>.',
    'les.part': 'Bagian {n}',
    'les.featTitle': '4 ciri kebahasaan descriptive text',
    'les.featSub': '👆 Ketuk setiap kartu untuk membaliknya dan melihat contohnya.',
    'les.examples': 'Contoh:',
    'les.breakTitle': 'Ayo bedah teksnya! 🔬',
    'les.breakSub': 'Pilih satu tempat, lalu nyalakan stabilo (penanda warna) untuk melihat struktur dan ciri kebahasaannya.',
    'les.checkTitle': 'Ayo cek apa yang sudah kamu pelajari! ✅',
    'les.checkSub': '📝 Jawab {t} soal singkat. Ketuk jawaban yang menurutmu benar (A, B, C, atau D), lalu baca pembahasannya.',
    'les.r100': 'Sempurna! Kamu siap lanjut 🚀',
    'les.r66': 'Bagus! Kamu sudah memahami materinya 👍',
    'les.rLow': 'Tidak apa-apa, baca sekali lagi, ya 💪',

    /* Description Detective */
    'det.sub': 'Perhatikan warna, jumlah, dan posisi. Kalimat mana yang paling TEPAT?',
    'det.q': 'Kalimat mana yang BENAR?',
    'det.qSub': 'Pilih kalimat yang sesuai dengan gambar.',

    /* Word Match */
    'kata.sub': 'Pasangkan setiap kata bahasa Inggris dengan artinya. Jawabanmu diperiksa di akhir!',
    'kata.hintTitle': '💡 Cara bermain',
    'kata.hint': 'Ketuk sebuah kata, lalu ketuk artinya untuk memasangkannya. Berubah pikiran? Ketuk kartu yang sudah berpasangan untuk membatalkannya. Jika semua kata sudah berpasangan, tekan <b>Check answers</b> (periksa jawaban).',

    /* Sentence Order */
    'sus.sub': 'Seret kalimat-kalimatnya (atau pakai tombol panah) sampai membentuk paragraf yang runtut.',
    'sus.hintTitle': '💡 Petunjuk',
    'sus.hint': 'Kalimat pertama biasanya <b>Identification</b> (memperkenalkan tempatnya). Kalimat-kalimat berikutnya adalah <b>Description</b> (rincian tentang benda, warna, dan posisi).',
    'sus.partialSub': 'Kalimat berwarna merah masih berada di tempat yang salah. Pindahkan lagi, lalu periksa sekali lagi!',

    /* writing practice */
    'tulis.sub': 'Lihat gambar sebuah tempat di sekolah, lalu tulis descriptive text buatanmu sendiri tentang tempat itu.',
    'tulis.choose': 'Pilih tempatnya!',
    'tulis.chooseSub': 'Ketuk salah satu gambar di bawah untuk mulai menulis.',
    'tulis.look': '🔍 Perhatikan gambarnya baik-baik, lalu deskripsikan apa yang kamu lihat.',
    'tulis.tipTitle': '✍️ Tips menulis',
    'tulis.tip': 'Mulailah dengan <b>Identification</b>: perkenalkan tempatnya, misalnya "{starter}". Lalu tulis <b>Description</b>: gambarkan benda-benda, warna, ukuran, dan posisi yang kamu lihat di gambar.',
    'tulis.bank': '💡 Bank kata',
    'tulis.bankSub': 'Ketuk sebuah kata untuk menambahkannya ke tulisanmu.',
    'tulis.writeTitle': '📝 Descriptive text buatanmu',
    'tulis.placeholder': 'Tulis teksmu di sini...',
    'tulis.checkTitle': '✅ Daftar periksa',
    'tulis.c1': 'Perkenalkan tempatnya (Identification)',
    'tulis.c2': 'Gunakan minimal 3 kata sifat (adjectives)',
    'tulis.c3': 'Gunakan Simple Present (is, are, has, have ...)',
    'tulis.c4': 'Tulis minimal {min} kata',
    'tulis.needWords': 'Tulis minimal {min} kata agar bisa selesai',
    'tulis.doneNote': 'Tulisanmu tersimpan di Rapor (Report) dan akan dikirim ke gurumu bersama nilai-nilaimu.',

    /* practice */
    'q.rule1': 'Soal muncul <b>satu per satu</b>.',
    'q.rule2': 'Setelah menjawab, kamu langsung tahu jawabanmu <b>benar atau salah</b>, lengkap dengan <b>pembahasannya</b>.',
    'q.rule3': 'Jawab benar berturut-turut untuk mengumpulkan 🔥 <b>streak</b> (rentetan jawaban benar)!',
    'q.rule4': 'Nilai terbaikmu disimpan di Rapor (Report).',

    /* TKA simulation */
    'tka.rule1': 'Kamu punya waktu <b>{m} menit</b>. Jawabanmu otomatis dikumpulkan saat waktu habis.',
    'tka.rule2': 'Baca setiap <b>teks</b> dengan teliti sebelum menjawab.',
    'tka.rule3': 'Pindah antarsoal dengan tombol atau <b>kotak nomor soal</b>.',
    'tka.rule4': 'Centang <b>Not sure</b> (ragu-ragu) jika kamu belum yakin, lalu periksa lagi soal-soal itu di akhir.',
    'tka.rule5': 'Nilai dan pembahasan muncul <b>setelah kamu mengumpulkan jawaban</b>, sama seperti ujian sungguhan.',
    'tka.confirmSub': 'Periksa sekali lagi sebelum mengumpulkan jawaban.',
    'tka.emptyWarn': '{n} soal masih kosong',
    'tka.emptyWarnSub': 'Jawaban yang kosong dihitung salah. Kamu yakin ingin mengumpulkan?'
  },

  /* ---------- LEARNING TEXTS (exact English text from data.js) ---------- */
  data: {
    /* lesson: definition & purpose */
    "Descriptive Text is a text that describes a particular person, place, or thing in detail — its appearance, characteristics, parts, colors, and functions — so the reader can clearly imagine it.":
      "Descriptive Text adalah teks yang menggambarkan orang, tempat, atau benda tertentu secara rinci — penampilan, ciri-ciri, bagian-bagian, warna, dan fungsinya — sehingga pembaca dapat membayangkannya dengan jelas.",
    "To describe a particular person, place, or thing in specific detail so the reader can visualize it clearly.":
      "Untuk menggambarkan orang, tempat, atau benda tertentu secara rinci agar pembaca dapat membayangkannya dengan jelas.",

    /* lesson: person / place / thing cards */
    "Person": "Orang",
    "My English teacher": "Guru Bahasa Inggrisku",
    "Place": "Tempat",
    "Our computer lab": "Laboratorium komputer kami",
    "Thing": "Benda",
    "A digital camera": "Sebuah kamera digital",

    /* lesson: structure */
    "Identification": "Identifikasi (pengenalan)",
    "Introduce it first": "Perkenalkan dulu",
    "Introduces the specific person, place, or thing that will be described.":
      "Memperkenalkan orang, tempat, atau benda tertentu yang akan dideskripsikan.",
    "The Computer Laboratory at our school is a clean and modern room.":
      "Laboratorium Komputer di sekolah kami adalah ruangan yang bersih dan modern.",
    "Description": "Deskripsi (penggambaran)",
    "Then give the details": "Lalu berikan rinciannya",
    "Describes the parts, qualities, sizes, colors, and functions in detail.":
      "Menggambarkan bagian-bagian, sifat, ukuran, warna, dan fungsinya secara rinci.",
    "This spacious room has thirty computers arranged in neat rows.":
      "Ruangan yang luas ini memiliki tiga puluh komputer yang disusun dalam barisan yang rapi.",

    /* lesson: language features */
    "Specific Participant": "Partisipan Khusus",
    "A particular object or place, not a general one.": "Benda atau tempat tertentu, bukan yang umum.",
    "Our School Cooperative": "Koperasi Sekolah Kami",
    "The Photo Studio": "Studio Foto",
    "Classroom XI TKJ 1": "Ruang Kelas XI TKJ 1",
    "Simple Present Tense": "Simple Present Tense (kalimat waktu sekarang)",
    "Used to state facts that are true now.": "Dipakai untuk menyatakan fakta yang benar saat ini.",
    "It has 30 computers.": "Ruangan itu memiliki 30 komputer.",
    "The classroom is clean.": "Ruang kelasnya bersih.",
    "It sells stationery.": "Tempat itu menjual alat tulis.",
    "Adjectives": "Kata Sifat (Adjectives)",
    "Words that describe how a thing or place looks or feels.":
      "Kata-kata yang menggambarkan bagaimana suatu benda atau tempat terlihat atau terasa.",
    "clean": "bersih",
    "bright": "terang",
    "neat": "rapi",
    "spacious": "luas",
    "cozy": "nyaman",
    "Linking Verbs": "Kata Kerja Penghubung (Linking Verbs)",
    "Verbs that connect the subject with its description.":
      "Kata kerja yang menghubungkan subjek dengan keterangannya.",
    "is / am / are": "adalah",
    "has / have": "memiliki / punya",
    "looks": "terlihat",
    "consists of": "terdiri dari",

    /* lesson: model texts */
    "Our School Computer Laboratory": "Laboratorium Komputer Sekolah Kami",
    "The Computer Laboratory at our school is a clean and modern room for students to practice IT skills. It is located on the second floor next to the school library.":
      "Laboratorium Komputer di sekolah kami adalah ruangan yang bersih dan modern tempat siswa berlatih keterampilan TI. Laboratorium ini terletak di lantai dua, di sebelah perpustakaan sekolah.",
    "This spacious room has thirty computers arranged in neat rows. Each desk has a bright monitor, a black keyboard, and fast internet access. In front of the class, there is a big white projector screen and a teacher's desk. The room is cool and comfortable because it has two air conditioners.":
      "Ruangan yang luas ini memiliki tiga puluh komputer yang disusun dalam barisan yang rapi. Setiap meja memiliki monitor yang terang, keyboard berwarna hitam, dan akses internet yang cepat. Di depan kelas, ada layar proyektor putih yang besar dan meja guru. Ruangan ini sejuk dan nyaman karena memiliki dua pendingin ruangan (AC).",
    "The Student Cooperative": "Koperasi Siswa",
    "The Student Cooperative is a small but well-organized shop near the main gate of our school. It sells stationery, notebooks, snacks, and bottled drinks for students and teachers.":
      "Koperasi Siswa adalah toko kecil tetapi tertata rapi di dekat gerbang utama sekolah kami. Koperasi ini menjual alat tulis, buku tulis, makanan ringan, dan minuman botol untuk siswa dan guru.",
    "Inside the shop, wooden shelves stand along the walls and display colorful pens, rulers, and school bags. A neat glass counter sits near the door where the cashier serves customers politely. The floor is clean and shiny, and a fan keeps the air fresh.":
      "Di dalam toko, rak-rak kayu berdiri di sepanjang dinding dan memajang pulpen warna-warni, penggaris, dan tas sekolah. Sebuah etalase kaca yang rapi berada di dekat pintu, tempat kasir melayani pembeli dengan sopan. Lantainya bersih dan mengilap, dan sebuah kipas angin menjaga udara tetap segar.",
    "Our School Photo Studio": "Studio Foto Sekolah Kami",
    "Our School Photo Studio is a creative room on the ground floor used by multimedia and photography students. It is a quiet and well-lit space for taking portraits and product photos.":
      "Studio Foto Sekolah Kami adalah ruangan kreatif di lantai dasar yang digunakan oleh siswa multimedia dan fotografi. Studio ini adalah ruang yang tenang dan terang untuk membuat foto potret dan foto produk.",
    "In the center of the studio, there is a roll of seamless backdrop paper in white and gray. Two softbox studio lights stand on tall tripods beside a digital camera on a sturdy stand. A small table on the side holds extra lenses and memory cards.":
      "Di tengah studio, ada gulungan kertas latar (backdrop) tanpa sambungan berwarna putih dan abu-abu. Dua lampu studio softbox berdiri di atas tripod yang tinggi, di samping kamera digital pada penyangga yang kokoh. Sebuah meja kecil di sisi ruangan menyimpan lensa cadangan dan kartu memori.",

    /* lesson: understanding check */
    "The part of the text that INTRODUCES the place being described is called ....":
      "Bagian teks yang MEMPERKENALKAN tempat yang sedang dideskripsikan disebut ....",
    "Identification is the 'introduce it first' part. It tells the reader which place or thing the text is about.":
      "Identification adalah bagian 'perkenalkan dulu'. Bagian ini memberi tahu pembaca tempat atau benda apa yang dibahas dalam teks.",
    "Which sentence uses Simple Present Tense correctly?":
      "Kalimat mana yang menggunakan Simple Present Tense dengan benar?",
    "'The library has tall shelves.' uses Simple Present (has) because it states a fact that is true now.":
      "'The library has tall shelves.' memakai Simple Present (has) karena kalimat itu menyatakan fakta yang benar saat ini.",
    "The words 'spacious, neat, bright' are ....":
      "Kata-kata 'spacious, neat, bright' termasuk ....",
    "All three are adjectives: spacious (luas), neat (rapi), bright (terang).":
      "Ketiganya adalah kata sifat (adjectives): spacious (luas), neat (rapi), bright (terang).",

    /* writing practice: places & word banks */
    "School Library": "Perpustakaan Sekolah",
    "Classroom": "Ruang Kelas",
    "Computer Laboratory": "Laboratorium Komputer",
    "Photo Studio": "Studio Foto",
    "quiet": "tenang", "comfortable": "nyaman", "tidy": "rapi", "tall": "tinggi", "wooden": "terbuat dari kayu",
    "bookshelves": "rak-rak buku", "colorful books": "buku-buku warna-warni", "a long table": "sebuah meja panjang",
    "a clock": "sebuah jam dinding", "next to": "di sebelah",
    "whiteboard": "papan tulis putih", "desks and chairs": "meja dan kursi", "neat rows": "barisan yang rapi",
    "bulletin board": "papan pengumuman / mading", "air conditioner": "pendingin ruangan (AC)",
    "in front of": "di depan", "on the left": "di sebelah kiri",
    "modern": "modern", "cool": "sejuk", "computers": "komputer-komputer", "monitors": "monitor",
    "keyboards": "keyboard (papan ketik)", "projector screen": "layar proyektor", "two rows": "dua baris",
    "purple chairs": "kursi-kursi ungu",
    "creative": "kreatif", "well-lit": "terang / pencahayaannya bagus", "white backdrop": "latar belakang putih",
    "softbox lights": "lampu softbox", "digital camera": "kamera digital", "tripod": "tripod (penyangga berkaki tiga)",
    "sturdy": "kokoh", "a small table": "sebuah meja kecil", "in the center of": "di tengah-tengah", "beside": "di samping",

    /* practice: subtitles */
    "Reading comprehension for each learning objective (TP)":
      "Pemahaman bacaan untuk setiap tujuan pembelajaran (TP)",
    "Everything about Descriptive Text": "Semua tentang Descriptive Text",

    /* practice: TP 1–5 questions */
    "Where is the School Library located according to the text?":
      "Menurut teks, di mana letak Perpustakaan Sekolah?",
    "Which supporting detail is stated in the passage about the cooperative?":
      "Rincian pendukung mana yang disebutkan dalam bacaan tentang koperasi?",
    "The word 'spacious' in the first sentence is closest in meaning to ....":
      "Kata 'spacious' pada kalimat pertama paling dekat artinya dengan ....",
    "What is the main idea of the text?":
      "Apa gagasan utama teks tersebut?",
    "Which statement is IN ACCORDANCE with the passage?":
      "Pernyataan mana yang SESUAI dengan bacaan?",

    /* practice: Final Quiz questions */
    "What is the main social function of a Descriptive Text?":
      "Apa fungsi sosial utama dari Descriptive Text?",
    "Which part of a Descriptive Text introduces the specific place being described?":
      "Bagian mana dari Descriptive Text yang memperkenalkan tempat tertentu yang sedang dideskripsikan?",
    "Which tense is mostly used in Descriptive Text?":
      "Tense apa yang paling banyak digunakan dalam Descriptive Text?",
    "Complete the sentence: 'Our school library ___ tall wooden bookshelves.'":
      "Lengkapi kalimat berikut: 'Our school library ___ tall wooden bookshelves.'",
    "The Indonesian meaning of 'spacious classroom' is ....":
      "Arti 'spacious classroom' dalam bahasa Indonesia adalah ....",
    "Where is the School Cooperative located?":
      "Di mana letak Koperasi Sekolah?",
    "Where is the digital camera placed?":
      "Di mana kamera digital diletakkan?",
    "Which group of words consists ONLY of adjectives?":
      "Kelompok kata mana yang HANYA berisi kata sifat (adjectives)?",
    "In a text about a classroom, details about wall colors, desks, and lighting belong to ....":
      "Dalam teks tentang ruang kelas, rincian tentang warna dinding, meja, dan pencahayaan termasuk bagian ....",
    "What does 'neat rows' mean in 'The computers are arranged in neat rows'?":
      "Apa arti 'neat rows' dalam kalimat 'The computers are arranged in neat rows'?"
  }
};

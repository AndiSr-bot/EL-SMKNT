# Panduan Aplikasi "Descriptive Text Explorer"

Panduan ini ditulis untuk pembuat aplikasi. Tidak perlu paham teknologi untuk mengikutinya. 😊

Aplikasi bisa tampil dalam **Bahasa Inggris atau Bahasa Indonesia**. Siswa tinggal menekan tombol
**EN | ID** di bagian atas layar. Pilihannya tersimpan, jadi tidak perlu diatur ulang setiap kali dibuka.

- Yang ikut berganti bahasa: menu, tombol, petunjuk, pesan, dan **pembahasan soal**.
- Yang tetap berbahasa Inggris: teks bacaan, soal, pilihan jawaban, dan kosakata, karena itu bahan
  pelajaran Bahasa Inggrisnya.
- Bahasa yang muncul pertama kali bisa diatur di `assets/js/data.js`, pada baris
  `defaultLanguage: "en"` (ganti menjadi `"id"` untuk Bahasa Indonesia).
- Selama Simulasi TKA berlangsung, bahasa tidak bisa diganti agar jawaban siswa tidak hilang.

---

## 1. Cara membuka aplikasi

1. Buka folder **eL_SMKNT**.
2. Klik dua kali file **index.html**.
3. Aplikasi akan terbuka di browser (Chrome, Safari, dan sebagainya).

Aplikasi bisa dibuka di **HP maupun laptop**. Tampilannya menyesuaikan ukuran layar dengan sendirinya.

> Catatan: huruf yang lucu (font) dan pengiriman nilai ke Google Sheets butuh internet.
> Fitur lainnya tetap jalan walaupun internet sedang tidak ada.

---

## 2. Isi aplikasi

| Menu | Isinya |
|---|---|
| 🏠 **Home** (Beranda) | Sapaan untuk siswa, level & XP, progres belajar, dan koleksi lencana |
| 📖 **Lesson** (Materi) | 6 langkah: Definition → Purpose → Structure → Language Features (kartu yang bisa dibalik) → Text Breakdown (kata sifat & kata kerja diberi warna) → Check Yourself |
| 🎮 **Games** | Virtual Tour, Description Detective, Word Match, Sentence Order, Who Am I? |
| 📝 **Practice** (Latihan) | TP 1–5 Practice, TKA Simulation (ada waktu, nomor soal, tombol *Not sure* / ragu-ragu), Final Quiz |
| 🏅 **Report** (Rapor) | Nilai semua kegiatan, tombol *Send Scores to Teacher* / *Download* / *Print*, dan tombol *Switch student* (ganti siswa) |

**Agar siswa makin semangat:**
- Setiap kegiatan memberi **XP (poin)**. Kalau XP-nya cukup, siswa **naik level**: Beginner → Explorer → Word Detective → Description Expert → Descriptive Master.
- Ada **9 lencana (badges)** yang bisa dikumpulkan.
- Jawaban benar langsung mendapat **suara, animasi, dan pembahasan**.
- Ada tombol 🔊 **Listen** untuk mendengar cara membaca kalimat Bahasa Inggris.
- Suara bisa dimatikan lewat tombol 🔊 di pojok kanan atas.

---

## 3. Cara mengganti atau menambah soal

Semua tulisan (materi, soal, dan isi game) ada di **satu file**:
`assets/js/data.js`

Buka file tersebut dengan aplikasi pengedit teks (misalnya **TextEdit** di Mac atau **Notepad** di Windows).

Contoh satu soal:

```
{ label: "Vocabulary", question: "The Indonesian meaning of 'spacious classroom' is ....",
  options: ["ruang kelas yang sempit", "ruang kelas yang luas", "ruang kelas yang kotor", "ruang kelas yang gelap"],
  answer: 1, explanation: "'Spacious' means luas, so 'spacious classroom' means ruang kelas yang luas." },
```

- `question` = pertanyaannya
- `options` = pilihan jawaban (A, B, C, D)
- `answer` = jawaban yang benar. **Hitungannya dimulai dari 0**: 0 = A, 1 = B, 2 = C, 3 = D
- `explanation` = pembahasan yang muncul setelah siswa menjawab

- `explanationId` = pembahasan versi Bahasa Indonesia (muncul saat aplikasi dipakai dalam Bahasa Indonesia)

Bagian lain yang namanya berakhiran **Id** (misalnya `labelId`, `titleId`, `descId`) juga
versi Bahasa Indonesia. Kalau menambah soal baru, isi juga bagian `explanationId`-nya. Kalau
lupa, aplikasi otomatis memakai versi Bahasa Inggris.

⚠️ Hal yang perlu diperhatikan:
- Jangan sampai **tanda kutip** `"` atau **koma** `,` terhapus.
- Setelah menyimpan, buka ulang (refresh) aplikasi di browser untuk melihat hasilnya.
- Kalau ragu, minta tolong Claude: *"Tolong tambahkan soal tentang ... ke Final Quiz"*.

Lama waktu TKA Simulation juga bisa diubah di bagian atas file yang sama (`tkaMinutes: 20`).

---

## 4. Ke mana nilai siswa disimpan?

- Nilai siswa **tersimpan otomatis di HP/laptop yang dipakai siswa**.
- Kalau satu laptop dipakai bergantian (misalnya di lab), buka **Report → Switch student** sebelum siswa berikutnya mulai. Pastikan nilai siswa sebelumnya sudah **dikirim atau diunduh**.
- Tombol **Download** menghasilkan file yang bisa dibuka di Excel.
- Tombol **Send Scores to Teacher** bisa mengirim nilai langsung ke Google Sheets guru. Fitur ini perlu diatur sekali dulu (lihat bagian 5). Kalau belum diatur, tombol ini otomatis mengunduh file sebagai gantinya.

---

## 5. (Opsional) Mengirim nilai otomatis ke Google Sheets

Cukup dilakukan **satu kali** oleh guru:

1. Buka **Google Sheets** dan buat spreadsheet baru, misalnya "Rekap Nilai Descriptive Text".
2. Klik menu **Ekstensi → Apps Script**.
3. Hapus semua tulisan yang ada, lalu tempel kode berikut:

```
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(data));
  }
  var header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(header.map(function (h) { return data[h] !== undefined ? data[h] : ''; }));
  return ContentService.createTextOutput('ok');
}
```

4. Klik **Deploy → New deployment**, lalu pilih jenis **Web app**.
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
5. Klik **Deploy**, izinkan aksesnya, lalu **salin alamat (URL)** yang muncul.
6. Buka file `assets/js/data.js`, cari baris `googleSheetsUrl: ""`, lalu tempel alamat tadi di antara tanda kutip. Contoh:
   `googleSheetsUrl: "https://script.google.com/macros/s/xxxx/exec",`
7. Simpan. Sekarang setiap siswa yang menekan **Send Scores to Teacher** akan muncul sebagai satu baris baru di Google Sheets.

---

## 6. Agar siswa bisa membukanya dari HP masing-masing (online)

Supaya bisa dibuka lewat sebuah link, aplikasi perlu "diunggah" ke internet. Cara paling mudah dan gratis:

1. Buka **https://app.netlify.com/drop**.
2. Daftar atau masuk dengan akun Google.
3. **Seret seluruh folder `eL_SMKNT`** ke kotak yang tersedia di halaman tersebut.
4. Tunggu sebentar. Netlify akan memberi sebuah link yang bisa dibagikan ke siswa.

Setiap kali isi soal diubah, ulangi langkah 3 agar versi online ikut diperbarui.

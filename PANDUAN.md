# Panduan Aplikasi "Descriptive Text Explorer"

Panduan ini ditulis untuk pembuat aplikasi. Tidak perlu paham teknologi untuk mengikutinya. 😊

Seluruh tampilan aplikasi memakai **Bahasa Inggris saja**: menu, tombol, petunjuk, materi, soal,
dan pembahasan. Tidak ada tombol ganti bahasa. Satu-satunya tulisan Bahasa Indonesia ada di game
**Word Match**, karena di game itu siswa memang mencocokkan kata Bahasa Inggris dengan artinya.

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
| 🎮 **Games** | Description Detective, Word Match, Sentence Order |
| 📝 **Practice** (Latihan) | **Let's Create Your Own Descriptive Text!** (siswa memilih gambar tempat, lalu menulis teks sendiri), TP 1–5 Practice, TKA Simulation (ada waktu, nomor soal, tombol *Not sure* / ragu-ragu), Final Quiz |
| 🏅 **Report** (Rapor) | Nilai semua kegiatan, tombol *Send Scores to Teacher* / *Download* / *Print*, dan tombol *Switch student* (ganti siswa) |

**Agar siswa makin semangat:**
- Setiap kegiatan memberi **XP (poin)**. Kalau XP-nya cukup, siswa **naik level**: Beginner → Explorer → Word Detective → Description Expert → Descriptive Master.
- Ada **8 lencana (badges)** yang bisa dikumpulkan.
- Di materi, latihan, dan sebagian besar game, jawaban benar langsung mendapat **suara, animasi, dan pembahasan**.
- Khusus **Word Match**, siswa memasangkan semua kata dulu. Benar/salahnya baru terlihat setelah
  menekan **Check answers** di akhir, lengkap dengan daftar jawaban yang benar.
- Ada tombol 🔊 **Listen** untuk mendengar cara membaca kalimat Bahasa Inggris.
- Ada tombol kecil 🌐 **See translation** di samping teks pelajaran dan setiap perintah/petunjuk.
  Kalau diketuk, terjemahan Bahasa Indonesianya muncul di bawahnya (ketuk lagi untuk
  menyembunyikan). Tujuannya agar siswa yang belum lancar tetap paham apa yang diminta.
  - Ada di: semua teks di **Lesson** (termasuk teks contoh, soal *Check Yourself*, dan pembahasannya),
    petunjuk cara bermain di **Games**, aturan di awal setiap **Practice**, serta pertanyaan
    (bukan bacaan dan bukan pilihan jawaban) di **TP 1–5 Practice** dan **Final Quiz**.
  - Sengaja **tidak** ada di soal **TKA Simulation**, agar rasanya tetap seperti ujian sungguhan.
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

Tulis semuanya dalam **Bahasa Inggris**, termasuk pembahasannya.

⚠️ Hal yang perlu diperhatikan:
- Jangan sampai **tanda kutip** `"` atau **koma** `,` terhapus.
- Setelah menyimpan, buka ulang (refresh) aplikasi di browser untuk melihat hasilnya.
- Kalau ragu, minta tolong Claude: *"Tolong tambahkan soal tentang ... ke Final Quiz"*.

Lama waktu TKA Simulation juga bisa diubah di bagian atas file yang sama (`tkaMinutes: 20`).

### Latihan menulis "Let's Create Your Own Descriptive Text!"

Cara kerjanya untuk siswa:
1. Siswa memilih satu dari 4 gambar (**Choose the place!**): School Library, Classroom,
   Computer Laboratory, Photo Studio.
2. Muncul gambar besar, **bank kata** (kata bantuan yang bisa diketuk untuk langsung ditambahkan),
   tips menulis, dan kotak bertuliskan **"Write your text here..."**.
3. Saat siswa mengetik, **daftar periksa** tercentang otomatis: sudah memperkenalkan tempatnya,
   memakai minimal 3 kata sifat, memakai Simple Present, dan jumlah kata minimal.
4. Tombol **Finish** baru aktif setelah tulisan mencapai jumlah kata minimal (awalnya 40 kata).
   Setelah selesai, siswa mendapat XP, lencana *Young Writer*, dan melihat tulisannya dengan
   kata sifat (kuning) dan kata kerja (hijau) ditandai warna.
5. Tulisan tersimpan otomatis (tidak hilang walau pindah halaman), dan **ikut masuk ke Rapor**
   (kolom *My Descriptive Text*), jadi guru bisa membacanya di file unduhan atau Google Sheets.

Yang bisa Anda ubah di `data.js` (bagian `writing`):
- `minWords: 40` → jumlah kata minimal.
- `wordBank` → kata-kata bantuan untuk setiap tempat. Jika menambah kata baru, tambahkan juga
  terjemahannya di `translations.js`.

ℹ️ Kalau Google Sheets Anda **sudah terlanjur dibuat sebelum fitur ini ada**, tambahkan sendiri
judul kolom `My Descriptive Text` di baris paling atas (baris judul) agar tulisan siswa ikut tercatat.

### Terjemahan untuk tombol "See translation"

Terjemahan Bahasa Indonesia disimpan di file terpisah: `assets/js/translations.js`.
Isinya berpasangan: **kalimat Inggris** di kiri, **terjemahannya** di kanan. Contoh:

```
"Where is the School Cooperative located?":
  "Di mana letak Koperasi Sekolah?",
```

- Kalimat Inggris di kiri harus **sama persis** dengan yang ada di `data.js` (huruf besar-kecil,
  titik, dan tanda baca juga harus sama).
- Kalau Anda **mengubah atau menambah** soal/teks di `data.js`, salin juga kalimat Inggrisnya
  ke `translations.js` lalu tulis terjemahannya.
- Kalau sebuah teks belum punya terjemahan, tombol *See translation*-nya **tidak muncul**
  (aplikasi tetap berjalan normal, tidak rusak).
- Kalau ragu, minta tolong Claude: *"Tolong buatkan terjemahan untuk soal yang baru saya tambahkan"*.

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

export interface EssayQuestion {
  id: string;
  meetingId: number;
  text: string;
  timeLimit: number; // Dalam detik (contoh: 300 = 5 menit)
  rubric: string; // Instruksi rahasia untuk AI Grader
}

export const ESSAY_BANK: EssayQuestion[] = [
  // ==========================================
  // MINGGU 1: Pengenalan Komputer & Bahasa Pemrograman
  // ==========================================
  {
    id: 'm1-essay-1',
    meetingId: 1,
    text: 'Dalam materi interaktif, komputer sering dianalogikan sebagai seorang koki super cepat yang memiliki ingatan fotografis, namun sayangnya ia sama sekali tidak tahu cara memasak tanpa instruksi. Jelaskan kaitan analogi "Koki", "Buku Resep", dan "Bahasa Translator" (seperti Compiler/Interpreter) dalam dunia pemrograman komputer berdasarkan pemahaman Anda sendiri!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Analogi Koki (30 poin): Harus menjelaskan bahwa koki merepresentasikan Komputer/CPU yang sangat cepat tapi tidak bisa apa-apa tanpa diinstruksikan.
      2. Analogi Buku Resep (35 poin): Harus menjelaskan bahwa buku resep merepresentasikan Program/Algoritma, yakni urutan langkah yang memberi tahu komputer apa yang harus dilakukan.
      3. Analogi Translator (35 poin): Harus menjelaskan bahwa karena bahasa tingkat tinggi (resep) tidak dimengerti langsung oleh koki (mesin), dibutuhkan translator (Compiler/Interpreter) untuk mengubahnya ke bahasa mesin (0 dan 1).
      Berikan nilai maksimal 100 jika ketiga elemen dijelaskan dengan logis. Kurangi proporsional jika ada analogi yang salah tafsir.
    `
  },
  {
    id: 'm1-essay-2',
    meetingId: 1,
    text: 'Mengapa komputer di level perangkat keras (hardware) hanya bisa memahami Bahasa Mesin yang berupa angka biner (0 dan 1)? Jelaskan alasan teknisnya secara sederhana.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Sifat Elektronik (50 poin): Harus menyinggung bahwa komputer pada dasarnya adalah kumpulan saklar elektronik (transistor).
      2. Logika Biner (50 poin): Menjelaskan bahwa saklar elektronik hanya mengenal dua status kelistrikan: ON (ada arus = 1) dan OFF (tidak ada arus = 0), sehingga semua instruksi harus diterjemahkan ke dalam bahasa biner.
    `
  },
  {
    id: 'm1-essay-3',
    meetingId: 1,
    text: 'Bayangkan jika hingga saat ini tidak pernah diciptakan Bahasa Pemrograman Tingkat Tinggi (seperti Python, JavaScript, Java) dan semua programmer di seluruh dunia harus terus menulis kode dalam Bahasa Mesin (0 dan 1). Jelaskan minimal 2 (dua) dampak negatif yang akan terjadi pada perkembangan teknologi saat ini!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Dampak 1: Kesulitan & Waktu (50 poin): Membuat program akan sangat lambat, memakan waktu lama, dan rentan terhadap kesalahan manusia (human error).
      2. Dampak 2: Perkembangan Teknologi Terhambat (50 poin): Sedikitnya orang yang bisa memprogram karena sangat sulit dipelajari, sehingga aplikasi modern (game 3D, AI, web raksasa) tidak mungkin bisa dibuat sekompleks sekarang.
    `
  },
  {
    id: 'm1-essay-4',
    meetingId: 1,
    text: 'Dalam sejarah perkembangan komputer, cara manusia memberikan instruksi kepada mesin mengalami evolusi yang sangat dramatis—mulai dari Era Mekanik (punch card), Generasi 1 (merangkai kabel fisik/patch cables pada komputer tabung vakum seperti ENIAC), hingga era modern (mengetik teks kode tingkat tinggi pada mikroprosesor). Jelaskan perbedaan mendasar bagaimana seorang "programmer" bekerja di Generasi 1 dibandingkan dengan programmer di era modern saat ini, serta mengapa evolusi tersebut sangat menentukan kemajuan teknologi!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Pemahaman Generasi 1 (40 poin): Harus menjelaskan bahwa memprogram di generasi awal adalah pekerjaan fisik yang berat dan manual, yaitu merangkai/mencolok ratusan kabel (patch cables), menyetel saklar listrik, atau melubangi kartu (punch cards) secara mekanis/elektronik langsung ke sirkuit mesin tanpa adanya monitor atau bahasa teks.
      2. Pemahaman Era Modern (35 poin): Menjelaskan bahwa programmer modern bekerja di lapisan abstraksi perangkat lunak, mengetik kode menggunakan teks bahasa tingkat tinggi (mirip bahasa manusia/Inggris) melalui keyboard/layar, dan penerjemah (compiler/interpreter) yang mengurus konfigurasi sinyal perangkat keras secara otomatis.
      3. Dampak & Urgensi Evolusi (25 poin): Menjelaskan bahwa evolusi dari fisik ke abstraksi teks membuat pembuatan program menjadi jauh lebih cepat, fleksibel, mudah didokumentasikan dan diperbaiki (debugging), serta memungkinkan terciptanya sistem perangkat lunak yang sangat kompleks dan canggih saat ini.
    `
  },
  {
    id: 'm1-essay-5',
    meetingId: 1,
    text: 'Apa fungsi utama dari Translator (seperti Compiler atau Interpreter) dalam ekosistem pemrograman? Jelaskan apa yang terjadi jika Anda mencoba menjalankan kode Python langsung ke CPU tanpa menggunakan Translator.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Fungsi Translator (50 poin): Berfungsi menjembatani manusia dan mesin dengan menerjemahkan instruksi bahasa tingkat tinggi (bahasa manusia) menjadi instruksi bahasa tingkat rendah/mesin (0 dan 1).
      2. Tanpa Translator (50 poin): CPU akan menolak/tidak mengenali teks tersebut ("Syntax Error" / gagal dieksekusi) karena CPU tidak memiliki kemampuan bawaan untuk membaca huruf atau sintaks bahasa manusia.
    `
  },
  
  // ==========================================
  // MINGGU 2: Arsitektur & Organisasi Komputer
  // ==========================================
  {
    id: 'm2-essay-1',
    meetingId: 2,
    text: 'Jelaskan dengan kata-kata Anda sendiri bagaimana siklus *Fetch - Decode - Execute* bekerja di dalam Central Processing Unit (CPU) saat menjalankan sebuah instruksi dari program komputer! Sertakan penjelasan singkat mengenai peran Control Unit (CU) dan Arithmetic Logic Unit (ALU) dalam siklus tersebut.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Siklus F-D-E (50 poin): Harus menjelaskan bahwa CPU mengambil (Fetch) instruksi dari memori, menerjemahkannya (Decode) agar dimengerti mesin, lalu menjalankannya (Execute).
      2. Peran CU & ALU (50 poin): Harus menyebutkan bahwa Control Unit (CU) berperan sebagai pengatur/mandor yang mengarahkan instruksi, dan ALU berperan sebagai kalkulator untuk operasi matematika atau logika.
    `
  },
  {
    id: 'm2-essay-2',
    meetingId: 2,
    text: 'Mengapa sistem komputer dari tingkat paling dasar (perangkat keras) harus menggunakan Sistem Bilangan Biner (0 dan 1) untuk menyimpan dan mengolah data, bukan Sistem Desimal (0-9) yang biasa digunakan manusia sehari-hari? Berikan alasan teknisnya secara singkat dan logis.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Sifat Perangkat Keras (50 poin): Harus menjelaskan bahwa komputer terdiri dari sirkuit elektronik dan jutaan saklar kecil (transistor) yang beroperasi dengan arus listrik.
      2. Logika Dua Keadaan (50 poin): Komponen elektronik jauh lebih stabil dan tahan terhadap noise jika hanya membedakan dua keadaan ekstrem: ada tegangan/menyala (1) dan tidak ada tegangan/mati (0), dibandingkan harus membedakan 10 tingkat tegangan berbeda (Desimal).
    `
  },
  {
    id: 'm2-essay-3',
    meetingId: 2,
    text: 'Jelaskan perbedaan mendasar antara istilah "Arsitektur Komputer" dan "Organisasi Komputer"! Berikan contoh konkret untuk memperjelas batas perbedaan keduanya bagi seorang pengembang perangkat lunak (*software developer*).',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Arsitektur Komputer (40 poin): Berkaitan dengan atribut logis sistem yang terlihat oleh pemrogram (seperti set instruksi, format data, mekanisme I/O, pengalamatan memori).
      2. Organisasi Komputer (40 poin): Berkaitan dengan unit-unit operasional fisik dan interkoneksinya yang mewujudkan spesifikasi arsitektur tersebut (seperti sinyal kontrol, teknologi memori, frekuensi clock sirkuit).
      3. Contoh Konkret (20 poin): Misalnya arsitektur x86 didukung oleh banyak prosesor berbeda (Intel vs AMD) dengan organisasi internal fisik yang berbeda.
    `
  },
  {
    id: 'm2-essay-4',
    meetingId: 2,
    text: 'Sistem bilangan Heksadesimal (basis 16) sangat sering digunakan dalam pemrograman komputer (seperti representasi warna web #FF0000 atau alamat memori 0x7FFF). Mengapa Heksadesimal lebih disukai daripada Biner dalam penulisan oleh manusia? Jelaskan hubungan 1 digit Heksadesimal terhadap jumlah bit Biner!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Keringkasan & Keterbacaan (50 poin): Menjelaskan bahwa bilangan biner terlalu panjang dan rentan salah ketik bagi manusia (misal 11111111 vs FF). Heksadesimal memperpendek penulisan biner secara signifikan.
      2. Konversi Tepat 4 Bit (50 poin): Menjelaskan bahwa 1 digit heksadesimal (0-F) tepat mewakili 4 bit biner (nibble), karena 2^4 = 16. Sehingga 1 Byte (8 bit) selalu pas diwakili oleh tepat 2 digit heksadesimal.
    `
  },
  {
    id: 'm2-essay-5',
    meetingId: 2,
    text: 'Jelaskan konsep hierarki satuan data dalam komputasi dari satuan terkecil Bit hingga Byte, Kilobyte (KB), dan Megabyte (MB)! Mengapa dalam perhitungan kapasitas memori biner, 1 KB bernilai 1024 Byte dan bukan 1000 Byte?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Hierarki Satuan (50 poin): Menjelaskan bahwa 1 Byte = 8 Bit, dan satuan selanjutnya adalah kelipatan kapasitas penyimpanan memori.
      2. Alasan Basis 2 / 1024 (50 poin): Komputer beroperasi dengan sistem biner (basis 2). Angka 1024 adalah hasil dari 2^10, yang merupakan perpangkatan biner terdekat dengan angka 1000 pada sistem desimal.
    `
  },

  // ==========================================
  // MINGGU 3: Fondasi Algoritma
  // ==========================================
  {
    id: 'm3-essay-1',
    meetingId: 3,
    text: 'Jelaskan secara singkat kelebihan dan kekurangan dari masing-masing teknik penyajian algoritma (Deskriptif Naratif, Flowchart, dan Pseudocode)! Berdasarkan analisis tersebut, teknik mana yang menurut Anda paling cocok dan efektif jika Anda bekerja dalam sebuah tim pembuatan software yang beranggotakan Programmer (Teknis) dan Klien Bisnis (Non-Teknis) secara bersamaan?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Kelebihan/Kekurangan ke-3 Teknik (60 poin): Menyebutkan Deskriptif (mudah bagi awam tapi bertele-tele bagi programmer), Flowchart (visual jelas tapi makan tempat jika program besar), Pseudocode (sangat terstruktur, mudah diubah ke bahasa asli, tapi awam mungkin kurang paham).
      2. Pemilihan Teknik yang Tepat (40 poin): Jawaban ideal adalah Flowchart (karena menjembatani visual untuk klien dan struktur logika untuk programmer) ATAU kombinasi Deskriptif & Pseudocode yang diberikan alasan masuk akal.
    `
  },
  {
    id: 'm3-essay-2',
    meetingId: 3,
    text: 'Tiga struktur dasar penyusun algoritma adalah Sequential (Berurutan), Selection (Percabangan), dan Looping (Perulangan). Berikan masing-masing 1 (satu) contoh aktivitas Anda di kehidupan nyata (bukan program komputer) yang merepresentasikan ketiga struktur tersebut secara logis!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Contoh Sequential (30 poin): Harus aktivitas berurutan pasti (misal: Resep membuat mie instan dari merebus air hingga menaburkan bumbu).
      2. Contoh Selection (35 poin): Harus ada kondisi percabangan (misal: JIKA di luar hujan, MAKA bawa payung, JIKA TIDAK, pakai topi).
      3. Contoh Looping (35 poin): Harus ada aktivitas repetitif hingga kondisi terpenuhi (misal: Mengaduk teh TERUS-MENERUS SAMPAI gula larut).
    `
  },
  {
    id: 'm3-essay-3',
    meetingId: 3,
    text: 'Menurut Donald E. Knuth, algoritma yang baik harus memiliki 5 ciri penting: Input, Output, Definiteness (Kepastian), Finiteness (Keterbatasan), dan Effectiveness (Efektivitas). Jelaskan apa yang dimaksud dengan Definiteness dan Finiteness, serta apa akibat fatal yang terjadi jika sebuah algoritma tidak memenuhi sifat Finiteness saat dieksekusi oleh komputer?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Definiteness (35 poin): Setiap langkah harus jelas, tidak ambigu, dan memiliki makna tunggal sehingga tidak membingungkan mesin/manusia.
      2. Finiteness (35 poin): Algoritma harus memiliki batas langkah dan pada akhirnya HARUS berhenti (ada kondisi terminasi).
      3. Akibat Fatal Tanpa Finiteness (30 poin): Terjadi Infinite Loop (perulangan tanpa henti) yang menyebabkan program hang, freeze, menguras memori/CPU, atau crash.
    `
  },
  {
    id: 'm3-essay-4',
    meetingId: 3,
    text: 'Dalam penyajian algoritma menggunakan diagram alir (Flowchart), sebutkan fungsi dan gambarkan makna dari 3 simbol standar: Terminal (Oval/Kapsul), Process (Persegi Panjang), dan Decision (Belah Ketupat)! Jelaskan mengapa arah panah (Flowline) pada simbol Decision selalu memiliki minimal 2 cabang keluar.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Tiga Simbol Utama (60 poin): Terminal = Titik awal (Start) & akhir (End); Process = Operasi pengolahan/aritmatika; Decision = Evaluasi kondisi logika.
      2. Alasan 2 Cabang Flowline (40 poin): Decision menguji suatu pernyataan kondisi yang menghasilkan nilai logika Benar (True/Ya) atau Salah (False/Tidak), sehingga harus ada 2 jalur tindakan berbeda berdasarkan hasil evaluasi tersebut.
    `
  },
  {
    id: 'm3-essay-5',
    meetingId: 3,
    text: 'Sebuah toko grosir bahan bangunan membutuhkan rancangan algoritma terstruktur untuk menghitung total pembayaran faktur pelanggan. Aturan perhitungannya adalah:\n1. Membaca masukan jumlah sak semen yang dibeli (bilangan bulat) dan harga satuan per sak semen (bilangan bulat).\n2. Menghitung subtotal = jumlah_semen * harga_satuan.\n3. Menghitung nilai Pajak Pertambahan Nilai (PPN) sebesar 11% (0.11) dari subtotal (bilangan pecahan/float).\n4. Menghitung total_bayar = subtotal + pajak_ppn.\n5. Menampilkan nilai total_bayar ke layar faktur kasir.\n\nTerapkan Metodologi Rekayasa Program & Pola IPO (Input - Proses - Output) dengan merancang Pseudocode Baku 3 Blok (PROGRAM, KAMUS, ALGORITMA) yang rapi! Bedakan tipe data variabel bulat (integer) dan pecahan (float/real), gunakan instruksi I/O universal (input & output), dan selesaikan seluruh komputasi secara runtut (Sequential) tanpa percabangan!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian Standar Rekayasa Pseudocode Akademik (0-100):
      1. Struktur 3 Blok Baku CLRS (30 poin):
         - Blok Header: PROGRAM NamaProgram (misal: PROGRAM FakturKasirGrosir) beserta komentar deskriptif ringkas.
         - Blok Deklarasi: KAMUS: (deklarasi variabel terpisah dengan tipe data yang tepat: jumlah_semen, harga_satuan : integer; subtotal, pajak_ppn, total_bayar : float atau real).
         - Blok Eksekusi: ALGORITMA:
      2. Implementasi Pola IPO Murni & Persamaan Matematis (45 poin):
         - Corong Input (15 poin): Membaca variabel bebas menggunakan instruksi universal input(jumlah_semen) dan input(harga_satuan). Tetapan pajak 0.11 tidak boleh diminta lewat input keyboard!
         - Ruang Proses (20 poin): Mengeksekusi urutan persamaan matematis secara berurutan (Sequential):
           subtotal = jumlah_semen * harga_satuan
           pajak_ppn = subtotal * 0.11
           total_bayar = subtotal + pajak_ppn
         - Saluran Output (10 poin): Menyajikan variabel terikat ke layar dengan instruksi universal output("Total Bayar: ", total_bayar) atau output(total_bayar).
      3. Disiplin Tata Tulis Notasi Baku (25 poin):
         - Menggunakan operator penugasan baku (=).
         - Menggunakan penamaan variabel deskriptif (clean code, tidak memakai singkatan 1 huruf tanpa arti).
         - Bebas dari sintaks bahasa pemrograman spesifik (tidak memakai print, f"...", atau kurung kurawal).
    `
  },

  // ==========================================
  // MINGGU 4: Tipe Data, Variabel & I/O Dasar
  // ==========================================
  {
    id: 'm4-essay-1',
    meetingId: 4,
    text: 'Dalam pemrograman, mengapa kita membutuhkan tipe data yang berbeda-beda (seperti Integer, Float, String, dan Boolean)? Apa dampaknya terhadap alokasi memori dan operasi aritmatika jika sebuah bahasa pemrograman memperlakukan semua data sebagai String?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Alasan butuh tipe data (50 poin): Efisiensi memori (ukuran bit berbeda), kejelasan operasi aritmatika vs teks, validasi nilai.
      2. Dampak jika semua String (50 poin): Operasi matematika gagal (misal "10" + "5" jadi "105" bukan 15), memori boros, dan pemrosesan komputasi CPU menjadi lambat.
    `
  },
  {
    id: 'm4-essay-2',
    meetingId: 4,
    text: 'Jelaskan perbedaan mendasar antara Variabel dan Konstanta dalam pemrograman! Berikan 2 contoh data di dunia nyata yang wajib dideklarasikan sebagai konstanta, dan 2 contoh data yang harus dideklarasikan sebagai variabel biasa.',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Beda Variabel vs Konstanta (50 poin): Variabel nilainya dapat berubah selama runtime program; Konstanta nilainya bersifat tetap (immutable) setelah diinisialisasi.
      2. Contoh Logis (50 poin): Konstanta (Nilai Pi 3.14159, Kecepatan Cahaya, Jumlah jam per hari 24); Variabel (Skor pemain, Saldo rekening, Umur pengguna).
    `
  },
  {
    id: 'm4-essay-3',
    meetingId: 4,
    text: 'Apa yang dimaksud dengan Type Casting (Konversi Tipe Data)? Jelaskan perbedaan antara Implicit Casting (Otomatis) dan Explicit Casting (Manual) beserta contoh kasusnya!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Definisi Type Casting (30 poin): Mengubah nilai dari satu tipe data ke tipe data lainnya.
      2. Implicit vs Explicit (70 poin): Implicit dilakukan otomatis oleh compiler/interpreter tanpa kehilangan data (misal int ke float: 5 -> 5.0); Explicit dipaksa manual oleh programmer (misal float ke int: 9.8 -> 9 atau string ke int: "123" -> 123).
    `
  },
  {
    id: 'm4-essay-4',
    meetingId: 4,
    text: 'Dalam operasi Input/Output (I/O) interaktif, mengapa input yang diterima dari pengguna (misal melalui prompt atau input()) hampir selalu bertipe data String secara default? Apa yang harus dilakukan programmer sebelum menggunakan input tersebut dalam rumus matematika?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Alasan Default String (50 poin): Keyboard mengirimkan data berupa deretan karakter/teks umum (ASCII/Unicode) tanpa mengetahui apakah pengguna mengetik angka atau huruf.
      2. Solusi Konversi/Casting (50 poin): Programmer harus melakukan parsing / explicit type casting (misal parseInt(), float(), Number()) sebelum melakukan operasi perhitungan.
    `
  },
  {
    id: 'm4-essay-5',
    meetingId: 4,
    text: 'Rancanglah sebuah algoritma menggunakan format baku Pseudocode 3 Blok (PROGRAM, KAMUS, ALGORITMA) untuk menghitung total pembayaran belanja di kasir. Program meminta pengguna menginputkan harga satuan barang (bilangan desimal/real) dan jumlah barang yang dibeli (bilangan bulat/integer), lalu menghitung total harga (harga * jumlah), dan menampilkan pesan hasil: "Total Bayar: Rp" beserta nilai totalnya. Gunakan konvensi penamaan variabel yang baik, instruksi input/output universal berkurung, dan operator penugasan baku!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Format Baku 3 Blok (30 poin): Mencakup PROGRAM NamaProgram, blok KAMUS: deklarasi variabel beserta tipe datanya (misal hargaBarang: real, jumlahBarang: integer, totalBayar: real), dan blok ALGORITMA:.
      2. Penamaan & Tipe Data Tepat (25 poin): Penamaan variabel deskriptif (clean code) dan penetapan tipe data yang sesuai (real untuk harga/total, integer untuk jumlah).
      3. Instruksi I/O Universal (25 poin): Menggunakan notasi universal berkurung input(hargaBarang), input(jumlahBarang), dan output("Total Bayar: Rp", totalBayar). Dilarang memakai print, format string f"...", atau kurung kurawal.
      4. Operasi Perhitungan Baku (20 poin): Menggunakan operator penugasan baku totalBayar = hargaBarang * jumlahBarang.
    `
  },

  // ==========================================
  // MINGGU 5: Operator, Ekspresi & Manipulasi Data
  // ==========================================
  {
    id: 'm5-essay-1',
    meetingId: 5,
    text: 'Apa perbedaan mendasar antara Operator Aritmatika Pembagian Biasa (/), Pembagian Bulat / Floor Division (// atau div), dan Modulo (%)? Berikan contoh hasil operasi matematika dari ketiga operator tersebut untuk angka 14 dan 4!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Definisi 3 Operator (60 poin): / menghasilkan nilai desimal/float; // menghasilkan hasil bagi bulat; % menghasilkan sisa bagi.
      2. Contoh 14 dan 4 (40 poin): 14 / 4 = 3.5; 14 // 4 = 3; 14 % 4 = 2.
    `
  },
  {
    id: 'm5-essay-2',
    meetingId: 5,
    text: 'Jelaskan perbedaan antara operator Assignment (=), Equality (==), dan Strict Equality (===)! Mengapa dalam JavaScript atau bahasa modern penggunaan === sangat disarankan dibandingkan ==?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Perbedaan 3 Operator (60 poin): = untuk mengisi nilai; == membandingkan nilai dengan konversi tipe otomatis (coercion); === membandingkan nilai DAN tipe data secara mutlak.
      2. Alasan Disarankan === (40 poin): Mencegah bug tersembunyi akibat type coercion tak terduga (misal 0 == "0" atau false == "" bernilai True).
    `
  },
  {
    id: 'm5-essay-3',
    meetingId: 5,
    text: 'Jelaskan cara kerja Operator Logika AND (&&), OR (||), dan NOT (!) menggunakan Tabel Kebenaran (Truth Table)! Kapan operator AND menghasilkan nilai TRUE, dan kapan operator OR menghasilkan nilai FALSE?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Cara Kerja 3 Operator (50 poin): AND = True jika kedua kondisi True; OR = True jika salah satu atau kedua kondisi True; NOT = Membalikkan nilai logika.
      2. Syarat True/False (50 poin): AND hanya True saat (True && True); OR hanya False saat (False || False).
    `
  },
  {
    id: 'm5-essay-4',
    meetingId: 5,
    text: 'Apa yang dimaksud dengan Operator Precedence (Prioritas Operator)? Tentukan dan jelaskan urutan pengerjaan dari ekspresi matematika berikut: `hasil = 5 + 3 * 2 ** 2 > 15 && 10 - 2 == 8`. Apakah nilai akhirnya True atau False?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Konsep Precedence (30 poin): Aturan hierarki urutan operator mana yang dieksekusi lebih dahulu (Pangkat > Kali/Bagi > Tambah/Kurang > Perbandingan > Logika).
      2. Langkah Tracing (50 poin): 2**2=4 -> 3*4=12 -> 5+12=17 -> 17 > 15 (True) -> 10-2=8 -> 8==8 (True) -> True && True.
      3. Hasil Akhir (20 poin): Menjawab TRUE.
    `
  },
  {
    id: 'm5-essay-5',
    meetingId: 5,
    text: 'Jelaskan apa yang dimaksud dengan Short-Circuit Evaluation pada operator logika (AND dan OR)! Berikan contoh bagaimana konsep ini bisa dimanfaatkan untuk mengoptimalkan performa atau mencegah error (misal pengecekan null/undefined).',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Definisi Short-Circuit (50 poin): Evaluasi logika berhenti segera setelah hasil akhir sudah pasti (pada AND: jika operand kiri False, operand kanan tidak dievaluasi; pada OR: jika operand kiri True, operand kanan tidak dievaluasi).
      2. Contoh Manfaat (50 poin): Mencegah crash pembagian nol atau null pointer (misal: if (user !== null && user.isActive) -> jika user null, user.isActive tidak akan dipanggil sehingga tidak crash).
    `
  },

  // ==========================================
  // MINGGU 6: Struktur Percabangan Statemen Tunggal & Ganda (IF - ELSE)
  // ==========================================
  {
    id: 'm6-essay-1',
    meetingId: 6,
    text: 'Jelaskan dengan kata-kata Anda sendiri apa yang dimaksud dengan "Struktur Percabangan" dalam algoritma pemrograman! Mengapa sebuah algoritma memerlukan kemampuan untuk "memilih jalur"? Berikan minimal 2 (dua) contoh situasi kehidupan sehari-hari yang dapat dimodelkan sebagai percabangan (IF-ELSE), dan jelaskan mana yang menjadi kondisi, aksi jika True, dan aksi jika False pada masing-masing contoh.',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Definisi Percabangan (25 poin): Harus menjelaskan bahwa percabangan adalah struktur kontrol yang memungkinkan program mengevaluasi kondisi boolean dan memilih jalur eksekusi yang berbeda berdasarkan hasil evaluasi (True/False).
      2. Alasan Dibutuhkan (25 poin): Menjelaskan bahwa tanpa percabangan, program hanya bisa mengeksekusi instruksi secara linear/berurutan tanpa bisa bereaksi terhadap perbedaan kondisi atau input yang bervariasi.
      3. Contoh 1 (25 poin): Contoh situasi nyata yang logis dengan identifikasi jelas mana kondisi, aksi True, dan aksi False.
      4. Contoh 2 (25 poin): Contoh situasi nyata kedua yang berbeda dari contoh pertama, dengan identifikasi kondisi/True/False yang tepat.
      Contoh contoh yang baik: Lampu lalu lintas (kondisi: ada kendaraan darurat?), ATM (kondisi: saldo cukup?), game (kondisi: HP habis?), tiket bioskop (kondisi: usia >= 12?), dll.
    `
  },
  {
    id: 'm6-essay-2',
    meetingId: 6,
    text: 'Buatlah algoritma lengkap untuk program "Cek Bilangan Positif atau Negatif" menggunakan TIGA representasi berikut:\n\n(A) ALGORITMA NARATIF: Tuliskan langkah-langkah dalam bahasa Indonesia alami.\n(B) PSEUDOCODE STANDAR: Tuliskan dalam format PROGRAM/KAMUS/ALGORITMA yang sesuai standar mata kuliah (variabel deskriptif, operator "=", input(), output(), diakhiri endif).\n(C) KODE PYTHON: Implementasikan dalam bahasa Python dengan sintaks yang benar.\n\nCatatan: Program menerima sebuah bilangan dari pengguna. Jika bilangan > 0, tampilkan "Bilangan Positif"; jika bilangan < 0, tampilkan "Bilangan Negatif"; jika bilangan == 0, tampilkan "Nol". (Gunakan IF statemen tunggal terpisah atau IF-ELSE sederhana untuk dua kondisi utama.)',
    timeLimit: 600,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Algoritma Naratif (30 poin):
         - Menyebutkan langkah mulai, input bilangan, evaluasi kondisi dengan dua/tiga kemungkinan, output sesuai kondisi, selesai (15 poin).
         - Bahasa naratif jelas, logis, dan tidak ambigu (15 poin).
      B. Pseudocode Standar (40 poin):
         - Ada blok PROGRAM dengan nama deskriptif (5 poin).
         - Ada blok KAMUS dengan nama variabel deskriptif (bukan satu huruf) dan tipe data (10 poin).
         - Sintaks IF menggunakan "then" dan diakhiri "endif" (10 poin).
         - Menggunakan input() dan output() sebagai I/O (5 poin).
         - Logika kondisi benar dan menangani dua atau tiga kasus (10 poin).
      C. Kode Python (30 poin):
         - Sintaks if/elif/else Python benar (15 poin).
         - Logika kondisi sesuai dengan pseudocode (15 poin).
      Kurangi nilai proporsional untuk kesalahan konseptual. Penulisan variabel 1 huruf di KAMUS: kurangi 10 poin. Tidak ada endif: kurangi 10 poin.
    `
  },
  {
    id: 'm6-essay-3',
    meetingId: 6,
    text: 'Jelaskan perbedaan mendasar antara struktur IF statemen tunggal dan struktur IF-ELSE (statemen ganda) dalam algoritma! Kemudian, buatlah PSEUDOCODE STANDAR lengkap untuk program "Penentu Status Kelulusan" dengan kriteria berikut:\n- Input: nilai ujian mahasiswa (0–100)\n- Jika nilai >= 75: tampilkan "LULUS" dan "Selamat, pertahankan prestasi Anda!"\n- Jika nilai < 75: tampilkan "TIDAK LULUS" dan "Anda wajib mengikuti ujian remedial."\n\nJelaskan juga mengapa kasus ini lebih tepat menggunakan IF-ELSE dibandingkan IF statemen tunggal!',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      1. Penjelasan Perbedaan IF vs IF-ELSE (25 poin):
         - IF statemen tunggal: hanya satu jalur aksi (saat True); jika False tidak ada aksi (10 poin).
         - IF-ELSE (statemen ganda): dua jalur aksi yang saling eksklusif; selalu ada aksi untuk setiap kondisi (10 poin).
         - Analogi atau contoh pendukung yang tepat (5 poin).
      2. Pseudocode Standar (50 poin):
         - Blok PROGRAM dengan nama deskriptif (5 poin).
         - Blok KAMUS dengan variabel deskriptif dan tipe integer/real (10 poin).
         - Blok ALGORITMA dengan input() (5 poin).
         - Kondisi IF benar (nilai >= 75), menggunakan "then" (10 poin).
         - Blok ELSE ada dan logis (10 poin).
         - Ditutup dengan "endif" (5 poin).
         - Dua output di setiap cabang (True dan False) tercantum (5 poin).
      3. Alasan Penggunaan IF-ELSE (25 poin):
         - Menjelaskan bahwa SETIAP mahasiswa harus mendapat salah satu dari dua status (tidak boleh ada yang "tidak berstatus") (15 poin).
         - Menyebutkan bahwa IF statemen tunggal tidak tepat karena akan membiarkan kondisi False tanpa penanganan eksplisit (10 poin).
    `
  },
  {
    id: 'm6-essay-4',
    meetingId: 6,
    text: 'Ini adalah soal terpadu 4 representasi! Buatlah algoritma lengkap untuk program "Kalkulator Tarif Listrik Sederhana" dengan ketentuan:\n- Pemakaian <= 100 kWh: tarif = Rp500/kWh (pelanggan daya rendah)\n- Pemakaian > 100 kWh: tarif = Rp1.500/kWh (pelanggan daya tinggi)\n- Total tagihan = pemakaian x tarif\n\nSajikan algoritma dalam KEEMPAT representasi berikut:\n(A) NARATIF: Uraian langkah dalam bahasa Indonesia.\n(B) FLOWCHART: Deskripsi tekstual simbol-simbol flowchart yang digunakan (Oval untuk Start/End, Diamond untuk kondisi, dst).\n(C) PSEUDOCODE STANDAR: Format baku PROGRAM/KAMUS/ALGORITMA.\n(D) KODE PYTHON: Implementasi lengkap dengan print output yang informatif.',
    timeLimit: 600,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Naratif (20 poin):
         - Langkah-langkah lengkap dan logis: mulai, input pemakaian, evaluasi kondisi, hitung tarif, hitung total, tampilkan, selesai (15 poin).
         - Bahasa deskriptif dan mudah dipahami orang tanpa latar programming (5 poin).
      B. Flowchart Tekstual (20 poin):
         - Menyebutkan simbol Oval untuk MULAI dan SELESAI (5 poin).
         - Menyebutkan simbol Jajar Genjang untuk input pemakaian dan output total (5 poin).
         - Menyebutkan simbol Diamond untuk kondisi pemakaian <= 100, dengan dua panah berlabel Ya/Tidak (7 poin).
         - Menyebutkan simbol Rectangle untuk proses kalkulasi tarif dan total (3 poin).
      C. Pseudocode Standar (35 poin):
         - Blok PROGRAM dengan nama deskriptif (3 poin).
         - Blok KAMUS: variabel deskriptif untuk pemakaian (integer/real), tarif (integer), totalTagihan (integer) (10 poin).
         - input() untuk pemakaian listrik (3 poin).
         - IF dengan kondisi benar (<= 100) dan keyword "then" (7 poin).
         - Kalkulasi tarif di kedua cabang (True dan False) (7 poin).
         - Kalkulasi totalTagihan setelah IF-ELSE selesai (3 poin).
         - output() totalTagihan (2 poin).
      D. Kode Python (25 poin):
         - Variabel bermakna, sintaks if/else benar (10 poin).
         - Logika kalkulasi tarif sesuai ketentuan (10 poin).
         - Output informatif menampilkan pemakaian, tarif per kWh, dan total tagihan (5 poin).
    `
  },
  {
    id: 'm6-essay-5',
    meetingId: 6,
    text: 'Berikut adalah sebuah pseudocode yang mengandung BEBERAPA kesalahan sesuai standar mata kuliah:\n\nKAMUS\n   n : integer\n\nALGORITMA\n   input(n)\n   if n > 0\n      output("Positif")\n   else\n      output("Tidak Positif")\n   end\n\nTugasnya:\n(A) Identifikasi SEMUA kesalahan yang ada dalam pseudocode tersebut (sebutkan minimal 4 kesalahan).\n(B) Tulis ulang pseudocode yang BENAR sesuai standar resmi mata kuliah.\n(C) Jelaskan apa tujuan dan manfaat mengikuti standar penulisan pseudocode yang konsisten dalam tim pengembang.',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Identifikasi Kesalahan (40 poin — 10 poin per kesalahan, minimal 4):
         Kesalahan yang ada:
         1. Tidak ada blok PROGRAM di awal (10 poin).
         2. Nama variabel "n" hanya satu huruf — tidak deskriptif, melanggar standar (10 poin).
         3. Sintaks IF tidak menggunakan kata kunci "then" setelah kondisi (10 poin).
         4. Blok IF-ELSE tidak ditutup dengan "endif" — menggunakan "end" yang salah (10 poin).
         Bonus: Menyebutkan KAMUS ada tapi tidak ada nama PROGRAM = kesalahan struktur urutan (5 poin bonus).
      B. Pseudocode yang Benar (40 poin):
         PROGRAM CekBilangan (5 poin)
         KAMUS (5 poin)
            bilanganMasukan : integer (nama deskriptif — 10 poin)
         ALGORITMA (5 poin)
            input(bilanganMasukan) (3 poin)
            if bilanganMasukan > 0 then (5 poin — ada "then")
               output("Positif") (3 poin)
            else (2 poin)
               output("Tidak Positif") (2 poin)
            endif (5 poin — bukan "end")
      C. Manfaat Standar Pseudocode (20 poin):
         - Keterbacaan dan pemeliharaan kode yang lebih baik (5 poin).
         - Komunikasi yang konsisten antar anggota tim — setiap orang membaca format yang sama (7 poin).
         - Konversi ke kode program lebih mudah dan terstruktur (5 poin).
         - Mengurangi ambiguitas saat merancang algoritma sebelum coding (3 poin).
    `
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MINGGU 7: Percabangan Majemuk & Bersarang (Nested IF / ELIF)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'm7-essay-1',
    meetingId: 7,
    text: 'Seorang mahasiswa membuat program penentu kelayakan beasiswa dengan kode Python berikut:\n\nipk = 3.85\nif ipk >= 2.75:\n    status = "Beasiswa Cukup (Perunggu)"\nelif ipk >= 3.25:\n    status = "Beasiswa Prestasi (Perak)"\nelif ipk >= 3.75:\n    status = "Beasiswa Utama (Emas)"\nelse:\n    status = "Tidak Mendapatkan Beasiswa"\n\nTugas Anda:\n(A) Tentukan apa output nilai variabel status jika ipk = 3.85, dan jelaskan secara teknis mengapa komputer menghasilkan output tersebut.\n(B) Jelaskan prinsip dasar Order of Evaluation (urutan evaluasi) dan mekanisme short-circuit pada struktur if - elif - else.\n(C) Tuliskan perbaikan kode Python yang benar agar mahasiswa dengan IPK 3.85 mendapatkan predikat yang adil dan tepat.',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Analisis Output & Akar Masalah (35 poin):
         - Menyebutkan dengan tepat bahwa outputnya adalah "Beasiswa Cukup (Perunggu)" (15 poin).
         - Menjelaskan bahwa kondisi pertama (ipk >= 2.75) langsung bernilai True karena 3.85 >= 2.75 (10 poin).
         - Menjelaskan bahwa setelah cabang pertama True dieksekusi, komputer langsung keluar dari struktur percabangan (10 poin).
      B. Prinsip Order of Evaluation & Short-Circuit (35 poin):
         - Menjelaskan bahwa komputer membaca kondisi berurutan dari atas ke bawah (15 poin).
         - Menjelaskan konsep short-circuit: begitu satu cabang True ditemukan, seluruh elif dan else di bawahnya dilewati (10 poin).
         - Menyimpulkan bahwa kondisi wajib disusun dari yang paling ketat/spesifik ke paling umum/longgar (10 poin).
      C. Perbaikan Kode Python (30 poin):
         - Urutan kondisi dibalik dari terbesar: ipk >= 3.75 (Emas), elif ipk >= 3.25 (Perak), elif ipk >= 2.75 (Perunggu), else (Tidak Dapat) (20 poin).
         - Sintaksis Python benar, indentasi tepat, variabel konsisten (10 poin).
    `
  },
  {
    id: 'm7-essay-2',
    meetingId: 7,
    text: 'Sebuah klinik kesehatan menghitung Body Mass Index (BMI) dengan rumus: BMI = berat / (tinggi * tinggi). Ketentuannya:\n- BMI < 18.5: "Kurus"\n- 18.5 <= BMI < 25.0: "Normal"\n- 25.0 <= BMI < 30.0: "Kelebihan Berat Badan"\n- BMI >= 30.0: "Obesitas"\n\nTugas Anda:\n(A) Tuliskan Algoritma Naratif lengkap untuk menentukan kategori BMI tersebut.\nPERHATIKAN ATURAN PEDAGOGIS:\n1. Seluruh klausa "Jika ...", "Selain itu, jika ...", dan "Selain itu:" WAJIB berada di dalam SATU NOMOR URUT yang sama.\n2. Baris penutup "Selesai" DILARANG memiliki nomor urut.\n(B) Jelaskan mengapa secara logika klausa "Selain itu:" dan "Selain itu, jika:" tidak boleh diberi nomor baru dalam algoritma naratif.',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Algoritma Naratif Sesuai Standar Baku (60 poin):
         - Langkah 1: Input beratBadan dan tinggiBadan (10 poin).
         - Langkah 2: Hitung nilai BMI (10 poin).
         - Langkah 3 (Satu nomor urut untuk seluruh blok keputusan):
           - "3. Jika BMI < 18.5 maka: Tentukan kategori = 'Kurus'" (10 poin).
           - "Selain itu, jika BMI < 25.0 maka: Tentukan kategori = 'Normal'" (10 poin).
           - "Selain itu, jika BMI < 30.0 maka: Tentukan kategori = 'Kelebihan Berat Badan'" (5 poin).
           - "Selain itu: Tentukan kategori = 'Obesitas'" (5 poin).
         - Langkah 4: Tampilkan kategori ke layar (5 poin).
         - Baris terakhir: "Selesai." tanpa nomor urut (5 poin).
      B. Alasan Pedagogis Penomoran Sejajar (40 poin):
         - Menjelaskan bahwa "Selain itu:" adalah cabang alternatif eksklusif (mutually exclusive) dari kondisi yang sama, bukan langkah sekuensial berikutnya (20 poin).
         - Memberi nomor baru pada ELSE akan memberi ilusi bahwa langkah tersebut dieksekusi setelah langkah IF, padahal hanya salah satu cabang yang dieksekusi (20 poin).
    `
  },
  {
    id: 'm7-essay-3',
    meetingId: 7,
    text: 'Wahana ekstrem "Roller Coaster Halilintar" menerapkan syarat keamanan bertingkat (Nested IF):\n1. Pengunjung harus memiliki tinggiBadan >= 140 cm.\n2. Jika tinggi lolos, pengunjung harus berusia >= 12 tahun.\n3. Jika usia lolos, pengunjung tidak boleh memiliki riwayat penyakit jantung (adaRiwayatJantung == false).\nJika lolos ketiga syarat, tampilkan "Silakan Masuk: Memenuhi Syarat Wahana". Jika salah satu syarat gagal, tampilkan alasan penolakan spesifik sesuai gerbang kegagalan.\n\nTugas Anda:\n(A) Tuliskan Pseudocode 3 Blok Baku (PROGRAM, KAMUS, ALGORITMA) menggunakan struktur Nested IF.\n(B) Pastikan mematuhi standar CLRS: nama variabel deskriptif, operator kesamaan ==, operator penugasan =, dan setiap if ditutup dengan endif sejajar.',
    timeLimit: 600,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Struktur 3 Blok Baku (30 poin):
         - Blok PROGRAM NamaAlgoritma (PascalCase) beserta komentar (10 poin).
         - Blok KAMUS lengkap dengan tipe data (tinggiBadan: integer/real, usia: integer, adaRiwayatJantung: boolean, status: string) (10 poin).
         - Blok ALGORITMA lengkap dengan input (10 poin).
      B. Logika Nested IF & Pesan Penolakan Spesifik (50 poin):
         - if tinggiBadan >= 140 then di tingkat terluar (10 poin).
         - if usia >= 12 then di dalam cabang True tinggiBadan (10 poin).
         - if adaRiwayatJantung == false then di tingkat terdalam (10 poin).
         - Cabang sukses menampilkan pesan lolos wahana (5 poin).
         - Ketiga cabang ELSE memberikan pesan penolakan spesifik sesuai gerbang yang gugur (15 poin).
      C. Kepatuhan Standar CLRS (20 poin):
         - Penggunaan == untuk pembanding dan = untuk penugasan (5 poin).
         - Tepat 3 buah "endif" yang menutup masing-masing blok IF secara sejajar (10 poin).
         - Variabel deskriptif tanpa singkatan 1 huruf (5 poin).
    `
  },
  {
    id: 'm7-essay-4',
    meetingId: 7,
    text: 'Perhatikan program perhitungan diskon kasir berikut:\n\nmember = "REGULER"\nbelanja = 220000\ndiskon = 0\n\nif member == "VIP":\n    diskon = 20\n    if belanja >= 250000:\n        diskon += 5\nelif member == "REGULER":\n    diskon = 10\n    if belanja >= 200000:\n        diskon += 5\nelse:\n    if belanja >= 300000:\n        diskon = 5\n\ntotal_bayar = belanja - (belanja * diskon / 100)\n\nTugas Anda:\n(A) Buatlah tabel penelusuran (trace table) memori RAM baris per baris yang mencatat perubahan nilai variabel member, belanja, diskon, dan total_bayar.\n(B) Berapakah nilai akhir diskon (dalam %) dan total_bayar (dalam Rupiah)? Tunjukkan langkah perhitungannya secara rinci.',
    timeLimit: 480,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Tabel Penelusuran Memori RAM (50 poin):
         - Inisialisasi: member="REGULER", belanja=220000, diskon=0 (10 poin).
         - Evaluasi if member == "VIP": False (dilewati) (10 poin).
         - Evaluasi elif member == "REGULER": True -> diskon diubah menjadi 10 (15 poin).
         - Evaluasi nested if belanja >= 200000: True (220000 >= 200000) -> diskon diupdate 10 + 5 = 15 (15 poin).
      B. Nilai Akhir & Langkah Perhitungan (50 poin):
         - Nilai akhir diskon = 15% (15 poin).
         - Potongan belanja = 220.000 * 15% = Rp33.000 (15 poin).
         - Total bayar = 220.000 - 33.000 = Rp187.000 (20 poin).
    `
  },
  {
    id: 'm7-essay-5',
    meetingId: 7,
    text: 'Dalam pengembangan perangkat lunak modern, pengembang dapat memilih antara menggunakan percabangan majemuk if - elif - else atau pernyataan pemilihan diskrit switch - case (JavaScript) / match - case (Python 3.10+).\n\nTugas Anda:\n(A) Uraikan perbedaan mendasar antara kedua struktur tersebut dari aspek jenis kondisi dan tipe data yang dapat diuji.\n(B) Berikan 2 contoh kasus nyata di mana match/switch-case JAUH LEBIH TEPAT digunakan dibanding if-elif.\n(C) Jelaskan apa yang dimaksud dengan efek "fall-through" pada switch JavaScript, mengapa efek ini berbahaya jika tidak disengaja, dan bagaimana cara mencegahnya.',
    timeLimit: 420,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbedaan Mendasar (35 poin):
         - if-elif dapat menguji rentang nilai (<, >, <=, >=) dan ekspresi logika majemuk (AND, OR), sedangkan switch/match mencocokkan nilai diskrit pasti (equality/pattern) (20 poin).
         - switch/match biasanya hanya menguji satu ekspresi/variabel tunggal terhadap sekumpulan nilai konstanta (15 poin).
      B. Dua Contoh Kasus Nyata (30 poin — 15 poin per kasus):
         - Contoh 1: Menu navigasi aplikasi / CLI / ATM (Pilihan 1, 2, 3, 4) (15 poin).
         - Contoh 2: Konversi kode status HTTP (200, 404, 500) atau nama hari/bulan diskrit (15 poin).
      C. Efek Fall-Through, Bahaya, dan Pencegahan (35 poin):
         - Definisi: Eksekusi program meluncur terus ke case berikutnya tanpa memeriksa kecocokan nilai jika break tidak ditulis (15 poin).
         - Bahaya: Perintah dari case lain yang tidak seharusnya dijalankan akan ikut tereksekusi, menyebabkan bug serius (10 poin).
         - Pencegahan: Menyematkan kata kunci "break;" di akhir setiap blok case, atau beralih ke Python match-case yang tidak memiliki fall-through (10 poin).
    `
  },
  // ==========================================
  // MINGGU 9: Dasar Perulangan (FOR & WHILE Loop)
  // ==========================================
  {
    id: 'm9-essay-1',
    meetingId: 9,
    text: 'Dalam analisis komputasi, struktur perulangan dibagi menjadi dua kategori besar: Perulangan Terhitung (Definite Iteration) dan Perulangan Terkondisi (Indefinite Iteration).\n\n(A) Jelaskan perbedaan mendasar antara kedua kategori tersebut dari aspek kepastian jumlah iterasi di awal dan kondisi penghentiannya!\n(B) Berikan masing-masing 1 contoh kasus konkret dalam kehidupan sehari-hari atau sistem perangkat lunak di mana FOR loop dan WHILE loop paling ideal digunakan!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Definisi Definite vs Indefinite Iteration (50 poin):
         - Definite Iteration (FOR): Jumlah putaran sudah pasti diketahui sebelum perulangan dimulai (misal: n kali, deret range, panjang elemen) (25 poin).
         - Indefinite Iteration (WHILE): Jumlah putaran tidak diketahui di awal karena bergantung pada pemenuhan kondisi atau status dinamis runtime (25 poin).
      B. Dua Contoh Kasus Konkret (50 poin — 25 poin per kasus):
         - Contoh FOR: Mencetak kalender 30 hari, memproses 10 soal ujian, mengirim email ke 100 pelanggan terdaftar (25 poin).
         - Contoh WHILE: Membaca input password sampai benar, kasir menghitung harga barang sampai pelanggan selesai belanja (sentinel), mobil berjalan selama bahan bakar > 0 (25 poin).
    `
  },
  {
    id: 'm9-essay-2',
    meetingId: 9,
    text: 'Perhatikan cuplikan pemanggilan fungsi range pada Python berikut:\n1. range(5)\n2. range(2, 10, 2)\n3. range(10, 0, -2)\n\n(A) Sebutkan daftar angka urutan yang dihasilkan secara eksak untuk masing-masing pemanggilan di atas!\n(B) Mengapa nilai pada parameter batas akhir (stop) bersifat eksklusif (tidak diikutsertakan ke dalam deret)? Jelaskan alasan matematis atau kemudahan bagi programmer dalam kaitannya dengan panjang data (panjang n)!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Deret Angka Eksak (45 poin — 15 poin per pemanggilan):
         - range(5) menghasilkan: 0, 1, 2, 3, 4 (15 poin).
         - range(2, 10, 2) menghasilkan: 2, 4, 6, 8 (15 poin).
         - range(10, 0, -2) menghasilkan: 10, 8, 6, 4, 2 (15 poin).
      B. Alasan Sifat Eksklusif Batas Stop (55 poin):
         - Sifat setengah terbuka [start, stop) secara matematis menjamin bahwa selisih (stop - start) tepat sama dengan jumlah iterasi yang dieksekusi (30 poin).
         - Sangat selaras dengan indeks array/list yang dimulai dari 0 sampai n-1, sehingga pemanggilan range(len(data)) mencakup seluruh elemen tanpa risiko off-by-one error (25 poin).
    `
  },
  {
    id: 'm9-essay-3',
    meetingId: 9,
    text: 'Sebuah program kasir menggunakan WHILE loop untuk menghitung total belanjaan pelanggan dengan aturan bahwa program akan terus meminta input harga barang sampai kasir memasukkan angka 0 (sentinel value). Namun, seorang mahasiswa membuat kesalahan pada kodenya sehingga program mengalami Infinite Loop (layar terminal hang dan tidak berhenti berputar).\n\n(A) Jelaskan apa yang dimaksud dengan Sentinel Value dan mengapa ia sangat krusial dalam perulangan tak tentu!\n(B) Sebutkan 3 elemen wajib perulangan WHILE, dan tunjukkan kesalahan kode spesifik apa yang paling sering memicu terjadinya Infinite Loop!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Konsep & Urgensi Sentinel Value (45 poin):
         - Definisi: Nilai data khusus yang telah disepakati untuk memberi tahu program bahwa aliran input telah selesai dan loop harus berhenti (contoh: angka 0 atau string "selesai") (25 poin).
         - Urgensi: Memberikan fleksibilitas penuh bagi pengguna untuk memasukkan data dalam jumlah berapapun tanpa harus dibatasi oleh batasan angka yang kaku (20 poin).
      B. 3 Elemen Wajib & Kesalahan Pemicu Infinite Loop (55 poin):
         - Tiga elemen wajib: (1) Inisialisasi awal variabel kondisi, (2) Pengujian ekspresi terminasi di kepala loop, dan (3) Pembaruan (update/increment) variabel di dalam badan loop (30 poin).
         - Kesalahan spesifik pemicu infinite loop: Lupa menuliskan instruksi pembaruan (misal lupa baris counter += 1 atau lupa meminta input ulang di badan loop), sehingga kondisi pengujian selalu bernilai TRUE selamanya dan loop tidak pernah berhenti (25 poin).
    `
  },
  {
    id: 'm9-essay-4',
    meetingId: 9,
    text: 'Perhatikan potongan kode Python yang bertujuan menghitung rata-rata nilai berikut:\n\n# KODE A (Mahasiswa 1)\nnilai_list = [70, 80, 90]\ntotal = 0\nfor n in nilai_list:\n    total += n\nrata2 = total / len(nilai_list)\n\n# KODE B (Mahasiswa 2)\nnilai_list = [70, 80, 90]\nfor n in nilai_list:\n    total = 0\n    total += n\nrata2 = total / len(nilai_list)\n\n(A) Jelaskan perbedaan hasil eksekusi antara Kode A dan Kode B! Berapakah nilai akhir rata2 pada masing-masing kode?\n(B) Berdasarkan Pola Akumulator (Accumulator Pattern), mengapa inisialisasi variabel akumulator total = 0 WAJIB diletakkan di LUAR perulangan?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbedaan Hasil & Nilai Akhir Rata-rata (50 poin):
         - Kode A: Menghasilkan total = 240 dan rata2 = 80.0 (perhitungan benar) (25 poin).
         - Kode B: Di setiap putaran variabel total di-reset kembali menjadi 0, sehingga di akhir total hanya bernilai 90 (elemen terakhir). Nilai rata2 menjadi 90 / 3 = 30.0 (hasil salah total) (25 poin).
      B. Prinsip Pola Akumulator (50 poin):
         - Variabel akumulator berfungsi sebagai wadah penampung kumulatif yang nilainya terus bertambah dari putaran ke putaran berikutnya (25 poin).
         - Jika diletakkan di dalam badan perulangan, nilai yang sudah terkumpul pada putaran sebelumnya akan terhapus/ditimpa ulang menjadi 0, mematahkan esensi akumulasi data (25 poin).
    `
  },
  {
    id: 'm9-essay-5',
    meetingId: 9,
    text: 'Dalam pengendalian aliran perulangan, bahasa pemrograman menyediakan kata kunci break dan continue.\n\n(A) Bandingkan perbedaan mendasar perilaku kontrol eksekusi antara pernyataan break dan continue ketika suatu kondisi terpenuhi di dalam badan perulangan!\n(B) Pada bahasa Python, terdapat fitur unik klausa else: yang disematkan langsung setelah blok perulangan for atau while. Jelaskan kapan blok else: tersebut AKAN dieksekusi dan kapan blok else: tersebut TIDAK AKAN dieksekusi!\n(C) Berikan contoh kasus nyata algoritma pencarian linear (Linear Search) di mana kombinasi break dan loop else: menjadi solusi yang sangat elegan!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbedaan Break vs Continue (35 poin):
         - break: Menghentikan perulangan secara paksa dan langsung melompat keluar ke baris perintah setelah loop; seluruh sisa putaran dibatalkan (20 poin).
         - continue: Mengabaikan sisa perintah hanya pada putaran yang sedang aktif, lalu langsung melompat ke putaran berikutnya tanpa menghentikan perulangan (15 poin).
      B. Klausul Loop Else di Python (35 poin):
         - Blok else: AKAN dieksekusi jika perulangan selesai secara alami/tuntas sampai akhir tanpa terkena interupsi (20 poin).
         - Blok else: TIDAK AKAN dieksekusi jika perulangan dihentikan secara paksa oleh pernyataan break di tengah jalan (15 poin).
      C. Contoh Kasus Linear Search (30 poin):
         - Di dalam loop: jika elemen target ditemukan, cetak "Ditemukan" lalu panggil break untuk menghemat proses (15 poin).
         - Di blok else: cetak "Tidak Ditemukan", karena jika loop selesai tanpa pernah terkena break, berarti target memang tidak ada di dalam deret (15 poin).
    `
  },
  // ==========================================
  // MINGGU 10: Perulangan Bersarang (Nested Loop)
  // ==========================================
  {
    id: 'm10-essay-1',
    meetingId: 10,
    text: 'Struktur Perulangan Bersarang (Nested Loop) sering dianalogikan dengan pergerakan dua jarum pada jam dinding mekanis.\n\n(A) Jelaskan peran Outer Loop sebagai "Jarum Jam" dan Inner Loop sebagai "Jarum Menit"! Mengapa perulangan dalam (inner loop) wajib menyelesaikan seluruh putarannya 100% terlebih dahulu sebelum perulangan luar (outer loop) dapat maju satu langkah?\n(B) Jika diberikan kode:\nfor i in range(4):\n    for j in range(5):\n        aksi_cetak()\nBerapa total kali fungsi aksi_cetak() dieksekusi? Apa akibat fatal yang terjadi jika variabel loop dalam secara tidak sengaja diberi nama i (sama dengan loop luar)?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Analisis Analogi Jam & Alur Kerja Outer-Inner Loop (50 poin):
         - Outer loop bertindak sebagai jarum jam (langkah makro/baris) yang bergerak lambat, sedangkan inner loop bertindak sebagai jarum menit (langkah mikro/kolom) yang berputar cepat (25 poin).
         - Prinsip eksekusi: Badan perulangan luar berisi seluruh struktur perulangan dalam. Mesin komputer mengeksekusi instruksi secara hierarkis, sehingga inner loop harus mengalami kondisi terminasi (False/selesai rentang) barulah alur kontrol kembali ke kepala outer loop untuk melangkah ke iterasi berikutnya (25 poin).
      B. Perhitungan Total Eksekusi & Fatalitas Variable Collision (50 poin):
         - Total eksekusi tepat: 4 × 5 = 20 kali eksekusi aksi_cetak() (25 poin).
         - Fatalitas kesamaan nama variabel (Variable Collision/Shadowing): Nilai variabel i pada outer loop akan ditimpa/diubah nilainya oleh loop dalam pada setiap iterasi. Hal ini merusak siklus kontrol loop luar dan dapat memicu infinite loop, berhentinya loop secara prematur, atau bug logika yang sangat sulit dilacak (25 poin).
    `
  },
  {
    id: 'm10-essay-2',
    meetingId: 10,
    text: 'Dalam rekayasa pola visual geometris (Pattern Generation), programmer dapat membentuk beragam bangun seperti persegi solid, segitiga siku-siku bertingkat, dan segitiga siku-siku terbalik.\n\n(A) Bandingkan perbedaan batas iterasi perulangan dalam (inner loop) antara pola Persegi Solid (N × N) dengan pola Segitiga Siku-Siku! Mengapa batas inner loop pada segitiga siku-siku harus bersifat dinamis dan bergantung pada variabel baris i?\n(B) Tuliskan logika kode (dalam Python atau JavaScript) untuk mencetak pola Segitiga Siku-Siku Terbalik berukuran N baris (baris pertama berisi N bintang, lalu menyusut hingga baris terakhir hanya 1 bintang)! Jelaskan formula matematis yang Anda gunakan pada batas inner loop-nya!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbandingan Batas Statis vs Dinamis (45 poin):
         - Pola Persegi: Batas inner loop bersifat statis/konstan range(N), sehingga setiap baris selalu memiliki jumlah kolom yang sama persis (20 poin).
         - Pola Segitiga: Batas inner loop bersifat dinamis range(i + 1), karena jumlah bintang yang dicetak bertambah satu per satu seiring bertambahnya nomor baris i (baris 0 ada 1 bintang, baris 1 ada 2 bintang, dst.) (25 poin).
      B. Logika Segitiga Terbalik & Formula Matematis (55 poin):
         - Logika kode benar: for i in range(N): for j in range(N - i): print("*", end=" ") diikuti print() pindah baris (atau ekuivalen di JavaScript) (30 poin).
         - Penjelasan formula (N - i): Ketika i = 0 (baris pertama), loop dalam berputar N - 0 = N kali. Seiring bertambahnya i menuju N - 1, nilai N - i menyusut secara bertahap hingga menyisakan tepat 1 kali pada baris terakhir (25 poin).
    `
  },
  {
    id: 'm10-essay-3',
    meetingId: 10,
    text: 'Perulangan bersarang adalah fondasi utama dalam pembentukan matriks dua dimensi dan tabel perkalian matematika.\n\n(A) Jelaskan bagaimana koordinat spasial (i, j) terbentuk selama proses perulangan bertingkat dan jelaskan bagaimana formula matematis untuk memetakan koordinat dua dimensi (baris i, kolom j) ke dalam indeks larik/array satu dimensi (1D) pada memori komputer!\n(B) Pada program pembangkit tabel perkalian matematika, seorang mahasiswa meletakkan perintah ganti baris (print() atau enter) di DALAM badan inner loop bersamaan dengan pencetakan hasil kali. Jelaskan dampak visual kerusakan keluaran yang terjadi dan di manakah posisi yang benar untuk meletakkan perintah ganti baris tersebut!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Pembentukan Koordinat (i, j) & Pemetaan Indeks 1D (50 poin):
         - Pembentukan koordinat: Variabel i merepresentasikan indeks baris vertikal (0 sampai rows - 1) dan variabel j merepresentasikan indeks kolom horizontal (0 sampai cols - 1). Kombinasi keduanya menghasilkan pasangan koordinat spasial unik (i, j) untuk setiap sel (25 poin).
         - Formula pemetaan indeks 1D (Row-Major Mapping): index_1D = (i * total_kolom) + j. Formula ini melompati baris-baris penuh sebelumnya di memori fisik yang linear (25 poin).
      B. Penempatan Perintah Pindah Baris & Analisis Cacat Visual (50 poin):
         - Cacat visual: Jika perintah pindah baris diletakkan di DALAM inner loop, setiap kali satu sel selesai dicetak kursor langsung turun ke bawah. Akibatnya, angka-angka tabel tidak tersusun mendatar menjadi baris dan kolom melainkan menjadi satu kolom vertikal memanjang turun ke bawah (25 poin).
         - Posisi yang benar: Perintah ganti baris WAJIB diletakkan di LUAR inner loop namun masih di DALAM outer loop (sejajar dengan blok for j), sehingga kursor baru pindah baris setelah satu baris horizontal selesai dicetak tuntas (25 poin).
    `
  },
  {
    id: 'm10-essay-4',
    meetingId: 10,
    text: 'Dari sudut pandang analisis algoritma dan efisiensi komputasi, perulangan bersarang dua tingkat memiliki kompleksitas waktu kuadratik O(n²).\n\n(A) Jelaskan apa yang dimaksud dengan kompleksitas kuadratik O(n²)! Jelaskan efek lonjakan komputasi (quadratic explosion) yang terjadi ketika ukuran masukan N dinaikkan dari 100 menjadi 10.000 data!\n(B) Berikan 1 contoh kasus algoritma di dunia nyata yang memiliki kompleksitas O(n²) (misalnya algoritma pencocokan pasangan atau pengurutan sederhana)! Mengapa pengembang perangkat lunak profesional sangat menghindari penggunaan perulangan bersarang 3 tingkat O(n³) untuk data bervolume besar?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Konsep Kompleksitas O(n²) & Lonjakan Kuadratik (50 poin):
         - Definisi O(n²): Waktu eksekusi atau jumlah operasi komputasi bertambah sebanding dengan kuadrat dari ukuran masukan data N (25 poin).
         - Efek lonjakan: Pada N = 100, operasi yang berjalan adalah 100² = 10.000 operasi (kurang dari 1 milidetik). Ketika N dinaikkan 100 kali menjadi N = 10.000, jumlah operasinya melompat 10.000 kali lipat menjadi 10.000² = 100.000.000 (100 juta) operasi, yang dapat memakan waktu beberapa detik dan membebani CPU secara signifikan (25 poin).
      B. Contoh Riil & Bahaya 3 Tingkat Loop O(n³) (50 poin):
         - Contoh kasus O(n²): Algoritma pengurutan Bubble Sort / Insertion Sort / Selection Sort, pencarian pasangan elemen (pair-matching), atau perbandingan kemiripan antar-dokumen secara silang (25 poin).
         - Bahaya O(n³): Untuk data N = 1.000 saja, loop bersarang 3 tingkat akan memicu 1.000³ = 1.000.000.000 (1 Miliar) operasi. Pada data jutaan, ia memerlukan triliunan komputasi yang pasti menyebabkan program freeze, CPU throttling, atau request timeout (25 poin).
    `
  },
  {
    id: 'm10-essay-5',
    meetingId: 10,
    text: 'Dalam penelusuran data pada matriks 2D, seorang programmer ingin mencari nilai tertentu. Ketika nilai tersebut ditemukan, ia mengeksekusi perintah break di dalam perulangan bagian dalam (inner loop).\n\n(A) Jelaskan mengapa perintah break tersebut TIDAK menghentikan seluruh program atau seluruh perulangan! Loop mana yang terhenti dan apa yang terjadi pada outer loop?\n(B) Jelaskan 2 strategi pemrograman yang elegan (misalnya menggunakan Boolean Flag atau membungkus kode ke dalam Fungsi ber-return) agar program dapat langsung berhenti dan keluar dari KEDUA perulangan sekaligus seketika data ditemukan!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perilaku Lokal Break pada Nested Loop (45 poin):
         - Perilaku break: Pernyataan break hanya memiliki lingkup lokal terhadap satu blok perulangan terdekat yang langsung membungkusnya (20 poin).
         - Akibat pada outer loop: break hanya membatalkan sisa iterasi inner loop saat itu. Alur eksekusi akan tetap keluar ke badan outer loop dan outer loop AKAN TETAP MELANJUTKAN iterasi ke baris berikutnya, sehingga pencarian yang tidak diperlukan tetap berjalan (25 poin).
      B. 2 Strategi Penghentian Multi-Loop Lengkap (55 poin):
         - Strategi 1 (Boolean Flag): Mendeklarasikan variabel penanda sebelum loop (misal found = False). Saat data ketemu di inner loop, set found = True lalu panggil break. Di blok outer loop, tambahkan pengecekan if found: break untuk segera memutus loop luar (25 poin).
         - Strategi 2 (Fungsi & Return): Membungkus seluruh logika pencarian nested loop ke dalam sebuah fungsi khusus. Ketika target ditemukan, panggil perintah return nilai_target (atau return True). Perintah return secara instan mengakhiri eksekusi seluruh fungsi dan keluar dari semua tingkat perulangan seketika tanpa sisa (30 poin).
    `
  },
  // ==========================================
  // MINGGU 11: Struktur Data Berurutan (List & Tuple)
  // ==========================================
  {
    id: 'm11-essay-1',
    meetingId: 11,
    text: 'Setelah mempelajari perulangan di pertemuan sebelumnya, kita menghadapi kendala bahwa hasil komputasi langsung hilang di layar konsol jika tidak disimpan dalam satu struktur data kolektif. Dalam pemrograman, kita mengenal pengalamatan indeks yang dimulai dari angka 0 (Zero-Based Indexing).\n\n(A) Mengapa penyimpanan 100 data nilai ujian jauh lebih efektif menggunakan 1 variabel List dibandingkan membuat 100 variabel tunggal terpisah (nilai_1, nilai_2, ..., nilai_100)?\n(B) Jika diberikan List Python data_suhu = [28, 31, 29, 34, 30], jelaskan alasan teknis mengapa elemen pertama diakses di indeks [0] bukan [1], lalu sebutkan nilai yang dihasilkan oleh data_suhu[2] dan data_suhu[-1]!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Keunggulan List vs Variabel Tunggal (45 poin):
         - Memudahkan pemrosesan otomatis dan skalabel menggunakan perulangan (for/while) lewat indeks dinamis [i] tanpa menulis ratusan baris kode berulang (25 poin).
         - Mengorganisasi koleksi data secara berposisi berurutan (berindeks, nilai bebas acak) dan berdampingan di bawah satu nama variabel tunggal yang rapi di memori RAM (20 poin).
      B. Konsep Zero-Based Indexing & Evaluasi Indeks (55 poin):
         - Alasan teknis indeks 0: Indeks merepresentasikan jarak geser (offset) dari alamat awal blok memori; elemen pertama memiliki jarak geser 0 langkah dari pangkal memori (25 poin).
         - Nilai data_suhu[2] = 29 (15 poin) dan data_suhu[-1] = 30 (elemen terakhir via indeks negatif) (15 poin).
    `
  },
  {
    id: 'm11-essay-2',
    meetingId: 11,
    text: 'List bersifat dinamis (mutable) sehingga mendukung operasi manipulasi CRUD: menambah elemen dengan append() vs insert(), serta menghapus elemen dengan pop() vs remove().\n\n(A) Jelaskan perbedaan cara kerja dan efisiensi memori antara append(x) dan insert(0, x)! Operasi mana yang membutuhkan pergeseran elemen (shifting) di RAM dan mengapa?\n(B) Jelaskan perbedaan mendasar cara kerja penghapusan elemen antara pop(indeks) dan remove(nilai)! Jika diberikan list antrean = ["Ani", "Budi", "Cici", "Budi"], bagaimana isi akhir list setelah antrean.remove("Budi") dijalankan satu kali?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbandingan append() vs insert(0, x) & Shifting (50 poin):
         - append(x) menambahkan data langsung di ujung kanan/akhir list secara instan O(1) tanpa menggeser elemen lama (20 poin).
         - insert(0, x) menyisipkan data di indeks paling depan, sehingga seluruh elemen yang ada wajib digeser satu langkah ke kanan (O(n)) untuk memberi ruang (30 poin).
      B. Perbedaan pop(indeks) vs remove(nilai) & Trace Hasil (50 poin):
         - pop(indeks) menghapus elemen berdasarkan alamat nomor indeksnya (dan mengembalikan nilainya), sedangkan remove(nilai) mencari lalu menghapus elemen pertama yang cocok berdasarkan isi nilainya (30 poin).
         - Trace akhir antrean.remove("Budi"): Hanya kemunculan pertama "Budi" (indeks 1) yang terhapus, sehingga hasil akhirnya adalah ["Ani", "Cici", "Budi"] (20 poin).
    `
  },
  {
    id: 'm11-essay-3',
    meetingId: 11,
    text: 'Seorang mahasiswa diminta merancang algoritma Pencarian Linear (Linear Search) terstruktur pada sebuah List nilai mahasiswa tanpa menggunakan pernyataan break (mengikuti prinsip Single-Entry Single-Exit / SESE).\n\n(A) Jelaskan hasil dari pemotongan slicing data = [10, 20, 30, 40, 50, 60] untuk ekspresi data[1:4] dan data[::-1]! Mengapa indeks akhir (stop) pada slicing tidak ikut diambil?\n(B) Tuliskan rancangan Pseudocode Standar 3 Blok (PROGRAM, KAMUS:, ALGORITMA:) untuk algoritma Linear Search terstruktur menggunakan perulangan WHILE dengan kondisi majemuk (indeks < panjangData and ditemukan == false) serta instruksi I/O universal input() dan output()!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Evaluasi Slicing & Prinsip Eksklusif (35 poin):
         - data[1:4] menghasilkan [20, 30, 40] dan data[::-1] menghasilkan [60, 50, 40, 30, 20, 10] (20 poin).
         - Batas stop bersifat eksklusif [start, stop) sehingga jumlah elemen hasil slicing adalah tepat (stop - start) dan selaras dengan batas panjang data n (15 poin).
      B. Pseudocode Standar CLRS 3 Blok Linear Search SESE (65 poin):
         - Struktur 3 blok lengkap: PROGRAM (PascalCase + komentar), KAMUS: (variabel deskriptif dengan tipe list/integer/boolean), ALGORITMA: (20 poin).
         - Logika WHILE SESE benar: inisialisasi ditemukan = false, indeks = 0, posisi = -1; kondisi while indeks < panjangData and ditemukan == false do; cabang if cocok set ditemukan = true dan posisi = indeks else indeks = indeks + 1 endif (tanpa break dan tanpa variabel 1 huruf) (30 poin).
         - Memakai I/O universal input(...) dan output(...) serta operator = dan == baku tanpa elif/f-string/print (15 poin).
    `
  },
  {
    id: 'm11-essay-4',
    meetingId: 11,
    text: 'Dalam Python, selain List [...] terdapat struktur data berurutan Tuple (...) yang memiliki karakteristik khusus (immutability). Sementara di JavaScript, sifat ini dapat direplikasi menggunakan Object.freeze([...]).\n\n(A) Jelaskan 2 alasan kuat mengapa programmer tetap membutuhkan Tuple yang terkunci padahal List jauh lebih fleksibel! Berikan 2 contoh kasus data nyata yang WAJIB disimpan sebagai Tuple daripada List!\n(B) Jelaskan apa yang dimaksud dengan Tuple Unpacking dan bagaimana cara kerjanya untuk membongkar koordinat titik = (-8.21, 114.37) ke dalam dua variabel terpisah sekaligus!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Urgensi Immutability Tuple & Contoh Nyata (60 poin):
         - Alasan 1 (Integritas/Keamanan): Melindungi data penting agar tidak dapat diubah/ditimpa secara tidak sengaja (write-protection; memicu TypeError jika dimodifikasi) (20 poin).
         - Alasan 2 (Efisiensi Memori): Tuple tidak memerlukan over-allocation ruang tambahan di RAM sehingga ukuran byte-nya lebih ringan daripada List (20 poin).
         - 2 contoh kasus nyata: Koordinat GPS (latitude, longitude), kode warna RGB, tanggal lahir / NIK, atau konfigurasi konstan sistem (20 poin).
      B. Konsep & Contoh Tuple Unpacking (40 poin):
         - Definisi: Mekanisme membongkar seluruh elemen Tuple secara serentak ke dalam variabel-variabel terpisah dalam satu baris penugasan berdasarkan urutan posisi (20 poin).
         - Contoh tepat: lat, lon = titik (Python) atau const [lat, lon] = titik (JS), sehingga lat = -8.21 dan lon = 114.37 (20 poin).
    `
  },
  {
    id: 'm11-essay-5',
    meetingId: 11,
    text: 'Perhatikan potongan kode Python dan JavaScript berikut yang sering menjebak programmer pemula:\n\n# Kasus 1 (Python)\nasli = [10, 20, 30]\nsalinan = asli\nsalinan[1] = 999\nprint(asli)\n\n# Kasus 2 (Perbandingan Batas Indeks)\ndata = [45, 72, 89]\n\n(A) Apa output print(asli) pada Kasus 1? Mengapa variabel asli ikut berubah padahal yang dimodifikasi adalah salinan[1]? Bagaimana cara membuat salinan List yang benar-benar independen di Python dan JavaScript?\n(B) Pada Kasus 2, apa yang terjadi di Python vs di JavaScript apabila kode mencoba membaca elemen data[3] (di luar batas panjang 3)? Mengapa perbedaan reaksi kedua bahasa tersebut penting diwaspadai?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Analisis Reference Aliasing & Cara Safe Copy (55 poin):
         - Output print(asli) adalah [10, 999, 30] (15 poin).
         - Penjelasan Aliasing: Perintah salinan = asli tidak menggandakan isi objek list di heap RAM, melainkan hanya menyalin alamat pointer referensi yang sama, sehingga keduanya menunjuk objek fisik yang sama (20 poin).
         - Solusi Safe Copy dwibahasa: Python memakai asli.copy() atau asli[:]; JavaScript memakai spread operator [...asli] atau asli.slice() (20 poin).
      B. Perbandingan Index Out of Bounds Python vs JavaScript (45 poin):
         - Python langsung menghentikan eksekusi dan melempar IndexError: list index out of range (fail-fast / aman) (20 poin).
         - JavaScript tidak melempar error, melainkan diam-diam mengembalikan nilai undefined (silent bug yang berisiko menghasilkan NaN atau kesalahan logika lanjutan jika tidak divalidasi) (25 poin).
    `
  },
  {
    id: 'm12-essay-1',
    meetingId: 12,
    text: 'Bayangkan sebuah sistem akademik menyimpan 20 atribut biodata mahasiswa (NIM, nama, prodi, IPK, status beasiswa, dll.). Pada Pertemuan 11 kita menyimpannya dalam List memakai indeks [0], [1], ..., [19], sedangkan pada Pertemuan 12 kita menggunakan Dictionary.\n\n(A) Mengapa Dictionary jauh lebih aman dan mudah dipelihara (self-documenting) untuk menyimpan atribut biodata dibandingkan List berindeks angka? Jelaskan pula bagaimana mekanisme Hash memungkinkan pencarian kunci berlangsung cepat rata-rata O(1)!\n(B) Diberikan Dictionary Python mhs = {"nama": "Rani", "ipk": 3.70, "nama": "Rani Putri"}. Mengapa jumlah kunci di dalam kamus tetap 2 dan nilai apa yang tersimpan pada mhs["nama"]? Jelaskan aturan kunci unik!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Keunggulan Semantik Key-Value & Efisiensi Hash O(1) (55 poin):
         - Akses memakai kata kunci deskriptif ("nim", "ipk") menghindari kesalahan menebak nomor indeks posisi [0..19] jika urutan atribut berubah (30 poin).
         - Penjelasan Hash O(1): Fungsi hash mengubah key string langsung menjadi alamat bucket memori sehingga tidak perlu menyisir elemen satu per satu seperti linear scan (25 poin).
      B. Aturan Kunci Unik & Trace Penimpaan (45 poin):
         - Hasil akhir: 2 kunci ("nama" dan "ipk") dan nilai mhs["nama"] adalah "Rani Putri" (20 poin).
         - Alasan teknis: Kunci pada Dictionary bersifat unik; pendefinisian kunci yang sama menimpa nilai lama dengan nilai terbaru (25 poin).
    `
  },
  {
    id: 'm12-essay-2',
    meetingId: 12,
    text: 'Selain Dictionary, kita mengenal struktur data himpunan Set untuk menyaring data kembar dan menganalisis irisan kelompok data.\n\n(A) Diberikan daftar kehadiran dengan data ganda: hadir = ["Andi", "Budi", "Andi", "Citra", "Budi"]. Bagaimana cara membuang seluruh duplikat secara instan di Python atau JavaScript menggunakan Set? Apa yang terjadi jika programmer mencoba mengakses elemen pertama dengan sintaks set_hadir[0], dan mengapa demikian?\n(B) Diketahui himpunan kelas_a = {"Andi", "Budi", "Citra", "Dina"} dan kelas_b = {"Citra", "Dina", "Eka"}. Sebutkan anggota hasil dari operasi (1) kelas_a & kelas_b (Intersection), (2) kelas_a - kelas_b (Difference), dan (3) kelas_a | kelas_b (Union)!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Deduplikasi Instan & Ketidakadaan Indeks pada Set (45 poin):
         - Sintaks tepat: list(set(hadir)) di Python atau [...new Set(hadir)] di JavaScript menghasilkan ["Andi", "Budi", "Citra"] (20 poin).
         - Penjelasan akses set_hadir[0]: Memicu TypeError: 'set' object is not subscriptable (di Python) atau undefined (di JS) karena Set tidak menyimpan elemen berdasarkan indeks posisi (25 poin).
      B. Evaluasi Operasi Himpunan Diagram Venn (55 poin):
         - Intersection (kelas_a & kelas_b): {"Citra", "Dina"} (20 poin).
         - Difference (kelas_a - kelas_b): {"Andi", "Budi"} (20 poin).
         - Union (kelas_a | kelas_b): {"Andi", "Budi", "Citra", "Dina", "Eka"} (15 poin).
    `
  },
  {
    id: 'm12-essay-3',
    meetingId: 12,
    text: 'Pada operasi CRUD Dictionary, mahasiswa wajib cermat membedakan arah assignment ("=") antara operasi Baca (Read) dan Tambah/Ubah (Create/Update), serta cara menghindari crash ketika kunci belum terdaftar.\n\n(A) Jelaskan perbedaan makna dan arah assignment antara kode Baris 1: nilai_ipk = profil["ipk"] dengan kode Baris 2: profil["ipk"] = 3.92!\n(B) Diberikan Dictionary Python produk = {"kode": "K01", "harga": 25000}. Bandingkan reaksi Python vs JavaScript saat mengeksekusi pembacaan langsung produk["stok"], lalu tuliskan solusi aman di Python menggunakan .get() agar program tidak crash!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Pembedahan Arah Assignment Baca (RHS) vs Ubah (LHS) (45 poin):
         - Baris 1 (Baca/Read): profil["ipk"] di sisi kanan "=" menjadi sumber nilai yang disalin ke variabel nilai_ipk; isi kamus tidak berubah (22 poin).
         - Baris 2 (Ubah/Update): profil["ipk"] di sisi kiri "=" menjadi target penulisan sehingga nilai pada kunci "ipk" ditimpa menjadi 3.92 (23 poin).
      B. Perbandingan KeyError vs undefined & Solusi .get() (55 poin):
         - Python langsung menghentikan program dengan KeyError: 'stok', sedangkan JavaScript diam-diam mengembalikan undefined (30 poin).
         - Solusi aman Python: produk.get("stok", 0) atau produk.get("stok", "Kosong") mengembalikan nilai default tanpa memicu crash (25 poin).
    `
  },
  {
    id: 'm12-essay-4',
    meetingId: 12,
    text: 'Sebagai klimaks Pertemuan 12, sebuah aplikasi menyimpan tabel data mahasiswa dalam bentuk List of Dictionaries bernama daftarMhs (panjangData = n), di mana tiap elemen kamus memiliki kunci "nim", "nama", dan "ipk".\n\nTuliskan rancangan Pseudocode Standar CLRS 3 Blok (PROGRAM, KAMUS:, ALGORITMA:) untuk algoritma Pencarian Mahasiswa berdasarkan targetNim pada daftarMhs menggunakan perulangan WHILE terstruktur (SESE — prinsip Single-Entry Single-Exit tanpa break, dengan kondisi majemuk indeks < panjangData and ditemukan == false) serta I/O universal input() dan output()!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Struktur 3 Blok CLRS & Deklarasi Tipe (25 poin):
         - PROGRAM (PascalCase), KAMUS: (daftarMhs : list of dict, targetNim/hasilNama : string, indeks/panjangData : integer, ditemukan : boolean), ALGORITMA: lengkap (25 poin).
      B. Logika SESE WHILE Search pada List of Dictionaries (55 poin):
         - Inisialisasi indeks = 0, ditemukan = false, hasilNama = "-", input(targetNim) (15 poin).
         - Loop while indeks < panjangData and ditemukan == false do tanpa menggunakan break dan tanpa negasi ganda not ditemukan (20 poin).
         - Akses field tepat: if daftarMhs[indeks]["nim"] == targetNim then set ditemukan = true dan hasilNama = daftarMhs[indeks]["nama"] else indeks = indeks + 1 endif (20 poin).
      C. Kepatuhan Output & Sintaks Universal (20 poin):
         - Seleksi akhir if ditemukan == true then output(...) else output(...) endif dengan operator = dan == baku tanpa elif/f-string/print (20 poin).
    `
  },
  {
    id: 'm12-essay-5',
    meetingId: 12,
    text: 'Analisislah dua kasus jebakan memori yang sering menjerat pemula saat bekerja dengan struktur data asosiatif:\n\n# Kasus 1\n# Mengapa ini gagal: peta = {[10, 20]: "Pos A"}\n# Mengapa ini berhasil: peta = {(10, 20): "Pos A"}\n\n# Kasus 2\na = {"nama": "Rani", "skill": ["Python", "SQL"]}\nb = a.copy()\nb["skill"][0] = "Rust"\n\n(A) Jelaskan secara teknis mengapa Python menolak List [10, 20] sebagai kunci Dictionary (TypeError: unhashable type), sedangkan Tuple (10, 20) diterima sah sebagai kunci!\n(B) Pada Kasus 2, apa isi akhir dari a["skill"] setelah baris b["skill"][0] = "Rust" dijalankan? Jelaskan mengapa .copy() (Shallow Copy) belum memisahkan list di dalam dictionary dan bagaimana cara mengisolasinya secara penuh di Python dan JavaScript!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Konsep Hashable Key (List vs Tuple) (45 poin):
         - Kunci Dictionary (dan anggota Set) wajib bersifat immutable/tetap agar nilai hash-nya tidak berubah di memori (25 poin).
         - List bersifat mutable sehingga unhashable dan ditolak (TypeError), sedangkan Tuple bersifat immutable sehingga hashable dan sah dijadikan kunci (20 poin).
      B. Analisis Shallow Copy vs Deep Copy (55 poin):
         - Hasil a["skill"] ikut berubah menjadi ["Rust", "SQL"] (15 poin).
         - Penjelasan Shallow Copy: .copy() hanya menggandakan referensi dictionary level terluar; referensi list bersarang di dalam kunci "skill" masih menunjuk objek list yang sama di RAM (20 poin).
         - Solusi Deep Copy dwibahasa: Python memakai copy.deepcopy(a); JavaScript memakai structuredClone(a) (20 poin).
    `
  },
  {
    id: 'm13-essay-1',
    meetingId: 13,
    text: 'Pada Pertemuan 13, kita mempelajari pengantar sub-program (prosedur/fungsi dasar tanpa parameter dan tanpa return value) serta metodologi Top-Down Stepwise Refinement yang dipopulerkan oleh Niklaus Wirth.\n\n(A) Jelaskan apa yang dimaksud dengan pendekatan Top-Down Design (Divide & Conquer) saat merancang sebuah aplikasi seperti Sistem Kasir Mini! Mengapa memecah program besar menjadi sub-prosedur kecil (seperti tampil_header(), tampil_menu(), cetak_footer()) jauh lebih baik daripada menumpuk semua baris kode secara monolitik?\n(B) Jelaskan arti Prinsip DRY (Don\'t Repeat Yourself) dan berikan 1 contoh konkret dampak buruk jika sebuah potongan kode pencetak header disalin berulang (copy-paste) di 5 bagian program tanpa dijadikan prosedur!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Konsep Top-Down Design & Keunggulan Modularitas (55 poin):
         - Penjelasan Top-Down / Stepwise Refinement: Memecah persoalan makro dari gambaran umum bertahap menuju sub-tugas kecil yang mandiri dan spesifik tanggung jawabnya (30 poin).
         - Keunggulan modular: Kode jauh lebih mudah dibaca, diuji/debug secara terisolasi per modul, dan mudah dikerjakan bersama dalam tim (25 poin).
      B. Prinsip DRY & Risiko Duplikasi Copy-Paste (45 poin):
         - Definisi DRY: Setiap logika cukup didefinisikan sekali dalam satu prosedur (Single Source of Truth) dan dipanggil ulang tanpa menulis ulang baris kode (20 poin).
         - Dampak buruk copy-paste: Jika format header berubah atau ada bug, programmer harus menyunting 5 lokasi sekaligus dan berisiko tinggi menimbulkan inkonsistensi bila ada salinan yang terlewat (25 poin).
    `
  },
  {
    id: 'm13-essay-2',
    meetingId: 13,
    text: 'Seorang mahasiswa menulis skrip Python sebagai berikut:\n\ndef cetak_salam():\n    print("Selamat Belajar Algoritma!")\n\n(A) Mengapa ketika program tersebut dijalankan apa adanya (tanpa baris pemanggilan di bawahnya), layar konsol tidak menampilkan tulisan apa pun? Jelaskan perbedaan antara fase Definisi Prosedur dan fase Pemanggilan Prosedur!\n(B) Apa perbedaan hasil eksekusi antara menulis cetak_salam (tanpa tanda kurung) dengan cetak_salam() (dengan tanda kurung), serta mengapa memanggil cetak_salam() di baris ke-1 sebelum blok def memicu NameError di Python?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Perbedaan Fase Definisi vs Pemanggilan (45 poin):
         - Fase definisi (def / function) hanya mendaftarkan/menyimpan "resep" instruksi sub-program ke dalam memori RAM tanpa mengeksekusinya langsung (25 poin).
         - Instruksi di dalam tubuh prosedur baru dijalankan oleh CPU pada saat prosedur tersebut dipanggil secara eksplisit (20 poin).
      B. Efek Tanda Kurung () & Urutan Deklarasi Python (55 poin):
         - Tanpa kurung (cetak_salam): Tidak mengeksekusi isi prosedur, melainkan hanya merujuk alamat objek fungsinya di memori; dengan kurung (cetak_salam()): Memerintahkan mesin melompat masuk mengeksekusi prosedur (30 poin).
         - Urutan deklarasi Python: Interpreter Python membaca skrip secara berurutan dari atas ke bawah; memanggil sebelum baris def membuat nama prosedur belum terdaftar di memori sehingga melempar NameError (berbeda dengan hoisting di JS) (25 poin).
    `
  },
  {
    id: 'm13-essay-3',
    meetingId: 13,
    text: 'Perhatikan alur eksekusi modular Call-and-Return (tanpa parameter dan tanpa return value) pada kode Python berikut:\n\ndef cetak_garis():\n    print("===")\n\ndef tampil_kartu():\n    cetak_garis()\n    print("NIM: 1126001")\n    cetak_garis()\n\nprint("Mulai")\ntampil_kartu()\nprint("Selesai")\n\n(A) Tuliskan secara berurutan hasil output lengkap yang tercetak di layar konsol dari atas ke bawah!\n(B) Jelaskan langkah demi langkah bagaimana mekanisme Call-and-Return (dan penyimpanan Return Address pada Call Stack) bekerja sejak baris tampil_kartu() dipanggil hingga program akhirnya mencetak "Selesai"!',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Prediksi Urutan Output Konsol (40 poin):
         - Output persis 5 baris berurutan: "Mulai", "===", "NIM: 1126001", "===", "Selesai" (40 poin).
      B. Trace Alur Call-and-Return & Return Address (60 poin):
         - Saat main memanggil tampil_kartu(), alamat kembali (baris print("Selesai")) dicatat di Call Stack lalu eksekusi melompat ke tampil_kartu() (20 poin).
         - Di dalam tampil_kartu(), cetak_garis() dipanggil -> mencetak "===" -> kembali ke baris print("NIM: 1126001") -> memanggil cetak_garis() lagi -> mencetak "===" (25 poin).
         - Setelah tampil_kartu() tuntas, kendali otomatis kembali (Return) tepat ke baris print("Selesai") di program utama (15 poin).
    `
  },
  {
    id: 'm13-essay-4',
    meetingId: 13,
    text: 'Dalam dokumentasi algoritma standar ANSI/ISO dan CLRS pada Pertemuan 13 (prosedur murni tanpa parameter dan tanpa return value):\n\n(A) Bagaimana ciri khas visual simbol Flowchart ANSI/ISO "Predefined Process" yang digunakan saat program utama memanggil sebuah prosedur? Mengapa simbol ini dibedakan dari kotak persegi panjang proses biasa?\n(B) Rancanglah Pseudocode Standar CLRS 3 Blok (PROGRAM, KAMUS:, ALGORITMA:) beserta deklarasi prosedur (procedure ... endprocedure) untuk sebuah program portal sederhana: program utama meminta input kodePilihan; jika kodePilihan == 1 panggil prosedur tampilJadwal(), selain itu panggil prosedur tampilPengumuman() (keduanya tanpa parameter, tanpa return, dan menampilkan pesan menggunakan I/O universal output()).',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Simbol ANSI/ISO Predefined Process (30 poin):
         - Bentuk visual: Persegi panjang yang memiliki dua garis vertikal sejajar di sisi dalam kiri dan kanannya (15 poin).
         - Alasan pembeda: Menandakan bahwa langkah tersebut bukan instruksi tunggal biasa, melainkan pemanggilan sub-program/prosedur terpisah yang memiliki rincian alurnya sendiri (15 poin).
      B. Pseudocode CLRS 3 Blok & Deklarasi Prosedur (70 poin):
         - Struktur utama lengkap: PROGRAM (PascalCase), KAMUS: (kodePilihan : integer), ALGORITMA: berisi input(kodePilihan) serta blok if kodePilihan == 1 then tampilJadwal() else tampilPengumuman() endif (35 poin).
         - Deklarasi 2 prosedur valid: procedure tampilJadwal() ... output(...) endprocedure dan procedure tampilPengumuman() ... output(...) endprocedure TANPA parameter dan TANPA return (20 poin).
         - Kepatuhan sintaks universal: memakai =, ==, output(...), input(...), tanpa elif/f-string/print (15 poin).
    `
  },
  {
    id: 'm13-essay-5',
    meetingId: 13,
    text: 'Seorang mahasiswa membuat aplikasi pencetak garis pemisah menggunakan prosedur dasar tanpa parameter:\n\ndef garis_30():\n    print("=" * 30)\n\ndef hitung_luas_persegi():\n    sisi = 5\n    luas = sisi * sisi\n    print("Luas =", luas)\n\n(A) Jelaskan 2 keterbatasan nyata yang muncul apabila seluruh fungsi di dalam aplikasi besar terus-menerus dibuat tanpa parameter dan tanpa return value seperti dua prosedur di atas!\n(B) Jika mahasiswa tersebut juga menulis dua definisi prosedur bernama sama (def tampil(): ... lalu di bawahnya def tampil(): ...), apa akibatnya saat tampil() dipanggil?',
    timeLimit: 300,
    rubric: `
      Kriteria Penilaian (0-100):
      A. Analisis 2 Keterbatasan Tanpa Parameter & Tanpa Return (65 poin):
         - Keterbatasan 1 (Kaku tanpa parameter): Prosedur tidak fleksibel menerima nilai dinamis dari pemanggil (misal garis_30() tidak bisa membuat garis panjang 10 atau 50, dan hitung_luas hanya menghitung sisi = 5 secara hardcode) (35 poin).
         - Keterbatasan 2 (Buntu tanpa return): Hasil komputasi di dalam prosedur hanya tercetak ke layar dan tidak dapat dikirim kembali ke program utama untuk dipakai dalam rumus lanjutan (persiapan konsep Parameter & Return di Bab 14) (30 poin).
      B. Konflik Penamaan Prosedur Ganda (35 poin):
         - Definisi prosedur kedua yang memiliki nama identik akan menimpa (overwrite) definisi pertama di memori, sehingga saat dipanggil hanya versi terbaru/terakhir yang dijalankan (35 poin).
    `
  },
  // =========================================================================
  // PERTEMUAN 14: FUNGSI LANJUTAN (PARAMETER & RETURN VALUE)
  // =========================================================================
  {
    id: 'm14-essay-1',
    meetingId: 14,
    timeLimit: 300,
    text: `Perhatikan definisi fungsi berikut:
\`def hitung_tagihan(nama_barang, harga, diskon=0):\`

A. Jelaskan perbedaan antara **Parameter Formal** dan **Argumen Aktual** pada fungsi tersebut.
B. Bandingkan pengiriman argumen secara **Positional** versus **Keyword / Named Argument**, lalu jelaskan mengapa parameter default (\`diskon=0\`) wajib diletakkan di sebelah kanan parameter wajib!`,
    rubric: `
      A. Parameter Formal vs Argumen Aktual (40 poin):
         - Parameter formal adalah variabel penampung pada header definisi fungsi (nama_barang, harga, diskon) (20 poin).
         - Argumen aktual adalah nilai nyata yang dikirim saat pemanggilan fungsi (20 poin).
      B. Positional vs Keyword & Aturan Kanan Default (60 poin):
         - Positional bergantung penuh pada urutan posisi sehingga berisiko tertukar jika urutan argumen keliru (20 poin).
         - Keyword/Named menyebutkan nama parameter secara eksplisit (misal diskon=5000, harga=20000) sehingga bebas urutan (20 poin).
         - Parameter default wajib di sebelah kanan parameter non-default agar interpreter tidak bingung mencocokkan argumen positional yang bersifat wajib; menempatkan parameter tanpa default setelah default memicu SyntaxError (20 poin).
    `
  },
  {
    id: 'm14-essay-2',
    meetingId: 14,
    timeLimit: 300,
    text: `Perhatikan cuplikan kode Python berikut:
\`\`\`python
skor = 100
def proses_bonus():
    skor = 50
    bonus = 15
    return bonus

hasil = proses_bonus()
print(skor)
print(bonus)
\`\`\`
Jelaskan proses **Isolasi Stack Frame & Scope Lokal vs Global** di RAM:
A. Berapakah nilai \`skor\` yang tercetak pada \`print(skor)\` dan mengapa fenomena ini disebut *Variable Shadowing*?
B. Apa yang terjadi saat \`print(bonus)\` dijalankan setelah fungsi selesai?`,
    rubric: `
      A. Nilai skor dan Variable Shadowing (50 poin):
         - print(skor) tetap mencetak 100 karena skor = 50 di dalam fungsi menciptakan variabel lokal baru di stack frame fungsi, tidak mengubah skor global (25 poin).
         - Fenomena variabel lokal memakai nama identik dengan variabel global sehingga menutupi akses variabel global di dalam fungsi disebut Variable Shadowing (25 poin).
      B. Siklus hidup Stack Frame & print(bonus) (50 poin):
         - Saat return selesai dieksekusi, stack frame lokal fungsi proses_bonus() dibersihkan/dihapus dari RAM (25 poin).
         - Akibatnya variabel lokal bonus sudah musnah saat kode utama mencapai print(bonus), sehingga memicu NameError: name 'bonus' is not defined (25 poin).
    `
  },
  {
    id: 'm14-essay-3',
    meetingId: 14,
    timeLimit: 300,
    text: `Seorang mahasiswa menulis fungsi berikut lalu mencoba mengolah hasilnya:
\`\`\`python
def hitung_persegi(sisi):
    luas = sisi * sisi
    print(luas)

total = hitung_persegi(6) + 4
\`\`\`
A. Mengapa layar mencetak \`36\`, namun baris \`total = ...\` mengalami error *crash* \`TypeError\`?
B. Bandingkan fungsi di atas dengan pendekatan **Matriks 4 Kuadran**: Kuadran manakah kode awal tersebut, dan ke Kuadran mana harus diubah agar variabel \`total\` bernilai \`40\`?`,
    rubric: `
      A. Void Trap (print vs return) (50 poin):
         - print(luas) hanya menampilkan angka 36 ke layar konsol (stdout), bukan mengirim nilai keluar fungsi (25 poin).
         - Karena tidak ada return, fungsi otomatis mengembalikan None (NoneType), sehingga operasi None + 4 gagal dengan TypeError (25 poin).
      B. Analisis Matriks 4 Kuadran (50 poin):
         - Kode awal berada di Kuadran 2 (Dengan Parameter, Tanpa Return / Void) (25 poin).
         - Harus diubah menjadi Kuadran 4 (Dengan Parameter, Dengan Return) dengan mengganti print(luas) menjadi return luas agar hitung_persegi(6) menghasilkan 36 dan total bernilai 40 (25 poin).
    `
  },
  {
    id: 'm14-essay-4',
    meetingId: 14,
    timeLimit: 300,
    text: `Sebuah data kelas disimpan sebagai *List of Dictionaries*, misalnya:
\`kelas = [{"nim": "2401", "nama": "Alya", "ipk": 3.6}, {"nim": "2402", "nama": "Bima", "ipk": 3.9}]\`

Rancang fungsi \`cari_mhs_by_nim(daftar, target_nim)\` dalam Python atau Pseudocode CLRS yang mengembalikan dictionary mahasiswa yang cocok (atau \`None\`/\`null\` jika tidak ada) dengan menerapkan disiplin **Single-Entry Single-Exit (SESE)** (tanpa menggunakan \`break\` maupun multiple \`return\` di tengah loop)!`,
    rubric: `
      A. Header Fungsi, Parameter & Return Value (30 poin):
         - Mendefinisikan fungsi dengan 2 parameter (daftar, target_nim) dan 1 pernyataan return hasil di akhir fungsi (30 poin).
      B. Disiplin Loop SESE Tanpa break (40 poin):
         - Menginisialisasi variabel flag ditemukan = False, hasil = None, dan indeks i = 0 (15 poin).
         - Kondisi while i < len(daftar) and ditemukan == False (atau not ditemukan), serta tidak memakai statement break atau early return di dalam loop (25 poin).
      C. Akses Key Dictionary (30 poin):
         - Membandingkan daftar[i]["nim"] == target_nim, menyimpan daftar[i] ke hasil, dan mengubah ditemukan = True saat cocok (30 poin).
    `
  },
  {
    id: 'm14-essay-5',
    meetingId: 14,
    timeLimit: 300,
    text: `Amati jebakan fungsi berikut di Python:
\`\`\`python
def catat_log(pesan, riwayat=[]):
    riwayat.append(pesan)
    return riwayat

print(catat_log("Login"))
print(catat_log("Logout"))
\`\`\`
A. Mengapa panggilan kedua mencetak \`['Login', 'Logout']\` alih-alih hanya \`['Logout']\`?
B. Bagaimana cara memperbaiki parameter default tersebut agar aman dari kebocoran data antar-panggilan? Jelaskan pula hubungannya dengan sifat *mutability* (referensi memori) tipe \`list\`!`,
    rubric: `
      A. Penyebab Mutable Default Argument (50 poin):
         - Nilai default riwayat=[] di Python hanya dibuat SATU KALI di memori pada saat def dieksekusi, bukan dibuat ulang setiap kali fungsi dipanggil (30 poin).
         - Karena list bersifat mutable, append("Login") memodifikasi list yang sama sehingga panggilan kedua ikut membaca isi sisa panggilan pertama (20 poin).
      B. Solusi Aman (riwayat=None) (50 poin):
         - Menggunakan nilai default immutable riwayat=None pada header parameter (25 poin).
         - Menambahkan pengecekan di badan fungsi: if riwayat is None: riwayat = [] sehingga setiap pemanggilan tanpa argumen kedua selalu mendapat objek list baru yang bersih (25 poin).
    `
  }
];

export function getEssaysByMeetingId(meetingId: number): EssayQuestion[] {
  return ESSAY_BANK.filter((q) => q.meetingId === meetingId);
}

export function getEssayByMeetingId(meetingId: number): EssayQuestion | undefined {
  const essays = getEssaysByMeetingId(meetingId);
  if (essays.length === 0) return undefined;
  return essays[0];
}


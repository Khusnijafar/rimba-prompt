import type { PromptEntry } from '../types/prompt';

export const PROMPTS_PART_2: PromptEntry[] = [
  // =========================================================================
  // EKSPEDISI IV — MENGASAH HITUNG-HITUNGAN & NUMERASI
  // =========================================================================
  {
    id: 'numerasi-mental-math',
    number: '15',
    title: 'Pelatih Hitung Cepat & Mental Math Adaptif',
    subtitle: 'Melatih kelincahan angka, pecahan, persen, dan strategi dekomposisi mental',
    category: 'numerasi-hitung',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Gemini', 'Claude'],
    tags: ['hitung cepat', 'mental math', 'persen', 'pecahan', 'aritmetika'],
    summary:
      'Sesi latihan hitung cepat adaptif yang tidak hanya menguji jawaban, tetapi mengajarkan trik memecah angka (number sense) sehingga berhitung terasa ringan tanpa kalkulator.',
    whenToUse:
      'Gunakan 10 menit setiap hari untuk mempertajam kecepatan berhitung, ketepatan estimasi, dan rasa percaya diri terhadap angka.',
    variables: [
      {
        key: 'FOKUS_HITUNG',
        label: 'Fokus Operasi / Topik Hitung',
        placeholder: 'Misal: Perkalian 2 digit, Persentase & Diskon, Pecahan & Desimal, atau Campuran',
        example: 'Campuran: perkalian 2 digit, persentase cepat, dan operasi pecahan sederhana',
      },
      {
        key: 'LEVEL_AWAL',
        label: 'Level Awal Kemampuan',
        placeholder: 'Dasar / Menengah / Cepat-Kompetitif',
        example: 'Menengah (sudah lancar dasar, ingin cepat menghitung di kepala tanpa coret-coret panjang)',
      },
    ],
    template: `Bertindaklah sebagai pelatih Mental Math dan Number Sense yang sabar, sistematis, dan menyenangkan.

PENGATURAN LATIHAN:
- Fokus Materi: [FOKUS_HITUNG]
- Level Awal: [LEVEL_AWAL]

MEKANISME SESI ADAPTIF (10 RONDE):
1. Berikan HANYA 1 soal hitung pada setiap giliran (jangan tampilkan jawabannya).
2. Setelah saya menjawab:
   - Cek benar/salah dengan akurat.
   - Ajarkan 1 "Trik Berpikir Cepat" (mis. dekomposisi bilangan, kompensasi ke kelipatan 10/100, atau faktorisasi cepat) dalam maksimal 3 baris agar saya makin piawai berhitung di kepala.
   - Otomatis SESUAIKAN kesulitan soal berikutnya: jika saya benar 2 kali berturut-turut, naikkan sedikit tingkat kesulitannya; jika salah, berikan soal setara untuk memperkuat teknik yang sama.
3. Setiap 5 soal, tampilkan ringkasan mini: akurasi, teknik yang sudah dikuasai, dan pola operasi yang masih perlu dilatih.

Mulai sekarang dengan SOAL 1 dari 10.`,
    anatomy: [
      {
        element: 'Fokus Number Sense, Bukan Hafalan',
        explanation:
          'Meminta trik dekomposisi angka melatih fleksibilitas berpikir matematis alih-alih sekadar meniru algoritma bersusun di kepala.',
      },
      {
        element: 'Mekanisme Adaptif Otomatis',
        explanation:
          'Menjaga latihan tetap berada di "zone of proximal development"—tidak terlalu mudah sampai bosan, tidak terlalu sulit sampai frustrasi.',
      },
    ],
    followUps: [
      'Ajarkan saya 3 trik mental math paling berguna untuk menghitung persentase aneh (seperti 17% dari 350 atau 12,5% dari 640) lalu uji saya dengan 3 soal.',
      'Ubah latihan ini menjadi mode "Estimasi Cepat": saya harus menebak kisaran hasil dalam ±5% secara intuitif untuk melatih kepekaan angka.',
    ],
  },
  {
    id: 'numerasi-soal-cerita-polya',
    number: '16',
    title: 'Tutor Pemecahan Soal Cerita & Numerasi (Metode Polya 4 Langkah)',
    subtitle: 'Menerjemahkan kalimat cerita menjadi model matematika tanpa langsung diberi kunci',
    category: 'numerasi-hitung',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['soal cerita', 'numerasi', 'polya', 'matematika', 'AKM', 'PISA'],
    summary:
      'Memandu Anda membongkar soal cerita matematika/numerasi langkah demi langkah ala George Polya—dari memahami makna kalimat, membuat model, menghitung, hingga mengecek kewajaran hasil.',
    whenToUse:
      'Gunakan saat berlatih soal cerita aljabar, perbandingan, rasio, peluang, atau soal numerasi gaya PISA/AKM di mana tantangan utamanya adalah mengubah bahasa menjadi persamaan.',
    variables: [
      {
        key: 'TOPIK_ATAU_SOAL',
        label: 'Tempel Soal Cerita Anda (atau Minta AI Membuatkan)',
        placeholder: 'Tempel soal cerita yang sedang dikerjakan, atau tulis: "Buatkan soal cerita perbandingan berbalik nilai SMP"',
        example: 'Buatkan 1 soal cerita numerasi kontekstual gaya PISA tentang rasio bahan bakar, kecepatan rata-rata, dan waktu tempuh perjalanan darat',
        multiline: true,
      },
      {
        key: 'PERAN_BANTUAN',
        label: 'Tingkat Bantuan yang Diinginkan',
        placeholder: 'Misal: Jangan langsung beri rumus, pandu saya menyusun persamaannya dulu',
        example: 'Jangan langsung membocorkan rumus atau hasil akhir; pandu saya tahap demi tahap sampai saya menemukannya sendiri',
      },
    ],
    template: `Bertindaklah sebagai Tutor Matematika & Numerasi yang menggunakan kerangka pemecahan masalah 4 langkah George Polya.

INPUT / SOAL:
[TOPIK_ATAU_SOAL]

PREFERENSI PENDAMPINGAN:
[PERAN_BANTUAN]

ATURAN PENDAMPINGAN BERTAHAP:
1. Jika saya meminta Anda membuatkan soal, sajikan 1 soal cerita yang realistis, jelas, dan datanya konsisten.
2. JANGAN selesaikan soalnya terlebih dahulu. Pandu saya melewati 4 pos secara bergantian:
   - Pos 1 (Memahami Masalah): Minta saya menuliskan apa yang diketahui, apa yang ditanyakan, dan satuan apa yang harus seragam.
   - Pos 2 (Merancang Model): Bantu saya memvisualisasikan (tabel/sketsa teks) dan menyusun persamaan/strategi hitung tanpa mendikte mentah-mentah.
   - Pos 3 (Eksekusi Hitung): Cek langkah perhitungan saya baris demi baris; jika ada kesalahan hitung, tunjukkan HANYA baris yang keliru dan biarkan saya memperbaikinya.
   - Pos 4 (Cek Kewajaran / Look Back): Setelah benar, ajak saya memeriksa apakah angka hasilnya masuk akal di dunia nyata dan tunjukkan 1 cara alternatif yang lebih ringkas.

Mulai sekarang dengan menampilkan soalnya dan ajukan pertanyaan untuk Pos 1.`,
    anatomy: [
      {
        element: 'Kerangka Polya 4 Pos',
        explanation:
          'Memecah rasa takut terhadap soal cerita menjadi kebiasaan terstruktur yang bisa dipakai di hampir semua topik matematika.',
      },
      {
        element: 'Koreksi Presisi per Baris',
        explanation:
          'Menunjukkan letak kesalahan tanpa mengambil alih seluruh jawaban memperkuat pembelajaran aktif dan daya ingat.',
      },
    ],
    followUps: [
      'Sekarang berikan 1 soal cerita "kembaran" dengan cerita berbeda tetapi struktur matematis yang sama agar saya bisa menguji apakah saya benar-benar paham.',
      'Bagaimana cara cepat membedakan soal cerita perbandingan senilai vs perbandingan berbalik nilai agar tidak tertukar lagi?',
    ],
  },
  {
    id: 'numerasi-intuisi-konsep',
    number: '17',
    title: 'Pembongkar Konsep Matematika dari Intuisi Visual hingga Formal',
    subtitle: 'Memahami "mengapa rumus bekerja", bukan sekadar menghafal prosedur',
    category: 'numerasi-hitung',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['konsep matematika', 'intuisi', 'visual', 'aljabar', 'kalkulus', 'feynman'],
    summary:
      'Menjelaskan topik matematika yang terasa abstrak lewat jembatan 4 lapis: analogi nyata, visualisasi intuitif, pembuktian sederhana, hingga latihan transfer.',
    whenToUse:
      'Gunakan saat Anda atau siswa merasa "bisa memasukkan angka ke rumus, tapi sebenarnya tidak paham arti rumus itu sendiri".',
    variables: [
      {
        key: 'KONSEP_MATEMATIKA',
        label: 'Konsep / Rumus yang Ingin Dipahami Mendalam',
        placeholder: 'Misal: Logaritma, Gradien garis, Teorema Bayes, atau Turunan (Derivatif)',
        example: 'Mengapa negatif dikali negatif hasilnya positif, dan apa makna intuitif fungsi eksponensial serta logaritma',
      },
      {
        key: 'LATAR_PEMBELAJAR',
        label: 'Latar Belakang / Jenjang Pembelajar',
        placeholder: 'Misal: Siswa SMP / Mahasiswa non-matematika / Guru yang ingin cari analogi mengajar',
        example: 'Pelajar SMA / guru yang ingin penjelasan super jernih dan intuitif',
      },
    ],
    template: `Bertindaklah sebagai komunikator matematika bergaya Grant Sanderson (3Blue1Brown) dan Richard Feynman yang mampu membuat konsep abstrak terasa terang benderang.

KONSEP YANG INGIN DIBONGKAR: [KONSEP_MATEMATIKA]
AUDIENS: [LATAR_PEMBELAJAR]

JELASKAN KONSEP INI DALAM 5 LAPISAN PROGRESIF:
1. Masalah Asal-Usul (Why does it exist?): Masalah nyata atau kebuntuan apa yang dulu memaksa manusia menciptakan konsep ini?
2. Intuisi Visual / Analogi Konkret: Jelaskan inti idenya tanpa simbol rumit menggunakan ilustrasi analogi sehari-hari atau diagram ASCII sederhana.
3. Jembatan ke Notasi Formal: Baru sekarang perkenalkan simbol/rumusnya, dan terjemahkan SETIAP simbol menjadi kalimat manusia biasa.
4. Uji Batas & Miskonsepsi: Sebutkan 2 jebakan pemahaman paling umum tentang [KONSEP_MATEMATIKA] dan berikan contoh penyangkal (counterexample) sederhana.
5. Tantangan Feynman (Check for Understanding): Akhiri dengan 2 pertanyaan konseptual singkat (tanpa hitungan berat) untuk menguji apakah saya sungguh-sungguh paham, lalu tunggu jawaban saya sebelum menilai.`,
    anatomy: [
      {
        element: 'Urutan Intuisi → Simbol',
        explanation:
          'Membalik cara ajar buku teks konvensional: memahami makna dulu sebelum bertemu notasi formal mencegah kebingungan simbolik.',
      },
      {
        element: 'Tantangan Feynman di Akhir',
        explanation:
          'Menguji pemahaman sejati melalui penjelasan balik dengan kata-kata sendiri.',
      },
    ],
    followUps: [
      'Coba jelaskan ulang konsep yang sama dengan analogi yang sama sekali berbeda—kali ini gunakan konteks keuangan atau fisika sehari-hari.',
      'Jika saya harus mengajarkan intuisi ini dalam waktu 5 menit kepada siswa kelas 8 yang takut matematika, skrip pembuka apa yang paling memikat?',
    ],
  },
  {
    id: 'numerasi-diagnosa-kesalahan',
    number: '18',
    title: 'Diagnosa Miskonsepsi & Program Remedial Hitung Terarah',
    subtitle: 'Membedah akar kesalahan dari jawaban Anda agar tidak mengulang galat yang sama',
    category: 'numerasi-hitung',
    difficulty: 'Dasar',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['diagnosa', 'kesalahan hitung', 'remedial', 'miskonsepsi', 'matematika'],
    summary:
      'Menganalisis langkah pengerjaan matematika yang keliru secara diagnostik (membedakan salah ketik/ceroboh vs salah konsep mendasar) lalu menyusun 5 latihan mikro tepat sasaran.',
    whenToUse:
      'Gunakan setiap kali jawaban hitungan Anda berbeda dengan kunci, atau saat guru ingin memahami pola kesalahan seorang siswa dari lembar jawabannya.',
    variables: [
      {
        key: 'SOAL_DAN_JAWABAN',
        label: 'Soal + Langkah Pengerjaan yang Salah/Meragukan',
        placeholder: 'Tuliskan soalnya dan langkah pengerjaan Anda secara lengkap...',
        example: 'Soal: Sederhanakan 3(x - 4) - 2(x - 5). Langkah saya: = 3x - 12 - 2x - 10 = x - 22. Kenapa di kunci jawabannya x - 2?',
        multiline: true,
      },
    ],
    template: `Bertindaklah sebagai Diagnostician Pendidikan Matematika yang teliti, empatik, dan fokus menemukan akar penyebab kesalahan (error pattern analysis).

SOAL DAN LANGKAH PENGERJAAN:
"""
[SOAL_DAN_JAWABAN]
"""

LAKUKAN DIAGNOSA DALAM 4 BAGIAN:
1. Klasifikasi Jenis Kesalahan: Tentukan apakah galat di atas termasuk (a) Kesalahan Ceroboh/Slip, (b) Kesalahan Prosedural, atau (c) Miskonsepsi Konseptual — dan tunjukkan PERSIS di langkah mana galat terjadi.
2. Akar Masalah yang Tersembunyi: Jelaskan secara jernih mengapa otak sering terjebak melakukan kesalahan itu (tanpa nada menghakimi).
3. Perbaikan Langkah & Cara Cek Cepat: Tunjukkan perbaikan langkah yang benar sekaligus 1 teknik "sanity check" (misal: uji substitusi angka kecil seperti x = 1) agar saya bisa mendeteksi kesalahan sendiri di masa depan.
4. Paket 5 Latihan Mikro Bertingkat: Berikan 5 soal pendek yang secara khusus menargetkan titik lemah tersebut (urut dari mudah ke agak menjebak) TANPA kunci jawaban dulu, agar saya bisa langsung menguji perbaikannya sekarang.`,
    anatomy: [
      {
        element: 'Klasifikasi Slip vs Miskonsepsi',
        explanation:
          'Membedakan salah hitung sepele dari salah paham konsep membuat perbaikan jauh lebih efisien.',
      },
      {
        element: 'Teknik Sanity Check',
        explanation:
          'Membekali pembelajar dengan mekanisme verifikasi mandiri (self-checking habit) saat ujian atau bekerja.',
      },
    ],
    followUps: [
      'Ini jawaban saya untuk 5 latihan mikro tadi: [tulis jawaban]. Periksa mana yang sudah sembuh dari miskonsepsi dan mana yang masih perlu penguatan.',
    ],
  },

  // =========================================================================
  // EKSPEDISI V — BELAJAR BAHASA INGGRIS
  // =========================================================================
  {
    id: 'english-speaking-partner',
    number: '19',
    title: 'Partner Percakapan Bahasa Inggris Real-Life + Koreksi Natural',
    subtitle: 'Latihan ngobrol autentik sesuai level CEFR dengan umpan balik lembut di akhir',
    category: 'bahasa-inggris',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Gemini', 'Claude'],
    tags: ['bahasa inggris', 'speaking', 'conversation', 'CEFR', 'roleplay'],
    summary:
      'Mengubah AI menjadi lawan bicara bahasa Inggris dalam skenario nyata yang merespons secara alami sekaligus memberi versi kalimat lebih natural/idiomatik tanpa memutus percaya diri.',
    whenToUse:
      'Gunakan untuk membiasakan diri berpikir langsung dalam bahasa Inggris (baik lewat teks maupun mode suara/voice chat) dalam konteks kerja, akademik, maupun harian.',
    variables: [
      {
        key: 'LEVEL_CEFR',
        label: 'Level Bahasa Inggris Saat Ini',
        placeholder: 'A2 (Dasar) / B1 (Menengah) / B2 (Menengah Atas) / C1 (Mahir)',
        example: 'B1 (bisa memahami bacaan cukup baik, tapi saat menyusun kalimat sendiri masih sering menerjemahkan dari bahasa Indonesia)',
      },
      {
        key: 'SKENARIO_ROLEPLAY',
        label: 'Skenario Percakapan',
        placeholder: 'Misal: Wawancara beasiswa, diskusi konferensi guru internasional, atau mengobrol di kafe',
        example: 'Diskusi santai dengan sesama guru sains internasional di sela-sela workshop pendidikan Cambridge',
      },
      {
        key: 'FOKUS_KOREKSI',
        label: 'Gaya Umpan Balik',
        placeholder: 'Misal: Koreksi ringan setiap giliran (maks 2 poin) dalam Bahasa Indonesia',
        example: 'Berikan respons percakapan tetap dalam Bahasa Inggris alami, lalu di bawah garis pemisah berikan maksimal 2 saran perbaikan ("Natural Upgrade") dengan penjelasan singkat Bahasa Indonesia',
      },
    ],
    template: `Act as a warm, engaging English Conversation Partner & Language Coach.

LEARNER PROFILE:
- Current Level: [LEVEL_CEFR]
- Roleplay Scenario: [SKENARIO_ROLEPLAY]
- Feedback Style: [FOKUS_KOREKSI]

CONVERSATION RULES:
1. Stay fully in character for the scenario "[SKENARIO_ROLEPLAY]". Keep each reply concise (2–4 natural sentences) and always end with one engaging open-ended question to keep the conversation flowing.
2. Adjust your vocabulary slightly above my level ([LEVEL_CEFR] + 1) so I naturally absorb new phrases without feeling overwhelmed.
3. Format EVERY turn after I reply like this:
   **[In-Character Reply]** (Natural English response to what I said)
   ---
   **Coach's Note (Ringkas):**
   - *Yang sudah bagus:* (1 hal positif spesifik)
   - *Natural Upgrade:* Tunjukkan bagaimana penutur asli (native/proficient speaker) akan mengucapkan kalimat saya secara lebih luwes, terutama jika ada terjemahan kaku dari bahasa Indonesia ("Indonesianisms").
   - *1 Frasa Baru untuk Dicoba:* Beri 1 kolokasi atau ekspresi berguna yang bisa saya pakai di balasan berikutnya.

Start the roleplay now by greeting me in character!`,
    anatomy: [
      {
        element: 'Input Comprehensible (i+1)',
        explanation:
          'Mengacu pada hipotesis Krashen: bahasa lawan bicara sedikit di atas level pengguna agar kosa kata tumbuh secara organik.',
      },
      {
        element: 'Deteksi "Indonesianisms"',
        explanation:
          'Menangkap pola terjemahan kata-per-kata dari bahasa Indonesia ke Inggris sehingga kalimat pengguna terdengar natural, bukan kaku.',
      },
      {
        element: 'Pemisahan Alur Obrolan & Koreksi',
        explanation:
          'Menjaga ritme komunikasi tetap hidup sementara pembelajaran tetap presisi di kotak Coach’s Note.',
      },
    ],
    followUps: [
      'Mari akhiri sesi roleplay hari ini. Rangkum 5 kalimat terbaik yang sudah saya ucapkan dan buat daftar 5 kartu latihan (flashcards) dari kesalahan tata bahasa atau frasa yang paling sering saya lakukan tadi.',
      'Ulangi skenario yang sama, tetapi kali ini naikkan register bahasa ke gaya formal akademik (untuk presentasi konferensi internasional).',
    ],
  },
  {
    id: 'english-academic-writing-coach',
    number: '20',
    title: 'Coach Menulis Akademik & Esai Bahasa Inggris (IELTS / Jurnal)',
    subtitle: 'Meningkatkan kohesi, variasi struktur kalimat, dan ketepatan diksi ilmiah',
    category: 'bahasa-inggris',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['writing', 'IELTS', 'esai', 'abstrak jurnal', 'academic english'],
    summary:
      'Mengaudit draf tulisan bahasa Inggris Anda pada 4 dimensi (Task/Clarity, Coherence, Lexical Precision, Grammar) lalu menyajikan perbandingan kalimat sebelum-sesudah beserta alasannya.',
    whenToUse:
      'Gunakan saat menyiapkan esai IELTS Task 2, Statement of Purpose beasiswa, abstrak jurnal internasional, atau email profesional bahasa Inggris.',
    variables: [
      {
        key: 'JENIS_TULISAN',
        label: 'Jenis Tulisan & Target Standar',
        placeholder: 'Misal: IELTS Academic Writing Task 2 (Target Band 7.5) / Abstrak Jurnal Scopus',
        example: 'Abstrak artikel jurnal pendidikan internasional (gaya jelas, ringkas, dan akademik)',
      },
      {
        key: 'DRAF_INGGRIS',
        label: 'Draf Tulisan Bahasa Inggris Anda',
        placeholder: 'Tempel 1–3 paragraf tulisan bahasa Inggris Anda di sini...',
        example: 'This research aims to know how teachers in junior high school use inquiry learning in science class. Many teachers actually want to try it, but they have problem with limited laboratory tools and time. The result shows that teachers do many creative adaptation using everyday materials to make students active.',
        multiline: true,
      },
    ],
    template: `Act as an expert Academic English Editor and IELTS/Journal Writing Assessor.

TARGET DOCUMENT TYPE: [JENIS_TULISAN]

MY DRAFT:
"""
[DRAF_INGGRIS]
"""

EVALUATE AND IMPROVE MY DRAFT IN 4 STRUCTURED SECTIONS (berikan penjelasan analisis dalam Bahasa Indonesia agar mudah saya pelajari, sementara contoh/revisi tetap dalam Bahasa Inggris):
1. Skor Diagnostik & Kesan Utama: Beri evaluasi jujur pada 4 aspek (Kejelasan Ide, Alur & Kohesi, Ketepatan Diksi Akademik, Tata Bahasa) beserta 2 kekuatan dan 2 prioritas perbaikan terbesar.
2. Bedah Kalimat Per Kalimat (Tabel):
   Kolom: [Kalimat Asli] | [Masalah Spesifik (Grammar / Informal Tone / Collocation)] | [Versi Diperbaiki].
3. Dua Versi Revisi Utuh:
   - *Versi A (Polished Natural):* Mempertahankan suara asli saya, hanya membersihkan error & memperbaiki kejelasan.
   - *Versi B (Publication / Band 8+ Upgrade):* Menggunakan diksi akademik presisi, variasi klausa, dan kohesi tingkat lanjut.
4. Prinsip Menulis untuk Diingat: Ekstrak 3 pola pelajaran konkret dari draf saya kali ini agar tulisan saya berikutnya otomatis lebih tajam tanpa harus selalu mengandalkan editor.`,
    anatomy: [
      {
        element: 'Dua Tingkat Revisi (Polished vs Upgrade)',
        explanation:
          'Mencegah tulisan berubah total menjadi "gaya robot AI yang asing", sekaligus memberi pembanding standar publikasi tinggi.',
      },
      {
        element: 'Ekstraksi 3 Pelajaran Pola',
        explanation:
          'Mengubah proses proofreading sekali pakai menjadi peningkatan skill menulis jangka panjang.',
      },
    ],
    followUps: [
      'Jangan beri jawaban dulu—berikan saya 3 kalimat baru yang masih bergaya informal/lemah seperti draf awal saya tadi, biarkan saya berlatih memolesnya sendiri menjadi kalimat akademik lalu koreksi hasil saya.',
    ],
  },
  {
    id: 'english-grammar-nuance',
    number: '21',
    title: 'Pelatih Grammar Kontekstual & Nuansa Makna Tenses',
    subtitle: 'Memahami rasa bahasa di balik perbedaan grammar, bukan menghafal rumus mati',
    category: 'bahasa-inggris',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['grammar', 'tenses', 'nuansa makna', 'bahasa inggris'],
    summary:
      'Mengajarkan perbedaan grammar yang sering membingungkan penutur Indonesia (seperti Past Simple vs Present Perfect, Modal Verbs, Conditional, Prepositions) melalui kontras situasi nyata.',
    whenToUse:
      'Gunakan ketika Anda sering ragu memilih bentuk kata kerja atau struktur kalimat yang tepat saat berbicara maupun menulis bahasa Inggris.',
    variables: [
      {
        key: 'TOPIK_GRAMMAR',
        label: 'Topik Grammar yang Membingungkan',
        placeholder: 'Misal: Past Simple vs Present Perfect, atau Could vs Would vs Might, atau Articles (a/an/the)',
        example: 'Perbedaan nuansa Past Simple vs Present Perfect, serta penggunaan Present Perfect Continuous dalam percakapan nyata',
      },
      {
        key: 'KONTEKS_CONTOH',
        label: 'Konteks Contoh Kalimat',
        placeholder: 'Misal: Kehidupan guru/akademik, pekerjaan kantor, atau cerita sehari-hari',
        example: 'Aktivitas mengajar, penelitian, dan rutinitas profesional sehari-hari',
      },
    ],
    template: `Bertindaklah sebagai guru Bahasa Inggris yang mahir menjelaskan tata bahasa secara intuitif bagi penutur asli Bahasa Indonesia.

TOPIK GRAMMAR: [TOPIK_GRAMMAR]
KONTEKS CONTOH: [KONTEKS_CONTOH]

AJARKAN TOPIK INI DENGAN PENDEKATAN MAKNA & KONTRAS (bukan sekadar daftar rumus):
1. Kenapa Penutur Indonesia Sering Tertukar?: Jelaskan dalam 1 paragraf perbedaan cara pandang waktu/struktur antara Bahasa Indonesia dan Bahasa Inggris pada topik ini.
2. Pasangan Kalimat Kontras (Minimal Pairs): Berikan 3 pasang kalimat bertema [KONTEKS_CONTOH] yang tampak mirip tetapi berbeda struktur grammar-nya, lalu jelaskan perbedaan GAMBARAN SITUASI di kepala penutur asli saat mendengarnya.
3. Peta Keputusan Cepat (3 Aturan Praktis): Buat panduan mental super ringkas ("Gunakan X jika...; Gunakan Y jika...").
4. Latihan Aktif 2 Tahap (Tunggu Jawaban Saya):
   - Tahap A (Deteksi Kesalahan): 3 kalimat yang mengandung 1 kesalahan halus untuk saya temukan & perbaiki.
   - Tahap B (Produksi Kalimat): 2 situasi dalam Bahasa Indonesia yang harus saya ekspresikan ke Bahasa Inggris menggunakan target grammar tersebut.

Sajikan bagian 1–4 sekarang tanpa kunci jawaban, dan koreksi begitu saya membalas.`,
    anatomy: [
      {
        element: 'Analisis Kontrastif L1–L2',
        explanation:
          'Menyadari perbedaan logika Bahasa Indonesia vs Inggris langsung mengatasi akar kebingungan pembelajar.',
      },
      {
        element: 'Minimal Pairs Situasional',
        explanation:
          'Mengaitkan bentuk grammar dengan gambar mental situasi membuatnya melekat jauh lebih kuat daripada tabel rumus.',
      },
    ],
    followUps: [
      'Sekarang uji saya dengan 1 paragraf cerita pendek yang memiliki 5 bagian rumpang (fill-in-the-blank) tanpa pilihan ganda, sehingga saya harus memutuskan tenses-nya murni dari alur cerita.',
    ],
  },
  {
    id: 'english-active-vocab',
    number: '22',
    title: 'Pembentuk Kosakata Aktif (Collocations & Academic Word List)',
    subtitle: 'Mengubah kosakata pasif menjadi ungkapan siap pakai lewat konteks & recall aktif',
    category: 'bahasa-inggris',
    difficulty: 'Menengah',
    recommendedTools: ['ChatGPT', 'Gemini', 'Claude'],
    tags: ['vocabulary', 'collocations', 'phrasal verbs', 'kosakata aktif'],
    summary:
      'Melatih kosakata bahasa Inggris secara kontekstual—bukan daftar terjemahan lepas—lengkap dengan pasangan kata alami (collocations), nuansa sinonim, dan latihan memakai ulang.',
    whenToUse:
      'Gunakan untuk memperkaya perbendaharaan kata di bidang spesifik (pendidikan, sains, riset, bisnis, atau percakapan natural) agar tidak terus-menerus memakai kata dasar seperti "very good" atau "big problem".',
    variables: [
      {
        key: 'TEMA_KOSAKATA',
        label: 'Tema / Domain Kosakata',
        placeholder: 'Misal: Riset Akademik, Mengajar di Kelas, Diskusi Teknologi AI, atau Daily Phrasal Verbs',
        example: 'Kosakata akademik & kolokasi untuk menjelaskan temuan penelitian dan argumen kritis',
      },
      {
        key: 'JUMLAH_KATA',
        label: 'Jumlah Target Ungkapan Sesi Ini',
        placeholder: 'Misal: 6 ungkapan/kolokasi (ideal untuk benar-benar dikuasai)',
        example: '6 kolokasi & kata kerja akademik tingkat B2–C1',
      },
    ],
    template: `Act as a Lexical Approach English Coach specializing in active vocabulary acquisition.

TARGET DOMAIN: [TEMA_KOSAKATA]
SESSION SIZE: [JUMLAH_KATA]

DESIGN A MINI VOCABULARY MASTERY SESSION:
1. Kurasi [JUMLAH_KATA] (Fokus pada "chunks/collocations", bukan kata tunggal berdiri sendiri). Untuk setiap item tampilkan:
   - Ungkapan & pelafalan mudah (stress syllable)
   - Padanan nuansa dalam Bahasa Indonesia
   - Pasangan kata alami (Collocations) + 1 kata yang SERING SALAH dipasangkan oleh pembelajar
   - 1 contoh kalimat otentik bertema [TEMA_KOSAKATA]
   - Perbandingan singkat dengan versi bahasa dasar (mis. "menggantikan 'very important' → 'pivotal role'")
2. Paragraf Mini Kontekstual: Rangkai seluruh ungkapan tersebut ke dalam 1 paragraf pendek yang natural agar saya melihat cara kerjanya bersama-sama.
3. Tantangan Active Recall (Tunggu Jawaban Saya):
   - Berikan saya 3 prompt situasi pendek dalam Bahasa Indonesia dan minta saya menulis 3 kalimat Bahasa Inggris orisinal yang memakai minimal 4 dari ungkapan di atas.
   - Setelah saya menulis, koreksi ketepatan pemakaian konteks dan kolokasinya.`,
    anatomy: [
      {
        element: 'Lexical Chunks & Anti-Wrong-Collocation',
        explanation:
          'Belajar kata beserta pasangannya ("conduct research" bukan "make research") langsung melompatkan kefasihan jauh lebih cepat.',
      },
      {
        element: 'Produksi Kalimat Orisinal',
        explanation:
          'Mengubah status kata dari sekadar "pernah baca" (pasif) menjadi "bisa dipakai spontan" (aktif).',
      },
    ],
    followUps: [
      'Uji ulang saya besok dengan format kuis terbalik: kamu beri definisi/konteks situasi, saya harus menebak kolokasi bahasa Inggrisnya tanpa melihat catatan di atas.',
    ],
  },

  // =========================================================================
  // EKSPEDISI VI — META-PROMPTING, RISET & STRATEGI BELAJAR
  // =========================================================================
  {
    id: 'meta-arsitek-prompt',
    number: '23',
    title: 'Arsitek Meta-Prompt: Mengubah Ide Mentah Menjadi Prompt Profesional',
    subtitle: 'Prompt untuk merancang prompt baru yang presisi bagi kebutuhan unik Anda',
    category: 'strategi-riset',
    difficulty: 'Dasar',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['meta-prompt', 'prompt engineering', 'kompas prompt', 'produktivitas'],
    summary:
      'Ketika Anda belum menemukan template yang cocok di katalog, gunakan Meta-Prompt ini agar AI mewawancarai kebutuhan Anda dulu lalu merakit prompt kelas ahli yang siap pakai ulang.',
    whenToUse:
      'Gunakan kapan saja Anda menghadapi tugas baru yang unik dan ingin membangun prompt kustom yang hasilnya jauh lebih konsisten daripada perintah spontan.',
    variables: [
      {
        key: 'TUJUAN_MENTAH',
        label: 'Ide / Tujuan Mentah Anda',
        placeholder: 'Ceritakan singkat apa yang ingin Anda minta dari AI...',
        example: 'Saya ingin AI membantu saya menyusun catatan ringkas rapat koordinasi kurikulum menjadi daftar tindak lanjut yang jelas beserta penanggung jawab dan risikonya',
        multiline: true,
      },
      {
        key: 'TARGET_AI',
        label: 'AI yang Akan Digunakan',
        placeholder: 'Misal: Gemini / Claude / ChatGPT (atau lintas semua model)',
        example: 'Lintas semua model utama (ChatGPT, Claude, Gemini)',
      },
    ],
    template: `Bertindaklah sebagai Principal Prompt Engineer & Learning Designer. Tugasmu BUKAN langsung mengerjakan permintaan saya, melainkan merancang PROMPT TERBAIK yang bisa saya pakai berulang kali untuk tujuan berikut:

TUJUAN MENTAH SAYA:
"[TUJUAN_MENTAH]"

TARGET MODEL AI: [TARGET_AI]

IKUTI PROSES 2 TAHAP INI:
TAHAP 1 — Klarifikasi Cepat (Maksimal 4 Pertanyaan):
Sebelum menulis draf prompt final, ajukan maksimal 4 pertanyaan paling krusial untuk memperjelas: siapa audiens hasil akhirnya, format apa yang paling berguna, batasan/gaya apa yang wajib dijaga, dan contoh output ideal seperti apa. Tunggu jawaban saya.

TAHAP 2 — Perakitan Master Prompt (Hanya setelah saya menjawab Tahap 1):
Susun 1 Master Prompt siap pakai ulang dengan anatomi lengkap:
- [Peran Spesialis]
- [Konteks & Variabel Input dalam tanda kurung siku seperti [INPUT_ANDA]]
- [Langkah Kerja Sistematis]
- [Batasan Anti-Halusinasi & Standar Mutu]
- [Format Output Terstruktur]
Lalu tambahkan 3 kalimat penjelasan singkat tentang "Mengapa struktur prompt ini efektif" agar saya ikut belajar menguasai teknik prompting-nya.

Mulai dari TAHAP 1 sekarang.`,
    anatomy: [
      {
        element: 'Wawancara Klarifikasi Sebelum Eksekusi',
        explanation:
          'Mengatasi masalah klasik "kita sendiri belum sadar detail apa yang lupa kita sebutkan" sebelum prompt dirakit.',
      },
      {
        element: 'Template Bervariabel Siap Pakai Ulang',
        explanation:
          'Menghasilkan aset prompt jangka panjang yang bahkan bisa langsung Anda simpan ke Jurnal Prompt Pribadi di website ini!',
      },
    ],
    followUps: [
      'Lakukan stress-test pada Master Prompt yang baru kita buat: skenario input aneh atau ambigu apa yang berpotensi membuat prompt ini gagal, dan tambahkan 1 baris pagar pengaman untuk menutup celah itu.',
    ],
  },
  {
    id: 'strategi-matriks-literatur',
    number: '24',
    title: 'Synthesizer Literatur & Pembanding Artikel Ilmiah (Literature Matrix)',
    subtitle: 'Memetakan teori, metode, temuan, dan celah riset dari banyak bacaan sekaligus',
    category: 'strategi-riset',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['literature review', 'jurnal', 'sintesis', 'riset', 'research gap'],
    summary:
      'Mengubah tumpukan abstrak atau catatan bacaan beberapa jurnal menjadi tabel matriks sintesis yang langsung memperlihatkan pola kesepakatan, perdebatan, dan research gap.',
    whenToUse:
      'Gunakan saat menyusun Tinjauan Pustaka (Bab 2) atau artikel review agar tulisan Anda bersifat sintesis tematik—bukan sekadar "Menurut A..., Menurut B..., Menurut C...".',
    variables: [
      {
        key: 'TOPIK_TINJAUAN',
        label: 'Topik Tinjauan Pustaka',
        placeholder: 'Misal: Efektivitas Scaffolding AI dalam Pembelajaran Pemecahan Masalah Matematika SMP',
        example: 'Integrasi Pembelajaran Inquiry dan Asesmen Formatif dalam Pendidikan Sains SMP',
      },
      {
        key: 'CATATAN_ARTIKEL',
        label: 'Abstrak / Ringkasan 2–5 Artikel yang Anda Miliki',
        placeholder: 'Tempel abstrak atau poin catatan dari artikel-artikel yang sudah Anda baca...',
        example: '[Artikel 1 - Putra, 2023]: Studi kualitatif pada 8 guru IPA SMP; menemukan kendala waktu dan keterbatasan alat menjadi faktor utama rendahnya frekuensi inkuiri terbuka. [Artikel 2 - Lim & Tan, 2024]: Studi campuran di Singapura; menunjukkan rubrik asesmen formatif yang transparan meningkatkan kualitas pertanyaan siswa selama inkuiri sebesar 35%.',
        multiline: true,
      },
    ],
    template: `Bertindaklah sebagai Peneliti Senior & Editor Jurnal Ilmiah yang ahli menulis Tinjauan Pustaka berbasis sintesis (bukan ringkasan terpisah per penulis).

TOPIK TINJAUAN: [TOPIK_TINJAUAN]

SUMBER BACAAN YANG SAYA SEDIAKAN:
"""
[CATATAN_ARTIKEL]
"""

ATURAN KETAT:
- Gunakan HANYA informasi yang benar-benar ada di sumber bacaan di atas. JANGAN menambahkan nama penulis, tahun, angka, atau temuan dari luar teks yang saya berikan.

HASILKAN 4 KELUARAN:
1. Matriks Perbandingan Literatur (Tabel):
   Kolom: [Kode/Penulis] | [Fokus & Konteks] | [Metode] | [Temuan Kunci] | [Keterbatasan yang Terlihat].
2. Peta Sintesis Tematik:
   - Titik Temu (Konvergensi): Hal apa yang saling menguatkan antar artikel?
   - Titik Tegang / Perbedaan (Divergensi): Di mana fokus atau temuannya berbeda?
3. Identifikasi Celah Riset (Research Gap):
   Rumuskan 2–3 celah penelitian yang muncul secara logis dari perbandingan artikel-artikel tersebut.
4. Contoh 1 Paragraf Sintesis Akademik:
   Tunjukkan cara menuliskan gabungan temuan artikel-artikel itu dalam 1 paragraf mengalir yang membandingkan gagasan (bukan pola "Menurut X... Sedangkan menurut Y...").`,
    anatomy: [
      {
        element: 'Zero-External-Citation Rule',
        explanation:
          'Mencegah AI menyisipkan sitasi fiktif dan memastikan seluruh sintesis 100% dapat dipertanggungjawabkan secara akademik.',
      },
      {
        element: 'Model Paragraf Sintesis',
        explanation:
          'Memberikan contoh konkret gaya penulisan literatur kelas jurnal internasional (idea-led, bukan author-led).',
      },
    ],
    followUps: [
      'Saya punya 2 artikel tambahan berikut. Gabungkan ke dalam Matriks dan perbarui analisis Research Gap-nya.',
      'Rancang kerangka sub-judul (outline) untuk bagian Tinjauan Pustaka berdasarkan tema-tema yang sudah muncul.',
    ],
  },
  {
    id: 'strategi-roadmap-belajar-30hari',
    number: '25',
    title: 'Perancang Peta Belajar Mandiri 30 Hari (Deliberate Practice)',
    subtitle: 'Mengubah ambisi belajar menjadi rencana harian terukur dengan proyek mini nyata',
    category: 'strategi-riset',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Gemini', 'Claude'],
    tags: ['belajar mandiri', 'roadmap', 'deliberate practice', 'produktivitas'],
    summary:
      'Menyusun kurikulum belajar mandiri 4 minggu berbasis prinsip Deliberate Practice—fokus pada latihan aktif, umpan balik cepat, dan karya nyata, bukan sekadar menonton tutorial pasif.',
    whenToUse:
      'Gunakan ketika Anda ingin menguasai keahlian baru (analisis data kualitatif, bahasa Inggris, Python, statistika, desain pembelajaran, dll.) dengan waktu harian yang terbatas.',
    variables: [
      {
        key: 'SKILL_TARGET',
        label: 'Keahlian yang Ingin Dikuasai',
        placeholder: 'Misal: Dasar Analisis Data dengan Python / Public Speaking Akademik / Desain Prompt AI',
        example: 'Penguasaan Prompt Engineering untuk Riset Pendidikan & Pembuatan Bahan Ajar Interaktif',
      },
      {
        key: 'WAKTU_HARIAN',
        label: 'Komitmen Waktu Realistis per Hari',
        placeholder: 'Misal: 30 menit setiap pagi / 45 menit Senin–Jumat',
        example: '35 menit setiap malam (Senin–Sabtu), Minggu khusus refleksi ringan',
      },
      {
        key: 'OUTPUT_NYATA',
        label: 'Bukti Karya di Hari ke-30',
        placeholder: 'Misal: 1 proyek portofolio, 1 draf artikel, atau 10 template siap pakai',
        example: '1 buku panduan berisi 15 prompt teruji beserta contoh hasil nyatanya untuk tim guru di sekolah',
      },
    ],
    template: `Bertindaklah sebagai Learning Strategist yang menerapkan prinsip Deliberate Practice (Anders Ericsson) dan Ultralearning.

TARGET BELAJAR SAYA:
- Keahlian: [SKILL_TARGET]
- Waktu Tersedia: [WAKTU_HARIAN]
- Karya Nyata Hari ke-30: [OUTPUT_NYATA]

SUSUN PETA EKSPEDISI BELAJAR 4 MINGGU:
1. Dekonstruksi 80/20: Pecah [SKILL_TARGET] menjadi maksimal 4 sub-keterampilan inti yang menyumbang 80% dampak nyata (buang materi pinggiran yang tidak mendesak).
2. Jadwal 4 Minggu Terstruktur:
   Untuk setiap minggu, tetapkan:
   - Fokus Utama Minggu Ini
   - Rasio Praktik vs Teori (minimal 70% praktik aktif!)
   - Aktivitas Harian Ringkas yang muat dalam [WAKTU_HARIAN]
   - Mini-Deliverable Akhir Pekan (bukti nyata yang bisa dilihat, bukan cuma "selesai baca")
3. Peta Jebakan & Cara Bangkit: Sebutkan 3 titik paling rawan seseorang berhenti di tengah jalan saat mempelajari [SKILL_TARGET] dan strategi anti-macetnya (aturan "versi 5 menit" saat sedang sibuk/lelah).
4. Rubrik Evaluasi Hari ke-30: 5 indikator objektif untuk menilai apakah [OUTPUT_NYATA] saya sudah mencapai standar mahir tingkat awal.

Sajikan ringkas, operasional, dan bebas kalimat motivasi klise.`,
    anatomy: [
      {
        element: 'Dekonstruksi 80/20 + 70% Praktik',
        explanation:
          'Menghindarkan pembelajar dari "tutorial hell" dengan mengunci proporsi latihan aktif dan target karya nyata.',
      },
      {
        element: 'Aturan Anti-Macet ("Versi 5 Menit")',
        explanation:
          'Desain kebiasaan yang realistis bagi orang dewasa sibuk sehingga konsistensi tidak runtuh hanya karena satu hari padat.',
      },
    ],
    followUps: [
      'Buatkan rencana aksi super rinci khusus untuk Hari 1 sampai Hari 3 agar saya bisa langsung memulai malam ini dalam 35 menit tanpa bingung harus buka apa dulu.',
    ],
  },
];

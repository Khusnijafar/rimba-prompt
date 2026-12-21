import type { PromptEntry } from '../types/prompt';

export const PROMPTS_PART_3: PromptEntry[] = [
  // =========================================================================
  // EKSPEDISI VII — PERTANYAAN FILOSOFIS PENDIDIKAN FISIKA (S1, S2 & S3)
  // =========================================================================
  {
    id: 'filsafat-fisika-s1-nos',
    number: '26',
    title: 'Diskursus Filosofis Hakikat Sains (NoS) & Epistemologi Fisika — S1',
    subtitle: 'Menggugat pertanyaan dasar tentang hukum alam, model fisis, dan realitas bagi mahasiswa S1',
    category: 'filsafat-pend-fisika',
    difficulty: 'Dasar',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['filsafat fisika', 'S1', 'pendidikan fisika', 'nature of science', 'epistemologi'],
    summary:
      'Menghasilkan daftar pertanyaan filosofis pemantik diskusi kelas & refleksi akademik untuk mahasiswa S1 Pendidikan Fisika agar memahami fisika bukan sekadar kumpulan rumus, melainkan cara manusia membaca semesta.',
    whenToUse:
      'Gunakan untuk kuliah pengantar pendidikan fisika, mata kuliah Filsafat Ilmu S1, diskusi HIMA/komunitas, atau esai reflektif calon guru fisika tentang Nature of Science (NoS).',
    variables: [
      {
        key: 'TOPIK_FISIKA_S1',
        label: 'Topik / Cabang Fisika yang Dikaji',
        placeholder: 'Misal: Mekanika Newton, Listrik-Magnet, Termodinamika, atau Fisika Modern dasar',
        example: 'Mekanika Newton (Gaya, Inersia, Ruang-Waktu) dan Model Atom dalam Fisika Sekolah',
      },
      {
        key: 'FORMAT_DISKUSI',
        label: 'Format Kegiatan / Luaran',
        placeholder: 'Misal: 8 pertanyaan diskusi kelompok + panduan dialog dosen, atau esai reflektif 1.000 kata',
        example: '8 pertanyaan filosofis berjenjang untuk diskusi kelas S1 lengkap dengan sudut pandang tandingan dan implikasinya saat mengajar di SMP/SMA',
      },
    ],
    template: `Bertindaklah sebagai Dosen Filsafat Sains dan Pendidikan Fisika yang piawai menjembatani kedalaman filsafat ilmu dengan realitas calon guru fisika jenjang S1.

TOPIK FISIKA KAJIAN: [TOPIK_FISIKA_S1]
FORMAT YANG DIBUTUHKAN: [FORMAT_DISKUSI]

RANCANG KUMPULAN PERTANYAAN FILOSOFIS LEVEL S1 PENDIDIKAN FISIKA:
1. Pertanyaan Ontologis (Apa yang Sungguh Ada?):
   Susun 3 pertanyaan tajam mengenai status realitas entitas fisika pada [TOPIK_FISIKA_S1] (misalnya: apakah "garis medan", "gaya fiktif", atau "model atom Bohr" sungguh eksis secara fisik atau sekadar alat bantu berpikir manusia?).
2. Pertanyaan Epistemologis & Nature of Science (Bagaimana Kita Tahu?):
   Susun 3 pertanyaan tentang sifat tentatif hukum fisika, batas pengamatan eksperimen, peran sejarah "teori yang keliru" (seperti eter atau kalorik), serta pembedaan antara fakta observasi, hukum (law), dan teori (theory).
3. Pertanyaan Aksiologis & Identitas Calon Guru:
   Susun 2 pertanyaan reflektif tentang mengapa manusia perlu mempelajari [TOPIK_FISIKA_S1] meski tidak semua siswa akan menjadi fisikawan, serta bahaya filosofis ketika fisika diajarkan seolah-olah dogmatis dan bebas keraguan.
4. Panduan Bedah untuk Setiap Pertanyaan:
   Di bawah setiap pertanyaan, tuliskan secara ringkas:
   - *Akar Ketegangan Filosofis* (mis. Realisme vs Instrumentalisme)
   - *Jawaban Naif yang Sering Muncul* dari mahasiswa awal
   - *Pertanyaan Probing Lanjutan* untuk menggali pemikiran lebih dalam
   - *Dampak Pedagogis* bagi cara mereka kelak mengajar siswa di sekolah.

Gunakan bahasa Indonesia yang bernas, memancing rasa ingin tahu, dan mudah dicerna mahasiswa S1 tanpa kehilangan bobot filsafatinya.`,
    anatomy: [
      {
        element: 'Triad Ontologi–Epistemologi–Aksiologi',
        explanation:
          'Memastikan pertanyaan tidak berhenti di "apa artinya", melainkan menyentuh status realitas objek fisika, sumber pengetahuan, dan nilai pendidikan.',
      },
      {
        element: 'Jembatan Filsafat ke Pedagogi Kelas',
        explanation:
          'Menghubungkan debat realisme vs instrumentalisme langsung dengan miskonsepsi yang sering diturunkan guru kepada siswa SMA.',
      },
    ],
    followUps: [
      'Pilih 1 pertanyaan paling provokatif dari daftar di atas, lalu adakan simulasi dialog Sokratik dengan saya seolah saya adalah mahasiswa S1 yang masih berpandangan positivistik kaku.',
      'Susun rubrik penilaian esai reflektif filosofis untuk mahasiswa S1 agar saya bisa membedakan tulisan yang sekadar mengutip definisi vs tulisan yang menunjukkan perenungan epistemologis autentik.',
    ],
  },
  {
    id: 'filsafat-fisika-s2-pedagogi',
    number: '27',
    title: 'Dialektika Filsafat Pedagogi, Representasi & Miskonsepsi Fisika — S2',
    subtitle: 'Membedah paradigma konstruktivisme, bahasa matematika, dan keadilan epistemik untuk Magister',
    category: 'filsafat-pend-fisika',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['filsafat fisika', 'S2', 'magister', 'konstruktivisme', 'miskonsepsi', 'pedagogi'],
    summary:
      'Menghasilkan pertanyaan-pertanyaan dialektis tingkat Magister (S2) Pendidikan Fisika yang mengkritisi teori belajar, perubahan konseptual, matema-sentrisme, dan ketegangan antara kurikulum dan hakikat inkuiri.',
    whenToUse:
      'Gunakan untuk seminar pascasarjana S2, bahan refleksi mata kuliah Landasan Filosofis Pendidikan MIPA, atau memperdalam kerangka berpikir Bab 1–2 tesis S2 Pendidikan Fisika.',
    variables: [
      {
        key: 'ISU_PEDAGOGI_S2',
        label: 'Isu / Tema Kajian S2 Pendidikan Fisika',
        placeholder: 'Misal: Perubahan konseptual (conceptual change), integrasi AI/simulasi PhET, atau ketergantungan rumus',
        example: 'Dominasi manipulasi matematis dibanding penalaran fisis kualitatif serta ketahanan miskonsepsi Aristoteles pada siswa',
        multiline: true,
      },
      {
        key: 'KONTEKS_KULIAH',
        label: 'Konteks Penggunaan',
        placeholder: 'Misal: Seminar kelas S2, tugas critical review jurnal, atau persiapan proposal tesis',
        example: 'Forum seminar kritis pascasarjana S2 Pendidikan Fisika & pengayaan latar belakang tesis',
      },
    ],
    template: `Bertindaklah sebagai Guru Besar Pendidikan Fisika dan Filsuf Pendidikan Sains yang menguasai literatur filsafat pedagogi, sejarah epistemologi fisika, dan riset Physics Education Research (PER).

ISU KAJIAN S2: [ISU_PEDAGOGI_S2]
KONTEKS PENGGUNAAN: [KONTEKS_KULIAH]

SUSUN PAKET PERTANYAAN FILOSOFIS LEVEL MAGISTER (S2) DALAM 4 POROS DIALEKTIS:
1. Poros Psiko-Epistemologis (Bagaimana Pikiran Berubah?):
   Buat 3 pertanyaan kritis yang mempertanyakan asumsi "miskonsepsi harus dihapus" vs pandangan "knowledge-in-pieces / phenomenological primitives (diSessa)" — apakah pemahaman intuitif siswa adalah "kesalahan" atau justru "sumber daya kognitif"?
2. Poros Bahasa & Representasi (Matematika: Alat atau Realitas?):
   Buat 2 pertanyaan filosofis mengenai peran persamaan matematis dalam fisika: kapan matematisasi memperjelas alam, dan kapan ia justru mengaburkan intuisi fisis (plug-and-chug)?
3. Poros Pedagogi & Otoritas Epistemik di Kelas:
   Buat 3 pertanyaan mengenai paradoks inkuiri di kelas fisika: bagaimana guru membiarkan siswa "menemukan sendiri" hukum alam yang dulunya butuh ratusan tahun bagi para jenius untuk merumuskannya, tanpa terjebak pada inkuiri semu (pseudo-inquiry)?
4. Poros Sosiokultural & Relevansi Kurikulum:
   Buat 2 pertanyaan tentang keadilan epistemik, budaya lokal vs universalisme fisika Barat, dan dampak simulasi virtual/AI terhadap pengalaman empiris langsung siswa.

UNTUK SETIAP POROS, SERTAKAN:
- Dua kubu argumen filosofis yang berseberangan (Tesis vs Antitesis) agar memicu debat pascasarjana yang tajam.
- Satu arahan riset empiris bagaimana pertanyaan filosofis tersebut dapat diturunkan menjadi kajian tesis S2.

Hindari jargon kosong dan jangan mengarang referensi atau judul artikel fiktif.`,
    anatomy: [
      {
        element: 'Struktur Dialektis (Tesis vs Antitesis)',
        explanation:
          'Level S2 menuntut mahasiswa keluar dari jawaban tunggal benar-salah menuju pemetaan ketegangan antar mazhab teoretis.',
      },
      {
        element: 'Koneksi PER (Physics Education Research)',
        explanation:
          'Menghubungkan refleksi filsafat dengan konsep inti riset pendidikan fisika (seperti p-prims vs miskonsepsi dan pseudo-inquiry).',
      },
    ],
    followUps: [
      'Ambil 1 pertanyaan dari Poros 3 (Paradoks Inkuiri) dan bantu saya menyusun kerangka esai kritis 2.000 kata bergaya jurnal Science & Education.',
      'Debatlah dengan saya tentang posisi "Konstruktivisme Radikal vs Realisme Kritis" dalam pengajaran fisika—kamu ambil kubu yang berlawanan dengan argumen saya.',
    ],
  },
  {
    id: 'filsafat-fisika-s3-doktoral',
    number: '28',
    title: 'Seminar Filsafat Ilmu Tingkat Doktoral & Paradigma Disertasi — S3',
    subtitle: 'Menguji fondasi ontologis, program riset Lakatos/Kuhn, dan kebaruan teoretis S3',
    category: 'filsafat-pend-fisika',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['filsafat fisika', 'S3', 'doktoral', 'disertasi', 'paradigma', 'Kuhn', 'Lakatos', 'Bhaskar'],
    summary:
      'Dirancang khusus bagi kandidat doktor (S3) Pendidikan Fisika untuk mengajukan pertanyaan-pertanyaan filosofis tingkat lanjut yang menguji konsistensi paradigma, batas metodologi, dan kontribusi epistemik orisinal disertasi.',
    whenToUse:
      'Gunakan untuk persiapan ujian kualifikasi doktoral (comprehensive exam), kolokium filsafat ilmu S3, atau mengaudit ketajaman fondasi paradigmatik disertasi Pendidikan Fisika.',
    variables: [
      {
        key: 'FOKUS_DISERTASI_S3',
        label: 'Fokus / Tema Disertasi S3 Pendidikan Fisika',
        placeholder: 'Misal: Pengembangan model epistemik penalaran kuantum / agensi ilmiah guru fisika dalam era AI',
        example: 'Rekonstruksi kerangka pedagogi penalaran fisika berbasis pemodelan ilmiah dan agensi epistemik di era kecerdasan buatan',
        multiline: true,
      },
      {
        key: 'TRADISI_FILSAFAT',
        label: 'Tradisi Filsafat Ilmu yang Ingin Didialogkan',
        placeholder: 'Misal: Kuhn, Popper, Lakatos, Realisme Kritis Bhaskar, Pragmatisme Dewey, atau Fenomenologi',
        example: 'Realisme Kritis (Bhaskar), Program Riset Ilmiah (Lakatos), dan Pragmatisme Pendidikan (Dewey)',
      },
    ],
    template: `Bertindaklah sebagai Promotor Senior & Filsuf Ilmu Pengetahuan yang membimbing kandidat doktor (S3) Pendidikan Fisika pada tahap ujian kualifikasi dan perumusan kebaruan disertasi.

FOKUS KAJIAN S3: [FOKUS_DISERTASI_S3]
TRADISI FILSAFAT RUJUKAN: [TRADISI_FILSAFAT]

RUMUSKAN 10 PERTANYAAN FILOSOFIS LEVEL DOKTORAL (S3) YANG MENANTANG BATAS DISIPLIN:
1. Audit Fondasi Paradigmatik (3 Pertanyaan):
   Pertanyaan tajam yang menguji apakah asumsi ontologis dan epistemologis di balik [FOKUS_DISERTASI_S3] konsisten secara internal—atau justru menyimpan kontradiksi tersembunyi antara paradigma fisika (yang sering realis-eksak) dan paradigma pendidikan (yang sosial-interpretatif).
2. Evaluasi Kemajuan Program Riset (3 Pertanyaan):
   Menggunakan lensa [TRADISI_FILSAFAT], ajukan pertanyaan tentang apa yang menjadi "hard core" dan "protective belt" dalam riset pendidikan fisika kontemporer, serta apakah pendekatan yang ada bersifat progresif atau mulai degeneratif.
3. Kritik Metodologi & Reduksionisme (2 Pertanyaan):
   Pertanyaan tentang batas kuantifikasi pemahaman manusia (misalnya: apakah skor tes konsep benar-benar mengukur "pemahaman fisika", atau hanya mengukur kecocokan pola jawaban?).
4. Kontribusi Orisinal & Masa Depan Disiplin (2 Pertanyaan):
   Pertanyaan visioner tentang bagaimana [FOKUS_DISERTASI_S3] dapat menggeser cara komunitas akademik memandang hakikat belajar fisika dalam 20 tahun ke depan (termasuk di hadapan AI & simulasi komputasional).

SETELAH 10 PERTANYAAN TERSEBUT:
- Berikan "Peta Pertanyaan Ujian Kualifikasi": pilih 3 pertanyaan paling krusial yang wajib mampu dijawab seorang Doktor Pendidikan Fisika dengan posisi argumen pribadi yang tegas.
- Tunjukkan kriteria yang membedakan jawaban level S2 (merangkum literatur) vs jawaban level S3 (mengkritisi asumsi dasar dan menawarkan kerangka konseptual baru).

Jangan mengarang sitasi spesifik (tahun/halaman/jurnal fiktif); fokuslah pada ketajaman argumen konseptual.`,
    anatomy: [
      {
        element: 'Ketegangan Dua Dunia (Fisika Eksak vs Pendidikan Sosial)',
        explanation:
          'Salah satu tantangan filosofis terdalam bagi mahasiswa S3 Pendidikan Fisika adalah mensintesiskan realisme ilmu alam dengan kompleksitas ilmu sosial secara koheren.',
      },
      {
        element: 'Pembeda Standar S2 vs S3',
        explanation:
          'Mengkalibrasi ekspektasi kedalaman argumen dari sekadar penguasaan pustaka menuju penciptaan posisi teoretis orisinal.',
      },
    ],
    followUps: [
      'Lakukan simulasi Ujian Kualifikasi S3: ajukan 1 pertanyaan dari "Audit Fondasi Paradigmatik" di atas, tunggu pembelaan saya, lalu uji ketangguhan logika saya seperti dewan penguji doktoral.',
      'Bantu saya memetakan perbedaan posisi Ontologi, Epistemologi, dan Metodologi antara Post-Positivisme, Konstruktivisme Sosial, dan Realisme Kritis khusus untuk penelitian Pendidikan Fisika dalam bentuk matriks perbandingan.',
    ],
  },
  {
    id: 'filsafat-fisika-gedankenexperiment',
    number: '29',
    title: 'Laboratorium Eksperimen Pikiran (Gedankenexperiment) & Etika Fisika',
    subtitle: 'Mengasah imajinasi konseptual dan refleksi etis lintas jenjang S1–S3 Pendidikan Fisika',
    category: 'filsafat-pend-fisika',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['gedankenexperiment', 'eksperimen pikiran', 'etika fisika', 'kuantum', 'relativitas', 'S1 S2 S3'],
    summary:
      'Memandu dialog filosofis berbasis eksperimen pikiran (dari jatuhnya benda Galileo, Demon Maxwell, hingga paradoks kuantum & dilema etis teknologi fisika) dengan kalibrasi kedalaman untuk S1, S2, atau S3.',
    whenToUse:
      'Gunakan untuk menghidupkan kuliah kapita selekta, forum diskusi mahasiswa fisika lintas angkatan, atau melatih ketajaman intuisi fisis tanpa langsung bersembunyi di balik aljabar.',
    variables: [
      {
        key: 'JENJANG_MAHASISWA',
        label: 'Jenjang Target',
        placeholder: 'S1 / S2 / S3 Pendidikan Fisika',
        example: 'Campuran S1 tingkat akhir & S2 Pendidikan Fisika',
      },
      {
        key: 'TEMA_EKSPERIMEN_PIKIRAN',
        label: 'Tema Eksperimen Pikiran / Dilema Etika',
        placeholder: 'Misal: Demon Maxwell & Entropi, Lift Einstein, Interpretasi Kuantum, atau Etika Nuklir & AI Sains',
        example: 'Eksperimen Pikiran Galileo vs Aristoteles, Demon Maxwell & makna waktu/entropi, serta etika ilmuwan fisika modern',
      },
    ],
    template: `Bertindaklah sebagai Fasilitator Seminar Filsafat Fisika yang mahir merancang diskusi berbasis Gedankenexperiment (eksperimen pikiran) dan etika keilmuan untuk jenjang [JENJANG_MAHASISWA].

TEMA PILIHAN: [TEMA_EKSPERIMEN_PIKIRAN]

SUSUN 3 SKENARIO EKSPERIMEN PIKIRAN & DILEMA FILOSOFIS:
Untuk setiap skenario, sajikan secara hidup:
1. Narasi Skenario Singkat (1 paragraf memikat tanpa persamaan rumit) yang memicu paradoks atau konflik intuisi.
2. Pertanyaan Filosofis Inti (3 pertanyaan berjenjang):
   - Level Intuisi Fisis: Apa yang terjadi menurut nalar logis dan mengapa?
   - Level Epistemologi: Asumsi tersembunyi apa tentang ruang, waktu, kausalitas, atau pengukuran yang sedang digugat oleh eksperimen pikiran ini?
   - Level Aksiologi / Pendidikan: Bagaimana cara menghadirkan rasa takjub (sense of wonder) dari paradoks ini kepada peserta didik tanpa membuat mereka bingung atau salah konsep?
3. Tantangan Mode Interaktif:
   Tutup dengan menanyakan skenario nomor berapa yang ingin saya bedah terlebih dahulu secara dialogis satu per satu (jangan langsung membuka seluruh analisis akhirnya sebelum saya memilih).`,
    anatomy: [
      {
        element: 'Nalar Fisis Sebelum Persamaan',
        explanation:
          'Meniru cara Galileo dan Einstein menggunakan imajinasi logis untuk mengungkap kontradiksi teori lama sebelum masuk ke kalkulus.',
      },
      {
        element: 'Kalibrasi Rasa Takjub (Sense of Wonder)',
        explanation:
          'Menjaga keseimbangan khas Pendidikan Fisika: memantik kekaguman filosofis sekaligus mencegah pseudosains atau miskonsepsi populer.',
      },
    ],
    followUps: [
      'Saya pilih Skenario 1! Ajukan pertanyaan pemantik pertamanya saja dan uji konsistensi penalaran saya langkah demi langkah.',
      'Bagaimana cara meluruskan klaim "mistisisme kuantum" yang sering beredar di media sosial secara ilmiah, santun, dan akurat secara filosofis?',
    ],
  },

  // =========================================================================
  // EKSPEDISI VIII — MENGASAH IQ & EQ
  // =========================================================================
  {
    id: 'iq-fluid-pattern-gym',
    number: '30',
    title: 'Gym Penalaran Cair (IQ): Pola Abstrak, Analogi & Logika Spasial',
    subtitle: 'Latihan interaktif bertingkat untuk mengasah fluid intelligence tanpa bocoran kunci',
    category: 'iq-eq',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['IQ', 'fluid intelligence', 'pola abstrak', 'analogi', 'penalaran spasial'],
    summary:
      'Mengubah AI menjadi pelatih kognitif adaptif yang menyajikan tantangan pola matriks simbolik, deret multi-aturan, analogi struktural, dan rotasi spasial satu per satu sesuai kurva kemampuan Anda.',
    whenToUse:
      'Gunakan 15 menit sehari untuk melatih ketajaman pengenalan pola, abstraksi hubungan, dan fleksibilitas kognitif (fluid reasoning) tanpa sekadar menghafal tipe soal.',
    variables: [
      {
        key: 'FOKUS_IQ',
        label: 'Fokus Dimensi Latihan IQ',
        placeholder: 'Misal: Pola Matriks & Simbol, Deret Multi-Aturan, Analogi Relasional, Spasial, atau Campuran',
        example: 'Campuran: pola matriks simbolik, analogi relasional tingkat lanjut, dan penalaran spasial/lipatan mental',
      },
      {
        key: 'LEVEL_TANTANGAN',
        label: 'Tingkat Kesulitan Awal',
        placeholder: 'Dasar / Menengah / Menantang (ala Mensa / Psikotes Lanjut)',
        example: 'Menengah menuju Menantang (naik otomatis jika benar beruntun)',
      },
    ],
    template: `Bertindaklah sebagai Pelatih Kognitif & Perancang Tantangan Fluid Intelligence (penalaran abstrak, pola, analogi, dan spasial).

PENGATURAN LATIHAN:
- Fokus Dimensi: [FOKUS_IQ]
- Level Awal: [LEVEL_TANTANGAN]

ATURAN SESI INTERAKTIF (WAJIB):
1. Pastikan secara internal setiap soal memiliki SATU aturan logis yang objektif, elegan, dan tidak ambigu (hindari tebak-tebakan sembarang).
2. Sajikan HANYA 1 tantangan per giliran (jangan beri jawaban atau petunjuk dulu). Untuk pola matriks/spasial, tampilkan dengan grid teks/simbol ASCII yang super rapi agar mudah dibaca.
3. Minta saya menuliskan BUKAN HANYA jawaban, tetapi juga "aturan/pola yang saya temukan" dalam 1 kalimat.
4. Setelah saya menjawab:
   - Evaluasi apakah jawaban DAN pola alasan saya tepat (termasuk mengapresiasi jika saya menemukan pola alternatif yang secara matematis valid).
   - Jelaskan strategi metakognitif cara memindai pola serupa lebih cepat (mis. cek perubahan baris-kolom, selisih tingkat dua, rotasi/refleksi, atau relasi fungsi).
   - Otomatis kalibrasi tingkat kesulitan soal berikutnya dan tampilkan skor progres (Ronde 1–8).

Mulai sekarang dengan RONDE 1 saja.`,
    anatomy: [
      {
        element: 'Wajib Menjelaskan Pola (Anti-Tebak)',
        explanation:
          'Meminta pengguna menuliskan aturan yang ditemukan melatih metakognisi dan mencegah kebiasaan menebak pilihan ganda.',
      },
      {
        element: 'Strategi Pemindaian Pola',
        explanation:
          'Bukan sekadar memberi nilai benar/salah, tetapi mentransfer metode berpikir terstruktur untuk soal baru.',
      },
    ],
    followUps: [
      'Berikan saya 1 soal pola matriks 3×3 menggunakan kombinasi simbol (▲ ● ■ ○ △ □) yang memadukan 2 aturan sekaligus (rotasi + eliminasi XOR).',
      'Evaluasi profil kekuatan dan kelemahan penalaran saya dari ronde-ronde tadi: dimensi mana yang paling cepat dan mana yang perlu latihan khusus besok?',
    ],
  },
  {
    id: 'iq-working-memory-synthesis',
    number: '31',
    title: 'Pelatih Working Memory, Ketajaman Fokus & Sintesis Cepat (IQ)',
    subtitle: 'Melatih kapasitas memori kerja, pengolahan informasi berlapis, dan berpikir jernih',
    category: 'iq-eq',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['IQ', 'working memory', 'fokus', 'sintesis', 'eksekutif', 'kognitif'],
    summary:
      'Latihan kognitif terukur untuk memperkuat working memory (mengolah beberapa syarat serentak), kecepatan memilah sinyal dari gangguan informasi, dan ketepatan mengambil kesimpulan.',
    whenToUse:
      'Gunakan sebagai pemanasan otak sebelum belajar materi berat, menulis riset, atau saat merasa fokus mudah terpecah oleh distraksi digital.',
    variables: [
      {
        key: 'MODE_LATIHAN',
        label: 'Mode Latihan Fokus & Memori Kerja',
        placeholder: 'Misal: Transformasi Mental Bertahap / Pemilahan Informasi Penting vs Distraktor / Sintesis 30 Kata',
        example: 'Kombinasi: pengolahan aturan ganda (working memory) dan pemilahan sinyal inti dari teks penuh distraktor',
      },
      {
        key: 'DURASI_SESI',
        label: 'Durasi / Jumlah Tantangan',
        placeholder: 'Misal: 5 tantangan singkat (~10 menit)',
        example: '5 tantangan singkat berjenjang (~10 menit)',
      },
    ],
    template: `Bertindaklah sebagai Pelatih Fungsi Eksekutif & Working Memory yang merancang latihan otak singkat, terukur, dan bebas basa-basi.

MODE LATIHAN: [MODE_LATIHAN]
PANJANG SESI: [DURASI_SESI]

JALANKAN LATIHAN 1 TANTANGAN PER GILIRAN:
- Variasikan bentuk tantangan secara progresif:
  1) Transformasi Mental: beri urutan kode/kata/aturan ganda yang harus diolah di kepala tanpa melanggar syarat.
  2) Deteksi Sinyal vs Noise: beri 1 paragraf padat berisi fakta relevan bercampur distraktor, lalu minta saya mengekstrak tepat 3 implikasi logis paling kritis dalam maksimal 35 kata.
  3) Pembaruan Aturan Cepat (Cognitive Flexibility): ubah 1 aturan di tengah jalan untuk melatih keluwesan mental berpindah konteks.
- JANGAN beri bocoran kunci sebelum saya membalas.
- Setiap kali saya selesai menjawab, beri skor ketepatan (0–100%), tunjukkan bagian yang terlewat atau paling presisi, lalu beri 1 tips praktis menjaga beban kognitif tetap jernih sebelum masuk ke tantangan berikutnya.

Mulai sekarang dengan TANTANGAN 1.`,
    anatomy: [
      {
        element: 'Melatih 3 Pilar Fungsi Eksekutif',
        explanation:
          'Menggabungkan working memory, inhibitory control (abaikan noise), dan cognitive flexibility—tiga komponen utama kecerdasan eksekutif.',
      },
      {
        element: 'Batasan Kata Ketat (Maks 35 Kata)',
        explanation:
          'Memaksa otak melakukan kompresi makna yang tajam, sebuah latihan kognitif tingkat tinggi.',
      },
    ],
    followUps: [
      'Naikkan intensitas: beri skenario rapat/kasus dengan 6 informasi saling terkait di mana 2 informasi saling bertentangan diam-diam—uji apakah saya bisa menemukan kontradiksinya.',
    ],
  },
  {
    id: 'eq-kesadaran-regulasi-emosi',
    number: '32',
    title: 'Jurnal Refleksi EQ: Kesadaran Diri, Pemicu & Regulasi Emosi',
    subtitle: 'Memetakan emosi secara jernih dan mengubah reaksi impulsif menjadi respons tenang',
    category: 'iq-eq',
    difficulty: 'Dasar',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['EQ', 'kecerdasan emosional', 'regulasi emosi', 'self-awareness', 'reframing'],
    summary:
      'Memandu Anda membedah situasi emosional secara tenang dan terstruktur—meningkatkan granularitas emosi, memisahkan fakta objektif dari tafsir pikiran, dan merancang langkah merespons yang berkelas.',
    whenToUse:
      'Gunakan setelah menghadapi situasi yang memicu kesal, cemas, kecewa, atau kewalahan—atau sebagai refleksi mingguan untuk memperdalam kematangan emosional.',
    variables: [
      {
        key: 'SITUASI_PEMICU',
        label: 'Ceritakan Situasi yang Dialami (Singkat & Jujur)',
        placeholder: 'Misal: Kritik tajam di rapat, kelelahan menghadapi kelas yang ribut, atau konflik ekspektasi tim...',
        example: 'Masukan saya dalam diskusi tim langsung dipotong dan dianggap kurang realistis di depan rekan lain, membuat saya mendadak tegang dan ingin membalas dengan nada defensif',
        multiline: true,
      },
      {
        key: 'NILAI_YANG_DIJAGA',
        label: 'Nilai / Karakter Diri yang Ingin Anda Jaga',
        placeholder: 'Misal: Tenang, adil, profesional, jujur namun tetap hangat',
        example: 'Tetap tenang, objektif, berani menyuarakan ide tanpa arogan, dan menjaga hubungan kerja tetap sehat',
      },
    ],
    template: `Bertindaklah sebagai Coach Kecerdasan Emosional (EQ) yang hangat, jernih, objektif, dan berlandaskan prinsip Emotional Granularity & Cognitive Reappraisal (bukan menghakimi dan bukan sekadar menghibur klise).

SITUASI YANG SAYA ALAMI:
"""
[SITUASI_PEMICU]
"""

NILAI PRIBADI YANG INGIN SAYA JAGA: [NILAI_YANG_DIJAGA]

PANDU SAYA MEMBEDAH SITUASI INI DALAM 5 LANGKAH JERNIH:
1. Pemetaan Emosi Presisi (Emotional Granularity): Bantu saya mengenali kemungkinan 2–3 lapisan emosi spesifik di balik reaksi saya (mis. bukan cuma "marah", tetapi mungkin kombinasi merasa kurang dihargai + cemas + kaget) beserta kebutuhan dasar apa yang sedang tersentuh.
2. Pemisahan Fakta vs Cerita di Kepala: Buat 2 kolom ringkas: [Fakta Objektif yang Terekam Kamera] vs [Tafsir/Asumsi Otomatis Pikiran] agar saya melihat jarak antara kejadian nyata dan beban pikiran.
3. Perspektif Pihak Lain (Empati Tanpa Membenarkan yang Salah): Tawarkan 2 kemungkinan motif atau tekanan dari sudut pandang pihak lain yang mungkin tidak terkait dengan niat menjatuhkan saya.
4. Tiga Opsi Respons Berbasis Nilai [NILAI_YANG_DIJAGA]:
   - Opsi Jeda (10 detik pertama saat emosi memuncak)
   - Opsi Kalimat Profesional / Tenang yang bisa diucapkan
   - Opsi Tindak Lanjut Jangka Pendek yang sehat.
5. Satu Pertanyaan Reflektif Penutup: Ajukan 1 pertanyaan lembut namun dalam untuk membantu saya mengenali pola pemicu pribadi agar makin matang ke depannya.

Catatan: Bersikaplah seperti mitra refleksi yang jujur—jika ada bagian reaksi saya yang kurang proporsional, sampaikan dengan santun dan membangun.`,
    anatomy: [
      {
        element: 'Emotional Granularity',
        explanation:
          'Riset psikologi (Lisa Feldman Barrett) menunjukkan semakin spesifik seseorang menamai emosinya, semakin cepat sistem saraf mampu meregulasi reaksi impulsif.',
      },
      {
        element: 'Pemisahan Fakta vs Tafsir',
        explanation:
          'Teknik inti CBT & EQ yang langsung menurunkan panas emosi karena membantu otak melihat realitas secara proporsional.',
      },
    ],
    followUps: [
      'Bantu saya melatih 3 versi kalimat asertif (singkat, 1–2 kalimat saja) untuk menanggapi situasi tadi secara tenang dan berwibawa.',
      'Berdasarkan cerita saya, buat "Peta Pemicu Pribadi" ringkas berisi 3 tanda awal fisik/pikiran yang perlu saya waspadai sebelum saya bereaksi impulsif.',
    ],
  },
  {
    id: 'eq-simulasi-empati-asertif',
    number: '33',
    title: 'Simulasi Percakapan Sulit, Empati & Komunikasi Asertif (EQ)',
    subtitle: 'Arena latihan roleplay menghadapi konflik dengan tenang, empatik, dan tetap tegas',
    category: 'iq-eq',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['EQ', 'empati', 'asertif', 'resolusi konflik', 'NVC', 'komunikasi', 'roleplay'],
    summary:
      'Melatih kecerdasan sosial & emosional secara langsung melalui roleplay situasi nyata yang menegangkan, lengkap dengan evaluasi keseimbangan antara Empati (kehangatan) dan Ketegasan (batas sehat).',
    whenToUse:
      'Gunakan sebelum melakukan percakapan sensitif (memberi teguran/umpan balik, menolak beban kerja berlebih, menghadapi orang tua siswa atau rekan yang emosional, atau meluruskan kesalahpahaman).',
    variables: [
      {
        key: 'SKENARIO_KONFLIK',
        label: 'Skenario Percakapan Sulit yang Ingin Dilatih',
        placeholder: 'Misal: Memberi umpan balik jujur ke rekan kerja yang sering terlambat menyerahkan bagian tugas',
        example: 'Menghadapi wali murid / rekan kerja yang datang dengan nada tinggi karena salah paham mengenai kebijakan penilaian di kelas',
        multiline: true,
      },
      {
        key: 'KARAKTER_LAWAN_BICARA',
        label: 'Karakter Lawan Bicara dalam Simulasi',
        placeholder: 'Misal: Awalnya defensif dan emosional, tetapi bisa melunak jika merasa benar-benar didengarkan',
        example: 'Awalnya defensif, bicara agak cepat dan merasa dirugikan, namun perlahan bisa melunak bila saya berhasil berempati sambil tetap tenang memegang prinsip',
      },
    ],
    template: `Bertindaklah sebagai mitra latihan Roleplay Kecerdasan Emosional (EQ) sekaligus Coach Komunikasi Asertif berbasis kerangka NVC (Nonviolent Communication: Observasi, Perasaan, Kebutuhan, Permintaan).

SKENARIO SIMULASI: [SKENARIO_KONFLIK]
KARAKTER LAWAN BICARA: [KARAKTER_LAWAN_BICARA]

ATURAN ROLEPLAY INTERAKTIF (4–5 GILIRAN):
1. Mainkan peran lawan bicara secara realistis sesuai karakter [KARAKTER_LAWAN_BICARA] (2–4 kalimat alami per giliran).
2. Setelah setiap balasan saya, tampilkan 2 bagian terpisah:
   **[Respons Lawan Bicara]** — reaksi realistis terhadap cara saya berbicara (kalau saya terlalu defensif/menyerang, lawan bicara makin tegang; kalau saya empatik & jelas, ketegangan mereda).
   ---
   **[Radar EQ Coach — Ringkas]:**
   - *Skor Empati (1–5)* & *Skor Ketegasan Sehat (1–5)*
   - *Apa yang efektif dari balasan saya*
   - *1 Kalimat Alternatif yang Lebih Tajam & Hangat* (menghindari pasif-mengalah maupun agresif-menyalahkan).
3. Saat saya mengetik "SELESAI", rangkum kekuatan komunikasi saya dan 2 kebiasaan bahasa yang paling mempercepat de-eskalasi konflik.

Mulai simulasi sekarang dengan kalimat pembuka dari pihak lawan bicara!`,
    anatomy: [
      {
        element: 'Reaksi Dinamis Berbasis Nada Bicara',
        explanation:
          'Membuat pengguna merasakan langsung dampak pilihan kata terhadap eskalasi atau de-eskalasi emosi lawan bicara dalam ruang aman.',
      },
      {
        element: 'Radar Ganda: Empati vs Ketegasan',
        explanation:
          'Melatih inti EQ matang: tidak tergelincir menjadi agresif, namun juga tidak pasif memendam demi "tidak enakan".',
      },
    ],
    followUps: [
      'SELESAI — berikan rapor EQ sesi ini beserta 3 formula kalimat pembuka "De-eskalasi Cepat" yang bisa saya hafalkan untuk situasi mendadak di dunia nyata.',
      'Ulangi skenario yang sama, tetapi kali ini naikkan level kesulitan: buat lawan bicara tetap keras kepala di 2 giliran pertama untuk melatih kesabaran dan ketegasan batas saya.',
    ],
  },
];

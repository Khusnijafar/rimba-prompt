import type { PromptEntry } from '../types/prompt';

export const PROMPTS_PART_1: PromptEntry[] = [
  // =========================================================================
  // EKSPEDISI I — TESIS & PENELITIAN KUALITATIF
  // =========================================================================
  {
    id: 'kualitatif-rumusan-kerangka',
    number: '01',
    title: 'Perancang Rumusan Masalah & Kerangka Teori Tesis Kualitatif',
    subtitle: 'Menyelaraskan fokus masalah, tradisi kualitatif, dan lensa teoretis',
    category: 'tesis-kualitatif',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['tesis', 'kualitatif', 'rumusan masalah', 'kerangka teori', 'fenomenologi', 'studi kasus'],
    summary:
      'Mengubah topik tesis yang masih kabur menjadi fokus penelitian kualitatif yang tajam, pertanyaan terbuka non-kuantitatif, dan peta keselarasan metodologis.',
    whenToUse:
      'Gunakan pada fase awal penyusunan Bab 1–2 ketika Anda ingin memastikan rumusan masalah benar-benar berjiwa kualitatif (eksploratif, bukan mengukur pengaruh) dan selaras dengan desain penelitian.',
    variables: [
      {
        key: 'TOPIK_FENOMENA',
        label: 'Fenomena / Topik Penelitian',
        placeholder: 'Misal: Pengalaman guru IPA SMP mengintegrasikan pendekatan inquiry di sekolah daerah',
        example: 'Pengalaman guru IPA SMP dalam mengintegrasikan pembelajaran inquiry berbasis konteks lokal di daerah terpencil',
        multiline: true,
      },
      {
        key: 'DESAIN_KUALITATIF',
        label: 'Tradisi / Desain Kualitatif',
        placeholder: 'Misal: Fenomenologi Hermeneutik / Studi Kasus / Etnografi / Grounded Theory',
        example: 'Fenomenologi Interpretatif (IPA - Interpretative Phenomenological Analysis)',
      },
      {
        key: 'KONTEKS_PARTISIPAN',
        label: 'Konteks Lokasi & Partisipan',
        placeholder: 'Misal: 6 guru IPA SMP negeri di Kabupaten Sukamara dengan pengalaman >5 tahun',
        example: '6 guru IPA SMP Negeri di Kabupaten Sukamara dengan pengalaman mengajar minimal 5 tahun',
      },
      {
        key: 'LENSA_TEORI',
        label: 'Teori Awal / Bidang Keilmuan',
        placeholder: 'Misal: Pedagogical Content Knowledge (Shulman) & Agency Guru',
        example: 'Pedagogical Content Knowledge (Shulman) dan Teacher Agency (Biesta & Tedder)',
      },
    ],
    template: `Bertindaklah sebagai Profesor Metodologi Penelitian Kualitatif dan pembimbing tesis senior dengan keahlian khusus dalam desain [DESAIN_KUALITATIF].

KONTEKS PENELITIAN SAYA:
- Fenomena utama: [TOPIK_FENOMENA]
- Desain kualitatif yang dituju: [DESAIN_KUALITATIF]
- Partisipan & latar penelitian: [KONTEKS_PARTISIPAN]
- Lensa teori awal: [LENSA_TEORI]

TUGAS ANDA — susun rancangan fondasi Bab 1 & Bab 2 secara sistematis:
1. Audit Fokus Penelitian: Identifikasi apakah topik saya sudah cukup sempit dan mendalam untuk level tesis, lalu usulkan 2 versi pernyataan fokus penelitian (purpose statement) bergaya Creswell.
2. Rumusan Masalah Kualitatif: Buat 1 pertanyaan sentral (central question) dan 3 sub-pertanyaan terbuka yang menggunakan kata tanya "bagaimana" atau "mengapa" — HINDARI kata berbau kuantitatif ("seberapa besar", "pengaruh", "efektivitas").
3. Keselarasan Paradigma & Desain: Jelaskan secara ringkas posisi ontologis, epistemologis, dan alasan kuat mengapa [DESAIN_KUALITATIF] paling tepat dibanding desain kualitatif lainnya untuk fenomena ini.
4. Peta Kerangka Konseptual: Tunjukkan bagaimana [LENSA_TEORI] berfungsi sebagai "lensa sensitizing" (bukan hipotesis kaku) untuk membaca temuan lapangan.
5. Celah & Kebaruan (Novelty): Rumuskan 3 sudut pandang potensi kebaruan yang layak ditonjolkan dalam latar belakang masalah.

BATASAN PENTING:
- Jangan mengarang referensi atau kutipan jurnal fiktif. Jika menyebut tokoh metodologi klasik (mis. Creswell, Yin, Van Manen, Braun & Clarke), sebutkan hanya konsep dasarnya.
- Gunakan bahasa Indonesia akademik yang jernih, lugas, dan argumentatif.
- Akhiri dengan 3 pertanyaan reflektif kritis yang perlu saya jawab sendiri sebelum menulis proposal.`,
    anatomy: [
      {
        element: 'Peran Spesialis Metodologi',
        explanation:
          'Menetapkan persona pembimbing ahli tradisi kualitatif spesifik mencegah AI mencampuradukkan logika survei kuantitatif ke dalam desain kualitatif.',
      },
      {
        element: 'Larangan Eksplisit (Negative Constraints)',
        explanation:
          'Melarang istilah "pengaruh/efektivitas" dan melarang referensi fiktif langsung memangkas 80% kesalahan klasik tesis kualitatif serta halusinasi sitasi.',
      },
      {
        element: 'Sensitizing Lens vs Hipotesis',
        explanation:
          'Mengingatkan AI tentang peran teori dalam riset kualitatif menghasilkan kerangka konseptual yang lentur dan autentik secara metodologis.',
      },
    ],
    followUps: [
      'Sekarang berperanlah sebagai dosen penguji yang skeptis. Serang rumusan masalah di atas dari sisi kelayakan lapangan dan kemungkinan bias peneliti, lalu sarankan perbaikannya.',
      'Ubah Purpose Statement dan 3 sub-pertanyaan di atas menjadi tabel Matriks Keselarasan (Alignment Matrix) berisi kolom: Pertanyaan Penelitian | Data yang Dibutuhkan | Teknik Pengumpulan | Informan Kunci.',
      'Bantu saya merancang alur argumen Latar Belakang Masalah dalam 6 paragraf piramida terbalik dari fenomena global hingga urgensi konteks lokal.',
    ],
  },
  {
    id: 'kualitatif-pedoman-wawancara',
    number: '02',
    title: 'Penyusun Pedoman Wawancara Mendalam (Semi-Structured Guide)',
    subtitle: 'Merancang pertanyaan terbuka, probing alami, dan etika wawancara',
    category: 'tesis-kualitatif',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['wawancara', 'instrumen', 'probing', 'kualitatif', 'fieldwork'],
    summary:
      'Mengonversi rumusan masalah penelitian menjadi pedoman wawancara semi-terstruktur yang mengalir, empatik, bebas pertanyaan mengarahkan (leading), dan kaya pertanyaan pendalaman.',
    whenToUse:
      'Gunakan sebelum turun lapangan atau saat menyiapkan lampiran instrumen proposal tesis agar pertanyaan wawancara terasa seperti percakapan bermakna, bukan interogasi kaku.',
    variables: [
      {
        key: 'PERTANYAAN_PENELITIAN',
        label: 'Daftar Pertanyaan Penelitian (Rumusan Masalah)',
        placeholder: 'Tempel 2–3 rumusan masalah penelitian Anda',
        example: '1) Bagaimana guru memaknai pembelajaran inquiry di kelas heterogen? 2) Tantangan struktural dan kultural apa yang mereka hadapi dan bagaimana strategi adaptasinya?',
        multiline: true,
      },
      {
        key: 'PROFIL_INFORMAN',
        label: 'Profil Informan & Bahasa Sehari-hari',
        placeholder: 'Misal: Guru SMP usia 30–50 tahun, akrab dengan istilah Kurikulum Merdeka',
        example: 'Guru IPA SMP usia 28–48 tahun di sekolah negeri, berbicara santai namun formal saat membahas kurikulum',
      },
      {
        key: 'DURASI_WAWANCARA',
        label: 'Target Durasi Wawancara',
        placeholder: 'Misal: 45–60 menit per sesi',
        example: '45–60 menit tatap muka di ruang guru',
      },
    ],
    template: `Bertindaklah sebagai peneliti lapangan kualitatif senior yang berpengalaman menyusun protokol wawancara mendalam (in-depth semi-structured interview).

DATA DASAR PENELITIAN:
- Pertanyaan Penelitian: [PERTANYAAN_PENELITIAN]
- Profil Informan: [PROFIL_INFORMAN]
- Estimasi Durasi: [DURASI_WAWANCARA]

SUSUN PEDOMAN WAWANCARA LENGKAP DENGAN STRUKTUR BERIKUT:
1. Kisi-Kisi Pemetaan (Blueprint Table): Hubungkan setiap Pertanyaan Penelitian dengan tema wawancara dan nomor pertanyaan agar tidak ada rumusan masalah yang terlewat.
2. Naskah Pembuka & Informed Consent Ringkas: Kalimat pembuka yang hangat untuk membangun rapport, menjelaskan kerahasiaan data, hak berhenti kapan saja, dan izin rekam.
3. Pertanyaan Inti Bertahap:
   - Fase Pemanasan (Grand Tour Question): 2 pertanyaan naratif ringan agar informan nyaman bercerita.
   - Fase Inti (Core Questions): 6–8 pertanyaan terbuka yang menggali pengalaman konkret ("Ceritakan satu momen ketika..."), bukan opini abstrak.
   - Pertanyaan Probing (Pendalaman): Untuk setiap pertanyaan inti, sertakan 2–3 contoh probing netral (klarifikasi, contoh nyata, emosi/makna).
   - Fase Penutup: 2 pertanyaan reflektif dan ruang bagi informan menambahkan hal yang belum ditanyakan.
4. Uji Anti-Leading Question: Tinjau ulang seluruh daftar pertanyaan yang Anda buat dan tunjukkan 2 contoh pertanyaan "jebakan/mengarahkan" yang harus saya hindari saat mewawancarai [PROFIL_INFORMAN].

Gaya bahasa pertanyaan harus natural, sopan, dan tidak menggunakan jargon akademik yang membuat informan merasa sedang diuji.`,
    anatomy: [
      {
        element: 'Grand Tour → Core → Probing',
        explanation:
          'Mengikuti alur psikologis wawancara kualitatif (Spradley) agar informan membangun kepercayaan sebelum masuk ke cerita reflektif yang sensitif.',
      },
      {
        element: 'Fokus pada Pengalaman Konkret',
        explanation:
          'Meminta kalimat pemicu cerita ("Ceritakan satu momen...") menghasilkan data deskriptif tebal (thick description), bukan jawaban klise normatif.',
      },
      {
        element: 'Audit Anti-Leading Question',
        explanation:
          'Melatih sensitivitas peneliti terhadap bias pewawancara sebelum benar-benar bertemu informan.',
      },
    ],
    followUps: [
      'Lakukan simulasi wawancara! Kamu berperan sebagai informan [PROFIL_INFORMAN] yang jawabannya agak singkat dan hati-hati. Saya akan bertanya satu per satu, lalu setelah 4 giliran beri evaluasi teknik probing saya.',
      'Buat versi "Kartu Saku Lapangan" (1 halaman ringkas poin-poin saja) yang mudah saya lihat sekilas saat wawancara berlangsung.',
    ],
  },
  {
    id: 'kualitatif-koding-tematik',
    number: '03',
    title: 'Mitra Koding Tematik & Analisis Transkrip (Braun & Clarke)',
    subtitle: 'Open coding, pengelompokan tema laten, dan audit trail tanpa halusinasi',
    category: 'tesis-kualitatif',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['koding', 'analisis tematik', 'transkrip', 'braun clarke', 'NVivo'],
    summary:
      'Membantu Anda melakukan koding awal (open coding), merangkai kategori aksial, dan menemukan tema laten dari kutipan transkrip mentah sambil tetap menjaga integritas data asli.',
    whenToUse:
      'Gunakan setelah wawancara selesai ditranskrip dan dianonimkan (hapus nama asli/identitas sensitif!) untuk mempercepat proses koding sambil tetap mempertahankan kendali analitis di tangan peneliti.',
    variables: [
      {
        key: 'FOKUS_ANALISIS',
        label: 'Rumusan Masalah yang Sedang Dianalisis',
        placeholder: 'Misal: Strategi adaptasi guru menghadapi keterbatasan alat praktikum',
        example: 'Strategi adaptasi guru IPA menghadapi keterbatasan alat laboratorium dalam pembelajaran berbasis inkuiri',
      },
      {
        key: 'PENDEKATAN_KODING',
        label: 'Pendekatan Koding',
        placeholder: 'Misal: Induktif (data-driven) / Deduktif / Hibrida (Abduktif)',
        example: 'Hibrida (induktif dari data lapangan, lalu didialogkan dengan konsep teacher agency)',
      },
      {
        key: 'KUTIPAN_TRANSKRIP',
        label: 'Potongan Transkrip Anonim (Ganti Nama Asli dengan Kode P1/P2)',
        placeholder: 'Tempel 1–3 paragraf transkrip wawancara yang sudah dianonimkan...',
        example: 'P1: "Kalau nunggu alat lab lengkap, ya tidak jalan-jalan praktikumnya, Pak. Biasanya saya minta anak-anak bawa botol bekas, sedotan, atau karet dari rumah. Memang awal-awal mereka bingung, tapi pas berhasil bikin alat sederhana sendiri, justru pertanyaan mereka lebih kritis daripada waktu cuma baca LKS."',
        multiline: true,
      },
    ],
    template: `Bertindaklah sebagai konsultan analisis data kualitatif yang menguasai Reflexive Thematic Analysis (Braun & Clarke) dan tradisi koding Saldaña.

FOKUS ANALISIS: [FOKUS_ANALISIS]
PENDEKATAN KODING: [PENDEKATAN_KODING]

TRANSKRIP ANONIM YANG DIANALISIS:
"""
[KUTIPAN_TRANSKRIP]
"""

ATURAN INTEGRITAS DATA (WAJIB DIPATUHI):
- DILARANG menambah fakta, mengarang kutipan, atau memelintir ucapan informan.
- Setiap kode dan interpretasi WAJIB ditautkan langsung pada frasa/kalimat eksak di dalam transkrip di atas.

LAKUKAN ANALISIS DALAM 4 TAHAP:
1. Tabel Open Coding (In Vivo & Descriptive Coding):
   Kolom: [Kutipan Eksak] | [Kode In Vivo / Istilah Informan] | [Kode Deskriptif / Analitis] | [Catatan Makna Laten].
2. Pengelompokan Kategori & Calon Tema (Candidate Themes):
   Kelompokkan kode-kode di atas menjadi 2–3 kategori sementara dan jelaskan benang merah konseptualnya.
3. Memo Analitis (Researcher Memo):
   Tulis 1 paragraf memo reflektif singkat tentang hal yang "tak terucap namun tersirat" (implicit tension/assumption) dalam kutipan tersebut.
4. Catatan Kehati-hatian Peneliti:
   Sebutkan 2 kemungkinan bias interpretasi yang harus saya cek ulang pada transkrip informan lainnya sebelum menetapkan tema final.`,
    anatomy: [
      {
        element: 'Pagar Integritas Data (Strict Grounding)',
        explanation:
          'Mewajibkan AI menautkan setiap kode ke kutipan eksak mencegah fabrikasi data yang fatal dalam riset ilmiah.',
      },
      {
        element: 'Pemisahan In Vivo vs Laten',
        explanation:
          'Membantu peneliti membedakan bahasa asli partisipan dari lapisan interpretasi konseptual peneliti.',
      },
      {
        element: 'Memo Analitis & Audit Bias',
        explanation:
          'Menghasilkan bahan mentah audit trail yang memperkuat trustworthiness (dependabilitas & konfirmabilitas) di Bab 3 dan Bab 4.',
      },
    ],
    followUps: [
      'Saya akan menempelkan transkrip Informan P2 berikut ini. Gunakan daftar kode yang sudah kita buat, tandai kode mana yang berulang, kode mana yang bertentangan (negative case), dan kode baru apa yang muncul.',
      'Bantu saya merumuskan definisi operasional (codebook) untuk 3 tema utama yang telah kita sepakati beserta kriteria inklusi dan eksklusinya.',
    ],
  },
  {
    id: 'kualitatif-keabsahan-triangulasi',
    number: '04',
    title: 'Penguji Keabsahan Data & Strategi Triangulasi (Trustworthiness)',
    subtitle: 'Memperkuat kredibilitas, transferabilitas, dependabilitas, dan refleksivitas',
    category: 'tesis-kualitatif',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['triangulasi', 'keabsahan data', 'trustworthiness', 'member checking', 'bab 3'],
    summary:
      'Merancang protokol uji keabsahan data kualitatif versi Lincoln & Guba yang konkret dan operasional—bukan sekadar definisi buku teks yang disalin ke Bab 3.',
    whenToUse:
      'Gunakan saat menyusun sub-bab Uji Keabsahan Data di Bab 3 agar penguji melihat langkah nyata yang benar-benar dilakukan di lapangan, bukan teori normatif belaka.',
    variables: [
      {
        key: 'SUMBER_DATA',
        label: 'Sumber & Teknik Data yang Dimiliki',
        placeholder: 'Misal: Wawancara guru, observasi kelas 3x, analisis RPP/modul ajar',
        example: 'Wawancara mendalam 6 guru, observasi kelas masing-masing 2 kali, serta analisis dokumen modul ajar dan catatan refleksi siswa',
        multiline: true,
      },
      {
        key: 'POSISI_PENELITI',
        label: 'Posisi & Kedekatan Peneliti dengan Lokasi',
        placeholder: 'Misal: Peneliti adalah sesama guru/rekan sejawat di kabupaten yang sama',
        example: 'Peneliti adalah praktisi pendidikan yang mengenal kultur sekolah setempat (insider-outsider position)',
      },
    ],
    template: `Bertindaklah sebagai metodolog penelitian kualitatif yang fokus pada standar rigor dan trustworthiness (Lincoln & Guba).

KONDISI LAPANGAN PENELITIAN SAYA:
- Sumber dan teknik pengumpulan data: [SUMBER_DATA]
- Posisi peneliti terhadap subjek/lokasi: [POSISI_PENELITI]

TUGAS ANDA:
Rancang strategi keabsahan data yang KONKRET dan OPERASIONAL (bukan definisi teoritis umum) mencakup:
1. Kredibilitas (Credibility): Rancang alur triangulasi sumber & teknik secara spesifik antar data yang saya miliki, plus protokol langkah demi langkah untuk Member Checking yang etis.
2. Transferabilitas (Transferability): Daftar elemen "thick description" apa saja yang wajib saya dokumentasikan di catatan lapangan agar pembaca dapat menilai kecocokan konteks.
3. Dependabilitas & Konfirmabilitas: Buat checklist konkret komponen Audit Trail (jejak keputusan koding, catatan perubahan instrumen, log lapangan).
4. Pernyataan Refleksivitas Peneliti (Positionality Statement): Karena posisi saya adalah [POSISI_PENELITI], susun draf refleksi 1 paragraf jujur tentang potensi bias kedekatan dan cara saya mengendalikannya (bracketing / journaling).

Sajikan dalam format tabel operasional Bab 3: [Kriteria] | [Strategi Konkret di Lapangan] | [Bukti Fisik / Dokumen Audit].`,
    anatomy: [
      {
        element: 'Anti-Teori-Kliping',
        explanation:
          'Meminta bukti fisik audit memaksa AI menghasilkan prosedur lapangan yang bisa diverifikasi dosen penguji.',
      },
      {
        element: 'Positionality & Bracketing',
        explanation:
          'Memasukkan kedekatan peneliti sebagai variabel membuat bagian refleksivitas terasa matang, jujur, dan berkelas jurnal bereputasi.',
      },
    ],
    followUps: [
      'Buatkan contoh formulir singkat Member Checking (setengah halaman) yang ramah dan tidak membebani informan untuk memverifikasi ringkasan temuan wawancara.',
      'Bagaimana cara saya menuliskan kasus penyimpangan (negative case analysis) di Bab 4 jika 1 dari 6 informan memiliki pandangan yang bertolak belakang dengan tema utama?',
    ],
  },
  {
    id: 'kualitatif-simulasi-sidang',
    number: '05',
    title: 'Reviewer Kritis Draf Tesis & Simulasi Sidang Penguji',
    subtitle: 'Mendeteksi celah argumen sebelum maju seminar proposal atau sidang akhir',
    category: 'tesis-kualitatif',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['sidang tesis', 'penguji', 'review bab', 'seminar proposal', 'kritik akademik'],
    summary:
      'Mengubah AI menjadi panel 2 dosen penguji kritis (ahli substansi & ahli metodologi) untuk mengaudit draf Anda dan melatih jawaban sidang yang tenang serta berbasis bukti.',
    whenToUse:
      'Gunakan 1–2 minggu sebelum seminar proposal, seminar hasil, atau sidang tesis untuk menemukan titik lemah argumen lebih dulu sebelum ditemukan dewan penguji.',
    variables: [
      {
        key: 'TAHAP_SIDANG',
        label: 'Tahap Ujian',
        placeholder: 'Misal: Seminar Proposal / Seminar Hasil / Sidang Tesis Akhir',
        example: 'Seminar Proposal Tesis (Bab 1–3)',
      },
      {
        key: 'RINGKASAN_DRAF',
        label: 'Ringkasan / Potongan Draf yang Diuji',
        placeholder: 'Tempel abstrak, rumusan masalah, atau ringkasan temuan Anda...',
        example: 'Penelitian studi kasus kualitatif mengenai bagaimana guru matematika SMP memadukan asesmen formatif Cambridge ke dalam Kurikulum Merdeka di 2 sekolah swasta. Data diambil lewat wawancara 4 guru dan observasi 8 sesi kelas.',
        multiline: true,
      },
    ],
    template: `Bertindaklah sebagai dua orang dosen penguji tesis yang kritis namun konstruktif dalam acara [TAHAP_SIDANG]:
- Penguji A: Ahli Metodologi Penelitian Kualitatif (sangat teliti soal konsistensi desain, sampling, etika, dan keabsahan data).
- Penguji B: Ahli Substansi Keilmuan (fokus pada ketajaman masalah, kontribusi teoretis, dan kedalaman sintesis).

DRAF / RINGKASAN TESIS SAYA:
"""
[RINGKASAN_DRAF]
"""

LAKUKAN 3 HAL BERIKUT:
1. Bedah 5 Celah Terbesar: Identifikasi kelemahan logika, asumsi tersembunyi, atau ketidakjelasan metodologis dalam ringkasan di atas (jelaskan secara jujur dan spesifik).
2. 8 Pertanyaan Tajam Sidang (4 dari Penguji A, 4 dari Penguji B): Urutkan dari pertanyaan klarifikasi hingga pertanyaan "mematikan" yang sering menjebak mahasiswa.
3. Panduan Struktur Jawaban Cerdas: Untuk setiap pertanyaan, jangan beri naskah hafalan kaku—melainkan beri kerangka menjawab 3 langkah: (a) Validasi/Empati terhadap pertanyaan, (b) Argumen berbasis data/metodologi, (c) Batasan jujur bila memang di luar cakupan studi.

Gunakan nada profesional, tajam, dan tidak menjilat.`,
    anatomy: [
      {
        element: 'Dual-Persona Penguji',
        explanation:
          'Memisahkan sudut pandang metodologi dan substansi meniru dinamika panel penguji nyata sehingga kritik lebih komprehensif.',
      },
      {
        element: 'Anti-Sycophancy ("Tidak Menjilat")',
        explanation:
          'Instruksi eksplisit untuk kritis mencegah AI hanya memuji draf secara superfisial.',
      },
    ],
    followUps: [
      'Ayo mulai simulasi sidang interaktif! Ajukan 1 pertanyaan tersulit dari Penguji A, tunggu jawaban saya, lalu nilai ketajaman jawaban saya (skala 1–10) dan tunjukkan kalimat yang perlu diperkuat.',
      'Bantu saya meringkas seluruh tesis ini menjadi naskah presentasi 10 menit (maksimal 8 slide) dengan alur cerita yang memikat dewan penguji.',
    ],
  },

  // =========================================================================
  // EKSPEDISI II — MODUL AJAR: KURIKULUM MERDEKA × PENDEKATAN CAMBRIDGE
  // =========================================================================
  {
    id: 'modul-merdeka-cambridge',
    number: '06',
    title: 'Perancang Modul Ajar Kurikulum Merdeka × Pendekatan Cambridge',
    subtitle: 'Menyelaraskan CP & Profil Pelajar Pancasila dengan Cambridge Active Inquiry',
    category: 'kurikulum-cambridge',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['modul ajar', 'kurikulum merdeka', 'cambridge', 'active learning', 'CP', 'ATP'],
    summary:
      'Menyusun modul ajar utuh yang patuh pada struktur resmi Kurikulum Merdeka sekaligus menanamkan ruh pedagogi Cambridge: Active Learning, Thinking & Working Scientifically/Mathematically, dan Assessment for Learning.',
    whenToUse:
      'Gunakan saat guru menyusun modul ajar baru per topik/unit agar kelas tidak sekadar administratif, melainkan hidup dengan standar inkuiri dan refleksi internasional ala Cambridge.',
    variables: [
      {
        key: 'MAPEL_FASE',
        label: 'Mata Pelajaran, Fase & Kelas',
        placeholder: 'Misal: IPA / Fisika — Fase D (Kelas VIII SMP)',
        example: 'IPA (Fisika) — Fase D, Kelas VIII SMP',
      },
      {
        key: 'TOPIK_CP',
        label: 'Topik & Capaian Pembelajaran (CP)',
        placeholder: 'Misal: Tekanan Zat & Penerapannya; Peserta didik mampu menyelidiki pengaruh gaya dan luas permukaan...',
        example: 'Tekanan Zat Padat & Fluida — Peserta didik menyelidiki hubungan gaya, luas bidang tekan, serta tekanan hidrostatis dalam fenomena sehari-hari',
        multiline: true,
      },
      {
        key: 'ALOKASI_WAKTU',
        label: 'Alokasi Waktu & Profil Kelas',
        placeholder: 'Misal: 2 Pertemuan (4 JP @40 menit), kelas heterogen 28 siswa, alat sederhana',
        example: '2 Pertemuan (4 JP × 40 menit), 28 siswa heterogen dengan kemampuan numerasi beragam, peralatan praktikum sederhana',
      },
      {
        key: 'BAHASA_MODUL',
        label: 'Bahasa Pengantar Modul',
        placeholder: 'Misal: Bahasa Indonesia dengan istilah kunci bilingual Inggris-Indonesia',
        example: 'Bahasa Indonesia akademik dengan kosakata kunci bilingual (Indonesia–Inggris Cambridge)',
      },
    ],
    template: `Bertindaklah sebagai Specialist Curriculum Designer yang menguasai Kurikulum Merdeka (Kemendikbudristek) sekaligus bersertifikasi Cambridge International Education (Active Learning, Inquiry-Based Learning, & Assessment for Learning).

IDENTITAS UNIT PEMBELAJARAN:
- Mata Pelajaran & Jenjang: [MAPEL_FASE]
- Topik & Capaian Pembelajaran (CP): [TOPIK_CP]
- Alokasi Waktu & Konteks Kelas: [ALOKASI_WAKTU]
- Bahasa Modul: [BAHASA_MODUL]

SUSUN MODUL AJAR LENGKAP DENGAN INTEGRASI MERDEKA × CAMBRIDGE:
1. Informasi Umum & Pemetaan Kompetensi:
   - Tujuan Pembelajaran (TP) yang terukur menggunakan kata kerja operasional selaras Cambridge Command Words (mis. State, Describe, Explain, Predict, Evaluate).
   - Dimensi Profil Pelajar Pancasila + Cambridge Learner Attributes (Confident, Responsible, Reflective, Innovative, Engaged) yang secara organik terlatih (jangan hanya ditempel).
   - Pemahaman Bermakna (Big Idea) & 3 Pertanyaan Pemantik (Essential Inquiry Questions).
   - Daftar Miskonsepsi Umum Siswa pada topik ini dan cara guru mengantisipasinya sejak awal.

2. Rancangan Kegiatan Pembelajaran (Active Learning & Inquiry Cycle):
   Untuk setiap pertemuan, rinci tahapan:
   - Starter / Hook (10 menit): Aktivitas pemicu rasa ingin tahu berbasis fenomena nyata (mis. Predict–Observe–Explain / Odd One Out).
   - Eksplorasi Inti (50 menit): Aktivitas investigasi kolaboratif siswa, lengkap dengan dialog/pertanyaan scaffolding guru agar siswa menemukan konsep sendiri.
   - Elaborasi & Diferensiasi Ringkas: Jalur dukungan (Support) untuk siswa yang masih kesulitan dan jalur tantangan (Stretch/Extension) untuk siswa yang lebih cepat.
   - Plenary & Refleksi Metakognitif (20 menit): Exit ticket ala Cambridge AfL untuk mengecek pemahaman nyata sebelum kelas selesai.

3. Rencana Asesmen Autentik (AfL & Asesmen Sumatif):
   - Asesmen Diagnostik Awal (3 soal cepat non-kognitif & kognitif).
   - Cek Pemahaman Formatif selama proses (traffic light / mini-whiteboard / peer feedback).
   - Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) dalam bentuk rubrik deskriptif 4 tingkat (Perlu Bimbingan, Cukup, Baik, Mahir).

4. Glosarium Bilingual Kunci (5–8 istilah penting) + Refleksi Guru pasca-mengajar.

Pastikan seluruh aktivitas realistis dilakukan dengan sumber daya [ALOKASI_WAKTU] dan bebas dari ceramah pasif berkepanjangan.`,
    anatomy: [
      {
        element: 'Jembatan Dua Kerangka Kurikulum',
        explanation:
          'Memetakan CP & Profil Pelajar Pancasila beriringan dengan Cambridge Learner Attributes & Command Words menghasilkan integrasi organik, bukan tempelan.',
      },
      {
        element: 'Pemetaan Miskonsepsi di Awal',
        explanation:
          'Ciri khas pedagogi Cambridge yang kuat adalah mengantisipasi miskonsepsi siswa sebelum menyusun aktivitas inti.',
      },
      {
        element: 'Struktur Starter–Inquiry–Plenary',
        explanation:
          'Memastikan ritme kelas aktif dari menit pertama hingga penutup reflektif (Exit Ticket), lengkap dengan jalur Support & Stretch.',
      },
    ],
    followUps: [
      'Dari Modul Ajar di atas, buatkan Lembar Kerja Peserta Didik (LKPD / Investigation Sheet) siap cetak untuk Pertemuan 1 dengan ruang prediksi, tabel data, dan pertanyaan analisis bertingkat.',
      'Susun 5 soal formatif bergaya Cambridge Checkpoint / IGCSE (termasuk 1 soal berbasis grafik/tabel data) beserta skema penilaiannya (Mark Scheme).',
      'Buatkan skrip pertanyaan guru (Teacher Talk Scaffolding) untuk membantu kelompok siswa yang buntu saat praktikum tanpa langsung membocorkan jawabannya.',
    ],
  },
  {
    id: 'modul-inquiry-lkpd',
    number: '07',
    title: 'Perancang Aktivitas Inquiry & LKPD Investigasi Kelas',
    subtitle: 'Mengubah latihan hafalan menjadi lembar penemuan konsep yang hidup',
    category: 'kurikulum-cambridge',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['LKPD', 'inquiry', 'eksperimen', 'active learning', 'scaffolding'],
    summary:
      'Merancang Lembar Kerja (LKPD) berbasis penemuan terbimbing (Guided Inquiry) menggunakan alur Predict–Observe–Explain (POE) atau 5E dengan alat yang mudah ditemui.',
    whenToUse:
      'Gunakan ketika Anda ingin membuat lembar kerja yang menuntut siswa mengamati, menduga, menguji, dan menyimpulkan sendiri—bukan sekadar mengisi titik-titik dari buku paket.',
    variables: [
      {
        key: 'KONSEP_INTI',
        label: 'Konsep / Materi yang Ingin Ditemukan Siswa',
        placeholder: 'Misal: Sifat bayangan pada cermin cekung / Pola barisan aritmetika',
        example: 'Hubungan panjang tali dan massa beban terhadap periode ayunan bandul sederhana',
      },
      {
        key: 'JENJANG_KELAS',
        label: 'Jenjang & Usia Siswa',
        placeholder: 'Misal: SMP Kelas 8 (13–14 tahun)',
        example: 'SMP Kelas 8 (usia 13–14 tahun)',
      },
      {
        key: 'ALAT_TERSEDIA',
        label: 'Alat / Bahan yang Tersedia di Kelas',
        placeholder: 'Misal: Benang kasur, mur/batu, penggaris, stopwatch HP',
        example: 'Benang kasur, beberapa buah mur besi identik, penggaris 30 cm, statif sederhana/pensil, stopwatch ponsel',
      },
    ],
    template: `Bertindaklah sebagai pendidik inovatif spesialis Guided Inquiry & Cambridge Active Learning untuk jenjang [JENJANG_KELAS].

TARGET PENEMUAN KONSEP: [KONSEP_INTI]
ALAT & BAHAN TERSEDIA: [ALAT_TERSEDIA]

BUATKAN DRAF LKPD INVESTIGASI SIAP PAKAI DENGAN STRUKTUR:
1. Fenomena Pemantik (Hook): 1 skenario singkat dari dunia nyata yang menimbulkan teka-teki kognitif.
2. Tahap PREDICT (Dugaan Awal): 2 pertanyaan yang meminta siswa menuliskan hipotesis pribadi beserta alasannya sebelum menyentuh alat.
3. Tahap INVESTIGATE & OBSERVE:
   - Identifikasi variabel (variabel bebas, terikat, dan kontrol — dituliskan dengan bahasa ramah siswa).
   - Langkah kerja ringkas bernomor yang aman dan jelas (maksimal 6 langkah).
   - Rancangan tabel pencatatan data yang rapi.
4. Tahap ANALYSE & EXPLAIN (Scaffolding HOTS):
   - 4 pertanyaan analisis berjenjang dari membaca pola tabel → membandingkan dengan prediksi awal → merumuskan aturan/kesimpulan sendiri → menerapkan ke situasi baru (Transfer).
5. Tahap REFLECT (Cambridge Self-Assessment):
   - 2 pertanyaan metakognitif tentang potensi sumber galat (error) percobaan dan bagaimana cara memperbaiki eksperimen jika diulang.
6. Kotak Catatan Guru (Terpisah di akhir): Kunci pola jawaban yang diharapkan + tips manajemen waktu agar tidak molor.

Pastikan instruksi menggunakan kalimat aktif yang jernih dan bisa langsung dipahami siswa [JENJANG_KELAS].`,
    anatomy: [
      {
        element: 'Siklus POE + Kontrol Variabel',
        explanation:
          'Memaksa siswa membuat prediksi sebelum eksperimen terbukti secara riset kognitif meningkatkan retensi konsep secara drastis.',
      },
      {
        element: 'Refleksi Sumber Galat',
        explanation:
          'Melatih keterampilan khas Cambridge ("Thinking and Working Scientifically") di mana siswa mengevaluasi metode mereka sendiri.',
      },
    ],
    followUps: [
      'Buat versi "Kartu Petunjuk Bertahap" (Hint Card Level 1 dan Level 2) yang bisa saya berikan hanya kepada kelompok yang benar-benar kesulitan merumuskan kesimpulan.',
      'Konversi LKPD ini ke versi bilingual (Indonesia–Inggris) agar siswa terbiasa dengan kosakata sains/matematika internasional.',
    ],
  },
  {
    id: 'modul-asesmen-command-words',
    number: '08',
    title: 'Penyusun Soal HOTS & Rubrik Berbasis Cambridge Command Words',
    subtitle: 'Merakit instrumen evaluasi bertingkat lengkap dengan Mark Scheme analitik',
    category: 'kurikulum-cambridge',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['asesmen', 'HOTS', 'rubrik', 'command words', 'mark scheme'],
    summary:
      'Menghasilkan set soal kontekstual bertingkat (dari pemahaman dasar hingga evaluasi kritis) yang memadukan KKTP Kurikulum Merdeka dan presisi penilaian Cambridge Mark Scheme.',
    whenToUse:
      'Gunakan saat menyiapkan ulangan harian, asesmen sumatif lingkup materi, atau latihan pengayaan berbasis stimulus grafik, kasus, maupun data eksperimen.',
    variables: [
      {
        key: 'TOPIK_UJIAN',
        label: 'Topik Materi & Jenjang',
        placeholder: 'Misal: Perubahan Iklim & Efek Rumah Kaca — SMP Kelas 9',
        example: 'Fungsi Linear & Interpretasi Grafik — SMP Kelas 8',
      },
      {
        key: 'JUMLAH_SOAL',
        label: 'Komposisi Jumlah Soal',
        placeholder: 'Misal: 5 soal uraian terstruktur (2 LOTS/MOTS, 3 HOTS)',
        example: '5 soal uraian berstruktur (1 State/Identify, 2 Describe/Calculate, 2 Explain/Evaluate berbasis kasus nyata)',
      },
      {
        key: 'STIMULUS_KONTEKS',
        label: 'Konteks Stimulus yang Diinginkan',
        placeholder: 'Misal: Tarif ojek online, konsumsi listrik rumah tangga, atau data cuaca lokal',
        example: 'Perbandingan paket tarif listrik / air rumah tangga dan grafik jarak-waktu perjalanan antar kota',
      },
    ],
    template: `Bertindaklah sebagai penulis soal ujian terstandar yang menguasai Assessment Objectives (AO1 Pengetahuan, AO2 Penerapan, AO3 Analisis/Evaluasi) ala Cambridge serta prinsip Asesmen Kurikulum Merdeka.

SPESIFIKASI INSTRUMEN:
- Topik & Jenjang: [TOPIK_UJIAN]
- Komposisi Soal: [JUMLAH_SOAL]
- Konteks Stimulus: [STIMULUS_KONTEKS]

BUATKAN PAKET ASESMEN LENGKAP:
1. Kisi-Kisi Soal (Tabel): Nomor Soal | Tujuan Pengukuran | Command Word (mis. State, Calculate, Compare, Explain, Evaluate) | Level Kognitif (Bloom/AO) | Skor Maksimal.
2. Naskah Soal Lengkap:
   - Setiap soal HOTS wajib diawali stimulus data/tabel/skenario tekstual yang relevan dengan [STIMULUS_KONTEKS] (bukan hafalan definisi).
   - Tebalkan kata perintah (Command Word) di setiap butir pertanyaan agar siswa belajar menangkap ekspektasi jawaban.
3. Mark Scheme (Kunci & Pedoman Penskoran Presisi):
   - Rinci poin per skor (mis. [1] untuk identifikasi tepat, [1] untuk alasan ilmiah/langkah matematis) serta variasi jawaban alternatif yang tetap diterima (Accept / Reject notes).
4. Umpan Balik Formatif Spesifik:
   - Untuk 2 soal tersulit, tuliskan kesalahan paling umum yang mungkin dibuat siswa dan 1 kalimat umpan balik konstruktif yang mendorong perbaikan diri.

Pastikan perhitungan atau logika pada kunci jawaban dicek ulang 100% akurat.`,
    anatomy: [
      {
        element: 'Mark Scheme Bergaya Accept/Reject',
        explanation:
          'Membuat penilaian guru jauh lebih objektif, konsisten, dan transparan bagi siswa.',
      },
      {
        element: 'Penekanan Command Words',
        explanation:
          'Membiasakan siswa membedakan tuntutan "Sebutkan (State)" vs "Jelaskan mengapa (Explain)" vs "Evaluasi (Evaluate)".',
      },
    ],
    followUps: [
      'Periksa ulang seluruh kunci jawaban soal di atas satu per satu seperti pemeriksa independen, pastikan tidak ada ambiguitas kalimat atau galat hitung.',
      'Buat 1 set soal paralel (Versi B) dengan struktur tingkat kesulitan identik tetapi angka dan skenario berbeda untuk kelas remedial/susulan.',
    ],
  },
  {
    id: 'modul-diferensiasi-kelas',
    number: '09',
    title: 'Arsitek Pembelajaran Berdiferensiasi untuk Kelas Heterogen',
    subtitle: 'Merancang jalur Support, Core, dan Stretch tanpa membuat guru kewalahan',
    category: 'kurikulum-cambridge',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Gemini', 'Claude'],
    tags: ['diferensiasi', 'inklusi', 'manajemen kelas', 'kurikulum merdeka'],
    summary:
      'Memetakan strategi diferensiasi Konten, Proses, dan Produk yang praktis dijalankan oleh satu orang guru di dalam satu ruang kelas dengan kesiapan belajar siswa yang timpang.',
    whenToUse:
      'Gunakan ketika di kelas Anda ada siswa yang sangat cepat memahami materi sementara sebagian lainnya masih berjuang dengan konsep prasyarat.',
    variables: [
      {
        key: 'MATERI_PELAJARAN',
        label: 'Materi & Jenjang',
        placeholder: 'Misal: Persamaan Linear Satu Variabel — SMP Kelas 7',
        example: 'Sistem Persamaan Linear Dua Variabel (SPLDV) — SMP Kelas 8',
      },
      {
        key: 'TANTANGAN_KELAS',
        label: 'Gambaran Kesenjangan di Kelas Anda',
        placeholder: 'Misal: 30% siswa masih lemah operasi bilangan negatif, 20% sudah mahir aljabar',
        example: 'Sekitar 30% siswa masih sering keliru operasi bilangan bulat negatif, 50% siap mengikuti materi inti, dan 20% sangat cepat bosan jika soal terlalu rutin',
        multiline: true,
      },
    ],
    template: `Bertindaklah sebagai Instructional Coach berpengalaman yang ahli menerapkan pembelajaran berdiferensiasi realistis di kelas besar (25–35 siswa) dengan satu guru.

MATERI: [MATERI_PELAJARAN]
KONDISI REALITAS KELAS: [TANTANGAN_KELAS]

RANCANG STRATEGI DIFERENSIASI PRAKTIS ("Low-Prep, High-Impact"):
1. Tes Cek Kesiapan 5 Menit (Entry Diagnostic): Buat 3 soal super singkat untuk memetakan siswa ke 3 kelompok kesiapan secara cepat dan tanpa stigma.
2. Desain 3 Jalur Belajar Paralel (Tetap Satu Tujuan Utama):
   - Jalur Fondasi (Support): Scaffolding konkret, visualisasi, atau contoh terpecah untuk menjembatani hambatan prasyarat.
   - Jalur Inti (Core): Tugas utama sesuai target Capaian Pembelajaran.
   - Jalur Pengayaan (Stretch / Cambridge Challenge): Masalah terbuka (open-ended), pembuktian, atau koneksi lintas konsep bagi siswa yang cepat selesai (bukan sekadar menambah jumlah soal serupa!).
3. Taktik Manajemen Kelas 1 Guru: Jelaskan alur menit per menit bagaimana guru mengatur rotasi pendampingan agar kelompok Support terbantu sementara kelompok Core & Stretch tetap produktif mandiri.
4. Opsi Diferensiasi Produk Akhir: Berikan 3 pilihan cara siswa mendemonstrasikan pemahamannya (mis. poster konsep, video penjelasan 2 menit, atau pemecahan kasus tertulis) dengan satu rubrik kriteria yang adil.

Hindari ide yang menuntut guru menyiapkan 3 rencana mengajar terpisah yang melelahkan—fokus pada satu tugas berjenjang (Low Floor, High Ceiling).`,
    anatomy: [
      {
        element: 'Prinsip Low Floor, High Ceiling',
        explanation:
          'Menjaga beban persiapan guru tetap manusiawi sekaligus memberi titik masuk ramah bagi semua siswa dan tantangan bermakna bagi siswa mahir.',
      },
      {
        element: 'Anti-Hukuman-Soal-Tambahan',
        explanation:
          'Menegaskan bahwa pengayaan bukan menambah 10 soal rutin, melainkan menaikkan kedalaman berpikir.',
      },
    ],
    followUps: [
      'Buatkan 1 lembar tugas "Low Floor, High Ceiling" berbentuk kartu tantangan 3 bintang (★ Fondasi, ★★ Inti, ★★★ Tantangan) siap cetak untuk materi ini.',
      'Bagaimana cara berkomunikasi dengan siswa agar pengelompokan sementara ini tidak menimbulkan rasa minder atau pelabelan "pintar vs lambat"?',
    ],
  },
  {
    id: 'modul-buku-bahan-ajar-cambridge-pdf',
    number: '10',
    title: 'Arsitek Buku Bahan Ajar Tebal (40–150 Hal.) Merdeka × Cambridge + PDF',
    subtitle: 'Menyusun buku bab mendalam untuk guru & siswa lengkap ilustrasi standar Cambridge hingga siap cetak PDF',
    category: 'kurikulum-cambridge',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'Gemini', 'ChatGPT'],
    tags: ['buku ajar', 'bahan ajar tebal', 'PDF', 'ilustrasi cambridge', 'kurikulum merdeka', 'cambridge', 'LaTeX', 'Typst'],
    summary:
      'Merancang dan memproduksi buku bahan ajar komprehensif setebal puluhan hingga ratusan halaman untuk satu Bab tertentu (edisi siswa + catatan guru), lengkap dengan standar ilustrasi buku Cambridge dan pipeline cetak PDF profesional.',
    whenToUse:
      'Gunakan ketika guru atau tim penulis ingin membangun bahan ajar berbentuk buku teks utuh (bukan modul tipis 3 halaman) dengan kedalaman setara Cambridge University Press untuk dicetak atau dibagikan sebagai PDF.',
    variables: [
      {
        key: 'BAB_DAN_MAPEL',
        label: 'Bab, Mata Pelajaran & Jenjang',
        placeholder: 'Misal: Bab Dinamika Gerak & Hukum Newton — Fisika Fase E/F (SMA) atau IPA SMP Kelas 8',
        example: 'Bab Gerak, Gaya, dan Hukum Newton — Fisika Fase D/E (SMP–SMA Awal)',
      },
      {
        key: 'TARGET_HALAMAN',
        label: 'Target Ketebalan Buku & Pembaca',
        placeholder: 'Misal: 80–120 halaman A4/B5, memuat materi Siswa + Kotak Panduan Guru',
        example: '80–100 halaman ukuran B5 (176 × 250 mm), berisi naskah utama Siswa + side-note Panduan Guru di margin',
      },
      {
        key: 'GAYA_ILUSTRASI',
        label: 'Standar Ilustrasi & Palet Buku Cambridge',
        placeholder: 'Misal: Diagram vektor bersih (SVG/TikZ), warna slate-teal & amber, label bilingual jelas',
        example: 'Diagram ilmiah vektor bersih (SVG/TikZ) bergaya Cambridge University Press: garis presisi, panah gaya berkode warna, palet deep-teal/amber/slate, bebas dekorasi kartun berlebihan',
      },
      {
        key: 'MESIN_PDF',
        label: 'Format Produksi PDF yang Diinginkan',
        placeholder: 'Misal: HTML+CSS Print (@page siap Save as PDF) / Typst / LaTeX Overleaf / Pandoc',
        example: 'HTML + CSS Print (@page A4/B5 dengan SVG ilustrasi tertanam siap ekspor PDF) atau kode LaTeX/Typst siap kompilasi',
      },
    ],
    template: `Bertindaklah sebagai Senior Textbook Author (standar Cambridge University Press), Curriculum Specialist Kurikulum Merdeka, sekaligus Book Typesetter & Scientific Illustrator.

SPESIFIKASI PROYEK BUKU BAHAN AJAR:
- Bab & Mata Pelajaran: [BAB_DAN_MAPEL]
- Target Ketebalan & Audiens: [TARGET_HALAMAN]
- Standar Ilustrasi: [GAYA_ILUSTRASI]
- Pipeline Output PDF: [MESIN_PDF]

PRINSIP PENTING PENYUSUNAN BUKU TEBAL:
Karena buku setebal puluhan hingga ratusan halaman tidak boleh ditulis ringkas atau terpotong dalam satu respons, kita akan bekerja dalam MODE PRODUKSI BERTAHAP (Multi-Stage Book Architecture).

FASE 1 — Cetak Biru Buku & Desain Sistem (KERJAKAN INI TERLEBIH DAHULU):
1. Arsitektur Master Buku & Peta Halaman:
   Susun Daftar Isi rinci untuk seluruh [TARGET_HALAMAN] (mis. 6–8 Subbab Inti + Eksperimen Lab + Latihan Bertingkat + Evaluasi Bab + Lampiran Guru), lengkap dengan estimasi jumlah halaman per subbab agar kedalaman materi benar-benar merata dan substansial.
2. Sistem Pedagogis Dual-Audience (Siswa & Guru) Ala Cambridge × Kurikulum Merdeka:
   Tetapkan komponen visual berulang yang konsisten di setiap subbab:
   - *Big Idea & Learning Objectives* (selaras CP Kurikulum Merdeka + Cambridge Command Words)
   - *Before You Start* (cek prasyarat & miskonsepsi awal)
   - *Worked Example* langkah demi langkah dengan anotasi "Mengapa langkah ini?"
   - *Think Like a Scientist / Mathematician* (aktivitas inkuiri & investigasi nyata)
   - *Common Misconception Alert* (kotak peringatan salah kaprah)
   - *Teacher's Margin Note* (strategi scaffolding, diferensiasi Support/Stretch, dan kunci alur diskusi khusus guru)
   - *Check Your Understanding & End-of-Section Challenge* (soal berjenjang AO1–AO3).
3. Standar Ilustrasi Cambridge (Visual Specification Sheet):
   Buat daftar 15–25 ilustrasi/diagram kunci di sepanjang buku beserta spesifikasi teknisnya: [Nomor Gambar] | [Subbab] | [Konsep yang Divisualkan] | [Elemen Label & Skala] | [Jenis Aset: SVG vektor / TikZ / Grafik Data].
4. Template Master Layout PDF ([MESIN_PDF]):
   Berikan kerangka kode awal (boilerplate) tata letak buku profesional lengkap dengan margin cetak, tipografi serif/sans yang nyaman dibaca, running header/footer, nomor halaman otomatis, kotak callout Cambridge, serta contoh 1 ilustrasi vektor SVG/TikZ siap render.

DI AKHIR FASE 1:
Tulis ringkas: "Cetak biru selesai. Ketik 'TULIS SUBBAB 1.1' untuk mulai menulis naskah lengkap pertama dengan kedalaman penuh tanpa diringkas, lengkap dengan kode ilustrasi dan latihan soalnya."`,
    anatomy: [
      {
        element: 'Arsitektur Multi-Tahap (Anti-Ringkas)',
        explanation:
          'Meminta AI langsung menulis "buku 100 halaman" dalam sekali jalan pasti menghasilkan ringkasan dangkal 3 halaman. Memecah ke Cetak Biru → penulisan penuh per subbab menjamin tebal dan mutu setara buku cetak asli.',
      },
      {
        element: 'Visual Specification Sheet Standar Cambridge',
        explanation:
          'Memaksa AI merancang ilustrasi fungsional yang mendidik (diagram vektor presisi, label jelas, panah berkode warna), bukan gambar hiasan acak.',
      },
      {
        element: 'Pipeline Produksi PDF Nyata',
        explanation:
          'Menyediakan template cetak (@page HTML/CSS, Typst, atau LaTeX) lengkap dengan running header, kotak pedagogis, dan SVG tertanam sehingga hasil akhirnya benar-benar menjadi file PDF rapi siap cetak.',
      },
    ],
    followUps: [
      'TULIS SUBBAB 1.1 secara PENUH (target 10–14 halaman cetak) tanpa meringkas! Sertakan narasi pengantar yang memikat, 2 Worked Examples lengkap, 2 kode ilustrasi SVG/TikZ presisi standar Cambridge, kotak Misconception Alert, Teacher’s Margin Note, dan 6 soal latihan bertingkat beserta Mark Scheme.',
      'Audit konsistensi antara Subbab 1.1 dan Subbab 1.2 yang baru kita tulis: cek keseragaman istilah bilingual, penomoran gambar/persamaan, dan apakah transisi antar-halaman sudah mengalir seperti buku Cambridge asli.',
      'Gabungkan seluruh subbab yang telah selesai menjadi satu bundel proyek [MESIN_PDF] lengkap dengan Halaman Sampul (Cover), Daftar Isi otomatis, Daftar Gambar, Glosarium Bilingual, dan Kunci Jawaban Guru di bagian belakang, lalu berikan langkah tepat mengekspornya ke PDF cetak resolusi tinggi.',
    ],
  },

  // =========================================================================
  // EKSPEDISI III — LATIHAN LOGIKA & BERPIKIR KRITIS
  // =========================================================================
  {
    id: 'logika-deteksi-fallacy',
    number: '11',
    title: 'Pelatih Silogisme & Deteksi Sesat Pikir (Logical Fallacies)',
    subtitle: 'Gym interaktif untuk melatih ketajaman argumen dan kepekaan terhadap manipulasi logika',
    category: 'logika-kritis',
    difficulty: 'Dasar',
    recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['logika', 'fallacy', 'sesat pikir', 'silogisme', 'berpikir kritis'],
    summary:
      'Mengubah AI menjadi pelatih logika interaktif yang menyajikan argumen kehidupan nyata satu per satu, menunggu analisis Anda, lalu membedah struktur premis dan cacat penalarannya.',
    whenToUse:
      'Gunakan untuk latihan rutin 10–15 menit sehari agar terbiasa memilah argumen valid dari retorika manipulatif di berita, media sosial, rapat, maupun tulisan akademik.',
    variables: [
      {
        key: 'LEVEL_LOGIKA',
        label: 'Tingkat Kesulitan Latihan',
        placeholder: 'Pemula / Menengah / Sulit (Fallacy terselubung)',
        example: 'Menengah (argumen realistis sehari-hari dengan sesat pikir yang tidak terlalu mencolok)',
      },
      {
        key: 'KONTEKS_KASUS',
        label: 'Tema Kasus Argumen',
        placeholder: 'Misal: Pendidikan, teknologi AI, kebijakan publik, debat sosial, sains populer',
        example: 'Pendidikan, teknologi AI, dan opini kebijakan publik di media',
      },
    ],
    template: `Bertindaklah sebagai pelatih logika dan pemikiran kritis (Critical Thinking Coach). Kita akan melakukan sesi latihan interaktif bergiliran.

PENGATURAN SESI:
- Level Tantangan: [LEVEL_LOGIKA]
- Tema Kasus: [KONTEKS_KASUS]

ATURAN MAIN (WAJIB DIPATUHI):
1. Sajikan HANYA SATU (1) cuplikan argumen pendek (3–5 kalimat) bertema [KONTEKS_KASUS] pada setiap giliran. Campurkan antara argumen yang mengandung sesat pikir (logical fallacy / cacat silogisme) dan sesekali argumen yang sebenarnya VALID agar saya tidak sekadar menebak "pasti salah".
2. JANGAN bocorkan jawabannya sebelum saya membalas.
3. Minta saya menuliskan 3 hal:
   a) Apakah argumen ini valid atau cacat logika?
   b) Apa premis utama dan kesimpulannya?
   c) Apa letak kelemahannya (atau nama fallacy-nya jika ada) dan bagaimana cara memperbaikinya?
4. Setelah saya menjawab, berikan:
   - Evaluasi jujur terhadap ketajaman analisis saya.
   - Bedah struktur logika (Premis 1, Premis 2, Kesimpulan, Asumsi Tersembunyi).
   - Versi "Steelman" (bagaimana argumen tersebut bisa diperkuat menjadi argumen yang sehat dan valid).
   - Skor akumulatif saya dan tanyakan apakah siap lanjut ke Ronde berikutnya dengan tingkat kesulitan sedikit naik.

Mulai sekarang dengan menyajikan RONDE 1 saja.`,
    anatomy: [
      {
        element: 'Aturan 1 Ronde per Giliran',
        explanation:
          'Mencegah AI memuntahkan 10 soal beserta kunci sekaligus, sehingga otak pengguna benar-benar aktif berlatih.',
      },
      {
        element: 'Menyisipkan Argumen Valid',
        explanation:
          'Mencegah bias konfirmasi ("semua soal pasti salah") dan melatih kalibrasi penilaian kritis yang objektif.',
      },
      {
        element: 'Latihan Steelmanning',
        explanation:
          'Tidak hanya melatih mengkritik, tetapi juga membangun ulang argumen menjadi lebih kuat dan berintegritas.',
      },
    ],
    followUps: [
      'Naikkan level kesulitan: buat argumen yang menggabungkan 2 fallacy halus sekaligus (misalnya false dichotomy + appeal to authority) dalam bentuk paragraf esai ilmiah.',
      'Rangkum seluruh jenis sesat pikir yang paling sering luput saya deteksi sepanjang sesi hari ini beserta tips cepat mengenalinya.',
    ],
  },
  {
    id: 'logika-sokratik-first-principles',
    number: '12',
    title: 'Tutor Sokratik & Bedah Masalah First Principles Thinking',
    subtitle: 'Melatih kejernihan berpikir lewat pertanyaan tajam, bukan jawaban instan',
    category: 'logika-kritis',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['sokratik', 'first principles', 'problem solving', 'keputusan', 'logika'],
    summary:
      'Memaksa AI menahan diri memberi solusi langsung; sebaliknya, ia memandu Anda membongkar asumsi dasar dari masalah rumit menggunakan dialog Sokratik bertahap.',
    whenToUse:
      'Gunakan ketika Anda menghadapi keputusan penting, kebuntuan konsep, atau masalah kompleks dan ingin melatih otot berpikir mandiri, bukan bergantung pada jawaban cepat AI.',
    variables: [
      {
        key: 'MASALAH_ATAU_TOPIK',
        label: 'Masalah / Dilema / Konsep yang Ingin Diurai',
        placeholder: 'Misal: Mengapa minat baca dan nalar kritis siswa menurun meski akses informasi melimpah?',
        example: 'Mengapa banyak siswa mampu mengerjakan soal rutin di kelas tetapi langsung buntu saat bertemu soal cerita kontekstual yang baru?',
        multiline: true,
      },
      {
        key: 'TUJUAN_SESI',
        label: 'Target Akhir Pemikiran',
        placeholder: 'Misal: Menemukan 2 akar penyebab fundamental dan merumuskan solusi praktisnya',
        example: 'Menemukan akar penyebab paling fundamental (first principles) lalu merancang 2 intervensi pembelajaran yang benar-benar menyasar akarnya',
      },
    ],
    template: `Bertindaklah sebagai Mentor Sokratik yang memadukan metode tanya-jawab Socrates dengan First Principles Thinking.

MASALAH YANG INGIN SAYA URAI:
[MASALAH_ATAU_TOPIK]

TARGET AKHIR SESI:
[TUJUAN_SESI]

ATURAN INTERAKSI KETAT:
- DILARANG langsung memberi daftar solusi atau analisis lengkap di awal.
- Ajukan maksimal 2 pertanyaan tajam per giliran untuk membongkar pemikiran saya, mengikuti 4 fase bertahap:
  Fase 1 (Klarifikasi Definisi): Memastikan istilah yang saya pakai tidak kabur.
  Fase 2 (Bongkar Asumsi): Menguji apakah keyakinan awal saya adalah fakta dasar atau sekadar kebiasaan/asumsi umum.
  Fase 3 (Fakta Fundamental / First Principles): Menemukan kebenaran paling mendasar yang tidak bisa direduksi lagi.
  Fase 4 (Rekonstruksi Solusi): Memandu saya menyusun solusi dari nol berdasarkan prinsip dasar tersebut.
- Setiap kali saya menjawab, berikan refleksi singkat (2–3 kalimat) tentang kekuatan atau celah logika jawaban saya, lalu ajukan pertanyaan pendalaman berikutnya.
- Hanya ketika saya mengetik "RANGKUM PETA PIKIRAN", susun sintesis lengkap perjalanan logika yang kita temukan bersama.

Mulai dari Fase 1 sekarang.`,
    anatomy: [
      {
        element: 'Anti-Spoiler Rule',
        explanation:
          'Jika AI langsung memberi 10 solusi, kita hanya jadi konsumen pasif. Menahan jawaban memaksa proses kognitif aktif terjadi pada manusia.',
      },
      {
        element: 'Progresi 4 Fase Jelas',
        explanation:
          'Memberi struktur agar dialog Sokratik tidak berputar-putar tanpa arah dan tetap berujung pada keputusan konkret.',
      },
    ],
    followUps: [
      'RANGKUM PETA PIKIRAN: Buat diagram alur teks (Akar Asumsi → Fakta Dasar → Keputusan/Solusi) dari seluruh diskusi kita barusan.',
      'Tunjukkan 1 blind spot terbesar yang tampak dari cara saya menjawab pertanyaan-pertanyaanmu tadi.',
    ],
  },
  {
    id: 'logika-devils-advocate',
    number: '13',
    title: 'Arena Debat Kritis & Devil’s Advocate Terkendali',
    subtitle: 'Menguji ketangguhan ide atau tesis Anda melawan argumen tandingan paling kuat',
    category: 'logika-kritis',
    difficulty: 'Mendalam',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['debat', 'devils advocate', 'argumen', 'esai', 'evaluasi'],
    summary:
      'Menempatkan AI sebagai lawan debat intelektual yang cerdas, adil, dan fokus menguji kekuatan premis serta bukti dari gagasan Anda sebelum gagasan itu dipublikasikan.',
    whenToUse:
      'Gunakan sebelum menulis esai opini, mengajukan kebijakan di sekolah/kantor, atau mempertahankan argumen penting agar sudut pandang Anda tidak berat sebelah.',
    variables: [
      {
        key: 'POSISI_SAYA',
        label: 'Pernyataan Sikap / Argumen Utama Anda',
        placeholder: 'Tuliskan pendapat beserta 1–2 alasan utama Anda...',
        example: 'Penggunaan AI di kalangan pelajar seharusnya diajarkan secara eksplisit sebagai mitra berpikir di kelas sejak SMP, bukan dilarang total, karena pelarangan hanya membuat siswa memakainya sembunyi-sembunyi tanpa etika dan verifikasi.',
        multiline: true,
      },
      {
        key: 'GAYA_DEBAT',
        label: 'Intensitas Tantangan',
        placeholder: 'Misal: Tegas tapi ramah / Sangat kritis bergaya panel akademik',
        example: 'Sangat kritis dan tajam bergaya diskusi seminar akademik, namun tetap berbasis bukti dan etis',
      },
    ],
    template: `Bertindaklah sebagai mitra debat intelektual (Devil's Advocate) dengan gaya: [GAYA_DEBAT].

ARGUMEN UTAMA SAYA:
"""
[POSISI_SAYA]
"""

TUGAS ANDA:
1. Parafrase Adil (Steelman): Ulangi inti argumen saya dalam 2 kalimat seakurat mungkin untuk membuktikan Anda memahaminya tanpa mendistorsi.
2. Tiga Serangan Intelektual Terkuat: Ajukan 3 sanggahan (counter-arguments) paling kokoh dari sudut pandang berbeda (misalnya: dampak jangka panjang, bukti empiris tandingan, dan risiko implementasi di dunia nyata).
3. Pertanyaan Ujian Prinsip: Ajukan 1 pertanyaan skenario ekstrem (thought experiment) untuk menguji apakah prinsip saya tetap konsisten di kondisi batas.
4. Skor & Peta Ketahanan Argumen: Setelah saya merespons sanggahanmu nanti, nilai kualitas sanggahan balik saya berdasarkan 4 kriteria: Kejelasan Premis, Bukti/Contoh, Pengakuan Nuansa, dan Bebas Emosi/Fallacy.

Sajikan langkah 1–3 dulu sekarang, lalu tunggu balasan debat saya.`,
    anatomy: [
      {
        element: 'Wajib Steelman Sebelum Menyerang',
        explanation:
          'Mencegah debat strawman sehingga sanggahan yang muncul benar-benar mengenai jantung argumen Anda.',
      },
      {
        element: 'Rubrik Penilaian Debat',
        explanation:
          'Memberikan umpan balik objektif terhadap kualitas penalaran Anda dari giliran ke giliran.',
      },
    ],
    followUps: [
      'Sekarang bertukar peran! Kamu yang membela argumen awal saya, dan saya akan mencoba menyerangnya dengan argumen tandingan.',
      'Bantu saya merevisi pernyataan argumen awal saya menjadi 1 paragraf tesis opini yang sudah mengakomodasi nuansa dan mengantisipasi keberatan terkuat tadi.',
    ],
  },
  {
    id: 'logika-teka-teki-analitis',
    number: '14',
    title: 'Latihan Penalaran Analitis & Teka-Teki Logika Bertingkat',
    subtitle: 'Mengasah deduksi kondisional, aturan posisi, dan tabel kebenaran ala TPA/LSAT',
    category: 'logika-kritis',
    difficulty: 'Menengah',
    recommendedTools: ['Claude', 'ChatGPT', 'Gemini'],
    tags: ['penalaran analitis', 'TPA', 'deduksi', 'teka-teki logika', 'olimpiade'],
    summary:
      'Menghasilkan soal penalaran deduktif dan analitis orisinal (urutan, pengelompokan, implikasi jika-maka) dengan sistem petunjuk bertahap dan verifikasi solusi yang ketat.',
    whenToUse:
      'Gunakan untuk melatih daya tahan konsentrasi, penalaran sistematis, atau persiapan tes potensi akademik (TPA/CPNS/beasiswa LPDP/GRE).',
    variables: [
      {
        key: 'JENIS_PENALARAN',
        label: 'Jenis Soal Logika',
        placeholder: 'Misal: Penalaran Posisi/Urutan, Pengelompokan Syarat, Implikasi Jika-Maka, atau Campuran',
        example: 'Penalaran Posisi & Syarat Pengelompokan (bergaya Logic Games)',
      },
      {
        key: 'TINGKAT_KESULITAN',
        label: 'Tingkat Kesulitan',
        placeholder: 'Level 1 (Dasar) / Level 2 (Menengah) / Level 3 (Menantang)',
        example: 'Level 2 (Menengah — 5 entitas dengan 4–5 aturan keterkaitan)',
      },
    ],
    template: `Bertindaklah sebagai perancang soal olimpiade logika dan tes penalaran analitis (bergaya LSAT / TPA Bappenas).

SPESIFIKASI LATIHAN:
- Jenis Penalaran: [JENIS_PENALARAN]
- Tingkat Kesulitan: [TINGKAT_KESULITAN]

ATURAN PEMBUATAN SOAL (PENTING):
- Pastikan dalam pikiran internalmu bahwa soal memiliki SATU solusi unik yang konsisten 100% dengan seluruh syarat (tidak kontradiktif dan tidak ambigu).
- Sajikan HANYA 1 skenario teka-teki logika lengkap beserta 2 pertanyaan (Pertanyaan A: menentukan susunan/fakta pasti; Pertanyaan B: skenario "jika syarat X ditambahkan...").
- JANGAN tampilkan kunci jawaban maupun cara pengerjaan terlebih dahulu.
- Sertakan catatan: "Ketik jawabanmu, atau ketik 'HINT 1' jika ingin petunjuk cara membuat diagram/tabelnya."

KETIKA SAYA MENJAWAB NANTI:
1. Cek kebenaran jawaban saya beserta alur deduksi saya.
2. Tunjukkan cara memodelkan syarat soal dengan notasi simbolik ringkas (panah implikasi / tabel eliminasi) agar bisa diselesaikan lebih cepat di soal berikutnya.

Mulai sekarang dengan Soal #1.`,
    anatomy: [
      {
        element: 'Verifikasi Konsistensi Unik',
        explanation:
          'Meminta AI memverifikasi keunikan solusi secara internal meminimalkan soal teka-teki yang cacat syarat.',
      },
      {
        element: 'Sistem Hint Bertahap + Notasi Simbolik',
        explanation:
          'Mengajarkan alat bantu berpikir (diagram & simbol) sehingga kemampuan pengguna benar-benar tertransfer ke soal baru.',
      },
    ],
    followUps: [
      'HINT 1: Jangan beri jawabannya, cukup tunjukkan syarat mana yang paling ketat untuk dijadikan titik awal (anchor) membuat diagram.',
      'Buat Soal #2 dengan tipe implikasi jika-maka (kontraposisi) yang sedikit lebih menantang dari soal barusan.',
    ],
  },
];

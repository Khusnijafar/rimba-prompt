export interface ComparisonScenario {
  id: string;
  label: string;
  weakPrompt: string;
  weakResultNote: string;
  strongPrompt: string;
  strongResultNote: string;
}

export const COMPARISON_SCENARIOS: ComparisonScenario[] = [
  {
    id: 'tesis',
    label: 'Tesis Kualitatif',
    weakPrompt: 'Buatkan rumusan masalah dan pertanyaan wawancara untuk tesis kualitatif tentang guru IPA.',
    weakResultNote:
      'Hasilnya terlalu generik, sering tercampur istilah kuantitatif ("seberapa efektif..."), pertanyaan wawancara cenderung tertutup (ya/tidak), dan tidak selaras dengan tradisi fenomenologi atau studi kasus.',
    strongPrompt: `Bertindaklah sebagai Profesor Metodologi Kualitatif (Fenomenologi Interpretatif).
Konteks: 6 guru IPA SMP di daerah terpencil yang mengajar inkuiri dengan alat sederhana.
Tugas:
1. Buat 1 pertanyaan sentral & 3 sub-pertanyaan terbuka ("bagaimana/mengapa") — HINDARI kata "pengaruh/efektivitas".
2. Turunkan menjadi 6 pertanyaan wawancara pemicu cerita konkret ("Ceritakan satu momen...") lengkap dengan 2 probing netral.
Batasan: Jangan mengarang sitasi jurnal fiktif.`,
    strongResultNote:
      'AI langsung mengunci paradigma fenomenologi, menghasilkan pertanyaan terbuka yang menggali pengalaman hidup (lived experience), bebas dari jebakan leading questions, dan aman dari sitasi palsu.',
  },
  {
    id: 'modul',
    label: 'Kurikulum Merdeka × Cambridge',
    weakPrompt: 'Buat modul ajar Fisika kelas 8 materi tekanan Kurikulum Merdeka pakai metode Cambridge.',
    weakResultNote:
      'AI biasanya hanya menempelkan kata "Cambridge" di judul, sementara isi pembelajarannya tetap ceramah biasa tanpa miskonsepsi, tanpa siklus Active Inquiry, dan tanpa rubrik asesmen formatif yang terukur.',
    strongPrompt: `Bertindaklah sebagai Curriculum Designer Kurikulum Merdeka & Cambridge Active Learning.
Unit: IPA Fase D Kelas 8 — Tekanan Zat (2×40 menit, alat sederhana).
Rancang:
1. Tujuan Pembelajaran dengan Cambridge Command Words (Describe, Explain, Predict) + daftar miskonsepsi umum siswa.
2. Alur Starter (Predict-Observe-Explain) → Eksplorasi Berdiferensiasi (Support & Stretch) → Exit Ticket.
3. Rubrik KKTP 4 tingkat yang operasional.`,
    strongResultNote:
      'Menghasilkan skenario kelas yang benar-benar hidup: siswa menduga dan menyelidiki sendiri, miskonsepsi diantisipasi di awal, ada jalur diferensiasi realistis, dan guru punya rubrik penilaian presisi.',
  },
  {
    id: 'logika-hitung',
    label: 'Logika & Numerasi',
    weakPrompt: 'Ajari saya latihan logika dan hitung cepat biar pintar.',
    weakResultNote:
      'AI langsung memuntahkan artikel teori panjang atau 10 soal sekaligus lengkap dengan jawabannya di bawah—Anda hanya membaca sekilas tanpa benar-benar melatih otot berpikir.',
    strongPrompt: `Bertindaklah sebagai Pelatih Mental Math & Penalaran Analitis.
Aturan Sesi:
1. Berikan HANYA 1 soal per giliran — JANGAN tampilkan jawabannya sebelum saya membalas.
2. Setelah saya jawab, koreksi dan ajarkan 1 trik dekomposisi angka dalam maks 3 baris.
3. Jika benar 2× beruntun, naikkan tingkat kesulitan secara otomatis.`,
    strongResultNote:
      'Mengubah AI dari "mesin pemberi contekan" menjadi mentor pribadi yang menjaga otak Anda tetap aktif, adaptif, dan menguasai strategi berpikir yang bisa dipakai mandiri.',
  },
];

import type { CategoryMeta, PromptEntry } from '../types/prompt';
import { PROMPTS_PART_1 } from './promptsPart1';
import { PROMPTS_PART_2 } from './promptsPart2';
import { PROMPTS_PART_3 } from './promptsPart3';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tesis-kualitatif',
    label: 'Tesis & Riset Kualitatif',
    shortLabel: 'Tesis Kualitatif',
    expeditionCode: 'Pos I',
    description:
      'Rumusan masalah, pedoman wawancara mendalam, koding tematik, triangulasi, hingga simulasi sidang penguji.',
    mapCoords: { x: 92, y: 96 },
  },
  {
    id: 'kurikulum-cambridge',
    label: 'Kurikulum Merdeka × Cambridge',
    shortLabel: 'Merdeka × Cam',
    expeditionCode: 'Pos II',
    description:
      'Modul ajar terintegrasi CP & Active Inquiry, LKPD investigasi, soal HOTS command words, diferensiasi kelas, dan buku ajar tebal PDF.',
    mapCoords: { x: 226, y: 88 },
  },
  {
    id: 'filsafat-pend-fisika',
    label: 'Filsafat Pendidikan Fisika (S1–S3)',
    shortLabel: 'Filsafat Fisika',
    expeditionCode: 'Pos III',
    description:
      'Pertanyaan filosofis ontologi–epistemologi–aksiologi untuk mahasiswa S1, dialektika pedagogi S2, paradigma disertasi S3, dan eksperimen pikiran.',
    mapCoords: { x: 374, y: 92 },
  },
  {
    id: 'logika-kritis',
    label: 'Logika & Berpikir Kritis',
    shortLabel: 'Kompas Logika',
    expeditionCode: 'Pos IV',
    description:
      'Deteksi sesat pikir (fallacy), dialog Sokratik First Principles, arena debat Devil’s Advocate, dan teka-teki analitis.',
    mapCoords: { x: 452, y: 174 },
  },
  {
    id: 'iq-eq',
    label: 'Mengasah IQ & EQ',
    shortLabel: 'Asah IQ & EQ',
    expeditionCode: 'Pos V',
    description:
      'Latihan penalaran cair (fluid intelligence), working memory, refleksi regulasi emosi, dan simulasi komunikasi empatik-asertif.',
    mapCoords: { x: 312, y: 182 },
  },
  {
    id: 'numerasi-hitung',
    label: 'Numerasi & Hitung-Hitungan',
    shortLabel: 'Numerasi',
    expeditionCode: 'Pos VI',
    description:
      'Pelatih mental math adaptif, pemecahan soal cerita Polya, intuisi visual konsep matematika, dan diagnosa miskonsepsi.',
    mapCoords: { x: 158, y: 188 },
  },
  {
    id: 'bahasa-inggris',
    label: 'Bahasa Inggris Aktif',
    shortLabel: 'Bahasa Inggris',
    expeditionCode: 'Pos VII',
    description:
      'Roleplay percakapan real-life, coach esai akademik IELTS/jurnal, nuansa grammar kontekstual, dan kolokasi aktif.',
    mapCoords: { x: 224, y: 274 },
  },
  {
    id: 'strategi-riset',
    label: 'Meta-Prompt & Strategi Belajar',
    shortLabel: 'Meta-Prompt',
    expeditionCode: 'Pos VIII',
    description:
      'Arsitek pembuat prompt baru, matriks sintesis literatur ilmiah, dan peta belajar mandiri 30 hari.',
    mapCoords: { x: 392, y: 282 },
  },
];

export const CURATED_PROMPTS: PromptEntry[] = [
  ...PROMPTS_PART_1,
  ...PROMPTS_PART_2,
  ...PROMPTS_PART_3,
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.id, cat]),
);

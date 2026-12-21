import type { CategoryMeta, PromptEntry } from '../types/prompt';
import { PROMPTS_PART_1 } from './promptsPart1';
import { PROMPTS_PART_2 } from './promptsPart2';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tesis-kualitatif',
    label: 'Tesis & Riset Kualitatif',
    shortLabel: 'Tesis Kualitatif',
    expeditionCode: 'Pos I',
    description:
      'Rumusan masalah, pedoman wawancara mendalam, koding tematik, triangulasi, hingga simulasi sidang penguji.',
    mapCoords: { x: 105, y: 112 },
  },
  {
    id: 'kurikulum-cambridge',
    label: 'Kurikulum Merdeka × Cambridge',
    shortLabel: 'Merdeka × Cam',
    expeditionCode: 'Pos II',
    description:
      'Modul ajar terintegrasi CP & Active Inquiry, LKPD investigasi, soal HOTS command words, dan diferensiasi kelas.',
    mapCoords: { x: 252, y: 122 },
  },
  {
    id: 'logika-kritis',
    label: 'Logika & Berpikir Kritis',
    shortLabel: 'Kompas Logika',
    expeditionCode: 'Pos III',
    description:
      'Deteksi sesat pikir (fallacy), dialog Sokratik First Principles, arena debat Devil’s Advocate, dan teka-teki analitis.',
    mapCoords: { x: 412, y: 115 },
  },
  {
    id: 'numerasi-hitung',
    label: 'Numerasi & Hitung-Hitungan',
    shortLabel: 'Numerasi',
    expeditionCode: 'Pos IV',
    description:
      'Pelatih mental math adaptif, pemecahan soal cerita Polya, intuisi visual konsep matematika, dan diagnosa miskonsepsi.',
    mapCoords: { x: 382, y: 222 },
  },
  {
    id: 'bahasa-inggris',
    label: 'Bahasa Inggris Aktif',
    shortLabel: 'Bahasa Inggris',
    expeditionCode: 'Pos V',
    description:
      'Roleplay percakapan real-life, coach esai akademik IELTS/jurnal, nuansa grammar kontekstual, dan kolokasi aktif.',
    mapCoords: { x: 212, y: 268 },
  },
  {
    id: 'strategi-riset',
    label: 'Meta-Prompt & Strategi Belajar',
    shortLabel: 'Meta-Prompt',
    expeditionCode: 'Pos VI',
    description:
      'Arsitek pembuat prompt baru, matriks sintesis literatur ilmiah, dan peta belajar mandiri 30 hari.',
    mapCoords: { x: 315, y: 316 },
  },
];

export const CURATED_PROMPTS: PromptEntry[] = [...PROMPTS_PART_1, ...PROMPTS_PART_2];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.id, cat]),
);

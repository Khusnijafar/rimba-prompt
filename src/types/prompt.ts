export type CategoryId =
  | 'tesis-kualitatif'
  | 'kurikulum-cambridge'
  | 'filsafat-pend-fisika'
  | 'logika-kritis'
  | 'iq-eq'
  | 'numerasi-hitung'
  | 'bahasa-inggris'
  | 'strategi-riset';

export type DifficultyLevel = 'Dasar' | 'Menengah' | 'Mendalam';

export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  example: string;
  multiline?: boolean;
}

export interface PromptAnatomyItem {
  element: string;
  explanation: string;
}

export interface PromptEntry {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: CategoryId;
  difficulty: DifficultyLevel;
  recommendedTools: string[];
  tags: string[];
  summary: string;
  whenToUse: string;
  template: string;
  variables: PromptVariable[];
  anatomy: PromptAnatomyItem[];
  followUps: string[];
  isCustom?: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  expeditionCode: string;
  description: string;
  mapCoords: { x: number; y: number };
}

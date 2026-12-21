import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { CATEGORIES } from '../data/prompts';
import type { CategoryId, DifficultyLevel, PromptEntry } from '../types/prompt';

interface CreatePromptModalProps {
  onClose: () => void;
  onCreate: (entry: PromptEntry) => void;
  nextNumber: string;
}

function extractVariablesFromTemplate(template: string) {
  const seen = new Set<string>();
  const matches = template.matchAll(/\[([A-Z0-9_]+)\]/g);
  const vars: PromptEntry['variables'] = [];
  for (const m of matches) {
    const key = m[1];
    if (!seen.has(key)) {
      seen.add(key);
      const label = key
        .split('_')
        .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
        .join(' ');
      vars.push({
        key,
        label,
        placeholder: `Masukkan ${label.toLowerCase()}...`,
        example: `Contoh ${label.toLowerCase()}`,
        multiline: key.includes('DRAF') || key.includes('TEKS') || key.includes('KUTIPAN'),
      });
    }
  }
  return vars;
}

export const CreatePromptModal: React.FC<CreatePromptModalProps> = ({
  onClose,
  onCreate,
  nextNumber,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryId>('strategi-riset');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Menengah');
  const [summary, setSummary] = useState('');
  const [template, setTemplate] = useState(
    `Bertindaklah sebagai [PERAN_AHLI].\n\nKONTEKS:\n[KONTEKS_MASALAH]\n\nTUGAS:\n1. Analisis masalah di atas secara bertahap.\n2. Berikan hasil dalam format yang ringkas dan siap dipraktikkan.\n\nBATASAN:\nJangan mengarang fakta atau sumber yang tidak pasti.`,
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const detectedVars = extractVariablesFromTemplate(template);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !template.trim()) {
      setError('Judul dan isi template prompt wajib diisi.');
      return;
    }

    const entry: PromptEntry = {
      id: `custom-${Date.now()}`,
      number: nextNumber,
      title: title.trim(),
      subtitle: 'Catatan prompt pribadi di Jurnal Rimba Anda',
      category,
      difficulty,
      recommendedTools: ['ChatGPT', 'Claude', 'Gemini'],
      tags: ['prompt pribadi', 'custom'],
      summary:
        summary.trim() ||
        'Prompt kustom yang Anda rangkai sendiri dan tersimpan lokal di peramban Anda.',
      whenToUse:
        'Prompt pribadi dari koleksi Anda sendiri — bisa disunting atau diekspor sebagai cadangan JSON kapan saja.',
      template: template.trim(),
      variables: detectedVars,
      anatomy: [
        {
          element: 'Prompt Pribadi Terstruktur',
          explanation:
            'Gunakan tanda kurung siku HURUF_BESAR seperti [TOPIK_ANDA] di dalam template agar otomatis berubah menjadi kolom isian interaktif.',
        },
      ],
      followUps: [
        'Tinjau ulang hasil jawabanmu barusan: bagian mana yang masih bisa diperdalam atau dibuat lebih spesifik dengan contoh nyata?',
      ],
      isCustom: true,
    };

    onCreate(entry);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-prompt-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="workbench-modal create-modal">
        <div className="workbench-header">
          <div>
            <div className="workbench-kicker">
              <span>[Jurnal Lapangan Pribadi]</span>
              <span>·</span>
              <span>Tersimpan otomatis di browser Anda</span>
            </div>
            <h2 id="create-prompt-title" className="workbench-title">
              Catat Prompt Andalan Baru
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Tutup form"
          >
            <X size={18} />
          </button>
        </div>

        <form className="create-form" onSubmit={handleSubmit}>
          {error && (
            <div
              style={{
                padding: '0.7rem 0.9rem',
                background: '#F7E4DF',
                border: '1px solid #D99B8C',
                borderRadius: 5,
                color: '#8B3522',
                fontSize: '0.84rem',
              }}
            >
              {error}
            </div>
          )}

          <div className="var-field">
            <label className="var-label" htmlFor="cp-title">
              Judul Prompt
            </label>
            <input
              id="cp-title"
              className="var-input"
              placeholder="Misal: Reviewer Abstrak Jurnal Pendidikan Fisika"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="var-field">
              <label className="var-label" htmlFor="cp-category">
                Pos Ekspedisi (Kategori)
              </label>
              <select
                id="cp-category"
                className="var-input"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="var-field">
              <label className="var-label" htmlFor="cp-diff">
                Tingkat Kedalaman
              </label>
              <select
                id="cp-diff"
                className="var-input"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              >
                <option value="Dasar">Dasar</option>
                <option value="Menengah">Menengah</option>
                <option value="Mendalam">Mendalam</option>
              </select>
            </div>
          </div>

          <div className="var-field">
            <label className="var-label" htmlFor="cp-summary">
              Kegunaan Singkat
            </label>
            <input
              id="cp-summary"
              className="var-input"
              placeholder="Jelaskan dalam 1 kalimat masalah apa yang diselesaikan prompt ini..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className="var-field">
            <label className="var-label" htmlFor="cp-template">
              <span>Isi Template Prompt</span>
              <span className="var-token">Gunakan [NAMA_VARIABEL] untuk isian otomatis</span>
            </label>
            <textarea
              id="cp-template"
              className="var-textarea"
              style={{ minHeight: 170, fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}
              value={template}
              onChange={(e) => {
                setTemplate(e.target.value);
                setError('');
              }}
              required
            />
            {detectedVars.length > 0 && (
              <div style={{ fontSize: '0.78rem', color: 'var(--forest-sage)' }}>
                Variabel terdeteksi otomatis:{' '}
                {detectedVars.map((v) => `[${v.key}]`).join(', ')}
              </div>
            )}
          </div>

          <div className="wb-footer-actions" style={{ paddingTop: '0.4rem' }}>
            <button type="button" className="btn-card-copy" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-copy-large">
              <Plus size={16} />
              Simpan ke Pustaka Saya
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

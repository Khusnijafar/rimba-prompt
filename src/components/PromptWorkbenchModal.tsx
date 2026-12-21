import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Compass,
  Copy,
  Layers,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/prompts';
import type { PromptEntry } from '../types/prompt';

interface PromptWorkbenchModalProps {
  prompt: PromptEntry;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onCopySuccess: (message: string) => void;
  onDeleteCustom?: (id: string) => void;
}

type WorkbenchTab = 'preview' | 'anatomy' | 'followups';

function buildInterpolatedText(template: string, values: Record<string, string>): string {
  return template.replace(/\[([A-Z0-9_]+)\]/g, (full, key: string) => {
    const val = values[key]?.trim();
    return val ? val : full;
  });
}

export const PromptWorkbenchModal: React.FC<PromptWorkbenchModalProps> = ({
  prompt,
  isSaved,
  onToggleSave,
  onClose,
  onCopySuccess,
  onDeleteCustom,
}) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('preview');
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedFollowIdx, setCopiedFollowIdx] = useState<number | null>(null);

  useEffect(() => {
    setValues({});
    setActiveTab('preview');
    setCopiedMain(false);
    setCopiedFollowIdx(null);
  }, [prompt.id]);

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

  const filledCount = useMemo(
    () => prompt.variables.filter((v) => (values[v.key] ?? '').trim().length > 0).length,
    [prompt.variables, values],
  );

  const interpolatedText = useMemo(
    () => buildInterpolatedText(prompt.template, values),
    [prompt.template, values],
  );

  const renderedSegments = useMemo(() => {
    const parts = prompt.template.split(/(\[[A-Z0-9_]+\])/g);
    return parts.map((segment, idx) => {
      const match = /^\[([A-Z0-9_]+)\]$/.exec(segment);
      if (!match) {
        return <React.Fragment key={idx}>{segment}</React.Fragment>;
      }
      const key = match[1];
      const val = values[key]?.trim();
      if (val) {
        return (
          <span key={idx} className="token-filled" title={`Variabel ${key}`}>
            {val}
          </span>
        );
      }
      return (
        <span key={idx} className="token-unfilled" title={`Isi variabel ${key} di panel kiri`}>
          {segment}
        </span>
      );
    });
  }, [prompt.template, values]);

  const handleFillExamples = () => {
    const next: Record<string, string> = {};
    for (const v of prompt.variables) {
      next[v.key] = v.example;
    }
    setValues(next);
  };

  const handleReset = () => {
    setValues({});
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(interpolatedText);
      setCopiedMain(true);
      onCopySuccess(
        filledCount > 0
          ? 'Prompt terkustomisasi disalin — siap ditempel ke AI pilihan Anda.'
          : 'Template prompt disalin — ganti bagian [VARIABEL] sesuai kebutuhan.',
      );
      setTimeout(() => setCopiedMain(false), 2200);
    } catch {
      onCopySuccess('Gagal menyalin otomatis. Silakan blok teks prompt secara manual.');
    }
  };

  const handleCopyFollowUp = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFollowIdx(idx);
      onCopySuccess('Prompt lanjutan berhasil disalin.');
      setTimeout(() => setCopiedFollowIdx(null), 1800);
    } catch {
      onCopySuccess('Gagal menyalin prompt lanjutan.');
    }
  };

  const categoryMeta = CATEGORY_MAP[prompt.category];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workbench-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="workbench-modal">
        {/* Top Forest Header */}
        <div className="workbench-header">
          <div>
            <div className="workbench-kicker">
              <span>[{categoryMeta ? categoryMeta.label : 'Jurnal Pribadi'}]</span>
              <span>·</span>
              <span>Level: {prompt.difficulty}</span>
              <span>·</span>
              <span>Cocok untuk: {prompt.recommendedTools.join(', ')}</span>
            </div>
            <h2 id="workbench-modal-title" className="workbench-title">
              {prompt.number}. {prompt.title}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => onToggleSave(prompt.id)}
              title={isSaved ? 'Hapus dari tersimpan' : 'Simpan ke favorit'}
              aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan ke favorit'}
              style={
                isSaved
                  ? { background: '#B66436', borderColor: '#CC7A4A' }
                  : undefined
              }
            >
              <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            {prompt.isCustom && onDeleteCustom && (
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => {
                  onDeleteCustom(prompt.id);
                  onClose();
                }}
                title="Hapus prompt pribadi ini"
                aria-label="Hapus prompt pribadi ini"
              >
                <Trash2 size={17} />
              </button>
            )}
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Tutup bengkel prompt"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Two-Pane Interactive Studio */}
        <div className="workbench-body">
          {/* Left Pane: Dynamic Variables */}
          <div className="workbench-vars-pane">
            <div className="pane-heading-row">
              <h3 className="pane-title">Sesuaikan Bekal Anda</h3>
              {prompt.variables.length > 0 && (
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className="text-action-btn"
                    onClick={handleFillExamples}
                  >
                    <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    Isi Contoh
                  </button>
                  {filledCount > 0 && (
                    <button
                      type="button"
                      className="text-action-btn"
                      onClick={handleReset}
                    >
                      <RotateCcw size={13} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                      Reset
                    </button>
                  )}
                </div>
              )}
            </div>

            {prompt.variables.length === 0 ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', margin: 0 }}>
                Prompt ini tidak memerlukan variabel tambahan — Anda dapat langsung menyalin dan
                memakainya.
              </p>
            ) : (
              prompt.variables.map((variable) => (
                <div key={variable.key} className="var-field">
                  <label className="var-label" htmlFor={`var-${variable.key}`}>
                    <span>{variable.label}</span>
                    <span className="var-token">[{variable.key}]</span>
                  </label>
                  {variable.multiline ? (
                    <textarea
                      id={`var-${variable.key}`}
                      className="var-textarea"
                      placeholder={variable.placeholder}
                      value={values[variable.key] ?? ''}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [variable.key]: e.target.value }))
                      }
                    />
                  ) : (
                    <input
                      id={`var-${variable.key}`}
                      type="text"
                      className="var-input"
                      placeholder={variable.placeholder}
                      value={values[variable.key] ?? ''}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [variable.key]: e.target.value }))
                      }
                    />
                  )}
                </div>
              ))
            )}

            <div className="when-to-use-box">
              <strong>Kapan Paling Tepat Digunakan?</strong>
              {prompt.whenToUse}
            </div>
          </div>

          {/* Right Pane: Live Preview, Anatomy, Follow-ups */}
          <div className="workbench-preview-pane">
            <div className="wb-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'preview'}
                className={`wb-tab ${activeTab === 'preview' ? 'active' : ''}`}
                onClick={() => setActiveTab('preview')}
              >
                <Compass size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Pratinjau Siap Pakai
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'anatomy'}
                className={`wb-tab ${activeTab === 'anatomy' ? 'active' : ''}`}
                onClick={() => setActiveTab('anatomy')}
              >
                <Layers size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Anatomi Prompt ({prompt.anatomy.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'followups'}
                className={`wb-tab ${activeTab === 'followups' ? 'active' : ''}`}
                onClick={() => setActiveTab('followups')}
              >
                <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Iterasi Lanjutan ({prompt.followUps.length})
              </button>
            </div>

            {activeTab === 'preview' && (
              <>
                <div className="prompt-rendered-box" aria-label="Pratinjau teks prompt">
                  {renderedSegments}
                </div>
                <div className="wb-footer-actions">
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {prompt.variables.length > 0
                      ? `${filledCount} dari ${prompt.variables.length} variabel telah diisi`
                      : 'Siap disalin langsung'}
                  </span>
                  <button
                    type="button"
                    className="btn-copy-large"
                    onClick={handleCopyPrompt}
                  >
                    {copiedMain ? <Check size={17} /> : <Copy size={17} />}
                    {copiedMain ? 'Berhasil Disalin!' : 'Salin Prompt Lengkap'}
                  </button>
                </div>
              </>
            )}

            {activeTab === 'anatomy' && (
              <div className="anatomy-list">
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', margin: '0 0 0.2rem' }}>
                  Pelajari mengapa struktur prompt ini bekerja tajam, agar Anda semakin mahir
                  merangkai prompt sendiri di segala situasi:
                </p>
                {prompt.anatomy.map((item, idx) => (
                  <div key={idx} className="anatomy-item">
                    <h4 className="anatomy-item-title">
                      {idx + 1}. {item.element}
                    </h4>
                    <p className="anatomy-item-desc">{item.explanation}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'followups' && (
              <div className="anatomy-list">
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', margin: '0 0 0.2rem' }}>
                  Prompting terbaik jarang berhenti di satu kali kirim. Setelah AI merespons, kirim
                  salah satu perintah lanjutan ini untuk menajamkan hasilnya:
                </p>
                {prompt.followUps.map((fup, idx) => (
                  <div key={idx} className="followup-card">
                    <p className="followup-text">{fup}</p>
                    <button
                      type="button"
                      className="btn-card-copy"
                      onClick={() => handleCopyFollowUp(fup, idx)}
                      style={{ flexShrink: 0 }}
                    >
                      {copiedFollowIdx === idx ? <Check size={14} /> : <Copy size={14} />}
                      {copiedFollowIdx === idx ? 'Disalin' : 'Salin'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

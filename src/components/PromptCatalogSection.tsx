import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Plus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/prompts';
import type { CategoryId, DifficultyLevel, PromptEntry } from '../types/prompt';

export type FilterTab = CategoryId | 'all' | 'saved' | 'custom';

interface PromptCatalogSectionProps {
  allPrompts: PromptEntry[];
  activeTab: FilterTab;
  onSelectTab: (tab: FilterTab) => void;
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onOpenPrompt: (entry: PromptEntry) => void;
  onOpenCreate: () => void;
  onQuickCopySuccess: (msg: string) => void;
}

export const PromptCatalogSection: React.FC<PromptCatalogSectionProps> = ({
  allPrompts,
  activeTab,
  onSelectTab,
  savedIds,
  onToggleSave,
  onOpenPrompt,
  onOpenCreate,
  onQuickCopySuccess,
}) => {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'Semua'>('Semua');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = allPrompts.filter((item) => {
    if (activeTab === 'saved' && !savedIds.has(item.id)) return false;
    if (activeTab === 'custom' && !item.isCustom) return false;
    if (
      activeTab !== 'all' &&
      activeTab !== 'saved' &&
      activeTab !== 'custom' &&
      item.category !== activeTab
    ) {
      return false;
    }
    if (difficulty !== 'Semua' && item.difficulty !== difficulty) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const haystack = [
        item.title,
        item.subtitle,
        item.summary,
        item.tags.join(' '),
        CATEGORY_MAP[item.category]?.label ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });

  const countFor = (tab: FilterTab) => {
    if (tab === 'all') return allPrompts.length;
    if (tab === 'saved') return allPrompts.filter((p) => savedIds.has(p.id)).length;
    if (tab === 'custom') return allPrompts.filter((p) => p.isCustom).length;
    return allPrompts.filter((p) => p.category === tab).length;
  };

  const handleQuickCopy = async (entry: PromptEntry) => {
    try {
      await navigator.clipboard.writeText(entry.template);
      setCopiedId(entry.id);
      onQuickCopySuccess(`Template "${entry.title}" disalin ke clipboard.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onQuickCopySuccess('Gagal menyalin otomatis. Buka bengkel prompt untuk menyalin.');
    }
  };

  return (
    <section id="katalog" className="editorial-board catalog-board" aria-labelledby="catalog-title">
      <div className="catalog-header">
        <div>
          <span className="bracket-micro terracotta">[Pustaka &amp; Bengkel Prompt Terstruktur]</span>
          <h2 id="catalog-title" className="editorial-heading" style={{ marginTop: '0.45rem' }}>
            Katalog Kompas
            <span className="editorial-heading-indent">sesuai medan perjalanan</span>
          </h2>
        </div>

        <p className="catalog-header-sub">
          Pilih prompt sesuai kebutuhan Anda, isi variabel kontekstualnya di bengkel interaktif,
          pelajari anatomi strukturnya, lalu salin siap pakai ke ChatGPT, Claude, atau Gemini.
        </p>
      </div>

      {/* Controls */}
      <div className="catalog-controls">
        <div className="search-toolbar">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" />
            <input
              ref={searchInputRef}
              type="search"
              className="search-input"
              placeholder="Cari: tesis kualitatif, buku cambridge PDF, filsafat fisika S1-S3, IQ & EQ, logika, IELTS..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari prompt berdasarkan topik atau kata kunci"
            />
            {!query && <span className="search-kbd">/</span>}
          </div>

          <div className="difficulty-filter" role="group" aria-label="Filter tingkat kedalaman">
            {(['Semua', 'Dasar', 'Menengah', 'Mendalam'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`diff-btn ${difficulty === lvl ? 'active' : ''}`}
                onClick={() => setDifficulty(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button type="button" className="nav-pill-btn accent" onClick={onOpenCreate}>
            <Plus size={15} />
            Catat Prompt Sendiri
          </button>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs" role="tablist" aria-label="Kategori Ekspedisi Prompt">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`cat-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => onSelectTab('all')}
          >
            Semua Ekspedisi
            <span className="cat-tab-count">{countFor('all')}</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeTab === cat.id}
              className={`cat-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => onSelectTab(cat.id)}
            >
              {cat.shortLabel}
              <span className="cat-tab-count">{countFor(cat.id)}</span>
            </button>
          ))}

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'saved'}
            className={`cat-tab ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => onSelectTab('saved')}
          >
            <Bookmark size={13} />
            Tersimpan
            <span className="cat-tab-count">{countFor('saved')}</span>
          </button>

          {countFor('custom') > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'custom'}
              className={`cat-tab ${activeTab === 'custom' ? 'active' : ''}`}
              onClick={() => onSelectTab('custom')}
            >
              Prompt Saya
              <span className="cat-tab-count">{countFor('custom')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Category Banner / Result Summary */}
      <div className="catalog-meta-bar">
        <span>
          Menampilkan <strong>{filtered.length}</strong> dari {allPrompts.length} prompt
          {activeTab !== 'all' && activeTab !== 'saved' && activeTab !== 'custom'
            ? ` · ${CATEGORY_MAP[activeTab]?.description ?? ''}`
            : ''}
        </span>
        {(query || difficulty !== 'Semua' || activeTab !== 'all') && (
          <button
            type="button"
            className="text-action-btn"
            onClick={() => {
              setQuery('');
              setDifficulty('Semua');
              onSelectTab('all');
            }}
          >
            Tampilkan semua filter
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>Belum ada prompt yang cocok di pos ini</h3>
          <p>
            Coba kata kunci lain, ubah filter tingkat kedalaman, atau catat prompt andalan Anda
            sendiri ke dalam jurnal.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-card-copy"
              onClick={() => {
                setQuery('');
                setDifficulty('Semua');
                onSelectTab('all');
              }}
            >
              Reset Pencarian
            </button>
            <button type="button" className="btn-card-primary" style={{ flex: 'none' }} onClick={onOpenCreate}>
              <Plus size={15} />
              Buat Prompt Baru
            </button>
          </div>
        </div>
      ) : (
        <div className="prompt-grid">
          {filtered.map((entry) => {
            const cat = CATEGORY_MAP[entry.category];
            const isSaved = savedIds.has(entry.id);
            const isCopied = copiedId === entry.id;
            return (
              <article key={entry.id} className="prompt-card">
                <div>
                  <div className="prompt-card-top">
                    <div className="prompt-index-badge">
                      <span className="prompt-num">{entry.number}</span>
                      <span className="prompt-cat-bracket">
                        [{entry.isCustom ? 'Jurnal Pribadi' : cat?.shortLabel}]
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => onToggleSave(entry.id)}
                      aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan prompt'}
                      title={isSaved ? 'Hapus dari tersimpan' : 'Simpan prompt'}
                    >
                      <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h3 className="prompt-card-title" onClick={() => onOpenPrompt(entry)}>
                    {entry.title}
                  </h3>
                  <p className="prompt-card-summary">{entry.summary}</p>

                  <div className="prompt-card-meta">
                    <span className={`meta-chip level-${entry.difficulty}`}>
                      {entry.difficulty}
                    </span>
                    <span className="meta-chip">
                      <SlidersHorizontal size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                      {entry.variables.length} variabel
                    </span>
                    <span className="meta-chip">{entry.recommendedTools.slice(0, 2).join(' · ')}</span>
                  </div>
                </div>

                <div className="prompt-card-actions">
                  <button
                    type="button"
                    className="btn-card-primary"
                    onClick={() => onOpenPrompt(entry)}
                  >
                    Buka &amp; Kustomisasi
                    <ArrowUpRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn-card-copy"
                    onClick={() => handleQuickCopy(entry)}
                    title="Salin template mentah secara cepat"
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    {isCopied ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

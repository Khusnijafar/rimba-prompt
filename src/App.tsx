import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Download,
  MapPin,
  Plus,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CATEGORIES, CURATED_PROMPTS } from './data/prompts';
import { COMPARISON_SCENARIOS } from './data/comparisons';
import type { CategoryId, PromptEntry } from './types/prompt';
import { HeroForestScene } from './components/illustrations/HeroForestScene';
import {
  ExpeditionMapIllustration,
  PaperclipSvg,
} from './components/illustrations/ExpeditionMapIllustration';
import {
  FieldDeskIllustration,
  ForestPavilionScene,
  MentorshipIllustration,
  WoodlandCabinScene,
} from './components/illustrations/ForestScenes';
import {
  PromptCatalogSection,
  type FilterTab,
} from './components/PromptCatalogSection';
import { PromptWorkbenchModal } from './components/PromptWorkbenchModal';
import { CreatePromptModal } from './components/CreatePromptModal';

const STORAGE_SAVED_KEY = 'rimba_prompt_saved_ids_v1';
const STORAGE_CUSTOM_KEY = 'rimba_prompt_custom_entries_v1';

function loadSavedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function loadCustomPrompts(): PromptEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [customPrompts, setCustomPrompts] = useState<PromptEntry[]>(() => loadCustomPrompts());
  const [selectedPrompt, setSelectedPrompt] = useState<PromptEntry | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeCompId, setActiveCompId] = useState(COMPARISON_SCENARIOS[0].id);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify([...savedIds]));
    } catch {
      // ignore storage quota error
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customPrompts));
    } catch {
      // ignore storage quota error
    }
  }, [customPrompts]);

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const allPrompts = useMemo(
    () => [...CURATED_PROMPTS, ...customPrompts],
    [customPrompts],
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Prompt dihapus dari daftar tersimpan.');
      } else {
        next.add(id);
        showToast('Prompt disimpan ke daftar favorit Anda.');
      }
      return next;
    });
  };

  const handleSelectMapCategory = (cat: CategoryId) => {
    setActiveTab(cat);
    const el = document.getElementById('katalog');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCreateCustom = (entry: PromptEntry) => {
    setCustomPrompts((prev) => [entry, ...prev]);
    setActiveTab('custom');
    showToast(`Prompt "${entry.title}" ditambahkan ke Jurnal Pribadi.`);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomPrompts((prev) => prev.filter((p) => p.id !== id));
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    showToast('Prompt pribadi berhasil dihapus.');
  };

  const handleExportJournal = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      source: 'Rimba Prompt',
      savedPromptIds: [...savedIds],
      customPrompts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jurnal-rimba-prompt.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Cadangan Jurnal Prompt berhasil diunduh (JSON).');
  };

  const activeComparison =
    COMPARISON_SCENARIOS.find((c) => c.id === activeCompId) ?? COMPARISON_SCENARIOS[0];

  const nextCustomNumber = String(allPrompts.length + 1).padStart(2, '0');

  return (
    <>
      {/* Top Floating Editorial Navbar */}
      <header className={`site-nav ${scrolled ? 'scrolled' : 'over-hero'}`}>
        <div className="nav-inner">
          <a href="#beranda" className="nav-brand">
            <span className="nav-brand-mark" aria-hidden="true">
              <Compass size={16} />
            </span>
            <span>«Rimba Prompt»</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi Utama">
            <a href="#filosofi">Filosofi &amp; Peta</a>
            <a href="#katalog">Katalog Prompt</a>
            <a href="#kompas-craft">Seni Merangkai</a>
            <a href="#lab-perbandingan">Lab Perbandingan</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-pill-btn ghost"
              onClick={() => {
                setActiveTab('saved');
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              title="Lihat prompt tersimpan"
            >
              <Bookmark size={14} />
              <span>Tersimpan ({savedIds.size})</span>
            </button>
            <button
              type="button"
              className="nav-pill-btn accent"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus size={14} />
              <span>Catat Prompt</span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell">
        {/* ================================================================
            BOARD 1 — HERO (Echoing Reference Panel 1: Misty Forest & Sunbeams)
            ================================================================ */}
        <section id="beranda" className="editorial-board hero-board">
          <div className="hero-scene-bg">
            <HeroForestScene />
          </div>
          <div className="hero-vignette" />

          <div className="hero-content">
            <div className="hero-top-bar">
              <p className="hero-lead-tag">
                Pustaka prompt terkurasi untuk menaklukkan rimba pengetahuan bersama kecerdasan
                buatan secara presisi dan bermakna
              </p>

              <div className="hero-bracket-tags" aria-label="Karakteristik Pustaka">
                <span className="hero-bracket-tag">[Prompt Teruji &amp; Terstruktur]</span>
                <span className="hero-bracket-tag">[Bengkel Variabel Interaktif]</span>
                <span className="hero-bracket-tag">[Untuk Peneliti, Guru &amp; Pembelajar]</span>
              </div>
            </div>

            <div className="hero-centerpiece">
              <h1 className="hero-display-line1">Rimba Prompt</h1>
              <div className="hero-display-line2-row">
                <span className="hero-side-caption">
                  kompas &amp; peta menguasai alat AI dengan perintah terbaik
                </span>
                <p className="hero-display-line2" aria-hidden="true">
                  «Penjelajah»
                </p>
              </div>

              <div className="hero-cta-row">
                <a href="#katalog" className="btn-hero-primary">
                  Jelajahi Katalog Prompt
                  <ArrowRight size={17} />
                </a>
                <a href="#filosofi" className="btn-hero-secondary">
                  <Compass size={16} />
                  Baca Peta Filosofi
                </a>
              </div>
            </div>

            <div className="hero-metrics-strip">
              <div>
                <div className="hero-metric-value">
                  {allPrompts.length}
                  <span className="hero-metric-unit">template</span>
                </div>
                <div className="hero-metric-label">prompt mendalam siap kustomisasi</div>
              </div>
              <div>
                <div className="hero-metric-value">
                  {CATEGORIES.length}
                  <span className="hero-metric-unit">pos rute</span>
                </div>
                <div className="hero-metric-label">tesis, buku ajar Cambridge, filsafat fisika, IQ/EQ &amp; bahasa</div>
              </div>
              <div>
                <div className="hero-metric-value">
                  4
                  <span className="hero-metric-unit">pilar</span>
                </div>
                <div className="hero-metric-label">anatomi kompas agar makin jago prompting</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BOARD 2 — PHILOSOPHY & INTERACTIVE MAP (Echoing Reference Panel 2)
            ================================================================ */}
        <section id="filosofi" className="editorial-board philosophy-board">
          <div className="philosophy-left">
            <div>
              <h2 className="editorial-heading">
                Kompas Utama
                <span className="editorial-heading-indent">penjelajah rimba AI</span>
              </h2>

              <div className="brace-callout" style={{ marginTop: '1.65rem' }}>
                <span className="brace-glyph" aria-hidden="true">
                  {'{'}
                </span>
                <div className="brace-body">
                  <span className="brace-eyebrow">Filosofi Kami</span>
                  <p className="brace-text">
                    Dulu sebelum AI hadir, orang tua, guru, dan teman membimbing kita memakai alat
                    untuk menjelajahi rimba kehidupan. Kini AI adalah alatnya—dan prompt terbaik
                    adalah keahlian agar manusia tetap menjadi nahkodanya.
                  </p>
                </div>
                <span className="brace-glyph" aria-hidden="true">
                  {'}'}
                </span>
              </div>
            </div>

            {/* Signature 2x2 Hairline Grid with Terracotta Diamond Intersections */}
            <div className="compass-grid">
              <span className="compass-grid-node top" aria-hidden="true" />
              <span className="compass-grid-node mid" aria-hidden="true" />

              <div className="compass-cell">
                <div className="compass-cell-kicker">Pilar 01 · Arah Kompas</div>
                <h3 className="compass-cell-title">Peran &amp; Konteks</h3>
                <p className="compass-cell-desc">
                  Menentukan siapa AI harus berperan dan latar masalah nyata sebelum satu kata pun
                  dihasilkan.
                </p>
              </div>

              <div className="compass-cell">
                <div className="compass-cell-kicker">Pilar 02 · Peta Jalur</div>
                <h3 className="compass-cell-title">Kerangka Berpikir</h3>
                <p className="compass-cell-desc">
                  Mengunci alur kerja—mulai fenomenologi, Polya 4 langkah, hingga Active Inquiry
                  Cambridge.
                </p>
              </div>

              <div className="compass-cell">
                <div className="compass-cell-kicker">Pilar 03 · Rambu Rimba</div>
                <h3 className="compass-cell-title">Batasan Presisi</h3>
                <p className="compass-cell-desc">
                  Menetapkan larangan sitasi fiktif, anti-spoiler latihan, dan rubrik mutu yang
                  terukur.
                </p>
              </div>

              <div className="compass-cell">
                <div className="compass-cell-kicker">Pilar 04 · Latih Mandiri</div>
                <h3 className="compass-cell-title">Iterasi Reflektif</h3>
                <p className="compass-cell-desc">
                  Mengubah AI dari sekadar mesin jawab menjadi mitra berpikir yang mengasah nalar
                  manusia.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Moody Pavilion Backdrop + Paperclip Torn-Edge Interactive Map */}
          <div className="philosophy-right">
            <div className="pavilion-bg">
              <ForestPavilionScene />
            </div>

            <div className="map-collage-stack">
              <div className="torn-note-underlay" aria-hidden="true">
                <div className="torn-note-caption">
                  Peta Interaktif Ekspedisi — Pilih pos tujuan di bawah
                </div>
              </div>

              <div className="parchment-map-card">
                <PaperclipSvg className="paperclip-pin" />
                <div className="torn-map-frame">
                  <ExpeditionMapIllustration
                    activeCategory={activeTab}
                    onSelectCategory={handleSelectMapCategory}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <span className="map-hint-bar">
                  <MapPin size={13} color="#CC7A4A" />
                  Klik salah satu titik pos pada peta untuk langsung menyaring prompt
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BOARD 3 — INTERACTIVE PROMPT CATALOG & WORKBENCH
            ================================================================ */}
        <PromptCatalogSection
          allPrompts={allPrompts}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpenPrompt={(entry) => setSelectedPrompt(entry)}
          onOpenCreate={() => setShowCreateModal(true)}
          onQuickCopySuccess={showToast}
        />

        {/* ================================================================
            BOARD 4 — ENVIRONMENT FOR GROWTH (Echoing Reference Panel 3)
            ================================================================ */}
        <section id="kompas-craft" className="editorial-board craft-board">
          <div className="craft-left">
            <div>
              <h2 className="editorial-heading">
                Ruang, untuk bertumbuh
                <span className="editorial-heading-indent">dan menguasai alat</span>
              </h2>

              <div className="brace-callout" style={{ marginTop: '1.35rem', marginLeft: 'auto' }}>
                <span className="brace-glyph" aria-hidden="true">
                  {'{'}
                </span>
                <div className="brace-body">
                  <p className="brace-text">
                    Alat sehebat apa pun tetap bergantung pada kejernihan pikiran pemegangnya.
                    Semakin terlatih cara kita bertanya, semakin tajam daya jelajah kita.
                  </p>
                </div>
                <span className="brace-glyph" aria-hidden="true">
                  {'}'}
                </span>
              </div>
            </div>

            {/* Dual Editorial Illustration Composition from Reference Panel 3 */}
            <div className="craft-visual-pair">
              <div className="editorial-frame-card">
                <span className="bracket-micro">[Bimbingan Sebelum Era AI]</span>
                <div className="clean-photo-box">
                  <MentorshipIllustration />
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', margin: '0.25rem 0 0' }}>
                  Guru, orang tua, dan sahabat dulu mengajarkan cara membaca jejak serta memakai
                  bekal perjalanan. Nilai kebijaksanaan itu tetap kita bawa hari ini.
                </p>
              </div>

              <div className="torn-polaroid-wrap">
                <PaperclipSvg className="torn-polaroid-clip" />
                <div className="torn-polaroid-card">
                  <div className="torn-polaroid-art">
                    <FieldDeskIllustration />
                  </div>
                  <div className="torn-polaroid-caption">[Meja Kerja &amp; Kompas Prompt]</div>
                </div>
              </div>
            </div>
          </div>

          <div className="craft-right">
            <WoodlandCabinScene />
            <span className="craft-right-caption">[Ruang Hening untuk Berpikir Jernih]</span>
          </div>
        </section>

        {/* ================================================================
            BOARD 5 — INTERACTIVE BEFORE VS AFTER PROMPT LAB
            ================================================================ */}
        <section id="lab-perbandingan" className="editorial-board comparison-board">
          <div className="comparison-top">
            <div>
              <span className="bracket-micro terracotta">[Laboratorium Latihan Prompting]</span>
              <h2 className="editorial-heading" style={{ marginTop: '0.4rem', fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}>
                Beda Prompt Biasa vs. Prompt Terstruktur
              </h2>
            </div>

            <div className="comparison-tabs" role="tablist" aria-label="Pilih skenario perbandingan">
              {COMPARISON_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCompId === sc.id}
                  className={`comp-tab ${activeCompId === sc.id ? 'active' : ''}`}
                  onClick={() => setActiveCompId(sc.id)}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="comparison-columns">
            <div className="comp-box weak">
              <div className="comp-badge">
                <XCircle size={15} />
                Prompt Mentah (Masuk Rimba Tanpa Peta)
              </div>
              <pre className="comp-prompt-sample">{activeComparison.weakPrompt}</pre>
              <p className="comp-notes">
                <strong>Dampak pada jawaban AI:</strong> {activeComparison.weakResultNote}
              </p>
            </div>

            <div className="comp-box strong">
              <div className="comp-badge">
                <CheckCircle2 size={15} />
                Prompt Terstruktur (Lengkap dengan Kompas &amp; Rambu)
              </div>
              <pre className="comp-prompt-sample">{activeComparison.strongPrompt}</pre>
              <p className="comp-notes">
                <strong>Mengapa jauh lebih tajam:</strong> {activeComparison.strongResultNote}
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            BOARD 6 — EDITORIAL FOREST FOOTER
            ================================================================ */}
        <footer className="editorial-board site-footer">
          <div className="footer-top">
            <div>
              <h2 className="footer-brand">«Rimba Prompt»</h2>
              <p className="footer-desc">
                Pustaka terbuka dan bengkel interaktif untuk melatih keterampilan merangkai prompt
                AI—dari riset tesis kualitatif, modul &amp; buku ajar Kurikulum Merdeka berbasis
                Cambridge, filsafat pendidikan fisika S1–S3, hingga latihan logika, IQ/EQ,
                hitung-hitungan, dan bahasa Inggris.
              </p>
            </div>

            <div>
              <h3 className="footer-col-title">Pos Ekspedisi</h3>
              <ul className="footer-links">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <button type="button" onClick={() => handleSelectMapCategory(c.id)}>
                      {c.expeditionCode} · {c.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-col-title">Alat Penjelajah</h3>
              <ul className="footer-links">
                <li>
                  <button type="button" onClick={() => setShowCreateModal(true)}>
                    + Catat Prompt Pribadi Baru
                  </button>
                </li>
                <li>
                  <button type="button" onClick={handleExportJournal}>
                    <Download size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                    Ekspor Jurnal &amp; Favorit (.JSON)
                  </button>
                </li>
                <li>
                  <a href="#lab-perbandingan">Lab Perbandingan Prompt</a>
                </li>
                <li>
                  <span style={{ opacity: 0.78 }}>
                    Pintasan papan ketik: <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '1px 5px', border: '1px solid rgba(248,244,236,0.28)', borderRadius: 3 }}>/</kbd> cari ·{' '}
                    <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '1px 5px', border: '1px solid rgba(248,244,236,0.28)', borderRadius: 3 }}>Esc</kbd> tutup modal
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Rimba Prompt · AI adalah alat, kejernihan prompt adalah kompasnya.</span>
            <span>Seluruh catatan pribadi &amp; favorit tersimpan aman di perangkat Anda.</span>
          </div>
        </footer>
      </main>

      {/* Interactive Workbench Modal */}
      {selectedPrompt && (
        <PromptWorkbenchModal
          prompt={selectedPrompt}
          isSaved={savedIds.has(selectedPrompt.id)}
          onToggleSave={toggleSave}
          onClose={() => setSelectedPrompt(null)}
          onCopySuccess={showToast}
          onDeleteCustom={handleDeleteCustom}
        />
      )}

      {/* Custom Prompt Creator Modal */}
      {showCreateModal && (
        <CreatePromptModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateCustom}
          nextNumber={nextCustomNumber}
        />
      )}

      {/* Toast Confirmation */}
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Sparkles size={16} color="#CC7A4A" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export default App;

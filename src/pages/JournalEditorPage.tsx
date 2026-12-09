import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BarChart2,
  Check,
  Download,
  Eye,
  FilePlus2,
  Globe,
  ImagePlus,
  Info,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  CalloutTone,
  ContentBlock,
  JournalArticle,
  JournalCategory,
} from '../types/portfolio';
import { PROJECTS } from '../data/projects';
import {
  articleToMarkdown,
  countArticleWords,
  estimateReadingMinutes,
  journalRepository,
  slugifyTitle,
} from '../services/journalRepository';
import {
  ArticleContentRenderer,
  extractHeadings,
} from '../components/ArticleContentRenderer';
import { VisualFrame } from '../components/VisualFrame';

const CATEGORIES: JournalCategory[] = [
  '3D Art',
  'Technical Art',
  'System Design',
  'Gameplay Systems',
  'Web Development',
  'Project Devlog',
];

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function createBlankArticle(): JournalArticle {
  const today = new Date().toISOString().slice(0, 10);
  const now = new Date().toISOString();
  return {
    id: uid('art'),
    slug: `untitled-${Date.now().toString(36)}`,
    title: '',
    subtitle: '',
    excerpt: '',
    category: 'Project Devlog',
    tags: [],
    status: 'draft',
    publishedAt: today,
    updatedAt: now,
    isSample: false,
    blocks: [
      {
        id: uid('blk'),
        type: 'paragraph',
        text: '',
      },
    ],
  };
}

function createBlock(type: ContentBlock['type']): ContentBlock {
  const id = uid('blk');
  switch (type) {
    case 'paragraph':
      return { id, type: 'paragraph', text: '' };
    case 'heading':
      return { id, type: 'heading', level: 2, text: '' };
    case 'list':
      return { id, type: 'list', ordered: false, items: [''] };
    case 'quote':
      return { id, type: 'quote', text: '', attribution: '' };
    case 'code':
      return { id, type: 'code', language: 'javascript', filename: '', code: '' };
    case 'callout':
      return { id, type: 'callout', tone: 'Technical Note', text: '' };
    case 'image':
      return {
        id,
        type: 'image',
        src: '',
        alt: '',
        caption: '',
        credit: '',
        placeholderLabel: 'Image Placeholder — Upload or paste URL',
      };
    case 'gallery':
      return {
        id,
        type: 'gallery',
        items: [
          { id: uid('gal'), src: '', alt: '', caption: '', placeholderLabel: 'Gallery Image 1' },
          { id: uid('gal'), src: '', alt: '', caption: '', placeholderLabel: 'Gallery Image 2' },
        ],
      };
    case 'comparison':
      return {
        id,
        type: 'comparison',
        beforeSrc: '',
        beforeLabel: 'Before (Blockout)',
        afterSrc: '',
        afterLabel: 'After (Textured)',
        caption: '',
      };
  }
}

function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export function JournalEditorPage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const [articles, setArticles] = useState<JournalArticle[]>(() =>
    journalRepository.listAll()
  );
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [listSearch, setListSearch] = useState('');

  const initialArticle = useMemo(() => {
    if (id) {
      const found = journalRepository.getById(id);
      if (found) return found;
    }
    const existing = journalRepository.listAll();
    return existing[0] ?? createBlankArticle();
  }, [id]);

  const [draft, setDraft] = useState<JournalArticle>(initialArticle);
  const [mode, setMode] = useState<'write' | 'preview'>('write');
  const [showMetadata, setShowMetadata] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string>('Stored locally');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [uploadWarning, setUploadWarning] = useState<string>('');
  const [recoveryCandidate, setRecoveryCandidate] = useState<JournalArticle | null>(null);

  // Voluntary comparison state for non-judgmental Writing Progress
  const [compareLeftId, setCompareLeftId] = useState<string>('');
  const [compareRightId, setCompareRightId] = useState<string>('');

  // Optional browser-session OpenRouter key (never persisted, never faked)
  const [openRouterKey, setOpenRouterKey] = useState('');
  const [aiStatus, setAiStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [aiFeedbackText, setAiFeedbackText] = useState('');

  const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  const autosaveTimer = useRef<number | null>(null);

  // Sync route param changes into editor state
  useEffect(() => {
    if (!id) return;
    const found = journalRepository.getById(id);
    if (found) {
      setDraft(found);
      setConfirmDelete(false);
      const recovered = journalRepository.getRecoveryDraft(found.id);
      if (
        recovered &&
        new Date(recovered.updatedAt).getTime() > new Date(found.updatedAt).getTime()
      ) {
        setRecoveryCandidate(recovered);
      } else {
        setRecoveryCandidate(null);
      }
    }
  }, [id]);

  // Autosave to localStorage after brief idle delay
  useEffect(() => {
    journalRepository.saveRecoveryDraft({
      ...draft,
      updatedAt: new Date().toISOString(),
    });
    setSaveMessage('Unsaved changes...');

    if (autosaveTimer.current) {
      window.clearTimeout(autosaveTimer.current);
    }

    autosaveTimer.current = window.setTimeout(() => {
      const saved = journalRepository.save(draft);
      journalRepository.clearRecoveryDraft(saved.id);
      setArticles(journalRepository.listAll());
      const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setSaveMessage(`Autosaved locally at ${time}`);
    }, 650);

    return () => {
      if (autosaveTimer.current) {
        window.clearTimeout(autosaveTimer.current);
      }
    };
  }, [draft]);

  const handleSelectArticle = (article: JournalArticle) => {
    setDraft(article);
    setConfirmDelete(false);
    setMode('write');
    navigate(`/journal/editor/${article.id}`);
  };

  const handleNewBlankArticle = () => {
    const fresh = createBlankArticle();
    const saved = journalRepository.save(fresh);
    setArticles(journalRepository.listAll());
    setDraft(saved);
    setMode('write');
    setConfirmDelete(false);
    navigate(`/journal/editor/${saved.id}`);
  };

  const handleManualSave = () => {
    const saved = journalRepository.save(draft);
    journalRepository.clearRecoveryDraft(saved.id);
    setArticles(journalRepository.listAll());
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setSaveMessage(`Saved locally at ${time}`);
  };

  const handleTogglePublish = () => {
    const nextStatus = draft.status === 'published' ? 'draft' : 'published';
    const nextSlug =
      draft.title.trim() && draft.slug.startsWith('untitled-')
        ? slugifyTitle(draft.title)
        : draft.slug;
    const updated: JournalArticle = {
      ...draft,
      slug: nextSlug,
      status: nextStatus,
      isSample: false,
      publishedAt:
        nextStatus === 'published' && !draft.publishedAt
          ? new Date().toISOString().slice(0, 10)
          : draft.publishedAt,
    };
    const saved = journalRepository.save(updated);
    setDraft(saved);
    setArticles(journalRepository.listAll());
  };

  const handleDeleteArticle = () => {
    journalRepository.delete(draft.id);
    journalRepository.clearRecoveryDraft(draft.id);
    const remaining = journalRepository.listAll();
    setArticles(remaining);
    setConfirmDelete(false);
    if (remaining[0]) {
      setDraft(remaining[0]);
      navigate(`/journal/editor/${remaining[0].id}`);
    } else {
      const fresh = createBlankArticle();
      const saved = journalRepository.save(fresh);
      setArticles(journalRepository.listAll());
      setDraft(saved);
      navigate(`/journal/editor/${saved.id}`);
    }
  };

  const handleResetSamples = () => {
    const seeded = journalRepository.resetToSamples();
    setArticles(seeded);
    setDraft(seeded[0]);
    navigate(`/journal/editor/${seeded[0].id}`);
  };

  const handleExportMarkdown = () => {
    const markdown = articleToMarkdown(draft);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${draft.slug || 'journal-entry'}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const updateBlock = (blockId: string, updater: (prev: ContentBlock) => ContentBlock) => {
    setDraft((prev) => ({
      ...prev,
      blocks: prev.blocks.map((b) => (b.id === blockId ? updater(b) : b)),
    }));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.blocks.length) return;
    setDraft((prev) => {
      const next = [...prev.blocks];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return { ...prev, blocks: next };
    });
  };

  const removeBlock = (blockId: string) => {
    setDraft((prev) => {
      if (prev.blocks.length <= 1) return prev;
      return {
        ...prev,
        blocks: prev.blocks.filter((b) => b.id !== blockId),
      };
    });
  };

  const insertBlockAfter = (index: number, type: ContentBlock['type']) => {
    const newBlock = createBlock(type);
    setDraft((prev) => {
      const next = [...prev.blocks];
      next.splice(index + 1, 0, newBlock);
      return { ...prev, blocks: next };
    });
  };

  const applyInlineFormat = (
    blockId: string,
    prefix: string,
    suffix: string,
    fallbackText: string
  ) => {
    const el = textareaRefs.current[blockId];
    const block = draft.blocks.find((b) => b.id === blockId);
    if (!block || (block.type !== 'paragraph' && block.type !== 'quote' && block.type !== 'callout')) {
      return;
    }

    const start = el?.selectionStart ?? block.text.length;
    const end = el?.selectionEnd ?? block.text.length;
    const selected = block.text.slice(start, end) || fallbackText;
    const nextText =
      block.text.slice(0, start) + prefix + selected + suffix + block.text.slice(end);

    updateBlock(blockId, (prev) => ({ ...prev, text: nextText } as ContentBlock));
  };

  const handleImageFileUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadWarning('');
    if (file.size > 1_200_000) {
      setUploadWarning(
        'Image exceeds ~1.2 MB. Browser localStorage has limited quota (~5 MB); resize or use a URL for large renders.'
      );
    }
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      onResult(dataUrl);
    } catch {
      setUploadWarning('Could not read the selected image file.');
    }
  };

  const handleRequestOpenRouterFeedback = async () => {
    if (!openRouterKey.trim()) return;
    setAiStatus('loading');
    setAiFeedbackText('');

    const plainDraft = articleToMarkdown(draft);
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openRouterKey.trim()}`,
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'You are a careful editorial reviewer helping an independent developer/3D artist improve their own writing. Give concise, specific feedback on clarity, structure, missing technical explanations, and readability. Do not rewrite their article unless asked, and include 2-3 thoughtful follow-up questions.',
            },
            {
              role: 'user',
              content: plainDraft,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenRouter returned HTTP ${response.status}`);
      }
      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = data.choices?.[0]?.message?.content?.trim();
      if (!content) {
        throw new Error('Empty response from OpenRouter');
      }
      setAiFeedbackText(content);
      setAiStatus('done');
    } catch (err) {
      setAiStatus('error');
      setAiFeedbackText(
        err instanceof Error ? err.message : 'Request failed. Check API key or network.'
      );
    }
  };

  const filteredSidebarArticles = useMemo(() => {
    const q = listSearch.trim().toLowerCase();
    return articles.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [articles, statusFilter, listSearch]);

  // Factual stats for non-judgmental Writing Progress
  const progressStats = useMemo(() => {
    const draftCount = articles.filter((a) => a.status === 'draft').length;
    const publishedCount = articles.filter((a) => a.status === 'published').length;
    const totalWords = articles.reduce(
      (sum, a) => sum + countArticleWords(a.blocks),
      0
    );
    const activeDates = Array.from(
      new Set(articles.map((a) => a.updatedAt.slice(0, 10)))
    ).sort((a, b) => b.localeCompare(a));

    return { draftCount, publishedCount, totalWords, activeDates };
  }, [articles]);

  const previewHeadings = extractHeadings(draft.blocks);
  const currentWords = countArticleWords(draft.blocks);
  const currentMinutes = estimateReadingMinutes(draft.blocks);

  const compareLeft = articles.find((a) => a.id === compareLeftId);
  const compareRight = articles.find((a) => a.id === compareRightId);

  return (
    <section className="workspace-shell">
      <div className="container">
        <div className="workspace-topbar">
          <div>
            <Link to="/journal" className="text-link">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Public Journal</span>
            </Link>
            <h1 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginTop: '0.45rem' }}>
              Independent Writing Workspace
            </h1>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="status-badge status-badge--draft">
              Local Prototype Storage
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowProgress((prev) => !prev)}
            >
              <BarChart2 size={14} aria-hidden="true" />
              <span>Writing Log</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleNewBlankArticle}
            >
              <FilePlus2 size={14} aria-hidden="true" />
              <span>New Blank Article</span>
            </button>
          </div>
        </div>

        {/* Explicit Prototype Storage Notice */}
        <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
          <Info
            size={18}
            style={{ color: 'var(--status-wip)', flexShrink: 0, marginTop: '2px' }}
            aria-hidden="true"
          />
          <div>
            <strong>Local Browser Storage Only:</strong> Drafts and published edits
            are saved in this browser&rsquo;s <code>localStorage</code> via{' '}
            <code>JournalRepository</code>. They do not sync across devices, are
            not protected by server authentication, and do not publish globally. Use{' '}
            <strong>Export Markdown</strong> to save portable copies of your writing.
          </div>
        </div>

        {recoveryCandidate && (
          <div className="notice-banner" style={{ marginBottom: '1.5rem', borderLeftColor: 'var(--accent)' }}>
            <Info size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <span>
                An unsaved recovery snapshot from{' '}
                {new Date(recoveryCandidate.updatedAt).toLocaleTimeString()} was found for
                this article.
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setDraft(recoveryCandidate);
                    setRecoveryCandidate(null);
                  }}
                >
                  Restore Snapshot
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    journalRepository.clearRecoveryDraft(draft.id);
                    setRecoveryCandidate(null);
                  }}
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Optional Non-Judgmental Writing Progress */}
        {showProgress && (
          <div className="secondary-panel" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span className="index-tag">Factual Writing Log</span>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '0.35rem' }}>
                  A simple factual count of your entries and dates in local storage—no scores or targets.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowProgress(false)}
              >
                Close
              </button>
            </div>

            <div className="progress-grid">
              <div className="progress-stat">
                <div className="mono-label">Drafts</div>
                <div className="progress-stat-val">{progressStats.draftCount}</div>
              </div>
              <div className="progress-stat">
                <div className="mono-label">Published</div>
                <div className="progress-stat-val">{progressStats.publishedCount}</div>
              </div>
              <div className="progress-stat">
                <div className="mono-label">Total Words</div>
                <div className="progress-stat-val">{progressStats.totalWords}</div>
              </div>
              <div className="progress-stat">
                <div className="mono-label">Active Dates</div>
                <div className="progress-stat-val">{progressStats.activeDates.length}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem' }}>
              <span className="mono-label">Voluntary Side-by-Side Reflection</span>
              <div className="split-grid" style={{ marginTop: '0.5rem', gap: '0.75rem' }}>
                <select
                  aria-label="Select earlier or first article to compare"
                  className="field-select"
                  value={compareLeftId}
                  onChange={(e) => setCompareLeftId(e.target.value)}
                >
                  <option value="">Select entry A...</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title || 'Untitled'} ({a.publishedAt})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Select second article to compare"
                  className="field-select"
                  value={compareRightId}
                  onChange={(e) => setCompareRightId(e.target.value)}
                >
                  <option value="">Select entry B...</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title || 'Untitled'} ({a.publishedAt})
                    </option>
                  ))}
                </select>
              </div>
              {(compareLeft || compareRight) && (
                <div className="split-grid" style={{ marginTop: '0.75rem' }}>
                  <div className="panel-card">
                    <div className="mono-label">{compareLeft?.publishedAt}</div>
                    <h4 style={{ marginTop: '0.3rem' }}>{compareLeft?.title || 'None selected'}</h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '0.45rem' }}>
                      {compareLeft?.excerpt || `${countArticleWords(compareLeft?.blocks ?? [])} words`}
                    </p>
                  </div>
                  <div className="panel-card">
                    <div className="mono-label">{compareRight?.publishedAt}</div>
                    <h4 style={{ marginTop: '0.3rem' }}>{compareRight?.title || 'None selected'}</h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '0.45rem' }}>
                      {compareRight?.excerpt || `${countArticleWords(compareRight?.blocks ?? [])} words`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="workspace-grid">
          {/* Article List Sidebar */}
          <aside className="workspace-sidebar" aria-label="Saved articles">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-label">Articles ({articles.length})</span>
              <button
                type="button"
                className="icon-btn"
                title="Reset to sample starter articles"
                onClick={handleResetSamples}
              >
                <RotateCcw size={13} aria-hidden="true" />
              </button>
            </div>

            <input
              type="search"
              className="field-input"
              placeholder="Filter articles..."
              value={listSearch}
              onChange={(e) => setListSearch(e.target.value)}
              aria-label="Filter saved articles"
            />

            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {(['all', 'draft', 'published'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                  style={{ flex: 1, padding: '0.25rem 0.4rem', minHeight: '30px', fontSize: '0.68rem' }}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="workspace-article-list">
              {filteredSidebarArticles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`workspace-article-item ${item.id === draft.id ? 'active' : ''}`}
                  onClick={() => handleSelectArticle(item)}
                >
                  <div className="workspace-article-title">
                    {(item.id === draft.id ? draft.title : item.title).trim() ||
                      'Untitled Draft'}
                  </div>
                  <div className="workspace-article-meta">
                    <span
                      style={{
                        color:
                          item.status === 'published'
                            ? 'var(--status-live)'
                            : 'var(--status-draft)',
                      }}
                    >
                      {item.status.toUpperCase()}
                    </span>
                    <span>{item.updatedAt.slice(0, 10)}</span>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* Main Distraction-Light Canvas */}
          <div className="editor-canvas-wrap">
            <div className="editor-actions-bar">
              <div className="editor-action-group">
                <span
                  className={`status-badge ${
                    draft.status === 'published'
                      ? 'status-badge--live'
                      : 'status-badge--draft'
                  }`}
                >
                  {draft.status === 'published' ? 'Published (Local)' : 'Draft (Private)'}
                </span>
                <span className="mono-label">{saveMessage}</span>
                <span className="mono-label">
                  · {currentWords} words ({currentMinutes} min)
                </span>
              </div>

              <div className="editor-action-group">
                <button
                  type="button"
                  className={`btn btn-sm ${mode === 'preview' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setMode((m) => (m === 'write' ? 'preview' : 'write'))}
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>{mode === 'write' ? 'Preview' : 'Back to Editor'}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowMetadata((v) => !v)}
                >
                  <SlidersHorizontal size={14} aria-hidden="true" />
                  <span>Metadata</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowAiPanel((v) => !v)}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>AI Feedback</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleManualSave}
                >
                  <Save size={14} aria-hidden="true" />
                  <span>Save</span>
                </button>

                <button
                  type="button"
                  className={`btn btn-sm ${
                    draft.status === 'published' ? 'btn-ghost' : 'btn-primary'
                  }`}
                  onClick={handleTogglePublish}
                >
                  <Globe size={14} aria-hidden="true" />
                  <span>{draft.status === 'published' ? 'Unpublish' : 'Publish'}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleExportMarkdown}
                  title="Download article as Markdown"
                >
                  <Download size={14} aria-hidden="true" />
                </button>

                {!confirmDelete ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Delete article"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{
                      backgroundColor: 'var(--status-danger-dim)',
                      color: 'var(--status-danger)',
                      borderColor: 'rgba(217,107,107,0.45)',
                    }}
                    onClick={handleDeleteArticle}
                  >
                    Confirm Delete
                  </button>
                )}
              </div>
            </div>

            {uploadWarning && (
              <div className="notice-banner">
                <Info size={16} aria-hidden="true" />
                <span>{uploadWarning}</span>
              </div>
            )}

            {/* Secondary Metadata Panel */}
            {showMetadata && (
              <div className="secondary-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="index-tag">Article Metadata (Optional)</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowMetadata(false)}
                  >
                    Done
                  </button>
                </div>

                <div className="split-grid">
                  <div className="field-group">
                    <label htmlFor="meta-category" className="field-label">
                      Category
                    </label>
                    <select
                      id="meta-category"
                      className="field-select"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          category: e.target.value as JournalCategory,
                        }))
                      }
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="meta-date" className="field-label">
                      Publication Date
                    </label>
                    <input
                      id="meta-date"
                      type="date"
                      className="field-input"
                      value={draft.publishedAt}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, publishedAt: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="split-grid">
                  <div className="field-group">
                    <label htmlFor="meta-slug" className="field-label">
                      URL Slug
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        id="meta-slug"
                        type="text"
                        className="field-input"
                        value={draft.slug}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, slug: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            slug: slugifyTitle(prev.title),
                          }))
                        }
                      >
                        From Title
                      </button>
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="meta-tags" className="field-label">
                      Tags (comma separated)
                    </label>
                    <input
                      id="meta-tags"
                      type="text"
                      className="field-input"
                      value={draft.tags.join(', ')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          tags: e.target.value
                            .split(',')
                            .map((t) => t.trim())
                            .filter(Boolean),
                        }))
                      }
                      placeholder="Blender, PBR, Node.js"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="meta-excerpt" className="field-label">
                    Short Excerpt
                  </label>
                  <textarea
                    id="meta-excerpt"
                    className="field-textarea"
                    style={{ minHeight: '72px' }}
                    value={draft.excerpt}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, excerpt: e.target.value }))
                    }
                    placeholder="Optional short summary shown on Journal cards..."
                  />
                </div>

                <div className="split-grid">
                  <div className="field-group">
                    <label htmlFor="meta-cover-url" className="field-label">
                      Cover Image URL or Upload
                    </label>
                    <input
                      id="meta-cover-url"
                      type="text"
                      className="field-input"
                      value={draft.coverImage?.src ?? ''}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          coverImage: {
                            src: e.target.value,
                            alt: prev.coverImage?.alt ?? prev.title,
                            caption: prev.coverImage?.caption ?? '',
                            placeholderLabel:
                              prev.coverImage?.placeholderLabel ?? 'Cover image',
                          },
                        }))
                      }
                      placeholder="https://... or upload below"
                    />
                    <label className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}>
                      <ImagePlus size={14} aria-hidden="true" />
                      <span>Upload Cover Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                          handleImageFileUpload(e, (dataUrl) =>
                            setDraft((prev) => ({
                              ...prev,
                              coverImage: {
                                src: dataUrl,
                                alt: prev.coverImage?.alt ?? prev.title,
                                caption: prev.coverImage?.caption ?? '',
                                placeholderLabel: 'Uploaded Cover',
                              },
                            }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <div className="field-group">
                    <label htmlFor="meta-cover-alt" className="field-label">
                      Cover Alt Text &amp; Related Project
                    </label>
                    <input
                      id="meta-cover-alt"
                      type="text"
                      className="field-input"
                      value={draft.coverImage?.alt ?? ''}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          coverImage: {
                            src: prev.coverImage?.src ?? '',
                            alt: e.target.value,
                            caption: prev.coverImage?.caption ?? '',
                          },
                        }))
                      }
                      placeholder="Describe cover image for accessibility..."
                    />
                    <select
                      aria-label="Related project"
                      className="field-select"
                      value={draft.relatedProjectSlugs?.[0] ?? ''}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          relatedProjectSlugs: e.target.value ? [e.target.value] : [],
                        }))
                      }
                    >
                      <option value="">No linked project</option>
                      {PROJECTS.map((p) => (
                        <option key={p.id} value={p.slug}>
                          Link Project: {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Optional Non-Destructive AI Feedback Panel */}
            {showAiPanel && (
              <div className="secondary-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="index-tag">Writing Feedback (Opt-In, Non-Destructive)</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowAiPanel(false)}
                  >
                    Close
                  </button>
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <strong>Status: No AI provider is configured by default.</strong>{' '}
                  This frontend prototype never fakes AI reviews. If you want to test
                  real editorial feedback without modifying your article text, you may
                  optionally supply an OpenRouter API key for this browser session only.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                  <input
                    type="password"
                    className="field-input"
                    style={{ flex: 1, minWidth: '220px' }}
                    placeholder="Optional OpenRouter API key (kept in memory only)"
                    value={openRouterKey}
                    onChange={(e) => setOpenRouterKey(e.target.value)}
                    aria-label="Optional OpenRouter API key"
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!openRouterKey.trim() || aiStatus === 'loading'}
                    onClick={handleRequestOpenRouterFeedback}
                  >
                    {aiStatus === 'loading' ? 'Reviewing...' : 'Request Feedback'}
                  </button>
                </div>

                {aiStatus === 'error' && (
                  <p style={{ color: 'var(--status-danger)', fontSize: '0.85rem' }}>
                    {aiFeedbackText}
                  </p>
                )}

                {aiStatus === 'done' && aiFeedbackText && (
                  <div
                    className="panel-card"
                    style={{
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.88rem',
                      color: 'var(--ink-secondary)',
                      lineHeight: 1.65,
                    }}
                  >
                    {aiFeedbackText}
                  </div>
                )}
              </div>
            )}

            {/* WRITE OR PREVIEW MODE */}
            {mode === 'write' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  className="editor-title-input"
                  placeholder="Start with a title..."
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, title: e.target.value }))
                  }
                  aria-label="Article title"
                />

                <input
                  type="text"
                  className="editor-subtitle-input"
                  placeholder="Optional subtitle or brief framing note..."
                  value={draft.subtitle ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, subtitle: e.target.value }))
                  }
                  aria-label="Article subtitle"
                />

                {draft.blocks.map((block, index) => (
                  <div key={block.id} className="block-item">
                    <div className="block-item-toolbar">
                      <span className="block-type-pill">
                        {index + 1}. {block.type}
                      </span>
                      <div className="block-controls">
                        <button
                          type="button"
                          className="icon-btn"
                          disabled={index === 0}
                          onClick={() => moveBlock(index, -1)}
                          aria-label="Move block up"
                          title="Move up"
                        >
                          <ArrowUp size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          disabled={index === draft.blocks.length - 1}
                          onClick={() => moveBlock(index, 1)}
                          aria-label="Move block down"
                          title="Move down"
                        >
                          <ArrowDown size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => insertBlockAfter(index, 'paragraph')}
                          title="Insert paragraph below"
                        >
                          + Text
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => insertBlockAfter(index, 'image')}
                          title="Insert image below"
                        >
                          + Img
                        </button>
                        <button
                          type="button"
                          className="icon-btn icon-btn--danger"
                          disabled={draft.blocks.length <= 1}
                          onClick={() => removeBlock(block.id)}
                          aria-label="Remove block"
                          title="Remove block"
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {block.type === 'paragraph' && (
                      <>
                        <div className="inline-format-bar">
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              applyInlineFormat(block.id, '**', '**', 'bold text')
                            }
                          >
                            <strong>B</strong>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              applyInlineFormat(block.id, '*', '*', 'italic text')
                            }
                          >
                            <em>I</em>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              applyInlineFormat(block.id, '`', '`', 'code')
                            }
                          >
                            {'`code`'}
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              applyInlineFormat(
                                block.id,
                                '[',
                                '](https://example.com)',
                                'link label'
                              )
                            }
                          >
                            Link
                          </button>
                        </div>
                        <textarea
                          ref={(el) => {
                            textareaRefs.current[block.id] = el;
                          }}
                          className="block-textarea"
                          placeholder="Write freely..."
                          value={block.text}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              text: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </>
                    )}

                    {block.type === 'heading' && (
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <select
                          aria-label="Heading level"
                          className="field-select"
                          style={{ width: '90px' }}
                          value={block.level}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              level: Number(e.target.value) as 2 | 3,
                            } as ContentBlock))
                          }
                        >
                          <option value={2}>H2</option>
                          <option value={3}>H3</option>
                        </select>
                        <input
                          type="text"
                          className="field-input"
                          style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}
                          placeholder="Section heading..."
                          value={block.text}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              text: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}

                    {block.type === 'list' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            type="button"
                            className={`filter-btn ${!block.ordered ? 'active' : ''}`}
                            style={{ minHeight: '28px', padding: '0.2rem 0.6rem' }}
                            onClick={() =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                ordered: false,
                              } as ContentBlock))
                            }
                          >
                            Bullet List
                          </button>
                          <button
                            type="button"
                            className={`filter-btn ${block.ordered ? 'active' : ''}`}
                            style={{ minHeight: '28px', padding: '0.2rem 0.6rem' }}
                            onClick={() =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                ordered: true,
                              } as ContentBlock))
                            }
                          >
                            Numbered List
                          </button>
                        </div>
                        <textarea
                          className="block-textarea"
                          placeholder="One list item per line..."
                          value={block.items.join('\n')}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              items: e.target.value.split('\n'),
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}

                    {block.type === 'quote' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <textarea
                          ref={(el) => {
                            textareaRefs.current[block.id] = el;
                          }}
                          className="block-textarea"
                          placeholder="Quote or reflection..."
                          value={block.text}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              text: e.target.value,
                            } as ContentBlock))
                          }
                        />
                        <input
                          type="text"
                          className="field-input"
                          placeholder="Optional attribution..."
                          value={block.attribution ?? ''}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              attribution: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}

                    {block.type === 'callout' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <select
                          aria-label="Callout tone"
                          className="field-select"
                          style={{ maxWidth: '220px' }}
                          value={block.tone}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              tone: e.target.value as CalloutTone,
                            } as ContentBlock))
                          }
                        >
                          <option value="Technical Note">Technical Note</option>
                          <option value="Decision">Decision</option>
                          <option value="Lesson Learned">Lesson Learned</option>
                        </select>
                        <textarea
                          ref={(el) => {
                            textareaRefs.current[block.id] = el;
                          }}
                          className="block-textarea"
                          placeholder="Note or takeaway..."
                          value={block.text}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              text: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}

                    {block.type === 'code' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div className="split-grid" style={{ gap: '0.5rem' }}>
                          <input
                            type="text"
                            className="field-input"
                            placeholder="Language (e.g. javascript, ts, glsl)"
                            value={block.language}
                            onChange={(e) =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                language: e.target.value,
                              } as ContentBlock))
                            }
                          />
                          <input
                            type="text"
                            className="field-input"
                            placeholder="Optional filename (e.g. parser.js)"
                            value={block.filename ?? ''}
                            onChange={(e) =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                filename: e.target.value,
                              } as ContentBlock))
                            }
                          />
                        </div>
                        <textarea
                          className="block-textarea block-textarea--code"
                          placeholder="Paste or write code..."
                          value={block.code}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              code: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}

                    {block.type === 'image' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                          <input
                            type="text"
                            className="field-input"
                            style={{ flex: 1, minWidth: '200px' }}
                            placeholder="Image URL (or leave empty for labeled placeholder)"
                            value={block.src}
                            onChange={(e) =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                src: e.target.value,
                              } as ContentBlock))
                            }
                          />
                          <label className="btn btn-secondary btn-sm">
                            <ImagePlus size={14} aria-hidden="true" />
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              hidden
                              onChange={(e) =>
                                handleImageFileUpload(e, (dataUrl) =>
                                  updateBlock(block.id, (prev) => ({
                                    ...prev,
                                    src: dataUrl,
                                  } as ContentBlock))
                                )
                              }
                            />
                          </label>
                        </div>

                        <div className="split-grid" style={{ gap: '0.5rem' }}>
                          <input
                            type="text"
                            className="field-input"
                            placeholder="Alt text (describe image)"
                            value={block.alt}
                            onChange={(e) =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                alt: e.target.value,
                              } as ContentBlock))
                            }
                          />
                          <input
                            type="text"
                            className="field-input"
                            placeholder="Optional credit"
                            value={block.credit ?? ''}
                            onChange={(e) =>
                              updateBlock(block.id, (prev) => ({
                                ...prev,
                                credit: e.target.value,
                              } as ContentBlock))
                            }
                          />
                        </div>

                        <input
                          type="text"
                          className="field-input"
                          placeholder="Image caption..."
                          value={block.caption ?? ''}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              caption: e.target.value,
                            } as ContentBlock))
                          }
                        />

                        {block.src && (
                          <div style={{ maxWidth: '340px' }}>
                            <VisualFrame
                              src={block.src}
                              alt={block.alt || 'Uploaded preview'}
                              frameTitle="IMAGE PREVIEW"
                              aspect="16-10"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {block.type === 'gallery' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {block.items.map((item, gIdx) => (
                          <div key={item.id} className="panel-card" style={{ padding: '0.75rem' }}>
                            <div className="mono-label" style={{ marginBottom: '0.45rem' }}>
                              Gallery Slot {gIdx + 1}
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                              <input
                                type="text"
                                className="field-input"
                                style={{ flex: 1, minWidth: '180px' }}
                                placeholder="Image URL..."
                                value={item.src}
                                onChange={(e) =>
                                  updateBlock(block.id, (prev) => {
                                    if (prev.type !== 'gallery') return prev;
                                    return {
                                      ...prev,
                                      items: prev.items.map((it) =>
                                        it.id === item.id ? { ...it, src: e.target.value } : it
                                      ),
                                    };
                                  })
                                }
                              />
                              <label className="btn btn-secondary btn-sm">
                                <ImagePlus size={14} aria-hidden="true" />
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  hidden
                                  onChange={(e) =>
                                    handleImageFileUpload(e, (dataUrl) =>
                                      updateBlock(block.id, (prev) => {
                                        if (prev.type !== 'gallery') return prev;
                                        return {
                                          ...prev,
                                          items: prev.items.map((it) =>
                                            it.id === item.id ? { ...it, src: dataUrl } : it
                                          ),
                                        };
                                      })
                                    )
                                  }
                                />
                              </label>
                            </div>
                            <div className="split-grid" style={{ gap: '0.5rem' }}>
                              <input
                                type="text"
                                className="field-input"
                                placeholder="Alt text"
                                value={item.alt}
                                onChange={(e) =>
                                  updateBlock(block.id, (prev) => {
                                    if (prev.type !== 'gallery') return prev;
                                    return {
                                      ...prev,
                                      items: prev.items.map((it) =>
                                        it.id === item.id ? { ...it, alt: e.target.value } : it
                                      ),
                                    };
                                  })
                                }
                              />
                              <input
                                type="text"
                                className="field-input"
                                placeholder="Caption"
                                value={item.caption ?? ''}
                                onChange={(e) =>
                                  updateBlock(block.id, (prev) => {
                                    if (prev.type !== 'gallery') return prev;
                                    return {
                                      ...prev,
                                      items: prev.items.map((it) =>
                                        it.id === item.id ? { ...it, caption: e.target.value } : it
                                      ),
                                    };
                                  })
                                }
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {block.type === 'comparison' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                        <div className="split-grid" style={{ gap: '0.5rem' }}>
                          <div className="field-group">
                            <span className="mono-label">Before Image &amp; Label</span>
                            <input
                              type="text"
                              className="field-input"
                              placeholder="Before label"
                              value={block.beforeLabel}
                              onChange={(e) =>
                                updateBlock(block.id, (prev) => ({
                                  ...prev,
                                  beforeLabel: e.target.value,
                                } as ContentBlock))
                              }
                            />
                            <input
                              type="text"
                              className="field-input"
                              placeholder="Before URL (optional)"
                              value={block.beforeSrc}
                              onChange={(e) =>
                                updateBlock(block.id, (prev) => ({
                                  ...prev,
                                  beforeSrc: e.target.value,
                                } as ContentBlock))
                              }
                            />
                            <label className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                              <ImagePlus size={14} aria-hidden="true" />
                              <span>Upload Before</span>
                              <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) =>
                                  handleImageFileUpload(e, (dataUrl) =>
                                    updateBlock(block.id, (prev) => ({
                                      ...prev,
                                      beforeSrc: dataUrl,
                                    } as ContentBlock))
                                  )
                                }
                              />
                            </label>
                          </div>

                          <div className="field-group">
                            <span className="mono-label">After Image &amp; Label</span>
                            <input
                              type="text"
                              className="field-input"
                              placeholder="After label"
                              value={block.afterLabel}
                              onChange={(e) =>
                                updateBlock(block.id, (prev) => ({
                                  ...prev,
                                  afterLabel: e.target.value,
                                } as ContentBlock))
                              }
                            />
                            <input
                              type="text"
                              className="field-input"
                              placeholder="After URL (optional)"
                              value={block.afterSrc}
                              onChange={(e) =>
                                updateBlock(block.id, (prev) => ({
                                  ...prev,
                                  afterSrc: e.target.value,
                                } as ContentBlock))
                              }
                            />
                            <label className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                              <ImagePlus size={14} aria-hidden="true" />
                              <span>Upload After</span>
                              <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) =>
                                  handleImageFileUpload(e, (dataUrl) =>
                                    updateBlock(block.id, (prev) => ({
                                      ...prev,
                                      afterSrc: dataUrl,
                                    } as ContentBlock))
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>

                        <input
                          type="text"
                          className="field-input"
                          placeholder="Comparison caption..."
                          value={block.caption ?? ''}
                          onChange={(e) =>
                            updateBlock(block.id, (prev) => ({
                              ...prev,
                              caption: e.target.value,
                            } as ContentBlock))
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}

                {/* Add Block Controls */}
                <div className="add-block-bar" aria-label="Add content block">
                  <span className="mono-label" style={{ alignSelf: 'center', marginRight: '0.35rem' }}>
                    Add block:
                  </span>
                  {(
                    [
                      ['paragraph', 'Paragraph'],
                      ['heading', 'Heading'],
                      ['image', 'Image'],
                      ['gallery', 'Gallery'],
                      ['comparison', 'Before/After'],
                      ['code', 'Code'],
                      ['list', 'List'],
                      ['quote', 'Quote'],
                      ['callout', 'Callout'],
                    ] as const
                  ).map(([type, label]) => (
                    <button
                      key={type}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        insertBlockAfter(draft.blocks.length - 1, type)
                      }
                    >
                      + {label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* PREVIEW MODE — Matches Public Article Page */
              <div>
                <div style={{ marginBottom: '1.5rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                    <span className="index-tag">{draft.category}</span>
                    <span className="mono-label">{draft.publishedAt}</span>
                    <span className="mono-label">· {currentMinutes} min read</span>
                    <span className="status-badge status-badge--accent">
                      <Check size={12} aria-hidden="true" />
                      Live Preview
                    </span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginTop: '0.6rem' }}>
                    {draft.title || 'Untitled Article'}
                  </h2>
                  {draft.subtitle && (
                    <p style={{ color: 'var(--ink-secondary)', marginTop: '0.65rem', fontSize: '1.05rem' }}>
                      {draft.subtitle}
                    </p>
                  )}
                </div>

                {draft.coverImage && (
                  <div style={{ marginBottom: '1.75rem' }}>
                    <VisualFrame
                      src={draft.coverImage.src}
                      alt={draft.coverImage.alt || draft.title || 'Cover preview'}
                      placeholderLabel={draft.coverImage.placeholderLabel ?? 'Cover preview'}
                      frameTitle="COVER PREVIEW"
                      aspect="16-9"
                    />
                  </div>
                )}

                {previewHeadings.length >= 2 && (
                  <div className="article-toc" style={{ marginBottom: '1.75rem', position: 'static' }}>
                    <span className="mono-label">Table of Contents</span>
                    <ul className="article-toc-list">
                      {previewHeadings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="article-toc-link">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <ArticleContentRenderer blocks={draft.blocks} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

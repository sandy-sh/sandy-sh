import { SAMPLE_ARTICLES } from '../data/sampleArticles';
import type { ContentBlock, JournalArticle } from '../types/portfolio';

const STORAGE_KEY = 'sandy_sh_journal_articles_v1';
const RECOVERY_KEY = 'sandy_sh_journal_unsaved_recovery_v1';

export interface JournalRepository {
  readonly storageKind: 'local-prototype';
  listAll(): JournalArticle[];
  listPublished(): JournalArticle[];
  getById(id: string): JournalArticle | undefined;
  getPublishedBySlug(slug: string): JournalArticle | undefined;
  save(article: JournalArticle): JournalArticle;
  delete(id: string): void;
  resetToSamples(): JournalArticle[];
  saveRecoveryDraft(article: JournalArticle): void;
  getRecoveryDraft(articleId: string): JournalArticle | null;
  clearRecoveryDraft(articleId?: string): void;
}

function safeReadStorage(): JournalArticle[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed as JournalArticle[];
  } catch {
    return null;
  }
}

function safeWriteStorage(articles: JournalArticle[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  } catch (err) {
    console.warn('Could not persist journal articles to localStorage:', err);
  }
}

class LocalJournalRepository implements JournalRepository {
  readonly storageKind = 'local-prototype' as const;

  private ensureInitialized(): JournalArticle[] {
    const existing = safeReadStorage();
    if (existing && existing.length > 0) {
      return existing;
    }
    const seeded = structuredClone(SAMPLE_ARTICLES);
    safeWriteStorage(seeded);
    return seeded;
  }

  listAll(): JournalArticle[] {
    return this.ensureInitialized().sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  listPublished(): JournalArticle[] {
    return this.ensureInitialized()
      .filter((article) => article.status === 'published')
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
  }

  getById(id: string): JournalArticle | undefined {
    return this.ensureInitialized().find((article) => article.id === id);
  }

  getPublishedBySlug(slug: string): JournalArticle | undefined {
    return this.ensureInitialized().find(
      (article) => article.slug === slug && article.status === 'published'
    );
  }

  save(article: JournalArticle): JournalArticle {
    const all = this.ensureInitialized();
    const updated: JournalArticle = {
      ...article,
      updatedAt: new Date().toISOString(),
    };
    const idx = all.findIndex((item) => item.id === updated.id);
    if (idx >= 0) {
      all[idx] = updated;
    } else {
      all.unshift(updated);
    }
    safeWriteStorage(all);
    return updated;
  }

  delete(id: string): void {
    const filtered = this.ensureInitialized().filter((item) => item.id !== id);
    safeWriteStorage(filtered);
  }

  resetToSamples(): JournalArticle[] {
    const seeded = structuredClone(SAMPLE_ARTICLES);
    safeWriteStorage(seeded);
    this.clearRecoveryDraft();
    return seeded;
  }

  saveRecoveryDraft(article: JournalArticle): void {
    try {
      window.localStorage.setItem(
        RECOVERY_KEY,
        JSON.stringify({
          articleId: article.id,
          savedAt: new Date().toISOString(),
          article,
        })
      );
    } catch {
      // Ignore storage quota errors for transient recovery buffer
    }
  }

  getRecoveryDraft(articleId: string): JournalArticle | null {
    try {
      const raw = window.localStorage.getItem(RECOVERY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as {
        articleId?: string;
        article?: JournalArticle;
      };
      if (parsed.articleId === articleId && parsed.article) {
        return parsed.article;
      }
      return null;
    } catch {
      return null;
    }
  }

  clearRecoveryDraft(articleId?: string): void {
    try {
      if (!articleId) {
        window.localStorage.removeItem(RECOVERY_KEY);
        return;
      }
      const raw = window.localStorage.getItem(RECOVERY_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { articleId?: string };
      if (parsed.articleId === articleId) {
        window.localStorage.removeItem(RECOVERY_KEY);
      }
    } catch {
      // Ignore
    }
  }
}

export const journalRepository: JournalRepository = new LocalJournalRepository();

export function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || `untitled-${Date.now().toString(36)}`;
}

export function estimateReadingMinutes(blocks: ContentBlock[]): number {
  const words = blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
        case 'heading':
        case 'quote':
        case 'callout':
          return block.text;
        case 'list':
          return block.items.join(' ');
        case 'code':
          return block.code;
        case 'image':
          return block.caption ?? '';
        case 'gallery':
          return block.items.map((i) => i.caption ?? '').join(' ');
        case 'comparison':
          return block.caption ?? '';
      }
    })
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 190));
}

export function countArticleWords(blocks: ContentBlock[]): number {
  const text = blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
        case 'heading':
        case 'quote':
        case 'callout':
          return block.text;
        case 'list':
          return block.items.join(' ');
        case 'code':
          return block.code;
        default:
          return '';
      }
    })
    .join(' ')
    .trim();

  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

export function articleToMarkdown(article: JournalArticle): string {
  const lines: string[] = [
    `---`,
    `title: "${article.title.replace(/"/g, '\\"')}"`,
    article.subtitle ? `subtitle: "${article.subtitle.replace(/"/g, '\\"')}"` : '',
    `category: "${article.category}"`,
    `status: "${article.status}"`,
    `date: "${article.publishedAt}"`,
    `tags: [${article.tags.map((t) => `"${t}"`).join(', ')}]`,
    `---`,
    '',
    `# ${article.title}`,
    article.subtitle ? `\n_${article.subtitle}_` : '',
    '',
  ].filter((line) => line !== undefined);

  for (const block of article.blocks) {
    switch (block.type) {
      case 'heading':
        lines.push(`${'#'.repeat(block.level)} ${block.text}`, '');
        break;
      case 'paragraph':
        lines.push(block.text, '');
        break;
      case 'list':
        block.items.forEach((item, idx) => {
          lines.push(block.ordered ? `${idx + 1}. ${item}` : `- ${item}`);
        });
        lines.push('');
        break;
      case 'quote':
        lines.push(`> ${block.text}`);
        if (block.attribution) lines.push(`> — ${block.attribution}`);
        lines.push('');
        break;
      case 'code':
        lines.push(`\`\`\`${block.language}`, block.code, '```', '');
        break;
      case 'callout':
        lines.push(`> **${block.tone}:** ${block.text}`, '');
        break;
      case 'image':
        lines.push(`![${block.alt}](${block.src || 'placeholder'})`);
        if (block.caption) lines.push(`*${block.caption}*`);
        lines.push('');
        break;
      case 'gallery':
        block.items.forEach((item) => {
          lines.push(`![${item.alt}](${item.src || 'placeholder'})`);
        });
        lines.push('');
        break;
      case 'comparison':
        lines.push(
          `<!-- Comparison: ${block.beforeLabel} vs ${block.afterLabel} -->`,
          block.caption ? `*${block.caption}*` : '',
          ''
        );
        break;
    }
  }

  return lines.join('\n');
}

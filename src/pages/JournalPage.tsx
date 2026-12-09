import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PenLine, Search } from 'lucide-react';
import type { JournalCategory } from '../types/portfolio';
import {
  estimateReadingMinutes,
  journalRepository,
} from '../services/journalRepository';
import { VisualFrame } from '../components/VisualFrame';

type JournalFilter = 'All' | JournalCategory;

const JOURNAL_CATEGORIES: JournalFilter[] = [
  'All',
  '3D Art',
  'Technical Art',
  'System Design',
  'Gameplay Systems',
  'Web Development',
  'Project Devlog',
];

export function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState<JournalFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Public listing strictly reads only published articles; drafts never leak here.
  const publishedArticles = journalRepository.listPublished();

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        (article.subtitle?.toLowerCase().includes(query) ?? false) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [publishedArticles, selectedCategory, searchQuery]);

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.25rem',
            }}
          >
            <div>
              <span className="index-tag">03 / Journal</span>
              <h1>Process Notes &amp; Writing</h1>
              <p className="page-intro-lead">
                A running record of experiments, 3D breakdowns, technical decisions,
                debugging notes, and lessons learned while building.
              </p>
            </div>

            <Link to="/journal/editor" className="btn btn-secondary">
              <PenLine size={15} aria-hidden="true" />
              <span>Open Writing Workspace (Local Prototype)</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter journal entries by category">
              {JOURNAL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="search-input-wrap">
              <Search size={15} className="search-input-icon" aria-hidden="true" />
              <label htmlFor="journal-search" className="sr-only">
                Search journal entries
              </label>
              <input
                id="journal-search"
                type="search"
                className="search-input"
                placeholder="Search title, topic, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="journal-grid">
              {filteredArticles.map((article) => {
                const minutes = estimateReadingMinutes(article.blocks);
                return (
                  <article key={article.id} className="journal-card">
                    <div className="project-card-media">
                      <VisualFrame
                        src={article.coverImage?.src}
                        alt={
                          article.coverImage?.alt ??
                          `Cover image for ${article.title}`
                        }
                        placeholderLabel={
                          article.coverImage?.placeholderLabel ??
                          'Cover image placeholder'
                        }
                        frameTitle={`JRN // ${article.category.toUpperCase()}`}
                        aspect="16-10"
                      />
                    </div>
                    <div className="journal-card-body">
                      <div className="journal-card-meta">
                        <span style={{ color: 'var(--accent)' }}>{article.category}</span>
                        <span>·</span>
                        <span>
                          {article.isSample
                            ? `Sample (${article.publishedAt})`
                            : article.publishedAt}
                        </span>
                        <span>·</span>
                        <span>{minutes} min read</span>
                        {article.isSample && (
                          <span className="status-badge status-badge--draft">
                            Sample Content
                          </span>
                        )}
                      </div>

                      <h2 className="journal-card-title">
                        <Link
                          to={`/journal/${article.slug}`}
                          className="journal-card-link"
                        >
                          {article.title}
                        </Link>
                      </h2>

                      <p className="journal-card-excerpt">{article.excerpt}</p>

                      {article.tags.length > 0 && (
                        <div className="project-card-tags">
                          {article.tags.map((tag) => (
                            <span key={tag} className="meta-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No matching published articles</h3>
              <p>
                No published entries matched your current filter or search query.
                Unpublished drafts remain hidden inside the private Writing Workspace.
              </p>
              <div style={{ marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Reset filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

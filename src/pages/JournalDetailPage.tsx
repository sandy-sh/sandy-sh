import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import {
  estimateReadingMinutes,
  journalRepository,
} from '../services/journalRepository';
import {
  ArticleContentRenderer,
  extractHeadings,
} from '../components/ArticleContentRenderer';
import { VisualFrame } from '../components/VisualFrame';

export function JournalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const publishedArticles = journalRepository.listPublished();
  const articleIndex = publishedArticles.findIndex((item) => item.slug === slug);
  const article = articleIndex >= 0 ? publishedArticles[articleIndex] : undefined;

  if (!article) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-state">
            <h1>Article not found or unpublished</h1>
            <p>
              This article either does not exist or is currently saved as a private
              draft inside the Writing Workspace.
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to="/journal" className="btn btn-secondary">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Journal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const headings = extractHeadings(article.blocks);
  const showToc = headings.length >= 2;
  const readingMinutes = estimateReadingMinutes(article.blocks);

  const prevArticle =
    articleIndex < publishedArticles.length - 1
      ? publishedArticles[articleIndex + 1]
      : null;
  const nextArticle =
    articleIndex > 0 ? publishedArticles[articleIndex - 1] : null;

  const relatedProjects = PROJECTS.filter((p) =>
    article.relatedProjectSlugs?.includes(p.slug)
  );
  const relatedArticles = publishedArticles
    .filter(
      (a) =>
        a.id !== article.id &&
        (a.category === article.category ||
          a.tags.some((t) => article.tags.includes(t)))
    )
    .slice(0, 2);

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <Link to="/journal" className="text-link" style={{ marginBottom: '1.25rem' }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Journal Entries</span>
          </Link>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.65rem',
              alignItems: 'center',
              marginTop: '0.5rem',
            }}
          >
            <span className="index-tag">{article.category}</span>
            <span className="mono-label">
              {article.isSample
                ? `Sample Date: ${article.publishedAt}`
                : article.publishedAt}
            </span>
            <span className="mono-label">· {readingMinutes} min read</span>
            {article.isSample && (
              <span className="status-badge status-badge--draft">Sample Content</span>
            )}
          </div>

          <h1 style={{ maxWidth: '24ch' }}>{article.title}</h1>
          {article.subtitle && <p className="page-intro-lead">{article.subtitle}</p>}

          {article.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.15rem' }}>
              {article.tags.map((tag) => (
                <span key={tag} className="meta-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: '2rem' }}>
        <div className="container">
          {article.coverImage && (
            <figure style={{ margin: '0 0 2rem' }}>
              <VisualFrame
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                placeholderLabel={
                  article.coverImage.placeholderLabel ?? 'Cover image placeholder'
                }
                frameTitle={`ARTICLE // ${article.category.toUpperCase()}`}
                aspect="16-9"
              />
              {article.coverImage.caption && (
                <figcaption className="article-figcaption">
                  <span>{article.coverImage.caption}</span>
                </figcaption>
              )}
            </figure>
          )}

          {article.isSample && (
            <div className="notice-banner" style={{ marginBottom: '2rem' }}>
              <Info
                size={18}
                style={{ color: 'var(--status-wip)', flexShrink: 0, marginTop: '2px' }}
                aria-hidden="true"
              />
              <div>
                <strong>Sample Entry:</strong> This article demonstrates the long-form
                Journal layout. You can edit, unpublish, or replace it inside the{' '}
                <Link
                  to={`/journal/editor/${article.id}`}
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  Writing Workspace
                </Link>
                .
              </div>
            </div>
          )}

          <div className={`article-layout ${showToc ? 'article-layout--with-toc' : ''}`}>
            {showToc && (
              <aside className="article-toc" aria-label="Table of contents">
                <span className="mono-label">Contents</span>
                <ul className="article-toc-list">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className={`article-toc-link ${
                          heading.level === 3 ? 'article-toc-link--sub' : ''
                        }`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div>
              <ArticleContentRenderer blocks={article.blocks} />

              {/* Previous / Next Article Navigation */}
              {(prevArticle || nextArticle) && (
                <nav
                  aria-label="Article navigation"
                  className="split-grid"
                  style={{
                    marginTop: '3rem',
                    paddingTop: '1.75rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    {prevArticle && (
                      <Link
                        to={`/journal/${prevArticle.slug}`}
                        className="panel-card"
                        style={{ display: 'block', height: '100%' }}
                      >
                        <span className="mono-label">
                          <ArrowLeft size={12} style={{ display: 'inline', marginRight: '0.3rem' }} aria-hidden="true" />
                          Previous Article
                        </span>
                        <div style={{ marginTop: '0.4rem', fontWeight: 500 }}>
                          {prevArticle.title}
                        </div>
                      </Link>
                    )}
                  </div>
                  <div>
                    {nextArticle && (
                      <Link
                        to={`/journal/${nextArticle.slug}`}
                        className="panel-card"
                        style={{ display: 'block', height: '100%', textAlign: 'right' }}
                      >
                        <span className="mono-label">
                          Next Article
                          <ArrowRight size={12} style={{ display: 'inline', marginLeft: '0.3rem' }} aria-hidden="true" />
                        </span>
                        <div style={{ marginTop: '0.4rem', fontWeight: 500 }}>
                          {nextArticle.title}
                        </div>
                      </Link>
                    )}
                  </div>
                </nav>
              )}

              {/* Related Projects & Articles */}
              {(relatedProjects.length > 0 || relatedArticles.length > 0) && (
                <div
                  style={{
                    marginTop: '2.5rem',
                    paddingTop: '1.75rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                  }}
                >
                  {relatedProjects.length > 0 && (
                    <div>
                      <span className="mono-label">Related Project</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.65rem' }}>
                        {relatedProjects.map((proj) => (
                          <Link
                            key={proj.id}
                            to={`/projects/${proj.slug}`}
                            className="panel-card"
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                          >
                            <div>
                              <div className="mono-label" style={{ color: 'var(--accent)' }}>
                                {proj.primaryCategory} · {proj.status}
                              </div>
                              <div style={{ fontWeight: 500, marginTop: '0.2rem' }}>{proj.title}</div>
                            </div>
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedArticles.length > 0 && (
                    <div>
                      <span className="mono-label">More in the Journal</span>
                      <div className="split-grid" style={{ marginTop: '0.65rem' }}>
                        {relatedArticles.map((rel) => (
                          <Link
                            key={rel.id}
                            to={`/journal/${rel.slug}`}
                            className="panel-card"
                            style={{ display: 'block' }}
                          >
                            <div className="mono-label" style={{ color: 'var(--accent)' }}>
                              {rel.category}
                            </div>
                            <div style={{ fontWeight: 500, marginTop: '0.3rem' }}>{rel.title}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { journalRepository } from '../services/journalRepository';
import { VisualFrame } from '../components/VisualFrame';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-state">
            <h1>Project not found</h1>
            <p>The requested project case study does not exist or may have moved.</p>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to="/projects" className="btn btn-secondary">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const publishedArticles = journalRepository.listPublished();
  const relatedArticles = (project.relatedArticleSlugs ?? [])
    .map((artSlug) => publishedArticles.find((a) => a.slug === artSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const { caseStudy } = project;

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <Link to="/projects" className="text-link" style={{ marginBottom: '1.25rem' }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Projects</span>
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', marginTop: '0.5rem' }}>
            <span className="index-tag">
              PRJ-{project.indexNumber} / {project.primaryCategory}
            </span>
            <span className="status-badge status-badge--wip">{project.status}</span>
          </div>

          <h1>{project.title}</h1>
          <p className="page-intro-lead">{project.shortDescription}</p>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <VisualFrame
            src={project.coverMedia.src}
            alt={project.coverMedia.alt}
            placeholderLabel={project.coverMedia.placeholderLabel}
            frameTitle={`CASE STUDY // ${project.indexNumber}`}
            aspect="16-9"
            note={project.coverMedia.caption}
          />

          <div className="detail-layout">
            <aside className="detail-sidebar" aria-label="Project metadata">
              <div className="detail-meta-group">
                <span className="mono-label">Status</span>
                <span style={{ fontSize: '0.92rem' }}>{project.status}</span>
              </div>

              <div className="detail-meta-group">
                <span className="mono-label">Categories</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                  {project.categories.map((cat) => (
                    <span key={cat} className="meta-tag">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-meta-group">
                <span className="mono-label">Tools &amp; Stack</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                  {project.tools.map((tool) => (
                    <span key={tool} className="meta-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {caseStudy.links && caseStudy.links.length > 0 && (
                <div className="detail-meta-group">
                  <span className="mono-label">Links</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.25rem' }}>
                    {caseStudy.links.map((linkItem) =>
                      linkItem.url && !linkItem.isPlaceholder ? (
                        <a
                          key={linkItem.label}
                          href={linkItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          style={{ justifyContent: 'space-between' }}
                        >
                          <span>{linkItem.label}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <div
                          key={linkItem.label}
                          style={{
                            padding: '0.55rem 0.65rem',
                            border: '1px dashed var(--border-medium)',
                            borderRadius: 'var(--radius-xs)',
                            fontSize: '0.78rem',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          <div style={{ color: 'var(--ink-secondary)' }}>{linkItem.label}</div>
                          {linkItem.note && <div style={{ marginTop: '0.2rem' }}>{linkItem.note}</div>}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </aside>

            <div className="case-study-sections">
              {project.isPlaceholderWork && (
                <div className="notice-banner">
                  <Info size={18} style={{ color: 'var(--status-wip)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <div>
                    <strong>Upcoming / Placeholder Entry:</strong> This page is structured
                    to hold real documentation and renders as the project is developed.
                    No final artwork or finished result is claimed yet.
                  </div>
                </div>
              )}

              {caseStudy.overview && (
                <section className="case-study-block">
                  <h2>01 / Overview</h2>
                  <p>{caseStudy.overview}</p>
                </section>
              )}

              {caseStudy.goal && (
                <section className="case-study-block">
                  <h2>02 / Goal &amp; Problem</h2>
                  <p>{caseStudy.goal}</p>
                </section>
              )}

              {caseStudy.role && (
                <section className="case-study-block">
                  <h2>03 / My Role</h2>
                  <p>{caseStudy.role}</p>
                </section>
              )}

              {caseStudy.toolsSummary && caseStudy.toolsSummary.length > 0 && (
                <section className="case-study-block">
                  <h2>04 / Tools &amp; Technologies</h2>
                  <ul>
                    {caseStudy.toolsSummary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {caseStudy.process && caseStudy.process.length > 0 && (
                <section className="case-study-block">
                  <h2>05 / Process</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.75rem' }}>
                    {caseStudy.process.map((step) => (
                      <div key={step.stage} className="panel-card">
                        <div className="mono-label" style={{ color: 'var(--accent)' }}>
                          {step.stage}
                        </div>
                        <p style={{ marginTop: '0.4rem' }}>{step.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {caseStudy.challenges && caseStudy.challenges.length > 0 && (
                <section className="case-study-block">
                  <h2>06 / Challenges</h2>
                  <ul>
                    {caseStudy.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {caseStudy.result && (
                <section className="case-study-block">
                  <h2>07 / Current Result &amp; Takeaways</h2>
                  <p>{caseStudy.result}</p>
                </section>
              )}

              {caseStudy.gallery && caseStudy.gallery.length > 0 && (
                <section className="case-study-block">
                  <h2>08 / Gallery</h2>
                  <div className="article-gallery-grid" style={{ marginTop: '0.85rem' }}>
                    {caseStudy.gallery.map((media, idx) => (
                      <figure key={media.id} style={{ margin: 0 }}>
                        <VisualFrame
                          src={media.src}
                          alt={media.alt}
                          placeholderLabel={media.placeholderLabel}
                          frameTitle={`GALLERY-0${idx + 1}`}
                          aspect={media.aspect ?? '16-10'}
                        />
                        <figcaption className="article-figcaption">{media.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {relatedArticles.length > 0 && (
                <section className="case-study-block">
                  <h2>Related Journal Notes</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
                    {relatedArticles.map((art) => (
                      <Link
                        key={art.id}
                        to={`/journal/${art.slug}`}
                        className="panel-card"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
                      >
                        <div>
                          <div className="mono-label" style={{ color: 'var(--accent)' }}>
                            {art.category} {art.isSample ? '· Sample' : ''}
                          </div>
                          <div style={{ fontWeight: 500, marginTop: '0.2rem' }}>{art.title}</div>
                        </div>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

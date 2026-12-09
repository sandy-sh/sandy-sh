import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import {
  estimateReadingMinutes,
  journalRepository,
} from '../services/journalRepository';
import { ProjectCard } from '../components/ProjectCard';
import { VisualFrame } from '../components/VisualFrame';

export function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const recentArticles = journalRepository.listPublished().slice(0, 3);

  return (
    <>
      {/* 01 / HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="index-tag">01 / {OWNER_PROFILE.roleLabel}</span>
            <h1 className="hero-headline">{OWNER_PROFILE.positioningLine}</h1>
            <p className="hero-lead">
              I am <strong>{OWNER_PROFILE.fullName}</strong>, based in{' '}
              {OWNER_PROFILE.location}. {OWNER_PROFILE.shortIntro}
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/journal" className="btn btn-secondary">
                <span>Read the Journal</span>
              </Link>
            </div>

            <div className="hero-meta-row">
              <div className="hero-meta-item">
                <span className="mono-label">Focus Areas</span>
                <span className="hero-meta-value">3D Art · Web Dev · Gameplay Systems</span>
              </div>
              <div className="hero-meta-item">
                <span className="mono-label">Current Base</span>
                <span className="hero-meta-value">{OWNER_PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div>
            <VisualFrame
              alt="Featured visual showcase placeholder for Sandy Syarif Hartanto's upcoming 3D artwork or interactive render"
              placeholderLabel="Artwork placeholder — Replace with featured 3D render"
              frameTitle="FEATURED VIEWPORT // HERO-01"
              aspect="4-3"
              note="Reserve this frame for an authentic Blender / Substance 3D Painter render or interactive prototype capture."
            />
          </div>
        </div>
      </section>

      {/* 02 / SELECTED PROJECTS */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="index-tag">02 / Selected Projects</span>
              <h2>Projects &amp; Learning Experiments</h2>
            </div>
            <Link to="/projects" className="text-link">
              <span>View all projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 03 / RECENT JOURNAL ENTRIES */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="index-tag">03 / Journal</span>
              <h2>Recent Process Notes</h2>
            </div>
            <Link to="/journal" className="text-link">
              <span>View all journal entries</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="journal-grid journal-grid--three">
            {recentArticles.map((article) => {
              const minutes = estimateReadingMinutes(article.blocks);
              return (
                <article key={article.id} className="journal-card">
                  <div className="project-card-media">
                    <VisualFrame
                      src={article.coverImage?.src}
                      alt={
                        article.coverImage?.alt ??
                        `Cover placeholder for ${article.title}`
                      }
                      placeholderLabel={
                        article.coverImage?.placeholderLabel ??
                        'Article cover placeholder'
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
                        {article.isSample ? `Sample (${article.publishedAt})` : article.publishedAt}
                      </span>
                      <span>·</span>
                      <span>{minutes} min read</span>
                    </div>

                    <h3 className="journal-card-title">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="journal-card-link"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="journal-card-excerpt">{article.excerpt}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 / ABOUT PREVIEW */}
      <section className="section-block">
        <div className="container split-grid" style={{ alignItems: 'center' }}>
          <div>
            <span className="index-tag">04 / About</span>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', marginTop: '0.65rem' }}>
              Learning across visual craft and practical software.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
              {OWNER_PROFILE.aboutSummary}
            </p>
            <div>
              <Link to="/about" className="text-link">
                <span>Read more about Sandy</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / CONTACT CTA */}
      <section className="section-block">
        <div className="container">
          <div
            className="panel-card"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}
          >
            <div style={{ maxWidth: '56ch' }}>
              <span className="index-tag">05 / Contact</span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)', marginTop: '0.6rem' }}>
                Open to conversations, collaborations, and learning opportunities.
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginTop: '0.75rem' }}>
                If you would like to talk about a web project, 3D asset workflow, or
                entry-level collaboration, feel free to reach out.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
              <a
                href={`mailto:${OWNER_PROFILE.contact.email}`}
                className="btn btn-primary"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{OWNER_PROFILE.contact.email}</span>
              </a>
              <Link to="/contact" className="text-link">
                <span>Go to Contact page</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

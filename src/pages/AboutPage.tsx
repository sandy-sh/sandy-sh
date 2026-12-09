import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';

export function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="index-tag">04 / About</span>
          <h1>{OWNER_PROFILE.fullName}</h1>
          <p className="page-intro-lead">{OWNER_PROFILE.aboutSummary}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="index-tag">Skills &amp; Current Focus</span>
              <h2>Capabilities</h2>
            </div>
            <p className="section-header-sub">
              Honest snapshot of the tools I currently use and learn with—grouped across
              3D asset creation, web development, and workflow habits.
            </p>
          </div>

          <div className="three-col-grid">
            {OWNER_PROFILE.skillGroups.map((group) => (
              <div key={group.id} className="panel-card">
                <span className="mono-label" style={{ color: 'var(--accent)' }}>
                  {group.index} / Group
                </span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.35rem' }}>{group.title}</h3>

                <ul className="skill-list">
                  {group.items.map((skill) => (
                    <li key={skill.name} className="skill-item">
                      <div className="skill-item-head">
                        <span className="skill-item-name">{skill.name}</span>
                        <span className="skill-item-level">{skill.level}</span>
                      </div>
                      <p className="skill-item-note">{skill.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container split-grid">
          <div className="panel-card">
            <span className="index-tag">Currently Exploring</span>
            <h2 style={{ fontSize: '1.5rem', marginTop: '0.6rem', marginBottom: '1rem' }}>
              Active Learning Directions
            </h2>
            <ul className="skill-list">
              {OWNER_PROFILE.currentlyExploring.map((item, idx) => (
                <li key={item} className="skill-item" style={{ display: 'flex', gap: '0.75rem' }}>
                  <span className="mono-label" style={{ color: 'var(--accent)' }}>
                    0{idx + 1}
                  </span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel-card">
            <span className="index-tag">Working Principles</span>
            <h2 style={{ fontSize: '1.5rem', marginTop: '0.6rem', marginBottom: '1rem' }}>
              How I Approach Work
            </h2>
            <ul className="skill-list">
              {OWNER_PROFILE.workingPrinciples.map((principle) => (
                <li key={principle.index} className="skill-item">
                  <div className="skill-item-head">
                    <span className="skill-item-name">
                      {principle.index}. {principle.title}
                    </span>
                  </div>
                  <p className="skill-item-note">{principle.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Interested in seeing current experiments or reading process notes?
          </p>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-primary">
              <span>Browse Projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

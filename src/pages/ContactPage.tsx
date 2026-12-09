import { useState, type FormEvent } from 'react';
import { Check, Copy, Info, Mail } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API blocked
    }
  };

  const handleMailtoSubmit = (event: FormEvent) => {
    event.preventDefault();
    const formattedSubject = encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry'
    );
    const formattedBody = encodeURIComponent(
      `Hi Sandy,\n\n${message.trim()}\n\n— ${senderName.trim() || 'Visitor'}`
    );
    window.location.href = `mailto:${OWNER_PROFILE.contact.email}?subject=${formattedSubject}&body=${formattedBody}`;
  };

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="index-tag">05 / Contact</span>
          <h1>Get in Touch</h1>
          <p className="page-intro-lead">
            Open to conversations about web development, 3D asset pipelines,
            learning collaborations, or entry-level opportunities. Based in{' '}
            {OWNER_PROFILE.location}.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container split-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="panel-card">
              <span className="mono-label">Direct Email (Placeholder)</span>
              <div style={{ marginTop: '0.65rem', fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>
                {OWNER_PROFILE.contact.email}
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Replace this placeholder email in <code>src/data/profile.ts</code> before deploying publicly.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1rem' }}>
                <a
                  href={`mailto:${OWNER_PROFILE.contact.email}`}
                  className="btn btn-primary btn-sm"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            <div className="panel-card">
              <span className="mono-label">Profiles (Placeholders)</span>
              <ul className="skill-list">
                {OWNER_PROFILE.contact.socials.map((social) => (
                  <li key={social.name} className="skill-item">
                    <div className="skill-item-head">
                      <span className="skill-item-name">{social.name}</span>
                      <span className="status-badge status-badge--draft">
                        {social.isPlaceholder ? 'Placeholder' : 'Active'}
                      </span>
                    </div>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                        style={{ marginTop: '0.35rem' }}
                      >
                        {social.handle}
                      </a>
                    ) : (
                      <p className="skill-item-note">{social.handle}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel-card">
            <span className="index-tag">Message Composer</span>
            <h2 style={{ fontSize: '1.4rem', marginTop: '0.55rem', marginBottom: '0.85rem' }}>
              Draft an Email Inquiry
            </h2>

            <div className="notice-banner" style={{ marginBottom: '1.25rem' }}>
              <Info size={18} style={{ color: 'var(--status-wip)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <div>
                <strong>Prototype Note:</strong> This static portfolio has no
                backend form endpoint yet. Submitting opens your local email client
                via <code>mailto:</code> rather than sending through a server.
              </div>
            </div>

            <form
              onSubmit={handleMailtoSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="field-input"
                  placeholder="Alex Pratama"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="field-input"
                  placeholder="Collaboration / Question"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="field-textarea"
                  placeholder="Write your note..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  <Mail size={15} aria-hidden="true" />
                  <span>Compose in Email Client (mailto:)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

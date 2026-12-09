import { Fragment, useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ContentBlock } from '../types/portfolio';
import { VisualFrame } from './VisualFrame';

export interface HeadingAnchor {
  id: string;
  level: 2 | 3;
  text: string;
}

export function slugifyHeading(text: string, index: number): string {
  const clean = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  return `${clean || 'section'}-${index}`;
}

export function extractHeadings(blocks: ContentBlock[]): HeadingAnchor[] {
  const headings: HeadingAnchor[] = [];
  blocks.forEach((block, index) => {
    if (block.type === 'heading' && block.text.trim()) {
      headings.push({
        id: slugifyHeading(block.text, index),
        level: block.level,
        text: block.text,
      });
    }
  });
  return headings;
}

/**
 * Lightweight, safe inline formatter supporting **bold**, *italic*, `code`, and [label](url).
 */
export function renderInlineText(text: string): ReactNode {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        const [, label, rawUrl] = match;
        const isSafe =
          rawUrl.startsWith('https://') ||
          rawUrl.startsWith('http://') ||
          rawUrl.startsWith('/') ||
          rawUrl.startsWith('#');
        if (isSafe) {
          const isExternal = rawUrl.startsWith('http');
          return (
            <a
              key={idx}
              href={rawUrl}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              {label}
            </a>
          );
        }
      }
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function CodeBlockView({
  language,
  filename,
  code,
}: {
  language: string;
  filename?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{filename ? `${filename} · ${language}` : language || 'code'}</span>
        <button
          type="button"
          className="icon-btn"
          onClick={handleCopy}
          aria-label="Copy code snippet"
        >
          {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          <span style={{ marginLeft: '0.3rem' }}>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="code-block-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function BeforeAfterComparison({
  beforeSrc,
  beforeLabel,
  afterSrc,
  afterLabel,
  caption,
}: {
  beforeSrc: string;
  beforeLabel: string;
  afterSrc: string;
  afterLabel: string;
  caption?: string;
}) {
  const [split, setSplit] = useState(50);

  return (
    <figure className="article-figure">
      <div className="compare-box">
        <div className="compare-viewport">
          <div className="compare-layer">
            {afterSrc ? (
              <img src={afterSrc} alt={afterLabel} />
            ) : (
              <div className="placeholder-artwork" style={{ height: '100%' }}>
                <span className="placeholder-caption">{afterLabel}</span>
                <span className="placeholder-note">
                  After pass placeholder — attach second stage render in editor
                </span>
              </div>
            )}
          </div>
          <div
            className="compare-layer"
            style={{
              clipPath: `inset(0 ${100 - split}% 0 0)`,
              borderRight: '2px solid var(--accent)',
            }}
          >
            {beforeSrc ? (
              <img src={beforeSrc} alt={beforeLabel} />
            ) : (
              <div
                className="placeholder-artwork"
                style={{ height: '100%', backgroundColor: 'var(--bg-elevated)' }}
              >
                <span className="placeholder-caption">{beforeLabel}</span>
                <span className="placeholder-note">
                  Before pass placeholder — attach blockout or wireframe in editor
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="compare-controls">
          <span>{beforeLabel}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="compare-range"
            aria-label="Before and after comparison split percentage"
          />
          <span>{afterLabel}</span>
        </div>
      </div>
      {caption && <figcaption className="article-figcaption">{caption}</figcaption>}
    </figure>
  );
}

export function ArticleContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="article-prose">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const id = slugifyHeading(block.text, index);
            return block.level === 2 ? (
              <h2 key={block.id} id={id}>
                {block.text}
              </h2>
            ) : (
              <h3 key={block.id} id={id}>
                {block.text}
              </h3>
            );
          }

          case 'paragraph':
            return <p key={block.id}>{renderInlineText(block.text)}</p>;

          case 'list':
            return block.ordered ? (
              <ol key={block.id}>
                {block.items.map((item, idx) => (
                  <li key={idx}>{renderInlineText(item)}</li>
                ))}
              </ol>
            ) : (
              <ul key={block.id}>
                {block.items.map((item, idx) => (
                  <li key={idx}>{renderInlineText(item)}</li>
                ))}
              </ul>
            );

          case 'quote':
            return (
              <blockquote key={block.id} className="article-quote">
                <p>{renderInlineText(block.text)}</p>
                {block.attribution && (
                  <footer className="mono-label" style={{ marginTop: '0.5rem' }}>
                    — {block.attribution}
                  </footer>
                )}
              </blockquote>
            );

          case 'code':
            return (
              <CodeBlockView
                key={block.id}
                language={block.language}
                filename={block.filename}
                code={block.code}
              />
            );

          case 'callout':
            return (
              <aside key={block.id} className="article-callout">
                <div className="article-callout-title">{block.tone}</div>
                <p>{renderInlineText(block.text)}</p>
              </aside>
            );

          case 'image':
            return (
              <figure key={block.id} className="article-figure">
                <VisualFrame
                  src={block.src}
                  alt={block.alt || 'Article figure'}
                  placeholderLabel={block.placeholderLabel || 'Inline Image Placeholder'}
                  frameTitle="FIGURE"
                  aspect="16-10"
                />
                {(block.caption || block.credit) && (
                  <figcaption className="article-figcaption">
                    <span>{block.caption}</span>
                    {block.credit && <span>Credit: {block.credit}</span>}
                  </figcaption>
                )}
              </figure>
            );

          case 'gallery':
            return (
              <div key={block.id} className="article-gallery-grid">
                {block.items.map((item, gIdx) => (
                  <figure key={item.id} className="article-figure">
                    <VisualFrame
                      src={item.src}
                      alt={item.alt || `Gallery image ${gIdx + 1}`}
                      placeholderLabel={item.placeholderLabel || 'Gallery Image Placeholder'}
                      frameTitle={`FIG-0${gIdx + 1}`}
                      aspect="4-3"
                    />
                    {item.caption && (
                      <figcaption className="article-figcaption">
                        <span>{item.caption}</span>
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            );

          case 'comparison':
            return (
              <BeforeAfterComparison
                key={block.id}
                beforeSrc={block.beforeSrc}
                beforeLabel={block.beforeLabel}
                afterSrc={block.afterSrc}
                afterLabel={block.afterLabel}
                caption={block.caption}
              />
            );
        }
      })}
    </div>
  );
}

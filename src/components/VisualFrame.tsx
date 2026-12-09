import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface VisualFrameProps {
  src?: string;
  alt: string;
  placeholderLabel?: string;
  frameTitle?: string;
  aspect?: '16-10' | '16-9' | '4-3';
  note?: string;
}

export function VisualFrame({
  src,
  alt,
  placeholderLabel = 'Artwork placeholder — Replace with project render',
  frameTitle = 'VIEWPORT // 00',
  aspect = '16-10',
  note,
}: VisualFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !imgFailed);

  return (
    <div className="visual-frame">
      <div className="visual-frame-bar">
        <span>{frameTitle}</span>
        <span>{showImage ? 'MEDIA LOADED' : 'PLACEHOLDER'}</span>
      </div>
      <div className={`visual-frame-body aspect-${aspect}`}>
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="placeholder-artwork" role="img" aria-label={alt}>
            <svg
              className="placeholder-wireframe"
              viewBox="0 0 400 250"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="0" x2="400" y2="250" stroke="rgba(236,233,225,0.08)" strokeWidth="1" />
              <line x1="400" y1="0" x2="0" y2="250" stroke="rgba(236,233,225,0.08)" strokeWidth="1" />
              <rect
                x="110"
                y="55"
                width="180"
                height="140"
                fill="none"
                stroke="rgba(226,109,58,0.25)"
                strokeWidth="1"
              />
              <polygon
                points="200,72 256,110 256,162 200,185 144,162 144,110"
                fill="none"
                stroke="rgba(236,233,225,0.22)"
                strokeWidth="1"
              />
              <line x1="200" y1="72" x2="200" y2="185" stroke="rgba(236,233,225,0.12)" strokeWidth="1" />
              <line x1="144" y1="110" x2="256" y2="110" stroke="rgba(236,233,225,0.12)" strokeWidth="1" />
            </svg>

            <span className="placeholder-caption">
              <ImageIcon size={13} aria-hidden="true" />
              <span>{placeholderLabel}</span>
            </span>

            {note && <span className="placeholder-note">{note}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

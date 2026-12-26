import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, ArrowRight, ExternalLink, Quote } from 'lucide-react';
import {
  GLOSSARY_MAP,
  DISCIPLINE_MAP,
  REFERENCE_MAP,
  REFERENCE_CATEGORIES,
} from '../content/index.js';

function WikiLink({ conceptId, label, onOpenArticle }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const entry = GLOSSARY_MAP[conceptId];

  useEffect(() => {
    if (!open) return;
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) {
    return <span className="wiki-link-plain">{label}</span>;
  }

  const discipline = DISCIPLINE_MAP[entry.discipline];

  return (
    <span className="wiki-link-wrap" ref={wrapRef}>
      <button
        type="button"
        className="wiki-link-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title={`${entry.term} kavramını incele`}
      >
        {label}
      </button>
      {open && (
        <span className="wiki-popover" role="dialog" aria-label={entry.term}>
          <span className="wiki-popover-head">
            <span
              className="wiki-popover-badge"
              style={{ backgroundColor: discipline?.color || '#1F4E5F' }}
            >
              {discipline?.shortName || 'Kavram'} · {entry.level}
            </span>
          </span>
          <strong className="wiki-popover-title">{entry.term}</strong>
          <span className="wiki-popover-def">{entry.shortDef}</span>
          {entry.articleId && (
            <button
              type="button"
              className="wiki-popover-go"
              onClick={() => {
                setOpen(false);
                onOpenArticle(entry.articleId);
              }}
            >
              <BookOpen size={13} />
              <span>İlgili maddeye git</span>
              <ArrowRight size={13} />
            </button>
          )}
        </span>
      )}
    </span>
  );
}

function CitationChip({ refId, locator }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const ref = REFERENCE_MAP[refId];

  useEffect(() => {
    if (!open) return;
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!ref) return null;

  const cat = REFERENCE_CATEGORIES[ref.category];
  const label = locator ? `(${ref.shortCite}, ${locator})` : `(${ref.shortCite})`;

  return (
    <span className="cite-wrap" ref={wrapRef}>
      <button
        type="button"
        className="cite-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title={`Akademik kaynak: ${ref.shortCite}`}
      >
        {label}
      </button>
      {open && (
        <span className="wiki-popover cite-popover" role="dialog" aria-label={ref.shortCite}>
          <span className="wiki-popover-head">
            <span
              className="wiki-popover-badge"
              style={{ backgroundColor: cat?.color || '#1F4E5F' }}
            >
              {cat?.label || 'Kaynak'}
            </span>
          </span>
          <span className="cite-apa-text">{ref.apa}</span>
          {ref.note && <span className="wiki-popover-def">{ref.note}</span>}
          <span className="cite-popover-actions">
            <a
              href={`#ref-${ref.id}`}
              className="wiki-popover-go"
              onClick={() => setOpen(false)}
            >
              <Quote size={12} />
              <span>Kaynakçada gör</span>
            </a>
            {ref.url && (
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="wiki-popover-go external"
              >
                <span>Kaynağa git</span>
                <ExternalLink size={12} />
              </a>
            )}
          </span>
        </span>
      )}
    </span>
  );
}

function renderInline(text, onOpenArticle) {
  // Tokenize [[concept|label]], [@refId|locator], **bold**, and *italic*
  const tokenRegex = /(\[\[[^[\]]+\]\]|\[@[^[\]]+\]|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      const inner = part.slice(2, -2);
      const [id, customLabel] = inner.split('|');
      const entry = GLOSSARY_MAP[id.trim()];
      const label = (customLabel || entry?.term || id).trim();
      return (
        <WikiLink
          key={idx}
          conceptId={id.trim()}
          label={label}
          onOpenArticle={onOpenArticle}
        />
      );
    }
    if (part.startsWith('[@') && part.endsWith(']')) {
      const inner = part.slice(2, -1);
      const [refId, locator] = inner.split('|');
      return (
        <CitationChip
          key={idx}
          refId={refId.trim()}
          locator={locator ? locator.trim() : ''}
        />
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{renderInline(part.slice(2, -2), onOpenArticle)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function RichText({ text, onOpenArticle }) {
  if (!text) return null;
  const blocks = text.split(/\n\n+/);

  return (
    <div className="rich-text">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim() !== '');
        const isBulletList = lines.length > 0 && lines.every((l) => /^\s*[-•]\s+/.test(l));
        const isNumberList = lines.length > 0 && lines.every((l) => /^\s*\d+\.\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="rich-list">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.replace(/^\s*[-•]\s+/, ''), onOpenArticle)}</li>
              ))}
            </ul>
          );
        }

        if (isNumberList) {
          return (
            <ol key={bIdx} className="rich-list rich-ol">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.replace(/^\s*\d+\.\s+/, ''), onOpenArticle)}</li>
              ))}
            </ol>
          );
        }

        const firstListIdx = lines.findIndex((l) => /^\s*([-•]|\d+\.)\s+/.test(l));
        if (firstListIdx > 0) {
          const intro = lines.slice(0, firstListIdx).join(' ');
          const listLines = lines.slice(firstListIdx);
          const numbered = /^\s*\d+\.\s+/.test(listLines[0]);
          const ListTag = numbered ? 'ol' : 'ul';
          return (
            <div key={bIdx} className="rich-mixed">
              <p>{renderInline(intro, onOpenArticle)}</p>
              <ListTag className={`rich-list ${numbered ? 'rich-ol' : ''}`}>
                {listLines.map((line, lIdx) => (
                  <li key={lIdx}>
                    {renderInline(line.replace(/^\s*([-•]|\d+\.)\s+/, ''), onOpenArticle)}
                  </li>
                ))}
              </ListTag>
            </div>
          );
        }

        return <p key={bIdx}>{renderInline(block, onOpenArticle)}</p>;
      })}
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, BookMarked, Users, ArrowRight } from 'lucide-react';
import { searchAllContent, DISCIPLINE_MAP, ARTICLES } from '../content/index.js';

export default function SearchModal({ open, onClose, onOpenArticle, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const results = searchAllContent(query);
  const hasQuery = query.trim().length > 0;
  const totalResults =
    results.articles.length + results.glossary.length + results.thinkers.length;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Hızlı arama"
      >
        <div className="search-input-row">
          <Search size={18} className="muted-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ders, kavram veya düşünür arayın (ör: sosyolojik imgelem, 101, Weber, fırsat maliyeti)..."
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Kapat">
            <X size={16} />
          </button>
        </div>

        <div className="search-results">
          {!hasQuery && (
            <div className="search-empty-hint">
              <p className="search-section-label">101 Başlangıç Dersleri</p>
              <div className="search-quick-list">
                {ARTICLES.filter((a) => a.level === 101).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className="search-item"
                    onClick={() => {
                      onOpenArticle(a.id);
                      onClose();
                    }}
                  >
                    <span className="code-tag">{a.courseCode}</span>
                    <span className="search-item-main">
                      <strong>{a.title}</strong>
                      <small>{DISCIPLINE_MAP[a.discipline]?.name}</small>
                    </span>
                    <ArrowRight size={14} className="muted-icon" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasQuery && totalResults === 0 && (
            <div className="search-no-match">
              “<strong>{query}</strong>” için eşleşen ders, kavram veya düşünür bulunamadı.
            </div>
          )}

          {hasQuery && results.articles.length > 0 && (
            <div className="search-group">
              <p className="search-section-label">
                <BookOpen size={13} /> Dersler & Maddeler ({results.articles.length})
              </p>
              {results.articles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className="search-item"
                  onClick={() => {
                    onOpenArticle(a.id);
                    onClose();
                  }}
                >
                  <span className="code-tag">{a.courseCode}</span>
                  <span className="search-item-main">
                    <strong>{a.title}</strong>
                    <small>{a.subtitle}</small>
                  </span>
                  <ArrowRight size={14} className="muted-icon" />
                </button>
              ))}
            </div>
          )}

          {hasQuery && results.glossary.length > 0 && (
            <div className="search-group">
              <p className="search-section-label">
                <BookMarked size={13} /> Kavram Sözlüğü ({results.glossary.length})
              </p>
              {results.glossary.slice(0, 6).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className="search-item"
                  onClick={() => {
                    if (g.articleId) onOpenArticle(g.articleId);
                    else onNavigate('glossary');
                    onClose();
                  }}
                >
                  <span className="code-tag soft">{g.level}</span>
                  <span className="search-item-main">
                    <strong>{g.term}</strong>
                    <small>{g.shortDef}</small>
                  </span>
                  <ArrowRight size={14} className="muted-icon" />
                </button>
              ))}
            </div>
          )}

          {hasQuery && results.thinkers.length > 0 && (
            <div className="search-group">
              <p className="search-section-label">
                <Users size={13} /> Düşünürler ({results.thinkers.length})
              </p>
              {results.thinkers.slice(0, 5).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="search-item"
                  onClick={() => {
                    onNavigate('thinkers');
                    onClose();
                  }}
                >
                  <span className="code-tag soft">{t.years.split(' ')[0]}</span>
                  <span className="search-item-main">
                    <strong>{t.name}</strong>
                    <small>
                      {t.keyIdea} — {t.keyWork}
                    </small>
                  </span>
                  <ArrowRight size={14} className="muted-icon" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

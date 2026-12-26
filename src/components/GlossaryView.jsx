import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import {
  GLOSSARY,
  DISCIPLINES,
  DISCIPLINE_MAP,
  LEVEL_MAP,
  ARTICLE_MAP,
} from '../content/index.js';

export default function GlossaryView({ onOpenArticle }) {
  const [query, setQuery] = useState('');
  const [discFilter, setDiscFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');

  const filtered = GLOSSARY.filter((item) => {
    if (discFilter !== 'all' && item.discipline !== discFilter) return false;
    if (levelFilter !== 'all' && item.level !== levelFilter) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLocaleLowerCase('tr');
    return (
      item.term.toLocaleLowerCase('tr').includes(q) ||
      item.shortDef.toLocaleLowerCase('tr').includes(q)
    );
  }).sort((a, b) => a.term.localeCompare(b.term, 'tr'));

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-eyebrow">Ansiklopedik Terimler Dizini</span>
        <h1>Sosyal Bilimler Kavram Sözlüğü</h1>
        <p>
          Tüm derslerde geçen çekirdek kavramların sade, akademik ve hızlı tanımları. Okuma
          sırasında altı çizili kavramlara tıklayarak da bu tanımlara anında ulaşabilirsiniz.
        </p>

        <div className="glossary-controls">
          <div className="inline-search">
            <Search size={16} className="muted-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kavram veya tanım içinde filtrele..."
            />
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={`filter-pill ${discFilter === 'all' ? 'active' : ''}`}
              onClick={() => setDiscFilter('all')}
            >
              Tüm Dallar
            </button>
            {DISCIPLINES.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`filter-pill ${discFilter === d.id ? 'active' : ''}`}
                onClick={() => setDiscFilter(d.id)}
              >
                {d.shortName}
              </button>
            ))}
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={`filter-pill ${levelFilter === 'all' ? 'active' : ''}`}
              onClick={() => setLevelFilter('all')}
            >
              Tüm Seviyeler
            </button>
            {[101, 201, 301, 401].map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`filter-pill ${levelFilter === lvl ? 'active' : ''}`}
                onClick={() => setLevelFilter(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="glossary-grid">
        {filtered.map((item) => {
          const disc = DISCIPLINE_MAP[item.discipline];
          const lvl = LEVEL_MAP[item.level];
          const linkedArt = ARTICLE_MAP[item.articleId];
          return (
            <article key={item.id} className="glossary-card">
              <div className="glossary-card-top">
                <span
                  className="disc-pill small"
                  style={{
                    color: disc?.color,
                    borderColor: `${disc?.color}40`,
                    backgroundColor: `${disc?.color}12`,
                  }}
                >
                  {disc?.shortName}
                </span>
                <span
                  className="level-badge"
                  style={{ color: lvl?.color, backgroundColor: lvl?.badgeBg }}
                >
                  {item.level}
                </span>
              </div>
              <h3>{item.term}</h3>
              <p>{item.shortDef}</p>
              {linkedArt && (
                <button
                  type="button"
                  className="glossary-go"
                  onClick={() => onOpenArticle(linkedArt.id)}
                >
                  <span>
                    {linkedArt.courseCode}: {linkedArt.title}
                  </span>
                  <ArrowRight size={13} />
                </button>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="search-no-match">
          Seçili filtrelere uygun kavram bulunamadı.
        </div>
      )}
    </div>
  );
}

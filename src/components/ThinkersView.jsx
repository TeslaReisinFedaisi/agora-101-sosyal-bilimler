import React, { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { THINKERS, DISCIPLINES, DISCIPLINE_MAP, ARTICLE_MAP } from '../content/index.js';

export default function ThinkersView({ onOpenArticle }) {
  const [selectedDisc, setSelectedDisc] = useState('all');

  const filtered =
    selectedDisc === 'all'
      ? THINKERS
      : THINKERS.filter((t) => t.disciplines.includes(selectedDisc));

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-eyebrow">Kronolojik Fikir Tarihi</span>
        <h1>Sosyal Bilimlerin Kurucu Düşünürleri</h1>
        <p>
          İbn Haldun’dan Daniel Kahneman’a; sosyal bilimleri şekillendiren düşünürleri, temel
          kavramlarını, başyapıtlarını ve ilgili dersleri kronolojik sırada inceleyin.
        </p>

        <div className="filter-bar">
          <button
            type="button"
            className={`filter-pill ${selectedDisc === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedDisc('all')}
          >
            Tümü ({THINKERS.length})
          </button>
          {DISCIPLINES.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`filter-pill ${selectedDisc === d.id ? 'active' : ''}`}
              onClick={() => setSelectedDisc(d.id)}
            >
              <span className="tree-dot" style={{ backgroundColor: d.color }} />
              {d.shortName}
            </button>
          ))}
        </div>
      </header>

      <div className="timeline-list">
        {filtered.map((t) => (
          <article key={t.id} className="thinker-card">
            <div className="thinker-year-col">
              <span className="thinker-years">{t.years}</span>
              <span className="thinker-era">{t.era}</span>
            </div>

            <div className="thinker-body">
              <div className="thinker-head">
                <div>
                  <h2>{t.name}</h2>
                  <p className="thinker-idea">{t.keyIdea}</p>
                </div>
                <div className="thinker-discs">
                  {t.disciplines.map((dId) => {
                    const disc = DISCIPLINE_MAP[dId];
                    if (!disc) return null;
                    return (
                      <span
                        key={dId}
                        className="disc-pill small"
                        style={{
                          color: disc.color,
                          borderColor: `${disc.color}40`,
                          backgroundColor: `${disc.color}12`,
                        }}
                      >
                        {disc.shortName}
                      </span>
                    );
                  })}
                </div>
              </div>

              <p className="thinker-summary">{t.summary}</p>

              <div className="thinker-foot">
                <span className="thinker-work">
                  <BookOpen size={14} /> Başyapıt: <em>{t.keyWork}</em>
                </span>
                <div className="thinker-links">
                  {t.relatedArticles.map((aid) => {
                    const art = ARTICLE_MAP[aid];
                    if (!art) return null;
                    return (
                      <button
                        key={aid}
                        type="button"
                        className="mini-link-btn"
                        onClick={() => onOpenArticle(aid)}
                      >
                        <span>{art.courseCode}</span>
                        <ArrowRight size={12} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

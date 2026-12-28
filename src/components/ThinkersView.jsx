import React, { useState } from 'react';
import { BookOpen, ArrowRight, ExternalLink } from 'lucide-react';
import { THINKERS, DISCIPLINES, DISCIPLINE_MAP, ARTICLE_MAP } from '../content/index.js';
import ThinkerPortrait from './ThinkerPortrait.jsx';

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
          İbn Haldun’dan Daniel Kahneman’a; sosyal bilimleri şekillendiren 30 kurucu düşünürü
          portreleri, temel kavramları, özlü sözleri ve ilgili derslerle kronolojik sırada
          inceleyin.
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
              <ThinkerPortrait thinker={t} size="md" />
              <div className="thinker-date-meta">
                <span className="thinker-years">{t.years}</span>
                <span className="thinker-era">{t.era}</span>
              </div>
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

              {t.quote && <blockquote className="thinker-quote">“{t.quote}”</blockquote>}

              <p className="thinker-summary">{t.summary}</p>

              <div className="thinker-foot">
                <span className="thinker-work">
                  <BookOpen size={14} /> Başyapıt: <em>{t.keyWork}</em>
                </span>
                <div className="thinker-links">
                  {t.wikiUrl && (
                    <a
                      href={t.wikiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mini-link-btn ext"
                      title="Wikipedia biyografisini aç"
                    >
                      <span>Biyografi</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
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

      <p className="portrait-credit-note">
        Portre görselleri Wikimedia Commons ve Wikipedia açık erişim arşivlerinden derlenmiştir.
      </p>
    </div>
  );
}

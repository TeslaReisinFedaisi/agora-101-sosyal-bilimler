import React from 'react';
import { CheckCircle2, Circle, ArrowRight, LockOpen, Award } from 'lucide-react';
import { LEVELS, GUIDED_PATH, DISCIPLINE_MAP } from '../content/index.js';

export default function GuidedPathView({ completed, quizScores, onOpenArticle }) {
  const total = GUIDED_PATH.length;
  const doneCount = completed.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-eyebrow">Sistematik Öğrenme Rotası</span>
        <h1>Sıfırdan Uzmanlığa: 101 → 401 Müfredat Yolu</h1>
        <p>
          Tüm sosyal bilim dallarını önce ortak <strong>101 temelleriyle</strong> kurup ardından
          yapı (201), kuram (301) ve disiplinlerarası senteze (401) doğru adım adım ilerleyen
          önerilen çalışma sırası.
        </p>

        <div className="overall-progress-card">
          <div className="op-row">
            <span>
              <Award size={16} /> Genel İlerleme
            </span>
            <strong>
              {doneCount} / {total} ders tamamlandı (%{pct})
            </strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </header>

      <div className="path-tiers">
        {LEVELS.map((lvl) => {
          const tierItems = GUIDED_PATH.filter((a) => a.level === lvl.code);
          const tierDone = tierItems.filter((a) => completed.includes(a.id)).length;
          return (
            <section key={lvl.code} className="tier-section">
              <div className="tier-header">
                <div>
                  <span
                    className="level-badge"
                    style={{ color: lvl.color, backgroundColor: lvl.badgeBg }}
                  >
                    {lvl.shortLabel} · {lvl.bloom}
                  </span>
                  <h2>{lvl.name}</h2>
                  <p>{lvl.description}</p>
                </div>
                <div className="tier-counter">
                  <strong>
                    {tierDone}/{tierItems.length}
                  </strong>
                  <span>tamamlandı</span>
                </div>
              </div>

              <div className="path-cards">
                {tierItems.map((art, index) => {
                  const disc = DISCIPLINE_MAP[art.discipline];
                  const isDone = completed.includes(art.id);
                  const prereqsMet = (art.prerequisites || []).every((p) =>
                    completed.includes(p)
                  );
                  const score = quizScores[art.id];
                  return (
                    <button
                      key={art.id}
                      type="button"
                      className={`path-card ${isDone ? 'done' : ''}`}
                      onClick={() => onOpenArticle(art.id)}
                    >
                      <div className="path-card-left">
                        <span className="step-num">{index + 1}</span>
                        <div>
                          <div className="path-card-badges">
                            <span
                              className="disc-mini"
                              style={{ color: disc?.color }}
                            >
                              {disc?.shortName}
                            </span>
                            <span className="code-tag">{art.courseCode}</span>
                            {art.prerequisites?.length > 0 && prereqsMet && (
                              <span className="ready-tag">
                                <LockOpen size={11} /> Önkoşullar tamam
                              </span>
                            )}
                            {score && (
                              <span className="score-mini">
                                Quiz: {score.score}/{score.total}
                              </span>
                            )}
                          </div>
                          <h3>{art.title}</h3>
                          <p>{art.subtitle}</p>
                        </div>
                      </div>
                      <div className="path-card-right">
                        {isDone ? (
                          <CheckCircle2 size={20} className="done-icon" />
                        ) : (
                          <Circle size={20} className="muted-icon" />
                        )}
                        <ArrowRight size={16} className="muted-icon" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

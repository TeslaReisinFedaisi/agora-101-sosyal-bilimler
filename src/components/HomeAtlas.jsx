import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Layers,
  BookOpen,
  Network,
  Sparkles,
} from 'lucide-react';
import {
  DISCIPLINES,
  DISCIPLINE_GROUPS,
  DISCIPLINE_MAP,
  LEVELS,
  LEVEL_MAP,
  ARTICLES,
  GLOSSARY,
  THINKERS,
  REFERENCES,
  getArticlesByDiscipline,
} from '../content/index.js';

export default function HomeAtlas({
  completed,
  lastArticleId,
  onOpenArticle,
  onNavigate,
}) {
  const [selectedLevel, setSelectedLevel] = useState('all');

  const completedCount = completed.length;
  const starterId = completedCount > 0 ? lastArticleId : 'sosyal-bilimler-nedir';

  return (
    <div className="home-wrap">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <GraduationCap size={15} />
            Üniversite 101’den Uzmanlığa · Açık Sosyal Bilimler Ansiklopedisi
          </span>
          <h1>
            Sosyal bilimleri <span>sıfırdan</span> sistemli biçimde öğrenin.
          </h1>
          <p className="hero-lead">
            Sosyoloji, psikoloji, antropoloji, tarih, ekonomi ve siyaset bilimini tek bir çatı
            altında birleştiren; <strong>101 temel kavramlardan 401 disiplinlerarası senteze</strong>{' '}
            doğru adım adım derinleşen etkileşimli ansiklopedi ve akademi.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenArticle(starterId)}
            >
              <BookOpen size={17} />
              <span>
                {completedCount > 0 ? 'Kaldığın Yerden Devam Et' : 'SB-101 ile Sıfırdan Başla'}
              </span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('path')}
            >
              <Layers size={16} />
              <span>101 → 401 Müfredat Yolunu Gör</span>
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate('graph')}
            >
              <Network size={16} />
              <span>Kavram Haritası</span>
            </button>
          </div>
        </div>

        <aside className="hero-stats-card">
          <div className="hero-stats-title">
            <Sparkles size={15} />
            <span>Platform Envanteri</span>
          </div>
          <div className="hero-stats-grid">
            <div className="stat-box">
              <strong>{DISCIPLINES.length}</strong>
              <span>Ana Disiplin</span>
            </div>
            <div className="stat-box">
              <strong>{ARTICLES.length}</strong>
              <span>Katmanlı Ders</span>
            </div>
            <div className="stat-box">
              <strong>{GLOSSARY.length}</strong>
              <span>Wiki Kavramı</span>
            </div>
            <div className="stat-box">
              <strong>{THINKERS.length}</strong>
              <span>Temel Düşünür</span>
            </div>
          </div>
          <p className="hero-stats-note">
            Tüm içerikler <strong>{REFERENCES.length} doğrulanmış APA 7 akademik kaynağa</strong>{' '}
            (OpenStax, CORE Econ, Stanford Encyclopedia of Philosophy ve birincil klasik eserler)
            metin içi atıflarla dayandırılır.
          </p>
        </aside>
      </section>

      {/* 4-Level Spiral Curriculum Strip */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <h2>Basitten Karmaşığa 4 Aşamalı Öğretim Mimarisi</h2>
            <p>
              Sarmal müfredat ilkesiyle önce 101 temellerini kurar, ardından aynı kavramları 201,
              301 ve 401 katmanlarında giderek derinleştirirsiniz.
            </p>
          </div>
          <div className="level-filter-pills">
            <button
              type="button"
              className={`filter-pill ${selectedLevel === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedLevel('all')}
            >
              Tüm Seviyeler
            </button>
            {LEVELS.map((lvl) => (
              <button
                key={lvl.code}
                type="button"
                className={`filter-pill ${selectedLevel === lvl.code ? 'active' : ''}`}
                onClick={() => setSelectedLevel(lvl.code)}
              >
                {lvl.code}
              </button>
            ))}
          </div>
        </div>

        <div className="levels-strip">
          {LEVELS.map((lvl) => {
            const count = ARTICLES.filter((a) => a.level === lvl.code).length;
            const done = ARTICLES.filter(
              (a) => a.level === lvl.code && completed.includes(a.id)
            ).length;
            const active = selectedLevel === lvl.code;
            return (
              <button
                key={lvl.code}
                type="button"
                className={`level-card ${active ? 'selected' : ''}`}
                onClick={() => setSelectedLevel(active ? 'all' : lvl.code)}
              >
                <div className="level-card-top">
                  <span
                    className="level-badge"
                    style={{ color: lvl.color, backgroundColor: lvl.badgeBg }}
                  >
                    {lvl.shortLabel}
                  </span>
                  <span className="level-bloom">{lvl.bloom}</span>
                </div>
                <h3>{lvl.name}</h3>
                <p>{lvl.description}</p>
                <div className="level-card-foot">
                  <span>
                    {done}/{count} ders tamamlandı
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Tier Disciplines Atlas */}
      {DISCIPLINE_GROUPS.map((group) => {
        const groupDiscs = DISCIPLINES.filter((d) => d.group === group.id);
        const visibleDiscs = groupDiscs.filter((disc) => {
          const discArticles = getArticlesByDiscipline(disc.id);
          return (
            selectedLevel === 'all' ||
            discArticles.some((a) => a.level === selectedLevel)
          );
        });
        if (visibleDiscs.length === 0) return null;

        return (
          <section key={group.id} className="section-block">
            <div className="section-head">
              <div>
                <span className="group-eyebrow">{group.badge}</span>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>

            <div className="atlas-grid">
              {visibleDiscs.map((disc) => {
                const discArticles = getArticlesByDiscipline(disc.id);
                const filtered =
                  selectedLevel === 'all'
                    ? discArticles
                    : discArticles.filter((a) => a.level === selectedLevel);
                const doneInDisc = discArticles.filter((a) =>
                  completed.includes(a.id)
                ).length;

                return (
                  <article
                    key={disc.id}
                    className={`discipline-card ${group.id === 'applied' ? 'applied-card' : ''}`}
                    style={{ '--disc-color': disc.color }}
                  >
                    <div className="discipline-card-accent" />
                    <div className="discipline-card-head">
                      <span className="disc-prefix">{disc.codePrefix}</span>
                      <span className="disc-progress">
                        {doneInDisc}/{discArticles.length} tamamlandı
                      </span>
                    </div>
                    <h3>{disc.name}</h3>
                    <p className="disc-tagline">{disc.tagline}</p>
                    <p className="disc-question">“{disc.coreQuestion}”</p>

                    {disc.bridges?.length > 0 && (
                      <div className="bridge-strip">
                        <span className="bridge-label">Beslendiği temel dallar:</span>
                        {disc.bridges.map((bId) => {
                          const bDisc = DISCIPLINE_MAP[bId];
                          if (!bDisc) return null;
                          return (
                            <span
                              key={bId}
                              className="bridge-tag"
                              style={{
                                color: bDisc.color,
                                borderColor: `${bDisc.color}38`,
                                backgroundColor: `${bDisc.color}10`,
                              }}
                            >
                              {bDisc.shortName}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    <div className="disc-article-list">
                      {filtered.map((art) => {
                        const isDone = completed.includes(art.id);
                        const lvl = LEVEL_MAP[art.level];
                        return (
                          <button
                            key={art.id}
                            type="button"
                            className="disc-article-row"
                            onClick={() => onOpenArticle(art.id)}
                          >
                            <span
                              className="mini-code"
                              style={{ color: lvl?.color, backgroundColor: lvl?.badgeBg }}
                            >
                              {art.courseCode}
                            </span>
                            <span className="disc-article-title">{art.title}</span>
                            {isDone ? (
                              <CheckCircle2 size={15} className="done-icon" />
                            ) : (
                              <ArrowRight size={14} className="muted-icon" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

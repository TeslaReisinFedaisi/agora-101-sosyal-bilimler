import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  Clock,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Lightbulb,
  Scale,
  HelpCircle,
  BookMarked,
  StickyNote,
  GraduationCap,
  Sparkles,
  RotateCcw,
  Quote,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  PanelLeft,
  PanelRight,
  Maximize2,
  X,
  ArrowUpRight,
  Compass,
  Network,
} from 'lucide-react';
import {
  DISCIPLINES,
  DISCIPLINE_GROUPS,
  DISCIPLINE_MAP,
  LEVEL_MAP,
  ARTICLE_MAP,
  THINKER_MAP,
  REFERENCE_MAP,
  REFERENCE_CATEGORIES,
  getArticlesByDiscipline,
  getPrevInGuidedPath,
  getVerticalDeepenTarget,
  getHorizontalNextTarget,
} from '../content/index.js';
import { LESSON_THINKER } from '../content/mediaShelf.js';
import RichText from './RichText.jsx';
import LessonVisual from './LessonVisual.jsx';
import ThinkerPortrait from './ThinkerPortrait.jsx';
import MediaShelf from './MediaShelf.jsx';

function QuizSection({ article, savedScore, onSaveScore, onMarkCompleted }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [article.id]);

  if (!article.quiz || article.quiz.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const total = article.quiz.length;

  function handleSelect(qIdx, optIdx) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  }

  function handleSubmit() {
    let correct = 0;
    article.quiz.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    setSubmitted(true);
    onSaveScore(article.id, correct, total);
    if (correct === total) {
      onMarkCompleted(article.id);
    }
  }

  function handleReset() {
    setAnswers({});
    setSubmitted(false);
  }

  const currentCorrect = submitted
    ? article.quiz.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0)
    : 0;

  return (
    <section className="article-card quiz-card" id="pekiştirme-testi">
      <div className="card-header-row">
        <div className="card-title-group">
          <HelpCircle size={18} />
          <h2>Konu Sonu Pekiştirme Testi</h2>
        </div>
        {savedScore && (
          <span className="saved-score-pill">
            Son skor: {savedScore.score}/{savedScore.total}
          </span>
        )}
      </div>
      <p className="card-sub">
        Aktif öğrenme için soruları yanıtlayın; her sorunun ardından pedagojik açıklamayı
        göreceksiniz.
      </p>

      <div className="quiz-list">
        {article.quiz.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <div key={qIdx} className="quiz-question-box">
              <p className="quiz-question-text">
                <span className="q-num">{qIdx + 1}.</span> {q.question}
              </p>
              <div className="quiz-options">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isCorrect = optIdx === q.correctIndex;
                  let stateClass = '';
                  if (submitted) {
                    if (isCorrect) stateClass = 'correct';
                    else if (isPicked && !isCorrect) stateClass = 'wrong';
                  } else if (isPicked) {
                    stateClass = 'selected';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      className={`quiz-option ${stateClass}`}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      disabled={submitted}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + optIdx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div
                  className={`quiz-explanation ${
                    picked === q.correctIndex ? 'ok' : 'info'
                  }`}
                >
                  <strong>{picked === q.correctIndex ? 'Doğru!' : 'Açıklama:'}</strong>{' '}
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="quiz-actions">
        {!submitted ? (
          <button
            type="button"
            className="btn-primary"
            onClick={handleSubmit}
            disabled={answeredCount < total}
          >
            Cevapları Kontrol Et ({answeredCount}/{total})
          </button>
        ) : (
          <div className="quiz-result-bar">
            <span className="quiz-result-text">
              Sonuç: <strong>{currentCorrect} / {total}</strong> doğru{' '}
              {currentCorrect === total ? '— Harika! Ders tamamlandı olarak işaretlendi.' : ''}
            </span>
            <button type="button" className="btn-secondary" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>Tekrar Çöz</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function AcademicReferencesSection({ article }) {
  const [copiedId, setCopiedId] = useState(null);
  const citations = article.citations || [];
  if (citations.length === 0) return null;

  function handleCopy(ref) {
    navigator.clipboard?.writeText(ref.apa);
    setCopiedId(ref.id);
    setTimeout(() => setCopiedId((prev) => (prev === ref.id ? null : prev)), 1800);
  }

  return (
    <section className="article-card references-card" id="akademik-kaynakca">
      <div className="card-header-row">
        <div className="card-title-group">
          <Quote size={18} />
          <h2>Akademik Kaynakça ve Atıflar (APA 7)</h2>
        </div>
        <span className="code-tag">{citations.length} doğrulanmış kaynak</span>
      </div>
      <p className="card-sub">
        Bu dersteki kavramlar, tarihsel örnekler ve deneysel bulgular aşağıdaki birincil eserlere,
        üniversite 101–401 ders kitaplarına ve açık erişimli hakemli kaynaklara dayandırılmıştır.
      </p>

      <ol className="ref-list">
        {citations.map((item, idx) => {
          const ref = REFERENCE_MAP[item.refId];
          if (!ref) return null;
          const cat = REFERENCE_CATEGORIES[ref.category];
          return (
            <li key={ref.id} id={`ref-${ref.id}`} className="ref-item">
              <div className="ref-item-head">
                <span className="ref-num">[{idx + 1}]</span>
                <span
                  className="level-badge"
                  style={{ color: cat?.color, backgroundColor: cat?.bg }}
                >
                  {cat?.label}
                </span>
                <div className="ref-item-actions">
                  <button
                    type="button"
                    className="ref-copy-btn"
                    onClick={() => handleCopy(ref)}
                  >
                    {copiedId === ref.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === ref.id ? 'Kopyalandı' : 'APA 7'}</span>
                  </button>
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-ext-btn"
                    >
                      <span>Kaynağı Doğrula</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
              <p className="ref-apa">{ref.apa}</p>
              {item.usedFor && (
                <p className="ref-provenance">
                  <strong>Bu dersteki dayanak:</strong> {item.usedFor}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="methodology-note">
        <ShieldCheck size={15} className="shrink-0" />
        <span>
          <strong>Akademik Şeffaflık Notu:</strong> Bu metin, belirtilen üniversite ders kitapları
          ve birincil kuramsal metinlerin pedagojik sentezidir. Alanda tartışmalı konular farklı
          ekollerin argümanlarıyla birlikte sunulmuştur.
        </span>
      </div>
    </section>
  );
}

export default function ArticleView({
  articleId,
  completed,
  bookmarks,
  quizScores,
  notes,
  showLeftPanel,
  showRightPanel,
  onToggleLeftPanel,
  onToggleRightPanel,
  onSetPanels,
  onOpenArticle,
  onToggleCompleted,
  onMarkCompleted,
  onToggleBookmark,
  onSaveQuizScore,
  onSaveNote,
  onNavigate,
}) {
  const article = ARTICLE_MAP[articleId] || Object.values(ARTICLE_MAP)[0];
  const [sidebarLevel, setSidebarLevel] = useState('all');

  const discipline = DISCIPLINE_MAP[article.discipline];
  const levelInfo = LEVEL_MAP[article.level];
  const isCompleted = completed.includes(article.id);
  const isBookmarked = bookmarks.includes(article.id);
  const featuredThinker = THINKER_MAP[LESSON_THINKER[article.id]] || null;

  const prevLesson = getPrevInGuidedPath(article.id);
  const verticalDeepen = getVerticalDeepenTarget(article.id);
  const horizontalNext = getHorizontalNextTarget(article.id);
  // Eğer yatay geçiş dikey derinleşmeyle aynı maddeyi gösteriyorsa tekrarlamayalım
  const distinctHorizontal =
    horizontalNext && horizontalNext.id !== verticalDeepen?.article?.id
      ? horizontalNext
      : null;

  const isFocusMode = !showLeftPanel && !showRightPanel;
  const layoutClass =
    showLeftPanel && showRightPanel
      ? 'both-open'
      : showLeftPanel
      ? 'left-only'
      : showRightPanel
      ? 'right-only'
      : 'focus-mode';

  return (
    <div className="reader-page-wrap">
      {/* Compact Reading Workspace Controls */}
      <div className="reader-toolbar">
        <button
          type="button"
          className={`panel-toggle-btn ${showLeftPanel ? 'active' : ''}`}
          onClick={onToggleLeftPanel}
          aria-pressed={showLeftPanel}
        >
          <PanelLeft size={15} />
          <span>Müfredat Ağacı</span>
        </button>

        <div className="reader-toolbar-center">
          {isFocusMode ? (
            <span className="focus-badge">
              <Maximize2 size={13} />
              <span>Odak Okuma Modu</span>
            </span>
          ) : (
            <button
              type="button"
              className="focus-reset-btn"
              onClick={() => onSetPanels(false, false)}
            >
              <Maximize2 size={13} />
              <span>Panelleri Kapat (Odak Modu)</span>
            </button>
          )}
        </div>

        <button
          type="button"
          className={`panel-toggle-btn ${showRightPanel ? 'active' : ''}`}
          onClick={onToggleRightPanel}
          aria-pressed={showRightPanel}
        >
          <span>Sayfa & Wiki Bilgisi</span>
          <PanelRight size={15} />
        </button>
      </div>

      <div className={`reader-layout ${layoutClass}`}>
        {/* LEFT SIDEBAR: Collapsible Curriculum Tree */}
        {showLeftPanel && (
          <aside className="reader-sidebar-left" aria-label="Müfredat ağacı">
            <div className="sidebar-sticky">
              <div className="sidebar-block-head">
                <div className="sidebar-head-row">
                  <span>Müfredat Ağacı</span>
                  <button
                    type="button"
                    className="panel-close-x"
                    onClick={onToggleLeftPanel}
                    aria-label="Müfredat panelini kapat"
                    title="Paneli kapat"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className="mini-level-pills">
                  <button
                    type="button"
                    className={sidebarLevel === 'all' ? 'active' : ''}
                    onClick={() => setSidebarLevel('all')}
                  >
                    Tümü
                  </button>
                  {[101, 201, 301, 401].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={sidebarLevel === lvl ? 'active' : ''}
                      onClick={() => setSidebarLevel(lvl)}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="curriculum-tree">
                {DISCIPLINE_GROUPS.map((grp) => {
                  const grpDiscs = DISCIPLINES.filter((d) => d.group === grp.id);
                  const hasAny = grpDiscs.some(
                    (disc) =>
                      getArticlesByDiscipline(disc.id).filter(
                        (a) => sidebarLevel === 'all' || a.level === sidebarLevel
                      ).length > 0
                  );
                  if (!hasAny) return null;
                  return (
                    <div key={grp.id} className="tree-tier-section">
                      <div className="tree-tier-label">{grp.title}</div>
                      {grpDiscs.map((disc) => {
                        const items = getArticlesByDiscipline(disc.id).filter(
                          (a) => sidebarLevel === 'all' || a.level === sidebarLevel
                        );
                        if (items.length === 0) return null;
                        return (
                          <div key={disc.id} className="tree-group">
                            <div className="tree-group-title">
                              <span
                                className="tree-dot"
                                style={{ backgroundColor: disc.color }}
                              />
                              <span>{disc.shortName}</span>
                            </div>
                            <ul>
                              {items.map((item) => {
                                const active = item.id === article.id;
                                const done = completed.includes(item.id);
                                return (
                                  <li key={item.id}>
                                    <button
                                      type="button"
                                      className={`tree-item ${active ? 'active' : ''}`}
                                      onClick={() => onOpenArticle(item.id)}
                                    >
                                      {done ? (
                                        <CheckCircle2 size={14} className="done-icon shrink-0" />
                                      ) : (
                                        <Circle size={14} className="muted-icon shrink-0" />
                                      )}
                                      <span className="tree-code">{item.courseCode}</span>
                                      <span className="tree-label">{item.title}</span>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        )}

        {/* CENTER: Uninterrupted Editorial Article */}
        <main className="reader-main">
          <article className="article-shell">
            <header className="article-header">
              <div className="article-meta-top">
                <span
                  className="disc-pill"
                  style={{
                    color: discipline?.color,
                    borderColor: `${discipline?.color}40`,
                    backgroundColor: `${discipline?.color}12`,
                  }}
                >
                  {discipline?.name}
                </span>
                <span
                  className="level-badge"
                  style={{ color: levelInfo?.color, backgroundColor: levelInfo?.badgeBg }}
                >
                  {article.courseCode} · {levelInfo?.shortLabel}
                </span>
                <span className="read-time">
                  <Clock size={13} /> ~{article.readMinutes} dk okuma
                </span>
                <div className="header-right-actions">
                  <button
                    type="button"
                    className={`chip-action ${isBookmarked ? 'active' : ''}`}
                    onClick={() => onToggleBookmark(article.id)}
                  >
                    {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                    <span>{isBookmarked ? 'Kaydedildi' : 'Yer İmi'}</span>
                  </button>
                  <button
                    type="button"
                    className={`chip-action ${isCompleted ? 'completed' : ''}`}
                    onClick={() => onToggleCompleted(article.id)}
                  >
                    <CheckCircle2 size={14} />
                    <span>{isCompleted ? 'Tamamlandı' : 'Tamamla'}</span>
                  </button>
                </div>
              </div>

              <h1>{article.title}</h1>
              <p className="article-subtitle">{article.subtitle}</p>
              <p className="article-summary">{article.summary}</p>

              {/* Compact Prerequisites & Collapsible Learning Outcomes */}
              {(article.prerequisites?.length > 0 || article.learningOutcomes?.length > 0) && (
                <div className="article-meta-compact">
                  {article.prerequisites?.length > 0 && (
                    <div className="prereq-bar">
                      <span className="prereq-label">Önkoşullar:</span>
                      <div className="prereq-chips">
                        {article.prerequisites.map((pid) => {
                          const pArt = ARTICLE_MAP[pid];
                          if (!pArt) return null;
                          const pDone = completed.includes(pid);
                          return (
                            <button
                              key={pid}
                              type="button"
                              className={`prereq-chip ${pDone ? 'done' : ''}`}
                              onClick={() => onOpenArticle(pid)}
                            >
                              {pDone ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                              <span>
                                {pArt.courseCode}: {pArt.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {article.learningOutcomes?.length > 0 && (
                    <details className="outcomes-collapsible">
                      <summary>
                        <GraduationCap size={15} />
                        <span>
                          Bu dersteki öğrenme kazanımları ({article.learningOutcomes.length})
                        </span>
                        <ChevronDown size={15} className="outcomes-chevron" />
                      </summary>
                      <ul>
                        {article.learningOutcomes.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )}
            </header>

            {/* Continuous, Uninterrupted Article Sections + 1 Calm Interactive Diagram after Section 1 */}
            <div className="article-flow">
              {article.layers.map((section, idx) => (
                <React.Fragment key={section.level}>
                  <section id={`bolum-${idx + 1}`} className="article-section">
                    <h2 className="section-heading">
                      <span className="section-num">{idx + 1}.</span>
                      <span>{section.title}</span>
                    </h2>

                    <RichText text={section.body} onOpenArticle={onOpenArticle} />

                    {section.keyPoints?.length > 0 && (
                      <div className="key-points-box">
                        <div className="kp-head">
                          <Sparkles size={14} />
                          <span>Bölüm Özeti</span>
                        </div>
                        <ul>
                          {section.keyPoints.map((kp, kpIdx) => (
                            <li key={kpIdx}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>

                  {idx === 0 && <LessonVisual articleId={article.id} />}
                </React.Fragment>
              ))}
            </div>

            {/* Single Calm Thinker Portrait & Quote Card */}
            {featuredThinker && (
              <aside className="lesson-thinker-card" aria-label={`Kilit düşünür: ${featuredThinker.name}`}>
                <ThinkerPortrait thinker={featuredThinker} size="sm" />
                <div className="ltc-body">
                  <div className="ltc-head">
                    <strong>{featuredThinker.name}</strong>
                    <span className="ltc-years">{featuredThinker.years}</span>
                    <span className="ltc-idea">· {featuredThinker.keyIdea}</span>
                  </div>
                  {featuredThinker.quote && (
                    <blockquote className="ltc-quote">“{featuredThinker.quote}”</blockquote>
                  )}
                  <div className="ltc-foot">
                    <span>Başyapıt: <em>{featuredThinker.keyWork}</em></span>
                    <div className="ltc-links">
                      <button
                        type="button"
                        className="ltc-link"
                        onClick={() => onNavigate?.('thinkers')}
                      >
                        Düşünürler Zaman Çizelgesi
                      </button>
                      {featuredThinker.wikiUrl && (
                        <a
                          href={featuredThinker.wikiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ltc-link"
                        >
                          Biyografi <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </aside>
            )}

            {/* Daily Life Box */}
            {article.dailyLifeBox && (
              <section className="article-card daily-life-card" id="gunluk-hayat">
                <div className="card-title-group">
                  <Lightbulb size={18} />
                  <h2>{article.dailyLifeBox.title}</h2>
                </div>
                <p>{article.dailyLifeBox.content}</p>
              </section>
            )}

            {/* Confused Concepts Comparison */}
            {article.comparisons?.length > 0 && (
              <section className="article-card comparison-card" id="karsilastirma">
                <div className="card-title-group">
                  <Scale size={18} />
                  <h2>Karıştırılan Kavramlar & Karşılaştırma</h2>
                </div>
                {article.comparisons.map((comp, idx) => (
                  <div key={idx} className="table-scroll">
                    <table className="comparison-table">
                      <thead>
                        <tr>
                          <th>Ölçüt</th>
                          <th>{comp.leftTitle}</th>
                          <th>{comp.rightTitle}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comp.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            <td className="criterion-cell">{row.criterion}</td>
                            <td>{row.left}</td>
                            <td>{row.right}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </section>
            )}

            {/* Interactive Quiz */}
            <QuizSection
              article={article}
              savedScore={quizScores[article.id]}
              onSaveScore={onSaveQuizScore}
              onMarkCompleted={onMarkCompleted}
            />

            {/* Calm Watch · Read · Listen Media Shelf */}
            <MediaShelf article={article} />

            {/* Academic Bibliography & Provenance */}
            <AcademicReferencesSection article={article} />

            {/* Bottom Spiral Progression & Deepening Gateway */}
            <footer className="spiral-footer" id="derinlesme-gecisi">
              <div className="spiral-complete-row">
                <div className="spiral-complete-copy">
                  <strong>
                    {isCompleted ? 'Bu dersi tamamladınız.' : 'Okumayı bitirdiniz mi?'}
                  </strong>
                  <span>
                    İlerlemenizi kaydederek 101 → 401 yolculuğundaki konumunuzu takip edin.
                  </span>
                </div>
                <button
                  type="button"
                  className={isCompleted ? 'btn-secondary' : 'btn-primary'}
                  onClick={() => onToggleCompleted(article.id)}
                >
                  <CheckCircle2 size={16} />
                  <span>{isCompleted ? 'Tamamlandı' : 'Dersi Tamamlandı İşaretle'}</span>
                </button>
              </div>

              {/* Primary Featured Deepening Button (Vertical Spiral) */}
              {verticalDeepen ? (
                <div
                  className="deepen-spotlight"
                  style={{
                    '--next-color':
                      DISCIPLINE_MAP[verticalDeepen.article.discipline]?.color || '#1F4E5F',
                  }}
                >
                  <div className="deepen-spotlight-body">
                    <span className="deepen-eyebrow">
                      <ArrowUpRight size={14} />
                      {verticalDeepen.label}
                    </span>
                    <h3>
                      {verticalDeepen.article.courseCode} · {verticalDeepen.article.title}
                    </h3>
                    <p>{verticalDeepen.article.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="deepen-cta-btn"
                    onClick={() => {
                      onMarkCompleted(article.id);
                      onOpenArticle(verticalDeepen.article.id);
                    }}
                  >
                    <span>Bir Üst Seviyede Derinleş</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              ) : (
                <div className="deepen-spotlight capstone-done">
                  <div className="deepen-spotlight-body">
                    <span className="deepen-eyebrow">
                      <Sparkles size={14} />
                      401 Uzmanlık Zirvesi
                    </span>
                    <h3>Disiplinlerarası Sentez aşamasına ulaştınız.</h3>
                    <p>
                      Kavram Haritası üzerinden tüm dallar arasındaki bağlantıları keşfedebilir
                      veya Kaynakça’dan birincil akademik metinlere geçebilirsiniz.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="deepen-cta-btn"
                    onClick={() => onNavigate?.('graph')}
                  >
                    <Network size={16} />
                    <span>Kavram Haritasını Aç</span>
                  </button>
                </div>
              )}

              {/* Secondary Horizontal Path & Previous Lesson */}
              <div className="prev-next-row">
                {prevLesson ? (
                  <button
                    type="button"
                    className="pn-card"
                    onClick={() => onOpenArticle(prevLesson.id)}
                  >
                    <span className="pn-dir">
                      <ChevronLeft size={14} /> Önceki Ders
                    </span>
                    <strong>
                      {prevLesson.courseCode} · {prevLesson.title}
                    </strong>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="pn-card"
                    onClick={() => onNavigate?.('home')}
                  >
                    <span className="pn-dir">
                      <Compass size={14} /> Disiplinler Atlası
                    </span>
                    <strong>Tüm Dallara Dön</strong>
                  </button>
                )}

                {distinctHorizontal && (
                  <button
                    type="button"
                    className="pn-card next"
                    onClick={() => onOpenArticle(distinctHorizontal.id)}
                  >
                    <span className="pn-dir">
                      {article.level} Turuna Devam Et (Diğer Dal) <ChevronRight size={14} />
                    </span>
                    <strong>
                      {distinctHorizontal.courseCode} · {distinctHorizontal.title}
                    </strong>
                  </button>
                )}
              </div>
            </footer>
          </article>
        </main>

        {/* RIGHT SIDEBAR: Collapsible TOC, Cross-links, OER, Textbooks, Notes */}
        {showRightPanel && (
          <aside className="reader-sidebar-right" aria-label="Kaynaklar ve notlar">
            <div className="sidebar-sticky">
              <div className="sidebar-head-row right-head">
                <span>Sayfa & Wiki Bilgisi</span>
                <button
                  type="button"
                  className="panel-close-x"
                  onClick={onToggleRightPanel}
                  aria-label="Sayfa bilgisi panelini kapat"
                  title="Paneli kapat"
                >
                  <X size={14} />
                </button>
              </div>

              {/* In-page TOC */}
              <div className="side-card">
                <h3 className="side-card-title">İçindekiler</h3>
                <ul className="toc-list">
                  {article.layers.map((l, idx) => (
                    <li key={l.level}>
                      <a href={`#bolum-${idx + 1}`}>
                        <span className="toc-code">{idx + 1}.</span>
                        <span>{l.title}</span>
                      </a>
                    </li>
                  ))}
                  {article.dailyLifeBox && (
                    <li>
                      <a href="#gunluk-hayat">Günlük Hayattan Bakış</a>
                    </li>
                  )}
                  {article.comparisons?.length > 0 && (
                    <li>
                      <a href="#karsilastirma">Kavram Karşılaştırması</a>
                    </li>
                  )}
                  {article.quiz?.length > 0 && (
                    <li>
                      <a href="#pekiştirme-testi">Pekiştirme Testi</a>
                    </li>
                  )}
                  <li>
                    <a href="#medya-rafi">İzle · Oku · Dinle</a>
                  </li>
                  {article.citations?.length > 0 && (
                    <li>
                      <a href="#akademik-kaynakca">
                        Akademik Kaynakça ({article.citations.length})
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              {/* Related Cross-Discipline Articles */}
              {article.relatedArticles?.length > 0 && (
                <div className="side-card">
                  <h3 className="side-card-title">İlişkili Maddeler (Wiki Ağı)</h3>
                  <div className="related-list">
                    {article.relatedArticles.map((rid) => {
                      const rArt = ARTICLE_MAP[rid];
                      if (!rArt) return null;
                      const rDisc = DISCIPLINE_MAP[rArt.discipline];
                      return (
                        <button
                          key={rid}
                          type="button"
                          className="related-item"
                          onClick={() => onOpenArticle(rid)}
                        >
                          <span
                            className="tree-dot"
                            style={{ backgroundColor: rDisc?.color }}
                          />
                          <div>
                            <small>
                              {rArt.courseCode} · {rDisc?.shortName}
                            </small>
                            <strong>{rArt.title}</strong>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Open Access Quick Verification Links */}
              {article.citations?.some((c) => REFERENCE_MAP[c.refId]?.url) && (
                <div className="side-card">
                  <h3 className="side-card-title">
                    <ShieldCheck size={14} /> Açık Erişim 101 Kaynakları
                  </h3>
                  <div className="oer-quick-list">
                    {article.citations
                      .map((c) => REFERENCE_MAP[c.refId])
                      .filter((r) => r && r.url)
                      .map((r) => (
                        <a
                          key={r.id}
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oer-quick-link"
                        >
                          <span>{r.shortCite}</span>
                          <ExternalLink size={12} className="shrink-0" />
                        </a>
                      ))}
                  </div>
                </div>
              )}

              {/* Textbooks 101 */}
              {article.textbooks?.length > 0 && (
                <div className="side-card">
                  <h3 className="side-card-title">
                    <BookMarked size={14} /> Temel 101–401 Kaynakça
                  </h3>
                  <ul className="textbook-list">
                    {article.textbooks.map((tb, idx) => (
                      <li key={idx}>
                        <div className="tb-top">
                          <strong>{tb.title}</strong>
                          <span className="tb-lvl">{tb.level}</span>
                        </div>
                        <span className="tb-author">{tb.author}</span>
                        <p>{tb.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Personal Note */}
              <div className="side-card">
                <h3 className="side-card-title">
                  <StickyNote size={14} /> Kişisel Çalışma Notum
                </h3>
                <textarea
                  className="note-textarea"
                  rows={4}
                  value={notes[article.id] || ''}
                  onChange={(e) => onSaveNote(article.id, e.target.value)}
                  placeholder="Bu dersle ilgili kendi notlarınızı yazın (tarayıcınızda otomatik kaydedilir)..."
                />
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

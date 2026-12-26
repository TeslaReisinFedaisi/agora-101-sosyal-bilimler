import React, { useState, useEffect, useCallback } from 'react';
import TopNav from './components/TopNav.jsx';
import SearchModal from './components/SearchModal.jsx';
import HomeAtlas from './components/HomeAtlas.jsx';
import ArticleView from './components/ArticleView.jsx';
import GuidedPathView from './components/GuidedPathView.jsx';
import KnowledgeGraphView from './components/KnowledgeGraphView.jsx';
import ThinkersView from './components/ThinkersView.jsx';
import GlossaryView from './components/GlossaryView.jsx';
import ReferencesView from './components/ReferencesView.jsx';
import { useStudyProgress } from './hooks/useStudyProgress.js';
import { ARTICLE_MAP } from './content/index.js';

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { view: 'home', articleId: null };
  const [section, param] = raw.split('/');
  if (section === 'madde' && param && ARTICLE_MAP[param]) {
    return { view: 'reader', articleId: param };
  }
  if (['home', 'reader', 'path', 'graph', 'thinkers', 'glossary', 'references'].includes(section)) {
    return { view: section, articleId: null };
  }
  return { view: 'home', articleId: null };
}

export default function App() {
  const progress = useStudyProgress();
  const initial = parseHash();
  const [activeView, setActiveView] = useState(initial.view);
  const [currentArticleId, setCurrentArticleId] = useState(
    initial.articleId || progress.lastArticleId || 'sosyal-bilimler-nedir'
  );
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync URL hash navigation (browser back/forward)
  useEffect(() => {
    function onHashChange() {
      const parsed = parseHash();
      setActiveView(parsed.view);
      if (parsed.articleId) {
        setCurrentArticleId(parsed.articleId);
      }
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Reset scroll cleanly whenever the active view or article changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView, currentArticleId]);

  const handleOpenArticle = useCallback(
    (articleId) => {
      if (!ARTICLE_MAP[articleId]) return;
      setCurrentArticleId(articleId);
      progress.setLastArticleId(articleId);
      setActiveView('reader');
      window.location.hash = `#/madde/${articleId}`;
    },
    [progress]
  );

  const handleNavigate = useCallback(
    (view) => {
      setActiveView(view);
      if (view === 'reader') {
        window.location.hash = `#/madde/${currentArticleId}`;
      } else if (view === 'home') {
        window.location.hash = '#/home';
      } else {
        window.location.hash = `#/${view}`;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentArticleId]
  );

  return (
    <div className="app-root">
      <TopNav
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        completedCount={progress.completed.length}
        theme={progress.theme}
        onToggleTheme={progress.toggleTheme}
      />

      <div className="app-content">
        {activeView === 'home' && (
          <HomeAtlas
            completed={progress.completed}
            lastArticleId={currentArticleId}
            onOpenArticle={handleOpenArticle}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'reader' && (
          <ArticleView
            articleId={currentArticleId}
            completed={progress.completed}
            bookmarks={progress.bookmarks}
            quizScores={progress.quizScores}
            notes={progress.notes}
            showLeftPanel={progress.showLeftPanel}
            showRightPanel={progress.showRightPanel}
            onToggleLeftPanel={progress.toggleLeftPanel}
            onToggleRightPanel={progress.toggleRightPanel}
            onSetPanels={progress.setPanels}
            onOpenArticle={handleOpenArticle}
            onToggleCompleted={progress.toggleCompleted}
            onMarkCompleted={progress.markCompleted}
            onToggleBookmark={progress.toggleBookmark}
            onSaveQuizScore={progress.saveQuizScore}
            onSaveNote={progress.saveNote}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'path' && (
          <GuidedPathView
            completed={progress.completed}
            quizScores={progress.quizScores}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {activeView === 'graph' && (
          <KnowledgeGraphView
            completed={progress.completed}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {activeView === 'thinkers' && (
          <ThinkersView onOpenArticle={handleOpenArticle} />
        )}

        {activeView === 'glossary' && (
          <GlossaryView onOpenArticle={handleOpenArticle} />
        )}

        {activeView === 'references' && (
          <ReferencesView onOpenArticle={handleOpenArticle} />
        )}
      </div>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand-line">
            <strong>Agora 101</strong> · Sıfırdan Uzmanlığa Sosyal Bilimler Ansiklopedisi & Akademisi · Herkese ücretsiz açık erişim (MIT)
          </div>
          <p className="footer-disclaimer">
            <strong>AI Şeffaflık & Sorumluluk Reddi:</strong> Bu web sitesi ve içindeki tüm
            içerikler yapay zekâ (AI) desteğiyle hazırlanmıştır. Kaynaklar özenle belirtilse de
            doğruluk ve eksiksizlik konusunda sorumluluk kabul edilmez; birincil kaynaklardan teyit
            edilmesi önerilir. Gördüğünüz eksik veya hataları{' '}
            <a
              href="https://github.com/TeslaReisinFedaisi/agora-101-sosyal-bilimler/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub üzerinden bildirebilirsiniz
            </a>
            .
          </p>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenArticle={handleOpenArticle}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

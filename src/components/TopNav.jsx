import React from 'react';
import {
  BookOpen,
  Compass,
  Route,
  Network,
  Users,
  BookMarked,
  Quote,
  Search,
  Sun,
  Moon,
} from 'lucide-react';
import { ARTICLES } from '../content/index.js';

const NAV_ITEMS = [
  { id: 'home', label: 'Atlas', icon: Compass },
  { id: 'reader', label: 'Okuma', icon: BookOpen },
  { id: 'path', label: '101→401', icon: Route },
  { id: 'graph', label: 'Harita', icon: Network },
  { id: 'thinkers', label: 'Düşünürler', icon: Users },
  { id: 'glossary', label: 'Sözlük', icon: BookMarked },
  { id: 'references', label: 'Kaynakça', icon: Quote },
];

export default function TopNav({
  activeView,
  onNavigate,
  onOpenSearch,
  completedCount,
  theme,
  onToggleTheme,
}) {
  const totalCount = ARTICLES.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-mark">A</span>
          <span className="brand-text">
            <strong>Agora 101</strong>
            <small>Sosyal Bilimler Akademisi</small>
          </span>
        </button>

        <nav className="main-nav" aria-label="Ana menü">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-pill ${activeView === id ? 'active' : ''}`}
              onClick={() => onNavigate(id)}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="top-nav-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            title="Ara (Ctrl+K)"
          >
            <Search size={15} />
            <span className="search-trigger-label">Ara...</span>
            <kbd>Ctrl K</kbd>
          </button>

          <button
            type="button"
            className="progress-chip"
            onClick={() => onNavigate('path')}
            title={`Tamamlanan dersler: ${completedCount} / ${totalCount}`}
          >
            <span className="progress-dot" />
            <span>
              {completedCount}/{totalCount}
            </span>
            <small>%{percent}</small>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
            title={theme === 'light' ? 'Koyu tema' : 'Açık tema'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'agora101_study_state_v1';

const DEFAULT_STATE = {
  completed: [],
  bookmarks: [],
  quizScores: {},
  notes: {},
  theme: 'light',
  lastArticleId: 'sosyal-bilimler-nedir',
  showLeftPanel: false,
  showRightPanel: false,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Depolama doluysa sessizce devam et
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const toggleCompleted = useCallback((articleId) => {
    setState((prev) => {
      const exists = prev.completed.includes(articleId);
      const completed = exists
        ? prev.completed.filter((id) => id !== articleId)
        : [...prev.completed, articleId];
      return { ...prev, completed };
    });
  }, []);

  const markCompleted = useCallback((articleId) => {
    setState((prev) => {
      if (prev.completed.includes(articleId)) return prev;
      return { ...prev, completed: [...prev.completed, articleId] };
    });
  }, []);

  const toggleBookmark = useCallback((articleId) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(articleId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== articleId)
        : [...prev.bookmarks, articleId];
      return { ...prev, bookmarks };
    });
  }, []);

  const saveQuizScore = useCallback((articleId, score, total) => {
    setState((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [articleId]: { score, total, updatedAt: Date.now() },
      },
    }));
  }, []);

  const saveNote = useCallback((articleId, text) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [articleId]: text,
      },
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setLastArticleId = useCallback((articleId) => {
    setState((prev) =>
      prev.lastArticleId === articleId ? prev : { ...prev, lastArticleId: articleId }
    );
  }, []);

  const toggleLeftPanel = useCallback(() => {
    setState((prev) => ({ ...prev, showLeftPanel: !prev.showLeftPanel }));
  }, []);

  const toggleRightPanel = useCallback(() => {
    setState((prev) => ({ ...prev, showRightPanel: !prev.showRightPanel }));
  }, []);

  const setPanels = useCallback((left, right) => {
    setState((prev) => ({ ...prev, showLeftPanel: left, showRightPanel: right }));
  }, []);

  return {
    ...state,
    toggleCompleted,
    markCompleted,
    toggleBookmark,
    saveQuizScore,
    saveNote,
    toggleTheme,
    setLastArticleId,
    toggleLeftPanel,
    toggleRightPanel,
    setPanels,
  };
}

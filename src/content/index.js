import {
  DISCIPLINES,
  DISCIPLINE_MAP,
  DISCIPLINE_GROUPS,
  LEVELS,
  LEVEL_MAP,
} from './disciplines.js';
import { GLOSSARY, GLOSSARY_MAP } from './glossary.js';
import { THINKERS, THINKER_MAP } from './thinkers.js';
import { REFERENCES, REFERENCE_MAP, REFERENCE_CATEGORIES } from './references.js';

// src/content/articles/ altındaki tüm .js madde dosyalarını otomatik yükler.
// Alt çizgiyle (_) başlayan şablon dosyaları hariç tutulur.
const rawModules = import.meta.glob('./articles/**/*.js', { eager: true });

const loadedArticles = Object.entries(rawModules)
  .filter(([path]) => !path.split('/').pop().startsWith('_'))
  .map(([, mod]) => mod.default)
  .filter(Boolean);

// Disiplin sırası -> Seviye (101->401) -> Modül içi sıra (order) şeklinde sırala
export const ARTICLES = loadedArticles.sort((a, b) => {
  const dA = DISCIPLINE_MAP[a.discipline]?.order ?? 99;
  const dB = DISCIPLINE_MAP[b.discipline]?.order ?? 99;
  if (dA !== dB) return dA - dB;
  if (a.level !== b.level) return a.level - b.level;
  return (a.order ?? 1) - (b.order ?? 1);
});

export const ARTICLE_MAP = Object.fromEntries(ARTICLES.map((a) => [a.id, a]));

// Önerilen "Sıfırdan Uzmanlığa" adım adım öğrenme rotası:
// Önce tüm 101 temelleri (Giriş -> Dallar), sonra 201, sonra 301, sonra 401.
export const GUIDED_PATH = [...ARTICLES].sort((a, b) => {
  if (a.level !== b.level) return a.level - b.level;
  const dA = DISCIPLINE_MAP[a.discipline]?.order ?? 99;
  const dB = DISCIPLINE_MAP[b.discipline]?.order ?? 99;
  if (dA !== dB) return dA - dB;
  return (a.order ?? 1) - (b.order ?? 1);
});

export function getArticlesByDiscipline(disciplineId) {
  return ARTICLES.filter((a) => a.discipline === disciplineId);
}

export function getNextInGuidedPath(articleId) {
  const idx = GUIDED_PATH.findIndex((a) => a.id === articleId);
  if (idx === -1 || idx + 1 >= GUIDED_PATH.length) return null;
  return GUIDED_PATH[idx + 1];
}

export function getPrevInGuidedPath(articleId) {
  const idx = GUIDED_PATH.findIndex((a) => a.id === articleId);
  if (idx <= 0) return null;
  return GUIDED_PATH[idx - 1];
}

// Dikey Sarmal: Aynı disiplinde bir sonraki (daha ileri) derse geçiş;
// o daldaki en üst dersteyse SB-401 Disiplinlerarası Sentez'e yönlendirir.
export function getVerticalDeepenTarget(articleId) {
  const current = ARTICLE_MAP[articleId];
  if (!current) return null;
  const sameDisc = getArticlesByDiscipline(current.discipline);
  const idx = sameDisc.findIndex((a) => a.id === articleId);
  if (idx !== -1 && idx + 1 < sameDisc.length) {
    return {
      article: sameDisc[idx + 1],
      kind: 'discipline-up',
      label: `Aynı Dalda Derinleş (${current.level} → ${sameDisc[idx + 1].level})`,
    };
  }
  if (current.id !== 'disiplinlerarasi-sentez' && ARTICLE_MAP['disiplinlerarasi-sentez']) {
    return {
      article: ARTICLE_MAP['disiplinlerarasi-sentez'],
      kind: 'capstone',
      label: 'Disiplinlerarası Uzmanlık Sentezi (401)',
    };
  }
  return null;
}

// Yatay Sarmal: Aynı seviyedeki bir sonraki disiplinin dersine geçiş (ör. SOS-101 -> PSK-101)
export function getHorizontalNextTarget(articleId) {
  const current = ARTICLE_MAP[articleId];
  if (!current) return null;
  const sameLevel = GUIDED_PATH.filter((a) => a.level === current.level);
  const idx = sameLevel.findIndex((a) => a.id === articleId);
  if (idx !== -1 && idx + 1 < sameLevel.length) {
    return sameLevel[idx + 1];
  }
  return getNextInGuidedPath(articleId);
}

export function searchAllContent(query) {
  const q = query.trim().toLocaleLowerCase('tr');
  if (!q) return { articles: [], glossary: [], thinkers: [] };

  const articles = ARTICLES.filter((a) => {
    const hay = [
      a.title,
      a.courseCode,
      a.subtitle,
      a.summary,
      ...(a.tags || []),
      ...(a.layers || []).map((l) => `${l.title} ${l.body}`),
    ]
      .join(' ')
      .toLocaleLowerCase('tr');
    return hay.includes(q);
  });

  const glossary = GLOSSARY.filter((g) => {
    const hay = `${g.term} ${g.shortDef}`.toLocaleLowerCase('tr');
    return hay.includes(q);
  });

  const thinkers = THINKERS.filter((t) => {
    const hay = `${t.name} ${t.keyIdea} ${t.summary} ${t.keyWork}`.toLocaleLowerCase('tr');
    return hay.includes(q);
  });

  return { articles, glossary, thinkers };
}

export {
  DISCIPLINES,
  DISCIPLINE_MAP,
  DISCIPLINE_GROUPS,
  LEVELS,
  LEVEL_MAP,
  GLOSSARY,
  GLOSSARY_MAP,
  THINKERS,
  THINKER_MAP,
  REFERENCES,
  REFERENCE_MAP,
  REFERENCE_CATEGORIES,
};

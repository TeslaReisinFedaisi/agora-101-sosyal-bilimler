import React, { useState } from 'react';
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import {
  REFERENCES,
  REFERENCE_CATEGORIES,
  DISCIPLINES,
  DISCIPLINE_MAP,
  ARTICLES,
} from '../content/index.js';

export default function ReferencesView({ onOpenArticle }) {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [discFilter, setDiscFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  function getArticlesCiting(refId) {
    return ARTICLES.filter((a) =>
      (a.citations || []).some((c) => c.refId === refId)
    );
  }

  const filtered = REFERENCES.filter((ref) => {
    if (catFilter !== 'all' && ref.category !== catFilter) return false;
    if (discFilter !== 'all' && !(ref.disciplines || []).includes(discFilter)) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLocaleLowerCase('tr');
    return (
      ref.apa.toLocaleLowerCase('tr').includes(q) ||
      ref.shortCite.toLocaleLowerCase('tr').includes(q) ||
      (ref.note || '').toLocaleLowerCase('tr').includes(q)
    );
  });

  function handleCopy(ref) {
    navigator.clipboard?.writeText(ref.apa);
    setCopiedId(ref.id);
    setTimeout(() => setCopiedId((prev) => (prev === ref.id ? null : prev)), 1800);
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-eyebrow">Akademik Şeffaflık & Doğrulanabilir Kaynakça</span>
        <h1>Kaynakça ve Yayın Metodolojisi (APA 7)</h1>
        <p>
          Agora 101’deki her kavram, deney bulgusu ve kuramsal açıklama; üniversitelerde okutulan
          hakemli 101–401 ders kitaplarına, birincil klasik eserlere, hakemli akademik makalelere
          ve açık erişimli üniversite kaynaklarına (OpenStax, CORE Econ, Stanford Encyclopedia of
          Philosophy) dayandırılır.
        </p>

        <div className="methodology-banner">
          <div className="mb-head">
            <ShieldCheck size={18} />
            <strong>Akademik Kaynak ve Atıf İlkelerimiz</strong>
          </div>
          <ul>
            <li>
              <strong>Metin içi şeffaf atıf:</strong> Her derste tartışılan kuramlar, deneysel
              oranlar ve ayrımlar metin içinde tıklanabilir <code>(Yazar, Yıl)</code> atıflarıyla
              işaretlenir.
            </li>
            <li>
              <strong>Dört katmanlı kaynak hiyerarşisi:</strong> Açık erişimli üniversite 101
              kitapları (<em>OpenStax, CORE Econ, SEP</em>), klasik birincil metinler, standart
              üniversite ders kitapları ve hakemli dergi makaleleri açıkça etiketlenir.
            </li>
            <li>
              <strong>Doğrudan doğrulama:</strong> Açık erişimli kaynaklar ve DOI’li makaleler için
              doğrudan orijinal kaynağa giden bağlantılar sunulur.
            </li>
          </ul>
        </div>

        <div className="glossary-controls">
          <div className="inline-search">
            <Search size={16} className="muted-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Yazar, kitap adı, yıl veya konu ara (ör: Weber, OpenStax, 2015, Kahneman)..."
            />
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={`filter-pill ${catFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCatFilter('all')}
            >
              Tüm Kaynak Türleri ({REFERENCES.length})
            </button>
            {Object.entries(REFERENCE_CATEGORIES).map(([key, meta]) => {
              const cnt = REFERENCES.filter((r) => r.category === key).length;
              return (
                <button
                  key={key}
                  type="button"
                  className={`filter-pill ${catFilter === key ? 'active' : ''}`}
                  onClick={() => setCatFilter(key)}
                >
                  <span className="tree-dot" style={{ backgroundColor: meta.color }} />
                  {meta.label} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={`filter-pill ${discFilter === 'all' ? 'active' : ''}`}
              onClick={() => setDiscFilter('all')}
            >
              Tüm Disiplinler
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
        </div>
      </header>

      <div className="master-ref-list">
        {filtered.map((ref) => {
          const cat = REFERENCE_CATEGORIES[ref.category];
          const citingArticles = getArticlesCiting(ref.id);
          return (
            <article key={ref.id} className="master-ref-card">
              <div className="master-ref-top">
                <div className="master-ref-badges">
                  <span
                    className="level-badge"
                    style={{ color: cat?.color, backgroundColor: cat?.bg }}
                  >
                    {cat?.label}
                  </span>
                  {(ref.disciplines || []).map((dId) => {
                    const disc = DISCIPLINE_MAP[dId];
                    if (!disc) return null;
                    return (
                      <span key={dId} className="code-tag soft">
                        {disc.shortName}
                      </span>
                    );
                  })}
                </div>
                <div className="master-ref-actions">
                  <button
                    type="button"
                    className="ref-copy-btn"
                    onClick={() => handleCopy(ref)}
                    title="APA 7 künyesini kopyala"
                  >
                    {copiedId === ref.id ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedId === ref.id ? 'Kopyalandı' : 'APA 7 Kopyala'}</span>
                  </button>
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-ext-btn"
                    >
                      <span>Kaynağa Git</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>

              <p className="master-ref-apa">{ref.apa}</p>
              {ref.note && <p className="master-ref-note">{ref.note}</p>}

              {citingArticles.length > 0 && (
                <div className="master-ref-used">
                  <span className="used-label">
                    <BookOpen size={13} /> Atıf yapan dersler:
                  </span>
                  <div className="thinker-links">
                    {citingArticles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        className="mini-link-btn"
                        onClick={() => onOpenArticle(art.id)}
                      >
                        <span>
                          {art.courseCode} · {art.title}
                        </span>
                        <ArrowRight size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="search-no-match">
          Seçili filtrelere uygun kaynak bulunamadı.
        </div>
      )}
    </div>
  );
}

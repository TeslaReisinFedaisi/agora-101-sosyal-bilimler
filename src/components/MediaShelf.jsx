import React, { useState, useEffect } from 'react';
import {
  Play,
  BookOpen,
  Headphones,
  ExternalLink,
  Subtitles,
  X,
} from 'lucide-react';
import { getMediaForArticle } from '../content/mediaShelf.js';

export default function MediaShelf({ article }) {
  const media = getMediaForArticle(article);
  const [activeTab, setActiveTab] = useState('watch');
  const [playingId, setPlayingId] = useState(null);

  useEffect(() => {
    setActiveTab('watch');
    setPlayingId(null);
  }, [article?.id]);

  if (!media) return null;

  const watchList = media.watch || [];
  const readList = media.read || [];
  const listenList = media.listen || [];

  return (
    <section className="article-card media-shelf-card" id="medya-rafi">
      <div className="media-shelf-head">
        <div>
          <span className="media-eyebrow">Sakin Çoklu Ortam Rafı · Seçilmiş Açık Kaynaklar</span>
          <h2>İzle · Oku · Dinle</h2>
        </div>

        <div className="media-tabs" role="tablist" aria-label="Çoklu ortam türleri">
          {watchList.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'watch'}
              className={`media-tab ${activeTab === 'watch' ? 'active' : ''}`}
              onClick={() => setActiveTab('watch')}
            >
              <Play size={13} />
              <span>İzle ({watchList.length})</span>
            </button>
          )}
          {readList.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'read'}
              className={`media-tab ${activeTab === 'read' ? 'active' : ''}`}
              onClick={() => setActiveTab('read')}
            >
              <BookOpen size={13} />
              <span>Oku ({readList.length})</span>
            </button>
          )}
          {listenList.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'listen'}
              className={`media-tab ${activeTab === 'listen' ? 'active' : ''}`}
              onClick={() => setActiveTab('listen')}
            >
              <Headphones size={13} />
              <span>Dinle ({listenList.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* WATCH TAB */}
      {activeTab === 'watch' && (
        <div className="media-list">
          {watchList.map((vid) => {
            const isPlaying = playingId === vid.youtubeId;
            return (
              <div key={vid.youtubeId} className="media-item">
                <div className="media-item-top">
                  <div className="media-badges">
                    <span className="code-tag">{vid.provider}</span>
                    <span className="code-tag soft">{vid.duration}</span>
                    <span className="sub-badge">
                      <Subtitles size={12} /> {vid.lang}
                    </span>
                  </div>
                </div>
                <h3>{vid.title}</h3>
                <p>{vid.note}</p>

                <div className="media-actions">
                  <button
                    type="button"
                    className={isPlaying ? 'btn-secondary sm' : 'btn-primary sm'}
                    onClick={() => setPlayingId(isPlaying ? null : vid.youtubeId)}
                  >
                    {isPlaying ? <X size={14} /> : <Play size={14} />}
                    <span>{isPlaying ? 'Oynatıcıyı Kapat' : 'Sayfa İçinde İzle'}</span>
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${vid.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ref-ext-btn"
                  >
                    <span>YouTube’da Aç</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                {isPlaying && (
                  <div className="video-embed-wrap">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?cc_load_policy=1&cc_lang_pref=tr&hl=tr`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <small className="video-sub-hint">
                      İpucu: Türkçe altyazı otomatik açılmazsa oynatıcıdaki ⚙ (Ayarlar) → Altyazılar
                      → Otomatik Çevir → Türkçe yolunu seçebilirsiniz.
                    </small>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* READ TAB */}
      {activeTab === 'read' && (
        <div className="media-list">
          {readList.map((book, idx) => (
            <div key={idx} className="media-item book-item">
              <div className="book-spine-badge" aria-hidden="true">
                <BookOpen size={18} />
              </div>
              <div className="book-item-body">
                <div className="media-badges">
                  <span className="sub-badge">{book.tag}</span>
                </div>
                <h3>{book.title}</h3>
                <span className="book-author">{book.author}</span>
                <p>{book.note}</p>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-ext-btn inline-mt"
                >
                  <span>Kaynağı Aç</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LISTEN TAB */}
      {activeTab === 'listen' && (
        <div className="media-list">
          {listenList.map((pod, idx) => (
            <div key={idx} className="media-item book-item">
              <div className="book-spine-badge podcast" aria-hidden="true">
                <Headphones size={18} />
              </div>
              <div className="book-item-body">
                <div className="media-badges">
                  <span className="code-tag">{pod.provider}</span>
                </div>
                <h3>{pod.title}</h3>
                <p>{pod.note}</p>
                <a
                  href={pod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-ext-btn inline-mt"
                >
                  <span>Bölümü / Arşivi Dinle</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

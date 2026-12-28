import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

/* ============================================================================
   SAKIN AKADEMİ — DERS BAŞINA TEK ODAK ETKİLEŞİMLİ KAVRAM ŞEMALARI
   Düşük bilişsel yük, sıcak kağıt/arduvaz paletiyle uyumlu vektör diyagramlar.
   ============================================================================ */

function CoffeeLensesVisual() {
  const lenses = [
    {
      id: 'sosyoloji',
      label: 'Sosyoloji',
      color: '#9B3B2E',
      insight:
        '“Hadi bir kahve içelim” cümlesi yalnızca kafein tüketimi değil; sosyalleşme, misafirperverlik ve gündelik etkileşim ritüelidir (Giddens & Sutton, 2021).',
    },
    {
      id: 'ekonomi',
      label: 'Ekonomi',
      color: '#2B5B84',
      insight:
        'Etiyopya veya Kolombiya’daki çiftçiden limanlara, kavuruculara ve kafelere uzanan küresel arz-talep ve değer zincirini görünür kılar.',
    },
    {
      id: 'tarih',
      label: 'Tarih',
      color: '#8C5E2A',
      insight:
        '16. yüzyıl Osmanlı kahvehanelerinden 17. yüzyıl Avrupa kamusal alanına ve sömürge plantasyonlarına uzanan küresel bir geçmiş taşır.',
    },
    {
      id: 'psikoloji',
      label: 'Psikoloji',
      color: '#5B4B8A',
      insight:
        'Kafeinin merkezi sinir sistemindeki uyanıklık etkisi ile sabah kahvesine bağlı klasik koşullanma ve alışkanlık döngüsünü inceler.',
    },
    {
      id: 'antropoloji',
      label: 'Antropoloji',
      color: '#2E6F5E',
      insight:
        'Türk kahvesinde fal ve kız isteme ritüeli, Etiyopya’da kahve seremonisi: aynı bitki farklı kültürlerde bambaşka sembolik anlamlar kazanır.',
    },
    {
      id: 'siyaset',
      label: 'Siyaset Bilimi',
      color: '#7A304D',
      insight:
        'Adil ticaret (fair trade) regülasyonları, gümrük vergileri ve üretici–tüketici ülkeler arasındaki küresel güç dengeleri devreye girer.',
    },
  ];
  const [active, setActive] = useState(lenses[0]);

  return (
    <div className="visual-body">
      <div className="visual-tabs">
        {lenses.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`visual-tab ${active.id === l.id ? 'active' : ''}`}
            style={{ '--v-color': l.color }}
            onClick={() => setActive(l)}
          >
            <span className="tree-dot" style={{ backgroundColor: l.color }} />
            <span>{l.label}</span>
          </button>
        ))}
      </div>
      <div className="visual-split">
        <svg viewBox="0 0 260 190" className="visual-svg compact" role="img" aria-label="Bir fincan kahvenin altı sosyal bilim merceği">
          {lenses.map((l, idx) => {
            const angle = (idx / lenses.length) * Math.PI * 2 - Math.PI / 2;
            const nx = 130 + Math.cos(angle) * 76;
            const ny = 95 + Math.sin(angle) * 66;
            const isAct = active.id === l.id;
            return (
              <g key={l.id} onClick={() => setActive(l)} className="svg-clickable">
                <line
                  x1="130"
                  y1="95"
                  x2={nx}
                  y2={ny}
                  stroke={isAct ? l.color : 'var(--border-strong)'}
                  strokeWidth={isAct ? 2.5 : 1}
                  strokeDasharray={isAct ? undefined : '3 3'}
                />
                <circle
                  cx={nx}
                  cy={ny}
                  r={isAct ? 22 : 16}
                  fill={isAct ? l.color : 'var(--bg-card)'}
                  stroke={l.color}
                  strokeWidth={2}
                />
                <text
                  x={nx}
                  y={ny + 3.5}
                  textAnchor="middle"
                  className="svg-mini-label"
                  fill={isAct ? '#fff' : 'var(--text-main)'}
                >
                  {l.label.slice(0, 3).toUpperCase()}
                </text>
              </g>
            );
          })}
          <circle cx="130" cy="95" r="27" fill="var(--bg-page)" stroke="var(--border-strong)" strokeWidth="2" />
          <text x="130" y="92" textAnchor="middle" className="svg-center-title">1 Fincan</text>
          <text x="130" y="106" textAnchor="middle" className="svg-center-title">Kahve</text>
        </svg>
        <div className="visual-callout" style={{ borderLeftColor: active.color }}>
          <strong style={{ color: active.color }}>{active.label} Merceği</strong>
          <p>{active.insight}</p>
        </div>
      </div>
    </div>
  );
}

function ValidityReliabilityVisual() {
  const [mode, setMode] = useState('targets');
  const targets = [
    {
      title: 'Güvenilir değil, Geçerli değil',
      note: 'Atışlar dağınık ve hedeften uzak.',
      dots: [
        [24, 30], [72, 22], [68, 76], [28, 72], [80, 52],
      ],
    },
    {
      title: 'Güvenilir ama Geçerli değil',
      note: 'Tutarlı biçimde aynı yanlış noktayı vuruyor (sistematik sapma).',
      dots: [
        [68, 28], [72, 32], [66, 34], [74, 27], [70, 30],
      ],
    },
    {
      title: 'Hem Güvenilir Hem Geçerli',
      note: 'Tutarlı ve tam hedeflenen kavramı ölçüyor.',
      dots: [
        [48, 49], [52, 51], [50, 48], [49, 52], [51, 50],
      ],
    },
  ];

  return (
    <div className="visual-body">
      <div className="visual-tabs">
        <button
          type="button"
          className={`visual-tab ${mode === 'targets' ? 'active' : ''}`}
          onClick={() => setMode('targets')}
        >
          Güvenilirlik vs. Geçerlilik
        </button>
        <button
          type="button"
          className={`visual-tab ${mode === 'confounder' ? 'active' : ''}`}
          onClick={() => setMode('confounder')}
        >
          Korelasyon vs. 3. Değişken
        </button>
      </div>

      {mode === 'targets' ? (
        <div className="targets-grid">
          {targets.map((t, idx) => (
            <div key={idx} className="target-card">
              <svg viewBox="0 0 100 100" className="target-svg" role="img" aria-label={t.title}>
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
                <circle cx="50" cy="50" r="28" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
                <circle cx="50" cy="50" r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                {t.dots.map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="3.2" fill="var(--warm-accent)" />
                ))}
              </svg>
              <strong>{t.title}</strong>
              <small>{t.note}</small>
            </div>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 460 165" className="visual-svg" role="img" aria-label="Üçüncü değişken diyagramı">
          <rect x="155" y="10" width="150" height="42" rx="8" fill="var(--warm-soft)" stroke="var(--warm-accent)" strokeWidth="1.8" />
          <text x="230" y="29" textAnchor="middle" className="svg-box-title">Gizli 3. Değişken</text>
          <text x="230" y="44" textAnchor="middle" className="svg-box-sub">Yaz Sıcaklığı (Gerçek Neden)</text>

          <line x1="185" y1="52" x2="105" y2="108" stroke="var(--warm-accent)" strokeWidth="2" />
          <line x1="275" y1="52" x2="355" y2="108" stroke="var(--warm-accent)" strokeWidth="2" />

          <rect x="20" y="110" width="160" height="42" rx="8" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="100" y="135" textAnchor="middle" className="svg-box-title">Dondurma Satışları ↑</text>

          <rect x="280" y="110" width="160" height="42" rx="8" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="360" y="135" textAnchor="middle" className="svg-box-title">Boğulma Vakaları ↑</text>

          <line x1="182" y1="131" x2="278" y2="131" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="230" y="124" textAnchor="middle" className="svg-mini-muted">Sahte nedensellik (X)</text>
          <text x="230" y="146" textAnchor="middle" className="svg-mini-muted">Yalnızca korelasyon</text>
        </svg>
      )}
    </div>
  );
}

function SociologicalImaginationVisual() {
  const rings = [
    {
      id: 'birey',
      title: '1. Bireysel Biyografi',
      r: 30,
      desc: '“İş başvurularımdan ret alıyorum; acaba yeterince çabalamıyor muyum?” (Kişisel sıkıntı düzeyi).',
    },
    {
      id: 'kurum',
      title: '2. Yakın Çevre & Kurumlar',
      r: 56,
      desc: 'Eğitim olanakları, bölgesel iş piyasası ve ailenin sosyal/kültürel ağı iş bulma şansını doğrudan etkiler.',
    },
    {
      id: 'yapi',
      title: '3. Toplumsal Yapı & Tarih',
      r: 82,
      desc: 'Ülke çapında %15 genç işsizliği, küresel ekonomik daralma veya otomasyon dalgası artık kamusal bir meseledir (Mills, 1959).',
    },
  ];
  const [selected, setSelected] = useState(rings[2]);

  return (
    <div className="visual-body visual-split">
      <svg viewBox="0 0 210 190" className="visual-svg compact" role="img" aria-label="Sosyolojik imgelem iç içe halkaları">
        {[...rings].reverse().map((ring) => {
          const isAct = selected.id === ring.id;
          return (
            <g key={ring.id} onClick={() => setSelected(ring)} className="svg-clickable">
              <circle
                cx="105"
                cy="95"
                r={ring.r}
                fill={isAct ? 'var(--accent-soft)' : 'var(--bg-card)'}
                stroke={isAct ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={isAct ? 2.4 : 1.4}
              />
            </g>
          );
        })}
        <text x="105" y="98" textAnchor="middle" className="svg-mini-label" fill="var(--text-main)">Birey</text>
        <text x="105" y="54" textAnchor="middle" className="svg-mini-muted">Kurumlar</text>
        <text x="105" y="27" textAnchor="middle" className="svg-mini-muted">Yapı & Tarih</text>
      </svg>
      <div className="visual-stack-info">
        <div className="visual-tabs">
          {rings.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`visual-tab ${selected.id === r.id ? 'active' : ''}`}
              onClick={() => setSelected(r)}
            >
              {r.title}
            </button>
          ))}
        </div>
        <div className="visual-callout">
          <strong>{selected.title}</strong>
          <p>{selected.desc}</p>
        </div>
      </div>
    </div>
  );
}

function CapitalsTriangleVisual() {
  const vertices = [
    {
      id: 'eko',
      label: 'Ekonomik Sermaye',
      x: 130,
      y: 28,
      desc: 'Gelir, mülkiyet, finansal birikim ve doğrudan paraya çevrilebilir maddi kaynaklar.',
    },
    {
      id: 'kul',
      label: 'Kültürel Sermaye',
      x: 42,
      y: 152,
      desc: 'Eğitim diplomaları, yabancı dil, konuşma üslubu, sanat beğenisi ve kurumsal kodları bilme becerisi (Bourdieu, 1979).',
    },
    {
      id: 'sos',
      label: 'Sosyal Sermaye',
      x: 218,
      y: 152,
      desc: 'Güvenilir tanıdık ağı, mezun dernekleri, mesleki çevre ve karşılıklı dayanışma ilişkileri.',
    },
  ];
  const [active, setActive] = useState(vertices[1]);

  return (
    <div className="visual-body visual-split">
      <svg viewBox="0 0 260 185" className="visual-svg compact" role="img" aria-label="Bourdieu üçlü sermaye üçgeni">
        <polygon points="130,36 48,148 212,148" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="130" y="114" textAnchor="middle" className="svg-center-title">Toplumsal</text>
        <text x="130" y="128" textAnchor="middle" className="svg-center-title">Konum</text>
        {vertices.map((v) => {
          const isAct = active.id === v.id;
          return (
            <g key={v.id} onClick={() => setActive(v)} className="svg-clickable">
              <circle
                cx={v.x}
                cy={v.y}
                r={isAct ? 15 : 11}
                fill={isAct ? 'var(--accent)' : 'var(--bg-card)'}
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <text
                x={v.x}
                y={v.y === 28 ? 12 : 176}
                textAnchor="middle"
                className="svg-mini-label"
                fill="var(--text-main)"
              >
                {v.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="visual-callout">
        <strong>{active.label}</strong>
        <p>{active.desc}</p>
        <small className="visual-hint">Üçgendeki diğer köşelere tıklayarak sermaye türlerini karşılaştırın.</small>
      </div>
    </div>
  );
}

function MemorySystemsVisual() {
  const stages = [
    {
      id: 'duyu',
      name: 'Duyusal Kayıt',
      cap: '< 1–3 sn',
      desc: 'Göz ve kulaktan gelen ham sinyaller anlık tutulur; yalnızca dikkat yöneltilenler bir sonraki aşamaya geçer.',
    },
    {
      id: 'calisma',
      name: 'Çalışma Belleği',
      cap: '~15–30 sn · Sınırlı',
      desc: 'Zihnin dar çalışma masasıdır. Yeni bilgileri işler, ancak aşırı yüklenirse bilgi uzun süreli belleğe geçemeden silinir.',
    },
    {
      id: 'uzun',
      name: 'Uzun Süreli Bellek',
      cap: 'Kalıcı · Çok Geniş',
      desc: 'Anlamlandırma, bağlantı kurma ve aktif geri çağırma yoluyla şemalara yerleşen kalıcı bilgi arşividir.',
    },
  ];
  const [active, setActive] = useState(stages[1]);

  return (
    <div className="visual-body">
      <div className="pipeline-row">
        {stages.map((st, idx) => (
          <React.Fragment key={st.id}>
            <button
              type="button"
              className={`pipeline-node ${active.id === st.id ? 'active' : ''}`}
              onClick={() => setActive(st)}
            >
              <strong>{st.name}</strong>
              <small>{st.cap}</small>
            </button>
            {idx < stages.length - 1 && <span className="pipeline-arrow">→</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="visual-callout">
        <strong>{active.name} ({active.cap})</strong>
        <p>{active.desc}</p>
      </div>
    </div>
  );
}

function AschExperimentVisual() {
  const [picked, setPicked] = useState(null);

  return (
    <div className="visual-body">
      <p className="visual-intro">
        <strong>Mini Deneyim (Solomon Asch, 1951):</strong> Soldaki <strong>X</strong> çizgisiyle aynı uzunlukta olan çizgi hangisi?
      </p>
      <div className="visual-split">
        <svg viewBox="0 0 270 140" className="visual-svg compact" role="img" aria-label="Asch çizgi deneyi kartı">
          <rect x="8" y="8" width="90" height="124" rx="8" fill="var(--bg-page)" stroke="var(--border-strong)" />
          <line x1="53" y1="30" x2="53" y2="108" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <text x="53" y="125" textAnchor="middle" className="svg-box-title">X</text>

          <rect x="110" y="8" width="152" height="124" rx="8" fill="var(--bg-page)" stroke="var(--border-strong)" />
          <line x1="142" y1="54" x2="142" y2="108" stroke="var(--text-main)" strokeWidth="4" strokeLinecap="round" />
          <text x="142" y="125" textAnchor="middle" className="svg-box-title">A</text>

          <line x1="186" y1="30" x2="186" y2="108" stroke="var(--text-main)" strokeWidth="4" strokeLinecap="round" />
          <text x="186" y="125" textAnchor="middle" className="svg-box-title">B</text>

          <line x1="230" y1="16" x2="230" y2="108" stroke="var(--text-main)" strokeWidth="4" strokeLinecap="round" />
          <text x="230" y="125" textAnchor="middle" className="svg-box-title">C</text>
        </svg>

        <div className="visual-stack-info">
          <div className="visual-tabs">
            {['A', 'B', 'C'].map((opt) => (
              <button
                key={opt}
                type="button"
                className={`visual-tab ${picked === opt ? 'active' : ''}`}
                onClick={() => setPicked(opt)}
              >
                Çizgi {opt}
              </button>
            ))}
          </div>
          {picked ? (
            <div className="visual-callout">
              <strong>
                {picked === 'B'
                  ? 'Doğru! Tek başınayken yanıt apaçık B.'
                  : 'Dikkatlice bakın: X ile aynı boyda olan çizgi B.'}
              </strong>
              <p>
                Asch’ın deneyinde katılımcılar yalnızken %99 oranında doğru bildi; ancak odadaki 6 işbirlikçi oybirliğiyle <strong>“C”</strong> dediğinde deneklerin yaklaşık üçte biri gözlerinin gördüğüne rağmen yanlış çoğunluğa uydu. Gruba tek bir doğru söyleyen müttefik eklendiğinde ise uyum baskısı keskin biçimde çöktü.
              </p>
            </div>
          ) : (
            <div className="visual-callout">
              <strong>Bir çizgi seçin</strong>
              <p>Seçiminizi yaptıktan sonra grup baskısının yargıyı nasıl etkilediğini görün.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RitualStagesVisual() {
  const steps = [
    {
      num: '1',
      name: 'Ayrılma',
      sub: 'Eski statüden kopuş',
      desc: 'Birey önceki toplumsal rolünden ve gündelik çevresinden sembolik olarak ayrılır (ör. kep/cüppe giyme, asker uğurlama).',
    },
    {
      num: '2',
      name: 'Liminalite (Eşik)',
      sub: '“Ne o ne bu” ara evresi',
      desc: 'Eski statü bitmiş ama yeni statü henüz tamamlanmamıştır; gündelik hiyerarşiler askıya alınır ve eşitlikçi yoldaşlık (communitas) doğar (Turner, 1969).',
    },
    {
      num: '3',
      name: 'Yeniden Bütünleşme',
      sub: 'Yeni statüyle dönüş',
      desc: 'Birey yeni hak, sorumluluk ve toplumsal kimliğiyle topluma geri kabul edilir.',
    },
  ];
  const [active, setActive] = useState(steps[1]);

  return (
    <div className="visual-body">
      <div className="pipeline-row">
        {steps.map((s, idx) => (
          <React.Fragment key={s.num}>
            <button
              type="button"
              className={`pipeline-node ${active.num === s.num ? 'active' : ''}`}
              onClick={() => setActive(s)}
            >
              <strong>{s.num}. {s.name}</strong>
              <small>{s.sub}</small>
            </button>
            {idx < steps.length - 1 && <span className="pipeline-arrow">→</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="visual-callout">
        <strong>{active.name}</strong>
        <p>{active.desc}</p>
      </div>
    </div>
  );
}

function ColumbianExchangeVisual() {
  const [dir, setDir] = useState('newToOld');

  return (
    <div className="visual-body">
      <div className="visual-tabs">
        <button
          type="button"
          className={`visual-tab ${dir === 'newToOld' ? 'active' : ''}`}
          onClick={() => setDir('newToOld')}
        >
          Amerika → Avrasya & Afrika
        </button>
        <button
          type="button"
          className={`visual-tab ${dir === 'oldToNew' ? 'active' : ''}`}
          onClick={() => setDir('oldToNew')}
        >
          Avrasya & Afrika → Amerika
        </button>
      </div>
      <svg viewBox="0 0 460 130" className="visual-svg" role="img" aria-label="1492 Kolomb Takası yön diyagramı">
        <rect x="14" y="20" width="135" height="90" rx="10" fill={dir === 'newToOld' ? 'var(--accent-soft)' : 'var(--bg-card)'} stroke="var(--accent)" strokeWidth="1.8" />
        <text x="81" y="55" textAnchor="middle" className="svg-box-title">Yeni Dünya</text>
        <text x="81" y="73" textAnchor="middle" className="svg-box-sub">(Amerika Kıtaları)</text>

        <rect x="311" y="20" width="135" height="90" rx="10" fill={dir === 'oldToNew' ? 'var(--warm-soft)' : 'var(--bg-card)'} stroke="var(--warm-accent)" strokeWidth="1.8" />
        <text x="378" y="55" textAnchor="middle" className="svg-box-title">Eski Dünya</text>
        <text x="378" y="73" textAnchor="middle" className="svg-box-sub">(Avrasya & Afrika)</text>

        <line
          x1="158"
          y1="48"
          x2="300"
          y2="48"
          stroke={dir === 'newToOld' ? 'var(--accent)' : 'var(--border-strong)'}
          strokeWidth={dir === 'newToOld' ? 3 : 1.4}
        />
        <polygon points="303,48 294,43 294,53" fill={dir === 'newToOld' ? 'var(--accent)' : 'var(--border-strong)'} />
        <text x="230" y="38" textAnchor="middle" className="svg-mini-muted">Patates, mısır, domates, kakao</text>

        <line
          x1="302"
          y1="84"
          x2="160"
          y2="84"
          stroke={dir === 'oldToNew' ? 'var(--warm-accent)' : 'var(--border-strong)'}
          strokeWidth={dir === 'oldToNew' ? 3 : 1.4}
        />
        <polygon points="157,84 166,79 166,89" fill={dir === 'oldToNew' ? 'var(--warm-accent)' : 'var(--border-strong)'} />
        <text x="230" y="102" textAnchor="middle" className="svg-mini-muted">At, buğday, kahve, salgın hastalıklar</text>
      </svg>
      <div className="visual-callout">
        {dir === 'newToOld' ? (
          <>
            <strong>Yeni Dünya’dan Eski Dünya’ya (Beslenme & Nüfus Devrimi)</strong>
            <p>
              Patates, mısır, domates, biber ve kakao Avrupa, Osmanlı ve Asya mutfaklarını kökten değiştirdi; yüksek kalorili ürünler nüfus artışını hızlandırdı (Crosby, 1972).
            </p>
          </>
        ) : (
          <>
            <strong>Eski Dünya’dan Yeni Dünya’ya (Ekolojik & Demografik Kırılma)</strong>
            <p>
              At, sığır, buğday ve şeker kamışıyla birlikte çiçek ve kızamık gibi bulaşıcı hastalıklar taşındı; bağışıklığı olmayan Amerika yerli toplumları ağır bir demografik çöküş yaşadı.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function BraudelOceanVisual() {
  const layers = [
    {
      id: 'olay',
      title: '1. Yüzey: Olay Zamanı (Günler – Yıllar)',
      y: 12,
      h: 44,
      fill: 'rgba(95, 168, 189, 0.22)',
      desc: 'Okyanus yüzeyindeki köpükler gibidir: Savaşlar, antlaşmalar, hükümdar değişiklikleri. Gürültülüdür ama tek başına derin akıntıları açıklamaz.',
    },
    {
      id: 'konjonktur',
      title: '2. Orta Katman: Konjonktür (10 – 50 Yıl)',
      y: 62,
      h: 48,
      fill: 'rgba(43, 108, 176, 0.22)',
      desc: 'Ekonomik genişleme ve daralma dalgaları, nüfus hareketleri, fiyat eğilimleri ve kurumsal dönüşümler.',
    },
    {
      id: 'longue',
      title: '3. Dip Katman: Longue Durée / Uzun Süre (Yüzyıllar)',
      y: 116,
      h: 54,
      fill: 'rgba(31, 78, 95, 0.30)',
      desc: 'İklim, dağlar, deniz yolları, temel tarım biçimleri ve derin zihniyet kalıpları. Yüzyıllar içinde çok yavaş değişir ama her şeyi sınırlar (Braudel, 1949).',
    },
  ];
  const [active, setActive] = useState(layers[2]);

  return (
    <div className="visual-body visual-split">
      <svg viewBox="0 0 280 182" className="visual-svg compact" role="img" aria-label="Fernand Braudel üç zamanlı tarih katmanları">
        {layers.map((l) => {
          const isAct = active.id === l.id;
          return (
            <g key={l.id} onClick={() => setActive(l)} className="svg-clickable">
              <rect
                x="10"
                y={l.y}
                width="260"
                height={l.h}
                rx="8"
                fill={l.fill}
                stroke={isAct ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={isAct ? 2.4 : 1.2}
              />
              <text x="140" y={l.y + l.h / 2 + 4} textAnchor="middle" className="svg-box-title">
                {l.title.split(':')[1]}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="visual-callout">
        <strong>{active.title}</strong>
        <p>{active.desc}</p>
        <small className="visual-hint">Katmanlara tıklayarak Braudel’in üç tarihsel ölçeğini karşılaştırın.</small>
      </div>
    </div>
  );
}

function SupplyDemandVisual() {
  // shift ranges from -30 (talep düşüşü) to +30 (talep artışı)
  const [shift, setShift] = useState(0);
  // Chart coordinates: x in [50..230], y in [25..155]
  // Supply: y = 165 - 0.65 * (x - 40) -> at x=60, y=152; x=220, y=48
  // Base Demand: y = 35 + 0.65 * (x - 40) - shift
  // Equilibrium: 165 - 0.65(x-40) = 35 + 0.65(x-40) - shift => 1.3(x-40) = 130 + shift
  const eqX = 40 + (130 + shift) / 1.3;
  const eqY = 165 - 0.65 * (eqX - 40);
  const eqPrice = Math.round(100 + shift * 1.2);
  const eqQty = Math.round(50 + shift * 0.7);

  return (
    <div className="visual-body">
      <div className="slider-row">
        <label htmlFor="demand-shift-slider">
          <strong>Talep Düzeyi Değişimi:</strong>{' '}
          <span>
            {shift === 0
              ? 'Başlangıç Dengesi'
              : shift > 0
              ? `Talep Artışı (+${shift})`
              : `Talep Azalışı (${shift})`}
          </span>
        </label>
        <input
          id="demand-shift-slider"
          type="range"
          min="-30"
          max="30"
          step="5"
          value={shift}
          onChange={(e) => setShift(Number(e.target.value))}
        />
      </div>

      <div className="visual-split">
        <svg viewBox="0 0 265 185" className="visual-svg compact" role="img" aria-label="Arz ve talep dengesi grafiği">
          {/* Axes */}
          <line x1="42" y1="18" x2="42" y2="160" stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1="42" y1="160" x2="245" y2="160" stroke="var(--text-muted)" strokeWidth="1.5" />
          <text x="20" y="28" className="svg-mini-muted">Fiyat</text>
          <text x="220" y="176" className="svg-mini-muted">Miktar</text>

          {/* Supply Curve */}
          <line x1="60" y1="152" x2="220" y2="48" stroke="#2F855A" strokeWidth="2.4" />
          <text x="224" y="46" className="svg-mini-label" fill="#2F855A">Arz</text>

          {/* Original Demand (ghost when shifted) */}
          {shift !== 0 && (
            <line x1="60" y1="48" x2="220" y2="152" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 4" />
          )}

          {/* Active Demand Curve */}
          <line
            x1="60"
            y1={Math.max(18, 48 - shift)}
            x2="220"
            y2={Math.min(156, 152 - shift)}
            stroke="var(--warm-accent)"
            strokeWidth="2.4"
          />
          <text x="222" y={Math.min(156, 152 - shift)} className="svg-mini-label" fill="var(--warm-accent)">
            Talep
          </text>

          {/* Equilibrium guides */}
          <line x1="42" y1={eqY} x2={eqX} y2={eqY} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={eqX} y1={eqY} x2={eqX} y2="160" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx={eqX} cy={eqY} r="5.5" fill="var(--accent)" stroke="var(--bg-card)" strokeWidth="2" />
        </svg>

        <div className="visual-callout">
          <strong>Piyasa Dengesi (P* = {eqPrice} TL · Q* = {eqQty} birim)</strong>
          <p>
            {shift > 0
              ? 'Talep sağa kaydığında aynı fiyatta kıtlık oluşur; fiyatlar yükselerek hem üreticileri daha fazla üretmeye teşvik eder hem de yeni bir denge kurar.'
              : shift < 0
              ? 'Talep sola kaydığında piyasada arz fazlası oluşur; satıcılar stoklarını eritmek için fiyatları düşürür ve denge miktarı azalır.'
              : 'Sürgüyü sağa veya sola kaydırarak talep şoklarının denge fiyatını (P*) ve miktarını (Q*) nasıl değiştirdiğini gözlemleyin.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function PowerIcebergVisual() {
  const faces = [
    {
      id: 'f1',
      title: '1. Yüz · Açık Karar Alma (Su Üstü)',
      desc: 'Parlamentoda veya toplantıda oylanan, herkesin gözü önünde gerçekleşen kararlarda kimin dediği oluyor?',
    },
    {
      id: 'f2',
      title: '2. Yüz · Gündem Belirleme (Su Çizgisi)',
      desc: 'Hangi sorunların kamusal tartışmaya veya oylamaya hiç getirilmemesi sağlanıyor? (Görünmez kapı bekçiliği).',
    },
    {
      id: 'f3',
      title: '3. Yüz · Tercih Biçimlendirme (Derinlik)',
      desc: 'Eğitim, medya ve normlar yoluyla insanların kendi çıkarlarına aykırı bir düzeni bile “normal ve kaçınılmaz” görmesi (Lukes, 2005).',
    },
  ];
  const [active, setActive] = useState(faces[0]);

  return (
    <div className="visual-body visual-split">
      <svg viewBox="0 0 250 185" className="visual-svg compact" role="img" aria-label="Steven Lukes iktidarın üç yüzü buzdağı">
        {/* Waterline */}
        <line x1="12" y1="68" x2="238" y2="68" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="20" y="62" className="svg-mini-muted">Görünür</text>
        <text x="20" y="81" className="svg-mini-muted">Görünmez</text>

        {/* Face 1 tip */}
        <polygon
          points="125,18 96,66 154,66"
          fill={active.id === 'f1' ? 'var(--accent)' : 'var(--accent-soft)'}
          stroke="var(--accent)"
          strokeWidth="1.8"
          className="svg-clickable"
          onClick={() => setActive(faces[0])}
        />
        <text x="125" y="54" textAnchor="middle" className="svg-mini-label" fill={active.id === 'f1' ? '#fff' : 'var(--text-main)'}>1. Yüz</text>

        {/* Face 2 mid */}
        <polygon
          points="94,72 156,72 178,118 72,118"
          fill={active.id === 'f2' ? 'var(--accent)' : 'var(--accent-soft)'}
          stroke="var(--accent)"
          strokeWidth="1.8"
          className="svg-clickable"
          onClick={() => setActive(faces[1])}
        />
        <text x="125" y="100" textAnchor="middle" className="svg-mini-label" fill={active.id === 'f2' ? '#fff' : 'var(--text-main)'}>2. Yüz · Gündem</text>

        {/* Face 3 deep */}
        <polygon
          points="70,122 180,122 158,172 92,172"
          fill={active.id === 'f3' ? 'var(--accent)' : 'var(--accent-soft)'}
          stroke="var(--accent)"
          strokeWidth="1.8"
          className="svg-clickable"
          onClick={() => setActive(faces[2])}
        />
        <text x="125" y="152" textAnchor="middle" className="svg-mini-label" fill={active.id === 'f3' ? '#fff' : 'var(--text-main)'}>3. Yüz · İdeoloji</text>
      </svg>

      <div className="visual-callout">
        <strong>{active.title}</strong>
        <p>{active.desc}</p>
        <small className="visual-hint">Buzdağının üç katmanına tıklayarak iktidarın görünür ve görünmez boyutlarını inceleyin.</small>
      </div>
    </div>
  );
}

function BloomPyramidVisual() {
  const levels = [
    { id: 6, name: '6. Yaratma', example: 'Özgün bir disiplinlerarası araştırma veya politika önerisi tasarlamak (401).' },
    { id: 5, name: '5. Değerlendirme', example: 'Keynesyen ve Monetarist kriz çözümlerini kanıtlarla eleştirel biçimde yargılamak (301–401).' },
    { id: 4, name: '4. Analiz', example: 'Bir konut krizini ekonomik, sosyolojik ve tarihsel bileşenlerine ayırmak (301).' },
    { id: 3, name: '3. Uygulama', example: 'Fırsat maliyeti kavramını kendi kariyer/zaman kararlarına uygulamak (201).' },
    { id: 2, name: '2. Anlama', example: 'Sosyolojik imgelemi kendi cümlelerinle ve yeni bir örnekle açıklamak (101).' },
    { id: 1, name: '1. Hatırlama', example: '“Sosyal olgu” veya “anomi” kavramının temel tanımını tanımak (101).' },
  ];
  const [active, setActive] = useState(levels[4]);

  return (
    <div className="visual-body visual-split">
      <div className="bloom-stack">
        {levels.map((lvl, idx) => {
          const widthPct = 52 + idx * 9.5;
          const isAct = active.id === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              className={`bloom-tier ${isAct ? 'active' : ''}`}
              style={{ width: `${widthPct}%` }}
              onClick={() => setActive(lvl)}
            >
              {lvl.name}
            </button>
          );
        })}
      </div>
      <div className="visual-callout">
        <strong>{active.name} (Anderson & Krathwohl, 2001)</strong>
        <p>{active.example}</p>
        <small className="visual-hint">Basamaklara tıklayarak sosyal bilimlerde o düzeyin ne anlama geldiğini görün.</small>
      </div>
    </div>
  );
}

function CognitiveLoadVisual() {
  const [design, setDesign] = useState('calm');
  const bars =
    design === 'noisy'
      ? { intrinsic: 35, extraneous: 55, germane: 10, note: 'Gereksiz görsel gürültü ve açıklanmamış jargon çalışma belleğini doldurduğu için anlamlı öğrenmeye (şema kurmaya) yalnızca %10 alan kalır.' }
      : { intrinsic: 35, extraneous: 10, germane: 55, note: 'Sakin tasarım ve basitten karmaşığa yapı iskelesi konu dışı yükü azaltır; çalışma belleğinin büyük kısmı kalıcı şema kurmaya ayrılır (Sweller, 1988).' };

  return (
    <div className="visual-body">
      <div className="visual-tabs">
        <button
          type="button"
          className={`visual-tab ${design === 'calm' ? 'active' : ''}`}
          onClick={() => setDesign('calm')}
        >
          Sakin Akademi Tasarımı
        </button>
        <button
          type="button"
          className={`visual-tab ${design === 'noisy' ? 'active' : ''}`}
          onClick={() => setDesign('noisy')}
        >
          Dağınık / Aşırı Yüklü Sayfa
        </button>
      </div>
      <div className="clt-bar-wrap" aria-label="Çalışma belleği dağılımı">
        <div className="clt-seg intrinsic" style={{ width: `${bars.intrinsic}%` }}>
          İçsel %{bars.intrinsic}
        </div>
        <div className="clt-seg extraneous" style={{ width: `${bars.extraneous}%` }}>
          Konu Dışı %{bars.extraneous}
        </div>
        <div className="clt-seg germane" style={{ width: `${bars.germane}%` }}>
          Etkili Öğrenme %{bars.germane}
        </div>
      </div>
      <div className="visual-callout">
        <strong>Çalışma Belleği Kapasitesi (%100 Sınırlı)</strong>
        <p>{bars.note}</p>
      </div>
    </div>
  );
}

const VISUAL_REGISTRY = {
  'sosyal-bilimler-nedir': {
    title: 'Etkileşimli Şema: Bir Fincan Kahvenin 6 Disiplin Merceği',
    component: CoffeeLensesVisual,
  },
  'bilimsel-yontem-ve-arastirma': {
    title: 'Etkileşimli Şema: Geçerlilik–Güvenilirlik ve 3. Değişken',
    component: ValidityReliabilityVisual,
  },
  'sosyoloji-101': {
    title: 'Etkileşimli Şema: Sosyolojik İmgelem Halkaları',
    component: SociologicalImaginationVisual,
  },
  'toplumsal-normlar-ve-tabakalasma': {
    title: 'Etkileşimli Şema: Bourdieu’nün Üçlü Sermaye Üçgeni',
    component: CapitalsTriangleVisual,
  },
  'psikoloji-101': {
    title: 'Etkileşimli Şema: Bellek Bilgi İşleme Akışı',
    component: MemorySystemsVisual,
  },
  'sosyal-psikoloji': {
    title: 'Etkileşimli Mini Deneyim: Solomon Asch Çizgi Deneyi',
    component: AschExperimentVisual,
  },
  'akrabalik-rituel-ve-ekonomi': {
    title: 'Etkileşimli Şema: Geçiş Ritüellerinin 3 Aşaması',
    component: RitualStagesVisual,
  },
  'donemlendirme-ve-modern-dunya': {
    title: 'Etkileşimli Şema: 1492 Kolomb Takası Akış Haritası',
    component: ColumbianExchangeVisual,
  },
  'tarihyazimi-ve-annales': {
    title: 'Etkileşimli Şema: Braudel’in 3 Katmanlı Okyanus Zamanı',
    component: BraudelOceanVisual,
  },
  'ekonomi-101': {
    title: 'Etkileşimli Grafik: Canlı Arz–Talep Dengesi Simülatörü',
    component: SupplyDemandVisual,
  },
  'siyaset-bilimi-101': {
    title: 'Etkileşimli Şema: Steven Lukes’un İktidar Buzdağı',
    component: PowerIcebergVisual,
  },
  'egitim-bilimleri-101': {
    title: 'Etkileşimli Şema: Yenilenmiş Bloom Taksonomisi Piramidi',
    component: BloomPyramidVisual,
  },
  'egitim-psikolojisi-ve-olcme': {
    title: 'Etkileşimli Şema: Bilişsel Yük ve Çalışma Belleği',
    component: CognitiveLoadVisual,
  },
};

export default function LessonVisual({ articleId }) {
  const entry = VISUAL_REGISTRY[articleId];
  if (!entry) return null;
  const VisualComponent = entry.component;

  return (
    <figure className="lesson-visual-card" id="kavram-semasi">
      <figcaption className="lesson-visual-head">
        <Sparkles size={15} />
        <span>{entry.title}</span>
      </figcaption>
      <VisualComponent />
    </figure>
  );
}

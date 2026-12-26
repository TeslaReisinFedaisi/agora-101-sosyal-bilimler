export default {
  id: 'makroekonomi-201',
  courseCode: 'EKO-201',
  discipline: 'ekonomi',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Makroekonomi: Enflasyon, İşsizlik, Para ve Maliye Politikası',
  subtitle: 'Bir ülke ekonomisi nasıl ölçülür, krizler neden doğar ve merkez bankaları ekonomiyi nasıl yönetir?',
  summary:
    'Tekil piyasalardan ulusal ekonominin bütününe çıkıyoruz: GSYİH ve büyüme, enflasyonun nedenleri, işsizlik türleri, merkez bankası faiz kararları ve devlet bütçesinin makroekonomik etkileri.',
  prerequisites: ['ekonomi-101'],
  relatedArticles: ['iktisadi-dusunce-tarihi', 'siyaset-bilimi-101', 'toplumsal-normlar-ve-tabakalasma'],
  tags: ['makroekonomi', 'enflasyon', 'işsizlik', 'para politikası', 'maliye politikası', '201'],
  learningOutcomes: [
    'Nominal ve reel GSYİH arasındaki farkı ve iş çevrimlerini (genişleme/resesyon) açıklayabilmek',
    'Talep enflasyonu ile maliyet enflasyonunu ayırt edip enflasyonun satın alma gücüne etkisini yorumlayabilmek',
    'Merkez bankalarının para politikası ile hükümetlerin maliye politikası arasındaki araç ve rol farkını karşılaştırabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Ulusal Ekonominin Göstergeleri: GSYİH ve İş Çevrimleri',
      body: `Mikroekonomi tek bir fırıncıyı veya kahve piyasasını incelerken, **makroekonomi** milyonlarca aktörün etkileşiminden doğan ülke ekonomisinin genel sağlığına bakar [@openstax-econ-3e|Bölüm 19] [@mankiw-2021].

Ekonominin toplam üretim hacmi **GSYİH (Gayrisafi Yurtiçi Hasıla)** ile ölçülür. Ancak burada kritik bir ayrım vardır:
- **Nominal GSYİH:** Güncel etiket fiyatlarıyla hesaplanır. Üretim hiç artmasa bile fiyatlar iki katına çıktığında nominal GSYİH iki kat büyümüş gibi görünür!
- **Reel GSYİH:** Fiyat artışlarından (enflasyondan) arındırılarak *gerçek üretim artışını* gösterir.

Ekonomiler düz bir çizgide büyümez; **iş çevrimleri (business cycles)** yaşar: *Genişleme → Zirve → Daralma (Resesyon) → Dip → Toparlanma*. Makroekonomik politikanın temel amacı bu sert dalgalanmaları yumuşatarak istikrarlı büyüme ve yüksek istihdam sağlamaktır [@core-econ-2].`,
      keyPoints: [
        'Gerçek ekonomik büyüme nominal değil, enflasyondan arındırılmış reel GSYİH ile ölçülür.',
        'Resesyon, ekonomik faaliyetin ve üretimin genel ölçekte daraldığı dönemdir.',
      ],
    },
    {
      level: 201,
      title: 'Enflasyon ve İşsizlik: Makroekonominin İki Büyük Sınavı',
      body: `Halkın gündelik yaşamını en doğrudan etkileyen iki makroekonomik olgu **[[enflasyon|enflasyon]]** ve **işsizliktir** [@openstax-econ-3e|Bölüm 21–22].

- **Enflasyon Neden Oluşur?**
  1. *Talep enflasyonu:* Toplam harcama ve kredi talebi, ekonominin mal üretme kapasitesini aştığında (“az malın peşinde çok para koştuğunda”) fiyatlar yükselir.
  2. *Maliyet enflasyonu:* Enerji, hammadde, döviz kuru veya tedarik zinciri maliyetleri sıçradığında üreticiler artan maliyetleri fiyatlara yansıtır.
  3. *Beklenti enflasyonu:* İnsanlar gelecek yıl fiyatların %50 artacağına inanırsa kira, ücret ve etiketleri şimdiden buna göre belirler ve enflasyon kendi kendini besler [@friedman-1968].
- **İşsizliğin Üç Türü:**
  1. *Arızi (Friksiyonel) işsizlik:* Mezun olup iş arama veya daha iyi bir işe geçme arasındaki doğal kısa süre.
  2. *Yapısal işsizlik:* Teknolojik dönüşüm veya sektör değişimi nedeniyle çalışanların becerileri ile piyasanın talebinin uyuşmaması.
  3. *Konjonktürel (Döngüsel) işsizlik:* Ekonomik durgunluk ve talep yetersizliği dönemlerinde şirketlerin işçi çıkarmasıyla doğan işsizlik [@mankiw-2021].`,
      keyPoints: [
        'Yüksek ve öngörülemez enflasyon fiyat sinyallerini bozar, tasarrufları eritir ve özellikle sabit gelirli kesimleri vurur.',
        'Ekonomik politikalar işsizliğin türüne göre değişir: Yapısal işsizliğe eğitim/beceri, konjonktürel işsizliğe talep politikası gerekir.',
      ],
    },
    {
      level: 301,
      title: 'İki Temel Yönetim Aracı: Para Politikası ve Maliye Politikası',
      body: `Bir ekonomi durgunluğa girdiğinde veya enflasyon kontrolden çıktığında iki ayrı kurum devreye girer [@openstax-econ-3e|Bölüm 28–30] [@core-econ-2]:

1. **[[para-politikasi|Para Politikası]] (Merkez Bankası):** Merkez bankası **politika faizi** ve para arzı üzerinden ekonomiyi yönlendirir.
   - *Sıkılaştırıcı para politikası (Faiz artırımı):* Enflasyon yükseldiğinde borçlanmayı pahalılaştırır, harcamayı soğutur ve fiyat artışlarını yavaşlatır.
   - *Genişletici para politikası (Faiz indirimi):* Durgunlukta krediyi ucuzlatarak yatırım ve tüketimi canlandırır.
2. **[[maliye-politikasi|Maliye Politikası]] (Hükümet / Parlamento):** Kamu harcamaları ve vergiler aracılığıyla uygulanır.
   - Durgunlukta devlet altyapı yatırımlarını artırıp vergileri düşürerek toplam talebi destekleyebilir (*Keynesyen genişleme* [@keynes-1936]).
   - Aşırı ısınmış ve yüksek enflasyonlu bir ekonomide ise kamu açığını kısarak talebi dengelemeye çalışır.`,
      keyPoints: [
        'Para politikası merkez bankasının (faiz ve para arzı), maliye politikası ise hükümetin (vergi ve kamu harcamaları) sorumluluğundadır.',
        'Bu iki politikanın çelişmesi (ör. merkez bankası faiz artırırken bütçenin aşırı genişlemesi) enflasyonla mücadeleyi zorlaştırır.',
      ],
    },
    {
      level: 401,
      title: 'Açık Ekonomi: Döviz Kuru, Ödemeler Dengesi ve Güvenilirlik',
      body: `Hiçbir modern ülke dış dünyadan kopuk değildir. Bir ülkenin dış ticareti (ihracat–ithalat dengesi) ve uluslararası sermaye akımları **döviz kuru** üzerinde doğrudan etki yaratır [@openstax-econ-3e|Bölüm 29].

Özellikle ithal enerji ve ara malına bağımlı gelişmekte olan ekonomilerde döviz kurundaki ani yükselişler hızla iç fiyatlara yansır (**kur geçişkenliği**). Bu yüzden çağdaş makroekonomide **merkez bankası bağımsızlığı ve kurumsal güvenilirlik (credibility)** hayati görülür: Piyasalar ve yurttaşlar merkez bankasının siyasi baskılardan bağımsız biçimde fiyat istikrarını koruyacağına inandığında, enflasyon beklentileri çok daha düşük maliyetle çıpalanır [@core-econ-2] [@friedman-1968].`,
      keyPoints: [
        'Açık ekonomilerde döviz kuru, faiz ve enflasyon beklentileri birbirine sıkı biçimde bağlıdır.',
        'Kurumsal güvenilirlik, makroekonomik istikrarın en ucuz ama en değerli sermayesidir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Maaşım %40 Arttı Ama Neden Daha Fakir Hissediyorum?”',
    content:
      'Geçen yıl maaşınız 20.000 TL iken bu yıl 28.000 TL olduysa **nominal** geliriniz %40 artmıştır. Ancak aynı yılda temel harcama sepetinizdeki fiyatlar (enflasyon) %50 arttıysa, **reel** satın alma gücünüz aslında düşmüştür! Makroekonomi, etiketlerdeki büyük sayılara (para yanılsaması / money illusion) değil, her zaman enflasyondan arındırılmış *reel* değere bakmayı öğretir.',
  },
  comparisons: [
    {
      leftTitle: 'Para Politikası',
      rightTitle: 'Maliye Politikası',
      rows: [
        { criterion: 'Yürütücü Kurum', left: 'Merkez Bankası', right: 'Hükümet ve Parlamento (Hazine / Maliye)' },
        { criterion: 'Ana Araçlar', left: 'Politika faizi, para arzı, zorunlu karşılıklar', right: 'Vergi oranları, kamu harcamaları, transferler' },
        { criterion: 'Tepki Hızı', left: 'Hızlı karar alınabilir; etkisi ekonomiye birkaç çeyrekte yayılır', right: 'Yasal bütçe süreci gerektirir; hedefli kesimlere doğrudan ulaşabilir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Fiyatlar genel düzeyinin %50 arttığı bir yılda bir ülkenin nominal GSYİH’si %50 büyümüşse, reel üretim düzeyi hakkında ne söylenebilir?',
      options: [
        'Ülke %50 daha fazla mal ve hizmet üretmiştir',
        'Reel üretim neredeyse değişmemiştir; artış yalnızca fiyat yükselişinden kaynaklanmıştır',
        'İşsizlik sıfıra inmiştir',
        'Deflasyon yaşanmıştır',
      ],
      correctIndex: 1,
      explanation:
        'Nominal GSYİH fiyat artışlarını da içerir; fiyatların %50 arttığı bir ortamda %50 nominal büyüme, reel üretimde sıfıra yakın değişim anlamına gelir.',
    },
    {
      question: 'Yüksek enflasyonla mücadele etmek isteyen bir merkez bankasının klasik sıkılaştırıcı para politikası adımı nedir?',
      options: [
        'Politika faizini artırarak kredi ve harcama talebini soğutmak',
        'Karşılıksız para basımını hızlandırmak',
        'Vergi oranlarını doğrudan parlamento yerine değiştirmek',
        'İhracatı yasaklamak',
      ],
      correctIndex: 0,
      explanation:
        'Politika faizini yükseltmek borçlanma maliyetini artırıp tasarrufu özendirerek aşırı talep baskısını ve enflasyon beklentilerini düşürmeyi amaçlar.',
    },
  ],
  citations: [
    {
      refId: 'openstax-econ-3e',
      usedFor: 'GSYİH, iş çevrimleri, enflasyon, işsizlik türleri, para ve maliye politikası için açık erişimli 201 kaynağı (Bölüm 1–4).',
    },
    {
      refId: 'core-econ-2',
      usedFor: 'Modern makroekonomi çerçevesi, enflasyon beklentileri ve merkez bankası güvenilirliği (Bölüm 1, 3 & 4).',
    },
    {
      refId: 'mankiw-2021',
      usedFor: 'Nominal–reel ayrımı, işsizlik sınıflandırması ve para yanılsaması örneği (Bölüm 1–2 & Günlük Hayat).',
    },
    {
      refId: 'keynes-1936',
      usedFor: 'Durgunluk dönemlerinde genişletici maliye politikasının kuramsal temeli (Bölüm 3).',
    },
    {
      refId: 'friedman-1968',
      usedFor: 'Enflasyon beklentilerinin para politikası ve fiyat dinamikleri üzerindeki etkisi (Bölüm 2 & 4).',
    },
  ],
  textbooks: [
    {
      author: 'Steven A. Greenlaw, David Shapiro & Daniel MacDonald',
      title: 'Principles of Economics 3e (OpenStax — Bölüm 19–30)',
      level: '101–201',
      note: 'Makroekonomi göstergeleri, para ve maliye politikası için ücretsiz üniversite kaynağı.',
    },
    {
      author: 'The CORE Econ Team',
      title: 'The Economy 2.0: Macroeconomics',
      level: '201',
      note: 'Güncel krizler, enflasyon ve merkez bankacılığı üzerine açık erişimli modern ders kitabı.',
    },
  ],
};

export default {
  id: 'ideolojiler-ve-kurumlar',
  courseCode: 'SİY-201',
  discipline: 'siyaset',
  level: 201,
  order: 1,
  readMinutes: 9,
  title: 'Siyasal İdeolojiler, Seçim Sistemleri ve Karşılaştırmalı Kurumlar',
  subtitle: 'Liberalizm, muhafazakârlık ve sosyalizmden parlamenter–başkanlık sistemlerine',
  summary:
    'Siyasal partiler hangi fikir geleneklerine dayanır ve seçim kuralları bir ülkenin siyasetini nasıl baştan aşağı değiştirir? İdeolojileri, hükümet sistemlerini ve Duverger Yasası’nı karşılaştırmalı olarak öğrenin.',
  prerequisites: ['siyaset-bilimi-101'],
  relatedArticles: ['siyaset-felsefesi-ve-ui', 'ekonomi-101', 'donemlendirme-ve-modern-dunya'],
  tags: ['ideolojiler', 'seçim sistemleri', 'duverger yasası', 'parlamenter sistem', 'başkanlık', '201'],
  learningOutcomes: [
    'Liberalizm, muhafazakârlık, sosyalizm ve milliyetçilik gibi ana siyasal ideolojilerin temel önceliklerini ayırt edebilmek',
    'Parlamenter sistem, başkanlık sistemi ve yarı-başkanlık sisteminin güç dengesi farklarını açıklayabilmek',
    'Çoğunlukçu ve nispi temsil seçim sistemlerinin parti sayısına etkisini (Duverger Yasası) analiz edebilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Siyasal İdeolojiler: Dünyaya Bakış Haritaları',
      body: `Gündelik dilde “ideoloji” bazen hakaret gibi kullanılır; oysa siyaset biliminde **ideoloji**, mevcut toplumsal düzeni yorumlayan, arzu edilen “iyi toplum” vizyonunu çizen ve buna ulaşmak için siyasal eylem programı sunan tutarlı fikirler bütünüdür [@heywood-2019|Bölüm 2] [@openstax-polisci-2022|Bölüm 3].

Modern siyaseti biçimlendiren başlıca klasik ve çağdaş ideolojiler:
- **Liberalizm:** Bireysel özgürlük, hukukun üstünlüğü, hoşgörü, sınırlı anayasal devlet ve hak eşitliği (*klasik liberalizm* küçük devleti, *sosyal liberalizm* fırsat eşitliği için refah politikalarını öne çıkarır) [@sep-locke-political].
- **Muhafazakârlık:** Toplumsal istikrar, tarihsel kurumların ve geleneklerin birikimi, ani devrimci kopuşlara karşı temkinli/tedrici değişim.
- **Sosyalizm & Sosyal Demokrasi:** Toplumsal dayanışma, ekonomik eşitsizliğin azaltılması, kamusal refah ve çalışma hakları (*sosyal demokrasi* bunu demokratik seçimler ve karma ekonomi çerçevesinde savunur).
- **Milliyetçilik, Feminizm ve Ekolojizm:** Ulusal egemenlik, toplumsal cinsiyet eşitliği ve ekolojik sürdürülebilirlik eksenlerinde siyaseti yeniden tanımlayan güçlü çağdaş akımlar [@heywood-2019].`,
      keyPoints: [
        'İdeolojiler özgürlük, eşitlik, düzen ve kimlik değerlerine verdikleri önceliğe göre ayrışır.',
        'Tek boyutlu “sağ–sol” çizgisi yararlı bir başlangıçtır ama modern siyaseti anlamak için ekonomik ve kültürel eksenleri birlikte görmek gerekir.',
      ],
    },
    {
      level: 201,
      title: 'Hükümet Sistemleri: Parlamenter, Başkanlık ve Yarı-Başkanlık',
      body: `Demokratik anayasalar yasama ile yürütme arasındaki ilişkiyi üç ana biçimde kurar [@openstax-polisci-2022|Bölüm 10] [@heywood-2019]:

1. **Parlamenter Sistem (Örn. Almanya, Birleşik Krallık, Japonya):** Halk parlamentoyu seçer; hükümet (başbakan ve bakanlar kurulu) parlamento içinden çıkar ve meclisin **güvenoyuna** dayanır. Yasama ve yürütme işbirliği halindedir; başbakan güvenoyunu kaybederse değişebilir.
2. **Başkanlık Sistemi (Örn. ABD, Brezilya):** Halk yasamayı (kongre) ve yürütmenin başını (başkan) **ayrı seçimlerle** ve sabit görev süreleriyle seçer. İki erk birbirini kolayca görevden alamaz; bu da sert bir [[kuvvetler-ayriligi|kuvvetler ayrılığı]] ve yüksek denge-denetleme gerektirir.
3. **Yarı-Başkanlık Sistemi (Örn. Fransa):** Doğrudan halkın seçtiği bir cumhurbaşkanı ile parlamentoya karşı sorumlu bir başbakan yürütmeyi paylaşır.`,
      keyPoints: [
        'Parlamenter sistem esneklik ve koalisyon kültürü, başkanlık sistemi ise doğrudan halk yetkisi ve katı erkler ayrılığı üzerine kuruludur.',
      ],
    },
    {
      level: 301,
      title: 'Seçim Sistemleri ve Duverger Yasası',
      body: `Aynı oy oranları, farklı seçim kurallarıyla tamamen farklı parlamentolar üretebilir! Karşılaştırmalı siyaset iki ana seçim ailesini inceler [@openstax-polisci-2022|Bölüm 7]:

- **Dar Bölge Çoğunluk Sistemi (First-Past-the-Post — Örn. ABD, Birleşik Krallık):** Her bölgeden en çok oyu alan tek aday kazanır. İstikrarlı tek parti hükümetleri üretir ama küçük partilerin oyları meclise yansımaz.
- **Nispi Temsil Sistemi (Örn. Hollanda, İsveç, Türkiye):** Partiler aldıkları oy oranına yakın oranda sandalye kazanır (genellikle seçim barajıyla dengelenir). Temsil adaleti yüksektir, çoğunlukla koalisyon hükümetleri doğar.

Fransız siyaset bilimci **Maurice Duverger**, bu kurumsal etkiyi ünlü **[[duverger-yasasi|Duverger Yasası]]** ile formüle etti [@duverger-1954]: Tek turlu dar bölge çoğunluk sistemleri hem mekanik etki (küçük partilerin koltuk kazanamaması) hem psikolojik etki (seçmenin “oyum boşa gitmesin” diyerek büyük partilere yönelmesi) nedeniyle **iki partili sisteme**; nispi temsil sistemleri ise **çok partili sisteme** yol açma eğilimindedir.`,
      keyPoints: [
        'Seçim sistemleri yalnızca oyları sayan tarafsız hesap makineleri değildir; parti sayısını ve seçmen stratejisini doğrudan şekillendirir.',
      ],
    },
    {
      level: 401,
      title: 'Lijphart’ın İki Demokrasi Modeli: Çoğunlukçu vs. Oydaşmacı',
      body: `Siyaset bilimci **Arend Lijphart**, 36 demokrasiyi uzun yıllar karşılaştırarak kurumların toplumsal sonuçlarını iki modelde topladı [@lijphart-2012]:

- **Çoğunlukçu (Westminster) Model:** Tek parti hükümeti, dar bölge seçim sistemi, iki partili yarış ve merkezi yönetim. Hızlı karar alır ama kazanan her şeyi alır mantığı toplumsal bölünmeleri keskinleştirebilir.
- **Oydaşmacı (Consensus) Model:** Nispi temsil, çok partili koalisyonlar, güçlü yargı denetimi, bağımsız merkez bankası ve geniş azınlık hakları. Karar almak daha yavaştır ama Lijphart’ın bulgularına göre daha yüksek temsil adaleti, daha geniş sosyal politika ve daha yüksek demokratik memnuniyet üretme eğilimindedir.`,
      keyPoints: [
        'Çok kültürlü ve bölünmüş toplumlarda oydaşmacı kurumlar, farklı kesimlerin sisteme bağlılığını güçlendirir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Stratejik Oy” Neden Ortaya Çıkar?',
    content:
      'Seçimde gönlünüzdeki üçüncü parti %6 civarında görünüyorsa ve yüksek bir seçim barajı ya da dar bölge kuralı varsa, pek çok seçmen “oyum boşa gitmesin, en azından istemediğim aday kazanmasın” diyerek ikinci tercihine oy verir. Duverger’nin “psikolojik etki” dediği bu davranış, anayasal ve seçim kurallarının vatandaşın kararını sandık başında nasıl yönlendirdiğini gösterir.',
  },
  comparisons: [
    {
      leftTitle: 'Parlamenter Sistem',
      rightTitle: 'Başkanlık Sistemi',
      rows: [
        { criterion: 'Yürütmenin Kaynağı', left: 'Parlamento içinden güvenoyuyla çıkar', right: 'Halk tarafından yasamadan ayrı seçilir' },
        { criterion: 'Erkler İlişkisi', left: 'Yasama ve yürütme uyumlu/iç içe', right: 'Yasama ve yürütme katı biçimde ayrılmış' },
        { criterion: 'Kriz / Kilitlenme', left: 'Güvenoyu kaybında hükümet değişebilir', right: 'Sabit görev süresi istikrar sağlar ama yasama–başkan kilitlenmesi yaşanabilir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Maurice Duverger’nin “Duverger Yasası”na göre tek turlu dar bölge çoğunluk seçim sistemi nasıl bir parti yapısını teşvik eder?',
      options: ['İki partili sistem', 'Tek partili diktatörlük', 'On partili koalisyon', 'Partisiz sistem'],
      correctIndex: 0,
      explanation:
        'Duverger (1954), tek turlu dar bölge çoğunluk sistemlerinin mekanik ve psikolojik etkilerle iki büyük partinin egemenliğini pekiştirdiğini göstermiştir.',
    },
    {
      question: 'Arend Lijphart’ın “oydaşmacı demokrasi” modelinin temel ayırt edici özelliği nedir?',
      options: [
        'Kazananın tüm iktidarı tek başına alması',
        'Nispi temsil, koalisyonlar ve kurumsal denge araçlarıyla iktidarın olabildiğince geniş kesimlerle paylaşılması',
        'Seçimlerin kaldırılması',
        'Yargı bağımsızlığının sınırlandırılması',
      ],
      correctIndex: 1,
      explanation:
        'Lijphart (2012), oydaşmacı demokrasilerin çoğunluğun mutlak egemenliği yerine güç paylaşımını ve kapsayıcı temsili kurumsallaştırdığını ortaya koymuştur.',
    },
  ],
  citations: [
    {
      refId: 'openstax-polisci-2022',
      usedFor: 'Siyasal ideolojiler, seçim sistemleri ve hükümet sistemleri için açık erişimli 201 kaynağı (Bölüm 1–3).',
    },
    {
      refId: 'heywood-2019',
      usedFor: 'İdeolojilerin sınıflandırması ve karşılaştırmalı yürütme–yasama modelleri (Bölüm 1–2).',
    },
    {
      refId: 'sep-locke-political',
      usedFor: 'Anayasal liberalizmin hak ve sınırlı devlet temelleri (Bölüm 1).',
    },
    {
      refId: 'duverger-1954',
      usedFor: 'Duverger Yasası: seçim kurallarının parti sistemine mekanik ve psikolojik etkisi (Bölüm 3 & Günlük Hayat).',
    },
    {
      refId: 'lijphart-2012',
      usedFor: '36 ülkede çoğunlukçu vs. oydaşmacı demokrasi karşılaştırması (Bölüm 4 & Quiz).',
    },
  ],
  textbooks: [
    {
      author: 'Mark Carl Rom, Masaki Hidaka & Rachel Bzostek Walker',
      title: 'Introduction to Political Science (OpenStax — Bölüm 3, 7, 10)',
      level: '101–201',
      note: 'İdeolojiler, seçimler ve karşılaştırmalı kurumlar için ücretsiz üniversite kaynağı.',
    },
    {
      author: 'Arend Lijphart',
      title: 'Demokrasi Motifleri (Patterns of Democracy)',
      level: '201–301',
      note: 'Karşılaştırmalı siyasetin en etkili ampirik kurum analizlerinden biri.',
    },
  ],
};

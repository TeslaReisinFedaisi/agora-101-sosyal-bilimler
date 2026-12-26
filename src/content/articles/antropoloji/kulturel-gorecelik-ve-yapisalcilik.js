export default {
  id: 'kulturel-gorecelik-ve-yapisalcilik',
  courseCode: 'ANT-301',
  discipline: 'antropoloji',
  level: 301,
  order: 1,
  readMinutes: 8,
  title: 'Kültürel Görecelik, Yapısalcılık ve Sembolik Antropoloji',
  subtitle: 'Etnosantrizmi aşmak, gizli kültürel yapıları ve anlam katmanlarını çözümlemek',
  summary:
    'Kültürleri yargılamadan anlamak ne demektir, bunun ahlaki sınırı nerededir? Franz Boas’tan Claude Lévi-Strauss’a ve Clifford Geertz’e antropolojik kuramın doruk noktalarını keşfedin.',
  prerequisites: ['antropoloji-101', 'akrabalik-rituel-ve-ekonomi'],
  relatedArticles: ['sosyoloji-kuramlari', 'bilimsel-yontem-ve-arastirma', 'disiplinlerarasi-sentez'],
  tags: ['kültürel görecelik', 'etnosantrizm', 'yapısalcılık', 'geertz', '301'],
  learningOutcomes: [
    'Etnosantrizm ile metodolojik kültürel görecelik arasındaki farkı net biçimde açıklayabilmek',
    'Metodolojik kültürel görecelik ile mutlak ahlaki görecelik arasındaki sınırı tartışabilmek',
    'Lévi-Strauss’un yapısalcılığı ile Geertz’in yorumlayıcı (yoğun betimleme) yaklaşımını karşılaştırabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Kendi Gözlüğümüzü Fark Etmek',
      body: `Başka bir ülkeye gittiğimizde veya alışık olmadığımız bir gelenekle karşılaştığımızda ilk tepkimiz çoğu zaman “Ne kadar tuhaf!” veya “Bizimki daha mantıklı” demektir. Bu doğal ama yanıltıcı eğilime [[etnosantrizm|etnosantrizm (etnik merkezcilik)]] denir.

Etnosantrizm bir bilim insanı için ciddi bir engeldir; çünkü kendi kültürünüzü evrensel cetvel kabul ederseniz başka toplumların nasıl işlediğini asla doğru anlayamazsınız. İşte [[kulturel-gorecelik|kültürel görecelik]], bu önyargıyı askıya alıp her uygulamayı kendi toplumsal ve tarihsel bağlamı içinde inceleme ilkesidir.`,
      keyPoints: [
        'Etnosantrizm başka kültürleri kendi ölçütlerimizle yargılamaktır.',
        'Kültürel görecelik, anlamadan yargılamayı erteleyen bilimsel bir araştırma tutumudur.',
      ],
    },
    {
      level: 201,
      title: 'Franz Boas ve Evrimci Hiyerarşilerin Çöküşü',
      body: `19. yüzyılda bazı ilk antropologlar (E.B. Tylor, L.H. Morgan) tüm insan toplumlarını “yabanıllık → barbarlık → uygarlık” şeklinde tek bir merdivene dizmiş ve Batı Avrupa’yı en üst basamağa yerleştirmişti.

Modern Amerikan antropolojisinin kurucusu **Franz Boas** bu şemayı saha verileriyle çürüttü [@boas-1911] [@openstax-anthro-2022|Bölüm 3]. Boas’a göre “ilkel zihin” diye bir şey yoktur; her kültür kendi coğrafyasının, tarihinin ve komşu topluluklarla etkileşiminin özgün bir ürünüdür (**tarihsel tikellik**). Ayrıca Boas, kafatası ölçümleri ve göçmen çocukları üzerindeki araştırmalarıyla biyolojik ırk determinizmini bilimsel olarak çürüten ilk isimlerden biri oldu.`,
      keyPoints: [
        'Toplumlar tek bir evrim çizgisinde “geri” veya “ileri” diye sıralanamaz; her biri kendi özgün tarihine sahiptir.',
      ],
    },
    {
      level: 301,
      title: 'İki Büyük Kuram: Yapısalcılık ve Yoğun Betimleme',
      body: `20. yüzyılın ikinci yarısında kültürü çözmek için iki görkemli kuram yarıştı:

1. **Yapısalcı Antropoloji (Claude Lévi-Strauss):** Dilbilimden esinlenen Lévi-Strauss, dünya üzerindeki binlerce farklı mitin, akrabalık kuralının ve mutfak alışkanlığının altında insan zihninin ortak ve evrensel **ikili karşıtlık** yapılarının yattığını savundu (*çiğ/pişmiş, doğa/kültür, kutsal/dünyevi*) [@levi-strauss-1963]. Yüzeydeki çeşitlilik sınırsız görünse de derindeki zihinsel dilbilgisi ortaktır.
2. **Yorumlayıcı Antropoloji (Clifford Geertz):** Geertz’e göre kültür bir matematik denklemi değil, okunması gereken bir **metin** gibidir [@geertz-1973|Bölüm 1]. Ünlü [[yogun-betimleme|yoğun betimleme (thick description)]] örneğinde iki çocuğun sağ göz kapağını hızla kapatmasını karşılaştırır: Kamera kaydına göre iki hareket fiziksel olarak aynıdır (*ince betimleme*). Oysa biri istemsiz bir tik, diğeri ise arkadaşına gizli bir şaka yapan bir **göz kırpma**dır! Antropoloğun işi, bu sembolik anlam katmanlarını çözmektir.`,
      keyPoints: [
        'Lévi-Strauss yüzeydeki çeşitliliğin altında evrensel zihinsel yapılar arar.',
        'Geertz, tek tek kültürlerin sembolik anlam dünyalarını yoğun betimleme ile yorumlar.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Kültürel Göreceliğin Ahlaki Sınırı Nedir?',
      body: `Kültürel görecelik sıkça yanlış anlaşılır: *“Her şey kendi kültüründe anlamlıysa, o zaman insan hakları ihlalleri, kölelik veya kadına yönelik şiddet de ‘kültürdür’ deyip hoş mu görülmelidir?”*

Çağdaş antropoloji ve felsefe burada hayati bir ayrım yapar [@sep-relativism]:
- **Metodolojik Görecelik (Gerekli):** Bir olguyu bilimsel olarak anlamak için önce önyargısız biçimde neden ve nasıl işlediğini çözmelisiniz.
- **Ahlaki Görecelik (Sorunlu):** “Her gelenek ahlaken eşittir ve eleştirilemez” demek değildir! Ayrıca hiçbir kültür tek sesli ve homojen değildir; bir toplum içinde haksızlığa uğrayan insanlar zaten o geleneğe içeriden itiraz ederler. Bu nedenle evrensel insan hakları ile yerel kültürel anlamlar arasındaki gerilim, 401 düzeyinde siyaset felsefesi ve antropolojinin en canlı tartışma alanıdır.`,
      keyPoints: [
        'Anlamak, onaylamak demek değildir: Metodolojik görecelik ahlaki kayıtsızlık anlamına gelmez.',
        'Kültürler sabit ve tek sesli bloklar değil, içinde farklı grupların tartıştığı dinamik alanlardır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Göz Kırpmayı Anlamak',
    content:
      'Geertz’in örneğini bugüne taşıyalım: Mesajlaşmada tek bir “👍” emojisi dışarıdan bakınca sadece bir başparmak simgesidir (ince betimleme). Ama babanız gönderdiğinde “Tamam, anlaştık” anlamına gelirken, tartışma ortasında genç bir arkadaşınız gönderdiğinde soğuk bir alay veya kırgınlık işareti olabilir (yoğun betimleme). Anlam her zaman bağlamdadır.',
  },
  comparisons: [
    {
      leftTitle: 'Yapısalcılık (Lévi-Strauss)',
      rightTitle: 'Yorumlayıcı Antropoloji (Geertz)',
      rows: [
        { criterion: 'Kültür Metaforu', left: 'Gizli kuralları olan bir dilbilgisi / şifre', right: 'Yorumlanması gereken katmanlı bir metin' },
        { criterion: 'Hedef', left: 'İnsan zihninin evrensel ikili yapılarını bulmak', right: 'Yerel ve özgül anlam ağlarını yoğun betimlemek' },
        { criterion: 'Bilim Anlayışı', left: 'Model ve yapı arayan evrenselci bilim', right: 'Anlam arayan yorumsamacı (hermenötik) bilim' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Clifford Geertz’in “yoğun betimleme” kavramı neyi vurgular?',
      options: [
        'Araştırma raporunun en az 500 sayfa olmasını',
        'Bir davranışın yalnızca fiziksel görünümünü değil, içinde taşıdığı kültürel ve sembolik anlam katmanlarını çözümlemeyi',
        'Sadece istatistiksel grafikler kullanmayı',
        'Tüm kültürleri tek bir evrim basamağına dizmeyi',
      ],
      correctIndex: 1,
      explanation:
        'Yoğun betimleme, istemsiz bir göz seğirmesi ile ironik bir göz kırpma arasındaki kültürel anlam farkını bağlam içinde görünür kılmaktır.',
    },
    {
      question: 'Metodolojik kültürel görecelik konusunda aşağıdakilerden hangisi doğrudur?',
      options: [
        'İnsan hakları ihlallerini koşulsuz onaylamayı gerektirir',
        'Başka kültürleri kendi ölçütlerimizle acele yargılamadan, önce kendi bağlamında anlamaya çalışan bilimsel bir ilkedir',
        'Kendi kültürümüzün en üstün olduğunu kanıtlar',
        'Yalnızca arkeologlar tarafından kullanılır',
      ],
      correctIndex: 1,
      explanation:
        'Metodolojik görecelik bir araştırma ve anlama yöntemidir; her uygulamayı ahlaken onaylamak anlamına gelmez.',
    },
  ],
  citations: [
    {
      refId: 'openstax-anthro-2022',
      usedFor: 'Etnosantrizm, kültürel görecelik ve antropolojik kuram tarihi özeti (Katman 101–201).',
    },
    {
      refId: 'boas-1911',
      usedFor: 'Tek çizgili evrimciliğin eleştirisi, tarihsel tikellik ve kültürel görecelik ilkesi (Katman 201).',
    },
    {
      refId: 'levi-strauss-1963',
      usedFor: 'Yapısalcı antropoloji ve evrensel ikili karşıtlıklar analizi (Katman 301).',
    },
    {
      refId: 'geertz-1973',
      usedFor: 'Yorumlayıcı antropoloji, kültürün metin olarak okunması ve göz kırpma/yoğun betimleme örneği (Katman 301).',
    },
    {
      refId: 'sep-relativism',
      usedFor: 'Metodolojik kültürel görecelik ile ahlaki görecelik arasındaki felsefi ayrım (Katman 401).',
    },
  ],
  textbooks: [
    {
      author: 'Clifford Geertz',
      title: 'Kültürlerin Yorumlanması',
      level: '301–401',
      note: 'Yoğun betimleme ve sembolik antropolojinin temel metni.',
    },
    {
      author: 'Alan Barnard',
      title: 'Antropolojide Kuram ve Tarih',
      level: '201–301',
      note: 'Evrimcilikten Boas’a, yapısalcılıktan çağdaş yaklaşımlara net bir yol haritası.',
    },
  ],
};

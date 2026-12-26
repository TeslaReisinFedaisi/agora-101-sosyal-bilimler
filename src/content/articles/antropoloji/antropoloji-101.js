export default {
  id: 'antropoloji-101',
  courseCode: 'ANT-101',
  discipline: 'antropoloji',
  level: 101,
  order: 1,
  readMinutes: 7,
  title: 'Antropoloji 101: Kültür, İnsan ve Etnografi',
  subtitle: 'İnsanlığın biyolojik ve kültürel çeşitliliğini içeriden anlama sanatı',
  summary:
    'Antropoloji yalnızca eski kemikleri veya uzak adalardaki kabileleri incelemez; insan olmanın ne demek olduğunu, kültürün nasıl işlediğini ve bugünün modern şehirlerinden dijital topluluklara kadar insan deneyimini bütüncül biçimde araştırır.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['kulturel-gorecelik-ve-yapisalcilik', 'sosyoloji-101', 'tarih-101'],
  tags: ['antropoloji', '101', 'kültür', 'etnografi', 'katılımcı gözlem'],
  learningOutcomes: [
    'Antropolojinin dört ana alt dalını (kültürel, biyolojik, arkeolojik, dilsel) tanıyabilmek',
    'Antropolojide “kültür” kavramının günlük kullanımdaki “yüksek sanat” anlamından farkını açıklayabilmek',
    'Katılımcı gözlem ve etnografi yönteminin nasıl işlediğini kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Antropoloji Nedir?',
      body: `Yunanca *anthropos* (insan) ve *logos* (bilim) sözcüklerinden gelen **antropoloji**, insanı tüm zamanlarda ve dünyanın her köşesinde bütüncül olarak inceleyen bilimdir. Ünlü antropolog Ruth Benedict’in sözü disiplinin ruhunu özetler: *“Antropolojinin amacı, dünyayı insan farklılıkları için güvenli bir yer haline getirmektir.”*

Antropolojinin kalbinde [[kultur|kültür]] kavramı bulunur. Gündelik dilde “kültürlü insan” dediğimizde opera dinleyen veya çok kitap okuyan birini kastederiz. Antropolojide ise **her insan kültürlüdür!** Çünkü kültür, bir topluluğun yemek yeme biçiminden selamlaşmasına, aile kurmasından yas tutmasına, zamanı algılamasından şaka anlayışına kadar **öğrenilmiş ve paylaşılmış bütün yaşam örüntüleridir** [@openstax-anthro-2022|Bölüm 3] [@kottak-2021].

Kültürün dört temel özelliği vardır:
1. **Öğrenilir** (genetik değildir; bir bebek hangi toplumda büyürse onun dilini ve kültürünü edinir).
2. **Paylaşılır** (tek bir kişinin alışkanlığı değil, bir topluluğun ortak kodudur).
3. **Semboliktir** (bayrak, dil, alyans, renkler ortak anlamlar taşır).
4. **Dinamiktir** (donmuş bir müze nesnesi değil, sürekli değişen canlı bir süreçtir).`,
      keyPoints: [
        'Antropolojide kültür “seçkin sanat” değil, bir toplumun öğrenilmiş ve paylaşılmış tüm anlam ve yaşam biçimleridir.',
        'İnsan farklılıklarının ezici çoğunluğu biyolojik/genetik değil, kültüreldir.',
      ],
    },
    {
      level: 201,
      title: 'Antropolojinin Dört Alt Dalı ve Etnografi Yöntemi',
      body: `Klasik üniversite 101 müfredatında antropoloji (özellikle Kuzey Amerika geleneğinde) dört bütüncül alt dala ayrılır:
- **Kültürel / Sosyal Antropoloji:** Yaşayan insan toplumlarının kültürlerini, akrabalık sistemlerini, dinlerini, ekonomilerini ve siyasetini inceler.
- **Biyolojik (Fiziksel) Antropoloji:** İnsan evrimi, primatoloji, insan genetik çeşitliliği ve biyoloji-çevre uyumunu araştırır.
- **Arkeoloji:** Geçmiş toplumların bıraktığı maddi kalıntıları (çömlek, mimari, aletler) kazı yoluyla inceleyerek yazılı kaydı olmayan dönemleri aydınlatır.
- **Dilsel Antropoloji:** Dilin düşünceyi, toplumsal kimliği ve iktidar ilişkilerini nasıl biçimlendirdiğini inceler.

Kültürel antropolojinin imza yöntemi [[etnografi|etnografi]]dir [@openstax-anthro-2022|Bölüm 2]. Bronisław Malinowski’nin 1910’larda sistemleştirdiği **katılımcı gözlem** yönteminde [@malinowski-1922] antropolog, masa başında anket dağıtmak yerine incelediği topluluğun içine gider, aylar hatta yıllar boyunca onların dilini öğrenir, günlük yaşamına katılır ve hem **içeriden bakışı (emik)** hem de **analitik/karşılaştırmalı bakışı (etik)** bir araya getirir [@kottak-2021].`,
      keyPoints: [
        'Emik bakış topluluğun kendi anlam dünyasını, etik bakış ise araştırmacının karşılaştırmalı bilimsel analizini ifade eder.',
        'Modern antropoloji artık yalnızca kırsal köyleri değil, teknoloji şirketlerini, hastaneleri, göçmen ağlarını ve çevrimiçi oyun topluluklarını da inceler.',
      ],
    },
    {
      level: 301,
      title: 'Armağan Ekonomisi ve Kurumların Kültürel Çeşitliliği',
      body: `Antropoloji, modern Batı toplumlarında “insan doğası” sandığımız pek çok davranışın aslında kültürel olduğunu göstererek tüm sosyal bilimlere ayna tutar. Örneğin Marcel Mauss’un klasik *Armağan* (1925) çalışması [@mauss-1925] ve Malinowski’nin Trobriand Adaları’ndaki **Kula halkası** araştırması [@malinowski-1922], insan ekonomisinin tarih boyunca yalnızca nakit para ve bencil kâr hesabıyla işlemediğini kanıtladı [@eriksen-2015].

Birçok toplumda hediyeleşmek yalnızca nezaket değil; **verme – alma – karşılık verme** zorunluluğu üzerine kurulu bir toplumsal ittifak, prestij ve dayanışma sistemidir. Benzer şekilde antropologlar aile, mülkiyet, adalet ve çocuk yetiştirme biçimlerinin dünya genelinde şaşırtıcı derecede çeşitlilik gösterdiğini belgeleyerek [[etnosantrizm|etnosantrizme]] karşı en güçlü bilimsel panzehiri ürettiler.`,
      keyPoints: [
        'Kültürlerarası karşılaştırma, “doğal ve evrensel” sandığımız pek çok kuralın aslında tarihsel/kültürel olduğunu gösterir.',
        'Ekonomik antropoloji, piyasa dışında karşılıklılık ve yeniden dağıtım gibi kadim ekonomik düzenleri açığa çıkarır.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Sömürgecilikle Hesaplaşma ve Çağdaş Antropoloji',
      body: `19. yüzyılda antropoloji büyük ölçüde sömürge imparatorluklarının “öteki” halkları tanıma ve yönetme ihtiyacının gölgesinde doğdu. 1970’lerden sonra (Talal Asad, Edward Said, James Clifford) disiplin kendi geçmişiyle derin bir hesaplaşmaya girdi: *Kimin, kimi, hangi otoriteyle temsil etme hakkı vardır?*

Bugün 401 düzeyinde çağdaş antropoloji artık “egzotik uzak kültürler” aramıyor; **çok-mekânlı etnografi (multi-sited ethnography)** ile küresel göç rotalarını, finans piyasalarındaki borsacıların kültürünü, iklim değişikliğinin yerel yaşam biçimlerine etkisini ve yapay zekâ algoritmalarının toplumsal sonuçlarını inceliyor (**dijital antropoloji** ve **kurumsal antropoloji**).`,
      keyPoints: [
        'Çağdaş antropoloji kendi tarihsel yanlılıklarını sorgular ve araştırmacı-katılımcı ilişkisini eşitlikçi bir zemine taşır.',
        'Etnografi bugün kullanıcı deneyimi (UX) araştırmasından küresel göç analizine kadar pek çok modern alanda kullanılmaktadır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Neden Yemek Yerken Ses Çıkarmak Bir Yerde Ayıp, Başka Yerde Övgüdür?”',
    content:
      'Bazı ülkelerde çorba içerken höpürdetmek büyük görgüsüzlük sayılırken, Japonya’da ramen yerken ses çıkarmak aşçıya “yemeğiniz çok lezzetli” mesajı veren normal bir davranıştır. Hiçbiri biyolojik olarak “doğru” veya “yanlış” değildir; ikisi de tamamen öğrenilmiş kültürel kodlardır. Bir antropolog bu farkı görünce “hangisi garip?” diye değil, “her biri kendi toplumunda hangi sosyal mesajı taşıyor?” diye sorar.',
  },
  comparisons: [
    {
      leftTitle: 'Sosyoloji',
      rightTitle: 'Kültürel Antropoloji',
      rows: [
        { criterion: 'Tarihsel Başlangıç', left: 'Modern, sanayileşmiş Batı toplumlarını anlamak', right: 'Dünya genelindeki kültürel çeşitliliği ve küçük ölçekli toplumları anlamak' },
        { criterion: 'Geleneksel Yöntem', left: 'Anketler, istatistikler, kurumsal veri analizi', right: 'Uzun süreli katılımcı gözlem ve derinlemesine etnografi' },
        { criterion: 'Bugünkü Durum', left: 'Nitel ve etnografik yöntemleri yoğun kullanıyor', right: 'Modern kentleri, kurumları ve dijital kültürü inceliyor (iki dal büyük ölçüde yakınlaştı)' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Antropolojide bir topluluğun davranışlarını kendi bakış açısı ve kendi kavramlarıyla anlamaya ne ad verilir?',
      options: ['Emik (içeriden) bakış', 'Anakronizm', 'Pozitivist yasa', 'Fırsat maliyeti'],
      correctIndex: 0,
      explanation:
        'Emik yaklaşım bir kültürü o kültürün üyelerinin anlam dünyasından kavramayı, etik yaklaşım ise dışarıdan karşılaştırmalı bilimsel analiz yapmayı ifade eder.',
    },
    {
      question: 'Aşağıdakilerden hangisi antropolojik anlamda kültürün temel özelliklerinden biri DEĞİLDİR?',
      options: [
        'Öğrenilmiş olması',
        'Sembollere dayanması',
        'Genetik olarak DNA ile aktarılması',
        'Zaman içinde değişebilmesi',
      ],
      correctIndex: 2,
      explanation:
        'Kültür biyolojik/genetik mirasla değil, sosyalleşme ve kültürlenme yoluyla öğrenilerek aktarılır.',
    },
  ],
  citations: [
    {
      refId: 'openstax-anthro-2022',
      usedFor: 'Antropolojinin dört alt dalı, kültür tanımı ve etnografik saha yöntemleri (Katman 101–201).',
    },
    {
      refId: 'kottak-2021',
      usedFor: 'Kültürün dört temel özelliği ve emik–etik ayrımı (Katman 101–201).',
    },
    {
      refId: 'malinowski-1922',
      usedFor: 'Modern katılımcı gözlem yöntemi ve Trobriand Adaları Kula değiş-tokuş ağı (Katman 201–301).',
    },
    {
      refId: 'mauss-1925',
      usedFor: 'Armağan ekonomisi ve verme–alma–karşılık verme toplumsal ilkesi (Katman 301).',
    },
    {
      refId: 'eriksen-2015',
      usedFor: 'Kültürlerarası karşılaştırma ve çağdaş kent/küreselleşme antropolojisi (Katman 301–401).',
    },
  ],
  textbooks: [
    {
      author: 'Conrad Phillip Kottak',
      title: 'Antropoloji: İnsan Çeşitliliğinin Önemi',
      level: '101',
      note: 'Antropolojinin dört alt dalını bol örnekle tanıtan dünya çapında en yaygın 101 ders kitabı.',
    },
    {
      author: 'Thomas Hylland Eriksen',
      title: 'Küçük Yerler, Büyük Meseleler',
      level: '101–201',
      note: 'Sosyal ve kültürel antropolojiye son derece akıcı, modern bir giriş.',
    },
  ],
};

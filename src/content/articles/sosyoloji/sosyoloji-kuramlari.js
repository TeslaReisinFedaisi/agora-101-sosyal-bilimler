export default {
  id: 'sosyoloji-kuramlari',
  courseCode: 'SOS-301',
  discipline: 'sosyoloji',
  level: 301,
  order: 1,
  readMinutes: 9,
  title: 'Klasik ve Çağdaş Sosyoloji Kuramları',
  subtitle: 'Marx, Durkheim ve Weber’den Goffman, Foucault ve Bourdieu’ye toplum okumaları',
  summary:
    'Aynı modern toplum, farklı kuramcıların merceğinden bambaşka görünür. Sosyolojinin üç kurucu sütununu ve çağdaş kuramsal dönüşümleri karşılaştırmalı olarak inceleyin.',
  prerequisites: ['sosyoloji-101', 'toplumsal-normlar-ve-tabakalasma'],
  relatedArticles: ['bilimsel-yontem-ve-arastirma', 'siyaset-bilimi-101', 'disiplinlerarasi-sentez'],
  tags: ['kuram', 'marx', 'durkheim', 'weber', 'bourdieu', '301'],
  learningOutcomes: [
    'Marx, Durkheim ve Weber’in modernleşme ve kapitalizme getirdiği temel açıklamaları karşılaştırabilmek',
    'Anomi, yabancılaşma ve rasyonelleşme (demir kafes) kavramlarını ayırt edebilmek',
    'Çağdaş kuramların (dramaturji, habitus, yapılaşma) klasik kuramları nasıl genişlettiğini anlayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Kuram Nedir? Neden Birden Fazla Kuram Var?',
      body: `“Kuram” kelimesi günlük dilde bazen “kanıtlanmamış tahmin” gibi kullanılır; oysa bilimde kuram, dağınık gözlemleri anlamlı bir bütüne bağlayan **açıklayıcı bir haritadır**. Bir şehrin metro haritası, fiziki yükselti haritası ve nüfus yoğunluğu haritası aynı şehri anlatır ama farklı sorulara yanıt verir.

Sosyolojide de tek bir kuram yoktur çünkü toplum çok katmanlıdır. Bir kuram sınıf eşitsizliğini merkeze alırken, diğeri insanların bir arada nasıl dayanışma kurduğunu, bir başkası ise günlük konuşmalarda kimliğimizi nasıl sahnelediğimizi aydınlatır.`,
      keyPoints: [
        'Bilimsel kuram spekülasyon değil, olguları açıklayan sistematik bir haritadır.',
        'Farklı sosyoloji kuramları aynı toplumsal gerçekliğin farklı boyutlarını görünür kılar.',
      ],
    },
    {
      level: 201,
      title: 'Üç Kurucu Sütun: Marx, Durkheim ve Weber',
      body: `Üniversite sosyoloji müfredatının çekirdeğini 19. ve erken 20. yüzyılın üç büyük düşünürü oluşturur:

1. **Karl Marx (Çatışma ve Üretim):** Modern toplumun motoru **kapitalizm ve sınıf çatışmasıdır**. İşçinin ürettiği ürüne, emeğine ve kendisine uzaklaşmasını **yabancılaşma** kavramıyla açıklar [@sep-marx]. Hukuk, siyaset ve kültür (üstyapı) büyük ölçüde ekonomik ilişkilerden (altyapı) beslenir.
2. **Émile Durkheim (Dayanışma ve Düzen):** Geleneksel toplumlar benzerlik üzerinden (*mekanik dayanışma*), modern toplumlar ise karmaşık işbölümü ve karşılıklı bağımlılık üzerinden (*organik dayanışma*) bir arada durur. Modernliğin temel tehlikesi normların zayıflaması yani [[anomi|anomi]]dir [@durkheim-1897].
3. **Max Weber (Anlam ve Rasyonelleşme):** Modernleşme yalnızca fabrika ekonomisi değil, hayatın her alanının hesaplanabilir kurallara bağlanmasıdır (**rasyonelleşme** ve **bürokrasi**). Weber, modern bireyin aşırı bürokratik ve verimlilik odaklı bir **“demir kafes”** içinde anlam kaybı yaşayabileceği uyarısında bulunur ve analiz yöntemi olarak [[ideal-tip|ideal tipleri]] önerir [@sep-weber].`,
      keyPoints: [
        'Marx’ın anahtar sorunu eşitsizlik/yabancılaşma, Durkheim’ınki toplumsal bütünleşme/anomi, Weber’inki ise rasyonelleşme/anlamdır.',
      ],
    },
    {
      level: 301,
      title: 'Mikro Devrim: Gündelik Yaşamın Sosyolojisi',
      body: `20. yüzyılın ortasında kuramcılar yalnızca büyük yapılara değil, sıradan insanların yüz yüze etkileşimine odaklandı:

- **Erving Goffman (Dramaturji):** Toplumsal yaşamı bir tiyatro sahnesine benzetir. İnsanlar başkalarının önünde (*ön sahne*) belirli bir izlenim yönetir, yalnız kaldıklarında veya yakın çevrelerinde (*arka sahne*) maskelerini indirir [@goffman-1959].
- **Harold Garfinkel (Etnometodoloji):** Gündelik hayatta farkında olmadan uyguladığımız yazılı olmayan anlaşmaları inceledi. Öğrencilerinden evlerinde aileleriyle bir otel müşterisi gibi resmî konuşmalarını isteyerek (*ihlal deneyleri*) gündelik düzenin ne kadar kırılgan kurallara dayandığını kanıtladı [@ritzer-stepnisky-2018].
- **Peter Berger & Thomas Luckmann:** *Gerçekliğin Sosyal İnşası* eserinde, kurumların insanlar tarafından yaratıldığını ama zamanla dışsal ve değişmez bir doğa gerçeği gibi algılandığını gösterdiler [@berger-luckmann-1966].`,
      keyPoints: [
        'Goffman’ın ön sahne / arka sahne ayrımı, bugün sosyal medya kimliklerini analiz etmede hâlâ çok etkilidir.',
        'Makro kurumlar, mikro gündelik etkileşimlerde sürekli yeniden üretilir.',
      ],
    },
    {
      level: 401,
      title: 'Çağdaş Sentezler: Bourdieu, Foucault ve Geç Modernite',
      body: `Çağdaş sosyoloji, “yapı mı yoksa birey mi?” ikiliğini aşmaya çalışır:
- **Pierre Bourdieu:** [[habitus|Habitus]], **alan** ve **sermaye** üçlüsüyle bireyin içselleştirdiği alışkanlıklar ile dışsal sınıf yapısını tek bir kuramda birleştirdi [@bourdieu-1979].
- **Michel Foucault:** İktidarın yalnızca devletin tepesinde duran bir baskı aracı olmadığını; hastaneler, okullar, hapishaneler ve bilimsel söylemler yoluyla “normal” ve “anormal” kategorilerini üreterek bedenlere ve zihinlere yayıldığını gösterdi (**bilgi/iktidar**).
- **Ulrich Beck & Zygmunt Bauman:** Sanayi sonrası dönemi *Risk Toplumu* ve *Akışkan Modernite* kavramlarıyla açıklayarak belirsizlik, güvencesizlik ve küresel ekolojik risklerin modern kimliği nasıl dönüştürdüğünü inceledi.`,
      keyPoints: [
        'Bourdieu yapı ile bireyi habitus kavramıyla sentezler; Foucault ise iktidarı bilgi ve normalleştirme mekanizmalarında arar.',
        'Çağdaş kuramlar küreselleşme, dijital gözetim ve risk toplumu sorunlarına odaklanır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Sosyal Medya Profili ve Goffman’ın Sahnesi',
    content:
      'Bir kafede arkadaşınızla dağınık masada oturup esnerken aniden telefon kamerası açıldığında dik oturup gülümsediğiniz o 2 saniyelik geçiş, Goffman’ın “arka sahne → ön sahne” kavramının kusursuz bir örneğidir. Dijital platformlar, gündelik hayatın her anını bir izlenim yönetimi (impression management) sahnesine dönüştürmüştür.',
  },
  comparisons: [
    {
      leftTitle: 'Émile Durkheim',
      rightTitle: 'Max Weber',
      rows: [
        { criterion: 'Yöntem Tercihi', left: 'Pozitivist; sosyal olguları “şeyler” gibi dışarıdan ölçmek', right: 'Yorumlayıcı (Verstehen); aktörün öznel anlamını kavramak' },
        { criterion: 'Modernliğin Riski', left: 'Anomi (normların ve dayanışmanın zayıflaması)', right: 'Demir kafes (aşırı bürokrasi ve anlam kaybı)' },
        { criterion: 'Anahtar Kavram', left: 'Sosyal olgu, organik dayanışma', right: 'İdeal tip, meşru otorite, rasyonelleşme' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Modern bürokrasinin verimlilik uğruna insan özgürlüğünü ve anlam dünyasını daraltmasını “demir kafes” metaforuyla açıklayan düşünür kimdir?',
      options: ['Émile Durkheim', 'Max Weber', 'Auguste Comte', 'Bronisław Malinowski'],
      correctIndex: 1,
      explanation:
        'Max Weber, rasyonelleşme ve bürokratikleşmenin modern yaşamı hesaplanabilir ama ruhsuz bir “demir kafese” hapsedebileceğini öne sürmüştür.',
    },
    {
      question: 'Bireyin yetiştiği toplumsal koşullarda içselleştirdiği kalıcı eğilimler ve beğeni kalıplarına Bourdieu ne ad verir?',
      options: ['Anomi', 'Habitus', 'Mekanik dayanışma', 'İdeal tip'],
      correctIndex: 1,
      explanation:
        'Habitus, toplumsal yapının bireyin zihnine ve bedenine yerleşmiş halidir; neyi doğal, şık veya mümkün bulduğumuzu fark ettirmeden yönlendirir.',
    },
  ],
  citations: [
    {
      refId: 'ritzer-stepnisky-2018',
      usedFor: 'Klasik ve çağdaş sosyoloji kuramlarının karşılaştırmalı sınıflandırması ve etnometodoloji özeti (Katman 101–401).',
    },
    {
      refId: 'sep-marx',
      usedFor: 'Tarihsel materyalizm, yabancılaşma ve altyapı–üstyapı çözümlemesi (Katman 201).',
    },
    {
      refId: 'durkheim-1897',
      usedFor: 'Mekanik/organik dayanışma ve anomi kuramı (Katman 201).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Rasyonelleşme, bürokrasi, demir kafes ve ideal tip metodolojisi (Katman 201).',
    },
    {
      refId: 'goffman-1959',
      usedFor: 'Dramaturjik yaklaşım, ön sahne / arka sahne ve izlenim yönetimi (Katman 301 & Günlük Hayat).',
    },
    {
      refId: 'berger-luckmann-1966',
      usedFor: 'Gerçekliğin toplumsal inşası ve kurumsallaşma süreci (Katman 301).',
    },
    {
      refId: 'bourdieu-1979',
      usedFor: 'Habitus, alan ve kültürel sermaye sentezi (Katman 401).',
    },
  ],
  textbooks: [
    {
      author: 'George Ritzer & Jeffrey Stepnisky',
      title: 'Sosyoloji Kuramları',
      level: '201–301',
      note: 'Klasik ve çağdaş sosyoloji kuramlarını sistematik karşılaştırmalarla sunan standart üniversite kitabı.',
    },
    {
      author: 'Ruth A. Wallace & Alison Wolf',
      title: 'Çağdaş Sosyoloji Kuramları',
      level: '301',
      note: 'Sembolik etkileşimcilikten fenomenolojiye ve eleştirel kurama kadar akıcı bir rehber.',
    },
  ],
};

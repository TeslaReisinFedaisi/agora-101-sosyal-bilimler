export default {
  id: 'sosyal-bilimler-nedir',
  courseCode: 'SB-101',
  discipline: 'giris',
  level: 101,
  order: 1,
  readMinutes: 7,
  title: 'Sosyal Bilimler Nedir?',
  subtitle: 'İnsan toplumlarını, kültürü, zihni ve ortak yaşamı bilimsel yöntemle anlamanın başlangıç noktası',
  summary:
    'Sosyal bilimler, insanların bir arada nasıl yaşadığını, düşündüğünü, ürettiğini, yönetildiğini ve zaman içinde nasıl değiştiğini kanıta dayalı yöntemlerle araştıran disiplinler ailesidir.',
  prerequisites: [],
  relatedArticles: [
    'bilimsel-yontem-ve-arastirma',
    'sosyoloji-101',
    'psikoloji-101',
    'antropoloji-101',
    'tarih-101',
  ],
  tags: ['sosyal bilimler', 'bilim', '101', 'doğa bilimleri', 'paradigma'],
  learningOutcomes: [
    'Sosyal bilimlerin temel çalışma konusunu ve neden ayrı bir bilim alanı olduğunu açıklayabilmek',
    'Doğa bilimleri, sosyal bilimler ve beşerî bilimler arasındaki temel farkları ayırt edebilmek',
    'Sağduyu (gündelik kanaat) ile bilimsel sosyal araştırma arasındaki ayrımı kavrayabilmek',
    'Sosyal bilimlerin ana dallarının aynı olguya farklı merceklerden nasıl baktığını görebilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Sosyal Bilimler Neyi ve Neden İnceler?',
      body: `Fizik gezegenlerin hareketini, biyoloji hücrelerin işleyişini, kimya ise maddelerin tepkimelerini inceler. Peki ya sabah alarm çalınca uyanıp işe gitmemizi, kâğıt parçalarına “para” deyip onlarla ekmek almamızı, seçimlerde oy vermemizi veya kalabalık bir odada neden sessiz kaldığımızı hangi bilim inceler? İşte bu alan **sosyal bilimler**dir.

Sosyal bilimler, insanın hem **bireysel zihnini** hem de **başkalarıyla kurduğu ilişkileri, kurumları, ekonomiyi, siyaseti, kültürü ve tarihi** sistematik kanıtlarla anlamaya çalışır [@hunt-colander-2017|Bölüm 1]. Gündelik hayatta hepimiz toplum hakkında fikirlere sahibiz; buna “sağduyu” denir. Ancak sağduyu çoğu zaman çelişkilidir (“Gözden ırak olan gönülden ırak olur” deriz ama aynı zamanda “Özlem sevgiyi büyütür” de deriz). Sosyal bilimler, sezgilerin ve kalıpyargıların ötesine geçerek **veri, gözlem, arşiv, deney ve sistematik akıl yürütme** ile güvenilir açıklamalar üretir [@neuman-2014].

Bu alana sıfırdan başlarken akılda tutulması gereken ilk ilke şudur: İnsan toplumu bir makine değildir; kuralları yerçekimi yasası gibi değişmez değildir. İnsanlar çevrelerinden etkilenir ama aynı zamanda çevrelerini ve kuralları değiştirirler.`,
      keyPoints: [
        'Sosyal bilimler, insan davranışını ve toplumsal yaşamı kanıta dayalı yöntemlerle inceler.',
        'Sağduyudan farkı, iddialarını sistematik gözlem, veri ve eleştirel sınamaya dayandırmasıdır.',
        'İnsanlar hem toplumsal koşulların ürünü hem de o koşulları dönüştüren faillerdir.',
      ],
    },
    {
      level: 201,
      title: 'Disiplinler Haritası: Aynı Olguya Farklı Mercekler',
      body: `Sosyal bilimler tek bir monolitik ders değil, birbirini tamamlayan bir disiplinler takımıdır. Üniversite müfredatlarında 101 dersleri olarak karşımıza çıkan başlıca dallar, insan yaşamının farklı kesitlerine odaklanır:

- **Sosyoloji:** Toplumsal gruplar, kurumlar (aile, eğitim, din), eşitsizlik ve [[toplumsal-norm|toplumsal norm]] yapılarını inceler.
- **Psikoloji:** Bireyin algı, bellek, duygu, öğrenme süreçleri ve grup içindeki davranışlarını araştırır.
- **Antropoloji:** [[kultur|Kültür]] kavramını merkeze alarak dünya genelindeki insan topluluklarının çeşitliliğini ve anlam dünyalarını inceler.
- **Tarih:** Değişim ve sürekliliği [[birincil-kaynak|birincil kaynak]] kanıtlarıyla zaman ekseninde yeniden kurar.
- **Ekonomi:** [[kitlik|Kıtlık]] koşullarında üretim, tüketim, teşvikler ve kaynak dağılımını analiz eder.
- **Siyaset Bilimi:** [[iktidar|İktidar]], devlet, [[mesruiyet|meşruiyet]], anayasalar ve kamusal karar alma süreçlerini inceler.

Bu dallar arasında keskin duvarlar yoktur. Örneğin “ekonomik kriz” konusunu ekonomi enflasyon ve büyüme üzerinden, sosyoloji sınıf eşitsizliği üzerinden, psikoloji stres ve belirsizlik algısı üzerinden, siyaset bilimi ise seçmen davranışı üzerinden inceler.`,
      keyPoints: [
        'Her sosyal bilim dalı insan gerçekliğinin ayrı bir boyutuna odaklanan özel bir mercektir.',
        'Büyük toplumsal sorunlar tek bir disiplinle tam olarak açıklanamaz; dallar arası köprü gerekir.',
      ],
    },
    {
      level: 301,
      title: 'Bilim Felsefesi: Doğa Bilimlerinden Farkı Nedir?',
      body: `19. yüzyılda sosyal bilimler kurumsallaşırken büyük bir yöntem tartışması doğdu: Sosyal bilimler fizik gibi evrensel yasalar mı aramalıdır, yoksa insan eyleminin anlamını mı yorumlamalıdır?

İlk kanat olan [[pozitivizm|pozitivizm]] (Auguste Comte, Émile Durkheim [@durkheim-1895]), toplumsal olguların da dışarıdan nesnel biçimde ölçülebileceğini ve düzenliliklerin saptanabileceğini savundu. İkinci kanat olan [[yorumlayicilik|yorumlayıcılık]] (Wilhelm Dilthey, Max Weber [@sep-weber]) ise insanın taştan veya atomdan farklı olduğunu vurguladı: Bir taş düşerken ne hissettiğini düşünmez; oysa bir insan eylemine **anlam** yükler.

Ayrıca sosyal bilimlerde **çift yorumlama (double hermeneutic)** etkisi vardır [@giddens-sutton-2021]: Fizikçiler atomlar hakkında bir kuram geliştirdiğinde atomlar bunu okuyup davranışlarını değiştirmez; ancak ekonomistler enflasyon beklentisi veya sosyologlar seçmen eğilimi hakkında bir bulgu yayımladığında insanlar bunu duyup davranışlarını değiştirebilirler. Bilim felsefesinde Karl Popper’ın [[yanlislanabilirlik|yanlışlanabilirlik]] ilkesi [@popper-1959] ile Thomas Kuhn’un [[paradigma|paradigma]] kavramı [@kuhn-1962], sosyal bilimlerin bilimsellik ölçütlerini anlamada hâlâ temel başvuru noktalarıdır [@chalmers-2013] [@sep-scientific-method].`,
      keyPoints: [
        'Pozitivist yaklaşım “açıklama”ya (nedensel yasalar), yorumlayıcı yaklaşım “anlama”ya (öznel anlam) odaklanır.',
        'İnsanlar haklarında üretilen bilimsel bilgiyi okuyup davranışlarını değiştirebildiği için sosyal bilimler refleksiftir.',
      ],
    },
    {
      level: 401,
      title: 'Uzmanlık Perspektifi: Disiplinlerin Tarihsel İnşası ve Değerler',
      body: `Immanuel Wallerstein liderliğindeki Gulbenkian Komisyonu’nun ünlü *Sosyal Bilimleri Açın* raporu [@wallerstein-1996], bugün doğal kabul ettiğimiz sosyoloji–ekonomi–siyaset bilimi–antropoloji–tarih bölünmesinin aslında 19. yüzyıl Avrupa üniversitelerinin idari ve ideolojik bir ürünü olduğunu gösterir. Ekonomi “piyasa”ya, siyaset bilimi “devlet”e, sosyoloji “sivil toplum”a, antropoloji ise sömürge dönemi “Batı-dışı toplumlar”a ayrılmıştır.

21. yüzyılda bu katı sınırlar çözülüyor. Davranışsal ekonomi (psikoloji + ekonomi), tarihsel sosyoloji (tarih + sosyoloji) ve siyasal antropoloji (antropoloji + siyaset) gibi melez alanlar en üretken çalışmaların kaynağı haline geldi. İleri düzey bir sosyal bilimci yalnızca kendi dalının kavramlarını bilmekle kalmaz; araştırmacının kendi konumunun, dilinin ve değer yargılarının soru seçimine nasıl etki ettiğini de (**eleştirel özdüşünümsellik**) hesaba katar.`,
      keyPoints: [
        'Mevcut disiplin sınırları doğa yasası değil, 19. yüzyıl akademik tarihinin bir sonucudur.',
        'İleri seviye sosyal bilim, “değerden tamamen arınmışlık” mitini sorgular ve yöntemsel şeffaflığı esas alır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Fincan Kahvenin Sosyal Bilimi',
    content:
      'Sosyolog Anthony Giddens’ın klasik 101 örneğini düşünün: Sabah içtiğiniz bir fincan kahve yalnızca sıcak bir içecek değildir. Bir ekonomist için küresel tedarik zinciri ve tarım ticaretidir; bir tarihçi için 16. yüzyıl Osmanlı kahvehanelerinden kolonyal plantasyonlara uzanan bir geçmiş taşır; bir sosyolog için “Hadi bir kahve içelim” cümlesiyle kurulan bir sosyalleşme ritüelidir; bir psikolog için kafeinin dikkat üzerindeki uyarım etkisidir; bir siyaset bilimci içinse adil ticaret (fair trade) ve üretici ülkelerle tüketici ülkeler arasındaki güç ilişkileridir.',
  },
  comparisons: [
    {
      leftTitle: 'Doğa Bilimleri (Fizik, Kimya, Biyoloji)',
      rightTitle: 'Sosyal Bilimler (Sosyoloji, Tarih, Ekonomi vb.)',
      rows: [
        {
          criterion: 'İnceleme Nesnesi',
          left: 'Bilinçsiz madde, enerji, canlı organizmalar',
          right: 'Anlam üreten, düşünen, karar alan insanlar ve toplumlar',
        },
        {
          criterion: 'Laboratuvar Kontrolü',
          left: 'Yüksek; değişkenler çoğu zaman izole edilebilir',
          right: 'Sınırlı; etik ve pratik nedenlerle toplum laboratuvara konamaz',
        },
        {
          criterion: 'Genelleme Türü',
          left: 'Evrensel yasalar (ör. kütleçekim)',
          right: 'Olasılıksal eğilimler, mekanizmalar ve bağlama duyarlı örüntüler',
        },
        {
          criterion: 'Araştırmacı İlişkisi',
          left: 'Araştırmacı incelenen nesnenin dışındadır',
          right: 'Araştırmacı incelenen toplumun bizzat parçasıdır',
        },
      ],
    },
  ],
  quiz: [
    {
      question: 'Sosyal bilimleri gündelik “sağduyu” bilgilerinden ayıran en temel özellik nedir?',
      options: [
        'Sadece matematiksel formüller kullanması',
        'İddialarını sistematik kanıt, yöntem ve eleştirel sınamaya dayandırması',
        'Sadece geçmiş yüzyılları incelemesi',
        'Bireysel davranışlarla hiç ilgilenmemesi',
      ],
      correctIndex: 1,
      explanation:
        'Sağduyu kişisel deneyimlere ve çelişkili atasözlerine dayanabilir; sosyal bilimler ise hipotezleri ve yorumları sistematik veri ve şeffaf yöntemlerle sınar.',
    },
    {
      question:
        'Bir araştırmacının enflasyon beklentileri hakkında yayımladığı raporun halkın harcama davranışını değiştirmesi, sosyal bilimlerin hangi özelliğini gösterir?',
      options: [
        'Mutlak determinizm',
        'Çift yorumlama / refleksiflik (bilginin incelenen özneyi etkilemesi)',
        'Kültürel görecelik',
        'Anakronizm',
      ],
      correctIndex: 1,
      explanation:
        'Doğa nesnelerinden farklı olarak insanlar haklarında üretilen bilimsel bilgiyi okuyup yorumlayabilir ve buna göre davranışlarını değiştirebilir.',
    },
    {
      question:
        '“Bir kahve içmek” eylemini toplumsal bir ritüel ve etkileşim alanı olarak inceleyen disiplin aşağıdakilerden hangisidir?',
      options: ['Jeoloji', 'Sosyoloji', 'Astronomi', 'Botanik'],
      correctIndex: 1,
      explanation:
        'Sosyoloji, gündelik hayatta sıradan görünen alışkanlıkların ardındaki toplumsal ilişkileri, sembolleri ve kurumsal örüntüleri analiz eder.',
    },
  ],
  citations: [
    {
      refId: 'hunt-colander-2017',
      usedFor: 'Sosyal bilimlerin tanımı, sağduyu–bilim ayrımı ve disiplinler arası genel giriş çerçevesi (Katman 101–201).',
    },
    {
      refId: 'giddens-sutton-2021',
      usedFor: '“Bir fincan kahvenin sosyal bilimi” örneği ve çift yorumlama (double hermeneutic) kavramı (Katman 301 & Günlük Hayat).',
    },
    {
      refId: 'wallerstein-1996',
      usedFor: 'Sosyal bilim disiplinlerinin 19. yüzyıldaki tarihsel bölünmesi ve disiplinlerarası yeniden yapılanma analizi (Katman 401).',
    },
    {
      refId: 'popper-1959',
      usedFor: 'Bilimsel önermelerde yanlışlanabilirlik (falsifiability) ölçütü (Katman 301).',
    },
    {
      refId: 'kuhn-1962',
      usedFor: 'Paradigma ve bilimsel topluluk kavramları (Katman 301).',
    },
    {
      refId: 'sep-scientific-method',
      usedFor: 'Bilimsel yöntem tartışmaları için hakemli açık erişim doğrulama kaynağı (Katman 301).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Yorumlayıcı yaklaşım (Verstehen) ve değer yargısı tartışmaları (Bölüm 3–4).',
    },
    {
      refId: 'neuman-2014',
      usedFor: 'Sağduyu ile sistematik sosyal araştırma yöntemleri arasındaki ayrım (Bölüm 1).',
    },
    {
      refId: 'durkheim-1895',
      usedFor: 'Pozitivist sosyal bilim geleneğinin dışsal gözlem ve düzenlilik yaklaşımı (Bölüm 3).',
    },
    {
      refId: 'chalmers-2013',
      usedFor: 'Popper ve Kuhn’un bilimsellik ölçütlerinin karşılaştırmalı özeti (Bölüm 3).',
    },
  ],
  textbooks: [
    {
      author: 'Immanuel Wallerstein vd.',
      title: 'Sosyal Bilimleri Açın',
      level: '101–201',
      note: 'Sosyal bilim disiplinlerinin tarihsel olarak nasıl ayrıştığını ve yeniden nasıl bütünleşebileceğini anlatan klasik giriş metni.',
    },
    {
      author: 'Elgin F. Hunt & David C. Colander',
      title: 'Social Science: An Introduction to the Study of Society',
      level: '101',
      note: 'Üniversitelerde sosyal bilimlere genel giriş için en yaygın kullanılan klasik 101 ders kitaplarından biri.',
    },
    {
      author: 'Alan Chalmers',
      title: 'Bilim Dedikleri',
      level: '201–301',
      note: 'Bilimsel yöntem, Popper ve Kuhn’un yaklaşımlarını yalın bir dille özetler.',
    },
  ],
};

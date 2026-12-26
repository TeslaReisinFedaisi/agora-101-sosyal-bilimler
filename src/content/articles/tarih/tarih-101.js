export default {
  id: 'tarih-101',
  courseCode: 'TAR-101',
  discipline: 'tarih',
  level: 101,
  order: 1,
  readMinutes: 7,
  title: 'Tarih 101: Tarih Nedir? Kaynak, Kanıt ve Nedensellik',
  subtitle: 'Geçmişi ezberlemek değil; birincil kaynakları sorgulamak ve değişimi anlamak',
  summary:
    'Tarih, yalnızca kralların ve savaşların tarihlerini ezberlemek değildir. Bir tarihçinin kanıtları nasıl sınadığını, birincil-ikincil kaynak farkını ve anakronizm tuzağından nasıl kaçındığını öğrenin.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['tarihyazimi-ve-annales', 'siyaset-bilimi-101', 'antropoloji-101', 'sosyoloji-101'],
  tags: ['tarih', '101', 'birincil kaynak', 'anakronizm', 'nedensellik'],
  learningOutcomes: [
    '“Geçmiş” ile bir bilim dalı olan “tarih” arasındaki farkı açıklayabilmek',
    'Birincil kaynak ve ikincil kaynakları ayırt edip kaynak eleştirisi yapabilmek',
    'Anakronizm ve teleoloji gibi temel tarihsel akıl yürütme hatalarını tanıyabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Geçmiş ile Tarih Aynı Şey Değildir',
      body: `Sık yapılan bir hatayla başlayalım: **Geçmiş**, dünden milyonlarca yıl öncesine kadar olmuş bitmiş her şeydir. **Tarih** ise tarihçilerin, geçmişten bugüne ulaşabilen kanıtları seçip yorumlayarak oluşturduğu bilimsel anlatıdır.

Ünlü tarihçi E.H. Carr *Tarih Nedir?* kitabında unutulmaz bir metafor kullanır [@carr-1961|Bölüm 1]: *“Olgular balıkçının tezgâhındaki balıklar gibi hazır durmaz; tarihçi kendi sorularıyla okyanusa ağ atar ve seçtiği kanıtları anlamlı bir anlatıda birleştirir.”* Bu, tarihin “uydurma” olduğu anlamına gelmez! Tarihçinin hayal gücü, eldeki **somut kanıtlarla** sıkı biçimde sınırlıdır [@openstax-history-v1|Bölüm 1]. Kanıtsız tarih, edebiyat veya efsanedir.

Tarih 101’in ilk becerisi **kaynak ayrımıdır**:
- **[[birincil-kaynak|Birincil Kaynak]]:** Olayı yaşayan dönemin doğrudan ürettiği kanıtlar (mektuplar, antlaşmalar, tahrir defterleri, sikkeler, gazeteler, fotoğraflar, arkeolojik buluntular).
- **İkincil Kaynak:** Tarihçilerin birincil kaynakları inceleyerek sonradan yazdığı kitaplar, makaleler ve ansiklopedi maddeleri.`,
      keyPoints: [
        'Tarih geçmişin kendisi değil, geçmişin kanıtlarına dayalı bilimsel yeniden kurulumudur.',
        'Birincil kaynaklar dönemin doğrudan tanığıdır; ikincil kaynaklar ise bu tanıklıkların bilimsel analizidir.',
      ],
    },
    {
      level: 201,
      title: 'Tarihçinin Dedektif Çantası: Kaynak Eleştirisi ve Tuzaklar',
      body: `Bir belge birincil kaynak diye otomatik olarak “%100 doğru” kabul edilmez! Bir saray kroniği padişahı övmek için abartılmış olabilir; bir savaş muhabiri cephenin yalnızca bir köşesini görmüş olabilir. Bu yüzden tarihçiler her belgeye iki aşamalı **kaynak eleştirisi** uygular [@tosh-2015|Bölüm 4] [@bloch-1949]:
1. **Dış Eleştiri:** Belge sahte mi gerçek mi? Kâğıdı, mürekkebi, dili ve mührü iddia edilen döneme uyuyor mu?
2. **İç Eleştiri:** Yazar kimdir, kimin için yazmıştır, hangi çıkarları veya kör noktaları vardır? Başka bağımsız kaynaklar bunu doğruluyor mu?

Tarih öğrenirken kaçınılması gereken iki büyük düşünme hatası vardır:
- **[[anakronizm|Anakronizm]]:** Bugünün kavram ve değerlerini geçmişe yapıştırmak (örneğin 15. yüzyıldaki bir imparatorluğu 20. yüzyıl ulus-devlet milliyetçiliğiyle açıklamak).
- **Teleoloji (Sonuçtan Geriye Okuma):** Tarihteki olayların “zaten mecburen bugün olduğu gibi sonuçlanacağını” varsaymak. Oysa geçmişte yaşayan insanlar geleceği bilmiyordu; her dönemin önünde farklı olası yollar vardı.`,
      keyPoints: [
        'Birincil kaynaklar kutsal metin değildir; kim tarafından, ne amaçla yazıldığı sorgulanmalıdır.',
        'Anakronizm geçmişi bugünün gözlüğüyle çarpıtır; tarihsel empati dönemi kendi koşullarında anlamayı gerektirir.',
      ],
    },
    {
      level: 301,
      title: 'Tarihsel Nedensellik: Kıvılcım mı, Barut Fıçısı mı?',
      body: `Tarihte “Bir olayın tek sebebi nedir?” sorusu neredeyse her zaman yanlıştır. Örneğin I. Dünya Savaşı 28 Haziran 1914’te Saraybosna’da Arşidük Franz Ferdinand’ın öldürülmesiyle mi çıktı? Bu olay yalnızca **tetikleyici (kıvılcım)** idi. Asıl **yapısal nedenler** (barut fıçısı) on yıllar boyunca biriken emperyalist rekabet, silahlanma yarışı, katı ittifak blokları ve milliyetçi gerilimlerdi.

Tarihçiler nedenselliği analiz ederken [@carr-1961|Bölüm 4] [@sep-history]:
- **Uzun vadeli yapısal nedenler** (ekonomi, demografi, kurumlar),
- **Orta vadeli konjonktürel nedenler** (krizler, ittifaklar, siyasal dönüşümler),
- **Kısa vadeli tetikleyiciler** (suikastlar, kritik kararlar, kazalar)
arasında ayrım yapar. Ayrıca **süreklilik ve değişim** dengesini gözetir: En büyük devrimlerden sonra bile toplumun dili, bürokratik alışkanlıkları ve gündelik kültürünün önemli bir kısmı süreklilik gösterir.`,
      keyPoints: [
        'Tarihsel olaylar tek bir nedenle değil, uzun vadeli yapılar ile kısa vadeli tetikleyicilerin kesişimiyle açıklanır.',
        'Her büyük kırılmanın yanında görünmez süreklilikler de vardır.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Nesnellik, Bellek ve Tarihin Siyasal Kullanımı',
      body: `Tarihçi tamamen “tarafsız” olabilir mi? 19. yüzyılda Leopold von Ranke, tarihin “gerçekte nasıl olduysa öyle” (*wie es eigentlich gewesen*) yazılabileceğini savundu [@tosh-2015]. 20. yüzyıl tarih felsefesi ise her tarihçinin kendi çağının sorularıyla arşivlere gittiğini gösterdi [@sep-history]. Ancak mutlak tarafsızlığın imkânsızlığı, “her yorum eşittir” demek değildir: **Yöntemsel dürüstlük**, kanıtları gizlememek, karşıt kanıtları da sunmak ve meslektaş denetimine (dipnot ve arşiv şeffaflığına) açık olmak tarihsel bilginin güvenilirliğini sağlar.

İleri düzeyde ayrıca **tarih** ile **kolektif bellek (hafıza)** arasındaki fark kritiktir: Kolektif bellek (anıtlar, bayramlar, aile hikâyeleri) kimlik inşa eder ve duygusaldır; akademik tarih ise rahatsız edici de olsa belgelerle yüzleşir ve mitleri sorgular.`,
      keyPoints: [
        'Tarihsel nesnellik, tarihçinin duygusuz olması değil, kanıt ve yöntem karşısında hesap verebilir olmasıdır.',
        'Kolektif bellek kimlik üretir; tarih bilimi ise kanıta dayalı eleştirel sorgulama yapar.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Sosyal Medyada “Tarihi Alıntı” Kontrolü',
    content:
      'İnternette ünlü bir tarihi liderin veya düşünürün ağzından paylaşılan çarpıcı bir söz gördüğünüzde Tarih 101 refleksinizi kullanın: Kaynak (kitap, sayfa, arşiv belgesi) belirtilmiş mi? Kullanılan kavramlar o yüzyılda gerçekten var mıydı (anakronizm testi)? Örneğin 18. yüzyıl bir düşünürüne “demokratik algoritmalar” veya “modern stres” gibi 21. yüzyıl sözcükleri atfediliyorsa büyük olasılıkla sahte bir alıntıdır.',
  },
  comparisons: [
    {
      leftTitle: 'Birincil Kaynak',
      rightTitle: 'İkincil Kaynak',
      rows: [
        { criterion: 'Zaman İlişkisi', left: 'İncelenen dönemde bizzat üretilmiştir', right: 'Olaydan sonra, analiz ve sentez amacıyla yazılmıştır' },
        { criterion: 'Örnekler', left: 'Ferman, günlük, mektup, nüfus sayımı, sikke, dönem gazetesi', right: 'Tarih ders kitabı, akademik makale, biyografi, belgesel' },
        { criterion: 'Kullanım Amacı', left: 'Doğrudan tarihsel kanıt elde etmek', right: 'Tarihyazımını, bağlamı ve farklı yorumları öğrenmek' },
      ],
    },
  ],
  quiz: [
    {
      question: '16. yüzyıl Osmanlı toplumunu bugünün modern ulus-devlet kavramlarıyla yargılamak hangi tarihsel hataya örnektir?',
      options: ['Etnografi', 'Anakronizm', 'Pozitivizm', 'Bilişsel çelişki'],
      correctIndex: 1,
      explanation:
        'Anakronizm, bir döneme ait olmayan modern kavram, nesne veya değer yargılarını geçmiş bir çağa yanlış biçimde yerleştirmektir.',
    },
    {
      question: 'Aşağıdakilerden hangisi Kurtuluş Savaşı dönemini inceleyen bir tarihçi için “birincil kaynak” sayılır?',
      options: [
        '2022 yılında yazılmış bir üniversite tarih ders kitabı',
        '1921 yılında TBMM’de tutulmuş resmî meclis zabıt ceridesi',
        'Konuyla ilgili çağdaş bir televizyon tartışması',
        'Bir ansiklopedi özet maddesi',
      ],
      correctIndex: 1,
      explanation:
        '1921 tarihli meclis tutanakları bizzat incelenen dönemin içinde üretildiği için doğrudan birincil kaynaktır.',
    },
  ],
  citations: [
    {
      refId: 'openstax-history-v1',
      usedFor: 'Tarih 101 başlangıç çerçevesi, birincil/ikincil kaynak ayrımı ve tarihsel kanıt ilkeleri (Katman 101).',
    },
    {
      refId: 'carr-1961',
      usedFor: 'Olgu–yorum ilişkisi (balıkçı metaforu) ve tarihsel nedensellik analizi (Katman 101 & 301).',
    },
    {
      refId: 'bloch-1949',
      usedFor: 'Kaynak eleştirisi, anakronizm uyarısı ve tarihçinin zanaatı (Katman 201).',
    },
    {
      refId: 'tosh-2015',
      usedFor: 'Dış/iç kaynak eleştirisi, Ranke geleneği ve tarih ile kolektif bellek ayrımı (Katman 201 & 401).',
    },
    {
      refId: 'sep-history',
      usedFor: 'Tarihsel nesnellik, teleoloji eleştirisi ve tarih felsefesi için hakemli açık kaynak (Katman 301–401).',
    },
  ],
  textbooks: [
    {
      author: 'E.H. Carr',
      title: 'Tarih Nedir?',
      level: '101–201',
      note: 'Tarih felsefesi, olgu-yorum ilişkisi ve nedensellik üzerine dünyanın en çok okunan klasik giriş kitabı.',
    },
    {
      author: 'Marc Bloch',
      title: 'Tarih Savunusu (veya Tarihçilik Mesleği)',
      level: '101–301',
      note: 'Tarihçinin zanaatını, kaynak eleştirisini ve insana bakışını büyüleyici bir üslupla anlatır.',
    },
    {
      author: 'John Tosh',
      title: 'Tarihin Peşinde',
      level: '101–201',
      note: 'Üniversite Tarih 101 derslerinde yöntem, kaynaklar ve ekoller için temel başvuru kitabı.',
    },
  ],
};

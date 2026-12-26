export default {
  id: 'egitim-bilimleri-101',
  courseCode: 'EĞT-101',
  discipline: 'egitim',
  level: 101,
  order: 1,
  readMinutes: 8,
  title: 'Eğitim Bilimleri 101: Öğrenme, Öğretim İlkeleri ve Sarmal Müfredat',
  subtitle: 'İnsan nasıl kalıcı öğrenir? Basitten karmaşığa öğretim tasarımının bilimsel temelleri',
  summary:
    'Eğitim bilimleri; psikoloji, sosyoloji, felsefe ve tarihi birleştirerek öğrenmenin nasıl gerçekleştiğini ve etkili öğretimin hangi ilkelere dayandığını inceleyen çok-disiplinli bir alandır.',
  prerequisites: ['sosyal-bilimler-nedir', 'psikoloji-101'],
  relatedArticles: ['egitim-psikolojisi-ve-olcme', 'egitim-sosyolojisi-ve-pedagoji', 'sosyoloji-101', 'disiplinlerarasi-sentez'],
  tags: ['eğitim bilimleri', '101', 'sarmal müfredat', 'bloom taksonomisi', 'vygotsky', 'yapı iskelesi'],
  learningOutcomes: [
    'Eğitim bilimlerinin neden çok-disiplinli (multidisipliner) bir alan olduğunu ve hangi temel bilimlerden beslendiğini açıklayabilmek',
    'Basitten karmaşığa, bilinenden bilinmeyene ve somuttan soyuta gibi temel öğretim ilkelerini uygulayabilmek',
    'Bloom Taksonomisi, Bruner’in sarmal müfredatı ve Vygotsky’nin Yakınsal Gelişim Alanı kavramlarını ayırt edebilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Eğitim Bilimleri Neyi İnceler?',
      body: `Eğitim yalnızca okul binasında ders dinlemek veya sınavlara hazırlanmak değildir. En geniş anlamıyla **eğitim**, bireyin kendi yaşantıları ve rehberli etkileşimler yoluyla bilgi, beceri, tutum ve değer kazanma sürecidir [@seifert-sutton-2009|Bölüm 1] [@senemoglu-2020].

Eğitim Bilimleri doğası gereği **çok-disiplinli (multidisipliner)** bir köprü alanıdır; tek bir temel bilimden değil, pek çok sosyal bilimden beslenir:
- **Psikolojiden** insan belleğinin, dikkatin ve motivasyonun nasıl çalıştığını alır [@woolfolk-2019].
- **Sosyolojiden** okulun toplumsal eşitsizlik, sınıf ve [[sosyallesme|sosyalleşme]] ile ilişkisini öğrenir.
- **Felsefeden** “Nasıl bir insan ve toplum yetiştirmek istiyoruz?” sorusunu alır [@sep-education-philosophy].
- **Tarih ve Ekonomiden** eğitim sistemlerinin tarihsel dönüşümünü ve kaynak dağılımını inceler.

Öğretimin en temel ilkeleri aslında sezgiseldir ama bilimsel kanıtlarla doğrulanmıştır: **Bilinenden bilinmeyene**, **basitten karmaşığa**, **somuttan soyuta** ve **yakından uzağa** ilerlemek [@senemoglu-2020]. Sıfırdan başlayan birine doğrudan ağır kuramsal jargon yüklemek yerine önce somut bir günlük örnek sunmak, beynin yeni bilgiyi eski bilgiye bağlamasını sağlar.`,
      keyPoints: [
        'Eğitim bilimleri, öğrenme ve öğretme pratiklerini psikoloji, sosyoloji, felsefe, tarih ve ekonomiyle birlikte inceleyen uygulamalı bir alandır.',
        'Etkili öğretim somuttan soyuta, bilinenden bilinmeyene ve basitten karmaşığa doğru ilerler.',
      ],
    },
    {
      level: 201,
      title: 'Üç Büyük Öğretim Çerçevesi: Bloom, Bruner ve Vygotsky',
      body: `Bu sitenin (Agora 101) tasarımının da temelini oluşturan üç klasik öğretim ilkesi, modern eğitim bilimlerinin omurgasıdır:

1. **[[bloom-taksonomisi|Yenilenmiş Bloom Taksonomisi]] (Anderson & Krathwohl):** Öğrenme tek düze “ezberleme” değildir; altı basamaklı bir bilişsel derinleşme merdivenidir [@anderson-krathwohl-2001]: **Hatırlama → Anlama → Uygulama → Analiz → Değerlendirme → Yaratma**. Bir kavramın tanımını ezberlemek (*Hatırlama*) ilk basamaktır; onu yeni bir günlük örneğe uyarlamak (*Uygulama*) veya iki rakip kuramı eleştirel olarak kıyaslamak (*Değerlendirme*) çok daha üst düzey öğrenmedir.
2. **[[sarmal-mufredat|Sarmal Müfredat]] (Jerome Bruner):** Bruner ünlü *Eğitim Süreci* eserinde, herhangi bir konunun dürüst ve anlaşılır bir biçimde her aşamada öğretilebileceğini savundu [@bruner-1960]. Sarmal programda önemli bir kavram (ör. “iktidar” veya “kültür”) bir kez işlenip bırakılmaz; önce sade 101 düzeyinde tanınır, ardından 201, 301 ve 401 düzeylerinde artan derinlikle yeniden ele alınır.
3. **[[yga-scaffolding|Yakınsal Gelişim Alanı (ZPD) ve Yapı İskelesi]] (Lev Vygotsky):** Vygotsky, gerçek öğrenmenin öğrencinin tek başına kolayca yaptığı işlerde değil, bir rehberin veya nitelikli materyalin desteğiyle (*scaffolding / yapı iskelesi*) ulaşabildiği o kritik gelişim aralığında gerçekleştiğini gösterdi [@vygotsky-1978]. Öğrenen ustalaştıkça yapı iskelesi kademeli olarak geri çekilir.`,
      keyPoints: [
        'Bloom Taksonomisi, ezberden analize ve eleştirel değerlendirmeye uzanan bilişsel basamakları tanımlar.',
        'Sarmal müfredat (Bruner) ve yapı iskelesi (Vygotsky), sıfırdan uzmanlığa geçişin bilimsel yol haritasıdır.',
      ],
    },
    {
      level: 301,
      title: 'Öğrenme Kuramları: Davranışçılık, Bilişselcilik ve Yapılandırmacılık',
      body: `20. yüzyıl boyunca eğitim bilimleri “öğrenme tam olarak nedir?” sorusuna üç büyük paradigma üzerinden yanıt aradı [@seifert-sutton-2009|Bölüm 2] [@woolfolk-2019]:

- **Davranışçılık (Skinner, Thorndike):** Öğrenmeyi gözlemlenebilir davranış değişikliği ve [[kosullanma|pekiştirme]] ile açıklar. Tekrar, anında geri bildirim ve küçük adımlarla ilerleme (programlı öğretim) bu gelenekten gelir.
- **Bilişselcilik (Piaget, Bilgi İşleme Kuramı):** Zihni kara kutu değil; bilgiyi kodlayan, şemalar kuran ve uzun süreli belleğe yerleştiren aktif bir sistem olarak görür. Yeni bilgi mevcut zihinsel şemalara ya *özümsenir* ya da şemayı *uyumsama* yoluyla dönüştürür.
- **Yapılandırmacılık (Vygotsky, Bruner, Dewey):** Bilgi öğretmenden öğrencinin kafasına kopyalanan bir dosya değildir; öğrenen, önceki deneyimleri, dil ve toplumsal etkileşim yoluyla anlamı **aktif olarak inşa eder** [@dewey-1916] [@vygotsky-1978].`,
      keyPoints: [
        'Davranışçılık pekiştirme ve pratik alışkanlıklarda, bilişselcilik bellek ve şema kurmada, yapılandırmacılık ise derin anlamlandırma ve problem çözmede güçlüdür.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Rehberli Öğretim mi, Tamamen Serbest Keşif mi?',
      body: `Eğitim bilimlerinin en canlı çağdaş tartışmalarından biri, **doğrudan/yapılandırılmış öğretim** ile **tamamen serbest keşfederek öğrenme** arasındaki dengedir. John Dewey’nin deneyime dayalı aktif öğrenme çağrısı [@dewey-1916] [@sep-education-philosophy] bazen yanlış yorumlanarak “öğrenciye hiçbir rehberlik vermeden her şeyi kendi bulsun” anlayışına indirgenebilmektedir.

Oysa bilişsel psikoloji araştırmaları (ör. John Sweller’ın [[bilissel-yuk|Bilişsel Yük Kuramı]] [@sweller-1988]), konuya **sıfırdan başlayan acemi öğrenenlerin** tamamen rehbersiz bırakıldığında çalışma belleklerinin aşırı yüklendiğini ve öğrenmenin aksadığını göstermektedir. İleri düzey pedagoji bu ikiliği **“uzmanlık tersine dönme etkisi” (expertise reversal effect)** ile çözer: 101 düzeyinde açık anlatım, çözümlü örnekler ve güçlü yapı iskelesi en etkilidir; 301–401 düzeyinde uzmanlaştıkça açık uçlu araştırma, vaka analizi ve bağımsız sentez öne geçer.`,
      keyPoints: [
        'Acemi öğrenenler için yüksek rehberlik ve açık örnekler, ileri düzey öğrenenler içinse bağımsız problem çözme daha etkilidir.',
        'İyi bir eğitim platformu, öğrenenin seviyesine göre yapı iskelesini kademeli olarak azaltır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bisiklet Sürmeyi Öğrenmek ve “Yapı İskelesi”',
    content:
      'Çocuğa bisiklet sürmeyi öğretirken ona önce 300 sayfalık fizik ve denge kılavuzu vermezsiniz; doğrudan otoyola da çıkarmazsınız. Önce denge tekerlekleri takılır veya selesinden tutularak kısa mesafe koşulur (yapı iskelesi / scaffolding). Çocuk dengeyi kurdukça elinizi yavaşça bırakırsınız. Eğitim bilimlerinde iyi bir 101→401 müfredatı tam olarak bu desteği doğru anda verip doğru anda çekme sanatıdır.',
  },
  comparisons: [
    {
      leftTitle: 'Doğrusal Müfredat',
      rightTitle: 'Sarmal Müfredat (Bruner)',
      rows: [
        { criterion: 'Konu Akışı', left: 'Bir konu bir kez derinlemesine işlenir ve kapatılır', right: 'Temel kavramlar basitten karmaşığa her seviyede artan derinlikle yeniden döner' },
        { criterion: 'Acemiye Etkisi', left: 'İlk karşılaşmada aşırı kavram yükü yaratabilir', right: 'Önce sağlam sezgi kurar, sonra kuramsal katmanları üstüne ekler' },
        { criterion: 'Kalıcılık', left: 'Tekrar az olduğu için unutma riski yüksektir', right: 'Aralıklı tekrar ve bağlantılı şema kurma sayesinde kalıcılık yüksektir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Jerome Bruner’in “sarmal müfredat” ilkesi aşağıdakilerden hangisini savunur?',
      options: [
        'Karmaşık konuların yalnızca doktora düzeyinde anlatılmasını',
        'Temel kavramların önce sade biçimde sunulup ileri aşamalarda artan derinlikle yeniden ele alınmasını',
        'Derslerin yalnızca yazılı sınavlarla ölçülmesini',
        'Tüm öğrencilere aynı anda rehbersiz deney yaptırılmasını',
      ],
      correctIndex: 1,
      explanation:
        'Bruner (1960), temel fikirlerin önce sezgisel ve yalın biçimde öğretilip sonraki aşamalarda daha karmaşık ve kuramsal katmanlarla genişletilmesini (sarmal müfredat) önermiştir.',
    },
    {
      question: 'Vygotsky’ye göre öğrenenin tek başına zorlandığı ama bir rehber veya yapı iskelesi desteğiyle başarabileceği en verimli gelişim bölgesine ne ad verilir?',
      options: [
        'Yakınsal Gelişim Alanı (ZPD)',
        'Bilişsel Çelişki',
        'Örtük Müfredat',
        'Fırsat Maliyeti',
      ],
      correctIndex: 0,
      explanation:
        'Yakınsal Gelişim Alanı (Zone of Proximal Development), bireyin bağımsız düzeyi ile rehberli potansiyel düzeyi arasındaki en etkili öğrenme alanıdır.',
    },
    {
      question: 'Yenilenmiş Bloom Taksonomisi’nde bir öğrencinin iki farklı sosyoloji kuramını güçlü ve zayıf yönleriyle kıyaslayıp yargıya varması hangi basamağa karşılık gelir?',
      options: ['Hatırlama', 'Değerlendirme (ve Analiz)', 'Klasik koşullanma', 'Duyum'],
      correctIndex: 1,
      explanation:
        'Kuramları ölçütlere göre kıyaslamak ve kanıta dayalı eleştirel yargı üretmek Bloom Taksonomisi’nin üst düzey Analiz ve Değerlendirme basamaklarına girer.',
    },
  ],
  citations: [
    {
      refId: 'seifert-sutton-2009',
      usedFor: 'Eğitim psikolojisi ve öğrenme kuramlarının (davranışçılık, bilişselcilik, yapılandırmacılık) genel giriş omurgası (Katman 101 & 301).',
    },
    {
      refId: 'senemoglu-2020',
      usedFor: 'Öğretim ilkeleri (bilinenden bilinmeyene, basitten karmaşığa, somuttan soyuta) ve program temelleri (Katman 101).',
    },
    {
      refId: 'anderson-krathwohl-2001',
      usedFor: 'Yenilenmiş Bloom Taksonomisi’nin altı bilişsel süreç basamağı (Katman 201 & Quiz).',
    },
    {
      refId: 'bruner-1960',
      usedFor: 'Sarmal müfredat (spiral curriculum) kavramı ve temel fikirlerin kademeli derinleştirilmesi (Katman 201 & Karşılaştırma).',
    },
    {
      refId: 'vygotsky-1978',
      usedFor: 'Yakınsal Gelişim Alanı (ZPD) ve sosyokültürel öğrenme çerçevesi (Katman 201–301).',
    },
    {
      refId: 'dewey-1916',
      usedFor: 'Deneyime ve problem çözmeye dayalı aktif öğrenme yaklaşımı (Katman 301–401).',
    },
    {
      refId: 'sweller-1988',
      usedFor: 'Acemi öğrenenlerde bilişsel yük ve rehberli öğretim gereksinimi (Katman 401).',
    },
    {
      refId: 'sep-education-philosophy',
      usedFor: 'Eğitimin amaçları ve eğitim felsefesi tartışmaları için hakemli açık erişim kaynak (Bölüm 1 & 4).',
    },
    {
      refId: 'woolfolk-2019',
      usedFor: 'Öğrenme kuramları (davranışçılık, bilişselcilik, yapılandırmacılık) ve bellek süreçlerinin eğitimdeki uygulaması (Bölüm 1 & 3).',
    },
  ],
  textbooks: [
    {
      author: 'Kelvin Seifert & Rosemary Sutton',
      title: 'Educational Psychology (Açık Erişim Ders Kitabı)',
      level: '101–201',
      note: 'Öğrenme kuramları, öğretim stratejileri ve değerlendirme üzerine ücretsiz üniversite 101 kaynağı.',
    },
    {
      author: 'Nuray Senemoğlu',
      title: 'Gelişim, Öğrenme ve Öğretim: Kuramdan Uygulamaya',
      level: '101–201',
      note: 'Türkçe literatürde eğitim bilimleri ve öğretim ilkelerinin en kapsamlı temel ders kitabı.',
    },
  ],
};

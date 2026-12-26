export default {
  id: 'sosyoloji-101',
  courseCode: 'SOS-101',
  discipline: 'sosyoloji',
  level: 101,
  order: 1,
  readMinutes: 7,
  title: 'Sosyoloji 101: Sosyolojik İmgelem ve Toplum',
  subtitle: 'Bireysel hayatlarımızı şekillendiren görünmez toplumsal örüntüleri görmek',
  summary:
    'Sosyoloji, insan davranışını yalnızca kişisel tercihlerle değil, içinde yaşadığımız toplumsal yapılar, kurumlar ve tarihsel koşullarla birlikte okumayı öğreten bilim dalıdır.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['toplumsal-normlar-ve-tabakalasma', 'sosyoloji-kuramlari', 'sosyal-psikoloji', 'antropoloji-101'],
  tags: ['sosyoloji', '101', 'sosyolojik imgelem', 'toplumsal yapı', 'durkheim'],
  learningOutcomes: [
    'C. Wright Mills’in “sosyolojik imgelem” kavramını kişisel sıkıntı ve kamusal mesele ayrımıyla açıklayabilmek',
    'Émile Durkheim’ın “sosyal olgu” tanımını gündelik örneklerle ilişkilendirebilmek',
    'Yapı (structure) ve faillik (agency) arasındaki gerilimi kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Sosyolojik Bakış Nedir?',
      body: `Sosyoloji 101 derslerinin ilk haftasında öğrencilere şu temel beceri kazandırılır: **“Tanıdık olanı yabancılaştırmak.”** Her gün yaptığımız ve bize tamamen “doğal” görünen şeylere —evlenme biçimimiz, giyim tarzımız, üniversite okuma arzumuz, hatta depresyon veya yalnızlık deneyimimiz— bir adım geri çekilip “Neden böyle?” diye sormak.

Amerikalı sosyolog C. Wright Mills bu bakış açısına [[sosyolojik-imgelem|sosyolojik imgelem]] adını verdi [@mills-1959|Bölüm 1]. Mills’in meşhur ayrımı son derece yalındır:
- 100.000 kişilik bir şehirde yalnızca **1 kişi işsizse**, bu büyük ihtimalle o kişinin becerileri, karakteri veya seçimleriyle ilgili **kişisel bir sıkıntıdır**.
- Ama 50 milyonluk bir ülkede **10 milyon kişi aynı anda işsizse**, çözümü bireylerin özgeçmişinde aramak yetersizdir; karşımızda ekonomik ve kurumsal yapıyı ilgilendiren **kamusal bir mesele** vardır.

Sosyoloji tam olarak bireyin kendi küçük yaşam öyküsü (biyografi) ile büyük toplumsal düzen (tarih ve yapı) arasındaki bu kesişimi inceler.`,
      keyPoints: [
        'Sosyoloji, sıradan ve doğal görünen gündelik pratiklerin ardındaki toplumsal kalıpları ortaya çıkarır.',
        'Sosyolojik imgelem, kişisel sıkıntılar ile kamusal/yapısal meseleler arasındaki bağlantıyı kurar.',
      ],
    },
    {
      level: 201,
      title: 'Sosyal Olgular, Yapı ve Faillik',
      body: `Sosyolojinin kurucularından Émile Durkheim, bu disiplinin konusunu [[sosyal-olgu|sosyal olgular]] olarak tanımladı [@durkheim-1895|Bölüm 1]. Sosyal olgu, siz doğmadan önce de var olan, sizden bağımsız işleyen ve davranışlarınız üzerinde görünmez bir baskı kuran kalıplardır: Konuştuğunuz Türkçe, kullandığınız para birimi, trafik kuralları veya düğün törenleri birer sosyal olgudur. Bunları tek başınıza icat etmediniz ve uymadığınızda toplumsal yaptırımlarla (ayıplama, dışlanma veya yasal ceza) karşılaşırsınız [@openstax-soc-3e|Bölüm 1].

Buradan sosyolojinin en temel tartışması doğar: **Yapı mı belirleyicidir, yoksa bireyin özgür iradesi (faillik / agency) mi?**
- **Yapı (Structure):** Sınıf, cinsiyet rolleri, eğitim sistemi, ekonomi gibi bireyin seçeneklerini sınırlayan veya açan çerçeveler.
- **Faillik (Agency):** Bireylerin düşünme, direnme, seçim yapma ve kuralları değiştirme kapasitesi.

Çağdaş sosyoloji (örneğin Anthony Giddens’ın *yapılaşma kuramı* [@giddens-sutton-2021]) ikisini birbirinden ayırmaz: Dil kuralları (yapı) konuşmamızı sınırlar ama aynı zamanda iletişim kurmamızı mümkün kılar; biz konuştukça da dili zaman içinde değiştiririz (faillik).`,
      keyPoints: [
        'Sosyal olgular bireyin dışındadır ve zorlayıcı bir etki yaratır.',
        'Toplumsal yapı bizi yalnızca kısıtlamaz, aynı zamanda eylemde bulunmamızı mümkün kılar.',
      ],
    },
    {
      level: 301,
      title: 'Sosyolojinin Doğuşu ve Üç Ana Gelenek',
      body: `Sosyoloji 19. yüzyılda üç büyük altüst oluşa yanıt olarak doğdu: **Sanayi Devrimi** (köylerden fabrikalara kitlesel göç), **Fransız Devrimi** (monarşiden yurttaşlık ve demokrasiye geçiş) ve **Aydınlanma** (bilimsel aklın yükselişi). Geleneksel bağlar çözülürken “Bu yeni modern toplum nasıl bir arada duracak?” sorusu ilk sosyologları harekete geçirdi.

Üniversite 101 kitaplarında sosyoloji kuramları genellikle üç büyük perspektif altında özetlenir [@openstax-soc-3e|Bölüm 1.3]:
1. **İşlevselcilik (Durkheim, Parsons):** Toplumu organları birbirine bağlı bir canlı organizmaya benzetir; her kurumun toplumsal düzeni korumada bir işlevi vardır.
2. **Çatışma Kuramı (Marx, Dahrendorf):** Toplumu uyumdan çok kıt kaynaklar, sınıf ve güç mücadelesi alanı olarak görür.
3. **Sembolik Etkileşimcilik (Mead, Goffman):** Büyük yapılardan ziyade insanların yüz yüze etkileşimde ürettiği semboller, roller ve gündelik anlamlar üzerine odaklanır.`,
      keyPoints: [
        'Sosyoloji, modernleşmenin ve sanayileşmenin yarattığı toplumsal krizleri anlama çabasından doğmuştur.',
        'İşlevselcilik, Çatışma Kuramı ve Sembolik Etkileşimcilik sosyolojinin üç temel okuma merceğidir.',
      ],
    },
    {
      level: 401,
      title: 'İleri Düzey: İntihar Çalışması ve İstatistiksel Sosyoloji',
      body: `Sosyolojinin gücünü en çarpıcı biçimde gösteren klasik çalışma, Durkheim’ın 1897 tarihli *İntihar* kitabıdır [@durkheim-1897]. İntihar ilk bakışta tamamen bireysel ve psikolojik bir karar gibi görünür. Ancak Durkheim Avrupa ülkelerinin resmi istatistiklerini incelediğinde intihar oranlarının toplumdan topluma, medeni duruma, ekonomik kriz dönemlerine ve toplumsal bütünleşme düzeyine göre şaşırtıcı biçimde düzenli seyrettiğini keşfetti.

Durkheim bu bulgudan yola çıkarak toplumsal bağların aşırı zayıflamasının (**bencil intihar**) veya kriz dönemlerinde normların çökmesinin (**anomik intihar**) oranları artırdığını gösterdi. Bugün sosyoloji aynı mantığı obezite, boşanma oranları, üniversite başarısı veya siyasal kutuplaşma gibi konularda ileri istatistiksel modeller ve nitel saha çalışmalarıyla sürdürmektedir.`,
      keyPoints: [
        'En kişisel görünen davranışlar bile toplumsal ölçekte incelendiğinde sistematik örüntüler sergiler.',
        'Durkheim’ın İntihar çalışması, kuram ile ampirik veriyi birleştiren ilk modern sosyoloji modelidir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Asansörde Nereye Bakarsınız?',
    content:
      'Yabancılarla dolu bir asansöre bindiğinizde neredeyse herkes kapıya döner, kat numaralarını izler ve sessiz kalır. Kimse asansörün arkasına dönüp diğer yolcuların gözlerinin içine bakmaz. Oysa bunu yasaklayan hiçbir kanun yoktur! İşte bu yazılı olmayan kural, Erving Goffman’ın “sivil kayıtsızlık” (civil inattention) dediği sosyolojik normdur: Kalabalık modern kentlerde başkalarının varlığını tanır ama kişisel alanına saygı göstermek için bakışımızı kaçırırız.',
  },
  comparisons: [
    {
      leftTitle: 'Psikoloji',
      rightTitle: 'Sosyoloji',
      rows: [
        { criterion: 'Ana Analiz Birimi', left: 'Bireyin zihni, beyni, kişiliği ve davranışı', right: 'Gruplar, kurumlar, toplumsal sınıflar ve toplumun geneli' },
        { criterion: 'İşsizlik Örneğine Bakışı', left: 'İşsizliğin bireyde yarattığı stres, özgüven kaybı ve başa çıkma', right: 'İşsizliğin eğitim, sektör, bölge ve sınıf yapısıyla ilişkisi' },
        { criterion: 'Temel Yöntemler', left: 'Laboratuvar deneyleri, psikometrik testler, klinik gözlem', right: 'Büyük ölçekli anketler, saha etnografisi, kurumsal ve tarihsel analiz' },
      ],
    },
  ],
  quiz: [
    {
      question: 'C. Wright Mills’in “sosyolojik imgelem” kavramı en iyi nasıl özetlenir?',
      options: [
        'Gelecekteki ütopik toplumları hayal etme sanatı',
        'Kişisel yaşam deneyimleri ile geniş toplumsal ve tarihsel yapılar arasındaki bağı görebilme',
        'İnsanların psikolojik test skorlarını yorumlama',
        'Sadece kırsal toplulukları inceleme',
      ],
      correctIndex: 1,
      explanation:
        'Sosyolojik imgelem, bireysel sıkıntılarımızı (ör. işsizlik, boşanma) daha büyük toplumsal, ekonomik ve tarihsel süreçler içinde konumlandırma becerisidir.',
    },
    {
      question: 'Aşağıdakilerden hangisi Durkheim’ın “sosyal olgu” tanımına en uygun örnektir?',
      options: [
        'Bir kişinin gece gördüğü rastgele bir rüya',
        'Toplumda ortak olarak kullanılan dil ve hukuk kuralları',
        'Hava sıcaklığının 25 derece olması',
        'Bir atomun elektron sayısı',
      ],
      correctIndex: 1,
      explanation:
        'Dil ve hukuk bireyden önce var olan, bireyin dışındaki ve davranışları yönlendiren/zorlayan toplumsal olgulardır.',
    },
    {
      question: 'Toplumun farklı kurumlarının bir organizmanın organları gibi düzeni sürdürmeye katkı sunduğunu savunan yaklaşım hangisidir?',
      options: ['Çatışma Kuramı', 'İşlevselcilik', 'Sembolik Etkileşimcilik', 'Tarihsel Materyalizm'],
      correctIndex: 1,
      explanation:
        'İşlevselcilik (Fonksiyonalizm), toplumsal kurumların (aile, eğitim, hukuk) istikrar ve bütünleşme için hangi işlevleri yerine getirdiğine odaklanır.',
    },
  ],
  citations: [
    {
      refId: 'openstax-soc-3e',
      usedFor: 'Sosyoloji 101 müfredat omurgası, üç ana kuramsal perspektif ve temel kavramlar (Katman 101–301).',
    },
    {
      refId: 'mills-1959',
      usedFor: '“Sosyolojik imgelem”, kişisel sıkıntı ile kamusal mesele ayrımı ve işsizlik örneği (Katman 101).',
    },
    {
      refId: 'durkheim-1895',
      usedFor: '“Sosyal olgu” (fait social) kavramının dışsallık ve zorlayıcılık ölçütleri (Katman 201).',
    },
    {
      refId: 'durkheim-1897',
      usedFor: 'İntihar oranlarının toplumsal bütünleşme ve anomi ile istatistiksel analizi (Katman 401).',
    },
    {
      refId: 'giddens-sutton-2021',
      usedFor: 'Yapı–faillik ilişkisi (yapılaşma kuramı) ve modernleşme dinamikleri (Katman 201–301).',
    },
    {
      refId: 'goffman-1963',
      usedFor: 'Günlük Hayat kutusundaki asansör ve “sivil kayıtsızlık” (civil inattention) analizi.',
    },
  ],
  textbooks: [
    {
      author: 'Anthony Giddens & Philip W. Sutton',
      title: 'Sosyoloji',
      level: '101–201',
      note: 'Dünya genelinde üniversite Sosyoloji 101 derslerinin en kapsamlı ve anlaşılır temel ders kitabı.',
    },
    {
      author: 'C. Wright Mills',
      title: 'Toplumbilimsel Düşün (The Sociological Imagination)',
      level: '101–201',
      note: 'Sosyolojik düşünme alışkanlığını kazanmak için okunması gereken klasik başlangıç metni.',
    },
    {
      author: 'John J. Macionis',
      title: 'Sosyoloji',
      level: '101',
      note: 'Görseller, günlük örnekler ve karşılaştırmalı tablolarla zenginleştirilmiş 101 kaynağı.',
    },
  ],
};

export default {
  id: 'toplumsal-normlar-ve-tabakalasma',
  courseCode: 'SOS-201',
  discipline: 'sosyoloji',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Toplumsal Normlar, Kurumlar ve Tabakalaşma',
  subtitle: 'Sosyalleşme süreci, statü-rol ilişkisi ve toplumsal eşitsizliğin mekanizmaları',
  summary:
    'Bir bebek nasıl toplumun üyesine dönüşür? Kurallar nasıl işler ve toplum neden servet, eğitim ve statü bakımından katmanlara ayrılır? Sosyolojinin yapı taşlarını keşfedin.',
  prerequisites: ['sosyoloji-101'],
  relatedArticles: ['sosyoloji-kuramlari', 'ekonomi-101', 'siyaset-bilimi-101'],
  tags: ['normlar', 'sosyalleşme', 'tabakalaşma', 'kültürel sermaye', 'sınıf'],
  learningOutcomes: [
    'Sosyalleşme sürecini ve temel sosyalleşme kurumlarını açıklayabilmek',
    'Değerler, normlar (örf, âdet, hukuk) ve yaptırımlar arasındaki farkları gösterebilmek',
    'Toplumsal tabakalaşma sistemlerini ve dikey hareketlilik kavramını analiz edebilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Kuralları Nasıl Öğreniriz?',
      body: `Hiç kimse sıraya girmeyi, misafire çay ikram etmeyi veya bir iş görüşmesinde nasıl giyinileceğini genetik olarak bilerek doğmaz. Tüm bunları [[sosyallesme|sosyalleşme]] adı verilen ömür boyu süren bir öğrenme sürecinde kazanırız. İlk öğretmenimiz **aile**, ardından **okul**, **akran grupları**, **işyeri** ve günümüzde giderek daha güçlü biçimde **dijital medya**dır.

Bu süreçte iki temel kavramı içselleştiririz:
- **Değerler:** Bir toplumun neyi “iyi, doğru, arzu edilir” gördüğüne dair soyut ilkeler (ör. dürüstlük, misafirperverlik, özgürlük).
- **[[toplumsal-norm|Normlar]]:** Bu değerlerin günlük davranış kuralına dönüşmüş halidir [@openstax-soc-3e|Bölüm 3]. Sosyolog William Graham Sumner normları ağırlığına göre üçe ayırır [@sumner-1906]: *Halk yordamları / görgü kuralları* (yüksek sesle konuşmamak), *ahlaki örf ve töreler* (yalan söylememek) ve *yazılı yasalar* (vergi kaçırmamak).`,
      keyPoints: [
        'Sosyalleşme yalnızca çocuklukta bitmez; yeni bir mesleğe veya ülkeye geçince yeniden sosyalleşiriz.',
        'Değerler soyut ideallerdir; normlar ise o değerleri koruyan somut davranış kurallarıdır.',
      ],
    },
    {
      level: 201,
      title: 'Statü, Rol ve Toplumsal Tabakalaşma',
      body: `Toplum içinde her bireyin işgal ettiği konumlara **statü** (anne, öğrenci, doktor, kiracı), bu konumlardan beklenen davranışlara ise **rol** denir. Bazı statüler doğuştan gelir (*verili statü*: yaş, doğulan aile), bazıları ise çaba ve koşullar sonucu edinilir (*kazanılmış statü*: mühendis, sporcu). İki rolün beklentisi çakıştığında (örneğin acil işi olan bir çalışanın aynı anda çocuğunun okul gösterisine yetişmek zorunda kalması) **rol çatışması** doğar.

Toplumlar yalnızca yatay rollerden oluşmaz; aynı zamanda dikey bir hiyerarşiye sahiptir. Buna [[tabakalasma|toplumsal tabakalaşma]] denir [@openstax-soc-3e|Bölüm 9]. Tarih boyunca dört ana tabakalaşma biçimi görülmüştür: Kölelik, kast sistemi (doğuştan kapalı), zümre/feodal sistem ve modern **sınıf sistemi** [@giddens-sutton-2021]. Modern sınıf sistemi hukuken açık olsa da (bireyler eğitim veya girişimle sınıf atlayabilir — *dikey toplumsal hareketlilik*), gerçekte doğulan ailenin olanakları yaşam şanslarını hâlâ güçlü biçimde belirler.`,
      keyPoints: [
        'Statü toplumsal konumdur; rol o konumdan beklenen davranış kalıbıdır.',
        'Tabakalaşma bireysel yetenek farkı değil, kuşaktan kuşağa aktarılabilen yapısal bir eşitsizlik sistemidir.',
      ],
    },
    {
      level: 301,
      title: 'Eşitsizliğin Çok Boyutluluğu: Marx, Weber ve Bourdieu',
      body: `Sosyoloji kuramcıları eşitsizliğin kaynağını farklı açılardan açıklar:
- **Karl Marx:** Temel ayrım üretim araçlarına (fabrika, toprak, sermaye) sahip olanlar (*burjuvazi*) ile emeğini satmak zorunda kalanlar (*proletarya*) arasındadır [@sep-marx].
- **Max Weber:** Sınıf yalnızca ekonomik değildir. Tabakalaşmanın üç bağımsız boyutu vardır: **Sınıf** (ekonomik servet), **Statü** (toplumsal saygınlık/prestij) ve **Parti** (siyasal güç) [@sep-weber]. Örneğin saygın bir akademisyen yüksek statüye ama orta düzey gelire sahip olabilir.
- **Pierre Bourdieu:** Ekonomik sermayenin yanına **sosyal sermaye** (tanıdık ağı/network) ve [[kulturel-sermaye|kültürel sermayeyi]] (diploma, dil becerisi, sanat ve kurumsal görgü bilgisi) ekledi [@bourdieu-1979]. Eğitim sistemi çoğu zaman farkında olmadan üst sınıfların kültürel kodlarını ödüllendirerek eşitsizliği yeniden üretir.`,
      keyPoints: [
        'Weber, eşitsizliği tek boyutlu ekonomiden çıkarıp sınıf–statü–güç üçlüsüne taşıdı.',
        'Bourdieu, kültürel ve sosyal sermayenin ekonomik avantaj kadar belirleyici olduğunu gösterdi.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Meritokrasi Miti ve Kesişimsellik',
      body: `Modern toplumlar kendilerini sık sık **meritokrasi** (yalnızca liyakat ve çabaya dayalı düzen) olarak tanımlar. Ancak Michael Sandel [@sandel-2020] ve Thomas Piketty gibi çağdaş düşünürler, başlangıç çizgisi eşit olmayan bir yarışta “liyakat” söyleminin kazananlarda kibir, kaybedenlerde ise kişisel yetersizlik hissi yaratabildiğini vurgular.

İleri düzey tabakalaşma analizinde **kesişimsellik (intersectionality)** yaklaşımı da merkezi bir yer tutar: Sınıf, toplumsal cinsiyet, etnik köken, yaş ve coğrafi bölge birbirinden bağımsız değil, birbirini katlayarak etkileyen katmanlardır. Kırsal bir bölgede yaşayan düşük gelirli bir kadının karşılaştığı engeller, bu kategorilerin basit toplamından farklı, özgün bir yapı oluşturur.`,
      keyPoints: [
        'Eğitim hem toplumsal hareketliliğin en güçlü aracı hem de mevcut eşitsizliklerin yeniden üretim alanı olabilir.',
        'Kesişimsellik, farklı eşitsizlik eksenlerinin bir arada nasıl işlediğini analiz eder.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Mülakatta “Kültürel Sermaye” Nasıl Görünür?',
    content:
      'Aynı üniversiteden aynı not ortalamasıyla mezun olan iki aday bir iş görüşmesine girer. Biri çocukluğundan beri yabancı dil konuşulan, kitap okunan ve kurumsal iş ortamının yazılı olmayan nezaket kodlarına aşina bir evde büyümüştür; diğerinin böyle bir çevresi olmamıştır. Özgeçmişleri aynı görünse de konuşma özgüveni, referans ağı ve kültürel referanslar mülakat sonucunu belirleyebilir. Bourdieu’nün “kültürel sermaye” dediği tam olarak budur.',
  },
  comparisons: [
    {
      leftTitle: 'Kapalı Sistem (Kast / Zümre)',
      rightTitle: 'Açık Sistem (Modern Sınıf)',
      rows: [
        { criterion: 'Konumun Kaynağı', left: 'Doğuştan (verili statü)', right: 'Kısmen doğuştan, kısmen eğitim ve gelirle (kazanılmış)' },
        { criterion: 'Toplumsal Hareketlilik', left: 'Neredeyse imkânsız veya yasak', right: 'Hukuken açık, pratikte fırsat eşitliğine bağlı' },
        { criterion: 'Meşruiyet Dayanağı', left: 'Gelenek, din veya hukuki ayrıcalık', right: 'Piyasa başarısı ve liyakat (meritokrasi) ideali' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Max Weber’e göre toplumsal tabakalaşmayı belirleyen üç boyut hangileridir?',
      options: [
        'Aile, okul ve medya',
        'Sınıf (servet), statü (saygınlık) ve parti (siyasal güç)',
        'Birey, grup ve kültür',
        'Tarım, sanayi ve hizmet',
      ],
      correctIndex: 1,
      explanation:
        'Weber, Marx’ın yalnızca ekonomik sınıf vurgusunu genişleterek statü (prestij) ve siyasal gücün (parti) de bağımsız tabakalaşma eksenleri olduğunu göstermiştir.',
    },
    {
      question: 'Eğitim diploması, yabancı dil hâkimiyeti ve kurumsal nezaket kodlarını bilme avantajı Bourdieu’nün hangi kavramıyla açıklanır?',
      options: ['Anomi', 'Kültürel sermaye', 'Klasik koşullanma', 'Anakronizm'],
      correctIndex: 1,
      explanation:
        'Kültürel sermaye, doğrudan nakit para olmasa bile toplumsal statü ve ekonomik avantaja dönüşebilen bilgi, beceri, beğeni ve diplomaları kapsar.',
    },
  ],
  citations: [
    {
      refId: 'openstax-soc-3e',
      usedFor: 'Sosyalleşme, statü–rol çatışması ve toplumsal tabakalaşma sistemleri (Katman 101–201).',
    },
    {
      refId: 'sumner-1906',
      usedFor: 'Normların halk yordamları (folkways) ve ahlaki örf/töreler (mores) ayrımı (Katman 101).',
    },
    {
      refId: 'sep-marx',
      usedFor: 'Üretim araçları mülkiyeti ve sınıf çatışması analizi (Katman 301).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Çok boyutlu tabakalaşma: sınıf, statü ve parti ayrımı (Katman 301).',
    },
    {
      refId: 'bourdieu-1979',
      usedFor: 'Kültürel sermaye, sosyal sermaye ve eşitsizliğin kültürel yeniden üretimi (Katman 301 & Günlük Hayat).',
    },
    {
      refId: 'sandel-2020',
      usedFor: 'Meritokrasi idealinin toplumsal eleştirisi (Bölüm 4).',
    },
    {
      refId: 'giddens-sutton-2021',
      usedFor: 'Tarihsel tabakalaşma biçimleri (kölelik, kast, zümre, modern sınıf) ve toplumsal hareketlilik (Bölüm 2).',
    },
  ],
  textbooks: [
    {
      author: 'Pierre Bourdieu',
      title: 'Ayrım: Beğeni Yargısının Toplumsal Eleştirisi',
      level: '301–401',
      note: 'Kültürel zevklerin sınıf yapısıyla nasıl örtüştüğünü gösteren dönüm noktası niteliğinde araştırma.',
    },
    {
      author: 'Göran Therborn',
      title: 'Eşitsizlik Öldürür',
      level: '201–301',
      note: 'Yaşamsal, varoluşsal ve kaynak eşitsizliğini anlaşılır bir çerçevede özetler.',
    },
  ],
};

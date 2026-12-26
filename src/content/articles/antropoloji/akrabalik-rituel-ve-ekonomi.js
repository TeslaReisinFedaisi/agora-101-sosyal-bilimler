export default {
  id: 'akrabalik-rituel-ve-ekonomi',
  courseCode: 'ANT-201',
  discipline: 'antropoloji',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Akrabalık, Ritüel ve Ekonomik Antropoloji',
  subtitle: 'İnsan toplulukları bağları, yaşam geçişlerini ve geçim kaynaklarını nasıl örgütler?',
  summary:
    'Aile yalnızca biyoloji değil, kültürel bir ağdır; ritüeller yaşam eşiklerini anlamlandırır; ekonomi ise tarih boyunca yalnızca piyasa ve paradan ibaret olmamıştır.',
  prerequisites: ['antropoloji-101'],
  relatedArticles: ['kulturel-gorecelik-ve-yapisalcilik', 'ekonomi-101', 'toplumsal-normlar-ve-tabakalasma'],
  tags: ['akrabalık', 'ritüel', 'liminalite', 'karşılıklılık', 'ekonomik antropoloji', '201'],
  learningOutcomes: [
    'Biyolojik yakınlık ile kültürel olarak kurulan akrabalık (soy, evlilik, seçilmiş akrabalık) arasındaki farkı açıklayabilmek',
    'Van Gennep ve Victor Turner’ın geçiş ritüelleri ve liminalite (eşiksellik) kavramlarını günlük törenlere uygulayabilmek',
    'Polanyi ve Sahlins’in karşılıklılık, yeniden dağıtım ve piyasa mübadelesi biçimlerini karşılaştırabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Akrabalık: Biyolojinin Ötesinde Kültürel Bağlar',
      body: `Antropoloji 201’in en şaşırtıcı bulgularından biri, “aile ve akrabalık” tanımının toplumdan topluma köklü biçimde değişmesidir [@openstax-anthro-2022|Bölüm 11] [@kottak-2021]. Tüm toplumlar üreme ve çocuk bakımıyla ilgilenir, ancak kimin “akraba” sayıldığı biyolojiden çok **kültürel kurallarla** belirlenir:

- **Soy Sistemleri:** Bazı toplumlar soyu yalnızca baba hattından (*babasoylu*), bazıları yalnızca anne hattından (*anasoylu* — ör. dayının çocuk üzerinde babadan daha fazla otoriteye sahip olduğu topluluklar), bazıları ise her iki taraftan (*iki yanlı*) izler.
- **Evlilik ve İttifak:** Pek çok kültürde evlilik yalnızca iki bireyin romantik seçimi değil, iki geniş akraba grubunu ekonomik ve siyasal olarak birbirine bağlayan bir ittifaktır.
- **Kurgusal / Seçilmiş Akrabalık:** Kirvelik, süt kardeşliği, vaftiz ebeveynliği veya modern kentlerdeki “seçilmiş aileler”, kan bağı olmadan da güçlü akrabalık yükümlülüklerinin kurulabildiğini gösterir [@eriksen-2015].`,
      keyPoints: [
        'Akrabalık salt genetik bir olgu değil, sorumluluk, miras ve dayanışma sınırlarını çizen kültürel bir sistemdir.',
      ],
    },
    {
      level: 201,
      title: 'Geçiş Ritüelleri, Liminalite ve Communitas',
      body: `İnsan toplumları doğum, ergenlik, evlilik, mezuniyet ve ölüm gibi yaşam dönemeçlerini sıradan günler gibi geçmez; onları **geçiş ritüelleriyle (rites of passage)** işaretler. Fransız halkbilimci **Arnold van Gennep**, dünya genelindeki geçiş ritüellerinin şaşırtıcı biçimde ortak üç evreden geçtiğini keşfetti [@van-gennep-1909]:

1. **Ayrılma:** Birey eski toplumsal statüsünden ve gündelik çevresinden sembolik olarak ayrılır.
2. **Eşik / [[liminalite|Liminalite]]:** Birey artık eski konumunda değildir ama henüz yeni konumuna da geçmemiştir — “ne o ne bu” (*betwixt and between*) durumunda olduğu yaratıcı ve kırılgan bir ara evrededir.
3. **Yeniden Bütünleşme:** Birey yeni statüsü, hakları ve sorumluluklarıyla topluma geri döner.

Antropolog **Victor Turner**, bu orta evreyi derinleştirerek **communitas** kavramını geliştirdi [@turner-1969]: Liminal aşamada (örneğin askerlik, hac, üniversiteye yeni başlama veya ortak bir zorlu törende) olağan sınıf ve statü hiyerarşileri geçici olarak askıya alınır ve katılımcılar arasında güçlü, eşitlikçi bir yoldaşlık duygusu doğar.`,
      keyPoints: [
        'Geçiş ritüelleri bireye ve topluma statü değişiminin gerçekleştiğini görünür ve meşru biçimde ilan eder.',
        'Liminalite, eski kimliğin çözülüp yeni kimliğin kurulduğu dönüştürücü eşik evresidir.',
      ],
    },
    {
      level: 301,
      title: 'Ekonomik Antropoloji: Piyasa Dışında Ekonomiler',
      body: `Modern iktisat ders kitapları ekonomiyi çoğunlukla fiyat, para ve piyasa üzerinden anlatır. Ekonomik antropoloji ise insanlık tarihinin büyük bölümünde malların ve emeğin piyasa dışı kurallarla dolaştığını gösterir [@openstax-anthro-2022|Bölüm 7]. **Karl Polanyi** üç ana mübadele ilkesi tanımlar [@polanyi-1944]:

1. **[[karsiliklilik|Karşılıklılık (Reciprocity)]]:** Sosyal olarak eşit aktörler arasında armağan ve yardım alışverişi [@mauss-1925]. **Marshall Sahlins** bunu üçe ayırır [@sahlins-1972]:
   - *Genelleştirilmiş karşılıklılık:* Yakın aile ve dostlar arasında anında karşılık beklemeden paylaşım (anne-babanın çocuğuna bakması).
   - *Dengeli karşılıklılık:* Eşdeğer ve belirli bir sürede karşılık beklenen hediyeleşme veya imece.
   - *Olumsuz karşılıklılık:* Yabancılarla yapılan, her tarafın karşıdakinden daha fazla çıkar sağlamaya çalıştığı pazarlık veya hile.
2. **Yeniden Dağıtım (Redistribution):** Kaynakların bir merkezde (şef, tapınak veya modern vergi devleti) toplanıp kamusal hizmet veya şölenlerle topluma geri dağıtılması.
3. **Piyasa Mübadelesi:** Mal ve hizmetlerin anonim alıcı-satıcılar arasında arz-talep fiyatıyla el değiştirmesi.`,
      keyPoints: [
        'Modern toplumlarda bile üç mübadele biçimi yan yana yaşar: Aile içinde karşılıklılık, devlette yeniden dağıtım, çarşıda piyasa.',
      ],
    },
    {
      level: 401,
      title: 'Semboller, İnanç Sistemleri ve Modern Ritüeller',
      body: `Antropoloji dini ve inanç sistemlerini “hangisi doğru?” diye teolojik açıdan değil, “topluluklar için hangi anlam, dayanışma ve kozmoloji işlevini görüyor?” sorusuyla inceler [@kottak-2021] [@openstax-anthro-2022|Bölüm 13].

Üstelik ritüeller yalnızca geleneksel tapınaklara özgü değildir. Stadyumlardaki ulusal marş törenleri, üniversite kep atma merasimleri, mahkeme salonlarındaki cüppeler ve hatta büyük teknoloji şirketlerinin ürün lansmanları modern seküler ritüellerdir. Hepsi belirli semboller, tekrar eden hareketler ve kolektif duygular aracılığıyla topluluğun ortak değerlerini tazeler.`,
      keyPoints: [
        'Ritüel yalnızca geçmişe ait bir olgu değildir; modern kurumlar, spor ve siyaset de güçlü sembolik ritüellerle işler.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Mezuniyet Töreninde Van Gennep’in Üç Aşaması',
    content:
      'Üniversite mezuniyet törenini antropolojik gözle izleyin: Öğrenciler cüppe giyerek sıradan öğrenci kimliğinden ayrılır (ayrılma), diplomalarını alıp püskülü sağdan sola çevirdikleri o kısacık sahne anında artık ne öğrenci ne de tam meslek sahibi oldukları bir eşik anı yaşarlar (liminalite) ve kepler havaya fırlatıldığında yeni statüleriyle topluma katılırlar (yeniden bütünleşme).',
  },
  comparisons: [
    {
      leftTitle: 'Genelleştirilmiş Karşılıklılık',
      rightTitle: 'Piyasa Mübadelesi',
      rows: [
        { criterion: 'İlişki Türü', left: 'Yakın akraba, dostluk, uzun süreli güven bağı', right: 'Anonim veya sözleşmeye dayalı kısa vadeli işlem' },
        { criterion: 'Karşılık Beklentisi', left: 'Anında ve eşit bedel hesaplanmaz', right: 'Fiyat bellidir; ödeme eşzamanlı veya net vadeli yapılır' },
        { criterion: 'Amaç', left: 'Toplumsal bağı ve dayanışmayı sürdürmek', right: 'Verimli ticaret ve ekonomik değer değişimi' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Victor Turner’ın geçiş ritüellerindeki “liminalite” (eşiksellik) evresinde katılımcılar arasında doğan eşitlikçi yoldaşlık duygusuna ne ad verilir?',
      options: ['Anomi', 'Communitas', 'Habitus', 'Anakronizm'],
      correctIndex: 1,
      explanation:
        'Turner (1969), liminal eşik evresinde gündelik statü farklarının geçici olarak silinmesiyle oluşan yoğun topluluk bağını communitas olarak adlandırır.',
    },
    {
      question: 'Bir ailenin çocuğuna büyümesi boyunca hiçbir fatura veya anında geri ödeme beklemeden bakması, Marshall Sahlins’in hangi kavramına örnektir?',
      options: [
        'Olumsuz karşılıklılık',
        'Genelleştirilmiş karşılıklılık',
        'Piyasa tekeli',
        'Kültürel görecelik',
      ],
      correctIndex: 1,
      explanation:
        'Sahlins (1972), yakın bağlar içinde karşılık hesabı tutulmadan yapılan paylaşımı genelleştirilmiş karşılıklılık olarak sınıflandırır.',
    },
  ],
  citations: [
    {
      refId: 'openstax-anthro-2022',
      usedFor: 'Akrabalık sistemleri, ekonomik antropoloji ve din/ritüel bölümleri için açık erişim kaynak (Bölüm 1, 3 & 4).',
    },
    {
      refId: 'kottak-2021',
      usedFor: 'Soy sistemleri, evlilik ittifakları ve inanç sistemlerinin antropolojik analizi (Bölüm 1 & 4).',
    },
    {
      refId: 'eriksen-2015',
      usedFor: 'Seçilmiş/kurgusal akrabalık ve toplumsal örgütlenme karşılaştırmaları (Bölüm 1).',
    },
    {
      refId: 'van-gennep-1909',
      usedFor: 'Geçiş ritüellerinin ayrılma–eşik–yeniden bütünleşme üçlü yapısı (Bölüm 2 & Günlük Hayat).',
    },
    {
      refId: 'turner-1969',
      usedFor: 'Liminalite ve communitas kavramları (Bölüm 2 & Quiz).',
    },
    {
      refId: 'polanyi-1944',
      usedFor: 'Karşılıklılık, yeniden dağıtım ve piyasa mübadelesi üçlü sınıflandırması (Bölüm 3).',
    },
    {
      refId: 'sahlins-1972',
      usedFor: 'Genelleştirilmiş, dengeli ve olumsuz karşılıklılık ayrımı (Bölüm 3 & Quiz).',
    },
    {
      refId: 'mauss-1925',
      usedFor: 'Armağan alışverişinin toplumsal bağ kurucu doğası (Bölüm 3).',
    },
  ],
  textbooks: [
    {
      author: 'Jennifer Hasty, David G. Lewis & Marjorie M. Snipes',
      title: 'Introduction to Anthropology (OpenStax — Bölüm 7, 11, 13)',
      level: '101–201',
      note: 'Ekonomik antropoloji, akrabalık ve ritüel konularında açık erişimli üniversite kitabı.',
    },
    {
      author: 'Victor Turner',
      title: 'Ritüel Süreci',
      level: '201–301',
      note: 'Liminalite ve communitas üzerine klasik sembolik antropoloji metni.',
    },
  ],
};

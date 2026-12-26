export default {
  id: 'tarihyazimi-ve-annales',
  courseCode: 'TAR-301',
  discipline: 'tarih',
  level: 301,
  order: 1,
  readMinutes: 8,
  title: 'Tarihyazımı Ekolleri: Ranke’den Annales ve Mikro Tarihe',
  subtitle: 'Tarih nasıl yazılır? Krallar ve savaşlar tarihinden gündelik yaşam ve uzun süreli yapılara geçiş',
  summary:
    'Tarih yalnızca geçmişte olanlar değil, o geçmişin farklı çağlarda nasıl yazıldığıdır. Pozitivist arşivcilikten Annales Okulu’nun üç zamanlı tarihine ve mikro tarihe uzanan yöntemsel devrimi inceleyin.',
  prerequisites: ['tarih-101', 'donemlendirme-ve-modern-dunya'],
  relatedArticles: ['disiplinlerarasi-sentez', 'antropoloji-101', 'sosyoloji-kuramlari'],
  tags: ['tarihyazımı', 'annales', 'braudel', 'mikro tarih', '301'],
  learningOutcomes: [
    'Tarihyazımı (historiografi) kavramını ve tarih biliminin kendi tarihini kavrayabilmek',
    'Fernand Braudel’in üç katmanlı tarihsel zaman (uzun süre, konjonktür, olay) modelini uygulayabilmek',
    'Aşağıdan tarih ve mikro tarih yaklaşımlarının sıradan insanları tarihe nasıl kattığını açıklayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Tarihyazımı Nedir?',
      body: `[[tarihyazimi|Tarihyazımı (historiografi)]], “tarih yazımının tarihi” demektir. Yani 1850’de yazılmış bir Fransız Devrimi kitabıyla 2020’de yazılmış bir Fransız Devrimi kitabının neden farklı sorular sorduğunu, farklı belgelere baktığını ve farklı aktörleri öne çıkardığını inceler.

Eskiden tarih kitapları neredeyse yalnızca krallardan, generallerden, antlaşmalardan ve savaş tarihlerinden ibaretti. 20. yüzyılda tarihçiler büyük bir soru sordu: *“Peki ya nüfusun %95’ini oluşturan çiftçiler, kadınlar, zanaatkârlar, iklim, salgın hastalıklar, yemek alışkanlıkları ve sıradan insanların korkuları nerede?”* İşte modern tarihyazımı bu sorunun peşinde devrim geçirdi.`,
      keyPoints: [
        'Tarihyazımı, tarihçilerin dönemlere göre değişen yöntem, soru ve perspektiflerini inceler.',
        '20. yüzyılda tarih, yalnızca siyasi seçkinlerin hikâyesi olmaktan çıkıp bütün toplumu kapsar hale geldi.',
      ],
    },
    {
      level: 201,
      title: '19. Yüzyıl Pozitivist Tarih ve İbn Haldun’un Erken Öngörüsü',
      body: `Modern akademik tarih 19. yüzyılda Almanya’da **Leopold von Ranke** ile profesyonelleşti. Ranke arşiv belgelerinin titiz dış/iç eleştirisini zorunlu kıldı; ancak ağırlıklı olarak devlet arşivlerine ve diplomatik/siyasi tarihe odaklandı.

Çok daha öncesinde, 14. yüzyılda **İbn Haldun** *Mukaddime*’de yalnızca olayları nakleden vakanüvisliği eleştirmiş; tarihin altında yatan toplumsal dayanışma (*asabiyet*), ekonomik üretim biçimi ve coğrafya yasalarını araştırmıştı [@ibn-haldun-1377]. Bu yönüyle İbn Haldun, 20. yüzyılın yapısal ve toplumsal tarihçiliğinin altı yüzyıl önceden habercisi sayılır.`,
      keyPoints: [
        'Ranke modern arşiv yöntemini ve dipnot disiplinini kurumsallaştırdı.',
        'İbn Haldun, yüzeydeki siyasi olayların altında derin ekonomik ve toplumsal yasalar aradı.',
      ],
    },
    {
      level: 301,
      title: 'Annales Okulu ve Fernand Braudel’in Üç Zamanı',
      body: `1929’da Fransa’da Marc Bloch [@bloch-1949] ve Lucien Febvre’nin kurduğu **Annales Okulu**, tarihyazımında bir dönüm noktası yarattı [@burke-2015]. Annales tarihçileri coğrafya, ekonomi, sosyoloji ve psikolojiyle işbirliği yaparak **“bütüncül tarih”** hedefledi.

İkinci kuşağın lideri **Fernand Braudel**, ünlü *Akdeniz* eserinde tarihsel zamanı okyanusun üç katmanına benzetti [@braudel-1949]:
1. **[[longue-duree|Uzun Süre (Longue Durée)]]:** Okyanusun derinlikleri gibi yüzyıllar boyunca çok yavaş değişen yapılar — iklim, dağlar, tarım teknolojisi, temel zihniyet kalıpları.
2. **Konjonktür (Orta Süre):** 10–50 yıllık dalgalar — ekonomik büyüme/daralma döngüleri, nüfus artışları, fiyat hareketleri.
3. **Olay Zamanı (Kısa Süre):** Okyanus yüzeyindeki köpükler gibi hızlı ve gürültülü siyasi olaylar — savaşlar, antlaşmalar, hükümdar değişiklikleri.

Braudel’e göre yalnızca yüzeydeki köpüklere (siyasi olaylara) bakan bir tarihçi, derin akıntıları (coğrafya ve ekonomi) kaçırır.`,
      keyPoints: [
        'Annales Okulu, tarihi siyaset kronolojisinden çıkarıp disiplinlerarası bir sosyal bilim haline getirdi.',
        'Braudel’in üç zaman modeli, bugünkü iklim ve ekonomi tarihçiliğinin temelidir.',
      ],
    },
    {
      level: 401,
      title: 'Çağdaş Dönüşümler: Aşağıdan Tarih, Mikro Tarih ve Küresel Tarih',
      body: `1960 sonrası tarihyazımı yeni açılımlarla zenginleşti:
- **Aşağıdan Tarih (E.P. Thompson):** İşçilerin, köylülerin ve sıradan halkın kendi deneyimlerini ve direnişlerini merkeze aldı.
- **Mikro Tarih (Carlo Ginzburg):** Tek bir 16. yüzyıl değirmencisinin (*Peynir ve Kurtlar*) engizisyon kayıtlarını mikroskop altında inceleyerek o dönemin popüler kültürünü ve okuma dünyasını açığa çıkardı [@ginzburg-1976].
- **Sözlü Tarih ve Kadın/Toplumsal Cinsiyet Tarihi:** Yazılı resmi arşivlerde sesi duyulmayan grupların deneyimlerini tarihe dahil etti.
- **Küresel (Global) Tarih:** Tek tek ulus-devlet sınırlarını aşarak İpek Yolu, Atlantik ticareti, gümüş akışları ve pandemiler gibi kıtalararası ağları inceledi.`,
      keyPoints: [
        'Mikro tarih, küçük bir ölçeğe odaklanarak büyük tarihsel sorulara somut yanıtlar arar.',
        'Küresel tarih, Avrupa-merkezci ve ulus-merkezci anlatıları aşarak bağlantılı tarihler yazar.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Akşam Yemeğinde Braudel’in Üç Zamanı',
    content:
      'Önünüzdeki tabakta domatesli bir yemek olduğunu düşünün. (1) Olay zamanı: Bugün marketten aldınız. (2) Konjonktür zamanı: Son 10 yıldaki gıda enflasyonu ve seracılık politikaları fiyatını belirledi. (3) Uzun süre (Longue Durée): Domates 1492’de Amerika’nın keşfine kadar Akdeniz ve Anadolu mutfağında hiç yoktu! Bir tabak yemek bile 500 yıllık küresel coğrafya tarihini taşır.',
  },
  comparisons: [
    {
      leftTitle: 'Geleneksel Siyasi Tarih',
      rightTitle: 'Annales & Toplumsal Tarih',
      rows: [
        { criterion: 'Başrol Aktörleri', left: 'Krallar, diplomatlar, komutanlar', right: 'Topluluklar, sınıflar, zihniyetler, coğrafya ve ekonomi' },
        { criterion: 'Temel Kaynaklar', left: 'Devlet antlaşmaları, saray kronikleri', right: 'Vergi ve nüfus defterleri, iklim kayıtları, mahkeme tutanakları, vasiyetler' },
        { criterion: 'Zaman Ölçeği', left: 'Günler ve yıllar (olay odaklı)', right: 'Onyıllar ve yüzyıllar (yapı ve konjonktür odaklı)' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Fernand Braudel’in “Longue Durée (Uzun Süre)” kavramı aşağıdakilerden hangisini ifade eder?',
      options: [
        'Bir gün süren kritik bir meydan muharebesini',
        'Coğrafya, iklim ve temel ekonomik-zihinsel yapılar gibi yüzyıllar içinde çok yavaş değişen derin katmanları',
        'Yalnızca biyografi yazımını',
        'Sahte belgelerin ayıklanmasını',
      ],
      correctIndex: 1,
      explanation:
        'Longue Durée, hızlı akan siyasi olayların altında yüzyıllar boyunca neredeyse sabit veya çok yavaş değişen coğrafi ve yapısal katmandır.',
    },
    {
      question: 'Tek bir sıradan insanın veya küçük bir köyün arşiv kayıtlarını derinlemesine inceleyerek büyük toplumsal yapıları aydınlatan yaklaşım hangisidir?',
      options: ['Mikro tarih', 'Anakronizm', 'Pozitivist diplomasi tarihi', 'Teleoloji'],
      correctIndex: 0,
      explanation:
        'Carlo Ginzburg ve Giovanni Levi gibi tarihçilerin öncülük ettiği mikro tarih, analiz ölçeğini küçülterek genel tarihlerde görünmeyen kültürel dünyaları açığa çıkarır.',
    },
  ],
  citations: [
    {
      refId: 'burke-2015',
      usedFor: 'Annales Okulu’nun üç kuşağı ve geleneksel siyasi tarihten toplumsal tarihe geçiş (Katman 101–301).',
    },
    {
      refId: 'ibn-haldun-1377',
      usedFor: 'Mukaddime’de vakanüvislik eleştirisi, asabiyet ve yapısal tarih yaklaşımı (Katman 201).',
    },
    {
      refId: 'bloch-1949',
      usedFor: 'Zihniyet tarihi ve disiplinlerarası tarih savunusu (Katman 301).',
    },
    {
      refId: 'braudel-1949',
      usedFor: 'Uzun süre (longue durée), konjonktür ve olay zamanı üçlemesi (Katman 301 & Günlük Hayat).',
    },
    {
      refId: 'ginzburg-1976',
      usedFor: 'Mikro tarih yönteminin klasik uygulaması (Katman 401).',
    },
    {
      refId: 'sep-history',
      usedFor: 'Tarihyazımı felsefesi ve küresel tarih metodolojisi (Katman 101 & 401).',
    },
  ],
  textbooks: [
    {
      author: 'Peter Burke',
      title: 'Fransız Tarih Devrimi: Annales Okulu',
      level: '201–301',
      note: 'Bloch, Febvre ve Braudel’in tarih bilimini nasıl dönüştürdüğünü anlatan özlü ve parlak bir kitap.',
    },
    {
      author: 'Carlo Ginzburg',
      title: 'Peynir ve Kurtlar',
      level: '301',
      note: 'Mikro tarihin en ünlü ve roman tadında okunan klasiği.',
    },
  ],
};

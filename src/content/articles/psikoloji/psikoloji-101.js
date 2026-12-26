export default {
  id: 'psikoloji-101',
  courseCode: 'PSK-101',
  discipline: 'psikoloji',
  level: 101,
  order: 1,
  readMinutes: 8,
  title: 'Psikoloji 101: Zihin, Davranış ve Biliş',
  subtitle: 'Algı, öğrenme, bellek, duygu ve karar verme süreçlerinin bilimsel temelleri',
  summary:
    'Psikoloji, yalnızca terapi odasından ibaret değildir; insan beyninin dünyayı nasıl algıladığını, nasıl öğrendiğini, hatırladığını ve neden sistematik düşünme hataları yaptığını araştıran deneysel bir bilimdir.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['sosyal-psikoloji', 'sosyoloji-101', 'ekonomi-101', 'bilimsel-yontem-ve-arastirma'],
  tags: ['psikoloji', '101', 'biliş', 'bellek', 'öğrenme', 'bilişsel önyargı'],
  learningOutcomes: [
    'Psikolojinin bir bilim olarak felsefeden nasıl ayrıldığını ve temel alt dallarını açıklayabilmek',
    'Duyum ile algı, kısa süreli bellek ile uzun süreli bellek arasındaki farkları özetleyebilmek',
    'Klasik ve edimsel koşullanma ile bilişsel öğrenme ilkelerini örneklendirebilmek',
    'Daniel Kahneman’ın Sistem 1 / Sistem 2 ayrımını ve temel bilişsel önyargıları tanıyabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Psikoloji Neyi İnceler?',
      body: `Halk arasında psikoloji çoğu zaman yalnızca “klinik terapi” ile özdeşleştirilir. Oysa klinik psikoloji bu geniş bilimin yalnızca bir koludur. **Psikoloji**, en genel tanımıyla **insan davranışının ve zihinsel süreçlerin (algı, dikkat, bellek, dil, duygu, motivasyon) bilimsel incelemesidir** [@openstax-psych-2e|Bölüm 1] [@gerrig-zimbardo-2013].

Psikoloji 1879’da Wilhelm Wundt’un Almanya’da ilk deneysel psikoloji laboratuvarını kurmasıyla bağımsız bir bilim haline geldi. Bugün psikoloji hem biyolojiyle (nörobilim, beyin kimyası) hem de sosyal bilimlerle (sosyal psikoloji, gelişim, kültürel psikoloji) güçlü köprüler kuran eşsiz bir konumda yer alır.

Psikoloji 101’in ilk dersi **duyum ve algı** farkıdır: Gözümüze gelen ışık dalgaları *duyum*dur; beynimizin o ışığı “gülümseyen bir dost yüzü” olarak yorumlaması *algı*dır. Yani beynimiz dünyayı bir kamera gibi pasifçe kaydetmez; beklentilerimiz ve deneyimlerimizle aktif olarak **inşa eder**.`,
      keyPoints: [
        'Psikoloji, zihinsel süreçleri ve gözlemlenebilir davranışları deneysel ve gözlemsel yöntemlerle inceler.',
        'Algı pasif bir kayıt değil, beynin geçmiş bilgilerle dünyayı aktif yorumlama sürecidir.',
      ],
    },
    {
      level: 201,
      title: 'Öğrenme, Bellek ve Karar Verme Mekanizmaları',
      body: `Üniversite Psikoloji 101 kitaplarının omurgasını üç büyük mekanizma oluşturur [@openstax-psych-2e|Bölüm 6–8]:

1. **Öğrenme ([[kosullanma|Koşullanma]] ve Gözlem):**
   - *Klasik Koşullanma (Ivan Pavlov):* İki uyaranın eşleşmesiyle otomatik tepki gelişmesi (zil + yemek → zil sesine salya; gündelik hayatta dişçi koltuğu sesini duyunca gerilmek).
   - *Edimsel Koşullanma (B.F. Skinner):* Davranışın sonuçlarıyla (ödül/pekiştirme veya ceza) şekillenmesi. Sosyal medya bildirimlerinin düzensiz aralıklarla gelmesi (*değişken oranlı pekiştirme*) alışkanlık yaratmada en güçlü mekanizmadır!
   - *Sosyal Öğrenme (Albert Bandura):* Başkalarını gözlemleyerek ve taklit ederek öğrenme.
2. **Bellek (Kodlama → Depolama → Geri Çağırma):** Bellek bir video kaydı değildir; her hatırladığımızda anılar yeniden kurulur (*yeniden yapılandırıcı bellek*). Bu nedenle görgü tanıklığı sanıldığı kadar kusursuz değildir.
3. **Düşünme ve [[bilissel-onyargi|Bilişsel Önyargılar]]:** Daniel Kahneman zihnimizi iki işleyiş biçimine ayırır [@kahneman-2011]: **Sistem 1** (hızlı, otomatik, sezgisel) ve **Sistem 2** (yavaş, çaba gerektiren, analitik). Sistem 1 enerji tasarrufu için kestirmeler kullanır; bu da *doğrulama yanlılığı* (sadece kendi inancımızı destekleyen kanıtları görmek) gibi hatalara yol açar.`,
      keyPoints: [
        'Değişken aralıklı ödüller (bildirimler, şans oyunları) davranışları en kalıcı biçimde pekiştirir.',
        'Bellek sabit bir arşiv değil, her hatırlamada yeniden yazılan dinamik bir süreçtir.',
      ],
    },
    {
      level: 301,
      title: 'Psikolojide Büyük Ekoller ve Perspektifler',
      body: `20. yüzyıl boyunca psikoloji farklı kuramsal okulların tartışmalarıyla olgunlaştı:
- **Psikodinamik Yaklaşım (Sigmund Freud):** Bilinçdışı çatışmalar, çocukluk deneyimleri ve savunma mekanizmalarına odaklandı (günümüzde pek çok iddiası deneysel testlerle revize edilmiştir).
- **Davranışçılık (John Watson, B.F. Skinner):** “Zihnin içi doğrudan gözlemlenemez; bilim yalnızca uyaran ve gözlemlenebilir davranışla ilgilenmelidir” diyerek katı deneysel standartlar getirdi.
- **Bilişsel Devrim (1950’ler – Ulric Neisser, George Miller):** Bilgisayar metaforunun da etkisiyle zihni yeniden merkeze aldı; dikkat, bellek ve problem çözmeyi deneylerle ölçtü.
- **Hümanist Yaklaşım (Carl Rogers, Abraham Maslow):** İnsanı yalnızca dürtü veya koşullanma ürünü değil, anlam ve kendini gerçekleştirme arayan bir özne olarak ele aldı.
- **Biyopsikososyal Model:** Modern psikoloji, örneğin depresyonu açıklarken tek bir okula saplanmaz; genetik/nörokimyasal (biyo), düşünce kalıpları (psiko) ve yaşam koşulları/destek ağı (sosyal) etkenlerini birlikte değerlendirir.`,
      keyPoints: [
        'Modern psikoloji, tek bir ekol yerine biyopsikososyal bir çerçeve benimser.',
        'Bilişsel devrim, zihinsel süreçlerin deneysel olarak incelenebileceğini göstermiştir.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Replikasyon Krizi ve WEIRD Örneklemler',
      body: `İleri düzey psikolojide iki büyük metodolojik özeleştiri alanı dönüştürmüştür:
1. **Replikasyon (Tekrarlanabilirlik) Krizi:** 2015’te *Open Science Collaboration* projesi, önde gelen üç psikoloji dergisindeki 100 çalışmayı yeniden uyguladığında özgün çalışmaların %97’si istatistiksel anlamlılık bildirirken tekrar çalışmalarının yalnızca **%36’sında** istatistiksel anlamlılık elde edilebildi [@osc-2015]. Bu bulgu psikolojiyi daha şeffaf kıldı: Artık araştırmacılar deneyden önce hipotezlerini kamuya kaydediyor (**ön-kayıt / preregistration**) ve verilerini açık paylaşıyor.
2. **WEIRD Örneklem Sorunu (Joseph Henrich vd.):** Psikoloji deneylerinin büyük bölümü Batılı, Eğitimli, Sanayileşmiş, Zengin ve Demokratik (**W**estern, **E**ducated, **I**ndustrialized, **R**ich, **D**emocratic) üniversite öğrencileriyle yapılmıştır [@henrich-2010]. Kültürlerarası çalışmalar, görsel yanılsamalardan adalet algısına kadar pek çok psikolojik sürecin kültürden kültüre değişebildiğini kanıtlamıştır.`,
      keyPoints: [
        'Bilim kendi hatalarını düzeltebildiği için güçlüdür: Replikasyon krizi psikolojide açık bilim reformunu doğurdu.',
        'İnsan doğasına dair evrensel genellemeler yapmadan önce kültürlerarası veriler kontrol edilmelidir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Doğrulama Yanlılığı (Confirmation Bias)',
    content:
      'Yeni bir telefon modeli almaya karar verdiğinizde internette yaptığınız aramaları düşünün: Çoğunlukla o telefonu öven incelemelere tıklar, eleştiren yorumları ise “abartmışlar” diyerek geçersiniz. Zihnimiz mevcut inancını korumaya meyillidir. Bilimsel düşünme, tam tersine, “Hangi kanıt beni haksız çıkarır?” sorusunu bilinçli olarak sorma disiplinidir.',
  },
  comparisons: [
    {
      leftTitle: 'Sistem 1 (Hızlı Düşünme)',
      rightTitle: 'Sistem 2 (Yavaş Düşünme)',
      rows: [
        { criterion: 'Çalışma Biçimi', left: 'Otomatik, zahmetsiz, duygusal, sezgisel', right: 'Bilinçli, çaba isteyen, mantıksal, adım adım' },
        { criterion: 'Örnek', left: '2+2’yi bilmek, öfkeli bir yüzü tanımak', right: '17 × 24’ü çarpmak, bir istatistik grafiğini denetlemek' },
        { criterion: 'Riski', left: 'Kalıpyargılara ve bilişsel önyargılara açık', right: 'Yavaştır ve zihinsel enerji harcadığı için tembeldir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Gözümüze gelen ses veya ışık sinyallerinin beynimiz tarafından anlamlı nesnelere dönüştürülmesine ne ad verilir?',
      options: ['Klasik koşullanma', 'Algı (Perception)', 'Edimsel pekiştirme', 'Anomi'],
      correctIndex: 1,
      explanation:
        'Duyum fiziksel uyaranın duyu organlarınca alınmasıdır; algı ise beynin bu ham veriyi organize edip anlamlandırmasıdır.',
    },
    {
      question: 'Sosyal medya akışını aşağı çektikçe bazen beğeni/haber çıkması, bazen çıkmaması hangi öğrenme ilkesiyle güçlü alışkanlık oluşturur?',
      options: [
        'Değişken oranlı edimsel pekiştirme',
        'Kültürel görecelik',
        'Anakronizm',
        'Kuvvetler ayrılığı',
      ],
      correctIndex: 0,
      explanation:
        'Skinner’ın gösterdiği üzere, ödülün öngörülemez aralıklarla verilmesi (değişken oranlı pekiştirme) davranışı söndürmeye karşı en dirençli hale getirir.',
    },
    {
      question: 'Psikoloji araştırmalarında “WEIRD örneklem” eleştirisi neye dikkat çeker?',
      options: [
        'Deneylerin sadece çocuklarla yapılmasına',
        'Araştırmaların aşırı ölçüde Batılı, zengin ve eğitimli üniversite öğrencilerine dayanmasına',
        'Hayvan deneylerinin yasaklanmasına',
        'Beyin görüntüleme cihazlarının pahalılığına',
      ],
      correctIndex: 1,
      explanation:
        'WEIRD eleştirisi, insanlığın küçük bir kesiminden elde edilen psikolojik bulguların tüm insanlık için evrenselmiş gibi genellenmemesi gerektiğini vurgular.',
    },
  ],
  citations: [
    {
      refId: 'openstax-psych-2e',
      usedFor: 'Psikoloji 101 omurgası: duyum–algı ayrımı, klasik/edimsel koşullanma, bellek ve psikoloji ekolleri (Katman 101–301).',
    },
    {
      refId: 'gerrig-zimbardo-2013',
      usedFor: 'Deneysel psikoloji tarihi, biyopsikososyal model ve bilişsel süreçler (Katman 101–301).',
    },
    {
      refId: 'kahneman-2011',
      usedFor: 'Sistem 1 / Sistem 2 kuramı, bilişsel kestirmeler ve doğrulama yanlılığı (Katman 201 & Karşılaştırma).',
    },
    {
      refId: 'osc-2015',
      usedFor: '100 psikoloji çalışmasının replikasyon oranının %36 olarak saptanması ve açık bilim reformları (Katman 401).',
    },
    {
      refId: 'henrich-2010',
      usedFor: 'WEIRD örneklem eleştirisi ve psikolojik bulguların kültürlerarası genellenebilirliği (Katman 401).',
    },
  ],
  textbooks: [
    {
      author: 'Richard J. Gerrig & Philip G. Zimbardo',
      title: 'Psikoloji ve Yaşam',
      level: '101',
      note: 'Dünyada ve Türkiye’de Psikoloji 101 derslerinin en köklü ve kapsayıcı temel ders kitabı.',
    },
    {
      author: 'Daniel Kahneman',
      title: 'Hızlı ve Yavaş Düşünme',
      level: '101–201',
      note: 'Bilişsel önyargılar, karar alma ve iki sistem kuramının ustaca anlatımı.',
    },
  ],
};

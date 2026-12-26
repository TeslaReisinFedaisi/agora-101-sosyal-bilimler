export default {
  id: 'egitim-sosyolojisi-ve-pedagoji',
  courseCode: 'EĞT-301',
  discipline: 'egitim',
  level: 301,
  order: 1,
  readMinutes: 8,
  title: 'Eğitim Sosyolojisi ve Eleştirel Pedagoji',
  subtitle: 'Okul fırsat eşitliği mi üretir, yoksa mevcut toplumsal eşitsizlikleri mi yeniden üretir?',
  summary:
    'Eğitim hiçbir zaman sadece teknik bir bilgi aktarımı değildir; aynı zamanda toplumsal hareketlilik, iktidar, kültür ve demokrasi meselesidir. Durkheim, Dewey, Bourdieu ve Freire’nin perspektiflerini karşılaştırın.',
  prerequisites: ['egitim-bilimleri-101', 'toplumsal-normlar-ve-tabakalasma'],
  relatedArticles: ['sosyoloji-kuramlari', 'siyaset-bilimi-101', 'disiplinlerarasi-sentez'],
  tags: ['eğitim sosyolojisi', 'eleştirel pedagoji', 'örtük müfredat', 'dewey', 'freire', 'bourdieu', '301'],
  learningOutcomes: [
    'Okulun açık müfredatı ile örtük (gizli) müfredatı arasındaki farkı somut örneklerle gösterebilmek',
    'İşlevselci (Durkheim), ilerlemeci/demokratik (Dewey), yeniden üretimci (Bourdieu) ve eleştirel (Freire) eğitim yaklaşımlarını karşılaştırabilmek',
    'Eğitimde fırsat eşitliği ile sonuç eşitliği arasındaki sosyolojik gerilimi tartışabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Okulda Ders Kitabı Dışında Neler Öğreniriz?',
      body: `İlkokuldan üniversiteye kadar matematik, tarih ve edebiyat dersleri görürüz; buna **açık (resmî) müfredat** denir. Peki ama okullarda yalnızca ders kitapları mı öğretilir?

Zil çalınca sıraya geçmek, söz almadan konuşmamak, rekabet etmek, otoriteye saygı göstermek, zamana uymak ve başarıyı notla ölçmek… Yazılı ders programında tek satır bile yer almayan ama okul yaşamının her anında içselleştirilen bu normlara **[[gizli-mufredat|örtük (gizli) müfredat]]** denir [@openstax-soc-3e|Bölüm 16]. İşte **eğitim sosyolojisi**, okulların yalnızca bireylere meslek kazandıran nötr kurumlar olmadığını, aynı zamanda toplumsal değerleri, vatandaşlığı ve sınıf yapılarını biçimlendirdiğini gösterir.`,
      keyPoints: [
        'Eğitim yalnızca akademik bilgi aktarımı değil, güçlü bir toplumsallaşma ve norm üretimi alanıdır.',
        'Örtük müfredat, yazılı ders programında yer almayan kurumsal alışkanlık ve değerleri kapsar.',
      ],
    },
    {
      level: 201,
      title: 'İki Klasik Bakış: Durkheim (Bütünleşme) ve Dewey (Demokrasi)',
      body: `Modern eğitim düşüncesinin iki kurucu sütunu okula farklı kamusal roller biçer:

1. **İşlevselci Bakış (Émile Durkheim):** Durkheim’a göre modern ve işbölümüne dayalı bir toplumun bir arada durabilmesi için çocukların ortak ahlaki değerler ve yurttaşlık bilinci etrafında toplumsallaşması gerekir. Okul, aileden toplumun bütününe geçişi sağlayan temel bütünleşme kurumudur [@openstax-soc-3e|Bölüm 16].
2. **Demokratik ve İlerlemeci Bakış (John Dewey):** Dewey’ye göre demokrasi yalnızca dört yılda bir oy vermek değil, birlikte düşünme ve ortak sorun çözme kültürüdür [@dewey-1916] [@sep-education-philosophy]. Bu yüzden okul, otoriter ezberin değil; sorgulamanın, işbirliğinin ve aktif yurttaşlığın **küçük bir demokratik laboratuvarı** olmalıdır.`,
      keyPoints: [
        'Durkheim okulun toplumsal bütünleşme ve ortak norm üretme işlevini vurgular.',
        'Dewey eğitimi demokratik toplumun yaşam damarı ve aktif deneyim alanı olarak görür.',
      ],
    },
    {
      level: 301,
      title: 'Eleştirel Bakış: Bourdieu’nün Yeniden Üretimi ve Freire’nin Pedagojisi',
      body: `1970’lerde iki devrimci çalışma, “okul herkese eşit fırsat sunar” varsayımını derinden sorguladı:

- **Kültürel Yeniden Üretim (Pierre Bourdieu & Jean-Claude Passeron):** *Yeniden Üretim* eserinde Bourdieu ve Passeron, okulun görünüşte herkese eşit sınavlar uyguladığını ama aslında dil kullanımı, soyut düşünme tarzı ve kültürel referanslar bakımından üst sınıfların [[kulturel-sermaye|kültürel sermayesini]] ödüllendirdiğini gösterdi [@bourdieu-passeron-1977] [@bourdieu-1979]. Böylece toplumsal ayrıcalık, okul diploması aracılığıyla “kişisel zekâ ve yetenek” gibi görünerek meşrulaşır (**sembolik şiddet**).
- **Eleştirel Pedagoji (Paulo Freire):** Brezilyalı eğitimci Freire, geleneksel eğitimi **[[bankaci-egitim-modeli|bankacı eğitim modeli]]** diye eleştirdi [@freire-1970]: Öğretmen “her şeyi bilen” mevduat yatırıcısı, öğrenci ise içi doldurulan pasif bir kumbara gibidir. Freire bunun yerine öğretmenin ve öğrencinin birlikte dünyayı sorguladığı **problem tanımlayıcı (diyalojik) eğitimi** önerdi.`,
      keyPoints: [
        'Bourdieu, okulun nötr bir asansör değil, kültürel sermaye eşitsizliğini diplomaya çevirebilen bir kurum olduğunu gösterdi.',
        'Freire, pasif ezbere dayalı bankacı eğitim yerine diyaloğa ve eleştirel bilinçlenmeye dayalı pedagojiyi savundu.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Dijital Çağda Açık Eğitim ve Eşitlik Paradoksu',
      body: `21. yüzyılda açık erişimli üniversite dersleri (OpenStax, MIT OpenCourseWare, Coursera, Agora 101 gibi girişimler) bilgiye erişim maliyetini tarihte hiç olmadığı kadar düşürdü. Peki internet tek başına eğitim eşitsizliğini çözdü mü?

Güncel eğitim sosyolojisi araştırmaları **“dijital bölünme” (digital divide)** paradoksuna dikkat çeker [@openstax-soc-3e|Bölüm 16]: Açık çevrimiçi kaynaklardan en çok yararlananlar çoğu zaman zaten yüksek [[kulturel-sermaye|kültürel sermayeye]], güçlü yabancı dil becerisine, sakin çalışma ortamına ve üstbilişsel alışkanlıklara sahip bireyler olmaktadır. Dolayısıyla eğitimi gerçekten demokratikleştirmek yalnızca içeriği ücretsiz yapmak değil; **basitten karmaşığa yapılandırılmış rehberlik, anlaşılır dil (Türkçe nitelikli 101 kaynakları) ve aktif öğrenme desteği** sunmaktır.`,
      keyPoints: [
        'Açık erişim bilgi büyük bir adımdır, ancak tek başına eşitsizliği yok etmez; pedagojik erişilebilirlik ve rehberlik de gerekir.',
        'Eğitim hem mevcut eşitsizlikleri yeniden üretebilir hem de eleştirel düşünme ve toplumsal hareketliliğin en güçlü aracı olabilir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Neden Sınavda ‘Tek Doğru Şık’ Dışında Tartışma İstenmiyor?”',
    content:
      'Yalnızca çoktan seçmeli testlere göre düzenlenen bir eğitim ortamında öğrenciler farkında olmadan şu örtük müfredatı öğrenir: “Her sorunun önceden belirlenmiş tek bir cevabı vardır ve hız, derin düşünmekten önemlidir.” Oysa sosyal bilimlerde ve gerçek yaşamda en önemli soruların çoğu tek şıklı değil; kanıt, argüman ve eleştirel değerlendirme gerektirir.',
  },
  comparisons: [
    {
      leftTitle: 'Bankacı Eğitim Modeli (Freire’nin Eleştirisi)',
      rightTitle: 'Problem Tanımlayıcı / Diyalog Temelli Eğitim',
      rows: [
        { criterion: 'Öğrencinin Rolü', left: 'Pasif alıcı, bilgiyi depolayan ve tekrarlayan nesne', right: 'Soru soran, kanıt tartışan ve anlam üreten aktif özne' },
        { criterion: 'Öğretmenin Rolü', left: 'Mutlak bilgi otoritesi ve tek yönlü aktarıcı', right: 'Rehber, kolaylaştırıcı ve birlikte araştıran eş-öğrenen' },
        { criterion: 'Toplumsal Sonuç', left: 'Mevcut düzeni sorgulamadan uyumu pekiştirir', right: 'Eleştirel bilinç, demokratik katılım ve özerk düşünme geliştirir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Resmî ders kitabında yazmadığı halde okul ortamında öğrenilen otoriteye uyum, rekabet ve zaman disiplini gibi yazılı olmayan normlara ne ad verilir?',
      options: ['Sarmal müfredat', 'Örtük (gizli) müfredat', 'Yakınsal gelişim alanı', 'Bilişsel yük'],
      correctIndex: 1,
      explanation:
        'Örtük müfredat, okulun kurumsal işleyişi ve gündelik kuralları aracılığıyla öğrencilere aktardığı yazılı olmayan toplumsal normlardır.',
    },
    {
      question: 'Pierre Bourdieu ve Jean-Claude Passeron’a göre eğitim sistemi toplumsal eşitsizliği nasıl yeniden üretir?',
      options: [
        'Tüm ders kitaplarını yasaklayarak',
        'Üst sınıfların ailede edindiği kültürel sermayeyi ve dil kodlarını “doğal yetenek” gibi ödüllendirerek',
        'Sadece spor derslerine ağırlık vererek',
        'Sınavları tamamen kaldırarak',
      ],
      correctIndex: 1,
      explanation:
        'Bourdieu & Passeron (1970/1977), okulun nötr görünürken egemen kültürel kodlara aşina öğrencileri avantajlı kıldığını ve böylece sınıf eşitsizliğini diplomalarla meşrulaştırdığını göstermiştir.',
    },
  ],
  citations: [
    {
      refId: 'openstax-soc-3e',
      usedFor: 'Eğitim sosyolojisi, işlevselci bakış, örtük müfredat ve dijital bölünme (Katman 101, 201 & 401).',
    },
    {
      refId: 'dewey-1916',
      usedFor: 'Demokratik eğitim, okulun kamusal laboratuvar rolü ve ilerlemeci pedagoji (Katman 201).',
    },
    {
      refId: 'sep-education-philosophy',
      usedFor: 'Dewey’nin eğitim felsefesi ve demokratik yurttaşlık eğitimi için hakemli açık kaynak (Katman 201).',
    },
    {
      refId: 'bourdieu-passeron-1977',
      usedFor: 'Kültürel yeniden üretim ve eğitimde sembolik şiddet analizi (Katman 301 & Quiz).',
    },
    {
      refId: 'bourdieu-1979',
      usedFor: 'Kültürel sermaye ve sınıf beğenisi kuramsal temeli (Katman 301).',
    },
    {
      refId: 'freire-1970',
      usedFor: 'Bankacı eğitim modeli eleştirisi ve diyalojik eleştirel pedagoji (Katman 301 & Karşılaştırma).',
    },
  ],
  textbooks: [
    {
      author: 'John Dewey',
      title: 'Demokrasi ve Eğitim',
      level: '201–301',
      note: 'Eğitim felsefesi ve demokratik toplum ilişkisinin en temel klasik eseri.',
    },
    {
      author: 'Paulo Freire',
      title: 'Ezilenlerin Pedagojisi',
      level: '301',
      note: 'Eleştirel pedagoji ve diyaloga dayalı öğrenme kuramının başyapıtı.',
    },
    {
      author: 'Pierre Bourdieu & Jean-Claude Passeron',
      title: 'Yeniden Üretim',
      level: '301–401',
      note: 'Eğitim sosyolojisinde kültürel sermaye ve eşitsizlik üzerine dönüm noktası niteliğinde araştırma.',
    },
  ],
};

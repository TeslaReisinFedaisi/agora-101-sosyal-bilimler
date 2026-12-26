export default {
  id: 'bilimsel-yontem-ve-arastirma',
  courseCode: 'SB-201',
  discipline: 'giris',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Sosyal Bilimlerde Araştırma Yöntemleri',
  subtitle: 'Soru sormaktan kanıt toplamaya: Nicel, nitel ve karma araştırma tasarımı',
  summary:
    'Bir sosyal bilimci iddiasını nasıl kanıtlar? Bu modülde araştırma sorusu kurmayı, nicel ve nitel yöntemlerin farklarını, korelasyon-nedensellik tuzağını ve epistemolojik temelleri öğreneceksiniz.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['sosyoloji-101', 'psikoloji-101', 'antropoloji-101', 'tarih-101'],
  tags: ['araştırma yöntemleri', 'nicel', 'nitel', 'korelasyon', 'epistemoloji'],
  learningOutcomes: [
    'İyi bir sosyal bilim araştırma sorusunun özelliklerini belirleyebilmek',
    'Nicel (sayısal) ve nitel (anlam odaklı) yöntemlerin güçlü ve zayıf yönlerini karşılaştırabilmek',
    'Korelasyon ile nedensellik arasındaki kritik ayrımı somut örneklerle açıklayabilmek',
    'Örneklem yanlılığı, güvenilirlik ve geçerlilik kavramlarını tanıyabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Kanıt Nasıl Toplanır?',
      body: `Sosyal bilimlerde bir iddia ortaya atmak kolaydır; zor olan onu **güvenilir kanıtlarla** desteklemektir. Bir araştırma süreci her zaman merak uyandıran ama ölçülebilir/incelenebilir bir soruyla başlar. Örneğin “Sosyal medya kötü müdür?” sorusu bilimsel bir soru değildir; çünkü “kötü” kavramı özneldir. Bunun yerine “Günde 3 saatten fazla kısa video tüketen lise öğrencilerinin uyku süresi ve dikkat performansı nasıl değişmektedir?” sorusu araştırılabilir bir sorudur.

Araştırmacılar kanıt toplarken iki büyük araç setinden yararlanır [@neuman-2014] [@babbie-2021]:
1. **Nicel Yöntemler (Sayılar ve Ölçüm):** Anketler, istatistiksel veri setleri, deneyler. “Kaç kişi? Ne kadar? Hangi değişken hangisiyle ilişkili?” sorularına yanıt arar.
2. **Nitel Yöntemler (Kelimeler ve Anlam):** Derinlemesine görüşmeler, [[etnografi|katılımcı gözlem]], odak grupları, metin ve arşiv analizi. “Nasıl deneyimliyorlar? Buna ne anlam yüklüyorlar?” sorularına odaklanır.`,
      keyPoints: [
        'Bilimsel araştırma değer yargılı değil, gözlemlenebilir ve sınanabilir bir soruyla başlar.',
        'Nicel yöntemler geniş ölçekli örüntüleri, nitel yöntemler ise derinlemesine anlamları yakalar.',
      ],
    },
    {
      level: 201,
      title: 'Kritik Tuzaklar: Korelasyon, Örneklem ve Geçerlilik',
      body: `Sosyal bilimler 101–201 düzeyinde öğrencilerin en sık düştüğü hata, [[korelasyon-nedensellik|korelasyon ile nedenselliği]] karıştırmaktır. Yaz aylarında hem dondurma satışları hem de boğulma vakaları aynı anda artar. Bu iki veri arasında güçlü bir istatistiksel korelasyon vardır; ancak dondurma yemek boğulmaya sebep olmaz! İkisini de tetikleyen üçüncü değişken **sıcak hava**dır.

İkinci büyük konu **örnekleme**dir. 85 milyonluk bir ülkenin tamamına anket yapamayacağımız için bir örneklem seçeriz. Eğer yalnızca tek bir üniversitenin kafeteryasındaki öğrencilere sorup bunu “Türkiye gençliğinin görüşü” diye sunarsak **seçim yanlılığı** yapmış oluruz.

Son olarak iki temel kalite ölçütü vardır [@babbie-2021|Bölüm 5]:
- **Güvenilirlik (Reliability):** Aynı ölçüm aracı tekrar uygulandığında tutarlı sonuç veriyor mu? (Her çıktığınızda farklı kilo gösteren bir tartı güvenilir değildir.)
- **Geçerlilik (Validity):** Gerçekten ölçmek istediğimiz şeyi mi ölçüyoruz? (Sadece kelime ezberini ölçen bir test, zekâ için geçerli bir ölçüt değildir.)`,
      keyPoints: [
        'Korelasyon tek başına nedensellik kanıtı değildir; gizli üçüncü değişkenler kontrol edilmelidir.',
        'Temsil gücü olmayan örneklemlerle genelleme yapılamaz.',
        'İyi bir ölçüm hem güvenilir (tutarlı) hem de geçerli (hedefi vuran) olmalıdır.',
      ],
    },
    {
      level: 301,
      title: 'Epistemolojik Temeller: Pozitivizm, Yorumlayıcılık ve Karma Yöntem',
      body: `Yöntem seçimi yalnızca teknik bir tercih değil, aynı zamanda bir [[epistemoloji|epistemoloji]] (bilgi kuramı) duruşudur [@neuman-2014|Bölüm 4]. [[pozitivizm|Pozitivist]] gelenek, sosyal gerçekliğin araştırmacıdan bağımsız olarak dışarıda var olduğunu ve büyük örneklemli nicel analizlerle nedensel mekanizmaların keşfedilebileceğini savunur [@durkheim-1895].

Buna karşılık [[yorumlayicilik|yorumlayıcı]] (hermenötik) gelenek, sosyal gerçekliğin dil ve etkileşim yoluyla sürekli kurulduğunu vurgular; bu yüzden aktörlerin bakış açısını yakalayan nitel yöntemleri öne çıkarır [@sep-weber].

Günümüzde modern sosyal bilimler bu iki kutbu keskin bir savaş olarak görmek yerine **karma yöntemler (mixed methods)** yaklaşımını benimser. Örneğin bir eğitim eşitsizliği araştırmasında önce ülke çapındaki sınav verileriyle istatistiksel harita çıkarılır (nicel), ardından seçilen okullardaki öğretmen ve velilerle görüşülerek bu rakamların ardındaki gündelik süreçler anlaşılır (nitel).`,
      keyPoints: [
        'Yöntem tercihleri, bilginin doğasına dair epistemolojik varsayımlara dayanır.',
        'Karma yöntem tasarımı (nicel + nitel), hem genellenebilirlik hem derinlik sağlar.',
      ],
    },
    {
      level: 401,
      title: 'İleri Düzey: Nedensel Çıkarım Devrimi ve Araştırma Etiği',
      body: `Son 30 yılda ekonomi, siyaset bilimi ve sosyolojide “güvenilirlik devrimi” (credibility revolution) adı verilen büyük bir metodolojik dönüşüm yaşandı. Laboratuvar deneyi yapılamayan konularda nedenselliği yakalamak için **doğal deneyler**, **farkların farkı (difference-in-differences)**, **araç değişkenler** ve **rastgele kontrollü saha deneyleri (RCT)** geliştirildi. Örneğin Abhijit Banerjee ve Esther Duflo’nun yoksullukla mücadelede saha deneyleri Nobel Ödülü getirdi [@banerjee-duflo-2011].

Bununla birlikte ileri düzey sosyal araştırmada **etik ilkeler** vazgeçilmezdir: Bilgilendirilmiş onam, katılımcı mahremiyeti, zarar vermeme ilkesi ve verilerin şeffaf paylaşımı [@babbie-2021|Bölüm 3] [@osc-2015]. Psikolojideki Milgram [@milgram-1963] veya Stanford Hapishane deneyleri gibi tarihsel örnekler, bilimsel merakın insan onurunun önüne geçemeyeceğini göstermiştir.`,
      keyPoints: [
        'Doğal deneyler ve RCT’ler, gözlemsel verilerden güçlü nedensel çıkarımlar yapmayı mümkün kılar.',
        'Açık bilim, tekrarlanabilirlik (replikasyon) ve etik kurul ilkeleri modern araştırmanın omurgasıdır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Haber Başlıklarındaki İstatistikleri Okumak',
    content:
      '“Günde 4 fincan kahve içenler daha uzun yaşıyor” gibi bir haber gördüğünüzde hemen sosyal bilim metodolojisini çalıştırın: Bu bir deney mi yoksa gözlemsel bir korelasyon mu? Örneklem kaç kişi ve kimlerden oluşuyor? Acaba kahve içenler aynı zamanda daha yüksek gelirli ve sağlık hizmetine daha kolay erişen insanlar mı (üçüncü değişken)? Bu 3 soruyu sormak bile sizi medya okuryazarlığında çok ileri taşır.',
  },
  comparisons: [
    {
      leftTitle: 'Nicel Araştırma (Quantitative)',
      rightTitle: 'Nitel Araştırma (Qualitative)',
      rows: [
        { criterion: 'Veri Türü', left: 'Sayılar, puanlar, oranlar, istatistikler', right: 'Metinler, görüşme kayıtları, saha notları, görseller' },
        { criterion: 'Temel Soru', left: 'Ne kadar? Ne sıklıkla? İlişki ne güçte?', right: 'Nasıl? Neden? Katılımcılar ne anlam yüklüyor?' },
        { criterion: 'Örneklem', left: 'Geniş ve istatistiksel temsil hedefli', right: 'Küçük, amaçlı ve derinlemesine inceleme odaklı' },
        { criterion: 'Güçlü Yanı', left: 'Genellenebilirlik ve örüntü tespiti', right: 'Bağlam zenginliği ve yeni kuram üretme' },
      ],
    },
  ],
  quiz: [
    {
      question:
        'Bir şehirde şemsiye satışları arttıkça trafik kazalarının da arttığı gözlenmiştir. Bu durum en doğru biçimde nasıl yorumlanır?',
      options: [
        'Şemsiye taşımak sürücülerin dikkatini dağıtmaktadır',
        'İki değişken arasında korelasyon vardır; ortak üçüncü değişken yağmurdur',
        'Trafik kazaları insanları şemsiye almaya itmektedir',
        'Bu veri geçerli bir nedensellik kanıtıdır',
      ],
      correctIndex: 1,
      explanation:
        'Korelasyon nedensellik demek değildir. Yağmur hem şemsiye satışlarını hem de yolların kayganlaşmasıyla kaza oranlarını artıran üçüncü değişkendir.',
    },
    {
      question:
        'Bir araştırmacı hem 5.000 kişilik anket verisini analiz edip hem de 25 katılımcıyla derinlemesine görüşme yapıyorsa hangi deseni kullanmaktadır?',
      options: ['Sadece pozitivist deney', 'Karma yöntem (Mixed Methods)', 'Saf arşiv taraması', 'Tarihsel anakronizm'],
      correctIndex: 1,
      explanation:
        'Nicel (anket) ve nitel (derinlemesine görüşme) yaklaşımların aynı araştırmada birbirini tamamlamak üzere birleştirilmesine karma yöntem denir.',
    },
    {
      question: 'Ölçüm aracının gerçekten ölçmek istediği kavramı ölçebilme derecesine ne ad verilir?',
      options: ['Geçerlilik (Validity)', 'Anomi', 'Korelasyon', 'Sosyalleşme'],
      correctIndex: 0,
      explanation:
        'Güvenilirlik tutarlılığı ifade ederken, geçerlilik aracın hedeflediği kuramsal kavramı doğru biçimde ölçüp ölçmediğini gösterir.',
    },
  ],
  citations: [
    {
      refId: 'neuman-2014',
      usedFor: 'Nicel, nitel ve karma yöntem tasarımı ile pozitivizm–yorumlayıcılık epistemolojik karşılaştırması (Katman 101–301).',
    },
    {
      refId: 'babbie-2021',
      usedFor: 'Örnekleme yanlılığı, güvenilirlik, geçerlilik, korelasyon–nedensellik ayrımı ve araştırma etiği (Katman 201 & 401).',
    },
    {
      refId: 'sep-scientific-method',
      usedFor: 'Bilimsel çıkarım ve sınanabilirlik ilkelerinin felsefi çerçevesi (Katman 101–301).',
    },
    {
      refId: 'banerjee-duflo-2011',
      usedFor: 'Rastgele kontrollü saha deneylerinin (RCT) sosyal bilimlerde nedensel çıkarımda kullanımı (Katman 401).',
    },
    {
      refId: 'osc-2015',
      usedFor: 'Açık bilim ve replikasyon (tekrarlanabilirlik) reformlarının ampirik dayanağı (Katman 401).',
    },
    {
      refId: 'milgram-1963',
      usedFor: 'Araştırma etiğinde katılımcı güvenliği ve bilgilendirilmiş onam tartışmalarının tarihsel örneği (Bölüm 4).',
    },
    {
      refId: 'durkheim-1895',
      usedFor: 'Pozitivist sosyal araştırma geleneğinin nesnel ölçüm yaklaşımı (Bölüm 3).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Yorumlayıcı (hermenötik) gelenek ve nitel araştırma epistemolojisi (Bölüm 3).',
    },
  ],
  textbooks: [
    {
      author: 'W. Lawrence Neuman',
      title: 'Toplumsal Araştırma Yöntemleri: Nitel ve Nicel Yaklaşımlar',
      level: '101–301',
      note: 'Sosyal bilimlerde nicel ve nitel yöntemleri bir arada öğreten en kapsamlı klasik ders kitabı.',
    },
    {
      author: 'Earl Babbie',
      title: 'The Practice of Social Research',
      level: '201',
      note: 'Örnekleme, anket tasarımı, deney ve etik konularında üniversite standardı.',
    },
  ],
};

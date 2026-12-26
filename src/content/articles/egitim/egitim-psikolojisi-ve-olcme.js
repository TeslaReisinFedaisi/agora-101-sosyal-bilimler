export default {
  id: 'egitim-psikolojisi-ve-olcme',
  courseCode: 'EĞT-201',
  discipline: 'egitim',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Eğitim Psikolojisi, Bilişsel Yük ve Ölçme-Değerlendirme',
  subtitle: 'Çalışma belleğinin sınırları, etkili çalışma teknikleri ve öğrenmeyi gerçekten ölçmek',
  summary:
    'Neden bazı dersleri saatlerce okuyup ertesi gün unuturuz, bazılarını ise yıllarca hatırlarız? Bilişsel Yük Kuramı’nı, test etkisini ve biçimlendirici değerlendirmenin gücünü keşfedin.',
  prerequisites: ['egitim-bilimleri-101', 'psikoloji-101'],
  relatedArticles: ['bilimsel-yontem-ve-arastirma', 'egitim-sosyolojisi-ve-pedagoji'],
  tags: ['bilişsel yük', 'ölçme değerlendirme', 'biçimlendirici', 'üstbiliş', '201'],
  learningOutcomes: [
    'İçsel, konu dışı ve etkili bilişsel yük türlerini ayırt edebilmek',
    'Pasif tekrar okumak yerine aktif geri çağırma ve aralıklı tekrarın neden daha kalıcı olduğunu açıklayabilmek',
    'Biçimlendirici (formative) ve düzey belirleyici (summative) değerlendirme arasındaki farkı kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Zihnimiz Bilgiyi Nasıl Kalıcı Hale Getirir?',
      body: `Öğrencilerin en sık yaptığı çalışma hatası, bir metnin altını renkli kalemle çizip defalarca pasifçe yeniden okumaktır. Bu yöntem metni “tanıdık” hissettirdiği için bir **öğrenme yanılsaması** yaratır; ancak sınavda veya gerçek hayatta bilgiyi geri çağırmaya çalıştığınızda zihin boş kalır [@woolfolk-2019].

Eğitim psikolojisi araştırmaları kalıcı öğrenme için üç altın kural ortaya koyar [@seifert-sutton-2009|Bölüm 2]:
1. **Aktif Geri Çağırma (Test Etkisi):** Okuduğunuzu kapatıp kendi cümlelerinizle özetlemek veya konu sonu soruları çözmek, bellekteki izleri pasif okumadan kat kat daha fazla güçlendirir.
2. **Aralıklı Tekrar:** Tek bir gecede 5 saat sıkıştırarak çalışmak yerine, farklı günlere yayılmış 5 adet 1 saatlik oturum çok daha kalıcıdır.
3. **Bağlantı Kurma (Anlamlandırma):** Yeni bir kavramı önceki bildiklerinizle ve günlük hayat örnekleriyle ilişkilendirmek.`,
      keyPoints: [
        'Tanıdıklık hissi öğrenme değildir; gerçek öğrenme bilgiyi yardımsız geri çağırabilme ve uygulayabilmedir.',
        'Kısa konu sonu testleri yalnızca ölçme aracı değil, bizzat öğrenmeyi hızlandıran güçlü bir araçtır.',
      ],
    },
    {
      level: 201,
      title: 'Bilişsel Yük Kuramı (Cognitive Load Theory)',
      body: `John Sweller tarafından geliştirilen **[[bilissel-yuk|Bilişsel Yük Kuramı]]** [@sweller-1988], insanın **çalışma belleğinin (working memory)** aynı anda yalnızca çok sınırlı sayıda yeni bilgi parçasını işleyebildiğini, buna karşılık uzun süreli belleğin neredeyse sınırsız şema depolayabildiğini temel alır.

Öğrenme sırasında çalışma belleğine üç tür yük biner:
- **İçsel Yük (Intrinsic Load):** Konunun kendi doğasından gelen karmaşıklık (ör. basit bir tanım düşük, çok değişkenli istatistik yüksek içsel yük taşır).
- **Konu Dışı Yük (Extraneous Load):** Kötü tasarım, dağınık ekran, gereksiz süsleme veya açıklanmamış jargon yüzünden boşa harcanan zihinsel enerji.
- **Etkili / Öğrenmeye Yönelik Yük (Germane Load):** Bilgiyi anlamlı zihinsel şemalara dönüştürmek için harcanan verimli çaba.

İyi bir öğretim tasarımının hedefi nettir: **Konu dışı yükü sıfıra yaklaştır, içsel yükü 101→401 kademeleriyle yönet, etkili şema kurma alanını genişlet** [@sweller-1988] [@woolfolk-2019].`,
      keyPoints: [
        'Çalışma belleği dar bir boğazdır; gereksiz karmaşıklık (konu dışı yük) öğrenmeyi doğrudan engeller.',
        'Acemi öğrenenlere çözümlü örnekler (worked examples) sunmak bilişsel aşırı yüklenmeyi önler.',
      ],
    },
    {
      level: 301,
      title: 'Ölçme ve Değerlendirme: Not Vermek mi, Öğrenmeyi Geliştirmek mi?',
      body: `Ölçme-değerlendirme yalnızca dönem sonunda karne notu çıkarmak değildir. Eğitim bilimlerinde iki temel değerlendirme amacı birbirinden ayrılır [@seifert-sutton-2009|Bölüm 11] [@black-wiliam-1998]:

1. **[[bicimlendirici-degerlendirme|Biçimlendirici Değerlendirme]] (Formative — Öğrenme İçin Değerlendirme):** Öğrenme süreci devam ederken yapılan kısa quizler, açıklamalı geri bildirimler ve öz-değerlendirmeler. Paul Black ve Dylan Wiliam’ın 250’den fazla çalışmayı incelediği ünlü meta-analizi, nitelikli biçimlendirici değerlendirme ve zamanında geri bildirimin öğrenme kazanımlarını dramatik ölçüde artırdığını kanıtlamıştır [@black-wiliam-1998].
2. **Düzey Belirleyici Değerlendirme (Summative — Öğrenmenin Değerlendirilmesi):** Bir ünite veya dönem bittiğinde ulaşılan düzeyi belgeleyen final sınavı veya bitirme projesi.

Tıpkı sosyal bilim araştırma yöntemlerinde olduğu gibi [@babbie-2021], her ölçme aracının iki temel niteliği olmalıdır: **Geçerlilik** (gerçekten hedeflenen beceriyi mi ölçüyor, yoksa sadece ezber hızını mı?) ve **Güvenilirlik** (tutarlı ve hatasız ölçüm yapıyor mu?).`,
      keyPoints: [
        'Biçimlendirici değerlendirme bir yargılama değil, öğrenme yolundaki pusuladır.',
        'Açıklamalı geri bildirim (“neden doğru, neden yanlış?”) tek başına puan vermekten çok daha öğreticidir.',
      ],
    },
    {
      level: 401,
      title: 'İleri Düzey: Üstbiliş (Metacognition) ve Öz-Düzenlemeli Öğrenme',
      body: `Uzman öğrenenleri acemilerden ayıran en belirgin özellik yalnızca daha çok bilgi bilmeleri değil, **üstbiliş (metacognition)** yani *“kendi düşünme ve öğrenme süreçlerini izleyebilme”* becerisidir [@anderson-krathwohl-2001] [@woolfolk-2019].

Öz-düzenlemeli bir öğrenen üç döngüyü bilinçli olarak yürütür:
1. **Planlama:** “Bu konudaki ön bilgim ne? Hangi katmandan başlamalıyım?”
2. **İzleme:** “Şu an bu kavramı gerçekten kendi cümlelerimle açıklayabiliyor muyum, yoksa sadece gözümle mi geçiyorum?”
3. **Değerlendirme ve Ayarlama:** “Quizde yanıldığım noktalar hangi kavramsal eksikten kaynaklandı?”

Modern yükseköğretim ve açık öğrenme platformlarında asıl amaç, öğrenciyi sürekli bir öğretmene bağımlı tutmak değil; kendi öğrenme stratejisini yönetebilen özerk bir araştırmacıya dönüştürmektir.`,
      keyPoints: [
        'Üstbiliş, Yenilenmiş Bloom Taksonomisi’nde ayrı bir bilgi boyutu olarak yer alır.',
        '“Neyi bilmediğini fark etmek”, uzmanlığa giden yolda en hızlı kaldıraçtır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Feynman Tekniği” Neden Bu Kadar Etkili?',
    content:
      'Yeni öğrendiğiniz bir sosyal bilim kavramını (ör. fırsat maliyeti veya anomi) hiç bilmeyen 12 yaşında birine anlatıyormuş gibi kâğıda sade cümlelerle yazmayı deneyin. Takıldığınız ve karmaşık jargona sığındığınız an, tam olarak henüz tam anlamadığınız noktadır! Bu pratik hem aktif geri çağırmayı hem de üstbilişsel izlemeyi aynı anda çalıştırır.',
  },
  comparisons: [
    {
      leftTitle: 'Biçimlendirici (Formative) Değerlendirme',
      rightTitle: 'Düzey Belirleyici (Summative) Değerlendirme',
      rows: [
        { criterion: 'Zamanlama', left: 'Öğrenme süreci devam ederken (sürekli)', right: 'Ünite, dönem veya kurs sonunda' },
        { criterion: 'Temel Amaç', left: 'Eksikleri erken fark etmek ve geri bildirimle öğrenmeyi iyileştirmek', right: 'Başarı düzeyini belgelemek, not veya sertifika vermek' },
        { criterion: 'Mutfak Analojisi', left: 'Aşçının çorbanın tadına bakıp tuzunu ayarlaması', right: 'Müşterinin önüne gelen çorbayı puanlaması' },
      ],
    },
  ],
  quiz: [
    {
      question: 'John Sweller’ın Bilişsel Yük Kuramı’na göre dağınık sayfa tasarımı ve açıklanmamış karmaşık jargon hangi yük türünü artırarak öğrenmeyi bozar?',
      options: ['Konu dışı (extraneous) bilişsel yük', 'Uzun süreli şema kapasitesi', 'Biçimlendirici geri bildirim', 'Kültürel görecelik'],
      correctIndex: 0,
      explanation:
        'Konu dışı bilişsel yük, konunun özünden değil kötü sunum ve gereksiz karmaşıklıktan kaynaklanır; çalışma belleğini boşa tüketir.',
    },
    {
      question: '“Aşçının çorbayı pişirirken tadına bakıp baharatını düzeltmesi” benzetmesi hangi değerlendirme türünü en iyi anlatır?',
      options: [
        'Düzey belirleyici (summative) değerlendirme',
        'Biçimlendirici (formative) değerlendirme',
        'Normatif sosyal etki',
        'Tarihsel anakronizm',
      ],
      correctIndex: 1,
      explanation:
        'Biçimlendirici değerlendirme süreç bitmeden önce eksikleri görüp öğrenmeyi anında iyileştirmeye odaklanır (Black & Wiliam, 1998).',
    },
  ],
  citations: [
    {
      refId: 'sweller-1988',
      usedFor: 'Bilişsel Yük Kuramı, çalışma belleği sınırları ve çözümlü örneklerin acemi öğrenenlerdeki rolü (Katman 201).',
    },
    {
      refId: 'black-wiliam-1998',
      usedFor: 'Biçimlendirici (formative) değerlendirme ve geri bildirimin öğrenme başarısına etkisi (Katman 301 & Quiz).',
    },
    {
      refId: 'seifert-sutton-2009',
      usedFor: 'Bellek stratejileri, sınıf içi değerlendirme ve geçerlilik–güvenilirlik ilkeleri (Katman 101 & 301).',
    },
    {
      refId: 'woolfolk-2019',
      usedFor: 'Öğrenme yanılsaması, aktif geri çağırma ve öz-düzenlemeli öğrenme döngüsü (Katman 101 & 401).',
    },
    {
      refId: 'anderson-krathwohl-2001',
      usedFor: 'Üstbilişsel (metacognitive) bilginin bilişsel süreçlerle ilişkisi (Katman 401).',
    },
    {
      refId: 'babbie-2021',
      usedFor: 'Ölçmede geçerlilik ve güvenilirlik kavramlarının genel metodolojik temeli (Katman 301).',
    },
  ],
  textbooks: [
    {
      author: 'Anita Woolfolk',
      title: 'Educational Psychology',
      level: '201',
      note: 'Bilişsel yük, motivasyon, üstbiliş ve ölçme-değerlendirmede uluslararası standart ders kitabı.',
    },
    {
      author: 'Kelvin Seifert & Rosemary Sutton',
      title: 'Educational Psychology (OER)',
      level: '101–201',
      note: 'Açık erişimli eğitim psikolojisi ve sınıf değerlendirmesi kaynağı.',
    },
  ],
};

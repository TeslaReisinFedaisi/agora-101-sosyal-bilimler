// YENİ MADDE EKLEME ŞABLONU
// Bu dosyayı kopyalayıp src/content/articles/<disiplin-klasoru>/<yeni-id>.js olarak kaydedin.
// Alt çizgi (_) ile başlamayan tüm .js dosyaları uygulama tarafından otomatik olarak algılanır.

export default {
  id: 'ornek-madde-id', // Benzersiz, Türkçe karaktersiz URL kimliği (ör: "kultur-101")
  courseCode: 'SOS-102', // Ders kodu (ör: SB-101, SOS-201, PSK-101, ANT-101, TAR-101, EKO-101, SİY-101)
  discipline: 'sosyoloji', // giris | sosyoloji | psikoloji | antropoloji | tarih | ekonomi | siyaset
  level: 101, // 101 | 201 | 301 | 401
  order: 99, // Aynı disiplin ve seviyedeki sıralama numarası
  readMinutes: 6,
  title: 'Madde Başlığı',
  subtitle: 'Kısa ve açıklayıcı alt başlık',
  summary: 'Maddenin 2-3 cümlelik özet açıklaması.',
  prerequisites: ['sosyal-bilimler-nedir'], // Önce okunması önerilen madde id'leri
  relatedArticles: ['sosyoloji-101'], // İlişkili diğer madde id'leri
  tags: ['etiket1', 'etiket2'],
  learningOutcomes: [
    'Bu maddeyi tamamladığınızda kazanacağınız 1. beceri',
    'Bu maddeyi tamamladığınızda kazanacağınız 2. beceri',
  ],
  // Metin içinde [[kavram-id|Görünen Metin]] yazarak sözlük önizleme linkleri,
  // [@kaynak-id] veya [@kaynak-id|Bölüm 2] yazarak tıklanabilir akademik APA 7 atıfları ekleyebilirsiniz.
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım (101)',
      body: `Sıfırdan başlayanlar için sade, günlük örneklerle zenginleştirilmiş anlatım.\n\nParagrafları boş satırla ayırabilirsiniz. Örneğin [[sosyal-olgu|sosyal olgu]] kavramına link verebilirsiniz.`,
      keyPoints: ['Ana çıkarım 1', 'Ana çıkarım 2'],
    },
    {
      level: 201,
      title: 'Kavramsal Çerçeve ve Mekanizmalar (201)',
      body: `Konunun alt kategorileri, çalışma mekanizmaları ve kurumsal boyutu.`,
      keyPoints: ['Orta seviye çıkarım 1'],
    },
    {
      level: 301,
      title: 'Kuramsal Yaklaşımlar ve Düşünürler (301)',
      body: `Farklı ekollerin ve temel düşünürlerin bu konuya yaklaşımı.`,
      keyPoints: ['Kuramsal çıkarım 1'],
    },
    {
      level: 401,
      title: 'Eleştirel Tartışmalar ve Uzmanlık (401)',
      body: `Güncel akademik tartışmalar, yöntemsel sınırlar ve disiplinlerarası bağlantılar.`,
      keyPoints: ['İleri seviye çıkarım 1'],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış',
    content: 'Bu konuyu gündelik yaşamdan somut bir örnekle açıklayan kısa kutu.',
  },
  comparisons: [
    {
      leftTitle: 'Kavram A',
      rightTitle: 'Kavram B',
      rows: [
        { criterion: 'Odak Noktası', left: 'Kavram A açıklaması', right: 'Kavram B açıklaması' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Konuyu pekiştiren örnek soru?',
      options: ['Seçenek A', 'Seçenek B', 'Seçenek C', 'Seçenek D'],
      correctIndex: 0,
      explanation: 'Doğru cevabın pedagojik açıklaması.',
    },
  ],
  // Her maddenin akademik dayanakları (src/content/references.js içindeki id'ler)
  citations: [
    {
      refId: 'openstax-soc-3e',
      usedFor: 'Bu kaynak dersteki hangi kavram/bölümün dayanağıdır? (Örn: Katman 101 temel tanım).',
    },
  ],
  textbooks: [
    {
      author: 'Yazar Adı',
      title: 'Kitap Adı',
      level: '101',
      note: 'Neden bu kaynak önemli?',
    },
  ],
};

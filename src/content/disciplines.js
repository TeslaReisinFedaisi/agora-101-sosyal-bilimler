export const LEVELS = [
  {
    code: 101,
    shortLabel: '101 · Temel',
    name: 'Giriş (101)',
    bloom: 'Tanıma & Anlama',
    description:
      'Sıfırdan başlayanlar için jargonsuz temel kavramlar, günlük yaşam örnekleri ve üniversite 101 ders kitabı omurgası.',
    color: '#2B6CB0',
    badgeBg: 'rgba(43, 108, 176, 0.12)',
  },
  {
    code: 201,
    shortLabel: '201 · Orta',
    name: 'Yapı ve Mekanizmalar (201)',
    bloom: 'Uygulama & İlişkilendirme',
    description:
      'Alt disiplinler, kurumsal yapılar, araştırma tasarımı ve temel kavramların birbiriyle çalışma biçimleri.',
    color: '#2F855A',
    badgeBg: 'rgba(47, 133, 90, 0.12)',
  },
  {
    code: 301,
    shortLabel: '301 · İleri',
    name: 'Kuramlar ve Yöntembilim (301)',
    bloom: 'Analiz & Karşılaştırma',
    description:
      'Büyük kuramsal ekoller, klasik ve çağdaş düşünürler, epistemolojik tartışmalar ve metodoloji.',
    color: '#B7791F',
    badgeBg: 'rgba(183, 121, 31, 0.14)',
  },
  {
    code: 401,
    shortLabel: '401 · Uzmanlık',
    name: 'Disiplinlerarası Sentez (401)',
    bloom: 'Eleştirel Değerlendirme & Sentez',
    description:
      'Rakip paradigmaların kesişimi, çok boyutlu vaka analizleri ve güncel akademik tartışmalar.',
    color: '#9B2C2C',
    badgeBg: 'rgba(155, 44, 44, 0.12)',
  },
];

export const DISCIPLINE_GROUPS = [
  {
    id: 'core',
    title: 'Temel Sosyal Bilimler',
    badge: 'Çekirdek Disiplinler',
    description:
      'İnsan toplumlarını, zihni, kültürü, geçmişi, kıt kaynakları ve iktidarı kendi özgün kavram ve yöntemleriyle inceleyen temel sosyal bilim dalları.',
  },
  {
    id: 'applied',
    title: 'Uygulamalı ve Çok-Disiplinli Alanlar',
    badge: 'Multidisipliner Köprü',
    description:
      'Birden fazla temel sosyal bilimin (psikoloji, sosyoloji, tarih, felsefe, ekonomi) kuram ve yöntemlerini birleştirerek somut toplumsal pratiklere odaklanan kesişim alanları.',
  },
];

export const DISCIPLINES = [
  {
    id: 'giris',
    group: 'core',
    name: 'Sosyal Bilimlere Giriş',
    shortName: 'Giriş & Yöntem',
    codePrefix: 'SB',
    order: 1,
    color: '#1F4E5F',
    tagline: 'Bilimsel düşünme, sosyal gerçeklik ve disiplinlerarası köprüler',
    description:
      'Sosyal bilimlerin ne olduğunu, doğa bilimlerinden farkını, bilimsel araştırma yöntemlerini ve tüm dalları birbirine bağlayan büyük soruları kapsar.',
    coreQuestion: 'İnsan toplumlarını bilimsel yöntemle nasıl anlayabiliriz?',
  },
  {
    id: 'sosyoloji',
    group: 'core',
    name: 'Sosyoloji',
    shortName: 'Sosyoloji',
    codePrefix: 'SOS',
    order: 2,
    color: '#9B3B2E',
    tagline: 'Toplum, kurumlar, normlar, eşitsizlik ve toplumsal değişim',
    description:
      'Bireysel hayatların görünmez toplumsal yapılar, sınıflar, kurumlar ve kültür tarafından nasıl biçimlendirildiğini inceler.',
    coreQuestion: 'Bireysel dertlerimiz ile toplumsal yapı arasındaki bağ nedir?',
  },
  {
    id: 'psikoloji',
    group: 'core',
    name: 'Psikoloji',
    shortName: 'Psikoloji',
    codePrefix: 'PSK',
    order: 3,
    color: '#5B4B8A',
    tagline: 'Zihin, algı, bellek, duygu, davranış ve grup dinamikleri',
    description:
      'İnsanın zihinsel süreçlerini ve davranışlarını biyolojik, bilişsel, gelişimsel ve sosyal boyutlarıyla araştırır.',
    coreQuestion: 'İnsanlar neden düşündükleri gibi düşünür ve davrandıkları gibi davranır?',
  },
  {
    id: 'antropoloji',
    group: 'core',
    name: 'Antropoloji',
    shortName: 'Antropoloji',
    codePrefix: 'ANT',
    order: 4,
    color: '#2E6F5E',
    tagline: 'Kültür, insan çeşitliliği, ritüeller ve etnografik saha',
    description:
      'İnsanlığı tüm zamanlarda ve coğrafyalarda bütüncül olarak inceleyerek kültürel çeşitliliğin anlam dünyalarını çözer.',
    coreQuestion: 'İnsan olmanın farklı yolları ve ortak paydaları nelerdir?',
  },
  {
    id: 'tarih',
    group: 'core',
    name: 'Tarih',
    shortName: 'Tarih',
    codePrefix: 'TAR',
    order: 5,
    color: '#8C5E2A',
    tagline: 'Zaman içinde değişim, birincil kaynaklar, nedensellik ve tarihyazımı',
    description:
      'Geçmiş insan toplumlarını kanıtlara dayalı olarak yeniden kurar, süreklilik ve kırılma dinamiklerini analiz eder.',
    coreQuestion: 'Geçmiş bugünü nasıl kurdu ve geçmişe dair kanıtları nasıl yorumlarız?',
  },
  {
    id: 'ekonomi',
    group: 'core',
    name: 'Ekonomi',
    shortName: 'Ekonomi',
    codePrefix: 'EKO',
    order: 6,
    color: '#2B5B84',
    tagline: 'Kıtlık, tercihler, teşvikler, piyasalar ve refah dağılımı',
    description:
      'Sınırlı kaynakların üretim, bölüşüm ve tüketim süreçlerinde bireylerin, kurumların ve devletlerin kararlarını inceler.',
    coreQuestion: 'Kıt kaynaklar toplum içinde nasıl tahsis edilir ve bu seçimler kimi etkiler?',
  },
  {
    id: 'siyaset',
    group: 'core',
    name: 'Siyaset Bilimi',
    shortName: 'Siyaset Bilimi',
    codePrefix: 'SİY',
    order: 7,
    color: '#7A304D',
    tagline: 'İktidar, meşruiyet, devlet, rejimler ve kamusal karar alma',
    description:
      'Toplumda kimin, neyi, ne zaman ve nasıl elde ettiğini; otorite, haklar, ideolojiler ve yönetim biçimleri ekseninde inceler.',
    coreQuestion: 'İktidar nasıl kurulur, nasıl meşrulaşır ve nasıl sınırlandırılır?',
  },
  {
    id: 'egitim',
    group: 'applied',
    name: 'Eğitim Bilimleri',
    shortName: 'Eğitim Bilimleri',
    codePrefix: 'EĞT',
    order: 8,
    color: '#0F766E',
    tagline: 'Öğrenme, öğretim tasarımı, ölçme-değerlendirme ve eğitim sosyolojisi',
    description:
      'Psikoloji, sosyoloji, felsefe, tarih ve ekonomiyi birleştiren çok-disiplinli alan; bilginin nasıl öğrenildiğini, ölçüldüğünü ve kuşaktan kuşağa nasıl aktarıldığını inceler.',
    coreQuestion: 'İnsan nasıl kalıcı öğrenir ve eğitim toplumu nasıl dönüştürür?',
    bridges: ['psikoloji', 'sosyoloji', 'tarih', 'ekonomi'],
  },
];

export const LEVEL_MAP = Object.fromEntries(LEVELS.map((l) => [l.code, l]));
export const DISCIPLINE_MAP = Object.fromEntries(DISCIPLINES.map((d) => [d.id, d]));

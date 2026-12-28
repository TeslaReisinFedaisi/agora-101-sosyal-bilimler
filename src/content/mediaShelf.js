/* ============================================================================
   SAKIN AKADEMİ — "İZLE · OKU · DİNLE" DOĞRULANMIŞ MEDYA RAFI
   Her ders/disiplin için en fazla 2-3 seçkin, doğrulanmış açık kaynak.
   Not: YouTube derslerinde "Ayarlar (⚙) → Altyazılar → Otomatik Çevir → Türkçe"
   veya mevcut Türkçe altyazı seçeneğiyle izlenebilir.
   ============================================================================ */

// Ders -> Öne çıkan tek kilit düşünür (metin duvarını kıran sade 1 alıntı kartı)
export const LESSON_THINKER = {
  'sosyal-bilimler-nedir': 'auguste-comte',
  'bilimsel-yontem-ve-arastirma': 'max-weber',
  'sosyal-bilim-felsefesi': 'karl-popper',
  'disiplinlerarasi-sentez': 'fernand-braudel',
  'sosyoloji-101': 'c-wright-mills',
  'toplumsal-normlar-ve-tabakalasma': 'pierre-bourdieu',
  'sosyoloji-kuramlari': 'emile-durkheim',
  'psikoloji-101': 'daniel-kahneman',
  'sosyal-psikoloji': 'hannah-arendt',
  'gelisim-kisilik-ve-kultur': 'jean-piaget',
  'antropoloji-101': 'bronislaw-malinowski',
  'akrabalik-rituel-ve-ekonomi': 'franz-boas',
  'kulturel-gorecelik-ve-yapisalcilik': 'clifford-geertz',
  'tarih-101': 'marc-bloch',
  'donemlendirme-ve-modern-dunya': 'ibn-haldun',
  'tarihyazimi-ve-annales': 'fernand-braudel',
  'ekonomi-101': 'adam-smith',
  'makroekonomi-201': 'john-maynard-keynes',
  'iktisadi-dusunce-tarihi': 'friedrich-hayek',
  'siyaset-bilimi-101': 'max-weber',
  'ideolojiler-ve-kurumlar': 'john-locke',
  'siyaset-felsefesi-ve-ui': 'john-rawls',
  'egitim-bilimleri-101': 'jerome-bruner',
  'egitim-psikolojisi-ve-olcme': 'lev-vygotsky',
  'egitim-sosyolojisi-ve-pedagoji': 'paulo-freire',
};

// Doğrulanmış YouTube ID'leri + OpenStax/CORE/SEP/BBC kaynakları
export const MEDIA_BY_LESSON = {
  'sosyal-bilimler-nedir': {
    watch: [
      {
        title: 'What Is Sociology? — Crash Course Sociology #1',
        provider: 'CrashCourse · Açık Ders',
        youtubeId: 'YnCJU6PaCio',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Gündelik sağduyunun ötesine geçip toplumsal örüntüleri görmeye hızlı ve berrak bir görsel başlangıç.',
      },
      {
        title: 'Karl Popper, Science, & Pseudoscience — Crash Course Philosophy #8',
        provider: 'CrashCourse · Bilim Felsefesi',
        youtubeId: '-X8Xfl0JdTQ',
        duration: '~9 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Bilimsel yaklaşımı gündelik iddialardan ayıran yanlışlanabilirlik ölçütünü somut örneklerle anlatır.',
      },
    ],
    read: [
      {
        title: 'Scientific Method (Hakemli Açık Ansiklopedi)',
        author: 'Brian Hepburn & Hanne Andersen · Stanford Encyclopedia of Philosophy',
        url: 'https://plato.stanford.edu/entries/scientific-method/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Bilimsel yöntemin tarihsel ve felsefi temellerine hakemli bir başvuru kaynağı.',
      },
      {
        title: 'Social Science: An Introduction to the Study of Society',
        author: 'Elgin F. Hunt & David C. Colander',
        url: 'https://openlibrary.org/search?q=Social+Science+Hunt+Colander',
        tag: '101 Ders Kitabı',
        note: 'Tüm sosyal bilim dallarını giriş düzeyinde birleştiren klasik üniversite kitabı (Open Library kaydı).',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: Bilim ve Fikir Tarihi Arşivi',
        provider: 'BBC Radio 4 (Ücretsiz Podcast Arşivi)',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'Üniversite profesörleriyle her bölümde tek bir tarihsel/sosyal kavramı 45 dakikada derinleştiren klasik radyo programı.',
      },
    ],
  },

  'bilimsel-yontem-ve-arastirma': {
    watch: [
      {
        title: 'Sociology Research Methods — Crash Course Sociology #4',
        provider: 'CrashCourse · Araştırma Yöntemleri',
        youtubeId: 'QwhK-iEyXYA',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Hipotez, değişken, anket, saha gözlemi ve korelasyon–nedensellik ayrımını canlı örneklerle özetler.',
      },
    ],
    read: [
      {
        title: 'Introduction to Sociology 3e — Chapter 2: Sociological Research',
        author: 'Conerly, Holmes & Tamang · OpenStax (Rice University)',
        url: 'https://openstax.org/books/introduction-sociology-3e/pages/2-introduction-to-sociological-research',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Araştırma tasarımı, örnekleme ve araştırma etiği için doğrudan okunabilir açık üniversite bölümü.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — Thinking Allowed (Sosyoloji ve Sosyal Araştırma)',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qy05',
        note: 'Güncel sosyal bilim araştırmalarının nasıl tasarlandığını bizzat araştırmacılardan dinlemek için ideal.',
      },
    ],
  },

  'sosyal-bilim-felsefesi': {
    watch: [
      {
        title: 'Karl Popper, Science, & Pseudoscience — Crash Course Philosophy #8',
        provider: 'CrashCourse · Bilim Felsefesi',
        youtubeId: '-X8Xfl0JdTQ',
        duration: '~9 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Popper’ın yanlışlanabilirlik ölçütü ve bilimsel sınama mantığı üzerine özlü anlatım.',
      },
    ],
    read: [
      {
        title: 'Hermeneutics — Stanford Encyclopedia of Philosophy',
        author: 'Theodore George',
        url: 'https://plato.stanford.edu/entries/hermeneutics/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Dilthey, Weber ve Gadamer çizgisinde yorumlayıcı anlama geleneği.',
      },
      {
        title: 'Critical Theory (Frankfurt School) — SEP',
        author: 'Robin Celikates & Jeffrey Flynn',
        url: 'https://plato.stanford.edu/entries/critical-theory/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Frankfurt Okulu ve Habermas’ın eleştirel sosyal bilim felsefesi.',
      },
    ],
    listen: [
      {
        title: 'Philosophy Bites — Bilim ve Sosyal Felsefe Söyleşileri',
        provider: 'Philosophy Bites Podcast',
        url: 'https://philosophybites.com/',
        note: 'Önde gelen filozoflarla 15 dakikalık odaklı epistemoloji ve bilim felsefesi konuşmaları.',
      },
    ],
  },

  'sosyoloji-101': {
    watch: [
      {
        title: 'What Is Sociology? — Crash Course Sociology #1',
        provider: 'CrashCourse · Sosyoloji 101',
        youtubeId: 'YnCJU6PaCio',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Sosyolojik imgelem, toplumsal yapı ve sosyal olgulara giriş.',
      },
      {
        title: 'Major Sociological Paradigms — Crash Course Sociology #2',
        provider: 'CrashCourse · Sosyoloji 101',
        youtubeId: 'DbTt_ySTjaY',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'İşlevselcilik, Çatışma Kuramı ve Sembolik Etkileşimcilik karşılaştırması.',
      },
    ],
    read: [
      {
        title: 'Introduction to Sociology 3e — Chapter 1: An Introduction to Sociology',
        author: 'Conerly, Holmes & Tamang · OpenStax',
        url: 'https://openstax.org/books/introduction-sociology-3e/pages/1-1-what-is-sociology',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Üniversite Sosyoloji 101 ilk hafta okuması — ücretsiz tam metin.',
      },
      {
        title: 'The Sociological Imagination (Toplumbilimsel Düşün)',
        author: 'C. Wright Mills (1959)',
        url: 'https://openlibrary.org/search?q=The+Sociological+Imagination+C.+Wright+Mills',
        tag: 'Klasik Başyapıt',
        note: 'Sosyolojik düşünme alışkanlığının kurucu metni (Open Library kaydı).',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — Thinking Allowed',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qy05',
        note: 'Gündelik hayatın sosyolojisi üzerine haftalık akademik tartışmalar.',
      },
    ],
  },

  'toplumsal-normlar-ve-tabakalasma': {
    watch: [
      {
        title: 'Socialization — Crash Course Sociology #14',
        provider: 'CrashCourse · Sosyoloji',
        youtubeId: 'K-RvJQxqVQc',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Bireyin aile, okul ve akran gruplarıyla toplumun üyesine dönüşme süreci.',
      },
      {
        title: 'Social Stratification — Crash Course Sociology #21',
        provider: 'CrashCourse · Sosyoloji',
        youtubeId: 'SlkIKCMt-Fs',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Kast, sınıf, dikey hareketlilik ve eşitsizlik sistemlerinin görsel özeti.',
      },
    ],
    read: [
      {
        title: 'OpenStax Sociology 3e — Chapter 9: Social Stratification',
        author: 'Conerly, Holmes & Tamang · OpenStax',
        url: 'https://openstax.org/details/books/introduction-sociology-3e',
        tag: 'Ücretsiz 101–201 Kitabı',
        note: 'Sınıf, statü ve toplumsal hareketlilik üzerine açık erişimli ders bölümü.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — Thinking Allowed (Sınıf ve Eşitsizlik Bölümleri)',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qy05',
        note: 'Kültürel sermaye ve toplumsal tabakalaşma üzerine güncel akademik söyleşiler.',
      },
    ],
  },

  'sosyoloji-kuramlari': {
    watch: [
      {
        title: 'Major Sociological Paradigms — Crash Course Sociology #2',
        provider: 'CrashCourse · Kuramlar',
        youtubeId: 'DbTt_ySTjaY',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Makro ve mikro sosyoloji geleneklerinin karşılaştırmalı haritası.',
      },
      {
        title: 'Symbols, Values & Norms — Crash Course Sociology #10',
        provider: 'CrashCourse · Kültür & Sembol',
        youtubeId: 'kGrVhM_Gi8k',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Sembolik etkileşimcilik ve gündelik normların inşası üzerine.',
      },
    ],
    read: [
      {
        title: 'Max Weber — Stanford Encyclopedia of Philosophy',
        author: 'Sung Ho Kim',
        url: 'https://plato.stanford.edu/entries/weber/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Rasyonelleşme, ideal tip, bürokrasi ve Verstehen üzerine kapsamlı hakemli metin.',
      },
      {
        title: 'Karl Marx — Stanford Encyclopedia of Philosophy',
        author: 'Jonathan Wolff & David Leopold',
        url: 'https://plato.stanford.edu/entries/marx/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Tarihsel materyalizm, yabancılaşma ve ideoloji üzerine hakemli kaynak.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time (Marx & Weber Bölümleri)',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'Klasik sosyoloji kuramcılarının dönemleri ve tartışmaları üzerine uzman panelleri.',
      },
    ],
  },

  'psikoloji-101': {
    watch: [
      {
        title: 'Introduction to Psychology (Lecture 1) — Prof. Paul Bloom',
        provider: 'Yale Open Courses · Tam Üniversite Dersi',
        youtubeId: 'P3FKHH2RzjI',
        duration: '~42 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Yale Üniversitesi’nin dünyaca ünlü Psikoloji 101 dersinin açılış oturumu.',
      },
      {
        title: 'Intro to Psychology — Crash Course Psychology #1',
        provider: 'CrashCourse · Hızlı Özet',
        youtubeId: 'vo4pMVb0R6M',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Wundt’tan bilişsel psikolojiye alanın tarihsel haritası.',
      },
      {
        title: 'How We Make Memories — Crash Course Psychology #13',
        provider: 'CrashCourse · Bellek',
        youtubeId: 'bJWZWurmhxo',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Kodlama, çalışma belleği ve uzun süreli bellek süreçlerinin görsel anlatımı.',
      },
    ],
    read: [
      {
        title: 'Psychology 2e — OpenStax (Rice University)',
        author: 'Spielman, Jenkins & Lovett (2020)',
        url: 'https://openstax.org/books/psychology-2e/pages/1-introduction',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Algı, öğrenme, bellek ve biliş bölümlerini ücretsiz okuyabilirsiniz.',
      },
      {
        title: 'Estimating the Reproducibility of Psychological Science (2015)',
        author: 'Open Science Collaboration · Science',
        url: 'https://doi.org/10.1126/science.aac4716',
        tag: 'Hakemli Makale (DOI)',
        note: 'Psikolojide replikasyon krizini belgeleyen dönüm noktası araştırması.',
      },
    ],
    listen: [
      {
        title: 'Hidden Brain — Biliş ve İnsan Davranışı',
        provider: 'Hidden Brain Podcast',
        url: 'https://hiddenbrain.org/',
        note: 'Bilişsel önyargılar, bellek ve karar alma üzerine hikâye odaklı bilim podcasti.',
      },
    ],
  },

  'sosyal-psikoloji': {
    watch: [
      {
        title: 'Social Thinking — Crash Course Psychology #37',
        provider: 'CrashCourse · Sosyal Psikoloji',
        youtubeId: 'h6HLDV0T5Q8',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Temel yükleme hatası, bilişsel çelişki ve ikna mekanizmaları üzerine özlü ders.',
      },
    ],
    read: [
      {
        title: 'Psychology 2e — Chapter 12: Social Psychology',
        author: 'Spielman, Jenkins & Lovett · OpenStax',
        url: 'https://openstax.org/details/books/psychology-2e',
        tag: 'Ücretsiz 101–201 Kitabı',
        note: 'Asch uyum deneyi, Milgram itaat çalışması ve grup dinamikleri bölümü.',
      },
    ],
    listen: [
      {
        title: 'Hidden Brain — Grup Baskısı ve Önyargı Bölümleri',
        provider: 'Hidden Brain Podcast',
        url: 'https://hiddenbrain.org/',
        note: 'Sosyal psikoloji deneylerinin gündelik yaşamdaki yansımaları.',
      },
    ],
  },

  'gelisim-kisilik-ve-kultur': {
    watch: [
      {
        title: 'The Growth of Knowledge (Piaget & Vygotsky) — Crash Course Psychology #18',
        provider: 'CrashCourse · Gelişim Psikolojisi',
        youtubeId: '8nz2dtv--ok',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Piaget’nin bilişsel gelişim evreleri ve Vygotsky’nin sosyokültürel yaklaşımı.',
      },
    ],
    read: [
      {
        title: 'The Weirdest People in the World? (2010)',
        author: 'Henrich, Heine & Norenzayan · Behavioral and Brain Sciences',
        url: 'https://doi.org/10.1017/S0140525X0999152X',
        tag: 'Hakemli Makale (DOI)',
        note: 'Psikolojide kültürlerarası farklılıkları ve WEIRD örneklem yanlılığını belgeleyen makale.',
      },
      {
        title: 'Culture and the Self (1991)',
        author: 'Hazel Rose Markus & Shinobu Kitayama',
        url: 'https://doi.org/10.1037/0033-295X.98.2.224',
        tag: 'Hakemli Makale (DOI)',
        note: 'Bağımsız ve ilişkisel benlik kurgularının kurucu çalışması.',
      },
    ],
    listen: [
      {
        title: 'Hidden Brain — Kültür ve Benlik Bölümleri',
        provider: 'Hidden Brain Podcast',
        url: 'https://hiddenbrain.org/',
        note: 'Kültürün kişilik ve aile ilişkilerini nasıl biçimlendirdiğine dair araştırmalar.',
      },
    ],
  },

  'antropoloji-101': {
    watch: [
      {
        title: 'Symbols, Values & Norms — Crash Course Sociology #10',
        provider: 'CrashCourse · Kültür ve Semboller',
        youtubeId: 'kGrVhM_Gi8k',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Öğrenilmiş ve paylaşılmış kültür kavramı, semboller ve kültürel çeşitlilik.',
      },
    ],
    read: [
      {
        title: 'Introduction to Anthropology — OpenStax (Rice University)',
        author: 'Hasty, Lewis & Snipes (2022)',
        url: 'https://openstax.org/books/introduction-anthropology/pages/1-introduction',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Antropolojinin dört alt dalı ve etnografi için ücretsiz üniversite 101 kitabı.',
      },
      {
        title: 'Relativism — Stanford Encyclopedia of Philosophy',
        author: 'Maria Baghramian & J. Adam Carter',
        url: 'https://plato.stanford.edu/entries/relativism/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Kültürel görecelik ve ahlaki görecelik arasındaki sınırlar üzerine hakemli kaynak.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: Kültür ve Antropoloji Arşivi',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'İnsan toplumlarının tarihsel ve kültürel çeşitliliği üzerine uzman sohbetleri.',
      },
    ],
  },

  'tarih-101': {
    watch: [
      {
        title: 'The Agricultural Revolution — Crash Course World History #1',
        provider: 'CrashCourse · Dünya Tarihi',
        youtubeId: 'Yocja_N5s1I',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Tarihsel kanıtları okuma ve insanlık tarihinin ilk büyük kırılmasına giriş.',
      },
    ],
    read: [
      {
        title: 'World History, Volume 1: To 1500 — OpenStax',
        author: 'Kordas, Lynch, Nelson & Tatlock (2022)',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-introduction',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Birincil kaynaklar, tarihçinin yöntemi ve erken dönem dünya tarihi.',
      },
      {
        title: 'Philosophy of History — Stanford Encyclopedia of Philosophy',
        author: 'Daniel Little',
        url: 'https://plato.stanford.edu/entries/history/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Tarihsel nedensellik, nesnellik ve tarihyazımı üzerine hakemli makale.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: History',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/p01dh5yg',
        note: 'İbn Haldun’dan modern imparatorluklara tarihçilerle derinlemesine radyo panelleri.',
      },
    ],
  },

  'donemlendirme-ve-modern-dunya': {
    watch: [
      {
        title: 'The Columbian Exchange — Crash Course World History #23',
        provider: 'CrashCourse · Küresel Tarih',
        youtubeId: 'HQPA5oNpfM4',
        duration: '~12 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: '1492 sonrası tarım, nüfus ve küresel ağların dönüşümünü canlı haritalarla anlatır.',
      },
      {
        title: 'Coal, Steam, and The Industrial Revolution — Crash Course #32',
        provider: 'CrashCourse · Sanayi Devrimi',
        youtubeId: 'zhL5DCizj5c',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Sanayi Devrimi’nin neden Britanya’da başladığını ve modern dünyayı nasıl kurduğunu özetler.',
      },
    ],
    read: [
      {
        title: 'World History, Volume 2: From 1400 — OpenStax',
        author: 'Kordas, Lynch, Nelson & Tatlock (2022)',
        url: 'https://openstax.org/details/books/world-history-volume-2-from-1400',
        tag: 'Ücretsiz 201 Kitabı',
        note: '1400 sonrası küresel bağlantılar, sanayileşme ve ulus-devletlerin doğuşu.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: History',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/p01dh5yg',
        note: 'Sanayi Devrimi ve erken modern ticaret ağları üzerine tarihçi tartışmaları.',
      },
    ],
  },

  'ekonomi-101': {
    watch: [
      {
        title: 'Intro to Economics — Crash Course Economics #1',
        provider: 'CrashCourse · Ekonomi 101',
        youtubeId: '3ez10ADR_gM',
        duration: '~12 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Kıtlık, fırsat maliyeti ve teşvikler üzerine en anlaşılır 101 başlangıç dersi.',
      },
      {
        title: 'Supply and Demand — Crash Course Economics #4',
        provider: 'CrashCourse · Arz ve Talep',
        youtubeId: 'g9aDizJpd_s',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Piyasa dengesi, fiyat sinyalleri ve arz-talep kaymalarının görsel anlatımı.',
      },
    ],
    read: [
      {
        title: 'The Economy 2.0 — CORE Econ (Ücretsiz İnteraktif 101 Kitabı)',
        author: 'The CORE Econ Team',
        url: 'https://www.core-econ.org/the-economy-2.0/',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Dünya genelinde yüzlerce üniversitede okutulan grafikli ve vaka analizli açık ders kitabı.',
      },
      {
        title: 'Principles of Economics 3e — OpenStax',
        author: 'Greenlaw, Shapiro & MacDonald (2022)',
        url: 'https://openstax.org/books/principles-economics-3e/pages/1-introduction',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Kıtlık, tercihler ve piyasa başarısızlıkları için açık erişim kaynak.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: Ekonomi Tarihi ve Düşünürleri',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'Adam Smith, Keynes ve küresel ticaret tarihi üzerine uzman söyleşileri.',
      },
    ],
  },

  'makroekonomi-201': {
    watch: [
      {
        title: 'Macroeconomics — Crash Course Economics #5',
        provider: 'CrashCourse · Makroekonomi',
        youtubeId: 'd8uTB5XorBw',
        duration: '~13 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'GSYİH, enflasyon ve işsizlik üçlüsünün nasıl ölçüldüğünü ve işlediğini anlatır.',
      },
      {
        title: 'Monetary Policy and the Central Bank — Crash Course Economics #10',
        provider: 'CrashCourse · Para Politikası',
        youtubeId: '1dq7mMort9o',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Merkez bankası faiz kararları, para arzı ve kredi kanallarının işleyişi.',
      },
    ],
    read: [
      {
        title: 'The Economy 2.0: Macroeconomics — CORE Econ',
        author: 'The CORE Econ Team',
        url: 'https://www.core-econ.org/the-economy-2.0/',
        tag: 'Ücretsiz 201 Kitabı',
        note: 'Enflasyon, iş çevrimleri ve merkez bankacılığı üzerine etkileşimli açık ders kitabı.',
      },
    ],
    listen: [
      {
        title: 'Planet Money — Makroekonomi Hikâyeleri',
        provider: 'NPR Planet Money',
        url: 'https://www.npr.org/sections/money/',
        note: 'Enflasyon, faiz ve ekonomik krizleri somut gerçek hayat hikâyeleriyle anlatan kısa bölümler.',
      },
    ],
  },

  'iktisadi-dusunce-tarihi': {
    watch: [
      {
        title: 'Economic Schools of Thought — Crash Course Economics #14',
        provider: 'CrashCourse · İktisat Okulları',
        youtubeId: 'tZvjh1dxz08',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Smith’ten Marx’a, Keynes’ten Hayek ve Friedman’a büyük iktisat tartışmasının özeti.',
      },
      {
        title: 'The 2008 Financial Crisis — Crash Course Economics #12',
        provider: 'CrashCourse · Kriz Analizi',
        youtubeId: 'GPOv72Awo68',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Kuramsal tartışmaların 2008 küresel finans krizinde nasıl sınandığını inceler.',
      },
    ],
    read: [
      {
        title: 'Friedrich Hayek — Stanford Encyclopedia of Philosophy',
        author: 'David Schmidtz & Peter Boettke',
        url: 'https://plato.stanford.edu/entries/hayek/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Bilgi sorunu ve kendiliğinden düzen üzerine hakemli kaynak.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time (Keynes & Marx Bölümleri)',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'Büyük iktisat düşünürlerinin tarihsel bağlamı üzerine akademik tartışmalar.',
      },
    ],
  },

  'siyaset-bilimi-101': {
    watch: [
      {
        title: 'Moral Foundations of Politics (Lecture 1) — Prof. Ian Shapiro',
        provider: 'Yale Open Courses · Tam Üniversite Dersi',
        youtubeId: 'hk2w09v91k8',
        duration: '~47 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Devlet otoritesi, meşruiyet ve siyasal yükümlülük üzerine Yale Üniversitesi açılış dersi.',
      },
    ],
    read: [
      {
        title: 'Introduction to Political Science — OpenStax',
        author: 'Rom, Hidaka & Walker (2022)',
        url: 'https://openstax.org/books/introduction-political-science/pages/1-introduction',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'İktidar, devlet, kurumlar ve demokrasi için açık erişimli 101 ders kitabı.',
      },
      {
        title: 'Political Legitimacy — Stanford Encyclopedia of Philosophy',
        author: 'Fabienne Peter',
        url: 'https://plato.stanford.edu/entries/legitimacy/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Siyasal meşruiyet ve otorite kuramları üzerine hakemli ansiklopedi maddesi.',
      },
    ],
    listen: [
      {
        title: 'BBC Radio 4 — In Our Time: The Social Contract',
        provider: 'BBC Radio 4',
        url: 'https://www.bbc.co.uk/programmes/b006qykl',
        note: 'Devlet meşruiyeti ve siyasal otorite üzerine üniversite hocalarıyla panel.',
      },
    ],
  },

  'siyaset-felsefesi-ve-ui': {
    watch: [
      {
        title: 'Justice: What’s the Right Thing to Do? (Lecture 1) — Prof. Michael Sandel',
        provider: 'Harvard University · Açık Ders',
        youtubeId: 'kBdfcR-8hEY',
        duration: '~54 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Harvard Üniversitesi’nin efsanevi Adalet ve Siyaset Felsefesi dersi.',
      },
      {
        title: 'John Rawls: Picture a Perfect Society — TED-Ed',
        provider: 'TED-Ed · Kısa Animasyon Ders',
        youtubeId: 'wyHLLzmNje0',
        duration: '~5 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Cehalet Peçesi ve Fark İlkesi’ni 5 dakikada berrak biçimde görselleştirir.',
      },
    ],
    read: [
      {
        title: 'John Rawls — Stanford Encyclopedia of Philosophy',
        author: 'Leif Wenar',
        url: 'https://plato.stanford.edu/entries/rawls/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Hakkaniyet olarak adalet ve cehalet peçesi üzerine hakemli başvuru kaynağı.',
      },
      {
        title: 'Political Realism in International Relations — SEP',
        author: 'W. Julian Korab-Karpowicz',
        url: 'https://plato.stanford.edu/entries/realism-intl-relations/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'Thukydides’ten Kenneth Waltz’a uluslararası ilişkilerde realizm geleneği.',
      },
    ],
    listen: [
      {
        title: 'Philosophy Bites — Siyaset ve Adalet Felsefesi',
        provider: 'Philosophy Bites Podcast',
        url: 'https://philosophybites.com/',
        note: 'Rawls, Nozick, Sen ve özgürlük tartışmaları üzerine kısa uzman söyleşileri.',
      },
    ],
  },

  'egitim-bilimleri-101': {
    watch: [
      {
        title: 'Education in Society — Crash Course Sociology #40',
        provider: 'CrashCourse · Eğitim ve Toplum',
        youtubeId: 'R3xKZ-d4zZo',
        duration: '~11 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Eğitimin toplumsal işlevleri, gizli müfredat ve fırsat eşitliği tartışmaları.',
      },
      {
        title: 'The Growth of Knowledge (Piaget & Vygotsky) — Crash Course #18',
        provider: 'CrashCourse · Öğrenme & Gelişim',
        youtubeId: '8nz2dtv--ok',
        duration: '~10 dk',
        lang: 'EN · TR Altyazı Seçeneği',
        note: 'Şemalar, bilişsel gelişim ve Yakınsal Gelişim Alanı (ZPD) görsel özeti.',
      },
    ],
    read: [
      {
        title: 'Educational Psychology (Tam Metin Açık Ders Kitabı)',
        author: 'Kelvin Seifert & Rosemary Sutton · Open Textbook Library',
        url: 'https://open.umn.edu/opentextbooks/textbooks/educational-psychology',
        tag: 'Ücretsiz 101 Kitabı',
        note: 'Öğrenme kuramları, öğretim stratejileri ve değerlendirme üzerine ücretsiz üniversite kitabı.',
      },
      {
        title: 'Philosophy of Education — Stanford Encyclopedia of Philosophy',
        author: 'Siegel, Phillips & Callan',
        url: 'https://plato.stanford.edu/entries/education-philosophy/',
        tag: 'Ücretsiz Açık Erişim',
        note: 'John Dewey, eleştirel düşünme ve demokratik eğitim felsefesi.',
      },
    ],
    listen: [
      {
        title: 'Hidden Brain — Nasıl Öğreniriz ve Alışkanlık Kurarız?',
        provider: 'Hidden Brain Podcast',
        url: 'https://hiddenbrain.org/',
        note: 'Öğrenme bilimi, dikkat ve motivasyon araştırmaları üzerine sade bölümler.',
      },
    ],
  },
};

// Disiplin bazlı varsayılan medya fallback (henüz özel medya yazılmamış 201/301 dersleri için)
const DISCIPLINE_MEDIA_FALLBACK = {
  giris: 'sosyal-bilimler-nedir',
  sosyoloji: 'sosyoloji-101',
  psikoloji: 'psikoloji-101',
  antropoloji: 'antropoloji-101',
  tarih: 'tarih-101',
  ekonomi: 'ekonomi-101',
  siyaset: 'siyaset-bilimi-101',
  egitim: 'egitim-bilimleri-101',
};

export function getMediaForArticle(article) {
  if (!article) return null;
  if (MEDIA_BY_LESSON[article.id]) return MEDIA_BY_LESSON[article.id];
  const fallbackId = DISCIPLINE_MEDIA_FALLBACK[article.discipline];
  return fallbackId ? MEDIA_BY_LESSON[fallbackId] : null;
}

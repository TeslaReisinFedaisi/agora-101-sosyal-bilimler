export default {
  id: 'ekonomi-101',
  courseCode: 'EKO-101',
  discipline: 'ekonomi',
  level: 101,
  order: 1,
  readMinutes: 8,
  title: 'Ekonomi 101: Kıtlık, Fırsat Maliyeti ve Piyasalar',
  subtitle: 'Sınırlı kaynaklar dünyasında tercihler, teşvikler, arz-talep ve kamu politikası',
  summary:
    'Ekonomi yalnızca borsa veya faiz grafikleri değildir; zaman, emek ve doğal kaynaklar sınırlı olduğu için bireylerin ve toplumların nasıl tercih yaptığını inceleyen temel sosyal bilimdir.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['siyaset-bilimi-101', 'toplumsal-normlar-ve-tabakalasma', 'psikoloji-101', 'disiplinlerarasi-sentez'],
  tags: ['ekonomi', '101', 'kıtlık', 'fırsat maliyeti', 'arz talep', 'dışsallık'],
  learningOutcomes: [
    'Kıtlık ve fırsat maliyeti kavramlarını hem finansal hem finansal olmayan kararlara uygulayabilmek',
    'Arz-talep dengesinin fiyatlar aracılığıyla nasıl bilgi taşıdığını açıklayabilmek',
    'Mikroekonomi ile makroekonomi arasındaki kapsam farkını ayırt edebilmek',
    'Piyasa başarısızlığı (dışsallık, kamu malları) ve devletin ekonomideki rolünü kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Ekonomi Aslında Tercihlerin Bilimidir',
      body: `Ekonomi 101’in ilk dersi tek bir gerçekle başlar: **[[kitlik|Kıtlık]]** [@openstax-econ-3e|Bölüm 1] [@mankiw-2021|Bölüm 1]. Dünyadaki zamanımız (günde 24 saat), gelirimiz, temiz suyumuz ve emeğimiz sınırlıdır; ancak istek ve ihtiyaçlarımız neredeyse sınırsızdır. Her şeye aynı anda sahip olamadığımız için sürekli **tercih yapmak** zorundayız.

Her tercihin görünmez bir bedeli vardır; buna **[[firsat-maliyeti|fırsat maliyeti]]** denir. Örneğin bu akşam 2 saat boyunca bu makaleyi okumayı seçtiyseniz, aynı 2 saatte izleyebileceğiniz bir filmden veya çalışıp kazanabileceğiniz ücretten vazgeçtiniz. Ekonomide “bedava öğle yemeği yoktur” sözü tam olarak bunu anlatır: Parayla ödemeseniz bile zamanla veya başka bir fırsattan vazgeçerek ödersiniz.

İkinci temel ilke **teşviklerdir (incentives)**: İnsanlar ödül ve maliyet değiştiğinde davranışlarını değiştirir. Bir ürüne vergi konduğunda tüketimi düşer; toplu taşıma ucuzlayıp hızlandığında daha çok insan arabasını evde bırakır.`,
      keyPoints: [
        'Kıtlık olmasaydı ekonomi bilimine de gerek kalmazdı.',
        'Bir kararın gerçek maliyeti, vazgeçtiğiniz en iyi ikinci seçenektir (fırsat maliyeti).',
      ],
    },
    {
      level: 201,
      title: 'Mikroekonomi, Makroekonomi ve Arz-Talep',
      body: `Ekonomi bilimi iki ana ölçekte çalışır:
- **Mikroekonomi:** Hanehalkları, tüketiciler, şirketler ve tek tek piyasaların işleyişini inceler. Temel motoru **arz ve talep**tir. Bir malın fiyatı düştüğünde alıcıların talep ettiği miktar genelde artar (*talep yasası*); fiyat yükseldiğinde üreticilerin üretmek istediği miktar artar (*arz yasası*). Fiyatlar piyasada kıtlık sinyali taşır.
- **Makroekonomi:** Ülke ve dünya ekonomisinin bütününü inceler. Dört ana göstergesi vardır: **GSYİH (ekonomik büyüme)**, **enflasyon** (fiyatlar genel düzeyinin sürekli artışı), **işsizlik oranı** ve **dış ticaret dengesi**.

Ekonominin çok önemli bir gerçeği de **piyasa başarısızlıklarıdır** [@openstax-econ-3e|Bölüm 12] [@core-econ-2]. Serbest piyasa her zaman en iyi sonucu üretmez! Örneğin bir fabrika nehir suyunu kirleterek ürününü ucuza satıyorsa, kirli suyun sağlık faturasını toplum öder — buna olumsuz **[[disssallik|dışsallık]]** denir. Benzer şekilde sokak aydınlatması, temel bilim araştırması veya ulusal savunma gibi **kamu mallarını** özel piyasa tek başına yeterince üretemez; burada kamusal düzenleme devreye girer.`,
      keyPoints: [
        'Mikroekonomi tekil aktörlere ve piyasalara; makroekonomi enflasyon, işsizlik ve büyümeye bakar.',
        'Dışsallıklar, tekeller ve bilgi asimetrisi piyasa başarısızlıklarının ana nedenleridir.',
      ],
    },
    {
      level: 301,
      title: 'Büyük İktisat Ekolleri: Klasikler, Keynes ve Kurumsalcılar',
      body: `Ekonomi tek sesli bir mühendislik değil, canlı kuramsal tartışmaların olduğu bir sosyal bilimdir:
1. **Klasik ve Neoklasik İktisat (Adam Smith, Alfred Marshall):** İşbölümü, serbest ticaret ve rekabetçi piyasaların kaynakları verimli dağıttığını vurgular.
2. **Keynesyen İktisat (John Maynard Keynes):** 1929 Büyük Buhranı’nda piyasaların kendi haline bırakıldığında uzun süreli yüksek işsizlik tuzağına düşebileceğini gösterdi; kriz dönemlerinde devletin harcama ve para politikalarıyla toplam talebi desteklemesini savundu [@keynes-1936].
3. **Kurumsal İktisat (Douglass North, Daron Acemoğlu):** Neden bazı ülkeler zengin, bazıları yoksuldur? Yanıt yalnızca coğrafya değil, **kapsayıcı kurumlar**dır (mülkiyet güvencesi, hukukun üstünlüğü, şeffaf eğitim ve rekabet ortamı) [@acemoglu-robinson-2012].
4. **Davranışsal İktisat (Daniel Kahneman, Richard Thaler):** Klasik ekonominin “kusursuz rasyonel insan (*homo economicus*)” varsayımını psikoloji deneyleriyle yeniledi; insanların kayıptan aşırı kaçındığını ve şimdiki zamana orantısız ağırlık verdiğini gösterdi [@kahneman-2011].`,
      keyPoints: [
        'Ekonomide “devlet mi, piyasa mı?” sorusunun yanıtı dönemlere, kriz koşullarına ve kurumsal kaliteye göre değişir.',
        'Davranışsal ve kurumsal iktisat, ekonomiyi yeniden psikoloji, tarih ve siyasetle buluşturmuştur.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: GSYİH’nin Sınırları, Eşitsizlik ve Ekolojik Ekonomi',
      body: `401 düzeyinde modern iktisat kendi ölçümlerini sorgular. **GSYİH (Gayrisafi Yurtiçi Hasıla)** bir ekonomide üretilen mal ve hizmetlerin toplam piyasa değerini ölçer ama önemli kör noktaları vardır:
- Ev içi ücretsiz bakım emeğini ölçmez.
- Bir trafik kazası veya çevre felaketi temizlik/tamir harcaması yarattığı için GSYİH’yi artırabilir!
- Gelirin toplumda adil mi yoksa çok küçük bir azınlıkta mı toplandığını tek başına göstermez (**Gini katsayısı** ve Thomas Piketty’nin servet eşitsizliği çalışmaları bu yüzden kritiktir).

Amartya Sen’in **Yapabilirlik Yaklaşımı** (İnsani Gelişme Endeksi’nin temeli) [@sen-1999] ve **Ekolojik İktisat**, kalkınmayı yalnızca üretim hacmiyle değil; sağlık, eğitim, özgürlük ve gezegenin ekolojik sınırlarıyla birlikte ölçmeyi önerir [@core-econ-2].`,
      keyPoints: [
        'GSYİH faydalı bir ekonomik faaliyet göstergesidir ama tek başına toplumsal refahı ölçmeye yetmez.',
        'Modern kalkınma iktisadı büyüme kadar bölüşüm adaleti ve ekolojik sürdürülebilirliği de merkeze alır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Batık Maliyet Yanılgısı” (Sunk Cost Fallacy)',
    content:
      'Sinemaya 200 TL verip bilet aldınız; filmin ilk 30 dakikası korkunç sıkıcı. Pek çok kişi “Para verdim, bari sonuna kadar izleyeyim” diye salonda kalır. Oysa o 200 TL zaten harcanmıştır ve geri gelmeyecektir (**batık maliyet**). Salonda kalarak hem paranızı hem de kalan 1,5 saatinizi kaybedersiniz! Ekonomik düşünme, geçmişte geri dönmeyecek maliyetlere değil, *bundan sonraki* fırsat maliyetine bakmayı öğretir.',
  },
  comparisons: [
    {
      leftTitle: 'Mikroekonomi',
      rightTitle: 'Makroekonomi',
      rows: [
        { criterion: 'Ölçek', left: 'Birey, aile, şirket, tek bir sektör', right: 'Ulusal ekonomi ve küresel sistem' },
        { criterion: 'Örnek Sorular', left: 'Kahve fiyatı artarsa talep ne kadar düşer?', right: 'Merkez bankası faiz artırırsa enflasyon ve işsizlik nasıl etkilenir?' },
        { criterion: 'Analoji', left: 'Ağaçları tek tek incelemek', right: 'Ormanın bütününü ve iklimini incelemek' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Üniversiteye gitmek için tam zamanlı bir iş teklifini reddeden bir öğrencinin vazgeçtiği yıllık maaş, ekonomide hangi kavramın parçasıdır?',
      options: ['Batık maliyet', 'Fırsat maliyeti', 'Olumlu dışsallık', 'Anomi'],
      correctIndex: 1,
      explanation:
        'Üniversite eğitiminin gerçek maliyeti yalnızca harç ve kitap parası değil, aynı zamanda çalışmayarak vazgeçilen gelir (fırsat maliyeti) toplamıdır.',
    },
    {
      question: 'Bir fabrikanın üretim sırasında havayı kirletmesi sonucu çevrede yaşayanların sağlık harcamalarının artması hangi kavrama örnektir?',
      options: ['Olumsuz dışsallık', 'Kültürel sermaye', 'Kamu malı', 'Klasik koşullanma'],
      correctIndex: 0,
      explanation:
        'Alıcı ile satıcı dışındaki üçüncü taraflara telafi edilmeden yüklenen maliyetlere olumsuz dışsallık denir.',
    },
  ],
  citations: [
    {
      refId: 'openstax-econ-3e',
      usedFor: 'Kıtlık, fırsat maliyeti, arz–talep, dışsallıklar, kamu malları ve makroekonomi göstergeleri (Katman 101–201).',
    },
    {
      refId: 'core-econ-2',
      usedFor: 'Modern Ekonomi 101 çerçevesi, piyasa başarısızlıkları, eşitsizlik ve ekolojik sınırlar (Katman 201 & 401).',
    },
    {
      refId: 'mankiw-2021',
      usedFor: 'Ekonominin on temel ilkesi, teşvikler ve batık maliyet yanılgısı (Katman 101 & Günlük Hayat).',
    },
    {
      refId: 'keynes-1936',
      usedFor: 'Toplam talep yetersizliği ve kriz dönemlerinde makroekonomik politika temeli (Katman 301).',
    },
    {
      refId: 'acemoglu-robinson-2012',
      usedFor: 'Kapsayıcı kurumların ekonomik kalkınmadaki rolü (Katman 301).',
    },
    {
      refId: 'kahneman-2011',
      usedFor: 'Kayıptan kaçınma ve davranışsal iktisadın sınırlı rasyonellik bulguları (Katman 301).',
    },
    {
      refId: 'sen-1999',
      usedFor: 'GSYİH ötesinde yapabilirlik ve özgürlük temelli kalkınma ölçütü (Katman 401).',
    },
  ],
  textbooks: [
    {
      author: 'N. Gregory Mankiw',
      title: 'Ekonominin İlkeleri (Principles of Economics)',
      level: '101',
      note: 'Dünya üniversitelerinde Ekonomi 101 için en yaygın kullanılan, on temel ilke üzerine kurulu ders kitabı.',
    },
    {
      author: 'CORE Econ Ekibi',
      title: 'The Economy (Açık Erişim Ders Kitabı)',
      level: '101–201',
      note: 'Tarih, eşitsizlik, kurumlar ve güncel krizleri merkeze alan ücretsiz modern üniversite 101 kaynağı.',
    },
    {
      author: 'Ha-Joon Chang',
      title: 'Ekonomi Rehberi',
      level: '101–201',
      note: 'Farklı iktisat okullarını sade ve eleştirel bir üslupla karşılaştırır.',
    },
  ],
};

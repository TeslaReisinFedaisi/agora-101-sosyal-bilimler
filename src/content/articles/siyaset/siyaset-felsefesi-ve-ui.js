export default {
  id: 'siyaset-felsefesi-ve-ui',
  courseCode: 'SİY-301',
  discipline: 'siyaset',
  level: 301,
  order: 1,
  readMinutes: 9,
  title: 'Siyaset Felsefesi ve Uluslararası İlişkiler Kuramları',
  subtitle: 'Toplumsal sözleşme ve adalet kuramlarından küresel anarşi, realizm ve inşacılığa',
  summary:
    'Devlete neden itaat ederiz, adil bir toplum nasıl tasarlanır ve devletler üstünde bir dünya hükümeti yokken uluslararası sistem nasıl işler? Siyaset kuramının zirve tartışmalarını keşfedin.',
  prerequisites: ['siyaset-bilimi-101', 'ideolojiler-ve-kurumlar'],
  relatedArticles: ['disiplinlerarasi-sentez', 'sosyal-bilim-felsefesi', 'iktisadi-dusunce-tarihi'],
  tags: ['siyaset felsefesi', 'toplumsal sözleşme', 'rawls', 'uluslararası ilişkiler', 'realizm', 'inşacılık', '301'],
  learningOutcomes: [
    'Hobbes, Locke ve Rousseau’nun toplumsal sözleşme kuramlarındaki insan doğası ve egemenlik farklarını karşılaştırabilmek',
    'John Rawls’un “cehalet peçesi” ve “fark ilkesi” üzerinden adalet kuramını açıklayabilmek',
    'Uluslararası İlişkilerde Realizm, Liberalizm ve İnşacılık (Constructivism) okullarını ayırt edebilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Toplumsal Sözleşme: Hobbes, Locke ve Rousseau',
      body: `Siyaset felsefesinin en köklü sorusu şudur: *“Özgür doğan insanlar neden bir devletin kurallarına uymayı kabul etmelidir?”* 17. ve 18. yüzyılın üç büyük düşünürü bunu **[[toplumsal-sozlesme|toplumsal sözleşme]]** metaforuyla yanıtladı [@sep-legitimacy]:

1. **Thomas Hobbes (*Leviathan*, 1651):** Devletsiz bir “doğa durumu” güvenlik olmadığı için “herkesin herkesle savaşı”dır; yaşam “yalnız, yoksul, kaba ve kısadır” [@hobbes-1651]. İnsanlar can güvenliği uğruna yetkilerini güçlü bir egemene devreder.
2. **John Locke (*İkinci İnceleme*, 1689):** Doğa durumu mutlak kaos değildir; insanların devletten önce de **yaşam, özgürlük ve mülkiyet** hakları vardır [@sep-locke-political]. Devlet bu hakları korumak için sınırlı yetkiyle kurulur; sözleşmeyi bozup zorbalığa saparsa yurttaşların onu değiştirme hakkı vardır.
3. **Jean-Jacques Rousseau (*Toplum Sözleşmesi*, 1762):** Özgürlük, kendi koyduğumuz yasaya uymaktır [@rousseau-1762]. Meşru egemenlik bir krala değil, ortak iyiyi arayan yurttaşların **genel iradesine** aittir.`,
      keyPoints: [
        'Hobbes güvenliği, Locke bireysel hakları ve sınırlı devleti, Rousseau ise demokratik halk egemenliğini merkeze koyar.',
      ],
    },
    {
      level: 201,
      title: 'Çağdaş Adalet Kuramı: John Rawls ve Cehalet Peçesi',
      body: `20. yüzyıl siyaset felsefesinin en etkili düşünürü **John Rawls**, *Bir Adalet Teorisi* (1971) eserinde şu parlak düşünce deneyini ortaya attı [@rawls-1971] [@sep-rawls]:

Bir toplumun temel anayasal ve ekonomik kurallarını tasarlayacaksınız ama bunu bir **[[cehalet-pecesi|cehalet peçesinin]] (veil of ignorance)** arkasında yapıyorsunuz. Yani peçe kalktığında zengin mi yoksul mu, çoğunluk mu azınlık mı, sağlıklı mı engelli mi, kadın mı erkek mi olacağınızı *bilmiyorsunuz*. Rawls’a göre akılcı insanlar kendi en kötü ihtimallerini de koruyacak iki temel adalet ilkesi seçer:
1. **Eşit Özgürlük İlkesi:** Herkes en geniş temel hak ve özgürlüklere (ifade, vicdan, seçme-seçilme) eşit biçimde sahip olmalıdır.
2. **Fırsat Eşitliği ve Fark İlkesi:** Toplumsal ve ekonomik eşitsizlikler ancak (a) makamlar herkese adil fırsat eşitliğiyle açıksa ve (b) bu eşitsizlik **toplumdaki en dezavantajlı kesimin yararına** işliyorsa adil sayılabilir.

Buna karşılık **Robert Nozick** gibi liberteryen düşünürler yeniden dağıtımın bireysel mülkiyet haklarını zedelediğini, **Amartya Sen** ise soyut kusursuz kurumlardan çok gerçek hayattaki somut adaletsizlikleri azaltmaya odaklanmak gerektiğini savunmuştur [@sen-1999].`,
      keyPoints: [
        'Cehalet peçesi, kendi kişisel çıkarımızdan sıyrılıp tarafsız adalet ilkeleri düşünmemizi sağlayan güçlü bir felsefi araçtır.',
      ],
    },
    {
      level: 301,
      title: 'Uluslararası İlişkiler: Anarşi Dünyasında Realizm ve Liberalizm',
      body: `Ülke içinde hukuku uygulayan polis ve mahkemeler vardır; peki ya devletler arasındaki ilişkilerde? Uluslararası sistemin en belirleyici özelliği **[[uluslararasi-anarsi|uluslararası anarşidir]]** — yani devletlerin üstünde hepsini zorlayabilecek bir dünya hükümeti yoktur [@openstax-polisci-2022|Bölüm 14].

Bu gerçeği iki büyük klasik kuram farklı okur:
- **Realizm / Neorealizm (Thukydides, Hans Morgenthau, Kenneth Waltz):** Anarşik bir dünyada her devletin birinci önceliği hayatta kalmak ve güvenliğini sağlamaktır (*kendi başının çaresine bakma / self-help*) [@waltz-1979] [@sep-ir-realism]. Bir devlet savunmasını güçlendirdiğinde komşusu bunu tehdit sanıp o da silahlanır (**güvenlik ikilemi**). Barış, ahlaki iyi niyetle değil **güç dengesiyle** korunur.
- **Liberal Kurumsalcılık:** Devletler yalnızca çatışmaz; ortak çıkarlar için uluslararası kurumlar (BM, DTÖ, AB), ticari karşılıklı bağımlılık ve uluslararası hukuk yoluyla kalıcı işbirliği kurabilirler. Ayrıca **Demokratik Barış Tezi**, yerleşik demokrasilerin birbirleriyle neredeyse hiç savaşa girmediğini ampirik olarak vurgular [@openstax-polisci-2022|Bölüm 14].`,
      keyPoints: [
        'Realizm güç dengesi, ulusal çıkar ve güvenlik ikilemine; Liberalizm ise uluslararası kurumlar, ticaret ve hukuka odaklanır.',
      ],
    },
    {
      level: 401,
      title: 'İnşacılık (Constructivism): “Anarşi, Devletlerin Ondan Ne Yaptığıdır”',
      body: `Soğuk Savaş’ın büyük bir dünya savaşı olmadan barışçıl biçimde sona ermesi, salt askeri güç hesabına dayanan katı realizmi sarstı. Sosyolojiden esinlenen **Alexander Wendt**, Uluslararası İlişkilerde **İnşacılık (Constructivism)** okulunu sistemleştirdi [@wendt-1999].

Wendt’in meşhur örneği son derece yalındır: *ABD için İngiltere’nin sahip olduğu yüzlerce nükleer başlık hiçbir tehdit oluşturmazken, Kuzey Kore’nin elindeki birkaç başlık büyük bir güvenlik krizi yaratır.* Neden? Çünkü silahların maddi sayısı kadar, devletlerin birbirine dair kurduğu **kimlik, ortak normlar ve güven ilişkisi** belirleyicidir! Bu yüzden Wendt’in ünlü sözüyle: **“Anarşi, devletlerin ondan ne yaptığıdır.”** Uluslararası sistem doğa yasası gibi değişmez değil, tarihsel ve toplumsal olarak inşa edilen bir alandır.`,
      keyPoints: [
        'İnşacılık, maddi askeri ve ekonomik gücün yanında fikirlerin, kimliklerin ve uluslararası normların da dünya siyasetini şekillendirdiğini gösterir.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Pastayı En Adil Nasıl Bölersiniz? (Rawls Prensibi)',
    content:
      'İki çocuğa bir pastayı en adil biçimde paylaştırmanın klasik kuralı şudur: “Biri keser, diğeri ilk dilimi seçer.” Kesen çocuk hangi dilimin kendine kalacağını bilmediği için (küçük bir cehalet peçesi!) olabildiğince eşit kesmeye çalışır. Rawls’un bütün adalet kuramı, bu yalın tarafsızlık sezgisinin toplumun anayasasına ve ekonomik kurumlarına uygulanmış halidir.',
  },
  comparisons: [
    {
      leftTitle: 'Realizm (Uluslararası İlişkiler)',
      rightTitle: 'Liberalizm & İnşacılık',
      rows: [
        { criterion: 'Ana Aktörler', left: 'Egemen ulus-devletler', right: 'Devletler + uluslararası örgütler, şirketler, sivil toplum ve norm ağları' },
        { criterion: 'Temel Dinamik', left: 'Güç dengesi, ulusal çıkar ve güvenlik ikilemi', right: 'Kurumsal işbirliği, karşılıklı bağımlılık, kimlik ve uluslararası normlar' },
        { criterion: 'Değişim Olasılığı', left: 'Güç siyasetinin doğası tarih boyunca değişmez', right: 'Kurumlar ve ortak kimlikler uluslararası düzeni barışçıl yönde dönüştürebilir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'John Rawls’un “cehalet peçesi” düşünce deneyinin temel amacı nedir?',
      options: [
        'İnsanların eğitim almasını engellemek',
        'Kendi toplumsal konumumuzu ve ayrıcalıklarımızı bilmediğimizi varsayarak tarafsız ve hakkaniyetli adalet ilkeleri belirlemek',
        'Seçim sistemlerini belirlemek',
        'Devletsiz doğa durumuna geri dönmek',
      ],
      correctIndex: 1,
      explanation:
        'Rawls (1971), bireyler kendi sınıf, kimlik veya yetenek konumlarını bilmeden kural koysalardı en dezavantajlıları da koruyan adil ilkeler seçeceklerini savunur.',
    },
    {
      question: '“Anarşi, devletlerin ondan ne yaptığıdır” sözüyle uluslararası ilişkilerde kimliklerin ve normların belirleyici rolünü vurgulayan kuram hangisidir?',
      options: ['Yapısal Realizm', 'İnşacılık (Constructivism)', 'Monetarizm', 'Pozitivizm'],
      correctIndex: 1,
      explanation:
        'Alexander Wendt (1999), maddi güç kapasitelerinin anlamının devletler arasındaki dostluk, düşmanlık ve ortak normlar aracılığıyla inşa edildiğini göstermiştir.',
    },
  ],
  citations: [
    {
      refId: 'hobbes-1651',
      usedFor: 'Doğa durumu, güvenlik ihtiyacı ve egemenlik sözleşmesi (Bölüm 1).',
    },
    {
      refId: 'sep-locke-political',
      usedFor: 'Doğal haklar, rıza ve sınırlı anayasal devlet kuramı (Bölüm 1).',
    },
    {
      refId: 'rousseau-1762',
      usedFor: 'Halk egemenliği ve genel irade kavramı (Bölüm 1).',
    },
    {
      refId: 'sep-legitimacy',
      usedFor: 'Toplumsal sözleşme geleneği ve siyasal yükümlülük çerçevesi (Bölüm 1).',
    },
    {
      refId: 'rawls-1971',
      usedFor: 'Cehalet peçesi, eşit özgürlük ilkesi ve fark ilkesi (Bölüm 2 & Quiz).',
    },
    {
      refId: 'sep-rawls',
      usedFor: 'Rawls’un adalet kuramı üzerine hakemli açık erişim kaynak (Bölüm 2).',
    },
    {
      refId: 'sen-1999',
      usedFor: 'Soyut adalet kuramlarına karşı somut yapabilirlik yaklaşımı (Bölüm 2).',
    },
    {
      refId: 'openstax-polisci-2022',
      usedFor: 'Uluslararası anarşi, liberal kurumsalcılık ve demokratik barış tezi (Bölüm 3).',
    },
    {
      refId: 'waltz-1979',
      usedFor: 'Yapısal realizm, kendi başının çaresine bakma ve güç dengesi (Bölüm 3).',
    },
    {
      refId: 'sep-ir-realism',
      usedFor: 'Uluslararası ilişkilerde realizm geleneği için hakemli açık erişim kaynak (Bölüm 3).',
    },
    {
      refId: 'wendt-1999',
      usedFor: 'İnşacılık (Constructivism) kuramı ve nükleer silah/kimlik örneği (Bölüm 4 & Quiz).',
    },
  ],
  textbooks: [
    {
      author: 'John Rawls',
      title: 'Bir Adalet Teorisi (A Theory of Justice)',
      level: '301–401',
      note: 'Çağdaş siyaset felsefesinin en temel adalet ve eşitlik eseri.',
    },
    {
      author: 'Mark Carl Rom, Masaki Hidaka & Rachel Bzostek Walker',
      title: 'Introduction to Political Science (OpenStax — Bölüm 14)',
      level: '201–301',
      note: 'Uluslararası ilişkiler kuramları için açık erişimli üniversite kaynağı.',
    },
  ],
};

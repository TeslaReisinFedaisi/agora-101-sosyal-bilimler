export default {
  id: 'sosyal-bilim-felsefesi',
  courseCode: 'SB-301',
  discipline: 'giris',
  level: 301,
  order: 1,
  readMinutes: 9,
  title: 'Sosyal Bilim Felsefesi ve Epistemoloji',
  subtitle: 'Pozitivizm, hermenötik, eleştirel kuram, eleştirel gerçekçilik ve paradigma tartışmaları',
  summary:
    'Sosyal bilimciler yalnızca veri toplamaz; “toplumsal gerçeklik nedir?” (ontoloji) ve “onu nasıl güvenilir biçimde bilebiliriz?” (epistemoloji) sorularına farklı felsefi yanıtlar verir.',
  prerequisites: ['sosyal-bilimler-nedir', 'bilimsel-yontem-ve-arastirma'],
  relatedArticles: ['disiplinlerarasi-sentez', 'sosyoloji-kuramlari', 'tarihyazimi-ve-annales', 'kulturel-gorecelik-ve-yapisalcilik'],
  tags: ['epistemoloji', 'bilim felsefesi', 'pozitivizm', 'hermenötik', 'eleştirel gerçekçilik', '301'],
  learningOutcomes: [
    'Ontoloji, epistemoloji ve metodoloji kavramları arasındaki mantıksal zinciri açıklayabilmek',
    'Pozitivizm, hermenötik (yorumlayıcılık), eleştirel kuram ve eleştirel gerçekçilik yaklaşımlarını karşılaştırabilmek',
    'Popper’ın yanlışlanabilirlik ölçütü ile Kuhn’un paradigma kavramı arasındaki temel farkı yorumlayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Ontoloji, Epistemoloji ve Metodoloji Zinciri',
      body: `Her sosyal bilim araştırmasının arkasında çoğu zaman dile getirilmeyen üç felsefi soru yatar [@neuman-2014|Bölüm 4] [@sep-social-ontology]:

1. **Ontoloji (“Ne vardır?”):** Toplumsal gerçeklik, bireylerin zihninden bağımsız nesnel bir yapı mıdır, yoksa insanların dil ve etkileşimle sürekli yeniden ürettiği bir anlam ağı mıdır?
2. **[[epistemoloji|Epistemoloji]] (“Nasıl bilebiliriz?”):** Güvenilir bilgiye yalnızca sayısal ölçüm ve nedensel yasalarla mı ulaşılır, yoksa insan eylemini içeriden yorumlayarak mı?
3. **Metodoloji (“Hangi araçla araştırmalıyız?”):** Ontoloji ve epistemolojiye bağlı olarak anket, deney, arşiv veya etnografi gibi yöntem seçimleri şekillenir.

Örneğin bir araştırmacı “yoksulluğu” yalnızca gelir eşiği olarak tanımlıyorsa nicel ölçüme yönelir; yoksulluğun gündelik yaşamda yarattığı utanç ve dışlanma deneyimini merak ediyorsa derinlemesine görüşmelere başvurur. Yani yöntem tercihi, arkasındaki bilgi felsefesinden kopuk değildir.`,
      keyPoints: [
        'Ontoloji gerçekliğin doğasını, epistemoloji bilginin ölçütünü, metodoloji ise araştırma stratejisini belirler.',
        'Farklı yöntemler arasındaki gerilimler çoğu zaman teknik değil, felsefi varsayım farklarından doğar.',
      ],
    },
    {
      level: 201,
      title: 'Açıklama mı, Anlama mı? Pozitivizm ve Hermenötik',
      body: `Sosyal bilim felsefesinin en köklü ayrımı, doğa bilimlerinin yöntemini topluma taşıyan [[pozitivizm|pozitivizm]] ile insan bilimlerinin özgünlüğünü savunan [[hermenotik|hermenötik (yorumsamacılık)]] arasındadır [@sep-hermeneutics] [@chalmers-2013].

- **Pozitivist Gelenek:** Auguste Comte ve Émile Durkheim [@durkheim-1895] çizgisinde, toplumsal olguların dışsal düzenlilikler taşıdığını, gözlem ve istatistikle **açıklanabileceğini (Erklären)** savunur.
- **Hermenötik / Yorumlayıcı Gelenek:** Wilhelm Dilthey, Hans-Georg Gadamer ve Max Weber [@sep-weber] çizgisinde, insan eyleminin fiziksel hareketten farklı olarak *niyet ve anlam* taşıdığını vurgular. Bu nedenle amaç, tekil bağlamı içeriden **anlamaktır (Verstehen)**.
- **Hermenötik Döngü:** Bir parçayı (ör. bir atasözünü veya bir siyasal konuşmayı) anlamak için bütünü (o dönemin kültürünü), bütünü anlamak içinse parçaları tekrar tekrar okumamız gerekir [@sep-hermeneutics].`,
      keyPoints: [
        'Pozitivizm genel yasalara ve nedensel açıklamaya (Erklären), hermenötik ise bağlamsal anlamaya (Verstehen) odaklanır.',
      ],
    },
    {
      level: 301,
      title: 'Popper, Kuhn ve Bilimsellik Ölçütü Tartışması',
      body: `20. yüzyılda bilim felsefesini derinden dönüştüren iki düşünür, sosyal bilimlerin nasıl ilerlediğine dair birbirini tamamlayan ama gerilimli iki tablo çizdi [@chalmers-2013] [@sep-scientific-method]:

- **Karl Popper ve [[yanlislanabilirlik|Yanlışlanabilirlik]]:** Popper’a göre bir kuramı doğrulayan binlerce örnek bulmak onu kesinleştirmez (bin beyaz kuğu görmek “tüm kuğular beyazdır” önermesini kanıtlamaz, tek bir siyah kuğu çürütür) [@popper-1959]. Bir kuramı bilimsel yapan şey, hangi ampirik gözlemlerle **yanlışlanabileceğini** açıkça gösterebilmesidir.
- **Thomas Kuhn ve [[paradigma|Paradigmalar]]:** Bilim tarihini inceleyen Kuhn, bilim insanlarının günlük pratikte sürekli kendi kuramlarını çürütmeye çalışmadığını; tersine belirli bir **paradigma** içinde *olağan bilim* yaptıklarını gösterdi [@kuhn-1962]. Çözülemeyen aykırılıklar biriktiğinde bunalım doğar ve eski çerçevenin yerini yeni bir paradigma alır (*bilimsel devrim*). Sosyal bilimlerde ise çoğu zaman aynı anda birden fazla rakip paradigma bir arada yaşar.`,
      keyPoints: [
        'Popper bilimin normatif idealini (eleştirel yanlışlama), Kuhn ise bilim topluluklarının tarihsel pratiğini (paradigmalar) ortaya koyar.',
      ],
    },
    {
      level: 401,
      title: 'Üçüncü Yollar: Eleştirel Kuram ve Eleştirel Gerçekçilik',
      body: `Çağdaş sosyal bilim felsefesi, saf pozitivizm ile “her yorum eşittir” diyen aşırı görecelik arasındaki sıkışmayı iki güçlü yaklaşımla aşmaya çalışır:

1. **Eleştirel Kuram (Frankfurt Okulu — Horkheimer, Adorno, Jürgen Habermas):** Sosyal bilimin yalnızca var olan düzeni fotoğraflamakla yetinmeyeceğini; bilginin hangi çıkarlarla iç içe geçtiğini sorgulayarak özgürleşmeye katkı sunması gerektiğini savunur [@sep-critical-theory]. Habermas, teknik/araçsal bilginin yanında iletişimsel anlama ve eleştirel öz-düşünümün zorunlu olduğunu vurgular.
2. **[[elestirel-gercekcilik|Eleştirel Gerçekçilik]] (Roy Bhaskar):** Bhaskar üçlü bir ayrım sunar [@bhaskar-1979]: Dış dünyada gerçek toplumsal yapılar ve mekanizmalar vardır (*ontolojik gerçekçilik*), ancak bunlara erişimimiz dil ve kuram aracılığıyla dolaylı ve yanılabilirdir (*epistemolojik görecelik*); yine de kanıt ve açıklayıcı güç bakımından bazı kuramların diğerlerinden daha iyi olduğunu akılcı biçimde değerlendirebiliriz (*yargısal rasyonalite*).`,
      keyPoints: [
        'Eleştirel gerçekçilik, nesnel bir toplumsal dünya fikrini korurken insan bilgisinin yanılabilirliğini de kabul eder.',
        'Bilimde mutlak kesinlik yoktur; ama kanıtla desteklenen daha güçlü ve daha zayıf açıklamalar vardır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Bilim İnsanları Fikir Değiştirdi, Demek ki Bilime Güvenilmez” Yanılgısı',
    content:
      'Yeni kanıtlar çıktığında bir bilimsel önermenin güncellenmesi, bilimin zayıflığı değil tam tersine Popper’ın vurguladığı öz-düzeltme gücüdür. Değişmeyen ve hiçbir kanıtla çürütülemeyen iddialar bilim değil dogmadır; sağlıklı bir sosyal bilim açıklaması yeni veriler karşısında revize edilmeye her zaman açıktır.',
  },
  comparisons: [
    {
      leftTitle: 'Pozitivizm',
      rightTitle: 'Hermenötik / Eleştirel Gerçekçilik',
      rows: [
        { criterion: 'Gerçeklik Anlayışı', left: 'Gözlemlenebilir olgular ve düzenli yasalar', right: 'Anlam katmanları ve gözlemlenemeyen derin yapısal mekanizmalar' },
        { criterion: 'Temel Hedef', left: 'Ölçüm, öngörü ve genel yasalar (Erklären)', right: 'Anlama (Verstehen) ve nedensel mekanizmaları bağlamda açıklama' },
        { criterion: 'Değer Yargısı', left: 'Araştırmacı tamamen değerden bağımsız olmalıdır', right: 'Değerler tamamen yok edilemez; şeffaf özdüşünümsellik gerekir' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Karl Popper’a göre bir önermenin bilimsel sayılabilmesi için taşıması gereken temel ölçüt nedir?',
      options: [
        'Herkes tarafından oybirliğiyle beğenilmesi',
        'Hangi gözlemlerle çürütülebileceğinin ilkece gösterilebilmesi (yanlışlanabilirlik)',
        'Yalnızca tarihsel belgelerden çıkması',
        'Hiçbir zaman değiştirilememesi',
      ],
      correctIndex: 1,
      explanation:
        'Popper (1959), doğrulama örnekleri toplamak yerine sınanabilir ve ilkece yanlışlanabilir olmayı bilimselliğin sınır ölçütü olarak belirlemiştir.',
    },
    {
      question: 'Roy Bhaskar’ın Eleştirel Gerçekçilik yaklaşımı hangi iki ilkeyi bir arada savunur?',
      options: [
        'Dış dünya yoktur ve her iddia eşittir',
        'Dışsal bir toplumsal gerçeklik vardır; ancak ona dair bilgimiz kuram yüklü ve yanılabilirdir',
        'Yalnızca laboratuvar deneyleri geçerlidir',
        'Tarih tek bir çizgide ilerler',
      ],
      correctIndex: 1,
      explanation:
        'Eleştirel gerçekçilik (Bhaskar, 1979), ontolojik gerçekçiliği (gerçek yapılar vardır) epistemolojik alçakgönüllülükle (bilgimiz yanılabilir ama akılcı biçimde sınanabilir) birleştirir.',
    },
  ],
  citations: [
    {
      refId: 'neuman-2014',
      usedFor: 'Ontoloji, epistemoloji ve metodoloji zinciri ile üç ana araştırma yaklaşımı (Bölüm 1–2).',
    },
    {
      refId: 'chalmers-2013',
      usedFor: 'Pozitivizm, Popper’ın yanlışlanabilirlik ilkesi ve Kuhn’un paradigma analizi özeti (Bölüm 2–3).',
    },
    {
      refId: 'popper-1959',
      usedFor: 'Yanlışlanabilirlik ölçütü ve bilimsel bilginin öz-düzeltme mantığı (Bölüm 3 & Günlük Hayat).',
    },
    {
      refId: 'kuhn-1962',
      usedFor: 'Olağan bilim, aykırılıklar ve paradigma kayması kavramları (Bölüm 3).',
    },
    {
      refId: 'sep-hermeneutics',
      usedFor: 'Hermenötik gelenek, Verstehen ve hermenötik döngü (Bölüm 2).',
    },
    {
      refId: 'sep-critical-theory',
      usedFor: 'Frankfurt Okulu ve Habermas’ın eleştirel sosyal bilim yaklaşımı (Bölüm 4).',
    },
    {
      refId: 'bhaskar-1979',
      usedFor: 'Eleştirel Gerçekçilik: ontolojik gerçekçilik ve epistemolojik yanılabilirlik (Bölüm 4 & Quiz).',
    },
    {
      refId: 'sep-scientific-method',
      usedFor: 'Bilimsel yöntem ve sınanabilirlik tartışmaları için açık erişim kaynak (Bölüm 3).',
    },
    {
      refId: 'sep-social-ontology',
      usedFor: 'Toplumsal gerçekliğin ontolojik temelleri (Bölüm 1).',
    },
    {
      refId: 'durkheim-1895',
      usedFor: 'Pozitivist sosyolojide sosyal olguların dışsal açıklama (Erklären) ilkesi (Bölüm 2).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Max Weber’in yorumlayıcı anlama (Verstehen) ve değer yargısı yaklaşımı (Bölüm 2).',
    },
  ],
  textbooks: [
    {
      author: 'Alan Chalmers',
      title: 'Bilim Dedikleri',
      level: '201–301',
      note: 'Popper, Kuhn ve bilimsel yöntem tartışmalarının en berrak giriş metni.',
    },
    {
      author: 'Roy Bhaskar',
      title: 'The Possibility of Naturalism',
      level: '301–401',
      note: 'Sosyal bilim felsefesinde eleştirel gerçekçiliğin temel kaynağı.',
    },
  ],
};

export default {
  id: 'gelisim-kisilik-ve-kultur',
  courseCode: 'PSK-301',
  discipline: 'psikoloji',
  level: 301,
  order: 1,
  readMinutes: 9,
  title: 'Gelişim, Kişilik ve Kültürlerarası Psikoloji Kuramları',
  subtitle: 'Yaşam boyu gelişim, bağlanma örüntüleri, Beş Faktör modeli ve kültürel benlik',
  summary:
    'İnsan kişiliği doğuştan mı sabit gelir yoksa yaşam boyu ilişkiler ve kültürle mi şekillenir? Piaget, Erikson, Bowlby, Beş Faktör modeli ve kültürel psikoloji bulgularını bir arada inceleyin.',
  prerequisites: ['psikoloji-101', 'sosyal-psikoloji'],
  relatedArticles: ['egitim-bilimleri-101', 'antropoloji-101', 'disiplinlerarasi-sentez'],
  tags: ['gelişim psikolojisi', 'kişilik', 'bağlanma', 'big five', 'kültürel psikoloji', '301'],
  learningOutcomes: [
    'Piaget’nin bilişsel gelişim evreleri ile Erikson’un yaşam boyu psikososyal evrelerini ayırt edebilmek',
    'Bowlby ve Ainsworth’ün Bağlanma Kuramı’ndaki temel bağlanma stillerini açıklayabilmek',
    'Beş Faktör (Big Five) kişilik modelinin bilimsel geçerliliğini popüler kişilik testlerinden ayırabilmek',
    'Markus ve Kitayama’nın bağımsız ve ilişkisel benlik kurgularını kültürlerarası açıdan yorumlayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Yaşam Boyu Gelişim: Piaget ve Erikson',
      body: `Gelişim psikolojisi, insanın bebeklikten yaşlılığa kadar bilişsel, duygusal ve toplumsal olarak nasıl değiştiğini inceler [@openstax-psych-2e|Bölüm 9]. İki büyük kuramcı bu alana yön vermiştir:

1. **Bilişsel Gelişim (Jean Piaget):** Piaget, çocukların yalnızca “daha az bilgiye sahip küçük yetişkinler” olmadığını; dünyayı niteliksel olarak farklı mantık çerçeveleriyle kurduklarını gösterdi [@piaget-1952]. Dört evre tanımlar: *Duyusal-motor* (0–2 yaş, nesne sürekliliği), *İşlem öncesi* (2–7 yaş, sembolik oyun ama benmerkezci bakış), *Somut işlemler* (7–11 yaş, korunum ve somut mantık) ve *Soyut işlemler* (12+ yaş, varsayımsal ve eleştirel düşünme).
2. **Psikososyal Gelişim (Erik Erikson):** Freud’un aksine Erikson, gelişimin çocuklukta bitmediğini ve yaşam boyu süren **8 psikososyal kriz/görevden** oluştuğunu savundu [@erikson-1950]: Bebeklikte *temel güvene karşı güvensizlik*, ergenlikte *kimlik kazanımına karşı rol karmaşası*, yetişkinlikte *üretkenliğe karşı durgunluk* ve ileri yaşta *benlik bütünlüğü*.`,
      keyPoints: [
        'Piaget bilişsel düşünme biçimlerinin dönüşümünü, Erikson ise yaşam boyu süren kimlik ve toplumsal ilişki görevlerini inceler.',
      ],
    },
    {
      level: 201,
      title: 'Bağlanma Kuramı: İlk İlişkilerin Kalıcı İzi',
      body: `[[baglanma-kurami|Bağlanma Kuramı]], 20. yüzyıl psikolojisinin en güçlü ampirik kuramlarından biridir. **John Bowlby**, insan bebeğinin bakım verene bağlanmasının yalnızca beslenme ihtiyacından değil, evrimsel bir **güvenlik ve duygusal düzenleme** ihtiyacından doğduğunu ortaya koydu [@bowlby-1969].

**Mary Ainsworth ve arkadaşları**, ünlü *Yabancı Durum Deneyi (Strange Situation)* ile bebeklerin ayrılık ve yeniden kavuşma anlarındaki tepkilerini gözlemleyerek temel bağlanma örüntülerini belgeledi [@ainsworth-1978] [@openstax-psych-2e|Bölüm 9]:
- **Güvenli Bağlanma:** Bakım veren tutarlı ve duyarlıdır; çocuk ortamı güvenle keşfeder, ayrılınca üzülür ama kavuşunca hızla yatışır.
- **Kaygılı (Dirençli) Bağlanma:** Bakım verenin tepkisi öngörülemezdir; çocuk aşırı kaygılanır ve kavuşmada kolay kolay sakinleşmez.
- **Kaçıngan Bağlanma:** Duygusal yakınlık reddedilmiştir; çocuk görünüşte kayıtsız kalır ama fizyolojik stres düzeyi yüksektir.

Bu erken deneyimler zihinde “ben değerli miyim, başkaları güvenilir mi?” sorularına dair **içsel çalışma modelleri** kurar; ancak bunlar yazgı değildir, yaşam boyu destekleyici ilişkilerle değişebilir.`,
      keyPoints: [
        'Güvenli bağlanma, çocuğun hem duygusal destek bulmasını hem de dünyayı özerk biçimde keşfetmesini sağlar.',
        'Bağlanma örüntüleri yetişkin ilişkilerini etkiler ama sabit bir kader değildir.',
      ],
    },
    {
      level: 301,
      title: 'Kişilik Psikolojisi ve Beş Faktör Modeli (Big Five)',
      body: `İnternetteki pek çok popüler kişilik testi bilimsel güvenilirlikten yoksunken, akademik psikolojide onlarca yıllık faktör analizi ve kültürlerarası testlerle en güçlü geçerliliğe ulaşan çerçeve **[[bes-faktor|Beş Faktör Kişilik Modeli (Big Five / OCEAN)]]**dir [@mccrae-costa-1987] [@openstax-psych-2e|Bölüm 11]:

1. **Deneyime Açıklık (Openness):** Merak, estetik duyarlılık, yeni fikirlere ve soyut düşünceye açıklık.
2. **Sorumluluk / Özdenetim (Conscientiousness):** Düzen, hedef odaklılık, planlılık ve dürtü kontrolü.
3. **Dışadönüklük (Extraversion):** Sosyallik, enerji, girişkenlik ve olumlu duygulanım eğilimi.
4. **Uyumluluk (Agreeableness):** İşbirliği, empati, güven ve başkalarına duyarlılık.
5. **Duygusal Dengesizlik / Nevrotizm (Neuroticism):** Stres, kaygı ve olumsuz duygulara yatkınlık derecesi.

Önemli nokta şudur: Bunlar keskin “kutu/tip” kategorileri değil, herkesin belirli bir derecede yer aldığı **sürekli boyutlardır** ve hem genetik eğilimlerle hem de yaşam deneyimleriyle etkileşim içinde zamanla değişebilir.`,
      keyPoints: [
        'Beş Faktör modeli (OCEAN), insan kişiliğini tip kutularına hapsetmek yerine beş sürekli boyut üzerinden ölçer.',
      ],
    },
    {
      level: 401,
      title: 'Kültürlerarası Psikoloji: Bağımsız ve İlişkisel Benlik',
      body: `Psikolojideki **WEIRD örneklem eleştirisinin** de gösterdiği gibi [@henrich-2010], “sağlıklı kişilik” veya “olgun benlik” tanımı tüm kültürlerde aynı değildir. **Hazel Rose Markus ve Shinobu Kitayama**, dönüm noktası niteliğindeki çalışmalarında iki temel benlik kurgusunu ayırt ettiler [@markus-kitayama-1991]:

- **Bağımsız Benlik (Independent Self):** Kuzey Amerika ve Batı Avrupa kültürlerinde daha yaygın; bireyi çevresinden ayrı, özerk tercihleri ve benzersiz içsel özellikleriyle tanımlanan bir birim olarak kurar.
- **İlişkisel / Karşılıklı Bağımlı Benlik (Interdependent Self):** Doğu Asya, Akdeniz ve pek çok geleneksel kültürde daha güçlü; bireyi aile, topluluk ve karşılıklı sorumluluk ağları içinde tanımlar.

Türkiye’den **Çiğdem Kağıtçıbaşı** ise bu iki ucun zıt olmak zorunda olmadığını gösterdi [@kagitcibasi-2010]: Modernleşen toplumlarda **“özerk-ilişkisel benlik”** (hem bağımsız karar alabilen hem de duygusal yakın bağlarını koruyan birey) son derece sağlıklı bir sentez olarak öne çıkmaktadır.`,
      keyPoints: [
        'Özerklik ile duygusal bağlılık birbirinin zıttı değildir; özerk-ilişkisel benlik ikisini birleştirir.',
        'Kültürlerarası psikoloji, psikolojik kuramları evrensellik testine tabi tutar.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Ben Tamamen İçe Dönük Biriyim” Kalıbı Neden Eksik?',
    content:
      'Popüler testler insanları “ya %100 içe dönük ya %100 dışa dönük” diye iki kampa ayırır. Oysa Beş Faktör modelinde insanların büyük çoğunluğu çan eğrisinin ortasında yer alır: Kalabalık bir davette çabuk yorulurken, güvendiği 3 arkadaşının yanında saatlerce konuşup enerjik olabilir. Kişilik sabit bir etiket değil, bağlamla etkileşen esnek bir eğilim profilidir.',
  },
  comparisons: [
    {
      leftTitle: 'Bağımsız Benlik Kurgusu',
      rightTitle: 'İlişkisel / Özerk-İlişkisel Benlik',
      rows: [
        { criterion: 'Kimlik Odağı', left: 'Bireysel benzersizlik, kişisel hedefler ve özerklik', right: 'Yakın ilişkiler, toplumsal roller ve duygusal bağlılık' },
        { criterion: 'Motivasyon', left: 'Kişisel başarı ve kendini ifade etme', right: 'Grup uyumu, karşılıklı sorumluluk ve ortak başarı' },
        { criterion: 'Sentez (Kağıtçıbaşı)', left: 'Aşırı uçta yalnızlaşma riski', right: 'Özerk-ilişkisel modelde hem bireysel özerklik hem güçlü bağlar bir arada bulunur' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Mary Ainsworth’ün “Yabancı Durum Deneyi” aşağıdaki kuramlardan hangisini ampirik olarak incelemiştir?',
      options: ['Beş Faktör kişilik modeli', 'Bağlanma Kuramı', 'Bilişsel Yük Kuramı', 'Duverger Yasası'],
      correctIndex: 1,
      explanation:
        'Ainsworth vd. (1978), bebeklerin bakım verenden ayrılma ve yeniden kavuşma davranışlarını inceleyerek güvenli, kaygılı ve kaçıngan bağlanma örüntülerini tanımladı.',
    },
    {
      question: 'Akademik psikolojide en güçlü ampirik geçerliliğe sahip olan Beş Faktör (OCEAN) modelinin beş boyutu hangileridir?',
      options: [
        'İd, Ego, Süperego, Bilinç ve Bilinçdışı',
        'Deneyime Açıklık, Sorumluluk, Dışadönüklük, Uyumluluk ve Duygusal Dengesizlik (Nevrotizm)',
        'Algı, Dikkat, Bellek, Dil ve Zekâ',
        'Sınıf, Statü, Parti, Kültür ve Norm',
      ],
      correctIndex: 1,
      explanation:
        'McCrae & Costa (1987) tarafından doğrulanan Beş Faktör modeli (OCEAN), kişiliği beş sürekli boyut üzerinde ölçer.',
    },
  ],
  citations: [
    {
      refId: 'openstax-psych-2e',
      usedFor: 'Yaşam boyu gelişim, bağlanma stilleri ve kişilik kuramları için açık erişimli 101–301 çerçeve (Bölüm 1–3).',
    },
    {
      refId: 'piaget-1952',
      usedFor: 'Bilişsel gelişimin dört evresi ve şema dönüşümü (Bölüm 1).',
    },
    {
      refId: 'erikson-1950',
      usedFor: 'Yaşam boyu sekiz psikososyal gelişim evresi ve kimlik bunalımı (Bölüm 1).',
    },
    {
      refId: 'bowlby-1969',
      usedFor: 'Bağlanma Kuramı’nın evrimsel güvenlik ve içsel çalışma modeli temeli (Bölüm 2).',
    },
    {
      refId: 'ainsworth-1978',
      usedFor: 'Yabancı Durum Deneyi ve temel bağlanma örüntüleri (Bölüm 2 & Quiz).',
    },
    {
      refId: 'mccrae-costa-1987',
      usedFor: 'Beş Faktör (Big Five / OCEAN) kişilik modelinin ampirik doğrulaması (Bölüm 3 & Quiz).',
    },
    {
      refId: 'markus-kitayama-1991',
      usedFor: 'Bağımsız ve ilişkisel benlik kurgularının kültürlerarası analizi (Bölüm 4).',
    },
    {
      refId: 'kagitcibasi-2010',
      usedFor: 'Özerk-ilişkisel benlik modeli sentezi (Bölüm 4 & Karşılaştırma).',
    },
    {
      refId: 'henrich-2010',
      usedFor: 'Psikoloji kuramlarının WEIRD örneklem sınırları (Bölüm 4).',
    },
  ],
  textbooks: [
    {
      author: 'Rose M. Spielman, William J. Jenkins & Marilyn D. Lovett',
      title: 'Psychology 2e (OpenStax — Bölüm 9 & 11)',
      level: '101–301',
      note: 'Gelişim ve kişilik psikolojisi üzerine ücretsiz hakemli üniversite kaynağı.',
    },
    {
      author: 'Çiğdem Kağıtçıbaşı',
      title: 'Günümüzde İnsan ve İnsanlar',
      level: '201–301',
      note: 'Kültür, aile ve özerk-ilişkisel benlik araştırmalarının başucu kaynağı.',
    },
  ],
};

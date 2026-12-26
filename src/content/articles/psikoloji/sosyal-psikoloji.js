export default {
  id: 'sosyal-psikoloji',
  courseCode: 'PSK-201',
  discipline: 'psikoloji',
  level: 201,
  order: 1,
  readMinutes: 8,
  title: 'Sosyal Psikoloji: Grup, Uyum ve İtaat',
  subtitle: 'Başkalarının gerçek veya hayali varlığı düşüncelerimizi ve davranışlarımızı nasıl değiştirir?',
  summary:
    'Psikoloji ile sosyolojinin tam kesişiminde duran sosyal psikoloji; insanların gruplar içinde neden çoğunluğa uyduğunu, önyargıların nasıl doğduğunu ve sıradan insanların otoriteye nasıl itaat ettiğini inceler.',
  prerequisites: ['psikoloji-101', 'sosyoloji-101'],
  relatedArticles: ['toplumsal-normlar-ve-tabakalasma', 'siyaset-bilimi-101', 'disiplinlerarasi-sentez'],
  tags: ['sosyal psikoloji', 'uyum', 'itaat', 'bilişsel çelişki', 'önyargı'],
  learningOutcomes: [
    'Temel yükleme hatası ve bilişsel çelişki mekanizmalarını günlük örneklerle açıklayabilmek',
    'Solomon Asch’ın uyum ve Stanley Milgram’ın itaat deneylerinin temel bulgularını yorumlayabilmek',
    'İç-grup / dış-grup dinamiklerinin önyargı ve ayrımcılığı nasıl beslediğini kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Durumun Gücü',
      body: `İnsanlar tek başlarına oldukça mantıklı kararlar verebilir; ancak bir grubun içine girdiklerinde şaşırtıcı biçimde farklı davranabilirler. **Sosyal psikoloji**, bireyin düşünce, duygu ve davranışlarının başkalarının gerçek, hayali veya örtük varlığından nasıl etkilendiğini inceler.

Sosyal psikolojinin en önemli keşfi **durumun gücüdür** [@aronson-2021|Bölüm 1] [@openstax-psych-2e|Bölüm 12]. Başkalarının hatalarını açıklarken çoğu zaman [[temel-yukleme-hatasi|temel yükleme hatasına]] düşeriz: Trafikte önümüze kıran bir sürücüyü “kaba ve bencil biri” diye etiketleriz (kişilik açıklaması); ama aynı hareketi biz yaptığımızda “acil toplantıya yetişiyordum, yol çalışması vardı” deriz (durumsal açıklama). Sosyal psikoloji, bağlamın ve çevrenin davranışlarımızı sandığımızdan çok daha güçlü yönlendirdiğini kanıtlar [@kagitcibasi-2010].`,
      keyPoints: [
        'Sosyal psikoloji, birey zihni ile toplumsal ortam arasındaki köprüdür.',
        'Başkalarının davranışlarında karakteri, kendi davranışlarımızda ise koşulları abartma eğilimindeyiz.',
      ],
    },
    {
      level: 201,
      title: 'Klasik Bulgular: Bilişsel Çelişki, Uyum ve İtaat',
      body: `Üç temel kavram sosyal psikoloji 201’in belkemiğini oluşturur:

1. **[[bilissel-celiski|Bilişsel Çelişki]] (Leon Festinger):** Tutumumuzla davranışımız çatıştığında içsel bir huzursuzluk duyarız [@festinger-1957]. Örneğin sağlığına önem veren bir kişi sigara içiyorsa ya davranışı bırakır ya da çelişkiyi azaltmak için tutumunu büker (“Dedem de içiyordu 90 yıl yaşadı”).
2. **[[uyum-davranisi|Çoğunluğa Uyum]] (Solomon Asch):** Asch’ın çizgi uzunluğu deneyinde [@asch-1951], gözle görülür biçimde yanlış cevap veren bir grup işbirlikçinin arasında kalan deneklerin yaklaşık üçte biri, sırf gruptan dışlanmamak (*normatif etki*) veya “herkes böyle dediğine göre bir bildikleri vardır” diye düşünerek (*bilgisel etki*) yanlış cevaba katıldı.
3. **Otoriteye İtaat (Stanley Milgram):** Katılımcıların büyük bir bölümü, beyaz önlüklü bir deney yöneticisinin “devam etmeniz gerekiyor” telkiniyle, yan odadaki kişiye (gerçekte bir aktöre) tehlikeli düzeyde elektrik şoku verdiğini sandığı düğmelere basmaya devam etti [@milgram-1963]. Bu bulgu, Hannah Arendt’in tarihsel analizleriyle birleşerek kitlesel kötülüklerin yalnızca “canavarlar” tarafından değil, sorumluluğu otoriteye devreden sıradan insanlarca işlenebileceğini gösterdi.`,
      keyPoints: [
        'Bilişsel çelişki, insanların yaptıkları hatalı seçimleri sonradan neden hararetle savunduğunu açıklar.',
        'Uyum deneylerinde grupta tek bir muhalif sesin bile bulunması, çoğunluğa körü körüne uymayı dramatik biçimde azaltır.',
      ],
    },
    {
      level: 301,
      title: 'Grup Dinamikleri: İç-Grup, Seyirci Etkisi ve Önyargı',
      body: `Henri Tajfel ve John Turner’ın **Sosyal Kimlik Kuramı** [@tajfel-turner-1979], insanları tamamen rastgele kriterlerle (örneğin yazı-tura veya iki ressam tercihine göre) iki gruba ayırdığınızda bile dakikalar içinde kendi grubunu kayırma (*iç-grup yanlılığı*) ve diğer grubu tek tip görme (*dış-grup homojenliği*) eğiliminin doğduğunu gösterdi.

Diğer kritik grup fenomenleri:
- **Seyirci Etkisi (Bystander Effect):** Acil bir durumda etrafta ne kadar çok insan varsa, tek bir kişinin yardım etme olasılığı o kadar düşebilir; çünkü herkes “nasıl olsa başkası aramıştır” diye düşünür (**sorumluluk dağılımı**).
- **Grup Düşüncesi (Groupthink):** Aşırı uyumlu karar alma ekiplerinde eleştirel itirazların bastırılması sonucu felaketle biten ortak kararlar alınması.`,
      keyPoints: [
        'Rastgele oluşturulan gruplar bile hızla “biz ve onlar” algısı üretebilir.',
        'Acil durumlarda “biri ambulansı arasın” demek yerine belirli bir kişiyi işaret etmek sorumluluk dağılımını kırar.',
      ],
    },
    {
      level: 401,
      title: 'İleri Düzey: Klasik Deneylerin Yeniden Okunması ve Temas Hipotezi',
      body: `Çağdaş sosyal psikoloji, 1960’ların ünlü deneylerini (özellikle Philip Zimbardo’nun Stanford Hapishane Deneyi’ni) arşiv kayıtlarıyla eleştirel olarak yeniden inceledi ve araştırmacı yönlendirmelerinin sanılandan büyük rol oynadığını ortaya koydu. Bugün bilim insanları, insanların körü körüne itaat eden robotlar değil, **“bağlı takipçiler”** (engaged followership — Haslam & Reicher) olduğunu; otoritenin ancak meşru ve değerli bir ortak amaç sunduğunda itaat ürettiğini savunmaktadır.

Önyargıların azaltılmasında ise Gordon Allport’un **Gruplararası Temas Hipotezi** [@allport-1954] yüzlerce saha araştırmasıyla sınanmıştır: Farklı gruplar eşit statüde, ortak bir hedef uğruna, işbirliği içinde ve kurumsal destekle bir araya geldiğinde önyargılar anlamlı biçimde azalmaktadır.`,
      keyPoints: [
        'Çağdaş eleştiri, klasik deneyleri dogmatik gerçekler olarak değil, bağlamsal bulgular olarak değerlendirir.',
        'Eşit statülü işbirliği ve ortak hedefler, toplumsal kutuplaşmayı azaltmada kanıta dayalı en güçlü araçtır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: “Sorumluluk Dağılımı”nı Nasıl Kırarsınız?',
    content:
      'Bir topluluk içinde ya da kalabalık bir WhatsApp grubunda “Biri şu belgeyi kontrol edebilir mi?” diye yazdığınızda çoğu zaman kimse yanıt vermez; çünkü herkes diğerinin yapacağını varsayar (seyirci etkisi / sorumluluk dağılımı). Bunun yerine doğrudan isim vererek “Ayşe, bu bölümü sen kontrol edebilir misin?” dendiğinde yanıt oranı katlanarak artar.',
  },
  comparisons: [
    {
      leftTitle: 'Normatif Sosyal Etki',
      rightTitle: 'Bilgisel Sosyal Etki',
      rows: [
        { criterion: 'Temel Motivasyon', left: 'Sevilmek, kabul görmek, dışlanmamak', right: 'Doğru olanı yapmak, belirsizlikte bilgi edinmek' },
        { criterion: 'İçsel Değişim', left: 'Genellikle yalnızca dıştan uyum (içten inanmasa da)', right: 'Gerçek inanç değişikliği (içselleştirme)' },
        { criterion: 'Örnek', left: 'Sevmediği bir şakaya grup gülüyor diye gülmek', right: 'Yabancı bir şehirde kalabalık olan restoranı seçmek' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Sınavdan düşük alan bir arkadaşımız için “tembel biri”, kendimiz düşük aldığımızda ise “sorular çok adaletsizdi” dememiz hangi kavrama örnektir?',
      options: ['Bilişsel çelişki', 'Temel yükleme hatası (ve aktör-gözlemci yanlılığı)', 'Kültürel görecelik', 'Fırsat maliyeti'],
      correctIndex: 1,
      explanation:
        'Başkalarının davranışlarını içsel/kişilik özelliklerine, kendi davranışlarımızı ise dışsal/durumsal koşullara bağlama eğilimi yükleme yanlılığının klasik örneğidir.',
    },
    {
      question: 'Solomon Asch’ın uyum deneylerinde, gruba tek bir doğru cevabı veren muhalif eklendiğinde ne gözlenmiştir?',
      options: [
        'Uyum oranı değişmemiştir',
        'Deneklerin yanlış çoğunluğa uyma oranı keskin biçimde düşmüştür',
        'Tüm denekler deneyi terk etmiştir',
        'Otoriteye itaat artmıştır',
      ],
      correctIndex: 1,
      explanation:
        'Oybirliğinin bozulması ve tek bir müttefikin varlığı, grup baskısını kırarak bireyin kendi doğru yargısını savunmasını kolaylaştırır.',
    },
  ],
  citations: [
    {
      refId: 'openstax-psych-2e',
      usedFor: 'Sosyal psikolojiye giriş, yükleme hataları, normatif/bilgisel etki ve seyirci etkisi (Katman 101–301).',
    },
    {
      refId: 'aronson-2021',
      usedFor: 'Durumun gücü, grup düşüncesi ve sosyal psikoloji deneysel çerçevesi (Katman 101–401).',
    },
    {
      refId: 'kagitcibasi-2010',
      usedFor: 'Kültürlerarası sosyal psikoloji ve sosyal etki analizi (Katman 101–201).',
    },
    {
      refId: 'festinger-1957',
      usedFor: 'Bilişsel çelişki (cognitive dissonance) kuramının özgün çerçevesi (Katman 201).',
    },
    {
      refId: 'asch-1951',
      usedFor: 'Çizgi uzunluğu uyum deneyleri ve tek muhalif etkisi bulgusu (Katman 201 & Quiz).',
    },
    {
      refId: 'milgram-1963',
      usedFor: 'Otoriteye itaat deneyi ve sorumluluk devri bulguları (Katman 201).',
    },
    {
      refId: 'tajfel-turner-1979',
      usedFor: 'Sosyal Kimlik Kuramı ve minimal grup iç-grup yanlılığı (Katman 301).',
    },
    {
      refId: 'allport-1954',
      usedFor: 'Gruplararası Temas Hipotezi ve önyargıyı azaltma koşulları (Katman 401).',
    },
  ],
  textbooks: [
    {
      author: 'Elliot Aronson, Timothy D. Wilson & Robin M. Akert',
      title: 'Sosyal Psikoloji',
      level: '101–201',
      note: 'Sosyal psikoloji derslerinin en sevilen, deneylerle ve günlük örneklerle dolu temel kaynağı.',
    },
    {
      author: 'Çiğdem Kağıtçıbaşı',
      title: 'Günümüzde İnsan ve İnsanlar: Sosyal Psikolojiye Giriş',
      level: '101–201',
      note: 'Türkiye’de sosyal psikoloji eğitiminin klasikleşmiş, kültürlerarası perspektifi güçlü temel kitabı.',
    },
  ],
};

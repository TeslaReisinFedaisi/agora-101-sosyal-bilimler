export default {
  id: 'siyaset-bilimi-101',
  courseCode: 'SİY-101',
  discipline: 'siyaset',
  level: 101,
  order: 1,
  readMinutes: 8,
  title: 'Siyaset Bilimi 101: İktidar, Meşruiyet ve Devlet',
  subtitle: 'Ortak kuralları kim koyar, otorite nasıl meşrulaşır ve demokrasi nasıl işler?',
  summary:
    'Siyaset yalnızca günlük parti tartışmaları değildir. Farklı çıkarlara sahip milyonlarca insanın ortak kurallar altında nasıl yaşadığını, iktidarın sınırlarını, devletin doğasını ve rejim türlerini öğrenin.',
  prerequisites: ['sosyal-bilimler-nedir'],
  relatedArticles: ['ekonomi-101', 'sosyoloji-kuramlari', 'tarih-101', 'disiplinlerarasi-sentez'],
  tags: ['siyaset bilimi', '101', 'iktidar', 'meşruiyet', 'devlet', 'demokrasi'],
  learningOutcomes: [
    'İktidar (güç), otorite ve meşruiyet kavramları arasındaki kritik ayrımı açıklayabilmek',
    'Max Weber’in devlet tanımını ve üç meşru otorite tipini (geleneksel, karizmatik, yasal-ussal) örneklendirebilmek',
    'Demokratik, hibrit ve otoriter rejimlerin kurumsal farklarını ve kuvvetler ayrılığını kavrayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Temel Anlatım: Siyaset Neden Kaçınılmazdır?',
      body: `“Ben siyasetle ilgilenmiyorum” cümlesini sık duyarız. Oysa içtiğimiz suyun temizliği, okul müfredatı, çalışma saatleri, vergiler ve ifade özgürlüğü doğrudan siyasal kararların sonucudur. Siyaset bilimci Harold Lasswell’in ünlü tanımıyla siyaset, **“Kimin, neyi, ne zaman ve nasıl elde edeceğine karar verme sürecidir”** [@lasswell-1936].

İnsanlar sınırlı kaynaklara ve farklı değerlere sahip olduğu için her toplumda anlaşmazlık çıkar. Bu anlaşmazlıkları şiddetle değil ortak bağlayıcı kurallarla çözme mekanizmasına siyaset denir [@openstax-polisci-2022|Bölüm 1] [@heywood-2019]. Siyaset biliminin çekirdeğinde üç kardeş kavram durur:
1. **[[iktidar|İktidar (Güç)]]:** Başkalarının davranışlarını etkileme veya yönlendirme kapasitesi.
2. **Otorite:** Güç kullanma hakkının kurumsal olarak tanınması.
3. **[[mesruiyet|Meşruiyet]]:** Yönetilenlerin, yönetenlerin kural koyma hakkını “doğru ve haklı” bulması. Yalnızca silah zoruyla ayakta duran bir yönetim güçlü olabilir ama meşru değildir; meşruiyet olmadan siyasal istikrar son derece kırılgan ve maliyetlidir.`,
      keyPoints: [
        'Siyaset yalnızca parti yarışı değil, ortak yaşam kurallarının ve kaynakların bölüşüm sürecidir.',
        'İktidar zorlama gücüdür; meşruiyet ise bu gücün toplum gözünde haklı görülmesidir.',
      ],
    },
    {
      level: 201,
      title: 'Devlet, Meşru Otorite Tipleri ve Kuvvetler Ayrılığı',
      body: `Siyaset biliminin en ünlü devlet tanımı Max Weber’e aittir [@weber-1919]: **Devlet**, belirli bir toprak parçası üzerinde **meşru fiziksel zor kullanma tekeline** sahip siyasal örgüttür. (Dikkat: Devlet ile *hükümet* aynı şey değildir! Hükümetler seçimle gelip gider; devlet ise yargı, bürokrasi, ordu ve anayasal kurumlarıyla kalıcı yapıdır [@heywood-2019].)

Weber, insanların bir otoriteye neden itaat ettiğini üç [[ideal-tip|ideal tipte]] özetler [@sep-weber] [@sep-legitimacy]:
- **Geleneksel Otorite:** “Eskiden beri böyle” ilkesi (monarşiler, hanedanlar).
- **Karizmatik Otorite:** Liderin olağanüstü görülen kişisel niteliklerine duyulan bağlılık.
- **Yasal-Ussal Otorite:** Kişilere değil, yazılı anayasaya, hukuka ve şeffaf kurallara bağlılık (modern anayasal devletin temeli).

Modern anayasal demokrasilerin kilit mekanizması Montesquieu’nün sistemleştirdiği **[[kuvvetler-ayriligi|kuvvetler ayrılığıdır]]**: Yasama (kanun yapar), yürütme (uygular) ve yargı (bağımsız denetler) birbirini frenleyerek (**denge ve denetleme / checks and balances**) iktidarın kötüye kullanılmasını önler.`,
      keyPoints: [
        'Devlet kalıcı kurumsal yapıdır; hükümet ise belirli bir süre devlet yetkisini kullanan siyasi kadrodur.',
        'Yasal-ussal otorite ve kuvvetler ayrılığı, iktidarı kişilerin keyfiliğinden çıkarıp hukuka bağlar.',
      ],
    },
    {
      level: 301,
      title: 'İktidarın Üç Yüzü ve Karşılaştırmalı Rejimler',
      body: `İleri düzey siyaset biliminde iktidar yalnızca “açık karar almak” değildir. Steven Lukes **İktidarın Üç Yüzü**nü tanımlar [@lukes-2005]:
1. **Birinci Yüz (Karar Alma):** Açık oylamada kimin dediği oluyor?
2. **İkinci Yüz (Gündem Belirleme):** Hangi konuların parlamentoda veya medyada *hiç tartışılmaması* sağlanıyor?
3. **Üçüncü Yüz (Tercih Biçimlendirme):** İdeoloji, eğitim ve medya aracılığıyla insanların kendi çıkarlarına aykırı bir düzeni bile “normal ve kaçınılmaz” görmesi nasıl sağlanıyor?

**Karşılaştırmalı Siyaset** alt dalı ise rejimleri yalnızca “sandık var mı?” sorusuyla değil; özgür ve adil seçimler, basın özgürlüğü, bağımsız yargı, azınlık hakları ve sivil toplumun özerkliği gibi ölçütlerle sınıflandırır (**liberal demokrasi, seçimli/hibrit rejimler, otoriter ve totaliter rejimler**). Robert Dahl’ın vurguladığı gibi, demokrasi yalnızca çoğunluğun yönetimi değil; muhalefetin serbestçe örgütlenip bir sonraki seçimde iktidara gelebilme güvencesidir [@dahl-1971] [@sep-democracy].`,
      keyPoints: [
        'En güçlü iktidar çoğu zaman açık zorlama değil, neyin tartışılacağını (gündemi) belirleme gücüdür.',
        'Demokrasi yalnızca seçim günü değil; hukukun üstünlüğü, ifade özgürlüğü ve kurumsal denge bütünüdür.',
      ],
    },
    {
      level: 401,
      title: 'İleri Tartışma: Demokratik Gerileme, Popülizm ve Küresel Yönetişim',
      body: `21. yüzyıl siyaset biliminin merkezinde yeni bir olgu var: 20. yüzyılda demokrasiler çoğunlukla askeri darbelerle aniden yıkılırdı; günümüzde ise **demokratik gerileme (democratic backsliding)** çoğu zaman seçimle gelen aktörlerin yargı bağımsızlığını, medyayı ve denge kurumlarını yasal görünümlü adımlarla adım adım aşındırmasıyla yaşanıyor [@levitsky-ziblatt-2018] [@openstax-polisci-2022|Bölüm 13].

Bunun yanı sıra ulus-devlet sınırlarını aşan sorunlar —iklim krizi, çokuluslu teknoloji şirketleri, küresel finans, göç— geleneksel egemenlik anlayışını zorluyor. Bu nedenle 401 düzeyinde siyaset bilimi, **Uluslararası İlişkiler** kuramları (Realizm, Liberalizm, İnşacılık) ve **Dijital Siyaset** (algoritmik kutuplaşma, dezenformasyon) ile birleşerek yeni yüzyılın iktidar haritasını çizmektedir.`,
      keyPoints: [
        'Modern siyaset bilimi, yazılı anayasalar kadar yazılı olmayan demokratik normların (karşılıklı hoşgörü ve kurumsal itidal) hayati rolünü vurgular.',
        'Küresel teknoloji devleri ve uluslararası kurumlar, klasik devlet egemenliği kavramını yeniden tanımlamaktadır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Apartman Toplantısında Siyaset Bilimi',
    content:
      'Apartman toplantısında çatı onarımı için aidat artırılacaktır. Kimin önerisinin oylandığı (1. yüz), bazı komşuların şikâyetinin toplantı gündemine hiç alınmaması (2. yüz), yöneticinin yalnızca bağırarak değil kat malikleri kanununa dayanarak karar alması (yasal-ussal meşruiyet) ve çoğunluğun azınlıktaki bir dairenin temel haklarını gasp edememesi (anayasal sınır) — siyaset biliminin tüm çekirdek ilkeleri 20 daireli bir apartmanda bile iş başındadır.',
  },
  comparisons: [
    {
      leftTitle: 'Devlet',
      rightTitle: 'Hükümet',
      rows: [
        { criterion: 'Süreklilik', left: 'Kalıcı ve süreklidir', right: 'Geçicidir; seçimlerle veya kurumsal süreçlerle değişir' },
        { criterion: 'Kapsam', left: 'Yargı, ordu, bürokrasi, anayasal kurumlar ve yurttaşların bütünü', right: 'Devletin yürütme yetkisini belirli dönem için yöneten siyasi ekip' },
        { criterion: 'Bağlılık', left: 'Yurttaşlık ve anayasal hukuka dayanır', right: 'Siyasi programa, partiye ve seçmen desteğine dayanır' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Max Weber’e göre bir siyasi yönetimin kurallarının halk tarafından zorlama olmadan haklı ve geçerli kabul edilmesine ne ad verilir?',
      options: ['Meşruiyet', 'Fırsat maliyeti', 'Etnosantrizm', 'Korelasyon'],
      correctIndex: 0,
      explanation:
        'Meşruiyet, iktidarın yalnızca çıplak güçle değil, yönetilenlerin rızası ve geçerlilik inancıyla desteklenmesidir.',
    },
    {
      question: 'Steven Lukes’un “İktidarın İkinci Yüzü” kavramı neyi ifade eder?',
      options: [
        'Sadece seçim sandıklarının sayımını',
        'Hangi konuların kamusal tartışma gündemine alınıp hangilerinin dışarıda bırakılacağını belirleme gücünü',
        'Ekonomik enflasyon oranını',
        'Tarihsel belge eleştirisini',
      ],
      correctIndex: 1,
      explanation:
        'Gündem belirleme gücü, belirli sorunların tartışmaya dahi açılmasını engelleyerek iktidarın görünmez biçimde işlemesini sağlar.',
    },
  ],
  citations: [
    {
      refId: 'openstax-polisci-2022',
      usedFor: 'Siyaset Bilimi 101 omurgası: iktidar, devlet kurumları, rejim türleri ve demokratik gerileme (Katman 101–401).',
    },
    {
      refId: 'heywood-2019',
      usedFor: 'Devlet–hükümet ayrımı, kuvvetler ayrılığı ve karşılaştırmalı siyasal rejimler (Katman 101–301).',
    },
    {
      refId: 'lasswell-1936',
      usedFor: 'Siyasetin “kimin, neyi, ne zaman ve nasıl elde ettiği” biçimindeki klasik tanımı (Katman 101).',
    },
    {
      refId: 'weber-1919',
      usedFor: 'Devletin meşru fiziksel zor tekeli tanımı ve üç meşru otorite tipi (Katman 201).',
    },
    {
      refId: 'lukes-2005',
      usedFor: 'İktidarın üç yüzü (karar alma, gündem belirleme, tercih biçimlendirme) modeli (Katman 301).',
    },
    {
      refId: 'dahl-1971',
      usedFor: 'Demokrasinin kurumsal katılım ve rekabet (poliarşi) ölçütleri (Katman 301).',
    },
    {
      refId: 'levitsky-ziblatt-2018',
      usedFor: 'Demokratik gerileme ve yazılı olmayan demokratik normların rolü (Katman 401).',
    },
    {
      refId: 'sep-legitimacy',
      usedFor: 'Siyasal meşruiyet kavramı için hakemli açık erişim kaynak (Katman 101–201).',
    },
    {
      refId: 'sep-democracy',
      usedFor: 'Normatif ve kurumsal demokrasi kuramları için hakemli açık erişim kaynak (Bölüm 3).',
    },
    {
      refId: 'sep-weber',
      usedFor: 'Geleneksel, karizmatik ve yasal-ussal meşru otorite ideal tipleri (Bölüm 2).',
    },
  ],
  textbooks: [
    {
      author: 'Andrew Heywood',
      title: 'Siyaset (Politics)',
      level: '101–201',
      note: 'Siyaset bilimi 101 derslerinin tüm dünyada en çok başvurulan, kavramları berrak biçimde özetleyen temel kitabı.',
    },
    {
      author: 'Daron Acemoğlu & James A. Robinson',
      title: 'Dar Koridor: Devletler, Toplumlar ve Özgürlüğün Yazgısı',
      level: '301–401',
      note: 'Güçlü devlet ile güçlü toplum arasındaki dengenin özgürlüğü nasıl koruduğunu tarihsel örneklerle inceler.',
    },
  ],
};

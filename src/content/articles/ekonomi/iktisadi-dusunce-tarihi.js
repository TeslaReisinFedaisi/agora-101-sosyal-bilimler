export default {
  id: 'iktisadi-dusunce-tarihi',
  courseCode: 'EKO-301',
  discipline: 'ekonomi',
  level: 301,
  order: 1,
  readMinutes: 9,
  title: 'İktisadi Düşünce Tarihi ve Çağdaş İktisat Okulları',
  subtitle: 'Adam Smith’ten Marx’a, Keynes ve Hayek tartışmasından kurumsal ve davranışsal iktisada',
  summary:
    'Ekonomi tek bir mutlak reçete değil, 250 yıldır süren büyük bir fikir tartışmasıdır. Piyasa, devlet, bilgi, kriz ve adalet sorularına farklı iktisat okullarının verdiği yanıtları karşılaştırın.',
  prerequisites: ['ekonomi-101', 'makroekonomi-201'],
  relatedArticles: ['disiplinlerarasi-sentez', 'sosyoloji-kuramlari', 'ideolojiler-ve-kurumlar'],
  tags: ['iktisadi düşünce', 'smith', 'marx', 'keynes', 'hayek', 'friedman', '301'],
  learningOutcomes: [
    'Klasik, Marksist, Neoklasik, Keynesyen, Avusturya/Monetarist ve Kurumsal/Davranışsal okulların temel varsayımlarını ayırt edebilmek',
    'Keynes ile Hayek/Friedman arasındaki devlet müdahalesi ve bilgi sorunu tartışmasını nesnel biçimde özetleyebilmek',
    'Çağdaş iktisadın (kurumsal ve davranışsal) klasik modelleri nasıl genişlettiğini açıklayabilmek',
  ],
  layers: [
    {
      level: 101,
      title: 'Klasik Politik İktisat ve Marksist Eleştiri (1776–1883)',
      body: `Modern iktisat, 1776’da **Adam Smith**’in *Ulusların Zenginliği* kitabıyla bağımsız bir disiplin olarak doğdu [@smith-1776]. Smith, bir ülkenin zenginliğinin hazinedeki altın miktarından değil, **işbölümü ve emeğin üretkenliğinden** geldiğini gösterdi. Bireyler kendi çıkarları doğrultusunda ticaret yaparken fiyat mekanizmasının toplumsal koordinasyonu sağlamasını “görünmez el” metaforuyla anlattı — ancak Smith’in tekellere karşı hukuk ve eğitimde kamu rolünü de savunduğu sıkça unutulur.

19. yüzyılda **Karl Marx**, klasik iktisadın emek-değer kuramından yola çıkarak kapitalizme köklü bir eleştiri getirdi [@sep-marx]: Piyasa işlemleri hukuken eşit görünse de üretim sürecinde emekçinin ürettiği değer ile aldığı ücret arasındaki fark (**artı-değer**) sermaye birikimini ve sınıf çatışmasını büyütür; bu sistem periyodik aşırı üretim krizlerine eğilimlidir.`,
      keyPoints: [
        'Smith işbölümü ve piyasa koordinasyonunu, Marx ise üretim ilişkileri, sınıf çatışması ve kapitalist kriz dinamiklerini merkeze aldı.',
      ],
    },
    {
      level: 201,
      title: 'Neoklasik Devrim ve Keynesyen Kırılma',
      body: `1870’lerdeki **Marjinalist / Neoklasik Devrim** (Jevons, Menger, Walras, Marshall), değerin kaynağını yalnızca üretim maliyetinden çıkarıp **marjinal fayda** (tüketicinin ek bir birimden elde ettiği doyum) ve arz-talep dengesine taşıdı; ekonomiyi matematiksel optimizasyon modelleriyle inceledi [@core-econ-2].

Ancak **1929 Büyük Buhranı**, piyasaların her zaman hızla kendi dengesine döneceği varsayımını sarstı. **John Maynard Keynes**, 1936 tarihli *Genel Teori* eserinde [@keynes-1936] derin krizlerde hanelerin ve şirketlerin korkuyla harcamayı kestiğini (*tasarruf paradoksu*), bunun da toplam talebi çökertip kalıcı kitlesel işsizlik yarattığını gösterdi. Keynes’e göre böyle dönemlerde devlet aktif maliye politikasıyla talebi canlandırmak zorundadır.`,
      keyPoints: [
        'Neoklasik iktisat marjinal fayda ve piyasa dengesine odaklanırken, Keynes kriz dönemlerinde toplam talep yetersizliğini görünür kıldı.',
      ],
    },
    {
      level: 301,
      title: 'Büyük 20. Yüzyıl Tartışması: Hayek, Friedman ve Piyasa Bilgi Sistemi',
      body: `Keynesyen refah devleti 1945–1970 arasında altın çağını yaşarken iki güçlü karşı-eleştiri yükseldi:

- **Avusturya Okulu (Friedrich A. Hayek):** Hayek, merkezi ekonomik planlamanın yalnızca siyasi özgürlüğü değil, **bilgi sorununu** da çözemeyeceğini savundu [@sep-hayek]. Bir toplumda milyonlarca tüketicinin tercihi ve yerel kıtlık bilgisi tek bir merkezde toplanamaz; serbest piyasa fiyatları bu dağınık bilgiyi anında ileten **kendiliğinden bir düzen**dir.
- **Monetarizm (Milton Friedman):** 1970’lerde hem yüksek enflasyon hem yüksek işsizlik (*stagflasyon*) aynı anda görülünce Friedman, devletin sürekli harcama artırarak işsizliği **[[dogal-issizlik|doğal işsizlik oranının]]** altında tutamayacağını, bunun uzun vadede yalnızca kalıcı yüksek enflasyon yaratacağını savundu [@friedman-1968]. Bu tartışma, modern merkez bankalarının enflasyon hedeflemesi politikalarının temelini attı.`,
      keyPoints: [
        'Hayek fiyatların bilgi taşıma rolünü ve merkezi planlamanın sınırlarını, Friedman ise para arzı disiplini ve enflasyon beklentilerini öne çıkardı.',
      ],
    },
    {
      level: 401,
      title: 'Çağdaş Sentez: Kurumsal, Davranışsal ve Kalkınma İktisadı',
      body: `21. yüzyılda iktisat, “saf piyasa mı yoksa saf devlet mi?” ikiliğini aşarak **gerçek insanların ve gerçek kurumların** nasıl davrandığına yöneldi:

- **Kurumsal İktisat (Karl Polanyi [@polanyi-1944], Douglass North, Daron Acemoğlu & James Robinson [@acemoglu-robinson-2012]):** Piyasalar boşlukta değil, hukuk, mülkiyet hakları ve kapsayıcı siyasal kurumların içinde çalışır.
- **Davranışsal İktisat (Daniel Kahneman [@kahneman-2011], Richard Thaler):** İnsanlar kusursuz hesap makineleri (*homo economicus*) değil; bilişsel önyargıları, kayıptan kaçınma eğilimi ve sosyal adalet duygusu olan varlıklardır.
- **Yapabilirlik ve Saha Deneyleri (Amartya Sen [@sen-1999], Banerjee & Duflo [@banerjee-duflo-2011]):** İktisat artık yalnızca soyut formüller değil, yoksulluk, eğitim ve sağlık politikalarını rastgele kontrollü saha deneyleriyle test eden ampirik bir sosyal bilimdir.`,
      keyPoints: [
        'Çağdaş iktisat; psikoloji, tarih ve siyaset bilimiyle yeniden birleşerek daha gerçekçi insan ve kurum modelleri kurmaktadır.',
      ],
    },
  ],
  dailyLifeBox: {
    title: 'Günlük Hayattan Bakış: Bir Kurşun Kalemin Arkasındaki “Hayekçi Bilgi Ağı”',
    content:
      'Sıradan bir kurşun kalemi üretmek için kereste, grafit, kauçuk, pirinç, boya, gemi taşımacılığı ve binlerce işçinin emeği gerekir. Dünyada tek başına bu kalemin tüm aşamalarını bilen tek bir insan yoktur! Hayek’in “fiyatlar bilgi taşır” dediği mekanizma, birbirini hiç tanımayan milyonlarca insanın emeğini tek bir merkezi emir olmadan bu kalemde buluşturur — tabii bu piyasa ancak hukuk ve kurumsal kurallarla çevrelendiğinde adil ve sürdürülebilir işler.',
  },
  comparisons: [
    {
      leftTitle: 'Keynesyen Yaklaşım',
      rightTitle: 'Avusturya / Monetarist Yaklaşım',
      rows: [
        { criterion: 'Krizlerin Ana Nedeni', left: 'Toplam talep yetersizliği ve piyasa belirsizliği', right: 'Hatalı para politikaları, kredi balonları ve aşırı devlet müdahalesi' },
        { criterion: 'Önerilen Çözüm', left: 'Durgunlukta aktif kamu harcaması ve maliye politikası', right: 'Öngörülebilir para disiplini, serbest fiyatlar ve sınırlı devlet' },
        { criterion: 'Ana Risk Uyarısı', left: 'Piyasaya bırakılırsa uzun süreli kitlesel işsizlik doğar', right: 'Aşırı müdahale enflasyonu ve verimsiz kaynak dağılımını besler' },
      ],
    },
  ],
  quiz: [
    {
      question: 'Friedrich Hayek’e göre merkezi ekonomik planlamanın temel açmazı nedir?',
      options: [
        'Yeterince fabrika kurulamaması',
        'Toplumda milyonlarca birey arasında dağınık olan yerel tercih ve kıtlık bilgisinin tek bir merkezde toplanamaması',
        'Matematik formüllerinin bilinmemesi',
        'Nüfusun az olması',
      ],
      correctIndex: 1,
      explanation:
        'Hayek, toplumda bilginin dağınık olduğunu ve serbest piyasa fiyatlarının bu bilgiyi koordine eden benzersiz bir iletişim sistemi işlevi gördüğünü savunmuştur.',
    },
    {
      question: '1929 Büyük Buhranı’nda piyasaların kendiliğinden tam istihdama dönemeyebileceğini ve devletin toplam talebi desteklemesi gerektiğini savunan düşünür kimdir?',
      options: ['John Maynard Keynes', 'Thomas Hobbes', 'Bronisław Malinowski', 'Maurice Duverger'],
      correctIndex: 0,
      explanation:
        'Keynes (1936), şiddetli durgunluklarda özel harcamaların çökmesiyle oluşan talep boşluğunu devletin aktif maliye politikasıyla telafi etmesi gerektiğini ortaya koymuştur.',
    },
  ],
  citations: [
    {
      refId: 'smith-1776',
      usedFor: 'İşbölümü, üretkenlik ve piyasa koordinasyonunun klasik temeli (Bölüm 1).',
    },
    {
      refId: 'sep-marx',
      usedFor: 'Emek-değer, artı-değer ve kapitalist kriz eleştirisi (Bölüm 1).',
    },
    {
      refId: 'keynes-1936',
      usedFor: 'Toplam talep yetersizliği, tasarruf paradoksu ve Keynesyen makroekonomi (Bölüm 2 & Quiz).',
    },
    {
      refId: 'sep-hayek',
      usedFor: 'Avusturya Okulu, bilgi sorunu ve kendiliğinden düzen kavramları (Bölüm 3 & Quiz).',
    },
    {
      refId: 'friedman-1968',
      usedFor: 'Doğal işsizlik oranı, stagflasyon eleştirisi ve monetarizm (Bölüm 3).',
    },
    {
      refId: 'core-econ-2',
      usedFor: 'Neoklasik devrimden çağdaş iktisada karşılaştırmalı sentez (Bölüm 2).',
    },
    {
      refId: 'polanyi-1944',
      usedFor: 'Piyasaların toplumsal ve kurumsal gömülülüğü (Bölüm 4).',
    },
    {
      refId: 'acemoglu-robinson-2012',
      usedFor: 'Kurumsal iktisat ve kapsayıcı kurumların kalkınmadaki rolü (Bölüm 4).',
    },
    {
      refId: 'kahneman-2011',
      usedFor: 'Davranışsal iktisat ve sınırlı rasyonellik (Bölüm 4).',
    },
    {
      refId: 'sen-1999',
      usedFor: 'Yapabilirlik temelli kalkınma iktisadı (Bölüm 4).',
    },
    {
      refId: 'banerjee-duflo-2011',
      usedFor: 'Kalkınma iktisadında rastgele kontrollü saha deneyleri (Bölüm 4).',
    },
  ],
  textbooks: [
    {
      author: 'The CORE Econ Team',
      title: 'The Economy 2.0 (Açık Erişim)',
      level: '201–301',
      note: 'Klasik, Keynesyen, kurumsal ve davranışsal yaklaşımları güncel verilerle harmanlar.',
    },
    {
      author: 'Karl Polanyi',
      title: 'Büyük Dönüşüm',
      level: '301',
      note: 'Piyasa ekonomisinin tarihsel ve toplumsal sınırlarını inceleyen başyapıt.',
    },
  ],
};

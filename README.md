# Agora 101 — Sıfırdan Uzmanlığa Sosyal Bilimler Ansiklopedisi & Akademisi

🌐 **Canlı Site (Ücretsiz Açık Erişim):** https://teslareisinfedaisi.github.io/agora-101-sosyal-bilimler/

**Agora 101**, sosyal bilimler alanında sıfırdan (`101`) başlayarak ileri düzeye (`201 → 301 → 401`) kadar sistematik biçimde ilerlemeyi sağlayan açık kaynaklı, etkileşimli bir web uygulamasıdır. Üniversite 101 ders kitaplarının omurgasını, ansiklopedik kavram bağlantılarını ve APA 7 kaynakça düzenini tek bir arayüzde birleştirir.

> **Ücretsiz ve Açık Kullanım:** Bu proje **MIT Lisansı** ile tamamen **ücretsiz** ve herkese açık olarak sunulmaktadır. Öğrenciler, öğretmenler, araştırmacılar ve meraklı herkes projeyi ücretsiz olarak kullanabilir, kopyalayabilir, kendi bilgisayarında çalıştırabilir ve geliştirebilir.

---

## Yapay Zekâ (AI) Şeffaflık Beyanı ve Sorumluluk Reddi

* **Yapay Zekâ ile Hazırlanmıştır:** Bu web uygulamasının yazılım kodu, tasarımı ve içindeki tüm ders metinleri, sorular ve özetler **yapay zekâ (AI)** desteğiyle hazırlanmıştır.
* **Sorumluluk Reddi:** İçeriklerde üniversite 101 ders kitaplarına, birincil klasik eserlere ve açık erişimli hakemli kaynaklara (OpenStax, CORE Econ, Stanford Encyclopedia of Philosophy vb.) APA 7 formatında atıf verilmeye özen gösterilmiş olsa da **içeriklerin kesinliği, güncelliği veya eksiksizliği konusunda hiçbir hukuki ya da akademik sorumluluk kabul edilmemektedir.** Akademik çalışmalar, sınavlar veya profesyonel kararlar için mutlaka ilgili birincil kaynaklardan doğrulama yapmanız önerilir.
* **Eksik ve Hata Bildirimi:** Metinlerde, tarihlerde, kavram tanımlarında veya kaynakça künyelerinde gördüğünüz her türlü **eksik, hata, yazım yanlışı veya geliştirme önerisini** lütfen [GitHub Issues](https://github.com/TeslaReisinFedaisi/agora-101-sosyal-bilimler/issues) üzerinden bildirin. Bildirimleriniz sonraki sürümlerde (`v1.1`, `v1.2`, ...) içeriğin daha güvenilir hale gelmesine doğrudan katkı sağlayacaktır.

---

## Sürüm `v1.1.0` İçerik ve Özellik Envanteri

* **8 Disiplin (İki Katmanlı Atlas):**
  * *Temel Sosyal Bilimler:* Sosyal Bilimlere Giriş & Yöntem (`SB`), Sosyoloji (`SOS`), Psikoloji (`PSK`), Antropoloji (`ANT`), Tarih (`TAR`), Ekonomi (`EKO`), Siyaset Bilimi (`SİY`)
  * *Uygulamalı ve Çok-Disiplinli Alanlar:* Eğitim Bilimleri (`EĞT`)
* **25 Ders:** Tüm 8 disiplinde kesintisiz `101 → 201 → 301` sarmal müfredat merdiveni + ortak `SB-401` Disiplinlerarası Sentez dersi.
* **13 Sakin Etkileşimli Kavram Şeması & Mini Simülasyon:** Canlı Arz–Talep grafiği, Braudel'in 3 Zamanlı Okyanusu, Bloom Taksonomisi Piramidi, İktidar Buzdağı, Geçerlilik–Güvenilirlik Hedef Tahtası, Asch Çizgi Deneyi, Kolomb Takası ve Bilişsel Yük çubuğu.
* **30 Kurucu Düşünür Portresi & Alıntı Kartları:** Wikimedia Commons açık erişimli monokrom portreler, biyografi bağlantıları ve ders içi tek odak alıntı kartları.
* **İzle · Oku · Dinle Çoklu Ortam Rafı:** Türkçe altyazı seçenekli açık üniversite video dersleri (Yale, Harvard, CrashCourse, TED-Ed — isteğe bağlı sayfa içi oynatıcıyla), ücretsiz 101 kitap bağlantıları ve akademik podcast arşivi.
* **111 APA 7 Kaynak & 233 Metin İçi Etkileşimli Atıf** + **59 Kavramlı Sözlük**.

## Öne Çıkan Özellikler

* **Odak Okuma Modu & Açılır-Kapanır Yan Paneller:** Dikkat dağıtmayan geniş okuma sütunu; isteğe bağlı açılabilen sol *Müfredat Ağacı* ve sağ *Sayfa & Wiki Bilgisi* panelleri.
* **Sarmal İlerleme (101 → 401):** Kesintisiz makale okuma akışı ve her makalenin sonunda aynı dalda bir üst seviyeye geçiren *"Bir Üst Seviyede Derinleş"* geçiş paneli.
* **Etkileşimli Öğrenme Araçları:** Konu sonu açıklamalı pekiştirme testleri, *Günlük Hayattan Bakış* kutuları, *Karıştırılan Kavramlar* tabloları, etkileşimli SVG *Kavram ve Ders İlişki Haritası*, `Ctrl+K` hızlı arama, açık/koyu tema ve tarayıcı içi (`localStorage`) ilerleme & not takibi.
* **Dosya Tabanlı İçerik Ekleme:** `src/content/articles/` klasörüne şablonu kopyalayarak yeni ders ekleme desteği (ayrıntılar için [ICERIK_EKLEME_REHBERI.md](ICERIK_EKLEME_REHBERI.md)).

---

## Kurulum ve Kullanım

Bilgisayarınızda [Node.js](https://nodejs.org/) (v18 veya üzeri) kurulu olmalıdır.

```bash
# 1. Depoyu bilgisayarınıza klonlayın
git clone https://github.com/TeslaReisinFedaisi/agora-101-sosyal-bilimler.git
cd agora-101-sosyal-bilimler

# 2. Bağımlılıkları yükleyin
npm install

# 3. Yerel geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcınızda `http://localhost:5173` adresini açarak uygulamayı hemen kullanmaya başlayabilirsiniz.

Üretim (yayın) derlemesi almak için:

```bash
npm run build
npm run preview
```

---

## Katkıda Bulunma ve Geri Bildirim

* Yanlış veya eksik gördüğünüz bir bilgi, kaynakça hatası ya da yeni ders önerisi için [Yeni Issue Açın](https://github.com/TeslaReisinFedaisi/agora-101-sosyal-bilimler/issues/new).
* Yeni ders veya düzeltme eklemek isterseniz depoyu forklayıp Pull Request gönderebilirsiniz.

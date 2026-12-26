# Agora 101 — Dosya Üzerinden Yeni Madde Ekleme Rehberi

Bu uygulama **dosya tabanlı ve otomatik keşifli** çalışır. Yeni bir ders veya ansiklopedi maddesi eklemek için herhangi bir menü ya da kayıt dosyasına dokunmanız gerekmez.

## 1. Yeni Bir Ders / Madde Nasıl Eklenir?

1. `src/content/articles/_SABLON.js` dosyasını kopyalayın.
2. İlgili disiplin klasörüne yapıştırın:
   - `src/content/articles/giris/`
   - `src/content/articles/sosyoloji/`
   - `src/content/articles/psikoloji/`
   - `src/content/articles/antropoloji/`
   - `src/content/articles/tarih/`
   - `src/content/articles/ekonomi/`
   - `src/content/articles/siyaset/`
   - `src/content/articles/egitim/` *(Uygulamalı & Çok-Disiplinli Alan)*
3. Dosya adını küçük harf ve Türkçe karaktersiz verin (ör. `ekonomi-201-enflasyon.js`). Alt çizgi (`_`) ile başlamadığı sürece uygulama dosyayı **otomatik olarak** algılar.
4. Dosya içindeki alanları doldurun:
   - `id`: Benzersiz madde kimliği (ör. `enflasyon-ve-para`)
   - `courseCode`: Ders kodu (ör. `EKO-201`)
   - `discipline`: `giris` | `sosyoloji` | `psikoloji` | `antropoloji` | `tarih` | `ekonomi` | `siyaset` | `egitim`
   - `level`: `101` | `201` | `301` | `401`
   - `layers`: Konuyu **101 → 201 → 301 → 401** şeklinde kademeli derinleştiren anlatım katmanları.

## 2. Metin İçi Wiki Bağlantıları ve Akademik Atıflar (APA 7)

Herhangi bir katmanın `body` metni içinde iki özel sözdizimi kullanabilirsiniz:

- **Sözlük kavram önizlemesi:**
  ```text
  [[sosyolojik-imgelem|sosyolojik imgelem]]
  ```
- **Tıklanabilir akademik kaynak atfı (APA 7):**
  ```text
  [@mills-1959|Bölüm 1]
  ```
  Metin içinde `(Mills, 1959, Bölüm 1)` şeklinde görünür; tıklandığında tam APA 7 künyesini, varsa açık erişim bağlantısını açar ve sayfa sonundaki kaynakçaya bağlanır.

## 3. Yeni Kaynak, Kavram, Düşünür veya Disiplin Eklemek

- **Yeni akademik kaynak (APA 7):** Önce `src/content/references.js` dosyasına yeni kaynağı ekleyin (`category`: `oer` | `textbook` | `primary` | `journal`), ardından ders dosyanızdaki `citations` dizisinde `refId` ve `usedFor` alanlarıyla ilişkilendirin.
- **Yeni sözlük kavramı:** `src/content/glossary.js` dizisine bir nesne ekleyin.
- **Yeni düşünür:** `src/content/thinkers.js` dizisine kronolojik sıraya göre ekleyin.
- **Yeni disiplin (ör. Coğrafya, Hukuk, Felsefe):** `src/content/disciplines.js` içine yeni bir disiplin tanımı ekleyin ve `src/content/articles/<yeni-disiplin>/` klasöründe maddelerinizi oluşturun.

## 4. Uygulamayı Çalıştırma

```powershell
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

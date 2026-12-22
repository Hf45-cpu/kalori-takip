# Kalori Takip

Kalori, protein ve kilo takibi. Hesap, sunucu, API anahtarı veya yapay zeka yok. Her şey elle girilir, internetsiz çalışır.

**Verilerin yalnızca bu cihazda saklanır.** Uygulama hiçbir yere veri göndermez, sayfadaki güvenlik kuralı (CSP) başka adreslere bağlanmayı da engeller.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Uygulamanın tamamı (CSS ve JS içinde) |
| `sw.js` | İnternetsiz açılmayı sağlar |
| `manifest.webmanifest` | "Ana ekrana ekle" bilgileri |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Uygulama ikonları |

## GitHub Pages'e koyma (adım adım)

1. [github.com](https://github.com) adresinde oturum aç, yoksa ücretsiz hesap oluştur.
2. Sağ üstteki **+** simgesinden **New repository** seç.
3. **Repository name** alanına `kalori-takip` yaz, **Public** seç, **Create repository** düğmesine bas.
4. Açılan sayfada **uploading an existing file** bağlantısına tıkla.
5. Bu klasördeki **bütün dosyaları** sürükleyip bırak. Hepsi aynı düzeyde durmalı, alt klasöre koyma.
6. Alttaki **Commit changes** düğmesine bas.
7. Üstteki **Settings** sekmesine, soldan **Pages** bölümüne gir.
8. **Source** için **Deploy from a branch**, **Branch** için **main** ve **/ (root)** seç, **Save** de.
9. Bir iki dakika sonra aynı sayfada adresin görünür: `https://KULLANICI-ADIN.github.io/kalori-takip/`

Depo herkese açıktır ama içinde yalnızca uygulama kodu bulunur. Girdiğin veriler telefonunda kalır. **Aldığın yedek dosyalarını bu depoya yükleme.**

## Telefona kurma

**Android (Chrome):** Adresi aç, sağ üstteki üç noktadan **Ana ekrana ekle** veya **Uygulamayı yükle** seç.

**iPhone (Safari):** Adresi aç, **Paylaş** düğmesinden **Ana Ekrana Ekle** seç.

- **iPhone'da önce kur, veriyi sonra gir.** Ana ekrandaki uygulama ile Safari ayrı depolama kullanır, Safari'de girdiklerin uygulamada görünmez. Girdiysen JSON yedeğiyle taşıyabilirsin.
- Safari, kurulmamış sitelerin verisini uzun süre açılmazsa silebilir. Ana ekrana eklemek bu riski azaltır.
- İlk açılışta internet gerekir. Sonrasında uygulama çevrimdışı açılır.

## Verini kaybetmemek için

- Tarayıcı verilerini temizlemek, telefonu değiştirmek veya site adresini değiştirmek kayıtları siler ya da erişilemez yapar.
- **Ayarlar > Yedek > JSON olarak indir** ile düzenli yedek al. 7 gün geçerse uygulama hatırlatır.
- Geri yüklemek için **JSON'dan içe aktar** kullan. Yeni telefonda kurulum ekranındaki **Yedekten geri yükle** düğmesi aynı işi yapar.
- CSV dosyaları Excel içindir, CSV'den geri yükleme yapılamaz.

## Hazır yiyecekleri düzeltme

Tek tek düzeltmek için uygulamadaki **Yiyecek listem** ekranını kullan. Toplu düzeltmek için `index.html` içinde `TOHUM_YIYECEKLER` dizisini bul:

```js
['ekmek','Beyaz ekmek',265,9,49,3.2,{dilim:30}],
// kimlik, ad, 100 g için kcal, protein, karbonhidrat, yağ, {birim: gram}
```

Kimliği değiştirme. Uygulama içinde düzenlediğin yiyecekler korunur, dokunmadıkların yeni değeri alır. Geçmiş öğünler değişmez.

## Güncelleme

Değişen dosyayı GitHub'da aynı adla yeniden yükle. Uygulama internet varken yeni sürümü kendisi alır, kayıtların silinmez.

Veri şemasını değiştireceksen `VERSION` değerini artır ve `MIGRATIONS` içine dönüşüm adımı ekle.

## Bilgisayarda deneme

`index.html` dosyasını çift tıklayarak açabilirsin. Çevrimdışı özelliği denemek için klasörde şunu çalıştırıp `http://localhost:8000` adresini aç:

```bash
python3 -m http.server 8000
```

## Sağlık notu

Bu uygulama tıbbi tavsiye vermez. Kronik hastalığın veya ilaç kullanımın varsa diyet değişikliğinden önce doktoruna danış.

## Varsayımlar

**Hesaplar**
- Önerilen kalori verilen formülle hesaplanır. Örnekte (erkek, 28 yaş, 174 cm, 80 kg, 1.375) TDEE'nin %20'si 482 kcal, yani 500'den küçük. Bu yüzden sonuç 1910 değil **1928** kcal çıkar. 1910, sabit 500 kcal açığın sonucudur.
- Alt sınır erkeklerde 1500, kadınlarda 1300 kcal alındı. Elle bu sınırın altında hedef girilirse uyarı çıkar ama engellenmez.
- Aylık yağ hedefi öneriyi değiştirmez. Gereken açık ile önerilen açık yan yana gösterilir.
- 18 yaş altına kalori açığı önerilmez.
- Trend, tartı günü dahil son 7 günün ortalamasıdır.
- Haftalık hız son 14 günün trendinden hesaplanır. En az 3 günlük aralıkta gösterilir, uyarılar en az 7 gün ister.
- "Neredeyse sabit", 14-21 gün önceki trendle farkın vücut ağırlığının %0,25'inden az olmasıdır. Aylık hedef 0 ise bu uyarı çıkmaz. Kaloriyi azaltmak alt sınırın altına indirecekse yalnızca adım önerilir.
- Ölçülen harcamada bugün henüz bitmediği için, bugün hariç de 7 kayıtlı gün varsa ortalamaya katılmaz.
- Geçmiş günlerin açığı ve protein hedefi o günkü son kiloyla, kalori hedefi ise güncel hedefle hesaplanır.
- Protein hedefi gramla değil g/kg ile saklanır, kilo değiştikçe güncellenir.

**Kullanım**
- Kuruluma isteğe bağlı hedef kilo alanı eklendi, çünkü grafikteki hedef çizgisi buna ihtiyaç duyar.
- Kurulum atlanabilir veya eksik bırakılabilir. Eksik alan varsa kalori önerisi verilmez.
- Gece yarısından sonra girilen öğün yeni güne yazılır. Gün alanından değiştirilebilir.
- Özet ekranındaki 7 gün varsayılan olarak dün biter, yarım kalan bugün toplamı şişirmesin diye. "Bugün dahil" ile değiştirilebilir. Kayıt girilmeyen günler hesaba katılmaz.
- "Son yenenler" formdaki kalemlerin yanına ekler, silmez. "Dünü kopyala" seçilen günden bir önceki günü kopyalar.
- "1,5" ve "1.5" aynı kabul edilir.
- Kaydedilmemiş öğün taslağı da saklanır ama yedeğe girmez.
- Birleştirmede çakışan kayıtlarda bu cihazdaki kalır.
- Öğünler ve kilolar iki ayrı CSV dosyasıdır. Ayraç, Türkçe Excel'e uygun olarak noktalı virgüldür.
- Kayıtlı veri bozulursa üzerine yazılmaz. Uygulama uyarır ve ham verinin indirilmesini sağlar.

**Yiyecek verisi**
- Hazır liste 107 yiyecek içerir. Değerler USDA ve TürKomp düzeyindeki tipik değerlere göre elle yazıldı, veritabanından satır satır doğrulanmadı. Ev yemekleri tarif ve yağ miktarına göre belirgin değişir.
- İçeceklerde 100 ml yaklaşık 100 g sayıldı.

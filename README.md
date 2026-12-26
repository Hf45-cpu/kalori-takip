# Kalori Takip

Kalori, protein, karbonhidrat, yağ, lif, kilo, vücut ölçüsü, adım, aktivite ve uyku takibi. 1269 hazır yiyecek ve içecek, 32 sağlıklı tarif içerir. Hesap, sunucu, API anahtarı yok. İnternetsiz çalışır.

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

Tek tek düzeltmek için uygulamadaki **Yiyecek listem** ekranını kullan. Toplu düzeltmek için `index.html` içinde `const TOHUM` bölümünü bul. Satırlar kategorilere ayrılmıştır, lif bilinmiyorsa `null` yazılır:

```js
['ekmek','Beyaz ekmek',265,9,49,3.2,{dilim:30},2.7],
// kimlik, ad, 100 g için kcal, protein, karbonhidrat, yağ, {birim: gram}, lif, 'arama eş adları' (isteğe bağlı)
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

## Yazı tipi

Manrope yazı tipi `index.html` içine gömülüdür, internetten yüklenmez. Lisansı [SIL Open Font License 1.1](https://openfontlicense.org), telif hakkı The Manrope Project Authors.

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

**İsteğe bağlı ölçüler ve hedefler**
- Yağ oranı, bel, boyun, kalça, göğüs, kol ve bacak ölçüleri zorunlu değildir. Girilmeyen ölçü gösterilmez ve hesaba katılmaz.
- Yağ oranı girilirse bazal metabolizma Katch-McArdle (370 + 21,6 × yağsız kütle), girilmezse Mifflin-St Jeor formülüyle hesaplanır. 90 günden eski yağ oranı hesaba katılmaz. Vücut ekranından kapatılabilir.
- Mezura tahmini ABD Donanması formülünü kullanır (erkekte bel, boyun, boy; kadında ayrıca kalça). Yanılma payı yaklaşık 3-4 puandır. Sen onaylamadan kaydedilmez ve hesaba girmez.
- Karbonhidrat, yağ ve lif hedefi boşsa yalnızca alınan miktar gösterilir. "Bana öner": yağ için 0,8 g/kg ile enerjinin %25'inden büyük olanı, lif için 1000 kcal başına 14 g, karbonhidrat için kalan enerji.
- Lif değeri bilinmeyen kalemler lif toplamına katılmaz, kaç kalem olduğu ekranda yazar.
- Günün hedeflerinde kalori, hedefin %85'i ile %105'i arasında tutmuş sayılır. Hedefi veya kaydı olmayan başlık listeye girmez.
- Hedef kiloya tahmini tarih, bugünkü hızın aynen süreceğini varsayar.
- Yemek arası sayacı varsayılan olarak kapalıdır, 18 yaş altında gösterilmez.
- "Tarif olarak kaydet", öğündeki kalemleri porsiyon sayısına bölerek tek yiyecek yapar.

**Hareket ve uyku**
- 73 hazır aktivitenin yoğunluk (MET) değerleri [2024 Adult Compendium of Physical Activities](https://pacompendium.com) tablosundan alındı. Tablo doğrudan değil, GitHub'daki bir kopyasından (tonningp/met_calc) okundu.
- Yakılan kalori = (MET − 1) × kilo × saat. Dinlenirken zaten yakılacak kısım düşülür.
- Adımda km = adım × boy × 0,414. Yürüyüş km başına kilo başına 0,52 kcal sayılır (3,5 MET, 4,8 km/sa).
- Yürüyüş ve koşu hem adımda hem aktivitede kayıtlıysa ikisinden büyük olanı sayılır.
- Aktivite düzeyi günlük hareketin bir kısmını zaten içerir (BMR × (çarpan − 1,2)). Yalnızca bunu aşan kısım günün harcamasına ve açığına eklenir.
- "Yaktığımı yeme hakkıma ekle" kapalıyken günlük hedef sabittir. Açıkken aktivite düzeyinin varsaydığı hareket payı hedeften çıkarılır, kaydedilen hareketin tamamı eklenir (yeme hakkı = hedef − pay + kayıtlı hareket). Harcama da aynı yöntemle (BMR × 1,2 + kayıtlı hareket) hesaplanır, böylece hedeflenen açık değişmez.
- Temel hak güvenli alt sınırın (kadın 1300, erkek 1500) altına indirilmez. Hareket kaydı olmayan geçmiş günlerde sabit hedef geçerlidir.
- Uyku kalkılan güne yazılır. Uykuda yakılan kalori (BMR × saat / 24) bilgi içindir, harcamanın içinde olduğu için eklenmez.
- Uyku hedefi 7 saattir ve değiştirilebilir, 18 yaş altında en az 8 saat alınır.
- Adım telefondan otomatik alınamaz, web uygulamaları sağlık verisine erişemez.

**Dijital İkiz**
- Günlük harcama iki tahminin birleşimidir: formül (±%12 belirsizlik) ve son 6 haftanın kayıtlarından ölçülen harcama (ortalama alınan − kilo eğimi × 7700). Hangisi daha kesinse ağırlığı o kadar fazladır.
- Ölçüm için en az 10 güne yayılan 4 tartı, en az 7 tam öğün günü ve günlerin yarısının kaydı gerekir. Harcamanın yarısından az yazılan günler yarım sayılır, katılmaz.
- Kilo değiştikçe harcama kg başına günde 24 kcal değişir varsayılır, bu yüzden kilo değişimi zamanla yavaşlar (genel yaklaşım: [Hall ve ark. 2011](https://pubmed.ncbi.nlm.nih.gov/21872751/)). 24 değeri bir varsayımdır.
- 7 günden az tam öğün kaydı varken alışkanlık bilinmez, kalori hedefine uyulacağı varsayılır ve ekranda böyle yazar.
- Büyük sayı en olası kilodur. Aralıklar %80 olasılık içindir. 300 sanal kişiyle denemede 6 haftalık kayıttan 3 ay sonrası ortalama 1,6 kg hatayla tahmin edildi (yalnız formülle 2,8 kg). Gerçek kişilerle sınanmadı.
- 18 yaş altında kapalıdır. Tahmin VKİ 18,5 altına inmez, kalori kaydırıcısı alt sınırın (kadın 1300, erkek 1500) altını göstermez.
- Beden çizimi semboliktir. Kadın ve erkek için ayrı çizilir, genişliği VKİ'ye göre değişir, bugüne göre fark 2,2 kat büyütülür. Kişinin gerçek vücut şeklini göstermez.
- Alışkanlıklar iki grupta en az 5'er gün, en az 100 kcal ve belirgin fark varsa gösterilir. Neden-sonuç iddiası değildir.

**Fotoğrafla bul**
- Tanıma telefonun içinde yapılır (SigLIP 2 modeli, ONNX Runtime Web). Hesap, anahtar, ücret yoktur, fotoğraf cihazdan çıkmaz ve saklanmaz.
- İlk kullanımda yaklaşık 80 MB indirilir. Kullanılmazsa hiçbir şey inmez.
- 1269 yiyeceğin fotoğrafla ayırt edilebilen 368'i tanınır. Kalori ve makrolar hep yiyecek listesinden gelir.
- Gram tahmin edilmez, yiyeceğin hazır birimi önerilir. Kullanıcı seçmeden öğüne bir şey eklenmez.
- Ölçüm: TurkishFoods-25 test fotoğraflarında (1.147 adet) ilk tahmin %87, ilk 5 tahmin %96 doğru. Kendi çektiğin fotoğraflarda daha düşük olabilir.
- `tani/` klasöründeki dosyalar değişirse `sw.js` ve `index.html` içindeki `yemek-tanima-1` adı da değiştirilmelidir. Lisanslar `tani/LISANSLAR.txt` içindedir.

**Yiyecek verisi**
- Hazır liste 1269 kalem içerir, 168'i içecektir. Aralık 2026'da eklenen 439 kalemin değerleri tipik değerlere göre tahmindir; kalori ile makroların birbirini tutup tutmadığı denetlendi.
- Sağlıklı köşe tariflerinin kalori ve makroları malzemelerden hesaplanır. Etiket sınırları: proteini yüksek 25 g, lifi yüksek 8 g ve üstü. Öneriler kalan kaloriye, saate ve protein açığına göre seçilir.
- İlk geniş liste 830 yiyecekti. İlk sürümdeki 107 yiyeceğin kalori ve makro değerleri aynen durur, bunlar elle yazılmış tipik değerlerdir.
- Eklenen 723 yiyeceğin 299'u USDA SR28 veritabanından alındı, 291'i yazdığım tariflerin malzemelerinden hesaplandı, 133'ü tipik değerlere göre tahmin edildi. USDA'da birebir karşılığı olmayan bazı ürünlerde en yakın gıda kullanıldı (örneğin dut pekmezi için melas).
- Ev ve lokanta yemekleri tarife ve yağ miktarına göre belirgin değişir. Paketli üründe etiketi kullan.
- İçeceklerde 100 ml yaklaşık 100 g sayıldı.

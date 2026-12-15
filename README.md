
# Nobel Fizik Ödülleri

## Öğrenci Bilgileri

- Öğrenci No: G231210077
- Ders: BSM447 Mobil Uygulama Geliştirme
- Dönem: 2026-2027 Güz
- Konu: K08 - Nobel Ödülleri
- Varyant: A - Fizik
- Ek Kural: 2 - A-Z / Z-A Sıralama

## Projenin Amacı

Nobel Fizik Ödülü sahiplerinin API üzerinden
listelenmesini, aranmasını, detaylarının
incelenmesini ve kaydedilmesini sağlayan
bir mobil uygulama geliştirmek.

## Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
- Bottom Tab Navigator
- Native Stack Navigator

## API

Nobel Prize API

https://api.nobelprize.org/2.1/laureates?limit=30&nobelPrizeCategory=phy

## Uygulama Ekranları

### Liste Ekranı

Nobel Fizik Ödülü sahiplerinin listeleneceği
ve aranabileceği ekrandır.

### Detay Ekranı

Seçilen ödül sahibinin bilgilerinin
gösterileceği ekrandır.

### Kaydedilenler Ekranı

Kullanıcının kaydettiği ödül sahiplerinin
gösterileceği ekrandır.

## Projenin Çalıştırılması

npm install

npx expo start


## Kalıcı Veri Yöntemi

AsyncStorage kullanılmaktadır.

Kaydedilen Nobel ödülü sahipleri JSON formatında
cihazın yerel depolama alanında saklanmaktadır.

React Context API ile ortak kayıt yönetimi
sağlanmaktadır. Uygulama yeniden açıldığında
kaydedilen veriler geri yüklenmektedir.


### Kaydedilenler Ekranı

AsyncStorage ile kalıcı olarak saklanan Nobel Fizik
Ödülü sahiplerinin listelendiği ekrandır.

Kullanıcı kaydettiği kişilerin detaylarını
inceleyebilir, kayıt sayısını görebilir ve
istediği kişiyi kayıt listesinden çıkarabilir.

React Context API sayesinde Detay ve Kaydedilenler
ekranları arasında veri senkronizasyonu sağlanır.



## Geliştirme Günlüğü

### 06.12.2026 - Commit 01

- Expo projesi oluşturuldu.
- Gerekli kütüphaneler kuruldu.
- Proje klasör yapısı oluşturuldu.
- Liste ekranı geliştirildi.
- Detay ekranı geliştirildi.
- Kaydedilenler ekranı geliştirildi.
- Stack Navigator oluşturuldu.
- Bottom Tab Navigator oluşturuldu.
- Ekranlar arası parametre aktarımı eklendi.
- Temel arayüz tasarımları oluşturuldu.
- Web bağımlılıkları kuruldu.
- Uygulama çalıştırıldı ve ekran geçişleri test edildi.

### 07.12.2026 - Commit 02

- Nobel Prize API bağlantısı oluşturuldu.
- API işlemleri services/api.js dosyasına taşındı.
- Fetch ile gerçek Nobel Fizik Ödülü verileri çekildi.
- useState ve useEffect kullanılarak veri yönetimi sağlandı.
- Örnek veri kaldırılarak gerçek API verileri kullanıldı.
- FlatList ile dinamik listeleme gerçekleştirildi.
- keyExtractor ile benzersiz kayıt anahtarları tanımlandı.
- Yükleniyor göstergesi eklendi.
- Hata yönetimi ve tekrar deneme butonu oluşturuldu.
- API verilerinin detay ekranına aktarılması sağlandı.


### 08.12.2026 - Commit 03

- TextInput ile dinamik arama sistemi geliştirildi.
- useState ile arama metni yönetildi.
- filter ve includes ile isim bazlı filtreleme eklendi.
- Büyük/küçük harfe duyarsız arama sağlandı.
- Arama metnindeki gereksiz boşluklar temizlendi.
- Arama sonucuna göre kayıt sayısı gösterildi.
- Arama temizleme butonu eklendi.
- ListEmptyComponent ile boş sonuç ekranı oluşturuldu.
- Liste kartlarının görsel tasarımı iyileştirildi.
- Ödül yılı için rozet tasarımı eklendi.
- İsimlerin baş harflerinden avatar oluşturuldu.
- Filtrelenen kayıtların detay ekranına geçişi korundu.

### 09.12.2026 - Commit 04

- Dinamik detay ekranı geliştirildi.
- route.params ile ödül sahibi verileri alındı.
- Doğum tarihi ve ülke bilgisi gösterildi.
- Nobel Fizik Ödülü bilgileri dinamik hale getirildi.
- Ödül alma gerekçesi API verilerinden alındı.
- find ile fizik kategorisindeki ödül seçildi.
- Optional chaining ile eksik veri kontrolü sağlandı.
- Eksik bilgiler için varsayılan mesajlar eklendi.
- Linking ile Wikipedia bağlantısı oluşturuldu.
- Harici bağlantılar için hata yönetimi eklendi.
- ScrollView ile kaydırılabilir detay ekranı oluşturuldu.
- Detay ekranının görsel tasarımı iyileştirildi.

### 10.12.2026 - Commit 05

- AsyncStorage entegrasyonu gerçekleştirildi.
- SavedContext ile ortak kayıt yönetimi oluşturuldu.
- SavedProvider uygulamaya bağlandı.
- useContext ve özel useSaved Hook'u oluşturuldu.
- Kaydet ve kaydedilenlerden çıkar fonksiyonları yazıldı.
- Aynı kişinin tekrar kaydedilmesi engellendi.
- JSON.stringify ve JSON.parse ile veri dönüşümü sağlandı.
- Uygulama açılışında kayıtların yüklenmesi sağlandı.
- Kayıt durumuna göre dinamik buton tasarımı eklendi.
- Depolama hataları için hata yönetimi oluşturuldu.
- Eş zamanlı kayıt işlemleri kontrol altına alındı.


### 11.12.2026 - Commit 06

- Dinamik Kaydedilenler ekranı geliştirildi.
- SavedContext üzerinden kayıtlı verilere erişildi.
- FlatList ile kaydedilen ödül sahipleri listelendi.
- Dinamik kayıt sayısı eklendi.
- Kaydedilenler ekranından detay ekranına geçiş sağlandı.
- Kaydedilenler ekranına kayıt silme butonu eklendi.
- Ekranlar arası kayıt senkronizasyonu sağlandı.
- Boş liste görünümü geliştirildi.
- Liste ekranına yönlendirme butonu eklendi.
- Yükleniyor ve depolama hatası durumları yönetildi.
- Kaydedilenler ekranının kart tasarımı geliştirildi.

### 12.12.2026 - Commit 07

- Nobel ödül yılındaki yaş hesaplama sistemi geliştirildi.
- Doğum tarihinden doğum yılı elde edildi.
- Sayısal veri dönüşümü ve doğrulama eklendi.
- Eksik veriler için yaş hesaplama kontrolü sağlandı.
- Hesaplanan yaş detay ekranında gösterildi.
- Ödül sahipleri ödül yılına göre sıralandı.
- Aynı yıldaki ödül sahipleri alfabetik olarak sıralandı.
- utils/nobelUtils.js yardımcı fonksiyon dosyası oluşturuldu.
- Ortak Nobel veri fonksiyonları merkezi hale getirildi.
- Liste, Detay ve Kaydedilenler ekranlarında kod tekrarı azaltıldı.
- Yaş bilgisi için yeni arayüz tasarımı oluşturuldu.

### 13.12.2026 - Commit 08

- A-Z / Z-A alfabetik sıralama özelliği eklendi.
- nobelUtils.js dosyasına sortByName fonksiyonu eklendi.
- localeCompare ile alfabetik sıralama sağlandı.
- Sıralama yönü useState ile yönetildi.
- Dinamik sıralama butonları oluşturuldu.
- Aktif sıralama türü ekranda gösterildi.
- Ödül yılına göre sıralama seçeneği korundu.
- Arama ve sıralama sistemleri birlikte çalışacak
  şekilde düzenlendi.
- Öğrenciye atanan 2 numaralı ek kural tamamlandı.

### 14.12.2026 - Commit 09

- Uygulama adı ve kimliği özelleştirildi.
- Uygulama simgesi düzenlendi.
- Android paket adı tanımlandı.
- Alt navigasyon sekmelerine simgeler eklendi.
- Navigasyon tasarımı iyileştirildi.
- API veri kaynağı bilgisi eklendi.
- Ödül yaşı hesaplama açıklaması düzenlendi.
- Expo Doctor ile proje kontrolü gerçekleştirildi.
- EAS Build yapılandırması oluşturuldu.
- Android APK üretimi başlatıldı.



## Ekran Görüntüleri

Android emülatörde (Medium Phone API 37, Expo Go) alınmıştır.

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/screenshots/1-liste.png) | ![Detay](docs/screenshots/2-detay.png) | ![Kaydedilenler](docs/screenshots/3-kaydedilenler.png) |

## APK Bağlantısı

Android APK (EAS preview build, Android telefona doğrudan kurulabilir):

https://expo.dev/accounts/alddnay/projects/nobel-fizik-odulleri/builds/f0d5bf2b-1232-4d76-a375-ff46bc6d99a8

## Uygulama Tanıtım Videosu

Emülatörde alınmış kısa (yaklaşık 50 sn) tanıtım videosu: [docs/screenshots/demo.mp4](docs/screenshots/demo.mp4)

Not: Teslim için bu video YouTube/Drive gibi bir bağlantıyla da paylaşılabilir.


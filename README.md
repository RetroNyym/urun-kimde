# Ürün Kimde? — Konsinye ve Emanet Ürün Takip Sistemi

**"Bizim ürünümüz kimin elinde, ne zamandır?"** sorusunu tek ekranda cevaplayan, sektörden bağımsız B2B takip uygulaması.

🔗 **Canlı demo:** https://retronyym.github.io/urun-kimde/

## 📸 Ekran Görüntüleri ve Tanıtım

![Ürün Kimde tanıtım](docs/tanitim-onizleme.gif)

🎬 **[Tanıtım videosu (18 sn, MP4)](docs/tanitim.mp4)** — ekran görüntülerinden hazırlanmıştır; gerçek uygulama arayüzünü gösterir.

| Panel | Ürün Kimde | Mutabakat |
|---|---|---|
| ![Panel](docs/ekran-goruntuleri/01-panel.png) | ![Ürün Kimde](docs/ekran-goruntuleri/02-urun-kimde.png) | ![Mutabakat](docs/ekran-goruntuleri/03-mutabakat.png) |

| Ürün ekleme | Yardım kılavuzu | Ayarlar ve yedekleme |
|---|---|---|
| ![Ürün ekleme](docs/ekran-goruntuleri/04-urun-ekle.png) | ![Yardım](docs/ekran-goruntuleri/05-yardim.png) | ![Ayarlar](docs/ekran-goruntuleri/06-ayarlar.png) |

![Pro planları](docs/ekran-goruntuleri/07-pro.png)

## Neyi çözer?

Muhasebe programları (Logo, Tiger, Netsis vb.) ürünü "depo transferi" olarak görür; ürün karşı tarafa gidince gözden kaybolur. **Ürün Kimde?** bizim mülkiyetimizde olup başkasının elinde bulunan ürünleri takip eder:

- **Konsinye** verilen ürünler
- Bayiye konan **teşhir / demo** ürünleri
- **Fasoncuya** giden yarı mamuller
- **Ödünç** verilen ekipmanlar
- **Fuara** gönderilen stand ve numune ürünleri
- **Tamir / bakımdaki** demirbaşlar

## Özellikler

- 🏬 **Ürün Kimde listesi** — firma firma, kayıt kayıt: ne var, ne zamandır, ne değer?
- ⚠️ **Yaşlanan ürün uyarısı** — eşiği aşan ürünler kırmızı alarmda (varsayılan 90 gün, Ayarlardan değişir)
- 📲 **WhatsApp ile geri isteme** — tek dokunuşla hazır mesaj
- ✅ **Sayım mutabakatı** — karşı tarafa sayım listesi gönder, onay/itiraz olarak kaydet
- 🧩 **Sektör seçimi** — halı, mobilya, kuyumcu, makine, medikal, tekstil veya genel; terminoloji sektöre göre uyarlanır
- 📱 **Mobil uyumlu** — telefonda tam ekran çalışır
- 🔒 **Gizlilik** — veriler yalnızca sizin cihazınızda saklanır, sunucuya gönderilmez
- 💾 **Veri sahipliği** — JSON yedek al/geri yükle ve Excel uyumlu CSV dışa aktarım; indirdiğiniz her şey size aittir
- ⚙️ **Ayarlanabilir eşik** — yaşlanma uyarısını 60/90/120/180 gün olarak seçin
- ❓ **Yerleşik yardım** — her butonun üzerinde açıklama, adım adım kullanım kılavuzu
- ⚡ **Kurulum yok** — tarayıcıda aç, çalışır; muhasebe programının yanına kurulur, yerine geçmez

## 🖥️ Masaüstü sürümü (Windows)

Programın bulutu **kendi bilgisayarınız** olsun istiyorsanız masaüstü sürümünü indirin:

1. [Son sürüm sayfasından](https://github.com/RetroNyym/urun-kimde/releases/latest) **UrunKimde-Portable-1.0.0.zip** dosyasını indirin
2. Zip'i bir klasöre çıkarın (örn. `Belgeler\UrunKimde`)
3. **Ürün Kimde.exe** dosyasına çift tıklayın — kurulum gerekmez

Tüm verileriniz bilgisayarınızda tek bir JSON dosyasında tutulur (`%APPDATA%\Ürün Kimde\veri.json`). İnternet bağlantısı gerekmez; veri dışarı gönderilmez. Menüdeki **Dosya → Veri klasörünü aç** ile dosyanıza doğrudan ulaşabilirsiniz.

## Demo ve Pro

Demo sürümünde **15 aktif kayıt** hakkı vardır; program boş başlar, örnek veri içermez. Sınırsız kayıt için Pro lisans anahtarı alın (uygulama içi WhatsApp / e-posta yoluyla). Anahtar, firma adınıza bağlanır ve çevrimdışı doğrulanır.

## Teknoloji

Tek dosya statik web uygulaması: HTML + CSS + vanilla JavaScript. Bağımlılık yok, build yok, sunucu yok. GitHub Pages üzerinde barınır. Masaüstü sürümü Electron kabuğu içinde aynı dosyayı çalıştırır; veriyi yerel dosyaya yazar.

## Anahtar kelimeler

konsinye takibi, emanet mal takibi, emanet ürün takibi, konsinye stok programı, bayi mutabakat, yaşlanan stok, teşhir ürünü takibi, fason takibi, konsinye excel alternatifi, B2B stok takip, ürün kimde

## Lisans

[MIT](LICENSE) — özgürce kullanın, değiştirin, dağıtın; ticari kullanım serbesttir.
# 💝 Hayırsever - Bağış Platformu

Modern ve kullanıcı dostu bir bağış sitesi. Bu platform, hayırseverlerin ihtiyaç sahiplerine kolayca ulaşmasını sağlar.

## 🌟 Özellikler

### Ana Özellikler
- **Responsive Tasarım**: Tüm cihazlarda mükemmel görünüm (mobil, tablet, masaüstü)
- **Modern UI/UX**: Kullanıcı dostu arayüz ve akıcı animasyonlar
- **Bağış Formu**: Esnek bağış miktarı seçenekleri
- **Tek Seferlik veya Aylık Bağış**: Kullanıcılar istedikleri bağış türünü seçebilir
- **Anonim Bağış**: Gizlilik korumalı bağış seçeneği
- **Başarı Bildirimleri**: Bağış sonrası kullanıcı dostu onay ekranı
- **İstatistikler**: Canlı bağış istatistikleri ve proje takibi

### Teknik Özellikler
- Saf HTML5, CSS3 ve JavaScript (framework'süz)
- LocalStorage ile bağış verisi saklama (demo amaçlı)
- Smooth scroll navigasyon
- Intersection Observer API ile animasyonlar
- Form validasyonu ve hata yönetimi
- Telefon numarası formatlaması (Türk formatı)
- Responsive grid layout

## 📁 Dosya Yapısı

```
ba-/
│
├── index.html          # Ana HTML dosyası
├── styles.css          # Stil dosyası
├── script.js           # JavaScript işlevselliği
└── README.md           # Dokümantasyon
```

## 🚀 Kurulum

### Yerel Ortamda Çalıştırma

1. Projeyi klonlayın veya indirin:
```bash
git clone <repository-url>
cd ba-
```

2. HTML dosyasını tarayıcıda açın:
   - `index.html` dosyasına çift tıklayın
   - Veya bir web sunucusu kullanın:

```bash
# Python ile basit sunucu
python -m http.server 8000

# Node.js ile (http-server gerekli)
npx http-server

# PHP ile
php -S localhost:8000
```

3. Tarayıcınızda açın:
```
http://localhost:8000
```

## 💻 Kullanım

### Bağış Yapma
1. Ana sayfada "Hemen Bağış Yap" butonuna tıklayın
2. Hazır tutarlardan birini seçin veya özel miktar girin
3. Bağış türünü seçin (Tek Seferlik / Aylık)
4. Kişisel bilgilerinizi girin
5. İsteğe bağlı mesaj ekleyin
6. Kullanım koşullarını kabul edin
7. "Bağış Yap" butonuna tıklayın

### Form Özellikleri
- **Tutar Seçimi**: 50₺, 100₺, 250₺, 500₺, 1000₺ veya özel miktar
- **Bağış Türü**: Tek seferlik veya aylık abonelik
- **Anonim Bağış**: İsminizin gizli kalmasını sağlar
- **Telefon Formatı**: Otomatik Türk telefon formatına dönüştürülür

## 🎨 Tasarım

### Renk Paleti
- **Birincil Renk**: #4CAF50 (Yeşil) - Güven ve büyüme
- **İkincil Renk**: #2196F3 (Mavi) - Güvenilirlik
- **Vurgu Rengi**: #FF9800 (Turuncu) - Enerji ve coşku

### Bölümler
1. **Hero Section**: Çarpıcı başlık ve çağrı-aksiyon butonu
2. **Hakkımızda**: Misyon, vizyon ve değerler
3. **İstatistikler**: Canlı bağış istatistikleri
4. **Bağış Formu**: Ana bağış işlevi
5. **Projeler**: Aktif kampanyalar ve ilerleme çubukları
6. **İletişim**: İletişim bilgileri

## 🔒 Güvenlik

### Mevcut Güvenlik Özellikleri
- Form validasyonu
- E-posta format kontrolü
- Telefon numarası validasyonu
- XSS koruması (sanitization)

### Üretim Ortamı İçin Öneriler
- SSL/TLS sertifikası kullanın (HTTPS)
- Backend API entegrasyonu
- Güvenli ödeme gateway'i entegrasyonu (iyzico, PayTR, Stripe vb.)
- CSRF token koruması
- Rate limiting
- Güvenli veri tabanı bağlantısı
- Kullanıcı kimlik doğrulama sistemi

## 📱 Responsive Tasarım

Site aşağıdaki ekran boyutlarına optimize edilmiştir:
- **Desktop**: 1200px ve üzeri
- **Tablet**: 768px - 1199px
- **Mobil**: 767px ve altı

## 🛠️ Özelleştirme

### Renkleri Değiştirme
`styles.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --primary-color: #4CAF50;
    --secondary-color: #2196F3;
    --accent-color: #FF9800;
}
```

### İçerik Güncelleme
`index.html` dosyasındaki metinleri ihtiyacınıza göre değiştirin.

### İstatistik Değerleri
HTML'deki `.stat-item` bölümlerini güncelleyin.

## 🔧 Gelecek Geliştirmeler

- [ ] Backend API entegrasyonu
- [ ] Gerçek ödeme sistemi (iyzico, PayTR)
- [ ] Kullanıcı hesap sistemi
- [ ] Bağış geçmişi sayfası
- [ ] E-posta bildirim sistemi
- [ ] Admin paneli
- [ ] Çoklu dil desteği
- [ ] Dark mode
- [ ] Sosyal medya paylaşım butonları
- [ ] Blog/Haberler bölümü
- [ ] Vergi makbuzu oluşturma

## 📊 Demo Verileri

Bağışlar tarayıcınızın localStorage'ında saklanır. Bağış istatistiklerini görmek için:

1. Tarayıcı konsolunu açın (F12)
2. Şu komutu yazın: `getDonationStats()`

## 🤝 Katkıda Bulunma

1. Bu repoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeniOzellik`)
5. Pull Request oluşturun

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📧 İletişim

Sorularınız için:
- E-posta: iletisim@hayirsever.org
- Web: https://hayirsever.org

## 🙏 Teşekkürler

Bu platformu kullanarak ihtiyaç sahiplerine yardım ettiğiniz için teşekkür ederiz!

---

**Not**: Bu bir demo projedir. Gerçek üretim ortamında kullanmadan önce güvenlik ve ödeme sistemi entegrasyonları yapılmalıdır.

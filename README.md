# Şafak Pro — Tanıtım Web Sitesi

Askerde şafak sayma geleneğini tanıtan mobil uygulamalar için çok sayfalı, responsive tanıtım sitesi.

## Sayfalar

| Dosya | Açıklama |
|-------|----------|
| `index.html` | Ana sayfa |
| `uygulamalar.html` | Tüm uygulamalar + mağaza rozetleri |
| `hakkimizda.html` | Hikaye, misyon, ekip, zaman çizelgesi |
| `uygulama-safak-sayaci.html` | Şafak Sayacı Pro detay |
| `uygulama-safak-takvim.html` | Şafak Takvim detay |
| `uygulama-safak-arsiv.html` | Şafak Arşiv detay |
| `uygulama-safak-widget.html` | Şafak Widget detay |
| `iletisim.html` | İletişim formu |
| `sss.html` | Sık sorulan sorular |
| `gizlilik.html` | Gizlilik politikası |
| `kullanim-kosullari.html` | Kullanım koşulları |

## Çalıştırma

`index.html` dosyasını tarayıcıda açın veya yerel sunucu:

```bash
npx serve .
```

## Özelleştirme

- **Mağaza linkleri:** `uygulamalar.html` ve uygulama detay sayfalarındaki `href="#"` değerlerini gerçek App Store / Google Play URL'leriyle değiştirin.
- **E-posta:** `iletisim.html` ve yasal sayfalardaki `destek@safakpro.com` adresini güncelleyin.
- **Logo:** `assets/img/logo.svg` dosyasını düzenleyin.

## Teknoloji

Saf HTML, CSS ve JavaScript — framework yok, hızlı yükleme, kolay barındırma (GitHub Pages, Netlify, Vercel vb.).

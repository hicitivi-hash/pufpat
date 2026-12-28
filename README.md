# PufPat uygulama projesi

Oyunun iPhone ve Android uygulaması. Oyun `www/` klasöründe, telefon kabuğu `ios/` ve `android/` klasörlerinde.

| Dosya | Ne işe yarar |
| --- | --- |
| `www/index.html` | Oyunun kendisi, internetsiz çalışır |
| `src/kabuk.js` | Titreşim, kayıt yedeği, paylaşma, geri tuşu |
| `codemagic.yaml` | Bulutta derleme tarifi |
| `capacitor.config.json` | Uygulama kimliği ve adı |

- Uygulama kimliği: `com.pufpat.app`. Mağazaya ilk yüklemeden sonra değiştirilemez.
- En düşük sürüm: iOS 16, Android 8.
- İmza anahtarları ve şifreler bu klasöre konmaz, Codemagic'te saklanır.

Öbür TEOGAMES oyunları (FishPat, BallPat, BandBall, BallShot) `oyunlar/` klasöründe, [açıklaması](oyunlar/README.md) orada.

## Bulutta derleme

Her değişiklikte GitHub iki uygulamayı da derler (`.github/workflows/derle.yml`). Sonuçlar deponun **Actions** sayfasındadır:

- `PufPat-android-deneme`: Android telefona kurulabilen deneme dosyası
- `iphone-kontrol`: sanal iPhone'dan ekran görüntüleri

`codemagic.yaml` yedek yoldur, depo gizliye çevrilirse kullanılabilir.

## Bilgisayarda

Node 24 gerekir. `npm ci`, sonra `npx cap sync`. iPhone derlemesi Xcode 27, Android derlemesi Android Studio ister.

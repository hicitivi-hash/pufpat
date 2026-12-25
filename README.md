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

## Bulutta derleme (Codemagic)

1. Bu klasörü özel (private) bir GitHub deposuna koy.
2. codemagic.io'ya GitHub ile gir, depoyu ekle.
3. Önce `android-deneme` ve `ios-kontrol` işlerini çalıştır. İkisi de mağaza hesabı istemez.
4. Apple üyeliği açılınca Codemagic'e App Store Connect anahtarını **PufPat Apple anahtarı** adıyla ekle, `ios-testflight` işini çalıştır.
5. Google Play için Codemagic'te **pufpat_anahtar** adıyla imza anahtarı üret, `android-play` işini çalıştır. Anahtarın yedeğini sakla.

## Bilgisayarda

Node 24 gerekir. `npm ci`, sonra `npx cap sync`. iPhone derlemesi Xcode 27, Android derlemesi Android Studio ister.

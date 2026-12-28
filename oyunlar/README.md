# TEOGAMES oyunları

PufPat deponun kökünde durur. Öbür dört oyun burada, hepsi PufPat'in telefon kabuğunu (`android/`, `ios/`) kullanır.

| Oyun | Klasör | Uygulama kimliği |
| --- | --- | --- |
| FishPat | `fishpat/` | `com.teogames.fishpat` |
| BallPat | `ballpat/` | `com.teogames.ballpat` |
| BandBall | `bandball/` | `com.teogames.bandball` |
| BallShot | `ballshot/` | `com.teogames.ballshot` |

Kimlikler mağazaya ilk yüklemeden sonra değiştirilemez.

Her oyunun klasöründe:

- `www/index.html`: oyunun kendisi, internetsiz çalışır
- `ikon/`: uygulama simgeleri
- `oyun.json`: ad, kimlik, sürüm

## Derleme

Bir oyun değişince GitHub dördünü de derler (`.github/workflows/oyunlar.yml`). Sonuçlar **Actions** sayfasında:

- `<oyun>-android-deneme`: Android telefona kurulabilen deneme dosyası
- `<oyun>-iphone-kontrol`: sanal iPhone'dan ekran görüntüleri

Bilgisayarda: `node oyunlar/kur.mjs fishpat`, sonra `yapi/fishpat` içinde `npm ci`, `npm run kabuk`, `npx cap sync`.

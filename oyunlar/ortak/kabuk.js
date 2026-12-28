/* Oyun ile telefon arasındaki köprü: titreşim, kalıcı kayıt, paylaşma, geri tuşu ve açılış ekranı.
   PufPat'in src/kabuk.js dosyasının aynısı, yalnız kayıt adı oyundan gelir (window.KAYIT) */
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';

const ios = Capacitor.getPlatform() === 'ios', KEY = window.KAYIT, yut = () => {};
let bekleyen = [];

window.KABUK = {
  ios,
  /* desen: [titre, sus, titre, ...] milisaniye. Android aynen çalar; iPhone'da her vuruş uzunluğuna göre hafif, orta ya da sert olur */
  titre(d) {
    if (!ios) { try { navigator.vibrate(d); } catch (e) {} return; }
    bekleyen.forEach(clearTimeout); bekleyen = [];
    let t = 0;
    d.forEach((ms, i) => {
      if (i % 2 === 0 && ms > 0) {
        const vur = () => ms >= 90 ? Haptics.vibrate({ duration: ms }).catch(yut)
          : Haptics.impact({ style: ms > 28 ? ImpactStyle.Heavy : ms > 13 ? ImpactStyle.Medium : ImpactStyle.Light }).catch(yut);
        if (t === 0) vur(); else bekleyen.push(setTimeout(vur, t));
      }
      t += ms;
    });
  },
  sus() { bekleyen.forEach(clearTimeout); bekleyen = []; if (!ios) try { navigator.vibrate(0); } catch (e) {} },
  /* telefon yer açmak için web kaydını silerse ilerleme kaybolmasın diye ikinci kopya */
  sakla(v) { Preferences.set({ key: KEY, value: v }).catch(yut); },
  paylas(text) { Share.share({ text }).catch(yut); },
  hazir() { SplashScreen.hide({ fadeOutDuration: 250 }).catch(yut); }
};

App.addListener('backButton', () => { if (!window.appBack || !window.appBack()) App.minimizeApp().catch(yut); }).catch(yut);

let var_ = null; try { var_ = localStorage.getItem(KEY); } catch (e) {}
if (!var_) Preferences.get({ key: KEY }).then(({ value }) => {
  if (value) { localStorage.setItem(KEY, value); location.reload(); }
}).catch(yut);

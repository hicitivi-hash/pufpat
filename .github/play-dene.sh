# Yayın paketini sanal telefonda açar, oynar, ekran görüntüsü alır, çökme var mı bakar
set -x
# sanal telefon kilitlenirse deneme de kilitlenmesin
adb() { timeout ${SURE:-45} "$(command -v -p adb || type -P adb)" "$@"; }
K=$(node -p "require('$KOK/capacitor.config.json').appId"); S=sonuc
SURE=180 adb install -r universal.apk || exit 1
# Android'in bir kez gösterdiği tam ekran bilgisi denemeyi kapatmasın
adb shell settings put secure immersive_mode_confirmations confirmed
# sanal telefon yavaş, kendi uygulamalarının uyarıları öne çıkmasın
adb shell settings put global hide_error_dialogs 1
sleep 30
# sanal telefonda ekran kartı yok, oyunlar küçük ekranda denenir
adb shell wm size 540x1200; adb shell wm density 210; sleep 8
adb logcat -c
adb shell am start -W -n $K/$K.MainActivity | tee $S/acilis.txt
cek() { adb exec-out screencap -p > $S/$1.png; }
W=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr -d '\r'); X=${W%x*}; Y=${W#*x}
dokun() { adb shell input tap $((X*$1/100)) $((Y*$2/100)); }
sleep 3; cek 1-logo; sleep 10; cek 2-ana
if [ "$OYUN" = pufpat ]; then
  dokun 50 80; sleep 4; cek 3-oyna
  dokun 50 62; sleep 1; dokun 50 70; sleep 6; cek 4-seviye
  for t in 1 2 3 4 5 6; do for i in 1 2 3 4 5 6 7 8; do dokun $((10+i*10)) $((35+t*5)); done; done
else
  # 3B oyunlar sanal telefonda çok yavaş çizilir, beklemeler uzun
  sleep 30; cek 2-ana; dokun 50 80; sleep 25; cek 3-oyna
  dokun 50 60; sleep 3; dokun 50 70; sleep 20; cek 4-seviye
  for t in 1 2 3; do adb shell input swipe $((X/2)) $((Y*78/100)) $((X/2)) $((Y*90/100)) 900; sleep 4; dokun 35 45; sleep 3; dokun 60 40; sleep 3; done
fi
sleep 1; cek 5-oyun
adb shell input keyevent 4; sleep 2; cek 6-geri
adb shell input keyevent 4; sleep 2; cek 7-geri2
adb shell input keyevent 3; sleep 2; adb shell am start -W -n $K/$K.MainActivity; sleep 3; cek 8-donus
adb shell dumpsys meminfo $K | grep -E "TOTAL PSS|TOTAL:" > $S/bellek.txt
adb shell dumpsys package $K | grep -E "versionCode|versionName|targetSdk|permission\." > $S/kurulu.txt
adb shell pidof $K > $S/calisiyor.txt || echo KAPANDI > $S/calisiyor.txt
SURE=90 adb logcat -d | grep -E "FATAL|AndroidRuntime|Capacitor|chromium: |Capacitor/Console|$K" | tail -200 > $S/kayit.txt
exit 0

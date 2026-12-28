# Yayın paketini sanal telefonda açar, oynar, ekran görüntüsü alır, çökme var mı bakar
set -x
K=com.pufpat.app; S=sonuc
adb install -r universal.apk || exit 1
adb logcat -c
adb shell am start -W -n $K/.MainActivity | tee $S/acilis.txt
cek() { adb exec-out screencap -p > $S/$1.png; }
sleep 3; cek 1-logo; sleep 9; cek 2-ana
W=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr -d '\r'); X=${W%x*}; Y=${W#*x}
dokun() { adb shell input tap $((X*$1/100)) $((Y*$2/100)); }
adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml > $S/ekran.xml || true
dokun 50 ${OYNA:-72}; sleep 4; cek 3-oyna
dokun 50 ${BASLA:-70}; sleep 6; cek 4-seviye
for i in 1 2 3 4 5 6 7 8; do dokun $((20+i*8)) 45; dokun $((90-i*8)) 60; done
sleep 1; cek 5-oyun
adb shell input keyevent 4; sleep 2; cek 6-geri
adb shell dumpsys package $K | grep -E "versionCode|versionName|targetSdk|permission\." > $S/kurulu.txt
adb shell pidof $K > $S/calisiyor.txt || echo KAPANDI > $S/calisiyor.txt
adb logcat -d | grep -E "FATAL|AndroidRuntime|Capacitor|chromium|$K" | tail -200 > $S/kayit.txt
exit 0

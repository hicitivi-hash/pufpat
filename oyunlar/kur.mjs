// Bir oyunu PufPat'in telefon kabuğuna yerleştirir: node oyunlar/kur.mjs fishpat
// Sonuç yapi/<oyun> klasöründedir; orada npm ci ve npx cap sync çalıştırılır.
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const g = process.argv[2], burasi = dirname(fileURLToPath(import.meta.url)), kok = join(burasi, '..'), kaynak = join(burasi, g || '-');
if (!g || !existsSync(join(kaynak, 'oyun.json'))) { console.error('Kullanım: node oyunlar/kur.mjs fishpat|ballpat|bandball|ballshot'); process.exit(1); }
const o = JSON.parse(readFileSync(join(kaynak, 'oyun.json'), 'utf8')), hedef = join(kok, 'yapi', g), yol = (...p) => join(hedef, ...p);

rmSync(hedef, { recursive: true, force: true });
mkdirSync(hedef, { recursive: true });
const temiz = p => !/[\\/](node_modules|build|\.gradle)$/.test(p);
for (const d of ['android', 'ios']) cpSync(join(kok, d), yol(d), { recursive: true, filter: temiz });
for (const f of ['package.json', 'package-lock.json']) cpSync(join(kok, f), yol(f));
cpSync(join(kaynak, 'www'), yol('www'), { recursive: true });
cpSync(join(burasi, 'ortak', 'kabuk.js'), yol('src', 'kabuk.js'));
cpSync(join(kaynak, 'ikon', 'android'), yol('android/app/src/main/res'), { recursive: true });
cpSync(join(kaynak, 'ikon', 'ikon-1024.png'), yol('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'));

const ayar = JSON.parse(readFileSync(join(kok, 'capacitor.config.json'), 'utf8'));
writeFileSync(yol('capacitor.config.json'), JSON.stringify({ ...ayar, appId: o.kimlik, appName: o.ad, backgroundColor: o.renk }, null, 2));

// PufPat'in kimliği ve adı bu oyununkiyle değişir; değişecek yer bulunamazsa derleme durur
const degis = (f, ...ciftler) => {
  let s = readFileSync(yol(f), 'utf8');
  for (const [a, b] of ciftler) { if (!s.includes(a)) throw new Error(`${f} içinde "${a}" yok`); s = s.replaceAll(a, b); }
  writeFileSync(yol(f), s);
};
const kimlik = ['com.pufpat.app', o.kimlik], ad = ['PufPat', o.ad], java = 'android/app/src/main/java/';
degis('android/app/build.gradle', kimlik, ['"1.0.0"', `"${o.surum}"`]);
degis('android/app/src/main/res/values/strings.xml', kimlik, ad);
degis('android/app/src/main/res/values/colors.xml', ['#2b2a63', o.renk]);
degis('ios/App/App.xcodeproj/project.pbxproj', kimlik, ['MARKETING_VERSION = 1.0.0', `MARKETING_VERSION = ${o.surum}`]);
degis('ios/App/App/Info.plist', ad);
degis(java + 'com/pufpat/app/MainActivity.java', kimlik);
mkdirSync(yol(java, dirname(o.kimlik.replaceAll('.', '/'))), { recursive: true });
renameSync(yol(java, 'com/pufpat/app'), yol(java, o.kimlik.replaceAll('.', '/')));
rmSync(yol(java, 'com/pufpat'), { recursive: true });
console.log(`${o.ad} hazır: yapi/${g} (${o.kimlik} ${o.surum})`);

#!/bin/bash
# Perlu (Ubuntu/Debian): apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 default-jdk-headless
# Guna: ./bina.sh   -> ../Mimbar.apk
set -e
cd "$(dirname "$0")"
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf keluar && mkdir -p keluar/gen keluar/kelas keluar/assets/www
cp -r ../web/. keluar/assets/www/ && rm -f keluar/assets/www/sw.js
aapt package -f -M AndroidManifest.xml -S res -A keluar/assets -I "$JAR" -J keluar/gen -F keluar/a.apk -0 woff2
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d keluar/kelas $(find src keluar/gen -name '*.java') 2>&1 | grep -v -E 'warning|Picked up|^Note' || true
dalvik-exchange --dex --min-sdk-version=24 --output=keluar/classes.dex keluar/kelas
(cd keluar && aapt add a.apk classes.dex >/dev/null)
zipalign -f -p 4 keluar/a.apk keluar/b.apk
apksigner sign --ks ../kunci/mimbar.jks --ks-key-alias mimbar --ks-pass file:../kunci/kata-laluan.txt --out ../Mimbar.apk keluar/b.apk
rm -f ../Mimbar.apk.idsig

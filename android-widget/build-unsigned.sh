#!/usr/bin/env bash
# Compile only: no signing keys, signing, install, upload or release.
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_JAR:?Point ANDROID_JAR to official SDK platforms/android-35/android.jar}"
: "${BUILD_TOOLS:?Point BUILD_TOOLS to official Android SDK build-tools/35.0.0}"
out=${OUT_DIR:-build}
mkdir -p "$out/gen" "$out/classes" "$out/dex" "$out/test-classes"
# The official SDK jar supplies Android APIs. For Java lambda bootstrap types, use
# host JDK Java classes and remove duplicate host packages from the compilation
# classpath. D8 subsequently checks/targets the full official Android platform jar.
python3 - "$ANDROID_JAR" "$out/android-framework.jar" <<'PY'
import sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as a,zipfile.ZipFile(sys.argv[2],'w',zipfile.ZIP_DEFLATED) as b:
 for item in a.infolist():
  if item.filename.startswith(('android/','dalvik/','org/json/','org/apache/http/','org/xmlpull/','com/android/')) and item.filename.endswith('.class'):
   b.writestr(item,a.read(item.filename))
PY
if [[ -n "${ECJ_JAR:-}" ]]; then compiler=(java -jar "$ECJ_JAR" -11 -proc:none -encoding UTF-8); else compiler=(javac --release 11 -encoding UTF-8); fi
"${compiler[@]}" -d "$out/test-classes" src/main/java/com/dispatches/rewindwidget/WidgetPages.java tests/WidgetPagesTest.java
java -ea -cp "$out/test-classes" com.dispatches.rewindwidget.WidgetPagesTest
# Per-owner private configuration is generated only into ignored build output.
# A generic build contains no default destination.
mkdir -p "$out/private-res"
cp -R src/main/res/. "$out/private-res/"
python3 - "$out/private-res/values/default_hub.xml" <<'PY_CONFIG'
import os,sys,urllib.parse,xml.etree.ElementTree as ET
raw=os.getenv("PRIVATE_HUB_URL","").strip()
if raw:
 u=urllib.parse.urlsplit(raw)
 assert u.scheme=="https" and u.hostname and not u.username and not u.password and not u.query and not u.fragment and u.path=="/reminders","Private hub must be HTTPS /reminders URL with no credentials or parameters"
root=ET.Element("resources");field=ET.SubElement(root,"string",{"name":"default_hub_url","translatable":"false"});field.text=raw
ET.ElementTree(root).write(sys.argv[1],encoding="unicode")
PY_CONFIG
"$BUILD_TOOLS/aapt2" compile --dir "$out/private-res" -o "$out/resources.zip"
"$BUILD_TOOLS/aapt2" link -o "$out/resource.apk" -I "$ANDROID_JAR" --manifest src/main/AndroidManifest.xml --java "$out/gen" "$out/resources.zip"
mapfile -t sources < <(find src/main/java "$out/gen" -name '*.java' -print)
"${compiler[@]}" -classpath "$out/android-framework.jar" -d "$out/classes" "${sources[@]}"
(cd "$out/classes" && zip -qr ../classes.jar .)
"$BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 26 --output "$out/dex" "$out/classes.jar"
cp "$out/resource.apk" "$out/Dispatches-Rewind-unsigned.apk"
(cd "$out/dex" && zip -q ../Dispatches-Rewind-unsigned.apk classes.dex)
"$BUILD_TOOLS/aapt2" dump badging "$out/Dispatches-Rewind-unsigned.apk" | sed -n '1,8p'
if "$BUILD_TOOLS/apksigner" verify "$out/Dispatches-Rewind-unsigned.apk"; then echo "Unexpectedly signed"; exit 1; fi
echo "Unsigned compile only. Do not install without a deliberate local signing step."

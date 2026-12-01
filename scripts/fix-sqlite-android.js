// react-native-sqlite-storage 6.0.1, yeni Android Gradle surumleriyle derlenmiyor
// (kapatilmis jcenter deposu, eksik namespace). npm install sonrasi otomatik duzeltir.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'node_modules', 'react-native-sqlite-storage', 'platforms', 'android');
if (!fs.existsSync(dir)) process.exit(0);

fs.writeFileSync(path.join(dir, 'build.gradle'), `apply plugin: 'com.android.library'

def safeExtGet(prop, fallback) {
    rootProject.ext.has(prop) ? rootProject.ext.get(prop) : fallback
}

android {
    namespace "org.pgsqlite"
    compileSdkVersion safeExtGet('compileSdkVersion', 36)
    defaultConfig {
        minSdkVersion safeExtGet('minSdkVersion', 24)
        targetSdkVersion safeExtGet('targetSdkVersion', 36)
    }
    lintOptions {
        abortOnError false
    }
}

repositories {
    mavenCentral()
    google()
}

dependencies {
    implementation 'com.facebook.react:react-android'
}
`);

fs.writeFileSync(
  path.join(dir, 'src', 'main', 'AndroidManifest.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<manifest xmlns:android="http://schemas.android.com/apk/res/android">\n</manifest>\n',
);
console.log('react-native-sqlite-storage Android yamasi uygulandi');

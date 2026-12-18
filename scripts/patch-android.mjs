// Ajustes al proyecto Android que genera Capacitor (carpeta android/).
// Se ejecuta en CI después de crear la plataforma. Es idempotente: se puede correr varias veces.
import fs from 'node:fs';
import path from 'node:path';

const res = 'android/app/src/main/res';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

// 1) Permiso de cámara (el escáner usa getUserMedia dentro del WebView).
//    uses-feature required=false → la app también se instala en equipos sin cámara trasera.
let m = fs.readFileSync(manifestPath, 'utf8');
if (!m.includes('android.permission.CAMERA')) {
  m = m.replace('<uses-permission android:name="android.permission.INTERNET" />',
    '<uses-permission android:name="android.permission.INTERNET" />\n' +
    '    <uses-permission android:name="android.permission.CAMERA" />\n' +
    '    <uses-feature android:name="android.hardware.camera" android:required="false" />');
  if (!m.includes('android.permission.CAMERA')) throw new Error('No pude agregar el permiso de cámara al manifest');
  fs.writeFileSync(manifestPath, m);
  console.log('✓ Permiso CAMERA agregado');
}

// 2) Íconos propios: reemplaza los PNG y quita el ícono adaptativo por defecto de Capacitor.
fs.rmSync(path.join(res, 'mipmap-anydpi-v26'), { recursive: true, force: true });
for (const dir of fs.readdirSync('resources/android')) {
  const dest = path.join(res, dir);
  fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(path.join('resources/android', dir)))
    fs.copyFileSync(path.join('resources/android', dir, f), path.join(dest, f));
}
console.log('✓ Íconos copiados');

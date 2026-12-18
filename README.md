# PedidoScan

Toma de pedidos con código de barras para kioscos y almacenes. Escaneás el producto, cargás la cantidad (por unidad o por pack) y mandás el pedido al proveedor en **PDF, Excel o texto** (WhatsApp, mail, lo que tengas en el celu).

## Cómo obtener el APK (gratis, sin instalar nada en tu PC)

1. Creá un repositorio **nuevo** en GitHub (puede ser privado), por ejemplo `pedidoscan`.
2. Subí todo el contenido de esta carpeta (en GitHub: *Add file → Upload files*, arrastrás todo, incluida la carpeta `.github`, y das *Commit*).
   - Si la carpeta `.github` no se sube al arrastrar, creá el archivo a mano: *Add file → Create new file*, nombre `.github/workflows/build-apk.yml`, y pegá el contenido.
3. Andá a la pestaña **Actions**. El build *Build APK* arranca solo (tarda unos 5–8 minutos).
4. Cuando termina en verde, entrá a **Releases → PedidoScan – último build** y descargá `PedidoScan.apk` desde el celu.
5. Instalalo. Android te va a pedir permiso para "instalar apps de origen desconocido" — es normal en apps que no vienen del Play Store.

Cada vez que cambies algo y lo subas, se genera un APK nuevo en el mismo link.

### Bonus: versión web instalable (opcional)

En el repo: **Settings → Pages → Source: GitHub Actions**. Desde el próximo push, la app queda online en `https://<tu-usuario>.github.io/<repo>/`. La abrís en Chrome del celu → menú ⋮ → **Instalar app**. Sirve para probar cambios rápido o para usarla en otro equipo sin instalar el APK.

## Cómo se usa

| Pantalla | Qué hace |
|---|---|
| **Escanear** | Cámara con lectura continua, linterna, y campo para lectores Bluetooth/USB o búsqueda por nombre. |
| **Pedido** | Proveedor, notas, lista con cantidades. Botones **PDF / Excel / Texto** para enviar. |
| **Productos** | Tu catálogo: buscar, editar, alta manual (también productos sin código). |
| **Ajustes** | Nombre del comercio, importar lista Excel/CSV, planilla modelo, respaldo. |

**Producto nuevo:** si el código no está en tu catálogo, la app lo busca en [Open Food Facts](https://ar.openfoodfacts.org) (base colaborativa gratuita) y te precarga la descripción. Si no aparece, lo cargás una sola vez y queda guardado.

**Importar tu lista:** cualquier Excel o CSV con columnas tipo *Código / EAN*, *Descripción*, *Marca*, *Unidades por pack*, *Rubro*. Los nombres de columna no tienen que ser exactos.

## Estructura técnica

```
www/                      App web (HTML + JS sin framework)
  index.html              Toda la lógica de la app
  vendor/                 ZXing (escáner), jsPDF + AutoTable (PDF), SheetJS (Excel)
  manifest.webmanifest    Para instalarla como PWA si la publicás en la web
  sw.js                   Funcionamiento offline (modo web)
capacitor.config.json     Empaquetado Android con Capacitor 9
scripts/patch-android.mjs Agrega permiso de cámara e íconos al proyecto Android
resources/                Íconos
.github/workflows/        Compilación automática del APK
```

- **Escáner:** usa `BarcodeDetector` nativo de Android (rápido) y cae a ZXing si no está disponible. Valida el dígito verificador EAN para descartar lecturas falsas.
- **Datos:** se guardan en el celular (localStorage del WebView). Usá *Ajustes → Exportar respaldo* de vez en cuando.
- **Compartir:** en el APK usa la hoja nativa de Android (plugins Filesystem + Share de Capacitor); en el navegador, Web Share API o descarga.

## Compilar localmente (opcional)

Requiere Node 24+, JDK 21 y Android Studio.

```bash
npm ci
npx cap add android
node scripts/patch-android.mjs
npx cap sync android
npx cap open android      # Build → Build APK(s)
```

## Pendientes / ideas

- APK firmado para publicar en Play Store (hoy es un build *debug*, ideal para uso propio).
- Precios y total en $ por pedido.
- Historial de pedidos por proveedor y "repetir último pedido".
- Sincronizar el catálogo con LocalCore.
- `xlsx` 0.18.5 de npm tiene vulnerabilidades conocidas al abrir archivos maliciosos; para producción, cambiar a la versión de `cdn.sheetjs.com` (0.20.3+).

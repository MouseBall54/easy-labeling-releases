<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <b>Español</b> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.pt-BR.md">Português</a>
</p>

<p align="center">
  <img src="images/main.png" alt="Ventana principal de Easy Labeling" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  <b>Herramienta de etiquetado de escritorio para Windows</b> que añade cajas de Detection y máscaras de Segmentation a imágenes como micrografías SEM/TEM.<br>
  Sin servidor: lee y escribe directamente la carpeta de imágenes de tu PC.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ Descargar la última versión</b></a>
</p>

---

## De un vistazo

| | |
|---|---|
| **Detection** | Dibujar y editar cajas YOLO, alinearlas, aplicar disposiciones, cambiar clases en bloque |
| **Refine** | Ajustar los bordes de las cajas a los bordes reales de la imagen (Edge), reclasificar por brillo (Reclass), centrar en el objeto (Recenter) |
| **Template matching** | Encontrar objetos similares a partir de una plantilla, colocar disposiciones y ejecutarlo en toda una carpeta |
| **Preprocess** | Filtros para SEM/TEM (Destripe, Flatten, Denoise, CLAHE, etc.) para una imagen Processed más clara |
| **Review** | Comprobación de duplicados, cajas diminutas, cajas fuera de la imagen y clases obligatorias, con estado de revisión por imagen |
| **Inference** | Inferencia con modelos YOLO ONNX (GPU primero, cambio automático a CPU) |
| **Segmentation** | Máscaras con Brush / Erase / Polygon / Superpixel / AI Select (EdgeSAM) |
| **Agentes de IA** | Agentes de IA como Claude Code controlan la aplicación abierta mediante MCP |

El procesamiento pesado (Refine, la imagen Processed, las comprobaciones de Review, la lectura de TIFF en escala de grises de 8 bits, Superpixel) se ejecuta en código nativo de Rust, así que la ventana sigue respondiendo incluso con miles de cajas en una imagen.

## Instalación

1. Descarga `EasyLabeling_<versión>_x64-setup.exe` desde [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) y ejecútalo.
2. Se instala para tu cuenta de usuario, sin necesidad de permisos de administrador.

- **Requisitos:** Windows 10 / 11 (64 bits)
- **Instalación sin conexión:** incluye la aplicación, un conjunto de datos de ejemplo y el instalador sin conexión de WebView2, por lo que se instala y funciona sin internet.
- **Actualizaciones automáticas:** al iniciar comprueba si hay una nueva versión y pregunta antes de instalarla. Vuelve a preguntar si hay cambios sin guardar y, sin internet, lo omite en silencio.

En el primer inicio, **Load Sample** abre un conjunto de datos de ejemplo (17 imágenes con cajas, máscaras, disposiciones y preajustes de plantilla) para probar todas las funciones de inmediato.

---

## Funciones

### Detection: etiquetado con cajas

<img src="images/detection.png" alt="Vista de Detection" width="100%">

- Dibuja cajas con `Draw` y muévelas o cambia su tamaño con `Edit` (cambia con `Ctrl+Q`). Las teclas `0`–`9` asignan la clase de las cajas seleccionadas.
- El **Annotation Inspector** de la derecha muestra el recuento por clase, selecciona una clase entera de una vez y acepta coordenadas y tamaños exactos.
- La pestaña **Transform** alinea, distribuye, mueve y redimensiona muchas cajas a la vez, y aplica disposiciones de cajas guardadas.
- Copiar/pegar, `Ctrl+Z` / `Ctrl+Y` para deshacer y rehacer, flechas para movimientos finos.
- Las pestañas de carpetas de etiquetas alternan entre varias carpetas, como las etiquetas originales y los resultados de inferencia.

### Refine: ajustar las cajas a los bordes reales

<img src="images/refine.png" alt="Espacio de trabajo de Refine" width="100%">

Las cajas dibujadas a mano de forma aproximada se ajustan a los bordes reales de la imagen.

- **Edge:** mueve cada lado de la caja al cambio de brillo más marcado. Evita las cajas vecinas y señala filas o columnas desalineadas.
- **Reclass:** cambia la clase según reglas de brillo dentro de la caja.
- **Recenter:** mantiene el tamaño y mueve la caja al centro del objeto.
- Ejecútalo sobre las cajas seleccionadas, todas las cajas, una clase o **toda una carpeta**, y revisa y aprueba en Review los resultados dudosos uno a uno.

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab** ajusta la configuración usando cajas reales como casos de prueba. Para cada lado muestra el rango de búsqueda, el perfil de brillo, la curva de cambio y por qué se eligió esa posición, para que puedas crear reglas y preajustes por clase mientras ves el resultado.

### Template matching y disposiciones

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

- Marca una región como plantilla y cada objeto similar se convierte en una caja (**Multiple Boxes**).
- O encuentra un objeto de referencia y coloca a su alrededor una disposición de cajas guardada en un solo paso (**Best Match + Layout**), útil para patrones repetidos.
- Previsualiza antes de aplicar, guárdalo como preajuste y **ejecútalo en toda una carpeta**.

### Preprocess: corrección de imágenes SEM/TEM

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

- Median, Destripe (eliminación de rayas), Flatten (aplanado del fondo), Denoise (conservando bordes), CLAHE, Auto levels, Contrast, Gamma.
- Los filtros conservan la posición de los bordes, así que Refine, template matching y AI Select sobre la imagen Processed dan las mismas coordenadas que sobre la original.
- `Q` alterna entre Original y Processed; la configuración se guarda como preajuste.

### Review: control de calidad de las etiquetas

<img src="images/review.png" alt="Vista de Review" width="100%">

- Al abrir una carpeta, todas las etiquetas se comprueban en segundo plano para encontrar cajas duplicadas, demasiado pequeñas, fuera de la imagen y clases obligatorias que faltan.
- Filtra la lista para ver solo las imágenes con problemas y recorre los hallazgos uno a uno.
- Marca cada imagen como `Reviewed` o `Needs review` para repartir la revisión entre varias personas.

### Segmentation: etiquetado con máscaras

<img src="images/segmentation.png" alt="Vista de Segmentation" width="100%">

| Herramienta | Qué hace |
|---|---|
| **Brush / Erase** | Pinta con la clase activa o borra |
| **Polygon** | Haz clic en los vértices; `Enter` rellena el interior |
| **Superpixel** | Pinta grupos de píxeles similares con un clic o arrastrando |
| **AI Select** | El modelo EdgeSAM crea la máscara del objeto pulsado; añade puntos o cajas para afinarla |
| **Edit** | Selecciona regiones para cambiar su clase o eliminarlas |

Las máscaras se guardan como PNG y JSON y también se exportan a YOLO-seg, COCO y LabelMe.

### Inference: modelos YOLO ONNX

- Carga un modelo `.onnx` de Detection y ejecútalo sobre la imagen actual o toda la carpeta. Usa primero la GPU (WebGPU) y cambia a la CPU automáticamente.
- Los resultados van a una carpeta de etiquetas aparte (`inference-<nombre del modelo>`), así que las etiquetas originales no cambian. Compáralos y corrígelos con las pestañas de carpetas de etiquetas.
- Admite los formatos de salida YOLOv5, YOLOv8+ y con NMS incluido (end-to-end).

### Agentes de IA (MCP)

El instalador incluye el servidor MCP `easy-labeling-mcp.exe`, para que agentes de IA como Claude Code, Claude Desktop, Codex y Cursor controlen la ventana abierta de la aplicación.

- La edición de cajas, Refine/Reclass y la revisión, template matching y disposiciones, la inferencia YOLO y la edición de máscaras (incluido AI Select) siguen el mismo camino que los botones de la aplicación.
- Cada acción del agente es un paso de deshacer, los cambios en toda una carpeta requieren tu aprobación y el botón `Stop` de abajo detiene al agente en cualquier momento.
- El botón **MCP** de la izquierda muestra el estado de la conexión y copia la configuración para cada aplicación de agente.

Configuración en Claude Code:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## Formatos de datos

Las etiquetas se guardan en formatos estándar dentro de la carpeta de imágenes, listas para tu proceso de entrenamiento.

| Qué | Dónde |
|---|---|
| Etiquetas de Detection | `<carpeta de imágenes>/label/<nombre de imagen>.txt` (YOLO) |
| Máscaras de Segmentation | `<carpeta de imágenes>/mask/<nombre de imagen>.png`, `.seg.json` |
| Archivos de clases | `.yaml` (un `id: name` por línea) |
| Estado de revisión y ajustes | `<carpeta de imágenes>/.easy-labeling/` |
| Preajustes y disposiciones | `Documentos\Easy Labeling\` (compartidos entre conjuntos de datos) |

Imágenes admitidas: JPG, PNG, GIF, TIFF (los TIFF en escala de grises de 8 bits se leen de forma nativa y rápida).

## Atajos más usados

| Tecla | Acción |
|---|---|
| `A` / `D` | Imagen anterior / siguiente |
| `Ctrl+S` | Guardar |
| `Ctrl+Z` / `Ctrl+Y` | Deshacer / Rehacer |
| `Ctrl+Q` | Draw ↔ Edit (Segmentation: herramienta de pintura ↔ Edit) |
| `Q` | Vista Original ↔ Processed |
| Rueda del ratón, `Alt`/`Ctrl+arrastrar` | Zoom, desplazamiento |
| `0`–`9` | Clase de las cajas seleccionadas (Segmentation: clase de pintura, `0` borra) |
| Flechas, `Shift+flechas` | Mover cajas 1 px, 10 px |
| `R` | Abrir/cerrar la pestaña Refine |
| `E` / `Shift+E` | Aplicar Refine a las cajas seleccionadas / a todas |
| `N` / `F` | Siguiente elemento a revisar / aprobar y pasar al siguiente |
| `Enter` / `Esc` | Aplicar / cancelar Polygon y AI Select |

## Privacidad

Las imágenes y etiquetas solo se leen y escriben en tu PC. No se envía nada al exterior; la conexión a internet solo se usa para buscar actualizaciones.

---

<p align="center">
  Este repositorio solo contiene los instaladores y la información de actualización.<br>
  Comunica errores e ideas en <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

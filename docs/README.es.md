<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md"><img src="../images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <a href="README.zh-TW.md"><img src="../images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <img src="../images/flags/es.png" height="14" alt=""> <b>Español</b> &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Ventana principal de Easy Labeling" width="100%">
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

<img src="../images/detection.png" alt="Vista de Detection" width="100%">

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Seleccionar todo, copiar, pegar |
| `Ctrl+B`, doble clic | Diálogo de cambio de clase |
| `0` … `9` | Clase de las cajas seleccionadas |
| `Delete` / `Backspace` | Eliminar |
| Flechas, Shift+flechas | Mover 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Alinear a la izquierda / derecha / arriba / abajo |
| `Alt+Shift+C` / `M` | Centrar por columna / por fila |
| `Alt+Shift+S` | Centrar columnas por grupo de filas |
| `Alt+Shift+H` / `V` | Distribuir en horizontal / vertical |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Seleccionar todo, copiar, pegar |
| `Ctrl+B`, doble clic | Diálogo de cambio de clase |
| `0` … `9` | Clase de las cajas seleccionadas |
| `Delete` / `Backspace` | Eliminar |
| Flechas, Shift+flechas | Mover 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Alinear a la izquierda / derecha / arriba / abajo |
| `Alt+Shift+C` / `M` | Centrar por columna / por fila |
| `Alt+Shift+S` | Centrar columnas por grupo de filas |
| `Alt+Shift+H` / `V` | Distribuir en horizontal / vertical |
<!-- /shortcuts -->


- Dibuja cajas con `Draw` y muévelas o cambia su tamaño con `Edit` (cambia con `Ctrl+Q`). Las teclas `0`–`9` asignan la clase de las cajas seleccionadas.
- El **Annotation Inspector** de la derecha muestra el recuento por clase, selecciona una clase entera de una vez y acepta coordenadas y tamaños exactos.
- La pestaña **Transform** alinea, distribuye, mueve y redimensiona muchas cajas a la vez, y aplica disposiciones de cajas guardadas.
- Copiar/pegar, `Ctrl+Z` / `Ctrl+Y` para deshacer y rehacer, flechas para movimientos finos.
- Las pestañas de carpetas de etiquetas alternan entre varias carpetas, como las etiquetas originales y los resultados de inferencia.

### Refine: ajustar las cajas a los bordes reales

<img src="../images/refine.png" alt="Espacio de trabajo de Refine" width="100%">

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `R` | Abrir / cerrar la pestaña Refine |
| `E` / `Shift+E` | Aplicar a Selected / All boxes (modo actual) |
| `N` / `Shift+N` | Elemento siguiente / anterior a revisar |
| `F` | Aprobar y pasar al siguiente |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `R` | Abrir / cerrar la pestaña Refine |
| `E` / `Shift+E` | Aplicar a Selected / All boxes (modo actual) |
| `N` / `Shift+N` | Elemento siguiente / anterior a revisar |
| `F` | Aprobar y pasar al siguiente |
<!-- /shortcuts -->


Las cajas dibujadas a mano de forma aproximada se ajustan a los bordes reales de la imagen.

- **Edge:** mueve cada lado de la caja al cambio de brillo más marcado. Evita las cajas vecinas y señala filas o columnas desalineadas.
- **Reclass:** cambia la clase según reglas de brillo dentro de la caja.
- **Recenter:** mantiene el tamaño y mueve la caja al centro del objeto.
- Ejecútalo sobre las cajas seleccionadas, todas las cajas, una clase o **toda una carpeta**, y revisa y aprueba en Review los resultados dudosos uno a uno.

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab** ajusta la configuración usando cajas reales como casos de prueba. Para cada lado muestra el rango de búsqueda, el perfil de brillo, la curva de cambio y por qué se eligió esa posición, para que puedas crear reglas y preajustes por clase mientras ves el resultado.

### Template matching y disposiciones

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Rueda del ratón, `Ctrl`+rueda del ratón | Desplazar, zoom en el puntero |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Rueda del ratón, `Ctrl`+rueda del ratón | Desplazar, zoom en el puntero |
<!-- /shortcuts -->


- Marca una región como plantilla y cada objeto similar se convierte en una caja (**Multiple Boxes**).
- O encuentra un objeto de referencia y coloca a su alrededor una disposición de cajas guardada en un solo paso (**Best Match + Layout**), útil para patrones repetidos.
- Previsualiza antes de aplicar, guárdalo como preajuste y **ejecútalo en toda una carpeta**.

### Preprocess: corrección de imágenes SEM/TEM

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Q` | Vista Original ↔ Processed |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `Q` | Vista Original ↔ Processed |
<!-- /shortcuts -->


- Median, Destripe (eliminación de rayas), Flatten (aplanado del fondo), Denoise (conservando bordes), CLAHE, Auto levels, Contrast, Gamma.
- Los filtros conservan la posición de los bordes, así que Refine, template matching y AI Select sobre la imagen Processed dan las mismas coordenadas que sobre la original.
- `Q` alterna entre Original y Processed; la configuración se guarda como preajuste.

### Review: control de calidad de las etiquetas

<img src="../images/review.png" alt="Vista de Review" width="100%">

- Al abrir una carpeta, todas las etiquetas se comprueban en segundo plano para encontrar cajas duplicadas, demasiado pequeñas, fuera de la imagen y clases obligatorias que faltan.
- Filtra la lista para ver solo las imágenes con problemas y recorre los hallazgos uno a uno.
- Marca cada imagen como `Reviewed` o `Needs review` para repartir la revisión entre varias personas.

### Segmentation: etiquetado con máscaras

<img src="../images/segmentation.png" alt="Vista de Segmentation" width="100%">

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `1` … `9`, `0` | Clase de pintura, Erase |
| `Numpad +` / `Numpad -` | Tamaño del pincel |
| `B` | Mostrar / ocultar los bordes de superpíxeles |
| `Enter` / `Esc` | Completar / cancelar Polygon; aplicar / descartar AI Select |
| `Ctrl+B`, doble clic (Edit) | Cambiar la clase de la región |
| `Delete` / `Backspace` (Edit) | Eliminar la región seleccionada |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Atajos**

| Tecla | Acción |
|---|---|
| `1` … `9`, `0` | Clase de pintura, Erase |
| `Numpad +` / `Numpad -` | Tamaño del pincel |
| `B` | Mostrar / ocultar los bordes de superpíxeles |
| `Enter` / `Esc` | Completar / cancelar Polygon; aplicar / descartar AI Select |
| `Ctrl+B`, doble clic (Edit) | Cambiar la clase de la región |
| `Delete` / `Backspace` (Edit) | Eliminar la región seleccionada |
<!-- /shortcuts -->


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

## Atajos de teclado

La mayoría de los atajos se desactivan mientras un campo de texto tiene el foco, para no interferir al escribir números.

| Ámbito | Tecla | Acción |
|---|---|---|
| General | `A` / `D` | Imagen anterior / siguiente |
| General | `Ctrl+S` | Guardar |
| General | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | Deshacer, rehacer |
| General | `Ctrl+Q` | Draw ↔ Edit (Segmentation: herramienta de pintura ↔ Edit) |
| General | `Q` | Vista Original ↔ Processed |
| General | `Ctrl+L`, `Shift+1`/`2`/`3` | Vista Label-only; fondo blanco / negro / gris |
| General | `Ctrl+H` | Ocultar / mostrar todas las clases (Segmentation: capa de máscara) |
| General | `Ctrl+1` … `Ctrl+9` | Cambiar a la n-ésima carpeta de etiquetas |
| General | `Esc` | Quitar la selección, cancelar la entrada en curso |
| General | Rueda del ratón, `Alt`/`Ctrl`+arrastrar | Zoom, desplazamiento |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Seleccionar todo, copiar, pegar |
| Detection | `Ctrl+B`, doble clic | Diálogo de cambio de clase |
| Detection | `0` … `9` | Clase de las cajas seleccionadas |
| Detection | `Delete` / `Backspace` | Eliminar |
| Detection | Flechas, Shift+flechas | Mover 1 px, 10 px |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | Alinear a la izquierda / derecha / arriba / abajo |
| Detection | `Alt+Shift+C` / `M` | Centrar por columna / por fila |
| Detection | `Alt+Shift+S` | Centrar columnas por grupo de filas |
| Detection | `Alt+Shift+H` / `V` | Distribuir en horizontal / vertical |
| Refine | `R` | Abrir / cerrar la pestaña Refine |
| Refine | `E` / `Shift+E` | Aplicar a Selected / All boxes (modo actual) |
| Refine | `N` / `Shift+N` | Elemento siguiente / anterior a revisar |
| Refine | `F` | Aprobar y pasar al siguiente |
| Segmentation | `1` … `9`, `0` | Clase de pintura, Erase |
| Segmentation | `Numpad +` / `Numpad -` | Tamaño del pincel |
| Segmentation | `B` | Mostrar / ocultar los bordes de superpíxeles |
| Segmentation | `Enter` / `Esc` | Completar / cancelar Polygon; aplicar / descartar AI Select |
| Segmentation | `Ctrl+B`, doble clic (Edit) | Cambiar la clase de la región |
| Segmentation | `Delete` / `Backspace` (Edit) | Eliminar la región seleccionada |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | Rueda del ratón, `Ctrl`+rueda del ratón | Desplazar, zoom en el puntero |

## Privacidad

Las imágenes y etiquetas solo se leen y escriben en tu PC. No se envía nada al exterior; la conexión a internet solo se usa para buscar actualizaciones.

---

<p align="center">
  Este repositorio solo contiene los instaladores y la información de actualización.<br>
  Comunica errores e ideas en <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

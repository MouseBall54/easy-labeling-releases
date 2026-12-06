<p align="center">
  <img src="images/flags/us.png" height="14" alt=""> <b>English</b> &nbsp;·&nbsp;
  <a href="docs/README.ko.md"><img src="images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="docs/README.ja.md"><img src="images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="docs/README.zh-CN.md"><img src="images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <a href="docs/README.zh-TW.md"><img src="images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <a href="docs/README.es.md"><img src="images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <a href="docs/README.fr.md"><img src="images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <a href="docs/README.de.md"><img src="images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="docs/README.pt-BR.md"><img src="images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="images/main.png" alt="Easy Labeling main window" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  A <b>Windows desktop labeling tool</b> for Detection boxes and Segmentation masks on images such as SEM/TEM micrographs.<br>
  No server: it reads and writes the image folder on your own PC.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ Download the latest version</b></a>
</p>

---

## At a glance

| | |
|---|---|
| **Detection** | Draw and edit YOLO boxes, align them, apply layouts, change classes in bulk |
| **Refine** | Snap box edges to real image boundaries (Edge), reclassify by brightness (Reclass), re-center on the object (Recenter) |
| **Template matching** | Find similar objects from one template, place layouts, run it over a whole folder |
| **Preprocess** | SEM/TEM filters (Destripe, Flatten, Denoise, CLAHE, ...) for a clearer Processed image |
| **Review** | Checks for duplicates, tiny boxes, out-of-bounds boxes and required classes, plus a review status per image |
| **Inference** | YOLO ONNX model inference (GPU first, automatic CPU fallback) |
| **Segmentation** | Mask work with Brush / Erase / Polygon / Superpixel / AI Select (EdgeSAM) |
| **AI agents** | AI agents such as Claude Code drive the open app through MCP |

Heavy image work (Refine, the Processed image, Review checks, 8-bit grayscale TIFF decoding, Superpixels) runs in native Rust code, so the window stays responsive even with thousands of boxes on an image.

## Install

1. Download `EasyLabeling_<version>_x64-setup.exe` from [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) and run it.
2. It installs for your user account, so no administrator rights are needed.

- **Requirements:** Windows 10 / 11 (64-bit)
- **Offline install:** the app, a sample dataset and the WebView2 offline installer are all included, so it installs and runs without internet.
- **Automatic updates:** on start it checks for a new version and asks before installing it. It asks once more if you have unsaved changes, and skips quietly without internet.

On first launch, **Load Sample** opens a sample dataset (17 images with boxes, masks, layouts and template presets) so you can try every feature right away.

---

## Features

### Detection: box labeling

<img src="images/detection.png" alt="Detection view" width="100%">

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Select all, copy, paste |
| `Ctrl+B`, double-click | Class change dialog |
| `0` … `9` | Class of the selected boxes |
| `Delete` / `Backspace` | Delete |
| Arrows, Shift+arrows | Move by 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Align left / right / top / bottom |
| `Alt+Shift+C` / `M` | Center by column / by row |
| `Alt+Shift+S` | Center columns per set of rows |
| `Alt+Shift+H` / `V` | Distribute horizontally / vertically |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Select all, copy, paste |
| `Ctrl+B`, double-click | Class change dialog |
| `0` … `9` | Class of the selected boxes |
| `Delete` / `Backspace` | Delete |
| Arrows, Shift+arrows | Move by 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Align left / right / top / bottom |
| `Alt+Shift+C` / `M` | Center by column / by row |
| `Alt+Shift+S` | Center columns per set of rows |
| `Alt+Shift+H` / `V` | Distribute horizontally / vertically |
<!-- /shortcuts -->


- Draw boxes with `Draw`, move or resize them with `Edit` (switch with `Ctrl+Q`). Number keys `0`–`9` set the class of the selected boxes.
- The **Annotation Inspector** on the right shows counts per class, selects a whole class at once, and takes exact coordinates and sizes.
- The **Transform** tab aligns, distributes, moves and resizes many boxes together, and applies saved box layouts.
- Copy/paste, `Ctrl+Z` / `Ctrl+Y` undo and redo, arrow keys for fine moves.
- Label folder tabs switch between several label folders, such as the original labels and inference results.

### Refine: snap boxes to real edges

<img src="images/refine.png" alt="Refine workspace" width="100%">

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `R` | Open / close the Refine tab |
| `E` / `Shift+E` | Apply to Selected / All boxes (current mode) |
| `N` / `Shift+N` | Next / previous item to review |
| `F` | Approve and go to the next |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `R` | Open / close the Refine tab |
| `E` / `Shift+E` | Apply to Selected / All boxes (current mode) |
| `N` / `Shift+N` | Next / previous item to review |
| `F` | Approve and go to the next |
<!-- /shortcuts -->


Roughly drawn boxes are fitted to the actual boundaries in the image.

- **Edge:** moves each side of a box to the strongest brightness change. It avoids neighbouring boxes and flags rows or columns that fall out of line.
- **Reclass:** changes the class from brightness rules inside the box.
- **Recenter:** keeps the size and moves the box to the object's center.
- Run it on the selected boxes, all boxes, one class or a **whole folder**, then step through doubtful results in Review and approve them.

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

The **Refine Lab** tunes settings on real boxes as test cases. For each side it shows the search range, the brightness profile, the change curve and why that position was chosen, so you can build per-class rules and presets while watching the result.

### Template matching and layouts

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Mouse wheel, `Ctrl`+mouse wheel | Scroll, zoom at the pointer |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Mouse wheel, `Ctrl`+mouse wheel | Scroll, zoom at the pointer |
<!-- /shortcuts -->


- Mark one region as a template and every similar object becomes a box (**Multiple Boxes**).
- Or find one anchor object and place a saved arrangement of boxes around it in one step (**Best Match + Layout**), useful for repeating patterns.
- Preview before applying, save it as a preset, and **run it over a whole folder**.

### Preprocess: SEM/TEM image correction

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Q` | Original ↔ Processed view |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `Q` | Original ↔ Processed view |
<!-- /shortcuts -->


- Median, Destripe, Flatten (background flattening), Denoise (edge-preserving), CLAHE, Auto levels, Contrast, Gamma.
- The filters keep edge positions, so Refine, template matching and AI Select on the Processed image give the same coordinates as on the original.
- `Q` switches between Original and Processed; settings are saved as presets.

### Review: label quality checks

<img src="images/review.png" alt="Review view" width="100%">

- When a folder opens, every label is checked in the background for duplicate boxes, boxes that are too small, boxes outside the image and missing required classes.
- Filter the image list to images with issues and step through the findings one by one.
- Mark each image `Reviewed` or `Needs review` to split review work across people.

### Segmentation: mask labeling

<img src="images/segmentation.png" alt="Segmentation view" width="100%">

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `1` … `9`, `0` | Paint class, Erase |
| `Numpad +` / `Numpad -` | Brush size |
| `B` | Show / hide superpixel boundaries |
| `Enter` / `Esc` | Complete / cancel Polygon; apply / discard AI Select |
| `Ctrl+B`, double-click (Edit) | Change the region's class |
| `Delete` / `Backspace` (Edit) | Delete the selected region |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Shortcuts**

| Key | Action |
|---|---|
| `1` … `9`, `0` | Paint class, Erase |
| `Numpad +` / `Numpad -` | Brush size |
| `B` | Show / hide superpixel boundaries |
| `Enter` / `Esc` | Complete / cancel Polygon; apply / discard AI Select |
| `Ctrl+B`, double-click (Edit) | Change the region's class |
| `Delete` / `Backspace` (Edit) | Delete the selected region |
<!-- /shortcuts -->


| Tool | What it does |
|---|---|
| **Brush / Erase** | Paints with the active class or erases |
| **Polygon** | Click the corners, `Enter` fills the inside |
| **Superpixel** | Paints groups of similar pixels with a click or drag |
| **AI Select** | The EdgeSAM model draws the mask of the clicked object; add points or boxes to refine it |
| **Edit** | Selects regions to relabel or delete them |

Masks are saved as PNG and JSON and can also be exported as YOLO-seg, COCO and LabelMe.

### Inference: YOLO ONNX models

- Load a Detection `.onnx` model and run it on the current image or the whole folder. It uses the GPU (WebGPU) first and falls back to the CPU automatically.
- Results go to a separate label folder (`inference-<model name>`), so the original labels stay untouched. Compare and correct them through the label folder tabs.
- Supports YOLOv5, YOLOv8+ and NMS-included (end-to-end) output formats.

### AI agents (MCP)

The installer includes the MCP server `easy-labeling-mcp.exe`, so AI agents such as Claude Code, Claude Desktop, Codex and Cursor can drive the open app window.

- Box editing, Refine/Reclass and review, template matching and layouts, YOLO inference and mask editing (including AI Select) run through the same paths as the app's buttons.
- Every agent action is one undo step, folder-wide changes need your approval, and the `Stop` button at the bottom halts the agent at any time.
- The **MCP** button on the left shows the connection status and copies the setup for each agent app.

Claude Code setup:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## Data formats

Labels are stored in standard formats inside the image folder, ready for your training pipeline.

| What | Where |
|---|---|
| Detection labels | `<image folder>/label/<image name>.txt` (YOLO) |
| Segmentation masks | `<image folder>/mask/<image name>.png`, `.seg.json` |
| Class files | `.yaml` (one `id: name` per line) |
| Review status and tool settings | `<image folder>/.easy-labeling/` |
| Presets and layouts | `Documents\Easy Labeling\` (shared across datasets) |

Supported images: JPG, PNG, GIF, TIFF (8-bit grayscale TIFFs are decoded natively and fast).

## Keyboard shortcuts

Most shortcuts are off while a text field has focus, so they never get in the way of typing numbers.

| Area | Key | Action |
|---|---|---|
| Common | `A` / `D` | Previous / next image |
| Common | `Ctrl+S` | Save |
| Common | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | Undo, redo |
| Common | `Ctrl+Q` | Draw ↔ Edit (Segmentation: paint tool ↔ Edit) |
| Common | `Q` | Original ↔ Processed view |
| Common | `Ctrl+L`, `Shift+1`/`2`/`3` | Label-only view; white / black / gray background |
| Common | `Ctrl+H` | Hide / show all classes (Segmentation: mask overlay) |
| Common | `Ctrl+1` … `Ctrl+9` | Switch to the nth label folder |
| Common | `Esc` | Clear the selection, cancel the current input |
| Common | Mouse wheel, `Alt`/`Ctrl`+drag | Zoom, pan |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Select all, copy, paste |
| Detection | `Ctrl+B`, double-click | Class change dialog |
| Detection | `0` … `9` | Class of the selected boxes |
| Detection | `Delete` / `Backspace` | Delete |
| Detection | Arrows, Shift+arrows | Move by 1 px, 10 px |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | Align left / right / top / bottom |
| Detection | `Alt+Shift+C` / `M` | Center by column / by row |
| Detection | `Alt+Shift+S` | Center columns per set of rows |
| Detection | `Alt+Shift+H` / `V` | Distribute horizontally / vertically |
| Refine | `R` | Open / close the Refine tab |
| Refine | `E` / `Shift+E` | Apply to Selected / All boxes (current mode) |
| Refine | `N` / `Shift+N` | Next / previous item to review |
| Refine | `F` | Approve and go to the next |
| Segmentation | `1` … `9`, `0` | Paint class, Erase |
| Segmentation | `Numpad +` / `Numpad -` | Brush size |
| Segmentation | `B` | Show / hide superpixel boundaries |
| Segmentation | `Enter` / `Esc` | Complete / cancel Polygon; apply / discard AI Select |
| Segmentation | `Ctrl+B`, double-click (Edit) | Change the region's class |
| Segmentation | `Delete` / `Backspace` (Edit) | Delete the selected region |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | Mouse wheel, `Ctrl`+mouse wheel | Scroll, zoom at the pointer |

## Privacy

Images and labels are read and written only on your PC. Nothing is sent out; the internet connection is used only to check for updates.

---

<p align="center">
  This repository holds only the installers and the update feed.<br>
  Please report bugs and ideas in <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

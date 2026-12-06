<p align="center">
  <b>English</b> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.pt-BR.md">Português</a>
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

- Draw boxes with `Draw`, move or resize them with `Edit` (switch with `Ctrl+Q`). Number keys `0`–`9` set the class of the selected boxes.
- The **Annotation Inspector** on the right shows counts per class, selects a whole class at once, and takes exact coordinates and sizes.
- The **Transform** tab aligns, distributes, moves and resizes many boxes together, and applies saved box layouts.
- Copy/paste, `Ctrl+Z` / `Ctrl+Y` undo and redo, arrow keys for fine moves.
- Label folder tabs switch between several label folders, such as the original labels and inference results.

### Refine: snap boxes to real edges

<img src="images/refine.png" alt="Refine workspace" width="100%">

Roughly drawn boxes are fitted to the actual boundaries in the image.

- **Edge:** moves each side of a box to the strongest brightness change. It avoids neighbouring boxes and flags rows or columns that fall out of line.
- **Reclass:** changes the class from brightness rules inside the box.
- **Recenter:** keeps the size and moves the box to the object's center.
- Run it on the selected boxes, all boxes, one class or a **whole folder**, then step through doubtful results in Review and approve them.

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

The **Refine Lab** tunes settings on real boxes as test cases. For each side it shows the search range, the brightness profile, the change curve and why that position was chosen, so you can build per-class rules and presets while watching the result.

### Template matching and layouts

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

- Mark one region as a template and every similar object becomes a box (**Multiple Boxes**).
- Or find one anchor object and place a saved arrangement of boxes around it in one step (**Best Match + Layout**), useful for repeating patterns.
- Preview before applying, save it as a preset, and **run it over a whole folder**.

### Preprocess: SEM/TEM image correction

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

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

## Common shortcuts

| Key | Action |
|---|---|
| `A` / `D` | Previous / next image |
| `Ctrl+S` | Save |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |
| `Ctrl+Q` | Draw ↔ Edit (Segmentation: paint tool ↔ Edit) |
| `Q` | Original ↔ Processed view |
| Mouse wheel, `Alt`/`Ctrl+drag` | Zoom, pan |
| `0`–`9` | Class of the selected boxes (Segmentation: paint class, `0` erases) |
| Arrows, `Shift+arrows` | Move boxes by 1 px, 10 px |
| `R` | Open/close the Refine tab |
| `E` / `Shift+E` | Refine the selected boxes / all boxes |
| `N` / `F` | Next item to review / approve and go to the next |
| `Enter` / `Esc` | Apply / cancel Polygon and AI Select |

## Privacy

Images and labels are read and written only on your PC. Nothing is sent out; the internet connection is used only to check for updates.

---

<p align="center">
  This repository holds only the installers and the update feed.<br>
  Please report bugs and ideas in <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

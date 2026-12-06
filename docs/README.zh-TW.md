<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md"><img src="../images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <img src="../images/flags/tw.png" height="14" alt=""> <b>繁體中文</b> &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Easy Labeling 主畫面" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  為 SEM/TEM 等影像標註 Detection 框與 Segmentation 遮罩的 <b>Windows 桌面標註工具</b><br>
  不需要伺服器，直接讀寫本機上的影像資料夾。
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ 下載最新版本</b></a>
</p>

---

## 概覽

| | |
|---|---|
| **Detection** | 繪製與編輯 YOLO 框、對齊、版面配置、批次變更類別 |
| **Refine** | 將框的邊自動貼合影像的實際邊界（Edge）、依亮度變更類別（Reclass）、對準物體中心（Recenter） |
| **Template matching** | 以一個範本找出相似物體、放置版面配置、對整個資料夾批次執行 |
| **Preprocess** | 針對 SEM/TEM 的濾鏡（Destripe、Flatten、Denoise、CLAHE 等），產生更清楚的 Processed 影像 |
| **Review** | 檢查重複框、過小的框、超出影像的框與必要類別，並記錄每張影像的審核狀態 |
| **Inference** | YOLO ONNX 模型推論（優先使用 GPU，無法使用時自動切換到 CPU） |
| **Segmentation** | 使用 Brush / Erase / Polygon / Superpixel / AI Select（EdgeSAM）製作遮罩 |
| **AI 代理整合** | Claude Code 等 AI 代理透過 MCP 操作執行中的應用程式 |

繁重的影像處理（Refine、Processed 影像、Review 檢查、8 位元灰階 TIFF 讀取、Superpixel）由 Rust 原生程式碼執行，即使影像上有數千個框，畫面也不會停頓。

## 安裝

1. 從 [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) 下載 `EasyLabeling_<版本>_x64-setup.exe` 並執行。
2. 安裝在目前的使用者帳戶，不需要系統管理員權限。

- **系統需求：** Windows 10 / 11（64 位元）
- **離線安裝：** 已內含應用程式、範例資料集與 WebView2 離線安裝程式，不需網路即可安裝與執行。
- **自動更新：** 啟動時檢查新版本，並詢問是否安裝。若有未儲存的變更會再確認一次；沒有網路時會直接略過。

第一次啟動時按下 **Load Sample**，即可開啟範例資料集（17 張影像，含框、遮罩、版面配置與範本預設），立即體驗所有功能。

---

## 功能

### Detection：框標註

<img src="../images/detection.png" alt="Detection 畫面" width="100%">

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全選、複製、貼上 |
| `Ctrl+B`, 按兩下 | 變更類別對話框 |
| `0` … `9` | 所選框的類別 |
| `Delete` / `Backspace` | 刪除 |
| 方向鍵, Shift+方向鍵 | 移動 1px、10px |
| `Alt+Shift+L` / `R` / `T` / `D` | 靠左 / 靠右 / 靠上 / 靠下對齊 |
| `Alt+Shift+C` / `M` | 依欄 / 依列置中對齊 |
| `Alt+Shift+S` | 依列組將欄置中對齊 |
| `Alt+Shift+H` / `V` | 水平 / 垂直平均分布 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全選、複製、貼上 |
| `Ctrl+B`, 按兩下 | 變更類別對話框 |
| `0` … `9` | 所選框的類別 |
| `Delete` / `Backspace` | 刪除 |
| 方向鍵, Shift+方向鍵 | 移動 1px、10px |
| `Alt+Shift+L` / `R` / `T` / `D` | 靠左 / 靠右 / 靠上 / 靠下對齊 |
| `Alt+Shift+C` / `M` | 依欄 / 依列置中對齊 |
| `Alt+Shift+S` | 依列組將欄置中對齊 |
| `Alt+Shift+H` / `V` | 水平 / 垂直平均分布 |
<!-- /shortcuts -->


- 用 `Draw` 畫框，用 `Edit` 移動或調整大小（`Ctrl+Q` 切換）。數字鍵 `0`–`9` 變更所選框的類別。
- 右側的 **Annotation Inspector** 顯示各類別數量，可依類別一次選取，也可直接輸入座標與尺寸。
- **Transform** 分頁可將多個框對齊、平均分布、一起移動、統一尺寸，並套用已儲存的框版面配置。
- 複製/貼上，`Ctrl+Z` / `Ctrl+Y` 復原與重做，方向鍵微調。
- 透過標籤資料夾分頁，在原始標籤與推論結果等多個標籤資料夾之間切換比較。

### Refine：讓框貼合實際邊界

<img src="../images/refine.png" alt="Refine 工作區" width="100%">

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `R` | 開啟 / 關閉 Refine 分頁 |
| `E` / `Shift+E` | 套用到 Selected / All boxes（目前模式） |
| `N` / `Shift+N` | 下一個 / 上一個待審核項目 |
| `F` | 核准並前往下一個 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `R` | 開啟 / 關閉 Refine 分頁 |
| `E` / `Shift+E` | 套用到 Selected / All boxes（目前模式） |
| `N` / `Shift+N` | 下一個 / 上一個待審核項目 |
| `F` | 核准並前往下一個 |
<!-- /shortcuts -->


將手動大略繪製的框自動貼合到影像的實際邊界。

- **Edge：** 將框的四邊移到亮度變化最明顯的位置。會避開相鄰的框，並標示行列未對齊的情況。
- **Reclass：** 依框內的亮度規則變更類別。
- **Recenter：** 維持尺寸不變，移到物體中心。
- 可對所選框、全部框、特定類別或**整個資料夾**執行，再於 Review 中逐一確認可疑結果並核准。

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab** 是以實際框為案例調整設定的視窗。它為每一邊顯示搜尋範圍、亮度曲線、變化量曲線以及選擇該位置的依據，讓你一邊看結果一邊建立各類別的規則與預設。

### 範本比對與版面配置

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 滑鼠滾輪, `Ctrl`+滑鼠滾輪 | 捲動、以指標為中心縮放 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 滑鼠滾輪, `Ctrl`+滑鼠滾輪 | 捲動、以指標為中心縮放 |
<!-- /shortcuts -->


- 在影像中框選一個區域作為範本，就能找出所有相似物體並建立框（**Multiple Boxes**）。
- 也可以先找到一個基準物體，再於其周圍一次放置已儲存的框版面配置（**Best Match + Layout**），適合重複圖案的影像。
- 預覽後再套用，儲存為預設後可**對整個資料夾批次執行**。

### Preprocess：SEM/TEM 影像校正

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Q` | Original ↔ Processed 檢視 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `Q` | Original ↔ Processed 檢視 |
<!-- /shortcuts -->


- Median、Destripe（去除條紋）、Flatten（背景平坦化）、Denoise（保留邊緣的降噪）、CLAHE、Auto levels、Contrast、Gamma。
- 濾鏡不會改變邊界位置，因此在校正後的影像（Processed）上執行 Refine、範本比對與 AI Select，得到的座標與原始影像相同。
- 按 `Q` 鍵切換 Original 與 Processed，設定可儲存為預設。

### Review：標籤品質檢查

<img src="../images/review.png" alt="Review 畫面" width="100%">

- 開啟資料夾後會在背景檢查所有標籤，找出重複框、過小的框、超出影像的框與缺少的必要類別。
- 在影像清單中只顯示有問題的影像，並逐一依檢查結果修正。
- 可為每張影像標記 `Reviewed` / `Needs review` 狀態，方便多人分工審核。

### Segmentation：遮罩標註

<img src="../images/segmentation.png" alt="Segmentation 畫面" width="100%">

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `1` … `9`, `0` | 塗色類別、Erase |
| `Numpad +` / `Numpad -` | 筆刷大小 |
| `B` | 顯示 / 隱藏超像素邊界 |
| `Enter` / `Esc` | 完成 / 取消 Polygon，套用 / 捨棄 AI Select |
| `Ctrl+B`, 按兩下 （Edit） | 變更區域類別 |
| `Delete` / `Backspace` （Edit） | 刪除所選區域 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快速鍵**

| 按鍵 | 作用 |
|---|---|
| `1` … `9`, `0` | 塗色類別、Erase |
| `Numpad +` / `Numpad -` | 筆刷大小 |
| `B` | 顯示 / 隱藏超像素邊界 |
| `Enter` / `Esc` | 完成 / 取消 Polygon，套用 / 捨棄 AI Select |
| `Ctrl+B`, 按兩下 （Edit） | 變更區域類別 |
| `Delete` / `Backspace` （Edit） | 刪除所選區域 |
<!-- /shortcuts -->


| 工具 | 作用 |
|---|---|
| **Brush / Erase** | 以目前類別塗色或擦除 |
| **Polygon** | 點選頂點，按 `Enter` 填滿內部 |
| **Superpixel** | 點選或拖曳，一次塗滿一組相似像素 |
| **AI Select** | EdgeSAM 模型為點選的物體產生遮罩，可加入點或框加以細修 |
| **Edit** | 選取區域後變更類別或刪除 |

遮罩以 PNG 與 JSON 儲存，也可匯出為 YOLO-seg、COCO 與 LabelMe 格式。

### Inference：YOLO ONNX 模型推論

- 載入 Detection 用的 `.onnx` 模型，對目前影像或整個資料夾推論。優先使用 GPU（WebGPU），無法使用時自動切換到 CPU。
- 結果儲存在獨立的標籤資料夾（`inference-<模型名稱>`），原始標籤不受影響。可透過標籤資料夾分頁與原始標籤比較並修正。
- 支援 YOLOv5 / YOLOv8+ / 含 NMS（end-to-end）的輸出格式。

### AI 代理整合（MCP）

安裝程式內含 MCP 伺服器 `easy-labeling-mcp.exe`，Claude Code、Claude Desktop、Codex、Cursor 等 AI 代理可以操作執行中的應用程式視窗。

- 框編輯、Refine/Reclass 與審核、範本比對與版面配置、YOLO 推論、遮罩編輯（含 AI Select）都透過與應用程式按鈕相同的路徑執行。
- 代理的每個操作都是一個復原步驟，變更整個資料夾的操作需要人工核准，底部的 `Stop` 可隨時停止。
- 在應用程式左側的 **MCP** 按鈕中可查看連線狀態，並複製各代理應用程式的註冊設定。

Claude Code 註冊範例：

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## 資料格式

標籤以標準格式儲存在影像資料夾中，可直接用於訓練流程。

| 內容 | 位置 |
|---|---|
| Detection 標籤 | `<影像資料夾>/label/<影像名稱>.txt`（YOLO） |
| Segmentation 遮罩 | `<影像資料夾>/mask/<影像名稱>.png`、`.seg.json` |
| 類別檔 | `.yaml`（每行一個 `id: name`） |
| 審核狀態與工具設定 | `<影像資料夾>/.easy-labeling/` |
| 預設與版面配置 | `文件\Easy Labeling\`（各資料集共用） |

支援的影像：JPG、PNG、GIF、TIFF（8 位元灰階 TIFF 由原生程式碼快速讀取）。

## 快速鍵

輸入框取得焦點時，大多數快速鍵不會作用，以免干擾數字輸入。

| 範圍 | 按鍵 | 作用 |
|---|---|---|
| 通用 | `A` / `D` | 上一張 / 下一張影像 |
| 通用 | `Ctrl+S` | 儲存 |
| 通用 | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | 復原、重做 |
| 通用 | `Ctrl+Q` | Draw ↔ Edit（Segmentation 中為塗色工具 ↔ Edit） |
| 通用 | `Q` | Original ↔ Processed 檢視 |
| 通用 | `Ctrl+L`, `Shift+1`/`2`/`3` | Label-only view，背景白 / 黑 / 灰 |
| 通用 | `Ctrl+H` | 隱藏 / 顯示所有類別（Segmentation 中為遮罩疊加層） |
| 通用 | `Ctrl+1` … `Ctrl+9` | 切換到第 n 個標籤資料夾 |
| 通用 | `Esc` | 取消選取，取消目前的輸入 |
| 通用 | 滑鼠滾輪, `Alt`/`Ctrl`+拖曳 | 縮放、平移 |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全選、複製、貼上 |
| Detection | `Ctrl+B`, 按兩下 | 變更類別對話框 |
| Detection | `0` … `9` | 所選框的類別 |
| Detection | `Delete` / `Backspace` | 刪除 |
| Detection | 方向鍵, Shift+方向鍵 | 移動 1px、10px |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | 靠左 / 靠右 / 靠上 / 靠下對齊 |
| Detection | `Alt+Shift+C` / `M` | 依欄 / 依列置中對齊 |
| Detection | `Alt+Shift+S` | 依列組將欄置中對齊 |
| Detection | `Alt+Shift+H` / `V` | 水平 / 垂直平均分布 |
| Refine | `R` | 開啟 / 關閉 Refine 分頁 |
| Refine | `E` / `Shift+E` | 套用到 Selected / All boxes（目前模式） |
| Refine | `N` / `Shift+N` | 下一個 / 上一個待審核項目 |
| Refine | `F` | 核准並前往下一個 |
| Segmentation | `1` … `9`, `0` | 塗色類別、Erase |
| Segmentation | `Numpad +` / `Numpad -` | 筆刷大小 |
| Segmentation | `B` | 顯示 / 隱藏超像素邊界 |
| Segmentation | `Enter` / `Esc` | 完成 / 取消 Polygon，套用 / 捨棄 AI Select |
| Segmentation | `Ctrl+B`, 按兩下 （Edit） | 變更區域類別 |
| Segmentation | `Delete` / `Backspace` （Edit） | 刪除所選區域 |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | 滑鼠滾輪, `Ctrl`+滑鼠滾輪 | 捲動、以指標為中心縮放 |

## 隱私

影像與標籤只在本機讀寫，不會向外傳送；網路連線僅用於檢查更新。

---

<p align="center">
  本儲存庫僅包含安裝程式與更新資訊。<br>
  問題回報與功能建議請至 <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>。
</p>

<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <img src="../images/flags/cn.png" height="14" alt=""> <b>简体中文</b> &nbsp;·&nbsp;
  <a href="README.zh-TW.md"><img src="../images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Easy Labeling 主界面" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  为 SEM/TEM 等图像标注 Detection 框和 Segmentation 掩膜的 <b>Windows 桌面标注工具</b><br>
  无需服务器，直接读写本机上的图像文件夹。
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ 下载最新版本</b></a>
</p>

---

## 概览

| | |
|---|---|
| **Detection** | 绘制和编辑 YOLO 框、对齐、布局、批量修改类别 |
| **Refine** | 将框的边自动贴合图像的真实边界（Edge）、按亮度修改类别（Reclass）、对准目标中心（Recenter） |
| **Template matching** | 用一个模板找出相似目标、放置布局、对整个文件夹批量运行 |
| **Preprocess** | 面向 SEM/TEM 的滤镜（Destripe、Flatten、Denoise、CLAHE 等），生成更清晰的 Processed 图像 |
| **Review** | 检查重复框、过小的框、超出图像的框和必需类别，并记录每张图像的审核状态 |
| **Inference** | YOLO ONNX 模型推理（优先使用 GPU，不可用时自动切换到 CPU） |
| **Segmentation** | 使用 Brush / Erase / Polygon / Superpixel / AI Select（EdgeSAM）制作掩膜 |
| **AI 智能体集成** | Claude Code 等 AI 智能体通过 MCP 操作正在运行的应用 |

繁重的图像处理（Refine、Processed 图像、Review 检查、8 位灰度 TIFF 读取、Superpixel）由 Rust 原生代码执行，即使图像上有数千个框，界面也不会卡顿。

## 安装

1. 从 [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) 下载 `EasyLabeling_<版本>_x64-setup.exe` 并运行。
2. 安装到当前用户账户，无需管理员权限。

- **系统要求：** Windows 10 / 11（64 位）
- **离线安装：** 已包含应用、示例数据集和 WebView2 离线安装包，无需联网即可安装和运行。
- **自动更新：** 启动时检查新版本，并询问是否安装。如有未保存的更改会再次确认；没有网络时会静默跳过。

首次启动时点击 **Load Sample**，即可打开示例数据集（17 张图像，含框、掩膜、布局和模板预设），立即体验所有功能。

---

## 功能

### Detection：框标注

<img src="../images/detection.png" alt="Detection 界面" width="100%">

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全选、复制、粘贴 |
| `Ctrl+B`, 双击 | 修改类别对话框 |
| `0` … `9` | 所选框的类别 |
| `Delete` / `Backspace` | 删除 |
| 方向键, Shift+方向键 | 移动 1px、10px |
| `Alt+Shift+L` / `R` / `T` / `D` | 左 / 右 / 上 / 下对齐 |
| `Alt+Shift+C` / `M` | 按列 / 按行居中对齐 |
| `Alt+Shift+S` | 按行组对列居中对齐 |
| `Alt+Shift+H` / `V` | 水平 / 垂直均匀分布 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全选、复制、粘贴 |
| `Ctrl+B`, 双击 | 修改类别对话框 |
| `0` … `9` | 所选框的类别 |
| `Delete` / `Backspace` | 删除 |
| 方向键, Shift+方向键 | 移动 1px、10px |
| `Alt+Shift+L` / `R` / `T` / `D` | 左 / 右 / 上 / 下对齐 |
| `Alt+Shift+C` / `M` | 按列 / 按行居中对齐 |
| `Alt+Shift+S` | 按行组对列居中对齐 |
| `Alt+Shift+H` / `V` | 水平 / 垂直均匀分布 |
<!-- /shortcuts -->


- 用 `Draw` 画框，用 `Edit` 移动或调整大小（`Ctrl+Q` 切换）。数字键 `0`–`9` 修改所选框的类别。
- 右侧的 **Annotation Inspector** 显示各类别数量，可按类别一次选中，也可直接输入坐标和尺寸。
- **Transform** 选项卡可对多个框进行对齐、均匀分布、整体移动和统一尺寸，并应用已保存的框布局。
- 复制/粘贴，`Ctrl+Z` / `Ctrl+Y` 撤销和重做，方向键微调。
- 通过标签文件夹选项卡在原始标签、推理结果等多个标签文件夹之间切换和比较。

### Refine：让框贴合真实边界

<img src="../images/refine.png" alt="Refine 工作区" width="100%">

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `R` | 打开 / 关闭 Refine 选项卡 |
| `E` / `Shift+E` | 应用到 Selected / All boxes（当前模式） |
| `N` / `Shift+N` | 下一个 / 上一个待审核项 |
| `F` | 批准并前往下一个 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `R` | 打开 / 关闭 Refine 选项卡 |
| `E` / `Shift+E` | 应用到 Selected / All boxes（当前模式） |
| `N` / `Shift+N` | 下一个 / 上一个待审核项 |
| `F` | 批准并前往下一个 |
<!-- /shortcuts -->


将手动粗略绘制的框自动贴合到图像的实际边界。

- **Edge：** 将框的四条边移到亮度变化最明显的位置。会避开相邻的框，并标出行列未对齐的情况。
- **Reclass：** 根据框内的亮度规则修改类别。
- **Recenter：** 保持尺寸不变，移到目标中心。
- 可对所选框、全部框、某个类别或**整个文件夹**运行，再在 Review 中逐个确认可疑结果并批准。

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab** 是以真实框为样例调整设置的窗口。它为每条边显示搜索范围、亮度曲线、变化量曲线以及选择该位置的依据，让你边看结果边制定各类别的规则和预设。

### 模板匹配与布局

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 鼠标滚轮, `Ctrl`+鼠标滚轮 | 滚动、以指针为中心缩放 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 鼠标滚轮, `Ctrl`+鼠标滚轮 | 滚动、以指针为中心缩放 |
<!-- /shortcuts -->


- 在图像中框选一个区域作为模板，即可找出所有相似目标并生成框（**Multiple Boxes**）。
- 也可以先找到一个基准目标，再在其周围一次性放置已保存的框布局（**Best Match + Layout**），适合重复图案的图像。
- 预览后再应用，保存为预设后可**对整个文件夹批量运行**。

### Preprocess：SEM/TEM 图像校正

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Q` | Original ↔ Processed 视图 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `Q` | Original ↔ Processed 视图 |
<!-- /shortcuts -->


- Median、Destripe（去条纹）、Flatten（背景平坦化）、Denoise（保边去噪）、CLAHE、Auto levels、Contrast、Gamma。
- 滤镜不会改变边界位置，因此在校正后的图像（Processed）上运行 Refine、模板匹配和 AI Select，得到的坐标与原图一致。
- 按 `Q` 键在 Original 和 Processed 之间切换，设置可保存为预设。

### Review：标签质量检查

<img src="../images/review.png" alt="Review 界面" width="100%">

- 打开文件夹后，会在后台检查所有标签，找出重复框、过小的框、超出图像的框和缺少的必需类别。
- 在图像列表中只显示有问题的图像，并逐条跟随检查结果进行修正。
- 可为每张图像标记 `Reviewed` / `Needs review` 状态，便于多人分工审核。

### Segmentation：掩膜标注

<img src="../images/segmentation.png" alt="Segmentation 界面" width="100%">

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `1` … `9`, `0` | 涂抹类别、Erase |
| `Numpad +` / `Numpad -` | 画笔大小 |
| `B` | 显示 / 隐藏超像素边界 |
| `Enter` / `Esc` | 完成 / 取消 Polygon，应用 / 放弃 AI Select |
| `Ctrl+B`, 双击 （Edit） | 修改区域类别 |
| `Delete` / `Backspace` （Edit） | 删除所选区域 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 快捷键**

| 按键 | 作用 |
|---|---|
| `1` … `9`, `0` | 涂抹类别、Erase |
| `Numpad +` / `Numpad -` | 画笔大小 |
| `B` | 显示 / 隐藏超像素边界 |
| `Enter` / `Esc` | 完成 / 取消 Polygon，应用 / 放弃 AI Select |
| `Ctrl+B`, 双击 （Edit） | 修改区域类别 |
| `Delete` / `Backspace` （Edit） | 删除所选区域 |
<!-- /shortcuts -->


| 工具 | 作用 |
|---|---|
| **Brush / Erase** | 用当前类别涂抹或擦除 |
| **Polygon** | 点击顶点，按 `Enter` 填充内部 |
| **Superpixel** | 点击或拖动，一次涂抹一组相似像素 |
| **AI Select** | EdgeSAM 模型为点击的目标生成掩膜，可添加点或框进行细化 |
| **Edit** | 选择区域后修改类别或删除 |

掩膜保存为 PNG 和 JSON，也可导出为 YOLO-seg、COCO 和 LabelMe 格式。

### Inference：YOLO ONNX 模型推理

- 加载 Detection 用的 `.onnx` 模型，对当前图像或整个文件夹进行推理。优先使用 GPU（WebGPU），不可用时自动切换到 CPU。
- 结果保存到单独的标签文件夹（`inference-<模型名>`），原始标签不受影响。可通过标签文件夹选项卡与原始标签对比并修正。
- 支持 YOLOv5 / YOLOv8+ / 含 NMS（end-to-end）的输出格式。

### AI 智能体集成（MCP）

安装包内附带 MCP 服务器 `easy-labeling-mcp.exe`，Claude Code、Claude Desktop、Codex、Cursor 等 AI 智能体可以操作正在运行的应用窗口。

- 框编辑、Refine/Reclass 与审核、模板匹配与布局、YOLO 推理、掩膜编辑（含 AI Select）都通过与应用按钮相同的路径执行。
- 智能体的每次操作都是一个撤销步骤，修改整个文件夹的操作需要人工批准，底部的 `Stop` 可随时停止。
- 在应用左侧的 **MCP** 按钮中可查看连接状态，并复制各智能体应用的注册配置。

Claude Code 注册示例：

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## 数据格式

标签以标准格式保存在图像文件夹中，可直接用于训练流程。

| 内容 | 位置 |
|---|---|
| Detection 标签 | `<图像文件夹>/label/<图像名>.txt`（YOLO） |
| Segmentation 掩膜 | `<图像文件夹>/mask/<图像名>.png`、`.seg.json` |
| 类别文件 | `.yaml`（每行一个 `id: name`） |
| 审核状态与工具设置 | `<图像文件夹>/.easy-labeling/` |
| 预设与布局 | `文档\Easy Labeling\`（各数据集共享） |

支持的图像：JPG、PNG、GIF、TIFF（8 位灰度 TIFF 由原生代码快速读取）。

## 快捷键

输入框获得焦点时，大多数快捷键不会生效，以免干扰数字输入。

| 范围 | 按键 | 作用 |
|---|---|---|
| 通用 | `A` / `D` | 上一张 / 下一张图像 |
| 通用 | `Ctrl+S` | 保存 |
| 通用 | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | 撤销、重做 |
| 通用 | `Ctrl+Q` | Draw ↔ Edit（Segmentation 中为涂抹工具 ↔ Edit） |
| 通用 | `Q` | Original ↔ Processed 视图 |
| 通用 | `Ctrl+L`, `Shift+1`/`2`/`3` | Label-only view，背景白 / 黑 / 灰 |
| 通用 | `Ctrl+H` | 隐藏 / 显示所有类别（Segmentation 中为掩膜叠加层） |
| 通用 | `Ctrl+1` … `Ctrl+9` | 切换到第 n 个标签文件夹 |
| 通用 | `Esc` | 取消选择，取消当前输入 |
| 通用 | 鼠标滚轮, `Alt`/`Ctrl`+拖动 | 缩放、平移 |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 全选、复制、粘贴 |
| Detection | `Ctrl+B`, 双击 | 修改类别对话框 |
| Detection | `0` … `9` | 所选框的类别 |
| Detection | `Delete` / `Backspace` | 删除 |
| Detection | 方向键, Shift+方向键 | 移动 1px、10px |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | 左 / 右 / 上 / 下对齐 |
| Detection | `Alt+Shift+C` / `M` | 按列 / 按行居中对齐 |
| Detection | `Alt+Shift+S` | 按行组对列居中对齐 |
| Detection | `Alt+Shift+H` / `V` | 水平 / 垂直均匀分布 |
| Refine | `R` | 打开 / 关闭 Refine 选项卡 |
| Refine | `E` / `Shift+E` | 应用到 Selected / All boxes（当前模式） |
| Refine | `N` / `Shift+N` | 下一个 / 上一个待审核项 |
| Refine | `F` | 批准并前往下一个 |
| Segmentation | `1` … `9`, `0` | 涂抹类别、Erase |
| Segmentation | `Numpad +` / `Numpad -` | 画笔大小 |
| Segmentation | `B` | 显示 / 隐藏超像素边界 |
| Segmentation | `Enter` / `Esc` | 完成 / 取消 Polygon，应用 / 放弃 AI Select |
| Segmentation | `Ctrl+B`, 双击 （Edit） | 修改区域类别 |
| Segmentation | `Delete` / `Backspace` （Edit） | 删除所选区域 |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | 鼠标滚轮, `Ctrl`+鼠标滚轮 | 滚动、以指针为中心缩放 |

## 隐私

图像和标签只在本机读写，不会向外发送；网络连接仅用于检查更新。

---

<p align="center">
  本仓库仅包含安装包和更新信息。<br>
  如有问题或建议，请在 <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a> 中提交。
</p>

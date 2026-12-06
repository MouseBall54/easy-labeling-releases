<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ko.md">한국어</a> ·
  <b>日本語</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.pt-BR.md">Português</a>
</p>

<p align="center">
  <img src="images/main.png" alt="Easy Labeling メイン画面" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  SEM/TEM などの画像に Detection ボックスと Segmentation マスクを付ける <b>Windows デスクトップ用ラベリングツール</b><br>
  サーバー不要。PC 上の画像フォルダーを直接読み書きします。
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ 最新版をダウンロード</b></a>
</p>

---

## 概要

| | |
|---|---|
| **Detection** | YOLO ボックスの作成・編集、整列、レイアウト、クラスの一括変更 |
| **Refine** | ボックスの辺を画像の実際の境界に自動で合わせる（Edge）、明るさでクラスを変える（Reclass）、中心に合わせる（Recenter） |
| **Template matching** | 1 つのテンプレートで似た物体を検出し、レイアウトを配置し、フォルダー全体に一括実行 |
| **Preprocess** | SEM/TEM 向けフィルター（Destripe、Flatten、Denoise、CLAHE など）で見やすい Processed 画像 |
| **Review** | 重複・小さすぎるボックス・画像外のボックス・必須クラスの検査と、画像ごとのレビュー状態 |
| **Inference** | YOLO ONNX モデルの推論（GPU 優先、使えない場合は CPU に自動切り替え） |
| **Segmentation** | Brush / Erase / Polygon / Superpixel / AI Select（EdgeSAM）でマスク作業 |
| **AI エージェント連携** | Claude Code などの AI エージェントが MCP 経由で起動中のアプリを操作 |

重い画像処理（Refine、Processed 画像、Review 検査、8bit グレースケール TIFF の読み込み、Superpixel）は Rust のネイティブコードで動くため、数千個のボックスがある画像でも画面が止まりません。

## インストール

1. [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) から `EasyLabeling_<バージョン>_x64-setup.exe` をダウンロードして実行します。
2. ユーザーアカウントにインストールされるため、管理者権限は不要です。

- **動作環境:** Windows 10 / 11（64bit）
- **オフラインインストール:** アプリ、サンプルデータセット、WebView2 オフラインインストーラーをすべて同梱しているため、インターネットなしでインストール・実行できます。
- **自動アップデート:** 起動時に新しいバージョンを確認し、インストールするか尋ねます。未保存の変更がある場合はもう一度確認し、インターネットがない場合は何もせずにスキップします。

初回起動時に **Load Sample** を押すと、サンプルデータセット（画像 17 枚、ボックス・マスク・レイアウト・テンプレートプリセット付き）が開き、すぐに機能を試せます。

---

## 機能

### Detection: ボックスのラベリング

<img src="images/detection.png" alt="Detection 画面" width="100%">

- `Draw` でボックスを描き、`Edit` で移動・サイズ変更します（`Ctrl+Q` で切り替え）。選択中のボックスは数字キー `0`〜`9` でクラスを変更します。
- 右側の **Annotation Inspector** でクラスごとの数を確認し、クラス単位でまとめて選択したり、座標・サイズを直接入力したりできます。
- **Transform** タブで複数のボックスを整列・均等配置・一括移動・サイズ統一し、保存したボックスレイアウトを適用します。
- コピー＆ペースト、`Ctrl+Z` / `Ctrl+Y` で元に戻す・やり直し、矢印キーで微調整。
- ラベルフォルダーのタブで、元のラベルと推論結果など複数のラベルフォルダーを切り替えて比較します。

### Refine: ボックスを実際の境界に合わせる

<img src="images/refine.png" alt="Refine 作業画面" width="100%">

手でおおまかに描いたボックスを、画像の実際の境界に自動で合わせます。

- **Edge:** ボックスの 4 辺を、明るさの変化が最もはっきりした位置に移動します。隣のボックスを避け、行・列の並びがずれている場合は表示します。
- **Reclass:** ボックス内の明るさのルールでクラスを変更します。
- **Recenter:** サイズはそのままで、対象の中心に移動します。
- 選択したボックス、全ボックス、特定のクラス、**フォルダー全体**に実行し、疑わしい結果は Review で 1 つずつ確認して承認します。

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab** は実際のボックスを事例として設定を調整するウィンドウです。辺ごとに探索範囲、明るさのプロファイル、変化量のグラフ、その位置を選んだ根拠を表示するので、結果を目で確かめながらクラスごとのルールとプリセットを作れます。

### Template matching とレイアウト

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

- 画像の一部をテンプレートとして指定すると、似た物体をすべて見つけてボックスにします（**Multiple Boxes**）。
- 基準となる物体を 1 つ見つけ、その周りに保存済みのボックス配置をまとめて置くこともできます（**Best Match + Layout**）。同じパターンが繰り返される画像に便利です。
- 結果をプレビューしてから適用し、プリセットとして保存して**フォルダー全体に一括実行**します。

### Preprocess: SEM/TEM 画像の補正

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

- Median、Destripe（縞除去）、Flatten（背景の平坦化）、Denoise（境界を保つノイズ除去）、CLAHE、Auto levels、Contrast、Gamma。
- フィルターは境界の位置を変えないため、補正した画像（Processed）で Refine・テンプレートマッチング・AI Select を実行しても、結果の座標は元画像と同じです。
- `Q` キーで Original と Processed の表示を切り替え、設定はプリセットとして保存します。

### Review: ラベルの品質検査

<img src="images/review.png" alt="Review 画面" width="100%">

- フォルダーを開くとバックグラウンドですべてのラベルを検査し、重複ボックス・小さすぎるボックス・画像外にはみ出したボックス・不足している必須クラスを見つけます。
- 画像一覧で問題のある画像だけを表示し、検査結果を 1 つずつたどって修正します。
- 画像ごとに `Reviewed` / `Needs review` の状態を残せるので、複数人で分担してレビューできます。

### Segmentation: マスクのラベリング

<img src="images/segmentation.png" alt="Segmentation 画面" width="100%">

| ツール | 動作 |
|---|---|
| **Brush / Erase** | アクティブなクラスで塗る、または消す |
| **Polygon** | 頂点をクリックし、`Enter` で内部を塗る |
| **Superpixel** | 似たピクセルのまとまりをクリック・ドラッグでまとめて塗る |
| **AI Select** | EdgeSAM モデルがクリックした物体のマスクを作成。点やボックスを追加して調整 |
| **Edit** | 領域を選択してクラスを変更、または削除 |

マスクは PNG と JSON で保存され、YOLO-seg・COCO・LabelMe 形式でも書き出せます。

### Inference: YOLO ONNX モデルの推論

- Detection 用の `.onnx` モデルを読み込み、現在の画像またはフォルダー全体を推論します。まず GPU（WebGPU）を使い、使えない場合は CPU に自動で切り替えます。
- 結果は別のラベルフォルダー（`inference-<モデル名>`）に保存され、元のラベルは変わりません。ラベルフォルダーのタブで元のラベルと比較しながら修正します。
- YOLOv5 / YOLOv8+ / NMS 込み（end-to-end）の出力形式に対応しています。

### AI エージェント連携（MCP）

インストーラーには MCP サーバー `easy-labeling-mcp.exe` が同梱されており、Claude Code・Claude Desktop・Codex・Cursor などの AI エージェントが起動中のアプリを操作できます。

- ボックス編集、Refine/Reclass とレビュー、テンプレートマッチングとレイアウト、YOLO 推論、マスク編集（AI Select を含む）を、アプリのボタンと同じ経路で実行します。
- エージェントの操作 1 回は元に戻す 1 ステップで、フォルダー全体を変更する操作は人の承認が必要です。下部の `Stop` でいつでも止められます。
- アプリ左側の **MCP** ボタンで接続状態を確認し、エージェントアプリごとの登録内容をコピーできます。

Claude Code への登録例:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## データ形式

ラベルは画像フォルダー内に標準形式で保存されるため、学習パイプラインでそのまま使えます。

| 対象 | 場所 |
|---|---|
| Detection ラベル | `<画像フォルダー>/label/<画像名>.txt`（YOLO） |
| Segmentation マスク | `<画像フォルダー>/mask/<画像名>.png`、`.seg.json` |
| クラスファイル | `.yaml`（1 行に `id: name`） |
| レビュー状態・ツール設定 | `<画像フォルダー>/.easy-labeling/` |
| プリセット・レイアウト | `ドキュメント\Easy Labeling\`（データセット間で共有） |

対応画像: JPG、PNG、GIF、TIFF（8bit グレースケール TIFF はネイティブで高速に読み込み）。

## よく使うショートカット

| キー | 動作 |
|---|---|
| `A` / `D` | 前 / 次の画像 |
| `Ctrl+S` | 保存 |
| `Ctrl+Z` / `Ctrl+Y` | 元に戻す / やり直し |
| `Ctrl+Q` | Draw ↔ Edit（Segmentation では塗りツール ↔ Edit） |
| `Q` | Original ↔ Processed 表示 |
| マウスホイール、`Alt`/`Ctrl+ドラッグ` | 拡大・縮小、画面移動 |
| `0`〜`9` | 選択中のボックスのクラス（Segmentation では塗るクラス、`0` は Erase） |
| 矢印、`Shift+矢印` | ボックスを 1px、10px 移動 |
| `R` | Refine タブを開く / 閉じる |
| `E` / `Shift+E` | 選択したボックス / 全ボックスに Refine を適用 |
| `N` / `F` | 次のレビュー対象 / 承認して次へ |
| `Enter` / `Esc` | Polygon・AI Select の適用 / 取り消し |

## プライバシー

画像とラベルは PC 内でのみ読み書きします。外部には送信せず、インターネット接続はアップデートの確認にのみ使います。

---

<p align="center">
  このリポジトリにはインストーラーとアップデート情報のみがあります。<br>
  バグ報告や機能の提案は <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a> にお寄せください。
</p>

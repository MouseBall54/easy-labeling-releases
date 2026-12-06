<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <img src="../images/flags/kr.png" height="14" alt=""> <b>한국어</b> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md"><img src="../images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <a href="README.zh-TW.md"><img src="../images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Easy Labeling 메인 화면" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  SEM/TEM 같은 이미지에 Detection 박스와 Segmentation 마스크를 다는 <b>Windows 데스크톱 라벨링 도구</b><br>
  서버 없이 내 PC의 이미지 폴더를 직접 읽고 씁니다.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ 최신 버전 내려받기</b></a>
</p>

---

## 한눈에 보기

| | |
|---|---|
| **Detection** | YOLO 박스 그리기·편집, 정렬, 레이아웃, 클래스 일괄 변경 |
| **Refine** | 박스 변을 이미지의 실제 경계에 자동으로 맞추고(Edge), 밝기로 클래스를 바꾸고(Reclass), 중심을 맞춤(Recenter) |
| **Template matching** | 템플릿 하나로 비슷한 물체를 찾고, 레이아웃을 배치하고, 폴더 전체에 일괄 실행 |
| **Preprocess** | SEM/TEM용 필터(Destripe, Flatten, Denoise, CLAHE 등)로 보기 좋은 Processed 이미지 |
| **Review** | 중복·작은 박스·경계 밖·필수 클래스 검사와 이미지별 검수 상태 |
| **Inference** | YOLO ONNX 모델 추론(GPU 우선, 안 되면 CPU로 자동 전환) |
| **Segmentation** | Brush / Erase / Polygon / Superpixel / AI Select(EdgeSAM)로 마스크 작업 |
| **AI 에이전트 연동** | Claude Code 같은 AI 에이전트가 MCP로 열려 있는 앱을 조종 |

큰 이미지 처리(Refine, Processed 이미지, Review 검사, 8bit 회색 TIFF 읽기, Superpixel)는 Rust 네이티브 코드로 돌아가서, 수천 개의 박스가 있는 이미지에서도 화면이 멈추지 않습니다.

## 설치

1. [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest)에서 `EasyLabeling_<버전>_x64-setup.exe`를 받아 실행합니다.
2. 사용자 계정에 설치되므로 관리자 권한이 필요 없습니다.

- **지원 환경:** Windows 10 / 11 (64bit)
- **오프라인 설치:** 앱, 샘플 데이터셋, WebView2 오프라인 설치본이 모두 들어 있어 인터넷 없이 설치·실행됩니다.
- **자동 업데이트:** 시작할 때 새 버전을 확인하고, 있으면 설치할지 묻습니다. 저장하지 않은 변경이 있으면 한 번 더 묻고, 인터넷이 없으면 조용히 건너뜁니다.

처음 실행하면 **Load Sample**로 샘플 데이터셋(이미지 17장, 박스·마스크·레이아웃·템플릿 프리셋 포함)을 열어 바로 기능을 둘러볼 수 있습니다.

---

## 기능

### Detection: 박스 라벨링

<img src="../images/detection.png" alt="Detection 화면" width="100%">

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 전체 선택, 복사, 붙여넣기 |
| `Ctrl+B`, 더블클릭 | 클래스 변경 창 |
| `0` … `9` | 선택한 박스의 클래스 |
| `Delete` / `Backspace` | 삭제 |
| 화살표, Shift+화살표 | 1px, 10px 이동 |
| `Alt+Shift+L` / `R` / `T` / `D` | 좌 / 우 / 상 / 하 정렬 |
| `Alt+Shift+C` / `M` | 열별 / 행별 가운데 정렬 |
| `Alt+Shift+S` | 행 세트별 열 가운데 정렬 |
| `Alt+Shift+H` / `V` | 가로 / 세로 균등 분배 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 전체 선택, 복사, 붙여넣기 |
| `Ctrl+B`, 더블클릭 | 클래스 변경 창 |
| `0` … `9` | 선택한 박스의 클래스 |
| `Delete` / `Backspace` | 삭제 |
| 화살표, Shift+화살표 | 1px, 10px 이동 |
| `Alt+Shift+L` / `R` / `T` / `D` | 좌 / 우 / 상 / 하 정렬 |
| `Alt+Shift+C` / `M` | 열별 / 행별 가운데 정렬 |
| `Alt+Shift+S` | 행 세트별 열 가운데 정렬 |
| `Alt+Shift+H` / `V` | 가로 / 세로 균등 분배 |
<!-- /shortcuts -->


- `Draw`로 박스를 그리고 `Edit`으로 옮기거나 크기를 바꿉니다(`Ctrl+Q`로 전환). 선택한 박스는 숫자 키 `0`~`9`로 클래스를 바꿉니다.
- 오른쪽 **Annotation Inspector**에서 클래스별 개수를 보고, 클래스 단위로 한 번에 선택하거나 좌표·크기를 직접 입력합니다.
- **Transform** 탭으로 여러 박스를 정렬·균등 분배·함께 이동·크기 통일하고, 저장한 박스 레이아웃을 적용합니다.
- 복사/붙여넣기, `Ctrl+Z` / `Ctrl+Y` Undo·Redo, 화살표 키로 미세 이동.
- 라벨 폴더 탭으로 원본 라벨과 추론 결과 같은 여러 라벨 폴더를 오가며 비교합니다.

### Refine: 박스를 실제 경계에 맞추기

<img src="../images/refine.png" alt="Refine 작업 화면" width="100%">

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `R` | Refine 탭 열기 / 닫기 |
| `E` / `Shift+E` | Selected / All boxes 적용 (현재 모드) |
| `N` / `Shift+N` | 다음 / 이전 검토 대상 |
| `F` | 승인하고 다음으로 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `R` | Refine 탭 열기 / 닫기 |
| `E` / `Shift+E` | Selected / All boxes 적용 (현재 모드) |
| `N` / `Shift+N` | 다음 / 이전 검토 대상 |
| `F` | 승인하고 다음으로 |
<!-- /shortcuts -->


손으로 대충 그린 박스를 이미지의 실제 경계에 자동으로 맞춥니다.

- **Edge:** 박스의 네 변을 밝기 변화가 가장 뚜렷한 위치로 옮깁니다. 이웃 박스를 피하고, 행·열 정렬이 어긋나면 표시합니다.
- **Reclass:** 박스 안의 밝기 규칙으로 클래스를 바꿉니다.
- **Recenter:** 크기는 그대로 두고 대상의 중심으로 옮깁니다.
- 선택한 박스, 전체 박스, 특정 클래스, **폴더 전체**에 실행하고, 의심스러운 결과는 Review로 하나씩 확인해 승인합니다.

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

**Refine Lab**은 실제 박스를 사례로 놓고 설정을 조정하는 창입니다. 변마다 탐색 범위, 밝기 프로파일, 변화량 그래프, 왜 그 위치를 골랐는지 근거를 보여 주므로 결과를 눈으로 확인하며 클래스별 규칙과 프리셋을 만들 수 있습니다.

### Template matching과 레이아웃

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 마우스 휠, `Ctrl`+마우스 휠 | 스크롤, 포인터 기준 확대 / 축소 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| 마우스 휠, `Ctrl`+마우스 휠 | 스크롤, 포인터 기준 확대 / 축소 |
<!-- /shortcuts -->


- 이미지에서 영역 하나를 템플릿으로 잡으면 비슷한 물체를 모두 찾아 박스로 만듭니다(**Multiple Boxes**).
- 기준 물체 하나를 찾아 그 주변에 저장해 둔 박스 배치를 한 번에 놓을 수도 있습니다(**Best Match + Layout**). 같은 패턴이 반복되는 이미지에 유용합니다.
- 결과를 미리 보고 적용하며, 프리셋으로 저장해 **폴더 전체에 일괄 실행**합니다.

### Preprocess: SEM/TEM 이미지 보정

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Q` | Original ↔ Processed 보기 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `Q` | Original ↔ Processed 보기 |
<!-- /shortcuts -->


- Median, Destripe(줄무늬 제거), Flatten(배경 평탄화), Denoise(경계를 지키는 노이즈 제거), CLAHE, Auto levels, Contrast, Gamma.
- 필터는 경계 위치를 바꾸지 않으므로, 보정한 이미지(Processed)로 Refine·템플릿 매칭·AI Select를 돌려도 결과 좌표는 원본과 같습니다.
- `Q` 키로 Original과 Processed 보기를 오가고, 설정은 프리셋으로 저장합니다.

### Review: 라벨 품질 검사

<img src="../images/review.png" alt="Review 화면" width="100%">

- 폴더를 열면 백그라운드에서 모든 라벨을 검사해, 중복 박스·너무 작은 박스·이미지 밖으로 나간 박스·빠진 필수 클래스를 찾습니다.
- 이미지 목록에서 문제 있는 이미지만 골라 보고, 검사 결과를 하나씩 따라가며 고칩니다.
- 이미지별로 `Reviewed` / `Needs review` 상태를 남겨 여러 사람이 나눠 검수할 수 있습니다.

### Segmentation: 마스크 라벨링

<img src="../images/segmentation.png" alt="Segmentation 화면" width="100%">

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `1` … `9`, `0` | 칠할 클래스, Erase |
| `Numpad +` / `Numpad -` | 브러시 크기 |
| `B` | 슈퍼픽셀 경계 보이기 / 숨기기 |
| `Enter` / `Esc` | Polygon 완성 / 취소, AI Select 적용 / 버리기 |
| `Ctrl+B`, 더블클릭 (Edit) | 영역 클래스 변경 |
| `Delete` / `Backspace` (Edit) | 선택한 영역 지우기 |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ 단축키**

| 키 | 동작 |
|---|---|
| `1` … `9`, `0` | 칠할 클래스, Erase |
| `Numpad +` / `Numpad -` | 브러시 크기 |
| `B` | 슈퍼픽셀 경계 보이기 / 숨기기 |
| `Enter` / `Esc` | Polygon 완성 / 취소, AI Select 적용 / 버리기 |
| `Ctrl+B`, 더블클릭 (Edit) | 영역 클래스 변경 |
| `Delete` / `Backspace` (Edit) | 선택한 영역 지우기 |
<!-- /shortcuts -->


| 도구 | 동작 |
|---|---|
| **Brush / Erase** | 활성 클래스로 칠하거나 지웁니다 |
| **Polygon** | 꼭짓점을 찍고 `Enter`로 내부를 칠합니다 |
| **Superpixel** | 비슷한 픽셀 덩어리를 클릭·드래그로 한 번에 칠합니다 |
| **AI Select** | EdgeSAM 모델이 클릭한 물체의 마스크를 만들어 줍니다. 점이나 박스를 더해 다듬습니다 |
| **Edit** | 영역을 선택해 클래스를 바꾸거나 지웁니다 |

마스크는 PNG와 JSON으로 저장하고, YOLO-seg · COCO · LabelMe 형식으로도 내보냅니다.

### Inference: YOLO ONNX 모델 추론

- Detection `.onnx` 모델을 불러와 현재 이미지나 폴더 전체를 추론합니다. GPU(WebGPU)를 먼저 쓰고 안 되면 CPU로 자동 전환합니다.
- 결과는 별도 라벨 폴더(`inference-<모델 이름>`)에 저장되어 원래 라벨은 바뀌지 않습니다. 라벨 폴더 탭으로 원본과 비교하며 고칩니다.
- YOLOv5 / YOLOv8+ / NMS 포함(end-to-end) 출력 형식을 지원합니다.

### AI 에이전트 연동 (MCP)

설치본에는 MCP 서버 `easy-labeling-mcp.exe`가 함께 들어 있어, Claude Code · Claude Desktop · Codex · Cursor 같은 AI 에이전트가 열려 있는 앱 창을 조종할 수 있습니다.

- 박스 편집, Refine/Reclass와 검수, 템플릿 매칭과 레이아웃, YOLO 추론, 마스크 편집(AI Select 포함)을 앱의 버튼과 같은 경로로 실행합니다.
- 에이전트가 하는 작업 하나는 Undo 한 단계이고, 폴더 전체를 바꾸는 작업은 사람이 승인해야 합니다. 하단의 `Stop`으로 언제든 멈춥니다.
- 앱 왼쪽의 **MCP** 버튼에서 연결 상태와 에이전트별 등록 방법을 확인하고 복사할 수 있습니다.

Claude Code 등록 예:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## 데이터 형식

라벨은 이미지 폴더 안에 표준 형식으로 저장되므로 학습 파이프라인에 그대로 쓸 수 있습니다.

| 대상 | 위치 |
|---|---|
| Detection 라벨 | `<이미지 폴더>/label/<이미지 이름>.txt` (YOLO) |
| Segmentation 마스크 | `<이미지 폴더>/mask/<이미지 이름>.png`, `.seg.json` |
| 클래스 파일 | `.yaml` (`id: name` 한 줄씩) |
| 검수 상태·도구 설정 | `<이미지 폴더>/.easy-labeling/` |
| 프리셋·레이아웃 | `문서\Easy Labeling\` (데이터셋과 상관없이 공유) |

지원 이미지: JPG, PNG, GIF, TIFF (8bit 회색 TIFF는 네이티브로 빠르게 읽음).

## 단축키

입력칸에 포커스가 있으면 숫자 입력을 방해하지 않도록 대부분의 단축키가 동작하지 않습니다.

| 범위 | 키 | 동작 |
|---|---|---|
| 공통 | `A` / `D` | 이전 / 다음 이미지 |
| 공통 | `Ctrl+S` | 저장 |
| 공통 | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | Undo, Redo |
| 공통 | `Ctrl+Q` | Draw ↔ Edit (Segmentation은 칠하기 도구 ↔ Edit) |
| 공통 | `Q` | Original ↔ Processed 보기 |
| 공통 | `Ctrl+L`, `Shift+1`/`2`/`3` | Label-only view, 배경 흰색 / 검은색 / 회색 |
| 공통 | `Ctrl+H` | 모든 클래스 숨기기 / 보이기 (Segmentation은 마스크 오버레이) |
| 공통 | `Ctrl+1` … `Ctrl+9` | n번째 라벨 폴더로 전환 |
| 공통 | `Esc` | 선택 해제, 진행 중인 입력 취소 |
| 공통 | 마우스 휠, `Alt`/`Ctrl`+드래그 | 확대 / 축소, 화면 이동 |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | 전체 선택, 복사, 붙여넣기 |
| Detection | `Ctrl+B`, 더블클릭 | 클래스 변경 창 |
| Detection | `0` … `9` | 선택한 박스의 클래스 |
| Detection | `Delete` / `Backspace` | 삭제 |
| Detection | 화살표, Shift+화살표 | 1px, 10px 이동 |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | 좌 / 우 / 상 / 하 정렬 |
| Detection | `Alt+Shift+C` / `M` | 열별 / 행별 가운데 정렬 |
| Detection | `Alt+Shift+S` | 행 세트별 열 가운데 정렬 |
| Detection | `Alt+Shift+H` / `V` | 가로 / 세로 균등 분배 |
| Refine | `R` | Refine 탭 열기 / 닫기 |
| Refine | `E` / `Shift+E` | Selected / All boxes 적용 (현재 모드) |
| Refine | `N` / `Shift+N` | 다음 / 이전 검토 대상 |
| Refine | `F` | 승인하고 다음으로 |
| Segmentation | `1` … `9`, `0` | 칠할 클래스, Erase |
| Segmentation | `Numpad +` / `Numpad -` | 브러시 크기 |
| Segmentation | `B` | 슈퍼픽셀 경계 보이기 / 숨기기 |
| Segmentation | `Enter` / `Esc` | Polygon 완성 / 취소, AI Select 적용 / 버리기 |
| Segmentation | `Ctrl+B`, 더블클릭 (Edit) | 영역 클래스 변경 |
| Segmentation | `Delete` / `Backspace` (Edit) | 선택한 영역 지우기 |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | 마우스 휠, `Ctrl`+마우스 휠 | 스크롤, 포인터 기준 확대 / 축소 |

## 개인정보

이미지와 라벨은 내 PC 안에서만 읽고 씁니다. 외부로 전송하지 않으며, 인터넷 연결은 업데이트 확인에만 씁니다.

---

<p align="center">
  이 저장소에는 설치 파일과 업데이트 정보만 있습니다.<br>
  버그 제보와 기능 제안은 <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>에 남겨 주세요.
</p>

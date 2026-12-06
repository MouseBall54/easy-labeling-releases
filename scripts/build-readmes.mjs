// Rebuilds the generated parts of every README: the flag language bar at the top, a shortcut table under
// each feature screenshot and the full shortcut table. English is README.md; the others are docs/README.<lang>.md.
// Edit the prose in the README files themselves and the shortcuts in `rows` below, then run:
//
//   node scripts/build-readmes.mjs
//
// Running it again gives the same files.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(resolve(dirname(fileURLToPath(import.meta.url)), ".."));

const langs = [
  { id: "en", file: "README.md", flag: "us", name: "English" },
  { id: "ko", file: "README.ko.md", flag: "kr", name: "한국어" },
  { id: "ja", file: "README.ja.md", flag: "jp", name: "日本語" },
  { id: "zhCN", file: "README.zh-CN.md", flag: "cn", name: "简体中文" },
  { id: "zhTW", file: "README.zh-TW.md", flag: "tw", name: "繁體中文" },
  { id: "es", file: "README.es.md", flag: "es", name: "Español" },
  { id: "fr", file: "README.fr.md", flag: "fr", name: "Français" },
  { id: "de", file: "README.de.md", flag: "de", name: "Deutsch" },
  { id: "pt", file: "README.pt-BR.md", flag: "br", name: "Português" },
];

const L = (en, ko, ja, zhCN, zhTW, es, fr, de, pt) => ({ en, ko, ja, zhCN, zhTW, es, fr, de, pt });

const text = {
  label: L("Shortcuts", "단축키", "ショートカット", "快捷键", "快速鍵", "Atajos", "Raccourcis", "Tastenkürzel", "Atalhos"),
  heading: L("Keyboard shortcuts", "단축키", "ショートカット一覧", "快捷键", "快速鍵", "Atajos de teclado", "Raccourcis clavier", "Tastenkürzel", "Atalhos de teclado"),
  note: L(
    "Most shortcuts are off while a text field has focus, so they never get in the way of typing numbers.",
    "입력칸에 포커스가 있으면 숫자 입력을 방해하지 않도록 대부분의 단축키가 동작하지 않습니다.",
    "入力欄にフォーカスがあるときは、数値入力の邪魔にならないようほとんどのショートカットは動作しません。",
    "输入框获得焦点时，大多数快捷键不会生效，以免干扰数字输入。",
    "輸入框取得焦點時，大多數快速鍵不會作用，以免干擾數字輸入。",
    "La mayoría de los atajos se desactivan mientras un campo de texto tiene el foco, para no interferir al escribir números.",
    "La plupart des raccourcis sont inactifs lorsqu'un champ de saisie a le focus, pour ne pas gêner la saisie de nombres.",
    "Solange ein Eingabefeld den Fokus hat, sind die meisten Tastenkürzel aus, damit sie die Zahleneingabe nicht stören.",
    "A maioria dos atalhos fica desativada enquanto um campo de texto está em foco, para não atrapalhar a digitação de números."),
  cols: L(["Area", "Key", "Action"], ["범위", "키", "동작"], ["範囲", "キー", "動作"], ["范围", "按键", "作用"], ["範圍", "按鍵", "作用"],
    ["Ámbito", "Tecla", "Acción"], ["Zone", "Touche", "Action"], ["Bereich", "Taste", "Aktion"], ["Área", "Tecla", "Ação"]),
};

const scope = {
  common: L("Common", "공통", "共通", "通用", "通用", "General", "Général", "Allgemein", "Geral"),
  detection: L("Detection", "Detection", "Detection", "Detection", "Detection", "Detection", "Detection", "Detection", "Detection"),
  refine: L("Refine", "Refine", "Refine", "Refine", "Refine", "Refine", "Refine", "Refine", "Refine"),
  segmentation: L("Segmentation", "Segmentation", "Segmentation", "Segmentation", "Segmentation", "Segmentation", "Segmentation", "Segmentation", "Segmentation"),
  template: L("Template Setup", "Template Setup", "Template Setup", "Template Setup", "Template Setup", "Template Setup", "Template Setup", "Template Setup", "Template Setup"),
};

// Keys whose words need translating per language (mouse actions).
const wheel = L("Mouse wheel", "마우스 휠", "マウスホイール", "鼠标滚轮", "滑鼠滾輪", "Rueda del ratón", "Molette", "Mausrad", "Roda do mouse");
const drag = L("drag", "드래그", "ドラッグ", "拖动", "拖曳", "arrastrar", "glisser", "Ziehen", "arrastar");
const dbl = L("double-click", "더블클릭", "ダブルクリック", "双击", "按兩下", "doble clic", "double-clic", "Doppelklick", "clique duplo");
const arrows = L("Arrows", "화살표", "矢印", "方向键", "方向鍵", "Flechas", "Flèches", "Pfeiltasten", "Setas");
const sArrows = L("Shift+arrows", "Shift+화살표", "Shift+矢印", "Shift+方向键", "Shift+方向鍵", "Shift+flechas", "Shift+flèches", "Shift+Pfeiltasten", "Shift+setas");
const inEdit = L("(Edit)", "(Edit)", "（Edit）", "（Edit）", "（Edit）", "(Edit)", "(Edit)", "(Edit)", "(Edit)");

const rows = [
  ["common", () => "`A` / `D`", L("Previous / next image", "이전 / 다음 이미지", "前 / 次の画像", "上一张 / 下一张图像", "上一張 / 下一張影像", "Imagen anterior / siguiente", "Image précédente / suivante", "Vorheriges / nächstes Bild", "Imagem anterior / próxima")],
  ["common", () => "`Ctrl+S`", L("Save", "저장", "保存", "保存", "儲存", "Guardar", "Enregistrer", "Speichern", "Salvar")],
  ["common", () => "`Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z`", L("Undo, redo", "Undo, Redo", "元に戻す、やり直し", "撤销、重做", "復原、重做", "Deshacer, rehacer", "Annuler, rétablir", "Rückgängig, wiederholen", "Desfazer, refazer")],
  ["common", () => "`Ctrl+Q`", L("Draw ↔ Edit (Segmentation: paint tool ↔ Edit)", "Draw ↔ Edit (Segmentation은 칠하기 도구 ↔ Edit)", "Draw ↔ Edit（Segmentation では塗りツール ↔ Edit）", "Draw ↔ Edit（Segmentation 中为涂抹工具 ↔ Edit）", "Draw ↔ Edit（Segmentation 中為塗色工具 ↔ Edit）", "Draw ↔ Edit (Segmentation: herramienta de pintura ↔ Edit)", "Draw ↔ Edit (Segmentation : outil de peinture ↔ Edit)", "Draw ↔ Edit (Segmentation: Malwerkzeug ↔ Edit)", "Draw ↔ Edit (Segmentation: ferramenta de pintura ↔ Edit)")],
  ["common", () => "`Q`", L("Original ↔ Processed view", "Original ↔ Processed 보기", "Original ↔ Processed 表示", "Original ↔ Processed 视图", "Original ↔ Processed 檢視", "Vista Original ↔ Processed", "Vue Original ↔ Processed", "Ansicht Original ↔ Processed", "Visualização Original ↔ Processed")],
  ["common", () => "`Ctrl+L`, `Shift+1`/`2`/`3`", L("Label-only view; white / black / gray background", "Label-only view, 배경 흰색 / 검은색 / 회색", "Label-only view、背景を白 / 黒 / 灰色に", "Label-only view，背景白 / 黑 / 灰", "Label-only view，背景白 / 黑 / 灰", "Vista Label-only; fondo blanco / negro / gris", "Vue Label-only ; fond blanc / noir / gris", "Label-only-Ansicht; Hintergrund weiß / schwarz / grau", "Visualização Label-only; fundo branco / preto / cinza")],
  ["common", () => "`Ctrl+H`", L("Hide / show all classes (Segmentation: mask overlay)", "모든 클래스 숨기기 / 보이기 (Segmentation은 마스크 오버레이)", "全クラスの表示 / 非表示（Segmentation ではマスクのオーバーレイ）", "隐藏 / 显示所有类别（Segmentation 中为掩膜叠加层）", "隱藏 / 顯示所有類別（Segmentation 中為遮罩疊加層）", "Ocultar / mostrar todas las clases (Segmentation: capa de máscara)", "Masquer / afficher toutes les classes (Segmentation : calque des masques)", "Alle Klassen aus- / einblenden (Segmentation: Maskenebene)", "Ocultar / mostrar todas as classes (Segmentation: sobreposição da máscara)")],
  ["common", () => "`Ctrl+1` … `Ctrl+9`", L("Switch to the nth label folder", "n번째 라벨 폴더로 전환", "n 番目のラベルフォルダーに切り替え", "切换到第 n 个标签文件夹", "切換到第 n 個標籤資料夾", "Cambiar a la n-ésima carpeta de etiquetas", "Passer au n-ième dossier d'étiquettes", "Zum n-ten Label-Ordner wechseln", "Mudar para a n-ésima pasta de rótulos")],
  ["common", () => "`Esc`", L("Clear the selection, cancel the current input", "선택 해제, 진행 중인 입력 취소", "選択解除、入力中の操作を取り消し", "取消选择，取消当前输入", "取消選取，取消目前的輸入", "Quitar la selección, cancelar la entrada en curso", "Désélectionner, annuler la saisie en cours", "Auswahl aufheben, laufende Eingabe abbrechen", "Limpar a seleção, cancelar a entrada atual")],
  ["common", (l) => `${wheel[l]}, \`Alt\`/\`Ctrl\`+${drag[l]}`, L("Zoom, pan", "확대 / 축소, 화면 이동", "拡大・縮小、画面移動", "缩放、平移", "縮放、平移", "Zoom, desplazamiento", "Zoom, déplacement", "Zoomen, verschieben", "Zoom, mover a tela")],
  ["detection", () => "`Ctrl+A`, `Ctrl+C`, `Ctrl+V`", L("Select all, copy, paste", "전체 선택, 복사, 붙여넣기", "すべて選択、コピー、貼り付け", "全选、复制、粘贴", "全選、複製、貼上", "Seleccionar todo, copiar, pegar", "Tout sélectionner, copier, coller", "Alles auswählen, kopieren, einfügen", "Selecionar tudo, copiar, colar")],
  ["detection", (l) => `\`Ctrl+B\`, ${dbl[l]}`, L("Class change dialog", "클래스 변경 창", "クラス変更ダイアログ", "修改类别对话框", "變更類別對話框", "Diálogo de cambio de clase", "Fenêtre de changement de classe", "Dialog zum Klassenwechsel", "Janela de troca de classe")],
  ["detection", () => "`0` … `9`", L("Class of the selected boxes", "선택한 박스의 클래스", "選択中のボックスのクラス", "所选框的类别", "所選框的類別", "Clase de las cajas seleccionadas", "Classe des boîtes sélectionnées", "Klasse der ausgewählten Boxen", "Classe das caixas selecionadas")],
  ["detection", () => "`Delete` / `Backspace`", L("Delete", "삭제", "削除", "删除", "刪除", "Eliminar", "Supprimer", "Löschen", "Excluir")],
  ["detection", (l) => `${arrows[l]}, ${sArrows[l]}`, L("Move by 1 px, 10 px", "1px, 10px 이동", "1px、10px 移動", "移动 1px、10px", "移動 1px、10px", "Mover 1 px, 10 px", "Déplacer de 1 px, 10 px", "Um 1 px, 10 px verschieben", "Mover 1 px, 10 px")],
  ["detection", () => "`Alt+Shift+L` / `R` / `T` / `D`", L("Align left / right / top / bottom", "좌 / 우 / 상 / 하 정렬", "左 / 右 / 上 / 下揃え", "左 / 右 / 上 / 下对齐", "靠左 / 靠右 / 靠上 / 靠下對齊", "Alinear a la izquierda / derecha / arriba / abajo", "Aligner à gauche / droite / en haut / en bas", "Links / rechts / oben / unten ausrichten", "Alinhar à esquerda / direita / em cima / embaixo")],
  ["detection", () => "`Alt+Shift+C` / `M`", L("Center by column / by row", "열별 / 행별 가운데 정렬", "列ごと / 行ごとに中央揃え", "按列 / 按行居中对齐", "依欄 / 依列置中對齊", "Centrar por columna / por fila", "Centrer par colonne / par ligne", "Spaltenweise / zeilenweise zentrieren", "Centralizar por coluna / por linha")],
  ["detection", () => "`Alt+Shift+S`", L("Center columns per set of rows", "행 세트별 열 가운데 정렬", "行セットごとに列を中央揃え", "按行组对列居中对齐", "依列組將欄置中對齊", "Centrar columnas por grupo de filas", "Centrer les colonnes par groupe de lignes", "Spalten je Zeilengruppe zentrieren", "Centralizar colunas por grupo de linhas")],
  ["detection", () => "`Alt+Shift+H` / `V`", L("Distribute horizontally / vertically", "가로 / 세로 균등 분배", "横 / 縦に均等配置", "水平 / 垂直均匀分布", "水平 / 垂直平均分布", "Distribuir en horizontal / vertical", "Répartir horizontalement / verticalement", "Horizontal / vertikal verteilen", "Distribuir na horizontal / vertical")],
  ["refine", () => "`R`", L("Open / close the Refine tab", "Refine 탭 열기 / 닫기", "Refine タブを開く / 閉じる", "打开 / 关闭 Refine 选项卡", "開啟 / 關閉 Refine 分頁", "Abrir / cerrar la pestaña Refine", "Ouvrir / fermer l'onglet Refine", "Refine-Reiter öffnen / schließen", "Abrir / fechar a aba Refine")],
  ["refine", () => "`E` / `Shift+E`", L("Apply to Selected / All boxes (current mode)", "Selected / All boxes 적용 (현재 모드)", "Selected / All boxes に適用（現在のモード）", "应用到 Selected / All boxes（当前模式）", "套用到 Selected / All boxes（目前模式）", "Aplicar a Selected / All boxes (modo actual)", "Appliquer à Selected / All boxes (mode actuel)", "Auf Selected / All boxes anwenden (aktueller Modus)", "Aplicar a Selected / All boxes (modo atual)")],
  ["refine", () => "`N` / `Shift+N`", L("Next / previous item to review", "다음 / 이전 검토 대상", "次 / 前のレビュー対象", "下一个 / 上一个待审核项", "下一個 / 上一個待審核項目", "Elemento siguiente / anterior a revisar", "Élément suivant / précédent à relire", "Nächster / vorheriger Prüfpunkt", "Próximo / anterior item a revisar")],
  ["refine", () => "`F`", L("Approve and go to the next", "승인하고 다음으로", "承認して次へ", "批准并前往下一个", "核准並前往下一個", "Aprobar y pasar al siguiente", "Approuver et passer au suivant", "Freigeben und weiter", "Aprovar e ir para o próximo")],
  ["segmentation", () => "`1` … `9`, `0`", L("Paint class, Erase", "칠할 클래스, Erase", "塗るクラス、Erase", "涂抹类别、Erase", "塗色類別、Erase", "Clase de pintura, Erase", "Classe de peinture, Erase", "Malklasse, Erase", "Classe de pintura, Erase")],
  ["segmentation", () => "`Numpad +` / `Numpad -`", L("Brush size", "브러시 크기", "ブラシサイズ", "画笔大小", "筆刷大小", "Tamaño del pincel", "Taille du pinceau", "Pinselgröße", "Tamanho do pincel")],
  ["segmentation", () => "`B`", L("Show / hide superpixel boundaries", "슈퍼픽셀 경계 보이기 / 숨기기", "スーパーピクセル境界の表示 / 非表示", "显示 / 隐藏超像素边界", "顯示 / 隱藏超像素邊界", "Mostrar / ocultar los bordes de superpíxeles", "Afficher / masquer les contours des superpixels", "Superpixel-Grenzen ein- / ausblenden", "Mostrar / ocultar as bordas dos superpixels")],
  ["segmentation", () => "`Enter` / `Esc`", L("Complete / cancel Polygon; apply / discard AI Select", "Polygon 완성 / 취소, AI Select 적용 / 버리기", "Polygon の確定 / 取り消し、AI Select の適用 / 破棄", "完成 / 取消 Polygon，应用 / 放弃 AI Select", "完成 / 取消 Polygon，套用 / 捨棄 AI Select", "Completar / cancelar Polygon; aplicar / descartar AI Select", "Terminer / annuler Polygon ; appliquer / abandonner AI Select", "Polygon abschließen / abbrechen; AI Select übernehmen / verwerfen", "Concluir / cancelar Polygon; aplicar / descartar AI Select")],
  ["segmentation", (l) => `\`Ctrl+B\`, ${dbl[l]} ${inEdit[l]}`, L("Change the region's class", "영역 클래스 변경", "領域のクラスを変更", "修改区域类别", "變更區域類別", "Cambiar la clase de la región", "Changer la classe de la région", "Klasse des Bereichs ändern", "Trocar a classe da região")],
  ["segmentation", (l) => `\`Delete\` / \`Backspace\` ${inEdit[l]}`, L("Delete the selected region", "선택한 영역 지우기", "選択した領域を削除", "删除所选区域", "刪除所選區域", "Eliminar la región seleccionada", "Supprimer la région sélectionnée", "Ausgewählten Bereich löschen", "Excluir a região selecionada")],
  ["template", () => "`Ctrl+Q`", L("Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI", "Template ROI ↔ Edit ROI")],
  ["template", (l) => `${wheel[l]}, \`Ctrl\`+${wheel[l].toLowerCase()}`, L("Scroll, zoom at the pointer", "스크롤, 포인터 기준 확대 / 축소", "スクロール、ポインター位置で拡大・縮小", "滚动、以指针为中心缩放", "捲動、以指標為中心縮放", "Desplazar, zoom en el puntero", "Défiler, zoomer sous le pointeur", "Scrollen, am Zeiger zoomen", "Rolar, zoom no ponteiro")],
];

// Feature screenshots that get a shortcut line, and which rows go on it.
const featureLines = [
  ["images/detection.png", (s) => s === "detection"],
  ["images/refine.png\"", (s) => s === "refine"],
  ["images/template-matching.png", (s) => s === "template"],
  ["images/preprocess.png", (s, i) => i === 4],
  ["images/segmentation.png", (s) => s === "segmentation"],
];

const flagImg = (lang, prefix) => `<img src="${prefix}images/flags/${lang.flag}.png" height="14" alt="">`;
const pathTo = (from, to) => {
  const fromDocs = from.id !== "en";
  if (to.id === "en") return fromDocs ? "../README.md" : "README.md";
  return fromDocs ? to.file : `docs/${to.file}`;
};
const langBar = (cur) => {
  const prefix = cur.id === "en" ? "" : "../";
  const items = langs.map((lang) => lang === cur
    ? `  ${flagImg(lang, prefix)}&nbsp;<b>${lang.name}</b>`
    : `  <a href="${pathTo(cur, lang)}">${flagImg(lang, prefix)}&nbsp;${lang.name}</a>`);
  return `<p align="center">\n${items.join(" &nbsp;·&nbsp;\n")}\n</p>`;
};

for (const lang of langs) {
  const path = lang.id === "en" ? "README.md" : `docs/${lang.file}`;
  let s = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  // Language bar: replace the first <p align="center"> block.
  s = s.replace(/^<p align="center">[\s\S]*?<\/p>/, langBar(lang));
  // Drop shortcut lines from an earlier run, then add one under each feature screenshot.
  s = s.replace(/\n> ⌨️ [^\n]*\n/g, "\n").replace(/\n*<!-- shortcuts -->[\s\S]*?<!-- \/shortcuts -->\n*/g, "\n\n");
  const lines = s.split("\n");
  const out = [];
  for (const line of lines) {
    out.push(line);
    const hit = featureLines.find(([marker]) => line.includes(marker));
    if (!hit) continue;
    const picked = rows.filter(([sc], i) => hit[1](sc, i));
    const [, k2, k3] = text.cols[lang.id];
    out.push("", `<!-- shortcuts -->`, `**⌨️ ${text.label[lang.id]}**`, "", `| ${k2} | ${k3} |`, "|---|---|", ...picked.map(([, keys, desc]) => `| ${keys(lang.id)} | ${desc[lang.id]} |`), `<!-- /shortcuts -->`);
  }
  s = out.join("\n");
  // Full shortcut table replaces the 5th h2 section.
  const h2 = [...s.matchAll(/^## .*$/gm)];
  const [a, b] = [h2[4].index, h2[5].index];
  const [c1, c2, c3] = text.cols[lang.id];
  const table = [`## ${text.heading[lang.id]}`, "", text.note[lang.id], "", `| ${c1} | ${c2} | ${c3} |`, "|---|---|---|",
    ...rows.map(([sc, keys, desc]) => `| ${scope[sc][lang.id]} | ${keys(lang.id)} | ${desc[lang.id]} |`), "", ""].join("\n");
  s = s.slice(0, a) + table + s.slice(b);
  // Image paths from docs/.
  if (lang.id !== "en") s = s.replace(/src="images\//g, 'src="../images/');
  writeFileSync(path, s);
}
console.log("built", langs.length);

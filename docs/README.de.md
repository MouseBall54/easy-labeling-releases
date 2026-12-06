<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md"><img src="../images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <a href="README.zh-TW.md"><img src="../images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../images/flags/fr.png" height="14" alt=""> Français</a> &nbsp;·&nbsp;
  <img src="../images/flags/de.png" height="14" alt=""> <b>Deutsch</b> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Hauptfenster von Easy Labeling" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  Ein <b>Windows-Desktop-Werkzeug zum Annotieren</b> von Bildern wie REM/TEM-Aufnahmen (SEM/TEM) mit Detection-Boxen und Segmentation-Masken.<br>
  Ohne Server: Es liest und schreibt den Bildordner direkt auf Ihrem PC.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ Neueste Version herunterladen</b></a>
</p>

---

## Auf einen Blick

| | |
|---|---|
| **Detection** | YOLO-Boxen zeichnen und bearbeiten, ausrichten, Layouts anwenden, Klassen gesammelt ändern |
| **Refine** | Boxkanten an echte Bildkanten anlegen (Edge), nach Helligkeit umklassifizieren (Reclass), auf das Objekt zentrieren (Recenter) |
| **Template matching** | Ähnliche Objekte über eine Vorlage finden, Layouts platzieren, auf einen ganzen Ordner anwenden |
| **Preprocess** | Filter für SEM/TEM (Destripe, Flatten, Denoise, CLAHE usw.) für ein besser lesbares Processed-Bild |
| **Review** | Prüft auf doppelte, zu kleine und außerhalb liegende Boxen sowie Pflichtklassen, mit Prüfstatus pro Bild |
| **Inference** | Inferenz mit YOLO-ONNX-Modellen (GPU zuerst, automatischer Wechsel auf CPU) |
| **Segmentation** | Masken mit Brush / Erase / Polygon / Superpixel / AI Select (EdgeSAM) |
| **KI-Agenten** | KI-Agenten wie Claude Code steuern die geöffnete App über MCP |

Rechenintensive Bildverarbeitung (Refine, das Processed-Bild, Review-Prüfungen, das Lesen von 8-Bit-Graustufen-TIFFs, Superpixel) läuft in nativem Rust-Code, sodass das Fenster auch bei Tausenden Boxen auf einem Bild flüssig bleibt.

## Installation

1. `EasyLabeling_<Version>_x64-setup.exe` von [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) herunterladen und ausführen.
2. Die Installation erfolgt für Ihr Benutzerkonto, Administratorrechte sind nicht nötig.

- **Voraussetzungen:** Windows 10 / 11 (64 Bit)
- **Offline-Installation:** App, Beispieldatensatz und der WebView2-Offline-Installer sind enthalten; Installation und Betrieb funktionieren ohne Internet.
- **Automatische Updates:** Beim Start wird nach einer neuen Version gesucht und vor der Installation nachgefragt. Bei ungespeicherten Änderungen wird erneut gefragt; ohne Internet wird der Schritt still übersprungen.

Beim ersten Start öffnet **Load Sample** einen Beispieldatensatz (17 Bilder mit Boxen, Masken, Layouts und Vorlagen-Presets), mit dem Sie alle Funktionen sofort ausprobieren können.

---

## Funktionen

### Detection: Annotation mit Boxen

<img src="../images/detection.png" alt="Detection-Ansicht" width="100%">

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Alles auswählen, kopieren, einfügen |
| `Ctrl+B`, Doppelklick | Dialog zum Klassenwechsel |
| `0` … `9` | Klasse der ausgewählten Boxen |
| `Delete` / `Backspace` | Löschen |
| Pfeiltasten, Shift+Pfeiltasten | Um 1 px, 10 px verschieben |
| `Alt+Shift+L` / `R` / `T` / `D` | Links / rechts / oben / unten ausrichten |
| `Alt+Shift+C` / `M` | Spaltenweise / zeilenweise zentrieren |
| `Alt+Shift+S` | Spalten je Zeilengruppe zentrieren |
| `Alt+Shift+H` / `V` | Horizontal / vertikal verteilen |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Alles auswählen, kopieren, einfügen |
| `Ctrl+B`, Doppelklick | Dialog zum Klassenwechsel |
| `0` … `9` | Klasse der ausgewählten Boxen |
| `Delete` / `Backspace` | Löschen |
| Pfeiltasten, Shift+Pfeiltasten | Um 1 px, 10 px verschieben |
| `Alt+Shift+L` / `R` / `T` / `D` | Links / rechts / oben / unten ausrichten |
| `Alt+Shift+C` / `M` | Spaltenweise / zeilenweise zentrieren |
| `Alt+Shift+S` | Spalten je Zeilengruppe zentrieren |
| `Alt+Shift+H` / `V` | Horizontal / vertikal verteilen |
<!-- /shortcuts -->


- Boxen mit `Draw` zeichnen, mit `Edit` verschieben oder in der Größe ändern (Wechsel mit `Ctrl+Q`). Die Zifferntasten `0`–`9` setzen die Klasse der ausgewählten Boxen.
- Der **Annotation Inspector** rechts zeigt die Anzahl pro Klasse, wählt eine ganze Klasse auf einmal aus und nimmt genaue Koordinaten und Größen an.
- Der Reiter **Transform** richtet viele Boxen gemeinsam aus, verteilt, verschiebt und skaliert sie und wendet gespeicherte Box-Layouts an.
- Kopieren/Einfügen, `Ctrl+Z` / `Ctrl+Y` zum Rückgängigmachen und Wiederholen, Pfeiltasten für Feinbewegungen.
- Über die Label-Ordner-Reiter wechseln Sie zwischen mehreren Label-Ordnern, etwa den ursprünglichen Labels und Inferenzergebnissen.

### Refine: Boxen an echte Kanten anlegen

<img src="../images/refine.png" alt="Refine-Arbeitsbereich" width="100%">

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `R` | Refine-Reiter öffnen / schließen |
| `E` / `Shift+E` | Auf Selected / All boxes anwenden (aktueller Modus) |
| `N` / `Shift+N` | Nächster / vorheriger Prüfpunkt |
| `F` | Freigeben und weiter |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `R` | Refine-Reiter öffnen / schließen |
| `E` / `Shift+E` | Auf Selected / All boxes anwenden (aktueller Modus) |
| `N` / `Shift+N` | Nächster / vorheriger Prüfpunkt |
| `F` | Freigeben und weiter |
<!-- /shortcuts -->


Grob von Hand gezeichnete Boxen werden an die tatsächlichen Kanten im Bild angepasst.

- **Edge:** verschiebt jede Seite der Box zum deutlichsten Helligkeitswechsel. Benachbarte Boxen werden umgangen, aus der Reihe fallende Zeilen oder Spalten markiert.
- **Reclass:** ändert die Klasse anhand von Helligkeitsregeln innerhalb der Box.
- **Recenter:** behält die Größe bei und verschiebt die Box in die Mitte des Objekts.
- Auf ausgewählte Boxen, alle Boxen, eine Klasse oder **einen ganzen Ordner** anwenden und zweifelhafte Ergebnisse anschließend in Review einzeln prüfen und freigeben.

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

Das **Refine Lab** stellt Einstellungen an echten Boxen als Testfällen ein. Für jede Seite zeigt es den Suchbereich, das Helligkeitsprofil, die Änderungskurve und den Grund für die gewählte Position, sodass Sie Regeln und Presets pro Klasse mit Blick auf das Ergebnis erstellen.

### Template matching und Layouts

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Mausrad, `Ctrl`+mausrad | Scrollen, am Zeiger zoomen |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Mausrad, `Ctrl`+mausrad | Scrollen, am Zeiger zoomen |
<!-- /shortcuts -->


- Einen Bereich als Vorlage markieren: Jedes ähnliche Objekt wird zur Box (**Multiple Boxes**).
- Oder ein Ankerobjekt finden und ein gespeichertes Box-Layout in einem Schritt darum platzieren (**Best Match + Layout**), praktisch bei sich wiederholenden Mustern.
- Vor dem Anwenden in der Vorschau prüfen, als Preset speichern und **auf einen ganzen Ordner anwenden**.

### Preprocess: Korrektur von SEM/TEM-Bildern

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Q` | Ansicht Original ↔ Processed |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `Q` | Ansicht Original ↔ Processed |
<!-- /shortcuts -->


- Median, Destripe (Streifenentfernung), Flatten (Hintergrundausgleich), Denoise (kantenerhaltend), CLAHE, Auto levels, Contrast, Gamma.
- Die Filter verschieben keine Kanten; Refine, Template matching und AI Select liefern auf dem Processed-Bild dieselben Koordinaten wie auf dem Original.
- `Q` wechselt zwischen Original und Processed; Einstellungen werden als Presets gespeichert.

### Review: Qualitätsprüfung der Labels

<img src="../images/review.png" alt="Review-Ansicht" width="100%">

- Beim Öffnen eines Ordners werden alle Labels im Hintergrund auf doppelte, zu kleine und außerhalb des Bildes liegende Boxen sowie fehlende Pflichtklassen geprüft.
- Die Bildliste auf Bilder mit Befunden filtern und die Befunde nacheinander abarbeiten.
- Jedes Bild als `Reviewed` oder `Needs review` markieren, um die Prüfung auf mehrere Personen zu verteilen.

### Segmentation: Annotation mit Masken

<img src="../images/segmentation.png" alt="Segmentation-Ansicht" width="100%">

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `1` … `9`, `0` | Malklasse, Erase |
| `Numpad +` / `Numpad -` | Pinselgröße |
| `B` | Superpixel-Grenzen ein- / ausblenden |
| `Enter` / `Esc` | Polygon abschließen / abbrechen; AI Select übernehmen / verwerfen |
| `Ctrl+B`, Doppelklick (Edit) | Klasse des Bereichs ändern |
| `Delete` / `Backspace` (Edit) | Ausgewählten Bereich löschen |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Tastenkürzel**

| Taste | Aktion |
|---|---|
| `1` … `9`, `0` | Malklasse, Erase |
| `Numpad +` / `Numpad -` | Pinselgröße |
| `B` | Superpixel-Grenzen ein- / ausblenden |
| `Enter` / `Esc` | Polygon abschließen / abbrechen; AI Select übernehmen / verwerfen |
| `Ctrl+B`, Doppelklick (Edit) | Klasse des Bereichs ändern |
| `Delete` / `Backspace` (Edit) | Ausgewählten Bereich löschen |
<!-- /shortcuts -->


| Werkzeug | Funktion |
|---|---|
| **Brush / Erase** | Malt mit der aktiven Klasse oder radiert |
| **Polygon** | Eckpunkte anklicken, `Enter` füllt das Innere |
| **Superpixel** | Malt Gruppen ähnlicher Pixel per Klick oder Ziehen |
| **AI Select** | Das EdgeSAM-Modell erzeugt die Maske des angeklickten Objekts; Punkte oder Boxen verfeinern sie |
| **Edit** | Wählt Bereiche aus, um ihre Klasse zu ändern oder sie zu löschen |

Masken werden als PNG und JSON gespeichert und lassen sich auch als YOLO-seg, COCO und LabelMe exportieren.

### Inference: YOLO-ONNX-Modelle

- Ein Detection-Modell im `.onnx`-Format laden und auf das aktuelle Bild oder den ganzen Ordner anwenden. Zuerst wird die GPU (WebGPU) genutzt, bei Bedarf automatisch die CPU.
- Ergebnisse landen in einem eigenen Label-Ordner (`inference-<Modellname>`), die ursprünglichen Labels bleiben unverändert. Über die Label-Ordner-Reiter vergleichen und korrigieren.
- Unterstützt die Ausgabeformate YOLOv5, YOLOv8+ und mit integriertem NMS (end-to-end).

### KI-Agenten (MCP)

Der Installer enthält den MCP-Server `easy-labeling-mcp.exe`, damit KI-Agenten wie Claude Code, Claude Desktop, Codex und Cursor das geöffnete App-Fenster steuern können.

- Boxbearbeitung, Refine/Reclass und Prüfung, Template matching und Layouts, YOLO-Inferenz und Maskenbearbeitung (einschließlich AI Select) laufen über dieselben Wege wie die Schaltflächen der App.
- Jede Agentenaktion ist ein Rückgängig-Schritt, ordnerweite Änderungen brauchen Ihre Zustimmung, und die Schaltfläche `Stop` unten hält den Agenten jederzeit an.
- Die Schaltfläche **MCP** links zeigt den Verbindungsstatus und kopiert die Einrichtung für jede Agenten-App.

Einrichtung in Claude Code:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## Datenformate

Labels werden in Standardformaten im Bildordner gespeichert und sind direkt für Ihre Trainingspipeline nutzbar.

| Was | Wo |
|---|---|
| Detection-Labels | `<Bildordner>/label/<Bildname>.txt` (YOLO) |
| Segmentation-Masken | `<Bildordner>/mask/<Bildname>.png`, `.seg.json` |
| Klassendateien | `.yaml` (ein `id: name` pro Zeile) |
| Prüfstatus und Werkzeugeinstellungen | `<Bildordner>/.easy-labeling/` |
| Presets und Layouts | `Dokumente\Easy Labeling\` (für alle Datensätze gemeinsam) |

Unterstützte Bilder: JPG, PNG, GIF, TIFF (8-Bit-Graustufen-TIFFs werden nativ und schnell gelesen).

## Tastenkürzel

Solange ein Eingabefeld den Fokus hat, sind die meisten Tastenkürzel aus, damit sie die Zahleneingabe nicht stören.

| Bereich | Taste | Aktion |
|---|---|---|
| Allgemein | `A` / `D` | Vorheriges / nächstes Bild |
| Allgemein | `Ctrl+S` | Speichern |
| Allgemein | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | Rückgängig, wiederholen |
| Allgemein | `Ctrl+Q` | Draw ↔ Edit (Segmentation: Malwerkzeug ↔ Edit) |
| Allgemein | `Q` | Ansicht Original ↔ Processed |
| Allgemein | `Ctrl+L`, `Shift+1`/`2`/`3` | Label-only-Ansicht; Hintergrund weiß / schwarz / grau |
| Allgemein | `Ctrl+H` | Alle Klassen aus- / einblenden (Segmentation: Maskenebene) |
| Allgemein | `Ctrl+1` … `Ctrl+9` | Zum n-ten Label-Ordner wechseln |
| Allgemein | `Esc` | Auswahl aufheben, laufende Eingabe abbrechen |
| Allgemein | Mausrad, `Alt`/`Ctrl`+Ziehen | Zoomen, verschieben |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Alles auswählen, kopieren, einfügen |
| Detection | `Ctrl+B`, Doppelklick | Dialog zum Klassenwechsel |
| Detection | `0` … `9` | Klasse der ausgewählten Boxen |
| Detection | `Delete` / `Backspace` | Löschen |
| Detection | Pfeiltasten, Shift+Pfeiltasten | Um 1 px, 10 px verschieben |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | Links / rechts / oben / unten ausrichten |
| Detection | `Alt+Shift+C` / `M` | Spaltenweise / zeilenweise zentrieren |
| Detection | `Alt+Shift+S` | Spalten je Zeilengruppe zentrieren |
| Detection | `Alt+Shift+H` / `V` | Horizontal / vertikal verteilen |
| Refine | `R` | Refine-Reiter öffnen / schließen |
| Refine | `E` / `Shift+E` | Auf Selected / All boxes anwenden (aktueller Modus) |
| Refine | `N` / `Shift+N` | Nächster / vorheriger Prüfpunkt |
| Refine | `F` | Freigeben und weiter |
| Segmentation | `1` … `9`, `0` | Malklasse, Erase |
| Segmentation | `Numpad +` / `Numpad -` | Pinselgröße |
| Segmentation | `B` | Superpixel-Grenzen ein- / ausblenden |
| Segmentation | `Enter` / `Esc` | Polygon abschließen / abbrechen; AI Select übernehmen / verwerfen |
| Segmentation | `Ctrl+B`, Doppelklick (Edit) | Klasse des Bereichs ändern |
| Segmentation | `Delete` / `Backspace` (Edit) | Ausgewählten Bereich löschen |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | Mausrad, `Ctrl`+mausrad | Scrollen, am Zeiger zoomen |

## Datenschutz

Bilder und Labels werden nur auf Ihrem PC gelesen und geschrieben. Es wird nichts nach außen gesendet; die Internetverbindung dient nur der Suche nach Updates.

---

<p align="center">
  Dieses Repository enthält nur die Installer und die Update-Informationen.<br>
  Fehler und Vorschläge bitte unter <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a> melden.
</p>

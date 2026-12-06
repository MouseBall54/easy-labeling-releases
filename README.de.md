<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <b>Deutsch</b> ·
  <a href="README.pt-BR.md">Português</a>
</p>

<p align="center">
  <img src="images/main.png" alt="Hauptfenster von Easy Labeling" width="100%">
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

<img src="images/detection.png" alt="Detection-Ansicht" width="100%">

- Boxen mit `Draw` zeichnen, mit `Edit` verschieben oder in der Größe ändern (Wechsel mit `Ctrl+Q`). Die Zifferntasten `0`–`9` setzen die Klasse der ausgewählten Boxen.
- Der **Annotation Inspector** rechts zeigt die Anzahl pro Klasse, wählt eine ganze Klasse auf einmal aus und nimmt genaue Koordinaten und Größen an.
- Der Reiter **Transform** richtet viele Boxen gemeinsam aus, verteilt, verschiebt und skaliert sie und wendet gespeicherte Box-Layouts an.
- Kopieren/Einfügen, `Ctrl+Z` / `Ctrl+Y` zum Rückgängigmachen und Wiederholen, Pfeiltasten für Feinbewegungen.
- Über die Label-Ordner-Reiter wechseln Sie zwischen mehreren Label-Ordnern, etwa den ursprünglichen Labels und Inferenzergebnissen.

### Refine: Boxen an echte Kanten anlegen

<img src="images/refine.png" alt="Refine-Arbeitsbereich" width="100%">

Grob von Hand gezeichnete Boxen werden an die tatsächlichen Kanten im Bild angepasst.

- **Edge:** verschiebt jede Seite der Box zum deutlichsten Helligkeitswechsel. Benachbarte Boxen werden umgangen, aus der Reihe fallende Zeilen oder Spalten markiert.
- **Reclass:** ändert die Klasse anhand von Helligkeitsregeln innerhalb der Box.
- **Recenter:** behält die Größe bei und verschiebt die Box in die Mitte des Objekts.
- Auf ausgewählte Boxen, alle Boxen, eine Klasse oder **einen ganzen Ordner** anwenden und zweifelhafte Ergebnisse anschließend in Review einzeln prüfen und freigeben.

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

Das **Refine Lab** stellt Einstellungen an echten Boxen als Testfällen ein. Für jede Seite zeigt es den Suchbereich, das Helligkeitsprofil, die Änderungskurve und den Grund für die gewählte Position, sodass Sie Regeln und Presets pro Klasse mit Blick auf das Ergebnis erstellen.

### Template matching und Layouts

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

- Einen Bereich als Vorlage markieren: Jedes ähnliche Objekt wird zur Box (**Multiple Boxes**).
- Oder ein Ankerobjekt finden und ein gespeichertes Box-Layout in einem Schritt darum platzieren (**Best Match + Layout**), praktisch bei sich wiederholenden Mustern.
- Vor dem Anwenden in der Vorschau prüfen, als Preset speichern und **auf einen ganzen Ordner anwenden**.

### Preprocess: Korrektur von SEM/TEM-Bildern

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

- Median, Destripe (Streifenentfernung), Flatten (Hintergrundausgleich), Denoise (kantenerhaltend), CLAHE, Auto levels, Contrast, Gamma.
- Die Filter verschieben keine Kanten; Refine, Template matching und AI Select liefern auf dem Processed-Bild dieselben Koordinaten wie auf dem Original.
- `Q` wechselt zwischen Original und Processed; Einstellungen werden als Presets gespeichert.

### Review: Qualitätsprüfung der Labels

<img src="images/review.png" alt="Review-Ansicht" width="100%">

- Beim Öffnen eines Ordners werden alle Labels im Hintergrund auf doppelte, zu kleine und außerhalb des Bildes liegende Boxen sowie fehlende Pflichtklassen geprüft.
- Die Bildliste auf Bilder mit Befunden filtern und die Befunde nacheinander abarbeiten.
- Jedes Bild als `Reviewed` oder `Needs review` markieren, um die Prüfung auf mehrere Personen zu verteilen.

### Segmentation: Annotation mit Masken

<img src="images/segmentation.png" alt="Segmentation-Ansicht" width="100%">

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

## Häufige Tastenkürzel

| Taste | Aktion |
|---|---|
| `A` / `D` | Vorheriges / nächstes Bild |
| `Ctrl+S` | Speichern |
| `Ctrl+Z` / `Ctrl+Y` | Rückgängig / Wiederholen |
| `Ctrl+Q` | Draw ↔ Edit (Segmentation: Malwerkzeug ↔ Edit) |
| `Q` | Ansicht Original ↔ Processed |
| Mausrad, `Alt`/`Ctrl+Ziehen` | Zoomen, Verschieben |
| `0`–`9` | Klasse der ausgewählten Boxen (Segmentation: Malklasse, `0` radiert) |
| Pfeiltasten, `Shift+Pfeiltasten` | Boxen um 1 px, 10 px verschieben |
| `R` | Refine-Reiter öffnen/schließen |
| `E` / `Shift+E` | Refine auf ausgewählte / alle Boxen anwenden |
| `N` / `F` | Nächster Prüfpunkt / freigeben und weiter |
| `Enter` / `Esc` | Polygon und AI Select übernehmen / abbrechen |

## Datenschutz

Bilder und Labels werden nur auf Ihrem PC gelesen und geschrieben. Es wird nichts nach außen gesendet; die Internetverbindung dient nur der Suche nach Updates.

---

<p align="center">
  Dieses Repository enthält nur die Installer und die Update-Informationen.<br>
  Fehler und Vorschläge bitte unter <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a> melden.
</p>

<p align="center">
  <a href="../README.md"><img src="../images/flags/us.png" height="14" alt=""> English</a> &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../images/flags/kr.png" height="14" alt=""> 한국어</a> &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../images/flags/jp.png" height="14" alt=""> 日本語</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md"><img src="../images/flags/cn.png" height="14" alt=""> 简体中文</a> &nbsp;·&nbsp;
  <a href="README.zh-TW.md"><img src="../images/flags/tw.png" height="14" alt=""> 繁體中文</a> &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../images/flags/es.png" height="14" alt=""> Español</a> &nbsp;·&nbsp;
  <img src="../images/flags/fr.png" height="14" alt=""> <b>Français</b> &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../images/flags/de.png" height="14" alt=""> Deutsch</a> &nbsp;·&nbsp;
  <a href="README.pt-BR.md"><img src="../images/flags/br.png" height="14" alt=""> Português</a>
</p>

<p align="center">
  <img src="../images/main.png" alt="Fenêtre principale d'Easy Labeling" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  <b>Outil d'annotation de bureau pour Windows</b> qui ajoute des boîtes Detection et des masques Segmentation à des images comme les micrographies MEB/MET (SEM/TEM).<br>
  Sans serveur : il lit et écrit directement le dossier d'images de votre PC.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ Télécharger la dernière version</b></a>
</p>

---

## En bref

| | |
|---|---|
| **Detection** | Dessiner et modifier des boîtes YOLO, les aligner, appliquer des dispositions, changer les classes en lot |
| **Refine** | Caler les bords des boîtes sur les contours réels de l'image (Edge), reclasser selon la luminosité (Reclass), recentrer sur l'objet (Recenter) |
| **Template matching** | Trouver des objets similaires à partir d'un modèle, placer des dispositions, l'exécuter sur tout un dossier |
| **Preprocess** | Filtres pour SEM/TEM (Destripe, Flatten, Denoise, CLAHE, etc.) pour une image Processed plus lisible |
| **Review** | Contrôle des doublons, des boîtes trop petites, hors de l'image et des classes obligatoires, avec un statut de relecture par image |
| **Inference** | Inférence de modèles YOLO ONNX (GPU d'abord, bascule automatique sur le CPU) |
| **Segmentation** | Masques avec Brush / Erase / Polygon / Superpixel / AI Select (EdgeSAM) |
| **Agents IA** | Des agents IA comme Claude Code pilotent l'application ouverte via MCP |

Les traitements lourds (Refine, l'image Processed, les contrôles Review, le décodage des TIFF en niveaux de gris 8 bits, les Superpixels) s'exécutent en code Rust natif : la fenêtre reste réactive même avec des milliers de boîtes sur une image.

## Installation

1. Téléchargez `EasyLabeling_<version>_x64-setup.exe` depuis [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) et lancez-le.
2. L'installation se fait pour votre compte utilisateur, sans droits d'administrateur.

- **Configuration requise :** Windows 10 / 11 (64 bits)
- **Installation hors ligne :** l'application, un jeu de données d'exemple et l'installateur hors ligne de WebView2 sont inclus ; l'installation et l'utilisation se font sans internet.
- **Mises à jour automatiques :** au démarrage, l'application recherche une nouvelle version et demande avant de l'installer. Elle redemande s'il y a des modifications non enregistrées et ignore discrètement l'étape sans internet.

Au premier lancement, **Load Sample** ouvre un jeu de données d'exemple (17 images avec boîtes, masques, dispositions et préréglages de modèle) pour essayer toutes les fonctions tout de suite.

---

## Fonctions

### Detection : annotation par boîtes

<img src="../images/detection.png" alt="Vue Detection" width="100%">

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Tout sélectionner, copier, coller |
| `Ctrl+B`, double-clic | Fenêtre de changement de classe |
| `0` … `9` | Classe des boîtes sélectionnées |
| `Delete` / `Backspace` | Supprimer |
| Flèches, Shift+flèches | Déplacer de 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Aligner à gauche / droite / en haut / en bas |
| `Alt+Shift+C` / `M` | Centrer par colonne / par ligne |
| `Alt+Shift+S` | Centrer les colonnes par groupe de lignes |
| `Alt+Shift+H` / `V` | Répartir horizontalement / verticalement |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Tout sélectionner, copier, coller |
| `Ctrl+B`, double-clic | Fenêtre de changement de classe |
| `0` … `9` | Classe des boîtes sélectionnées |
| `Delete` / `Backspace` | Supprimer |
| Flèches, Shift+flèches | Déplacer de 1 px, 10 px |
| `Alt+Shift+L` / `R` / `T` / `D` | Aligner à gauche / droite / en haut / en bas |
| `Alt+Shift+C` / `M` | Centrer par colonne / par ligne |
| `Alt+Shift+S` | Centrer les colonnes par groupe de lignes |
| `Alt+Shift+H` / `V` | Répartir horizontalement / verticalement |
<!-- /shortcuts -->


- Dessinez des boîtes avec `Draw`, déplacez-les ou redimensionnez-les avec `Edit` (bascule avec `Ctrl+Q`). Les touches `0`–`9` définissent la classe des boîtes sélectionnées.
- L'**Annotation Inspector** à droite affiche le nombre par classe, sélectionne une classe entière d'un coup et accepte des coordonnées et tailles exactes.
- L'onglet **Transform** aligne, répartit, déplace et redimensionne plusieurs boîtes ensemble, et applique des dispositions de boîtes enregistrées.
- Copier/coller, `Ctrl+Z` / `Ctrl+Y` pour annuler et rétablir, flèches pour les déplacements fins.
- Les onglets de dossiers d'étiquettes basculent entre plusieurs dossiers, comme les étiquettes d'origine et les résultats d'inférence.

### Refine : caler les boîtes sur les vrais contours

<img src="../images/refine.png" alt="Espace de travail Refine" width="100%">

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `R` | Ouvrir / fermer l'onglet Refine |
| `E` / `Shift+E` | Appliquer à Selected / All boxes (mode actuel) |
| `N` / `Shift+N` | Élément suivant / précédent à relire |
| `F` | Approuver et passer au suivant |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `R` | Ouvrir / fermer l'onglet Refine |
| `E` / `Shift+E` | Appliquer à Selected / All boxes (mode actuel) |
| `N` / `Shift+N` | Élément suivant / précédent à relire |
| `F` | Approuver et passer au suivant |
<!-- /shortcuts -->


Les boîtes tracées grossièrement à la main sont ajustées aux contours réels de l'image.

- **Edge :** déplace chaque côté de la boîte vers le changement de luminosité le plus net. Évite les boîtes voisines et signale les lignes ou colonnes mal alignées.
- **Reclass :** change la classe selon des règles de luminosité à l'intérieur de la boîte.
- **Recenter :** garde la taille et déplace la boîte au centre de l'objet.
- Lancez-le sur les boîtes sélectionnées, toutes les boîtes, une classe ou **tout un dossier**, puis vérifiez et approuvez un par un les résultats douteux dans Review.

<img src="../images/refine-lab.png" alt="Refine Lab" width="100%">

Le **Refine Lab** règle les paramètres sur de vraies boîtes prises comme cas de test. Pour chaque côté, il montre la zone de recherche, le profil de luminosité, la courbe de variation et la raison du choix de cette position, pour construire des règles et préréglages par classe en voyant le résultat.

### Template matching et dispositions

<img src="../images/template-matching.png" alt="Template Matching Setup" width="100%">

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Molette, `Ctrl`+molette | Défiler, zoomer sous le pointeur |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Molette, `Ctrl`+molette | Défiler, zoomer sous le pointeur |
<!-- /shortcuts -->


- Désignez une zone comme modèle : chaque objet similaire devient une boîte (**Multiple Boxes**).
- Ou trouvez un objet de référence et placez autour de lui une disposition de boîtes enregistrée en une seule étape (**Best Match + Layout**), utile pour les motifs répétés.
- Prévisualisez avant d'appliquer, enregistrez un préréglage et **exécutez-le sur tout un dossier**.

### Preprocess : correction des images SEM/TEM

<img src="../images/preprocess.png" alt="Image Preprocessing" width="100%">

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Q` | Vue Original ↔ Processed |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `Q` | Vue Original ↔ Processed |
<!-- /shortcuts -->


- Median, Destripe (suppression des stries), Flatten (aplanissement du fond), Denoise (préservant les contours), CLAHE, Auto levels, Contrast, Gamma.
- Les filtres conservent la position des contours : Refine, le template matching et AI Select sur l'image Processed donnent les mêmes coordonnées que sur l'original.
- `Q` bascule entre Original et Processed ; les réglages s'enregistrent en préréglages.

### Review : contrôle qualité des étiquettes

<img src="../images/review.png" alt="Vue Review" width="100%">

- À l'ouverture d'un dossier, toutes les étiquettes sont contrôlées en arrière-plan : boîtes en double, trop petites, hors de l'image et classes obligatoires manquantes.
- Filtrez la liste sur les images à problème et parcourez les constats un par un.
- Marquez chaque image `Reviewed` ou `Needs review` pour répartir la relecture entre plusieurs personnes.

### Segmentation : annotation par masques

<img src="../images/segmentation.png" alt="Vue Segmentation" width="100%">

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `1` … `9`, `0` | Classe de peinture, Erase |
| `Numpad +` / `Numpad -` | Taille du pinceau |
| `B` | Afficher / masquer les contours des superpixels |
| `Enter` / `Esc` | Terminer / annuler Polygon ; appliquer / abandonner AI Select |
| `Ctrl+B`, double-clic (Edit) | Changer la classe de la région |
| `Delete` / `Backspace` (Edit) | Supprimer la région sélectionnée |
<!-- /shortcuts -->

<!-- shortcuts -->
**⌨️ Raccourcis**

| Touche | Action |
|---|---|
| `1` … `9`, `0` | Classe de peinture, Erase |
| `Numpad +` / `Numpad -` | Taille du pinceau |
| `B` | Afficher / masquer les contours des superpixels |
| `Enter` / `Esc` | Terminer / annuler Polygon ; appliquer / abandonner AI Select |
| `Ctrl+B`, double-clic (Edit) | Changer la classe de la région |
| `Delete` / `Backspace` (Edit) | Supprimer la région sélectionnée |
<!-- /shortcuts -->


| Outil | Rôle |
|---|---|
| **Brush / Erase** | Peint avec la classe active ou efface |
| **Polygon** | Cliquez les sommets ; `Enter` remplit l'intérieur |
| **Superpixel** | Peint des groupes de pixels similaires d'un clic ou en glissant |
| **AI Select** | Le modèle EdgeSAM crée le masque de l'objet cliqué ; ajoutez des points ou des boîtes pour l'affiner |
| **Edit** | Sélectionne des régions pour changer leur classe ou les supprimer |

Les masques sont enregistrés en PNG et JSON et s'exportent aussi en YOLO-seg, COCO et LabelMe.

### Inference : modèles YOLO ONNX

- Chargez un modèle `.onnx` de Detection et lancez-le sur l'image courante ou tout le dossier. Le GPU (WebGPU) est utilisé d'abord, avec bascule automatique sur le CPU.
- Les résultats vont dans un dossier d'étiquettes séparé (`inference-<nom du modèle>`) : les étiquettes d'origine restent intactes. Comparez et corrigez-les via les onglets de dossiers d'étiquettes.
- Prend en charge les formats de sortie YOLOv5, YOLOv8+ et avec NMS intégré (end-to-end).

### Agents IA (MCP)

L'installateur inclut le serveur MCP `easy-labeling-mcp.exe`, pour que des agents IA comme Claude Code, Claude Desktop, Codex et Cursor pilotent la fenêtre ouverte de l'application.

- L'édition des boîtes, Refine/Reclass et la relecture, le template matching et les dispositions, l'inférence YOLO et l'édition des masques (y compris AI Select) passent par les mêmes chemins que les boutons de l'application.
- Chaque action de l'agent est une étape d'annulation, les changements sur tout un dossier demandent votre accord, et le bouton `Stop` en bas arrête l'agent à tout moment.
- Le bouton **MCP** à gauche affiche l'état de la connexion et copie la configuration pour chaque application d'agent.

Configuration dans Claude Code :

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## Formats de données

Les étiquettes sont enregistrées dans des formats standard à l'intérieur du dossier d'images, prêtes pour votre chaîne d'entraînement.

| Quoi | Où |
|---|---|
| Étiquettes Detection | `<dossier d'images>/label/<nom de l'image>.txt` (YOLO) |
| Masques Segmentation | `<dossier d'images>/mask/<nom de l'image>.png`, `.seg.json` |
| Fichiers de classes | `.yaml` (un `id: name` par ligne) |
| Statut de relecture et réglages | `<dossier d'images>/.easy-labeling/` |
| Préréglages et dispositions | `Documents\Easy Labeling\` (partagés entre jeux de données) |

Images prises en charge : JPG, PNG, GIF, TIFF (les TIFF en niveaux de gris 8 bits sont décodés nativement et rapidement).

## Raccourcis clavier

La plupart des raccourcis sont inactifs lorsqu'un champ de saisie a le focus, pour ne pas gêner la saisie de nombres.

| Zone | Touche | Action |
|---|---|---|
| Général | `A` / `D` | Image précédente / suivante |
| Général | `Ctrl+S` | Enregistrer |
| Général | `Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z` | Annuler, rétablir |
| Général | `Ctrl+Q` | Draw ↔ Edit (Segmentation : outil de peinture ↔ Edit) |
| Général | `Q` | Vue Original ↔ Processed |
| Général | `Ctrl+L`, `Shift+1`/`2`/`3` | Vue Label-only ; fond blanc / noir / gris |
| Général | `Ctrl+H` | Masquer / afficher toutes les classes (Segmentation : calque des masques) |
| Général | `Ctrl+1` … `Ctrl+9` | Passer au n-ième dossier d'étiquettes |
| Général | `Esc` | Désélectionner, annuler la saisie en cours |
| Général | Molette, `Alt`/`Ctrl`+glisser | Zoom, déplacement |
| Detection | `Ctrl+A`, `Ctrl+C`, `Ctrl+V` | Tout sélectionner, copier, coller |
| Detection | `Ctrl+B`, double-clic | Fenêtre de changement de classe |
| Detection | `0` … `9` | Classe des boîtes sélectionnées |
| Detection | `Delete` / `Backspace` | Supprimer |
| Detection | Flèches, Shift+flèches | Déplacer de 1 px, 10 px |
| Detection | `Alt+Shift+L` / `R` / `T` / `D` | Aligner à gauche / droite / en haut / en bas |
| Detection | `Alt+Shift+C` / `M` | Centrer par colonne / par ligne |
| Detection | `Alt+Shift+S` | Centrer les colonnes par groupe de lignes |
| Detection | `Alt+Shift+H` / `V` | Répartir horizontalement / verticalement |
| Refine | `R` | Ouvrir / fermer l'onglet Refine |
| Refine | `E` / `Shift+E` | Appliquer à Selected / All boxes (mode actuel) |
| Refine | `N` / `Shift+N` | Élément suivant / précédent à relire |
| Refine | `F` | Approuver et passer au suivant |
| Segmentation | `1` … `9`, `0` | Classe de peinture, Erase |
| Segmentation | `Numpad +` / `Numpad -` | Taille du pinceau |
| Segmentation | `B` | Afficher / masquer les contours des superpixels |
| Segmentation | `Enter` / `Esc` | Terminer / annuler Polygon ; appliquer / abandonner AI Select |
| Segmentation | `Ctrl+B`, double-clic (Edit) | Changer la classe de la région |
| Segmentation | `Delete` / `Backspace` (Edit) | Supprimer la région sélectionnée |
| Template Setup | `Ctrl+Q` | Template ROI ↔ Edit ROI |
| Template Setup | Molette, `Ctrl`+molette | Défiler, zoomer sous le pointeur |

## Confidentialité

Les images et étiquettes sont lues et écrites uniquement sur votre PC. Rien n'est envoyé à l'extérieur ; la connexion internet sert uniquement à rechercher les mises à jour.

---

<p align="center">
  Ce dépôt contient uniquement les installateurs et les informations de mise à jour.<br>
  Signalez les bugs et suggestions dans <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

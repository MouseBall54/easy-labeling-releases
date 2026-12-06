<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <b>Português</b>
</p>

<p align="center">
  <img src="images/main.png" alt="Janela principal do Easy Labeling" width="100%">
</p>

<h1 align="center">Easy Labeling</h1>

<p align="center">
  <b>Ferramenta de rotulagem para desktop Windows</b> que adiciona caixas de Detection e máscaras de Segmentation a imagens como micrografias SEM/TEM.<br>
  Sem servidor: lê e grava diretamente a pasta de imagens do seu PC.
</p>

<p align="center">
  <a href="https://github.com/MouseBall54/easy-labeling-releases/releases/latest"><b>⬇ Baixar a versão mais recente</b></a>
</p>

---

## Visão geral

| | |
|---|---|
| **Detection** | Desenhar e editar caixas YOLO, alinhar, aplicar layouts, alterar classes em lote |
| **Refine** | Ajustar as bordas das caixas às bordas reais da imagem (Edge), reclassificar pelo brilho (Reclass), centralizar no objeto (Recenter) |
| **Template matching** | Encontrar objetos semelhantes a partir de um modelo, posicionar layouts e executar em uma pasta inteira |
| **Preprocess** | Filtros para SEM/TEM (Destripe, Flatten, Denoise, CLAHE etc.) para uma imagem Processed mais nítida |
| **Review** | Verificação de duplicatas, caixas muito pequenas, caixas fora da imagem e classes obrigatórias, com status de revisão por imagem |
| **Inference** | Inferência com modelos YOLO ONNX (GPU primeiro, troca automática para CPU) |
| **Segmentation** | Máscaras com Brush / Erase / Polygon / Superpixel / AI Select (EdgeSAM) |
| **Agentes de IA** | Agentes de IA como o Claude Code controlam o aplicativo aberto via MCP |

O processamento pesado (Refine, a imagem Processed, as verificações de Review, a leitura de TIFF em tons de cinza de 8 bits, Superpixel) roda em código nativo Rust, então a janela continua responsiva mesmo com milhares de caixas em uma imagem.

## Instalação

1. Baixe `EasyLabeling_<versão>_x64-setup.exe` em [Releases](https://github.com/MouseBall54/easy-labeling-releases/releases/latest) e execute-o.
2. A instalação é feita na sua conta de usuário, sem precisar de permissão de administrador.

- **Requisitos:** Windows 10 / 11 (64 bits)
- **Instalação offline:** o aplicativo, um conjunto de dados de exemplo e o instalador offline do WebView2 estão incluídos, então instala e funciona sem internet.
- **Atualizações automáticas:** ao iniciar, verifica se há uma nova versão e pergunta antes de instalar. Pergunta de novo se houver alterações não salvas e, sem internet, ignora a etapa silenciosamente.

Na primeira execução, **Load Sample** abre um conjunto de dados de exemplo (17 imagens com caixas, máscaras, layouts e predefinições de modelo) para experimentar todos os recursos na hora.

---

## Recursos

### Detection: rotulagem com caixas

<img src="images/detection.png" alt="Tela de Detection" width="100%">

- Desenhe caixas com `Draw` e mova ou redimensione com `Edit` (alterne com `Ctrl+Q`). As teclas `0`–`9` definem a classe das caixas selecionadas.
- O **Annotation Inspector** à direita mostra a contagem por classe, seleciona uma classe inteira de uma vez e aceita coordenadas e tamanhos exatos.
- A aba **Transform** alinha, distribui, move e redimensiona várias caixas juntas, e aplica layouts de caixas salvos.
- Copiar/colar, `Ctrl+Z` / `Ctrl+Y` para desfazer e refazer, setas para ajustes finos.
- As abas de pastas de rótulos alternam entre várias pastas, como os rótulos originais e os resultados de inferência.

### Refine: ajustar as caixas às bordas reais

<img src="images/refine.png" alt="Área de trabalho do Refine" width="100%">

Caixas desenhadas à mão de forma aproximada são ajustadas às bordas reais da imagem.

- **Edge:** move cada lado da caixa para a mudança de brilho mais nítida. Evita caixas vizinhas e sinaliza linhas ou colunas fora de alinhamento.
- **Reclass:** altera a classe por regras de brilho dentro da caixa.
- **Recenter:** mantém o tamanho e move a caixa para o centro do objeto.
- Execute nas caixas selecionadas, em todas, em uma classe ou em **uma pasta inteira**, e depois confira e aprove no Review os resultados duvidosos, um a um.

<img src="images/refine-lab.png" alt="Refine Lab" width="100%">

O **Refine Lab** ajusta as configurações usando caixas reais como casos de teste. Para cada lado, mostra a faixa de busca, o perfil de brilho, a curva de variação e o motivo da posição escolhida, para você criar regras e predefinições por classe vendo o resultado.

### Template matching e layouts

<img src="images/template-matching.png" alt="Template Matching Setup" width="100%">

- Marque uma região como modelo e cada objeto semelhante vira uma caixa (**Multiple Boxes**).
- Ou encontre um objeto de referência e posicione ao redor dele um layout de caixas salvo, em uma única etapa (**Best Match + Layout**), útil para padrões repetidos.
- Visualize antes de aplicar, salve como predefinição e **execute em uma pasta inteira**.

### Preprocess: correção de imagens SEM/TEM

<img src="images/preprocess.png" alt="Image Preprocessing" width="100%">

- Median, Destripe (remoção de listras), Flatten (nivelamento do fundo), Denoise (preservando bordas), CLAHE, Auto levels, Contrast, Gamma.
- Os filtros preservam a posição das bordas, então Refine, template matching e AI Select na imagem Processed dão as mesmas coordenadas que na original.
- `Q` alterna entre Original e Processed; as configurações são salvas como predefinições.

### Review: verificação de qualidade dos rótulos

<img src="images/review.png" alt="Tela de Review" width="100%">

- Ao abrir uma pasta, todos os rótulos são verificados em segundo plano em busca de caixas duplicadas, muito pequenas, fora da imagem e classes obrigatórias ausentes.
- Filtre a lista para ver só as imagens com problemas e percorra os apontamentos um a um.
- Marque cada imagem como `Reviewed` ou `Needs review` para dividir a revisão entre várias pessoas.

### Segmentation: rotulagem com máscaras

<img src="images/segmentation.png" alt="Tela de Segmentation" width="100%">

| Ferramenta | O que faz |
|---|---|
| **Brush / Erase** | Pinta com a classe ativa ou apaga |
| **Polygon** | Clique nos vértices; `Enter` preenche o interior |
| **Superpixel** | Pinta grupos de pixels semelhantes com um clique ou arrastando |
| **AI Select** | O modelo EdgeSAM cria a máscara do objeto clicado; adicione pontos ou caixas para refiná-la |
| **Edit** | Seleciona regiões para trocar a classe ou excluí-las |

As máscaras são salvas em PNG e JSON e também podem ser exportadas como YOLO-seg, COCO e LabelMe.

### Inference: modelos YOLO ONNX

- Carregue um modelo `.onnx` de Detection e execute na imagem atual ou na pasta inteira. Usa primeiro a GPU (WebGPU) e troca para a CPU automaticamente.
- Os resultados vão para uma pasta de rótulos separada (`inference-<nome do modelo>`), então os rótulos originais não mudam. Compare e corrija pelas abas de pastas de rótulos.
- Suporta os formatos de saída YOLOv5, YOLOv8+ e com NMS incluído (end-to-end).

### Agentes de IA (MCP)

O instalador inclui o servidor MCP `easy-labeling-mcp.exe`, para que agentes de IA como Claude Code, Claude Desktop, Codex e Cursor controlem a janela aberta do aplicativo.

- Edição de caixas, Refine/Reclass e revisão, template matching e layouts, inferência YOLO e edição de máscaras (incluindo AI Select) seguem os mesmos caminhos dos botões do aplicativo.
- Cada ação do agente é uma etapa de desfazer, alterações em uma pasta inteira exigem sua aprovação, e o botão `Stop` embaixo interrompe o agente a qualquer momento.
- O botão **MCP** à esquerda mostra o status da conexão e copia a configuração para cada aplicativo de agente.

Configuração no Claude Code:

```
claude mcp add easy-labeling -- "%LOCALAPPDATA%\Easy Labeling\easy-labeling-mcp.exe"
```

---

## Formatos de dados

Os rótulos são salvos em formatos padrão dentro da pasta de imagens, prontos para o seu pipeline de treinamento.

| O quê | Onde |
|---|---|
| Rótulos de Detection | `<pasta de imagens>/label/<nome da imagem>.txt` (YOLO) |
| Máscaras de Segmentation | `<pasta de imagens>/mask/<nome da imagem>.png`, `.seg.json` |
| Arquivos de classes | `.yaml` (um `id: name` por linha) |
| Status de revisão e configurações | `<pasta de imagens>/.easy-labeling/` |
| Predefinições e layouts | `Documentos\Easy Labeling\` (compartilhados entre conjuntos de dados) |

Imagens suportadas: JPG, PNG, GIF, TIFF (TIFFs em tons de cinza de 8 bits são lidos de forma nativa e rápida).

## Atalhos mais usados

| Tecla | Ação |
|---|---|
| `A` / `D` | Imagem anterior / próxima |
| `Ctrl+S` | Salvar |
| `Ctrl+Z` / `Ctrl+Y` | Desfazer / Refazer |
| `Ctrl+Q` | Draw ↔ Edit (Segmentation: ferramenta de pintura ↔ Edit) |
| `Q` | Visualização Original ↔ Processed |
| Roda do mouse, `Alt`/`Ctrl+arrastar` | Zoom, mover a tela |
| `0`–`9` | Classe das caixas selecionadas (Segmentation: classe de pintura, `0` apaga) |
| Setas, `Shift+setas` | Mover caixas 1 px, 10 px |
| `R` | Abrir/fechar a aba Refine |
| `E` / `Shift+E` | Aplicar Refine às caixas selecionadas / a todas |
| `N` / `F` | Próximo item a revisar / aprovar e ir para o próximo |
| `Enter` / `Esc` | Aplicar / cancelar Polygon e AI Select |

## Privacidade

Imagens e rótulos são lidos e gravados apenas no seu PC. Nada é enviado para fora; a conexão com a internet é usada só para verificar atualizações.

---

<p align="center">
  Este repositório contém apenas os instaladores e as informações de atualização.<br>
  Relate bugs e sugestões em <a href="https://github.com/MouseBall54/easy-labeling-releases/issues">Issues</a>.
</p>

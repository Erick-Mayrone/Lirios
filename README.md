# LÍRIOS PARA O MEU DELÍRIO — Nova Geração

Versão reconstruída como uma experiência editorial romântica, desktop-first, estática e sem dependências externas de interface. A versão recebida permanece preservada em `../L-rios-original/`.

## Como executar no computador

### Windows (PowerShell)

```powershell
cd C:\Users\user\Downloads\lirios-nova-geracao
.\iniciar.ps1
```

O script inicia um servidor local e abre o navegador em **http://127.0.0.1:8000/**. Para encerrar:

```powershell
.\parar.ps1
```

### Manual (qualquer sistema com Python 3)

```bash
cd lirios-nova-geracao
python -m http.server 8000
```

Depois abra `http://127.0.0.1:8000/`.

> Não abra o `index.html` diretamente com `file://`: use o servidor local para que o manifesto da galeria e os iframes funcionem corretamente.

## Estrutura

```text
lirios-nova-geracao/
├── index.html
├── README.md
├── iniciar.ps1
├── parar.ps1
├── .nojekyll
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── base.css
    │   ├── experience.css
    │   ├── gallery.css
    │   └── responsive.css
    ├── data/
    │   ├── galeria-manifest.json
    │   └── poema.txt
    ├── images/
    │   ├── favicon.svg
    │   ├── lirio-principal.png
    │   ├── lirios-fundo.webp
    │   ├── helicoptero-firebots.png
    │   ├── memory-mark.svg
    │   └── galeria/
    │       └── LEIA-ME.txt
    └── js/
        ├── memories.js
        ├── experience.js
        └── gallery.js
```

## As cinco fotografias originais

O ZIP recebido **continha as legendas e os nomes das cinco fotos, mas não os arquivos de imagem**. Nenhuma foto foi inventada, substituída ou alterada.

Para exibir as fotografias:

1. Coloque os arquivos originais em `assets/images/galeria/` com os nomes usados no projeto recebido:

   - `01-taca-vermelha.jpg`
   - `02-primeira-foto-lirios.jpg`
   - `03-vestido-rosa.jpg`
   - `04-retrato-na-rede.jpg`
   - `05-mensagem-sobre-os-lirios.jpg`

2. Edite `assets/data/galeria-manifest.json` informando quais arquivos estão presentes:

   ```json
   {
     "fotos": [
       "01-taca-vermelha.jpg",
       "02-primeira-foto-lirios.jpg",
       "03-vestido-rosa.jpg",
       "04-retrato-na-rede.jpg",
       "05-mensagem-sobre-os-lirios.jpg"
     ]
   }
   ```

O manifesto evita requisições a arquivos inexistentes e, portanto, evita erros no console. Enquanto um arquivo não é adicionado, aparece um marcador botânico discreto no lugar da foto — nunca uma imagem genérica.

As legendas e descrições alt foram preservadas integralmente do `gallery.js` original.

## Jornada da experiência

1. **Abertura cinematográfica:** título editorial, lírio clicável e instrução fora da flor.
2. **Prelúdio:** composição assimétrica com o lírio recortado e a data `26 · 26`.
3. **Capítulo I:** vídeo do YouTube em moldura responsiva ao lado do poema original completo.
4. **Lembranças:** carrossel editorial com cinco memórias, setas, teclado, gesto de deslizar, pontos de navegação e modal ampliado.
5. **Música:** prévia oficial do Spotify e links diretos para Spotify e YouTube.
6. **Encerramento:** carta digital com trechos finais do texto original.

## Novidades em relação à versão recebida

- Arquitetura modular: design tokens, base, experiência, galeria e responsividade em arquivos separados.
- Abertura desktop com composição em duas colunas e instrução nunca sobreposta ao lírio.
- Carrossel editorial com modal, navegação por teclado (`←`, `→`, `Home`, `End`), setas, pontos e swipe.
- Cartas finais em `<dialog>` com fechamento por botão, `Esc` e clique no fundo.
- Navegação fixa com seção ativa e barra de progresso de leitura.
- Revelações suaves de seções com `IntersectionObserver`, desativadas com movimento reduzido.
- Manifesto local para a galeria: sem 404 e sem console sujo.
- `skip link`, foco visível, `inert` na abertura, `aria-live`, `aria-pressed` e `aria-current`.
- Vídeo carregado somente após o toque no lírio; links externos sempre disponíveis.
- `.nojekyll` para publicação previsível no GitHub Pages.

## Problemas encontrados e corrigidos

| Problema na versão recebida | Correção |
|---|---|
| `index.html` referenciava `galeria-premium.css`, `galeria-premium.js` e `musica-final.css`, que não existiam no ZIP | Referências removidas; estilos e comportamentos reescritos |
| Cinco fotos configuradas no `gallery.js`, mas ausentes do pacote | Manifesto explícito e estado botânico elegante; nenhuma foto inventada |
| Vários CSS/JS sobrepostos (`style.css`, `gallery-final.css`, `abertura-toque.css`) com `!important` e mutação DOM por `MutationObserver` | Substituídos por CSS previsível e JavaScript modular |
| Instrução da abertura posicionada de forma absoluta, com risco de sobreposição | Instrução em fluxo, abaixo do lírio |
| Player externo e galeria sem tratamento de estado | Carregamento sob demanda, fallback por link e galeria com manifesto |
| Pontos de navegação com área clicável de 9 px | Área de toque ampliada para 24 px sem mudar o visual |
| Estrutura pensada primeiro para celular | Layout desktop-first com adaptações reais para tablet e celular |

## Testes realizados

Ambiente: Chromium do OpenCode, servidor Python local, 30/11/2026.

| Teste | Resultado |
|---|---|
| Carregamento inicial em `/` | OK — sem erros no console |
| Abertura pelo lírio (mouse e teclado) | OK — `main` sai de `inert`, foco vai para o conteúdo, vídeo é carregado |
| Vídeo incorporado | OK — `src` definido somente após a entrada; link externo presente |
| Poema original | OK — 22 parágrafos idênticos ao HTML recebido |
| Galeria: cinco cartões e cinco legendas | OK |
| Setas, teclado, pontos e swipe | OK — índice, transformação e `aria-pressed` atualizados |
| Modal da memória | OK — abre, navega com `←`/`→`, fecha com `Esc` e devolve o foco |
| Carta final | OK — abre, fecha e devolve o foco ao botão |
| Links do Spotify/YouTube | OK — URLs oficiais, `target="_blank"` e `rel="noopener noreferrer"` |
| Publicação em subdiretório (`/lirios-nova-geracao/`) | OK — CSS, JS, imagens e manifesto com caminhos relativos |
| Responsividade em 320 px, 390 px, 768 px e desktop | OK — sem overflow horizontal; colunas e topbar se adaptam |
| Lighthouse (acessibilidade / boas práticas / SEO) | **100 / 100 / 100** |
| Recarregamento da página | OK — volta ao estado inicial de abertura |
| Console | **Nenhum erro** |

> Conteúdo de YouTube e Spotify depende de internet e das políticas das plataformas. Nenhuma reprodução automática com som foi adicionada.

## Publicação no GitHub Pages

### Publicação automática pelo terminal

Com o Git instalado, entre na pasta e rode:

```powershell
.\publicar.ps1
```

O script inicializa o repositório se necessário, configura o `origin`, cria o commit e envia para `main`.

Se o repositório remoto já tiver commits antigos, use uma destas opções:

```powershell
.\publicar.ps1 -Branch "nova-geracao"
```

```powershell
.\publicar.ps1 -PermitirHistoricoDistinto
```

A primeira opção é a mais segura: publica em outro branch e você escolhe esse branch em **Settings → Pages**. A segunda mescla o histórico remoto antes de enviar.

Se o Git não estiver instalado:

```powershell
winget install --id Git.Git -e
```

Na primeira autenticação, o Git Credential Manager abrirá o navegador para login do GitHub. Use um Personal Access Token se o navegador não estiver disponível. Não cole tokens dentro dos scripts.

### Publicação manual

1. Faça upload da pasta `lirios-nova-geracao` para o repositório `flowai20020-max/L-rios`.
2. Em **Settings → Pages**, selecione **Deploy from a branch**, branch principal e pasta `/root` (ou `/docs` se você mover os arquivos para lá).
3. O arquivo `.nojekyll` já está incluído.
4. O site funcionará tanto na raiz quanto em um subdiretório, por exemplo:

   `https://flowai20020-max.github.io/L-rios/`

   ou, se publicado dentro de uma pasta:

   `https://flowai20020-max.github.io/L-rios/lirios-nova-geracao/`

Todos os caminhos internos são relativos; não é necessário configurar base URL.

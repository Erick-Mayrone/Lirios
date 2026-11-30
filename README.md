# LÍRIOS PARA O MEU DELÍRIO — Nova Geração

Experiência estática para GitHub Pages, com abertura pelo lírio, história, vídeo, poema, galeria de seis fotografias, música e carta final.

## Executar no Windows

Abra o PowerShell nesta pasta e execute:

```powershell
.\iniciar.ps1
```

O navegador abrirá em `http://127.0.0.1:8000/`. Para parar:

```powershell
.\parar.ps1
```

Também é possível executar `py -m http.server 8000` nesta pasta. Não abra o `index.html` diretamente por `file://`, pois o manifesto da galeria usa HTTP.

## Editar nomes e legendas das fotos

Abra `index.html` e procure por `window.LIRIOS_MEMORIES`. Cada item tem:

- `label`: nome curto exibido no cartão;
- `caption`: frase curta exibida no cartão e na ampliação;
- `alt`: descrição acessível da foto;
- `src`: caminho do arquivo (mantenha o nome correspondente no manifesto).

As seis imagens ficam em `assets/images/galeria/`. O manifesto está em `assets/data/galeria-manifest.json`. As imagens são quadradas, em 1536 × 1536 pixels, convertidas para JPEG de alta qualidade sem corte nem ampliação artificial.

## Estrutura

```text
liros/
├── index.html
├── README.md
├── FOTOS-RECUPERADAS-E-PENDENCIAS.md
├── iniciar.ps1
├── parar.ps1
├── publicar.ps1
├── .nojekyll
└── assets/
    ├── css/ (tokens, base, experiência, galeria, responsividade)
    ├── data/ (manifesto e poema)
    ├── images/ (lírio, fundo, Fire Bots, marca e galeria)
    └── js/ (experiência e galeria)
```

## Publicar no GitHub Pages

O repositório configurado é `https://github.com/Erick-Mayrone/Lirios`. Para publicar com Git instalado e autenticado, execute `.\publicar.ps1` no PowerShell. Também é possível enviar manualmente todos os arquivos e pastas que estão ao lado deste README; `index.html` deve ficar na raiz do repositório. No GitHub Pages, use branch `main` e pasta `/(root)`.

O site usa embed oficial do Spotify e vídeo do YouTube. A disponibilidade dos players depende da conexão e das plataformas.

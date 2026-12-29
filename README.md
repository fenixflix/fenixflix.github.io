# Fênix Flix — site oficial

Página única e estática do add-on **Fênix Flix** para Kodi (Team Fênix), publicada em
**https://teamfenix.duckdns.org/** e espelhada em **https://fenixflix.github.io/**.

Tema **Firebrick** (`#B22222`, `#8B0000`, `#E53935` sobre fundo escuro), sem
dependências externas, sem rastreadores e sem scripts de terceiros.

## Estrutura

```
.
├── index.html              # página completa (hero, sobre, recursos, instalação, comunidade, aviso)
├── favicon.png             # ícone do site
├── apple-touch-icon.png    # ícone para iOS
├── robots.txt / sitemap.xml
├── assets/
│   ├── css/site.css        # estilos (responsivo, acessível, modo de movimento reduzido)
│   ├── js/site.js          # menu móvel, cabeçalho ao rolar e animação de entrada
│   └── img/
│       ├── fenix-banner.jpg    # arte larga FÊNIX (hero)
│       ├── team-fenix.jpg      # arte quadrada TEAM FÊNIX
│       ├── emblem.jpg          # emblema recortado (marca e rodapé)
│       ├── about-kodi.webp     # imagem do Kodi (seção "O que é")
│       └── og-image.png        # imagem de compartilhamento (1200×630)
├── CNAME                   # apenas no repositório fenixflix/site
└── .nojekyll               # evita o processamento Jekyll no GitHub Pages
```

## Links usados na página

- Repositório Team Fênix: https://fenixflix.github.io/team-fenix/
- Download do repositório: https://fenixflix.github.io/team-fenix/repository.teamfenix/repository.teamfenix-1.0.0.zip
- Fênix Tube: https://fenixtube.duckdns.org/
- WhatsApp: https://wa.me/551133673420
- Telegram: https://t.me/addonfenixflix

## Pré-visualizar localmente

```powershell
python -m http.server 8140
# abra http://127.0.0.1:8140/
```

## Publicação

O site é publicado em dois repositórios com o mesmo conteúdo:

- `fenixflix/site` — serve **https://teamfenix.duckdns.org/** (possui `CNAME`).
- `fenixflix/fenixflix.github.io` — espelho em **https://fenixflix.github.io/** (sem `CNAME`).

O aviso legal da página informa que o add-on não hospeda arquivos e não é afiliado ao
Kodi, à Team Kodi ou à XBMC Foundation.

# Fênix Flix — página "Em breve"

Página **“Em breve”** da **Fênix Flix**, publicada em dois endereços com o mesmo
conteúdo:

- **https://teamfenix.duckdns.org/** — endereço oficial (domínio personalizado
  configurado no repositório [`fenixflix/site`](https://github.com/fenixflix/site)).
- **https://fenixflix.github.io/** — endereço reservado no GitHub Pages
  (repositório [`fenixflix/fenixflix.github.io`](https://github.com/fenixflix/fenixflix.github.io)).

O **Fênix Tube** (site de vídeos, tema Firebrick) fica em um repositório
separado:

- Site: https://fenixtube.duckdns.org/ (repositório
  [`fenixtube/fenixtube.github.io`](https://github.com/fenixtube/fenixtube.github.io))
- Add-on Fênix Flix para Kodi (repositório separado, não afetado):
  https://fenixflix.github.io/team-fenix/

> Importante: o domínio personalizado fica em um repositório de projeto
> (`fenixflix/site`), e não no repositório `fenixflix/fenixflix.github.io`.
> Assim, o endereço do add-on em `/team-fenix/` continua exatamente igual.

## Estrutura

```text
.
├── CNAME               # teamfenix.duckdns.org (somente no repositório fenixflix/site)
├── index.html          # página "Em breve" (HTML + CSS inline, sem dependências)
├── favicon.svg         # marca da Fênix Flix (Firebrick)
├── assets/og-image.png
├── .nojekyll
└── README.md
```

Para atualizar esta página, edite `index.html` (e os demais arquivos) e envie o
commit para a branch `main` dos dois repositórios. O GitHub Pages publica a
alteração em até 2 minutos.

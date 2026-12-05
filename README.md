# Acerola · design e padrão

<p align="center">
  <img src="docs/github/ptbr/hero.jpg" alt="Acerola Brand" width="85%">
</p>

O ponto de partida de todo projeto Acerola (reader, sync, ticket, mangadex…):

- **Design system** no padrão do acerola-sync: cores, tipografia, forma, componentes, ícone e
  mascote, publicados como brand book e como arquivos (`/logos/...`, `/icons/...`, `/banners/...`).
- **Padrão de projeto**: estrutura de pastas, padrões por camada, git, GitHub, Actions, hooks e
  licença, iguais em qualquer stack. Sai como kit (`acerola-template.zip`).

O próprio repositório segue o padrão que ele entrega.

- **Site**: https://brand.acerola.app (servidor hetzner, pelo Komodo)
- **Arquivos**: https://cdn.acerola.app (R2: `/logos`, `/icons`, `/banners`, `/prints`, `/css`, `/fonts`, `/tokens.json` e `/downloads/*.zip`)

## Galeria

<table>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/github/ptbr/prints/dark/home-hero.webp" width="640"><br>
      <sub><b>Marca</b> — o hero do brand book: letreiro em Titan One, mascote, fitas e adesivos</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/github/ptbr/prints/dark/home-colors.webp" width="320"><br>
      <sub><b>Cores</b> — a paleta por papel, só token na interface</sub>
    </td>
    <td align="center">
      <img src="docs/github/ptbr/prints/dark/app-screens.webp" width="320"><br>
      <sub><b>Telas do app</b> — lista, vazio, boas-vindas e atividade</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/github/ptbr/prints/dark/app-error.webp" width="320"><br>
      <sub><b>Tela de erro</b> — uma só para qualquer erro, com o palco da marca</sub>
    </td>
    <td align="center">
      <img src="docs/github/ptbr/prints/dark/standard-git.webp" width="320"><br>
      <sub><b>Padrão</b> — commit, Git-Flow e as travas, iguais em todo projeto</sub>
    </td>
  </tr>
</table>

## Documentação

| Página | O que mostra |
| --- | --- |
| [Marca](docs/brand.md) | ícone e mascote, tipografia, cores, forma, ícones de app e downloads |
| [Componentes](docs/components.md) | as peças do sync e os componentes em HTML (`.ac-*`) |
| [Telas](docs/screens.md) | telas do app, tela de erro, site de exemplo e o celular |
| [Padrão de projeto](docs/standard.md) | skills, estrutura, git, hooks e como começar um projeto |

Cada página tem os prints nos dois temas. Assets dos READMEs: [`docs/github/`](docs/github/).

## O padrão em uma tela

| | |
| --- | --- |
| **Design** | skill `acerola-design`: tokens do sync, DM Sans, Titan One só na marca, estados obrigatórios, GSAP |
| **Projeto** | skill `acerola-project`: raiz do repositório, pastas por app, padrões por camada, MPL-2.0 |
| **Git** | skill `acerola-git`: `[tipo](local): Mensagem`, Git-Flow, travas, PR, Actions, release |
| **Hooks** | lefthook (`commit-msg`, `pre-commit`, `pre-merge-commit`, `pre-push`) e Claude Code (`SessionStart`, `PostToolUse`) |
| **Ícone de app** | `foreground.svg` (o `plate.svg`, com fundo, é só imagem) |

## Estrutura

```
acerola-brand/
├── acerola-brand/            o site (SvelteKit 3 + Svelte 5 + TypeScript + Tailwind v4 + GSAP)
│   ├── .config/docker/       imagem com Caddy (dockerfile, caddyfile, compose.yml)
│   ├── static/               o que se entrega (a árvore da CDN): css, fonts, logos, icons, banners, prints
│   ├── messages/             i18n: pt-br.json · en.json (Paraglide)
│   ├── scripts/kit.mjs       gera os zips, o tokens.json e o manifesto antes do build
│   └── src/routes/           /, /examples, /examples/app, /examples/site, /standard
├── template/                 o que muda por projeto no kit (CLAUDE.md, config, README, CODEOWNERS…)
├── scripts/
│   ├── git/                  branch-guard.sh · commit-msg.mjs · setup-git.mjs
│   ├── design/               check-design.mjs
│   └── i18n/                 check-i18n.mjs
├── .claude/                  settings.json (hooks) · skills/acerola-{design,project,git}
├── .komodo/                  deploy do site no hetzner pelo Komodo
├── .github/                  site-{tests,release}.yml · templates de issue e PR · CODEOWNERS · dependabot
├── acerola.config.json       commit.scopes, design (pastas) e i18n (mensagens)
└── CLAUDE.md · CONTRIBUTING.md · LICENSE · .gitmessage · .editorconfig · lefthook.yml
```

## Começar

```bash
node scripts/git/setup-git.mjs     # Git-Flow, template de commit e hooks (precisa do lefthook)
cd acerola-brand
npm install
npm run dev                        # http://localhost:5173
```

| Comando | Para quê |
| --- | --- |
| `node scripts/design/check-design.mjs` | confere o design (também no `pre-commit` e no hook do Claude) |
| `node scripts/i18n/check-i18n.mjs` | confere o i18n: chaves aninhadas em inglês, mesmas chaves em pt-br e en |
| `npm run i18n` | compila as mensagens (Paraglide) em `src/lib/paraglide/` |
| `npm run kit` | gera os zips, `static/tokens.json` e o manifesto |
| `npm run build` | i18n + kit + site estático em `build/` |
| `npm run check` / `npm run lint` | tipos, Prettier e ESLint |

Cada idioma fica no seu prefixo (`/pt-br/…`, `/en/…`), com o seu `sitemap.xml` e o seu `llms.txt`; na
raiz ficam o `robots.txt`, o `/sitemap.xml` com todas as páginas dos dois idiomas (`urlset` simples,
com `hreflang`, `x-default` e `lastmod`) e o índice `/llms.txt`. Endereço sem prefixo vai para o
idioma do cookie `acerola-locale`, que vale para todo site em `acerola.app` (o tema também:
`acerola-theme`). Por causa do prefixo, o build usa caminhos absolutos e é servido na raiz.

## Publicação

A `main` só recebe o merge da release (skill `acerola-git`), e é esse merge que publica. A tag
`vX.Y.Z`, com a mensagem da versão, cria a release do GitHub. Push na `develop` nunca publica.

- **Site:** o push na `main` dispara o webhook da Procedure `hetzner_acerola-brand` no Komodo
  ([`.komodo/`](.komodo/)): Pull, Build da imagem `acerola-brand/.config/docker/dockerfile` no
  próprio hetzner (contexto: a raiz do repositório, porque o `kit.mjs` empacota arquivos de fora do
  app) e Deploy no Swarm. O `route.sh` publica o `acerola-brand.caddy` (`brand.acerola.app`) no Caddy
  do servidor.
- **Arquivos da marca e release** ([`site-release.yml`](.github/workflows/site-release.yml)), pela
  tag: lint, check, design, i18n, build, envio de `brand/` e `downloads/` para o R2 e a release do
  GitHub com as notas do `RELEASE.md`. Secrets `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`,
  `R2_SECRET_ACCESS_KEY`; variables `R2_BUCKET`, `ASSETS_URL` (`https://cdn.acerola.app`) e
  `SITE_URL`. No bucket, CORS liberado para `GET`, porque os apps carregam fontes e CSS de lá.
- **Testes** ([`site-tests.yml`](.github/workflows/site-tests.yml)): em todo PR e push na
  `develop` e na `main`.

No GitHub, dois webhooks para o Komodo (JSON, `push`, segredo de webhook do Komodo): o da Sync
`acerola-brand`, que aplica o `.komodo/komodo.toml`, e o da Procedure `hetzner_acerola-brand`.

## Usar nos apps

```html
<link rel="stylesheet" href="https://cdn.acerola.app/css/acerola.css" />
```

```css
@import 'tailwindcss';
@import 'https://cdn.acerola.app/css/tailwind.css';
@import 'https://cdn.acerola.app/css/components.css';
```

Ícones, mascote e banners também saem da CDN. App web aponta para cá; app desktop e Android
copiam o arquivo para dentro do projeto (ícone de app vai no pacote, não na rede).

| Arquivo | Endereço (`https://cdn.acerola.app/…`) |
| --- | --- |
| Favicon e PWA | `icons/acerola/default/web/{favicon.ico,apple-touch-icon.png,icon-192.png,icon-512.png,icon-*-maskable.png}` |
| Ícone em SVG | `logos/acerola/default/svg/foreground.svg` (com fundo: `plate.svg`; uma cor: `mono.svg`) |
| Mascote | `logos/mascot/default/svg/foreground.svg` |
| Estilo pixel (Crew) | `logos/{acerola,mascot}/pixel/svg/{foreground,plate,mono,icon}.svg` e `png/<tamanho>/<forma>.png` |
| Ícones de app | `icons/{acerola,mascot}/{default,pixel}/<plataforma>/…` (android, androidtv, ios, macos, tvos, watchos, web) |
| Arte da Play Store | `banners/<app>/playstore/{acerola,mascot}/1024x500.png` |
| Imagem de compartilhamento | `banners/<app>/share/1200x630.png` (`og:image`; `<app>` é `hub`, `brand`, `sync` ou `reader`) |
| Banners de cada app, com os prints | `banners/<app>/<rede>/<largura>x<altura>.png` |
| Prévia 16:9 de cada app | `banners/sync/preview/extension/1920x1080.png`, `banners/reader/preview/{android,desktop}/1920x1080.png` |
| Prints dos apps | `prints/<app>/<grupo>/<tela>.png`: `reader/android/{library,reader,history,settings}`, `reader/desktop/{library,comic,reader,history,settings}`, `sync/extension/{page-list,popup-list,popup-media}` |
| Banners das redes | `banners/acerola/{github/2560x1280,x/3000x1000,linkedin/3168x792,facebook/1702x630,youtube/5120x2880,instagram/2160x2160}.png` |
| Zips | `downloads/acerola-{brand,template,skills,logos,icons,banners,css,fonts}.zip` |

<p align="center">
  <img src="https://cdn.acerola.app/banners/acerola/github/2560x1280.png" alt="Banner da Acerola" width="85%">
</p>

Projeto novo: baixe `acerola-template.zip`, descompacte na raiz e siga a página **Padrão** do site.

## Licença

[MPL-2.0](LICENSE): código, CSS, scripts, skills, docs, ícone e mascote. As fontes (DM Sans, Noto
Serif e Titan One) seguem a SIL Open Font License 1.1 (`acerola-brand/static/fonts/LICENSE-*.txt`).

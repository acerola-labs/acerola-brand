# Marca

Blocos sólidos, cantos muito redondos, tipografia grande e pesada, cor só onde significa algo.
Escuro é o padrão. Divertido na marca (mascote, Titan One, adesivo, fita) e sério na interface
(DM Sans, tokens e espaço). As regras completas estão na skill `acerola-design`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-hero.webp">
  <img alt="Hero do brand book: letreiro Acerola em Titan One, mascote, fitas e adesivos" src="github/ptbr/prints/light/home-hero.webp">
</picture>

## Ícone e mascote

A acerola é o ícone; a mascote é a personalidade. O ícone de app é sempre o
`logos/acerola/default/svg/foreground.svg`; o `plate.svg`, com fundo, é só imagem (README, post). A
mascote entra em boas-vindas, vazio, perfil, aviso e hero, e nunca vira ícone de app. Nenhum dos
dois é recolorido, esticado, girado ou redesenhado.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-brand.webp">
  <img alt="Seção Ícone e mascote" src="github/ptbr/prints/light/home-brand.webp">
</picture>

## Tipografia

| Fonte | Uso |
| --- | --- |
| **DM Sans** | tudo da interface: texto, botão, lista, título, número |
| **Noto Serif** | título editorial (post, documento). Raro |
| **Titan One** | só a marca: letreiro, hero, splash, capa, fita, adesivo, palco da tela de erro |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-typography.webp">
  <img alt="Seção de tipografia" src="github/ptbr/prints/light/home-typography.webp">
</picture>

## Cores

Uma paleta só, por papel: fundos (`crust` → `surface`), texto, ação e destaque (`primary`,
`accent-hero`), estado (`success`, `warning`, `info`, `destructive`, cada um com `-soft`) e
gráfico (`chart-1` … `chart-5`). Na interface só se usa token, nunca hex solto ou cor do Tailwind.
No site, clicar numa cor copia o valor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-colors.webp">
  <img alt="Paleta de cores" src="github/ptbr/prints/light/home-colors.webp">
</picture>

## Forma

Raios `sheet` (32px), `card` (28px), `tile` (24px), `inner` (16px) e `full`. Duas sombras,
`shadow-lift` e `shadow-float`, e nenhuma borda colorida.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-shape.webp">
  <img alt="Seção de forma: raios e sombras" src="github/ptbr/prints/light/home-shape.webp">
</picture>

## Ícones de app

Os ícones para Android e Android TV, iOS, macOS, tvOS, watchOS e web, gerados do
ícone foreground, com cantos arredondados. O Acerola Sync e o Acerola Reader usam os mesmos ícones;
só a arte da Play Store muda, em `banners/<app>/playstore/{acerola,mascot}/1024x500.png`.

Um app pode ter a sua variante do ícone, desde que parta da acerola. O Acerola Crew usa a acerola e a
mascote em pixel art (só quadrados, sem traço, curva ou degradê), com os mesmos formatos em
`icons/acerola/pixel/` e `icons/mascot/pixel/`, e os SVGs em `logos/acerola/pixel/svg/` e
`logos/mascot/pixel/svg/`. O estilo é uma pasta (`default` ou `pixel`), não um app: qualquer app usa os
mesmos endereços.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-icons.webp">
  <img alt="Ícones de app para Android, iOS e web" src="github/ptbr/prints/light/home-icons.webp">
</picture>

## Banners

A capa de cada rede (GitHub, X, LinkedIn, Facebook, YouTube e Instagram) no tamanho que ela pede,
em `banners/acerola/<rede>/<largura>x<altura>.png` e no `acerola-banners.zip`. A do GitHub é a da
organização: a arte original com o texto do [`org-art.html`](github/source/org-art.html), gerada com
`node docs/github/source/render-art.mjs acerola`.

Cada app tem também os seus, com os prints do app no lugar da mascote, em
`banners/<app>/<rede>/`, e a imagem de compartilhamento (`og:image`) em
`banners/<app>/share/1200x630.png`. Saem do [`docs/github/source/app-art.html`](github/source/app-art.html)
com os prints lidos direto do GitHub de cada app (`acerola-reader` e `acerola-sync`, em `docs/github/ptbr/prints/<grupo>/<tela>.png`), a única cópia deles: trocou um print no repo do app, rode
`node docs/github/source/render-art.mjs` e confira as imagens. A área segura de cada rede (foto de
perfil do X e do LinkedIn, o miolo do YouTube) está no próprio HTML.

Imagem de compartilhamento (`og:image`) de todo site: **1200×630 (1.91:1), PNG com paleta, até
300 KB** (acima disso o WhatsApp não mostra a prévia). Ficam em `banners/<app>/share/1200x630.png`
(`hub` para a página inicial do acerola.app, `brand` para o brand book). O `render-art.mjs` já sai com paleta e recusa
imagem acima de 300 KB.

<p align="center">
  <img src="https://cdn.acerola.app/banners/reader/github/2560x1280.png" alt="Banner do Acerola Reader" width="49%">
  <img src="https://cdn.acerola.app/banners/sync/github/2560x1280.png" alt="Banner do Acerola Sync" width="49%">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-banners.webp">
  <img alt="Banners da Acerola para as redes" src="github/ptbr/prints/light/home-banners.webp">
</picture>

## Downloads

Tudo o que o site entrega, em zip: a marca, os ícones e o kit de projeto
(`acerola-template.zip`).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="github/ptbr/prints/dark/home-downloads.webp">
  <img alt="Seção de downloads" src="github/ptbr/prints/light/home-downloads.webp">
</picture>

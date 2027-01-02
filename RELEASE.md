# Versões

## 0.18.3 · 2 jan 2027

- **Banner da organização:** a capa do GitHub volta à arte original, com um texto direto sobre o que é a
  Acerola Labs.

## 0.18.2 · 2 jan 2027

- **Banner da organização:** a capa do GitHub apresenta a Acerola Labs como um laboratório de software, em vez
  de falar só de quadrinhos e anime.

## 0.18.1 · 2 jan 2027

- **Skill de design:** a `acerola-design` cita o arquivo de animação com o nome certo (`motion.util.ts`).

## 0.18.0 · 25 dez 2026

- **Storybook com todos os apps:** o `https://storybook.acerola.app` reúne num menu só os componentes do
  brand, do Reader (desktop e site de docs) e do Sync, gerados da `main` de cada repositório.
- **Tema claro e escuro:** o botão do Storybook vale para os componentes de todos os apps.

## 0.17.0 · 25 dez 2026

- **Storybook público:** os componentes do brand book ficam em `https://storybook.acerola.app`, publicados
  pela tag de versão. Ele substitui os dois Storybooks do Reader.
- **Rodapé com contato:** o brand book mostra o e-mail de suporte (`support@acerola.app`) e quem fez.
- **Links em variáveis:** suporte e portfólio vêm das variáveis do repositório, sem mudar código.
- **Dependências em dia.**

## 0.16.0 · 7 dez 2026

- **Imagem no GHCR:** cada versão do brand book sai como `ghcr.io/acerola-labs/acerola-brand:X.Y.Z`
  (amd64 e arm64), publicada pela tag de release. O site passa a rodar no k3s do hetzner pelo Argo CD
  (`acerola-labs/acerola-gitops`), e o deploy pelo Komodo sai.
- **Imagem mais segura e reproduzível:** bases fixadas por digest (Node 24 e Caddy 2.11.9), o Caddy roda sem
  root e o sistema de arquivos fica só leitura.
- **Padrão:** a skill `acerola-git` descreve o deploy por imagem no GHCR no lugar do Komodo.

## 0.15.0 · 5 dez 2026

- **CDN em árvore por assunto, estilo e formato:** sai o prefixo `brand/` e a pasta `apps/`. Cada coisa tem
  um endereço só, e um app novo não cria pasta: `logos/<acerola|mascot>/<default|pixel>/svg/<forma>.svg`,
  `icons/<assunto>/<estilo>/<plataforma>/…`, `banners/<app>/<rede|share|playstore|preview>/…`,
  `prints/<app>/<grupo>/<tela>.png`, `css/`, `fonts/` e `tokens.json`. **Quebra:** todo app que apontava para
  `cdn.acerola.app/brand/…` precisa trocar o endereço. A arte da Play Store de cada app vai para
  `banners/<app>/playstore/` e o `acerola-logo-sync.svg` (igual ao foreground) sai.
- **Mascote pixel do Crew:** a mascote em pixel art, só de quadrados, com o personagem inteiro, o rosto em
  ícone e a versão de uma cor, e os ícones de app de todas as plataformas, junto do ícone pixel da
  0.14.0, no estilo `pixel` das mesmas pastas.
- **Brand book:** a seção "Variantes de app" mostra o estilo pixel do ícone e da mascote, e os pacotes de
  ícone ganham o da mascote pixel. Os zips seguem a nova árvore.
- **Padrão:** a `acerola-design` traz a árvore da CDN e a regra de que app novo só cria
  `banners/<app>/` e `prints/<app>/`.

## 0.14.0 · 5 dez 2026

- **Acerola Crew:** a logo da acerola em pixel art (só quadrados, sem traço, curva ou degradê), com o
  SVG de primeiro plano, com fundo e monocromático, e os ícones de app para Android, Android TV, iOS,
  macOS, tvOS, watchOS e web, em `brand/apps/crew/`.
- **Variantes de app no brand book:** a página de marca ganha a seção "Variantes de app" e o pacote
  "Ícone pixel (Crew)", e o `acerola-logos.zip` leva a pasta `crew`.

## 0.13.0 · 29 nov 2026

- **Artes dos apps com os prints de verdade:** os banners, as prévias e as imagens de
  compartilhamento do Reader e do Sync saem dos prints guardados no repositório de cada app, sem
  cópia no brand e sem recorte.

## 0.12.0 · 29 nov 2026

- **Prints só do app atual, com nome padrão:** `brand/apps/<app>/prints/<grupo>/<tela>.png`
  (`reader/prints/android/library.png`, `sync/prints/extension/popup-list.png`…). Saem os prints
  antigos e entram os novos do desktop (quadrinho, leitor, histórico e configurações).
- **Links que abrem no WhatsApp:** as imagens de compartilhamento ficam em 1200×630 e abaixo de
  300 KB, com uma própria para a página inicial do hub e outra para o brand book.
- **Padrão:** a `acerola-project` (3.1) define o `docs/` e o nome dos prints de todo projeto.

## 0.11.0 · 29 nov 2026

- **Link com imagem:** compartilhar o brand book mostra o print do site (o letreiro com a mascote),
  em `brand/apps/brand/share-2400x1260.png`. Antes o link saía sem imagem.

## 0.10.0 · 29 nov 2026

- **Prévia de cada app:** uma imagem 16:9 do Acerola Sync, do Reader no Android (os dois celulares)
  e do Reader no desktop (a janela), para sites e portfólios.
- **Prints dos apps na CDN:** as telas do Reader (Android e desktop) e da extensão do Sync, com as
  telas novas da biblioteca, do leitor, do histórico e das configurações.

## 0.9.1 · 28 nov 2026

- **Banners do Sync com os prints novos:** os banners das redes e a imagem de compartilhamento do
  Acerola Sync mostram a extensão como ela está hoje.

## 0.9.0 · 28 nov 2026

- **Banners de cada app com os prints:** o Acerola Reader e o Acerola Sync ganham os seus banners
  para GitHub, X, LinkedIn, Facebook, YouTube e Instagram, com os prints reais do app no lugar da
  mascote, e a imagem de compartilhamento de links (`share-1200x630.png`), em `brand/apps/<app>/`.
- **Sitemap que todo robô lê:** `/sitemap.xml` passa a listar todas as páginas nos dois idiomas,
  com data de atualização e os links entre os idiomas, no formato simples que qualquer buscador
  aceita.
- **Padrão:** a `acerola-project` (2.1) pede esse sitemap em todo site.

## 0.8.0 · 28 nov 2026

- **Ícones de app novos:** o ícone e a mascote passam a ter cantos arredondados em todas as
  plataformas (Android, iOS, macOS, tvOS, watchOS, Android TV e web), e a arte da Play Store diz
  "Acerola" no lugar do texto de exemplo.
- **Mascote v1.1.0:** o brinco agora é uma acerola.
- **Arte de cada app:** `brand/apps/sync/` e `brand/apps/reader/` trazem a arte da Play Store do
  Acerola Sync e do Acerola Reader, com a acerola e com a mascote.
- **Banners das redes:** GitHub, X, LinkedIn, Facebook, YouTube e Instagram em `brand/banners/`, numa
  seção nova do brand book e no `acerola-banners.zip`.
- **`llms.txt`:** cada idioma lista também os arquivos da marca, com o endereço da CDN.

## 0.7.0 · 28 nov 2026

- **Abertura:** ao abrir o brand book, a acerola se desenha no centro, as cores entram juntas e o
  conteúdo aparece. Uma vez por carregamento; com movimento reduzido, a página abre direto.
- **Padrão:** a `acerola-design` (seção 5) traz a abertura (`AcerolaSplash`) para todo site web.

## 0.6.0 · 28 nov 2026

- **Tema em tempo real:** trocou para claro ou escuro em outra aba ou em outro site Acerola, o
  brand book aberto troca na hora, sem recarregar.
- **Padrão:** a `acerola-design` (11.1) pede o tema em tempo real em todo site web, com o
  `watchCookie` no `preference.util.ts`.

## 0.5.1 · 28 nov 2026

- **Deploy pelo webhook da Procedure:** o merge da release na `main` publica o site pelo Komodo; a
  tag cria a release do GitHub. Sai o deploy pela API do Komodo (`site-deploy.yml` e
  `komodo-deploy.sh`), do padrão e do kit.

## 0.5.0 · 27 nov 2026

- **Idioma e tema valem para todos os sites:** cada página existe em `/pt-br/…` e `/en/…`. Abrir
  uma delas ou trocar o idioma grava o cookie `acerola-locale`, e o tema fica no `acerola-theme`.
  Os dois valem para todo site em `acerola.app`: trocou aqui, troca no hub e nas docs. Endereço sem
  prefixo vai para o idioma salvo.
- **Sitemap e `llms.txt` por idioma**, com índice na raiz.
- **Card clicável e ícone em bloco:** `.ac-card--link` mostra a ação parada (verbo e seta no tom da
  marca), com a variante `.ac-card--primary` para a ação principal. `.ac-icon-tile` dá o tom pelo
  significado. Os dois estão nos exemplos.
- **Padrão:**
  - idioma e cookies (`acerola-project` 2.1 e `acerola-design` 11.1);
  - card clicável e nada de SVG escrito no código;
  - tag com a mensagem da versão;
  - actions só da GitHub e fixadas por SHA;
  - deploy e release só pela tag;
  - o kit leva o modelo de idioma (`reference/locale/`) e os scripts de release
    (`scripts/release/`).
- **Publicação pela tag:** testes em todo PR (`site-tests.yml`), release do GitHub e arquivos no R2
  (`site-release.yml`) e deploy pelo Komodo (`site-deploy.yml`).
## 0.4.0 · 25 nov 2026

- **Marca v1.0.0:** ícone e mascote redesenhados. O ícone (`acerola-logo-foreground.svg`, `-sync`,
  `-monochrome`, `favicon.svg` e os PNGs) sai do desenho novo, quadrado e com 72% de preenchimento;
  a placa do `acerola-logo.svg` e o `acerola-logo-background.svg` passam a usar a cor de fundo dos
  ícones de app (`#11111a`, o token `background`) no lugar do `#383B49`.
- **Ícones de app para todas as plataformas:** `brand/icons/logo` e `brand/icons/mascot` ganham
  macOS, tvOS, watchOS, Android TV e a arte da Play Store, além de Android, iOS e web.
- **Docs:** capa do README e prints dos dois temas refeitos com a marca nova.

## 0.3.0 · 23 nov 2026

- **Brand book no hetzner:** o site sai do GitHub Pages e roda no servidor hetzner, publicado pelo
  Komodo a cada push na `main` (`.komodo/`), com a imagem em `acerola-brand/.config/docker/`. Os
  arquivos da marca continuam no R2 (`cdn.acerola.app`), enviados pelo `acerola-brand-release.yml`
  na tag.

## 0.2.4 · 17 nov 2026

- **README no padrão do reader e do sync:** capa 1920 × 1080 (logo, telas e a frase) no lugar do
  GIF, galeria com legenda e as imagens em `docs/github/ptbr/`. A capa sai de
  `docs/github/source/hero.html` com `render-hero.mjs`.

## 0.2.3 · 17 nov 2026

- **Documentação:** `docs/` com uma página por área (marca, componentes, telas, padrão) e prints de
  cada tela nos dois temas; o README abre com um GIF Hairline do leque de tokens e uma galeria.

## 0.2.2 · 17 nov 2026

- **Padrão:** só três branches vivas, `main`, `develop` e a de trabalho; juntou, apaga (skill
  `acerola-git` e o `CLAUDE.md` do kit).

## 0.2.1 · 17 nov 2026

- **Publicação da 0.2.0:** a 0.2.0 não chegou ao ar (o lint do deploy recusou um arquivo fora do
  formato). A 0.2.1 traz a mesma transição entre páginas, agora publicada.

## 0.2.0 · 17 nov 2026

- **Transição entre páginas:** ao trocar de página, a atual sai subindo e some, e a nova entra
  subindo (GSAP). Link para seção da mesma página não anima, e com movimento reduzido a página só
  troca.

## 0.1.1 · 17 nov 2026

- **Tela de erro sozinha:** sem barra de navegação e rodapé, só o erro e as duas ações, centralizado
  na janela.

## 0.1.0 · 17 nov 2026

Primeira versão publicada do brand book, em https://brand.acerola.app.

- **No ar:** o brand book em `brand.acerola.app` (GitHub Pages) e os arquivos da marca em
  `cdn.acerola.app` (R2): css, fontes, logo, mascote, ícones e os zips do kit.
- **Tela de erro:** uma tela só para qualquer erro (404, 401, 403, 500, 503, sem conexão), com o
  palco da marca e uma versão para telas pequenas. Fica em App → Tela de erro e vai junto da skill
  `acerola-design` nos zips, para todo app copiar.
- **Busca:** `sitemap.xml` e `robots.txt`.
- **Padrão:** tags de versão `vX.Y.Z` (skill `acerola-git`); o site só é publicado por tag.

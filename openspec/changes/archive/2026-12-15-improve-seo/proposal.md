# Proposal

## Why

O site é uma SPA Angular em client-side rendering: o HTML entregue aos crawlers é só `<app-root></app-root>`. Todas as rotas compartilham o mesmo canonical, `og:url` e description, qualquer URL inválida devolve a Home com status 200 (soft-404), e não existem `robots.txt` nem `sitemap.xml`. Isso precisa ser resolvido antes da publicação para o site ser indexado corretamente.

## What Changes

- Pré-renderizar todas as rotas em HTML estático no build (`@angular/ssr`, `outputMode: static`).
- Rota `/` explícita para a Home e página 404 real, em vez do catch-all `**` que renderiza a Home.
- Ajustar o `netlify.toml` para servir os arquivos prerenderizados e o `404.html` com status 404.
- Meta tags por rota (description, canonical, `og:title`, `og:description`, `og:url`) via `Title`/`Meta`.
- Adicionar `public/robots.txt` e `public/sitemap.xml`.
- JSON-LD `Person` e `WebSite` no `index.html`.
- Imagem Open Graph dedicada 1200×630, substituindo `me.jpeg` quadrada.
- Normalizar a URL `/hackaton` (decisão de nome tomada no design) e remover rotas/páginas mortas (`wip`).
- Performance: self-host dos ícones usados do devicon (hoje CDN `@latest`), WOFF2 + preload da fonte.

## Capabilities

### New Capabilities
- `seo-metadata`: metadados por rota (title, description, canonical, Open Graph, Twitter) e dados estruturados JSON-LD.
- `site-crawlability`: HTML prerenderizado por rota, tratamento de 404, `robots.txt` e `sitemap.xml`.

### Modified Capabilities

## Impact

- `angular.json`, `package.json` (nova dependência `@angular/ssr`), `src/main.ts`/`src/main.server.ts`, `src/app/app.config*.ts`, `src/app/app.routes.ts`.
- `src/index.html`, `netlify.toml`, `public/` (robots, sitemap, imagem OG, fontes).
- Nenhuma mudança visual esperada nas páginas.
- Fora de escopo: Search Console, backlinks, conteúdo novo.

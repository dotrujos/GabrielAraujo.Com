# Design

## Context

SPA Angular 21 (`@angular/build:application`), deploy estático no Netlify com redirect `/* → /index.html` (200). Rotas em `app.routes.ts`, com lazy loading e `**` renderizando `Home`. Só `title` varia por rota; o resto dos metadados está fixo no `index.html`. Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Todo HTML público completo no build, sem servidor Node em produção.
- Metadados por rota definidos em um único lugar.

**Non-Goals:**
- SSR em runtime, i18n, blog ou conteúdo novo.
- Redesign visual.

## Decisions

1. **Prerender estático (`@angular/ssr`, `outputMode: "static"`, `prerender: true`) em vez de SSR em runtime.** O conteúdo é fixo e o Netlify serve arquivos estáticos; evita função serverless e custo. Alternativa descartada: SSR com Netlify Functions (complexidade sem ganho).
2. **Metadados em `data` da rota + um `SeoService`** que aplica `Title`, `Meta` e `<link rel=canonical>` a cada `NavigationEnd`. Fica no cliente e no prerender, com uma fonte única. Alternativa: `title` strategy customizada — só cobre o title.
3. **Rotas explícitas**: `''` → Home e `'**'` → `NotFound`. O prerender gera `404.html` (`ng build` com rota `**` prerenderizada) e o Netlify o serve com 404 quando não há arquivo correspondente. Substituir o redirect `/*` por 404 padrão do Netlify; sem fallback SPA, pois toda rota é prerenderizada.
4. **URLs: renomear `/hackaton` para `/hackathons`** (o site ainda não foi publicado, então não há ranking a perder). Adicionar redirect 301 `/hackaton → /hackathons` no `netlify.toml` por segurança. Remover a rota/página `wip` se não houver referências.
5. **Sitemap e robots estáticos em `public/`**, escritos à mão (5 URLs). Alternativa: gerar no build — excesso para 5 rotas; checar a lista nas tarefas.
6. **JSON-LD estático no `index.html`** (`Person` + `WebSite`), pois descreve o site inteiro. Os perfis `sameAs` são o LinkedIn (de `contact-popup.ts`) e o GitHub (`github.com/dotrujos`).
7. **Imagem OG 1200×630** gerada a partir do retrato e do nome, salva em `public/images/og.png`. `og:image` e `twitter:image` com URL absoluta.
8. **Performance**: remover o CSS do devicon por CDN e usar SVGs locais só dos ícones usados; converter a fonte para WOFF2 com `font-display: swap` e `<link rel=preload>`.

## Risks / Trade-offs

- [Código que usa `window`/`localStorage` quebra no prerender (ex.: `ThemeStore`)] → proteger com `isPlatformBrowser`/`afterNextRender` e verificar o build.
- [Flash de tema no HTML estático] → o tema padrão é escuro (`theme-color #0A0A0C`); manter o padrão no HTML e aplicar a preferência salva no bootstrap.
- [Domínio de produção `gabrielaraujo.com` assumido] → conferir antes do deploy; as URLs absolutas ficam numa constante única.
- [Netlify servir HTML sem fallback] → validar localmente os 404 e `/about` sem barra final antes de publicar.

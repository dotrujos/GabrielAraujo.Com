# Tasks

## 1. Prerender e rotas

- [x] 1.1 Adicionar `@angular/ssr` (`ng add @angular/ssr`) com `outputMode: static`; verificar que `npm run build` conclui sem erro
- [x] 1.2 Proteger usos de APIs de browser (ThemeStore e afins) para o prerender; verificar que o build prerenderiza todas as rotas sem exceções
- [x] 1.3 Criar rota `''` para a Home e página `NotFound` na rota `**`; renomear `/hackaton` para `/hackathons` e atualizar links do header; remover `wip` se sem uso; verificar com `grep` que não restam referências antigas
- [x] 1.4 Ajustar `netlify.toml` (remover o redirect `/*`, adicionar 301 `/hackaton → /hackathons`); verificar servindo `dist/**/browser` localmente: `/about` retorna 200 e `/xyz` retorna 404 com a página de erro
- [x] 1.5 Verificar que `curl` de cada rota no build local traz o `h1` e o conteúdo principal no HTML

## 2. Metadados e dados estruturados

- [x] 2.1 Criar `SeoService` e `data` de SEO por rota (title, description, path), com constante única para o domínio; incluir teste unitário que verifica canonical e `og:url` para duas rotas
- [x] 2.2 Remover do `index.html` as tags que variam por rota (canonical, `og:url`, description, `og:title`) e deixar apenas os padrões; verificar no HTML prerenderizado que cada rota tem valores próprios e únicos
- [x] 2.3 Criar `public/images/og.png` 1200×630 e atualizar `og:image`, `twitter:image` e dimensões; verificar o arquivo (tamanho e dimensões) e as URLs absolutas
- [x] 2.4 Adicionar JSON-LD `Person` e `WebSite` ao `index.html` com `sameAs` de `contact-popup.ts`; verificar JSON válido com `python3 -m json.tool` e presente no HTML prerenderizado

## 3. Crawlability e performance

- [x] 3.1 Criar `public/robots.txt` com `Sitemap:` absoluto e `public/sitemap.xml` com as 5 rotas; verificar que ambos aparecem em `dist/**/browser` e que o XML é bem formado (`xmllint`)
- [x] 3.2 Trocar o CSS do devicon por CDN por SVGs locais dos ícones usados; verificar que nenhuma requisição externa de CSS ocorre e que os ícones continuam renderizando
- [x] 3.3 Adicionar `font-display: swap` e `<link rel=preload>` da fonte; verificar no HTML prerenderizado e no CSS gerado
- [x] 3.4 Converter a fonte para WOFF2 e apontar `@font-face` e o preload para ela (TTF mantido só como fallback); verificar que o arquivo carrega (200, `font/woff2`, 408 KB → 205 KB) e que o texto renderiza com a fonte

## 4. Verificação final

- [x] 4.1 `npm run build` limpo; `npm test` sem novas falhas em relação ao `main` (as 9 falhas de specs gerados já existiam); auditoria de SEO por script nas rotas prerenderizadas (Lighthouse real fica para o pós-deploy, ver follow-up)
- [x] 4.2 Conferir o domínio de produção em todas as URLs absolutas e atualizar o README com o checklist pós-deploy (Search Console, envio do sitemap)

## Workflow follow-up

- Após o deploy: validar o JSON-LD da Home no validador do schema.org (precisa da URL pública).
- Após o deploy: rodar Lighthouse (SEO ≥ 95) nas rotas principais.
- Após o deploy: cadastrar o site no Google Search Console e enviar o `sitemap.xml`; usar "Inspecionar URL" em `/` e `/about`.

# PersonalPortfolio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## SEO e publicação

O build prerenderiza cada rota em HTML estático (`outputMode: static`), então o conteúdo e os metadados já estão no HTML servido, sem depender de JavaScript.

- **Metadados por rota:** `title` e `data.seo` (path, description) em `src/app/app.routes.ts`; o `SeoService` gera description, canonical e Open Graph/Twitter.
- **404:** URLs sem arquivo correspondente recebem a página `/not-found` com status 404 (regra em `netlify.toml`). `/hackaton` redireciona (301) para `/hackathons`.
- **Nova página:** adicionar a rota com `title` e `data.seo`, incluir em `public/sitemap.xml` e, se for uma rota estática, ela é prerenderizada automaticamente pelo `**` de `src/app/app.routes.server.ts`.

### Domínio de produção

O domínio `https://gabrielaraujo.com` está escrito em quatro lugares. Se mudar, atualizar todos:

1. `src/app/seo/site.ts` (`SITE_URL`: canonical e `og:url`)
2. `src/index.html` (`og:image`, `twitter:image` e JSON-LD)
3. `public/sitemap.xml`
4. `public/robots.txt` (linha `Sitemap:`)

### Checklist pós-deploy

- [ ] Abrir `/`, `/about`, `/projects`, `/contributions`, `/hackathons` e conferir o status 200; `/qualquer-coisa` deve dar 404 e `/hackaton` deve redirecionar.
- [ ] Conferir `/robots.txt` e `/sitemap.xml` em produção.
- [ ] Validar o JSON-LD da Home no [validador do schema.org](https://validator.schema.org/).
- [ ] Testar a prévia de compartilhamento (LinkedIn Post Inspector, WhatsApp, X).
- [ ] Cadastrar o site no [Google Search Console](https://search.google.com/search-console), enviar `sitemap.xml` e usar "Inspecionar URL" em `/` e `/about`.
- [ ] Rodar Lighthouse (SEO e Performance) nas rotas principais.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

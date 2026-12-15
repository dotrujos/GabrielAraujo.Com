# site-crawlability Specification

## Purpose

Garante que buscadores e crawlers encontrem, recebam e interpretem corretamente o conteúdo de cada rota do portfólio, incluindo URLs inexistentes.

## Requirements

### Requirement: HTML prerenderizado por rota
Cada rota pública SHALL ser entregue como documento HTML contendo seu conteúdo principal (incluindo o `h1`), sem depender de execução de JavaScript.

#### Scenario: Conteúdo visível sem JS
- **WHEN** `/projects` é requisitada sem executar JavaScript
- **THEN** a resposta contém o `h1` e a lista de projetos no HTML

### Requirement: URLs inexistentes retornam 404
Uma URL que não corresponde a nenhuma rota SHALL responder com status 404 e uma página de erro própria, sem reproduzir o conteúdo da Home.

#### Scenario: URL inválida
- **WHEN** `/rota-que-nao-existe` é requisitada
- **THEN** a resposta tem status 404 e exibe a página de não encontrado com link para a Home

#### Scenario: Home em /
- **WHEN** `/` é requisitada
- **THEN** a resposta tem status 200 e exibe a Home

### Requirement: robots.txt
O site SHALL servir `/robots.txt` que permite o rastreamento de todo o conteúdo público e informa a URL absoluta do sitemap.

#### Scenario: Leitura do robots
- **WHEN** `/robots.txt` é requisitado
- **THEN** a resposta é 200, não bloqueia nenhuma rota pública e contém `Sitemap: https://gabrielaraujo.com/sitemap.xml`

### Requirement: sitemap.xml
O site SHALL servir `/sitemap.xml` válido listando a URL absoluta canônica de cada rota pública, e somente elas.

#### Scenario: Conteúdo do sitemap
- **WHEN** `/sitemap.xml` é requisitado
- **THEN** a resposta lista `/`, `/about`, `/projects`, `/hackathons` e `/contributions`, e nenhuma URL de erro ou rota interna

### Requirement: Recursos críticos servidos localmente
Fontes e ícones usados na renderização inicial SHALL ser servidos pelo próprio domínio, sem folha de estilo externa bloqueante.

#### Scenario: Requisições externas
- **WHEN** a Home é carregada
- **THEN** nenhuma folha de estilo de CDN de terceiros é requisitada

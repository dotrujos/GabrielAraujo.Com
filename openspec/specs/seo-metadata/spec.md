# seo-metadata Specification

## Purpose

Garante que cada página pública do portfólio exponha metadados e dados estruturados próprios e corretos para buscadores e prévias em redes sociais.

## Requirements

### Requirement: Metadados únicos por rota
Cada rota pública SHALL expor `title`, `meta description`, `link rel=canonical`, `og:title`, `og:description` e `og:url` próprios, com o canonical e o `og:url` apontando para a URL absoluta da própria rota.

#### Scenario: Página Sobre
- **WHEN** um crawler lê o HTML de `/about`
- **THEN** o canonical e o `og:url` são `https://gabrielaraujo.com/about` e a description descreve a página Sobre

#### Scenario: Descriptions distintas
- **WHEN** as descriptions de todas as rotas públicas são comparadas
- **THEN** não há duas rotas com a mesma description

### Requirement: Imagem de compartilhamento dedicada
O site SHALL declarar uma imagem Open Graph/Twitter de 1200×630 com texto alternativo, usada por todas as rotas.

#### Scenario: Prévia em rede social
- **WHEN** a URL de qualquer rota é compartilhada
- **THEN** a prévia usa a imagem 1200×630 em formato `summary_large_image`

### Requirement: Dados estruturados da pessoa
A Home SHALL incluir JSON-LD válido do tipo `Person` (nome, cargo, URL, imagem e `sameAs` com os perfis públicos) e do tipo `WebSite`.

#### Scenario: Validação de rich results
- **WHEN** o HTML da Home é validado por um validador de schema.org
- **THEN** os blocos `Person` e `WebSite` são aceitos sem erros

### Requirement: Metadados presentes sem execução de JavaScript
Todos os metadados SHALL estar no HTML servido, sem depender de execução de JavaScript.

#### Scenario: Requisição sem JS
- **WHEN** o HTML de qualquer rota é obtido por uma requisição HTTP simples
- **THEN** o `<title>`, a description, o canonical e as tags Open Graph da rota estão presentes

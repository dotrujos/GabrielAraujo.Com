// único lugar com o domínio de produção; canonical, og:url, sitemap e JSON-LD derivam dele
export const SITE_URL = 'https://gabrielaraujo.com';
export const SITE_NAME = 'Gabriel Araújo';

export interface RouteSeo {
  /** caminho público da rota, começando por "/" */
  path: string;
  description: string;
  /** páginas fora do índice (ex.: 404) */
  noindex?: boolean;
}

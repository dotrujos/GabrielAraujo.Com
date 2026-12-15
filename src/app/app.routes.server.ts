import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // a rota curinga (**) renderiza a página 404; esse caminho é a cópia
  // estática que o Netlify devolve com status 404 (ver netlify.toml)
  { path: 'not-found', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender }
];

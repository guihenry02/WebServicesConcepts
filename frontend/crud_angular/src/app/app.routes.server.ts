import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // RenderMode.Client = renderizado no browser (SPA).
  // Necessário para rotas que buscam dados dinâmicos de uma API externa,
  // pois o servidor Node.js do SSR não tem acesso ao backend Spring Boot.
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];

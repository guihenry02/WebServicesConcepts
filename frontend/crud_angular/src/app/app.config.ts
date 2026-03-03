// ============================================================
// app.config.ts
//
// Configuração central da aplicação Angular.
// Aqui registramos os "providers" — serviços globais que o
// Angular injeta onde precisar.
//
// provideRouter(routes)     → ativa o sistema de roteamento
// provideHttpClient()       → ativa o HttpClient para fazer
//                             chamadas HTTP ao backend Spring Boot
// ============================================================

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';

import { routes } from './app.routes';
import { AuthInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // withInterceptorsFromDi() ativa interceptors registrados via HTTP_INTERCEPTORS
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
};

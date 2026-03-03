import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../components/auth/authService';

/**
 * Guard que protege rotas que exigem role ROLE_ADMIN.
 * Redireciona para /auth/login se o usuário não estiver autenticado
 * ou não for administrador.
 */
@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {

  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.isAdmin()) {
      return true;
    }
    this.router.navigate(['/auth/login']);
    return false;
  }
}

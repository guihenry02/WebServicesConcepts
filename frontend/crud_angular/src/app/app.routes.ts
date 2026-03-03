// ============================================================
// app.routes.ts
// ============================================================

import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { AuthFormComponent } from './components/auth/auth-form.component';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  // Raiz redireciona para login
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  // Rota pública — login
  { path: 'auth/login', component: AuthFormComponent },

  // Rotas protegidas — somente ROLE_ADMIN
  { path: 'users',          component: UserListComponent, canActivate: [AdminGuard] },
  { path: 'users/new',      component: UserFormComponent, canActivate: [AdminGuard] },
  { path: 'users/edit/:id', component: UserFormComponent, canActivate: [AdminGuard] },
];

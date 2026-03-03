import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface LoginResponse {
  token: string;
  role: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly BASE = 'http://localhost:8080/auth';
  private readonly TOKEN_KEY = 'app_token';
  private readonly ROLE_KEY  = 'app_role';
  private readonly EMAIL_KEY = 'app_email';

  constructor(private http: HttpClient, private router: Router) {}

  /**
   * Chama POST /auth/login, armazena token + role no localStorage.
   * O backend retorna 403 se o usuário não for ROLE_ADMIN.
   */
  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.BASE}/login`, { email, password })
      .pipe(
        tap(res => {
          localStorage.setItem(this.TOKEN_KEY, res.token);
          localStorage.setItem(this.ROLE_KEY,  res.role);
          localStorage.setItem(this.EMAIL_KEY, res.email);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ROLE_KEY);
    localStorage.removeItem(this.EMAIL_KEY);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getEmail(): string | null {
    return localStorage.getItem(this.EMAIL_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return localStorage.getItem(this.ROLE_KEY) === 'ROLE_ADMIN';
  }
}

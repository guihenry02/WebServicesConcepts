// ============================================================
// user.service.ts
// Responsável por TODA comunicação HTTP com o backend.
// Os componentes não falam diretamente com a API — eles usam
// este service. Isso separa lógica de UI da lógica de dados.
// ============================================================

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserRequest, UserResponse } from '../models/user.model';

@Injectable({
  // providedIn: 'root' = este service é um singleton disponível
  // em toda a aplicação sem precisar declarar em nenhum módulo.
  providedIn: 'root'
})
export class UserService {

  // URL base da API Spring Boot
  private readonly apiUrl = 'http://localhost:8080/users';

  // inject() é a forma moderna de injetar dependências no Angular 17+
  private http = inject(HttpClient);

  // ----------------------------------------------------------
  // GET /users  →  retorna lista de todos os usuários
  // Observable<UserResponse[]> = um "stream" assíncrono que
  // resolve para um array de UserResponse quando a resposta chegar
  // ----------------------------------------------------------
  getAll(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(this.apiUrl);
  }

  // ----------------------------------------------------------
  // GET /users/:id  →  retorna um usuário pelo ID
  // ----------------------------------------------------------
  getById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/${id}`);
  }

  // ----------------------------------------------------------
  // POST /users  →  cria um novo usuário
  // Recebe UserRequest (name, email, password), retorna UserResponse
  // ----------------------------------------------------------
  create(dto: UserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.apiUrl, dto);
  }

  // ----------------------------------------------------------
  // PUT /users/:id  →  atualiza um usuário existente
  // ----------------------------------------------------------
  update(id: number, dto: UserRequest): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.apiUrl}/${id}`, dto);
  }

  // ----------------------------------------------------------
  // DELETE /users/:id  →  remove um usuário
  // void = não esperamos corpo na resposta (204 No Content)
  // ----------------------------------------------------------
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

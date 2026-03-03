// ============================================================
// user.model.ts
// Espelha exatamente os DTOs do backend Spring Boot.
// Isso cria um "contrato" entre front e back.
// ============================================================

// O que enviamos ao backend (POST /users  ou  PUT /users/:id)
export interface UserRequest {
  name: string;
  email: string;
  password: string;
}

// O que o backend nos devolve (nunca inclui senha — bom!)
export interface UserResponse {
  id: number;
  name: string;
  email: string;
}

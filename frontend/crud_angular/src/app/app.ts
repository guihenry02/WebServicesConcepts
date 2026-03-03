// ============================================================
// app.ts — Componente raiz da aplicação
//
// É o ponto de entrada visual. Renderiza o <router-outlet>
// que é o "slot" onde os componentes de rota aparecem.
//
// Quando você acessa /users → UserListComponent aparece aqui.
// Quando você acessa /users/new → UserFormComponent aparece aqui.
// ============================================================

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

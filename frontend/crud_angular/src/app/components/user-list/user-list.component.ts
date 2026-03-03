import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { UserResponse } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.component.html'
})

export class UserListComponent {

  // signals = estado reativo simples, sem subscribe manual
  users = signal<UserResponse[]>([]);
  loading = signal(true);   // começa TRUE — já exibe "Carregando..." imediatamente
  errorMessage = signal('');

  private userService = inject(UserService);
  private router = inject(Router);

  constructor() {
    // constructor() é chamado no browser — carrega a lista na criação
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.userService.getAll().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('[UserList] erro ao carregar:', err);
        this.errorMessage.set('Erro ao carregar usuários. Verifique se o backend está rodando em localhost:8080.');
        this.loading.set(false);
      }
    });
  }

  editUser(id: number): void {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: number, name: string): void {
    if (!confirm(`Deseja realmente deletar o usuário "${name}"?`)) return;

    this.userService.delete(id).subscribe({
      next: () => this.loadUsers(),
      error: (err) => {
        console.error('[UserList] erro ao deletar:', err);
        this.errorMessage.set('Erro ao deletar usuário.');
      }
    });
  }
}

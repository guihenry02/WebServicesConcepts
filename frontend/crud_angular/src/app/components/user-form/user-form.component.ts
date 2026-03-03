// ============================================================
// user-form.component.ts
//
// Este componente serve para CRIAR e EDITAR usuários.
// Uma única tela para os dois casos — detecta pelo ID na URL.
//
// FLUXO CRIAR (URL: /users/new):
//   1. id = null → título "Novo Usuário", formulário vazio
//   2. Submit → chama UserService.create() → POST /users
//   3. Sucesso → navega de volta para /users
//
// FLUXO EDITAR (URL: /users/edit/:id):
//   1. ngOnInit lê o :id da URL
//   2. Chama UserService.getById(id) → GET /users/:id
//   3. Preenche o formulário com dados do usuário
//   4. Submit → chama UserService.update() → PUT /users/:id
//   5. Sucesso → navega de volta para /users
// ============================================================

import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html'
})
export class UserFormComponent implements OnInit {

  // O formulário reativo — Angular gerencia os valores e validações
  form!: FormGroup;

  // Se tiver ID = modo edição. Se null = modo criação
  editingId: number | null = null;

  loading = false;
  submitting = false;
  errorMessage = '';

  // Injeções modernas (Angular 17+)
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  // ActivatedRoute dá acesso aos parâmetros da URL atual (ex: :id)
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    // Constrói o formulário com campos e suas validações
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      // Senha é required apenas ao criar; na edição pode ficar em branco = não altera
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Lê o parâmetro :id da URL
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editingId = Number(idParam);
      this.loadUser(this.editingId);
    }
  }

  // Carrega dados do usuário para preencher o formulário no modo edição
  loadUser(id: number): void {
    this.loading = true;
    this.userService.getById(id).subscribe({
      next: (user) => {
        // patchValue preenche os campos do formulário com os dados recebidos
        this.form.patchValue({
          name: user.name,
          email: user.email
          // senha não preenchemos — campo fica vazio e o usuário reinsere se quiser mudar
        });
        // Torna a senha opcional na edição
        this.form.get('password')?.clearValidators();
        this.form.get('password')?.updateValueAndValidity();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Usuário não encontrado.';
        this.loading = false;
      }
    });
  }

  // Getter auxiliar para verificar campos inválidos no template
  get f() { return this.form.controls; }

  // Chamado quando o usuário submete o formulário
  onSubmit(): void {
    // Se o formulário for inválido, marca todos os campos como "touched"
    // para mostrar as mensagens de erro
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const dto = this.form.value;

    if (this.editingId) {
      // MODO EDIÇÃO → PUT /users/:id
      this.userService.update(this.editingId, dto).subscribe({
        next: () => this.router.navigate(['/users']),
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao atualizar usuário.';
          this.submitting = false;
        }
      });
    } else {
      // MODO CRIAÇÃO → POST /users
      this.userService.create(dto).subscribe({
        next: () => this.router.navigate(['/users']),
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao criar usuário.';
          this.submitting = false;
        }
      });
    }
  }

  // Cancela e volta para a lista
  cancel(): void {
    this.router.navigate(['/users']);
  }
}

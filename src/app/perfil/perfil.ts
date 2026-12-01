import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Perfil as PerfilModel } from '../core/auth-service';
import { CepService, Endereco } from '../core/cep-service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {
  private auth = inject(AuthService);
  private cepService = inject(CepService);
  private router = inject(Router);

  perfil = signal<PerfilModel | null>(null);

  cep = signal('40140-110');
  endereco = signal<Endereco | null>(null);
  mensagemCep = signal('');

  constructor() {
    // Sem token, o servidor responde 401 e o erroInterceptor manda para /entrar.
    this.auth.perfil().subscribe({
      next: p => this.perfil.set(p),
      error: () => {} // o erroInterceptor já tratou o 401
    });
  }

  atualizarCep(evento: Event) {
    this.cep.set((evento.target as HTMLInputElement).value);
  }

  buscarCep() {
    this.endereco.set(null);
    this.mensagemCep.set('');

    this.cepService.buscar(this.cep()).subscribe({
      next: e => {
        if (e) {
          this.endereco.set(e);
        } else {
          this.mensagemCep.set('CEP não encontrado.');
        }
      },
      error: () => this.mensagemCep.set('CEP inválido. Use 8 números.')
    });
  }

  sair() {
    this.auth.sair();
    this.router.navigate(['/entrar']);
  }
}

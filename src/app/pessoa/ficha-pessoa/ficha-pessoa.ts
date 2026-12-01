import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ErrosPessoa, Pessoa, PessoaCompleta, Rascunho, fichaEmBranco } from '../pessoa.model';
import { PESSOAS } from '../pessoa.dados';
import { CURSOS_VALIDOS } from '../pessoa.validacao';
import { validarFicha } from './ficha.validacao';

@Component({
  selector: 'app-ficha-pessoa',
  imports: [FormsModule],
  templateUrl: './ficha-pessoa.html',
  styleUrl: './ficha-pessoa.css'
})
export class FichaPessoa {
  readonly cursos = CURSOS_VALIDOS;
  readonly ufs = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
    'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  pessoas: Pessoa[] = [...PESSOAS];
  rascunho: Rascunho = fichaEmBranco();
  tocados: Record<string, boolean> = {};

  get erros(): ErrosPessoa {
    return validarFicha(this.rascunho, this.pessoas);
  }

  get totalDeErros(): number {
    return Object.keys(this.erros).length;
  }

  marcarTocado(campo: string): void {
    this.tocados[campo] = true;
  }

  salvar(): void {
    if (this.totalDeErros > 0) return;

    // a confirmação de senha não vai para o modelo
    const { confirmarSenha, ...pessoa } = this.rascunho;
    const id = Math.max(0, ...this.pessoas.map(p => p.id)) + 1;

    // copia também o endereco, senão os dois objetos apontam para o mesmo
    const nova: PessoaCompleta = { ...pessoa, id, endereco: { ...pessoa.endereco } };
    this.pessoas = [...this.pessoas, nova];
    this.rascunho = fichaEmBranco();
    this.tocados = {};
  }
}

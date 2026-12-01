import { Component } from '@angular/core';
import { Pessoa as PessoaModel } from './pessoa.model';
import { PESSOAS } from './pessoa.dados';
import { validarIdsUnicos, validarPessoa } from './pessoa.validacao';

@Component({
  selector: 'app-pessoa',
  templateUrl: './pessoa.html',
  styleUrl: './pessoa.css'
})
export class Pessoa {
  pessoas: PessoaModel[] = [
    ...PESSOAS,
    // quinto registro propositalmente errado (o id 4 repetido é do desafio)
    { id: 4, nome: 'Eva 2', curso: 'Medicina', email: 'eva.exemplo.com',
      telefone: '7199', ativo: true, vinculo: 'aluno' }
  ];

  // calculado uma vez só
  resultados = this.pessoas.map(pessoa => ({
    pessoa,
    erros: validarPessoa(pessoa)
  }));

  avisosDeId = validarIdsUnicos(this.pessoas);
}

import { Pessoa } from './pessoa.model';

export const PESSOAS: Pessoa[] = [
  { id: 1, nome: 'Ana Souza', curso: 'Engenharia de Computação', email: 'ana@exemplo.com',
    telefone: '7199999999', ativo: true, vinculo: 'aluno' },
  { id: 2, nome: 'João', curso: 'Sistemas de Informação', email: 'joao@exemplo.com',
    telefone: '71999999998', ativo: true, vinculo: 'professor' },
  { id: 3, nome: 'Maria', curso: 'Ciência da Computação', email: 'maria@exemplo.com',
    ativo: true, vinculo: 'convidado' },
  { id: 4, nome: 'cibele', curso: 'Sistemas de Informação', email: 'cibele@maismais.com',
    telefone: '71991234780', ativo: true, vinculo: 'aluno' }
];

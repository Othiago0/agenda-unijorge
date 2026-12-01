import { Pessoa } from './pessoa.model';
import {
  validarCurso, validarEmail, validarIdsUnicos, validarNome, validarPessoa, validarTelefone
} from './pessoa.validacao';

const certa: Pessoa = {
  id: 1, nome: 'Ana Souza', curso: 'Sistemas de Informação',
  email: 'ana@exemplo.com', ativo: true, vinculo: 'aluno'
};

describe('Validação de Pessoa', () => {
  it('nome', () => {
    expect(validarNome('Ana')).toBeNull();
    expect(validarNome('Al')).not.toBeNull();
    expect(validarNome('Eva 2')).not.toBeNull();
  });

  it('e-mail', () => {
    expect(validarEmail('ana@exemplo.com')).toBeNull();
    expect(validarEmail('')).not.toBeNull();
    expect(validarEmail('eva#exemplo')).not.toBeNull();
  });

  it('telefone é opcional', () => {
    expect(validarTelefone()).toBeNull();
    expect(validarTelefone('7133334444')).toBeNull();
    expect(validarTelefone('(71) 98888-7777')).toBeNull();
    expect(validarTelefone('7199')).not.toBeNull();
  });

  it('curso', () => {
    expect(validarCurso('Ciência da Computação')).toBeNull();
    expect(validarCurso('Medicina')).not.toBeNull();
  });

  it('junta as mensagens', () => {
    expect(validarPessoa(certa)).toEqual([]);
    const errada: Pessoa = {
      ...certa, nome: 'Eva 2', email: 'eva', telefone: '1', curso: 'Medicina'
    };
    expect(validarPessoa(errada).length).toBe(4);
  });

  it('ids únicos', () => {
    expect(validarIdsUnicos([certa, { ...certa, id: 2 }])).toEqual([]);
    expect(validarIdsUnicos([certa, certa, certa])).toEqual(['O id 1 está repetido.']);
  });
});

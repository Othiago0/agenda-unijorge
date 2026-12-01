import { TestBed } from '@angular/core/testing';
import { Rascunho, Vinculo, fichaEmBranco } from '../pessoa.model';
import { FichaPessoa } from './ficha-pessoa';
import { validarFicha } from './ficha.validacao';

function fichaValida(): Rascunho {
  const ficha = fichaEmBranco();
  return {
    ...ficha,
    nome: 'Marina Alves Ribeiro', dataNascimento: '2000-03-15', sexo: 'feminino',
    nacionalidade: 'brasileira', nomeMae: 'Joana Alves', cpf: '529.982.247-25',
    email: 'marina@exemplo.com', celular: '71988887777',
    endereco: {
      ...ficha.endereco, cep: '40140-110', logradouro: 'Avenida Sete de Setembro',
      numero: '10', bairro: 'Barra', cidade: 'Salvador', uf: 'BA'
    },
    curso: 'Sistemas de Informação', matricula: '12345', semestre: 4,
    dataIngresso: '2025-02-01', senha: 'segredo123', confirmarSenha: 'segredo123',
    aceitaTermos: true
  };
}

describe('Ficha de cadastro', () => {
  const emBranco = (vinculo: Vinculo) =>
    Object.keys(validarFicha({ ...fichaEmBranco(), vinculo })).length;

  it('em branco: 21 aluno, 20 professor, 19 convidado', () => {
    expect(emBranco('aluno')).toBe(21);
    expect(emBranco('professor')).toBe(20);
    expect(emBranco('convidado')).toBe(19);
  });

  it('ficha correta não tem erros', () => {
    expect(validarFicha(fichaValida())).toEqual({});
  });

  it('CPF repetido, confirmação diferente e estrangeiro sem passaporte: 3 campos', () => {
    const erros = validarFicha({
      ...fichaValida(), cpf: '111.111.111-11', confirmarSenha: 'outra123',
      nacionalidade: 'estrangeira'
    });
    expect(Object.keys(erros).sort()).toEqual(['confirmarSenha', 'cpf', 'passaporte']);
  });

  it('regras de professor, ingresso e e-mail alternativo', () => {
    const erros = validarFicha({
      ...fichaValida(), vinculo: 'professor', dataIngresso: '1999-01-01',
      emailAlternativo: 'marina@exemplo.com'
    });
    expect(Object.keys(erros).sort())
      .toEqual(['dataIngresso', 'email', 'emailAlternativo', 'telefone']);
  });

  it('salva uma cópia, sem a confirmação, e limpa a ficha', () => {
    const ficha = TestBed.runInInjectionContext(() => new FichaPessoa());
    const digitada = fichaValida();
    ficha.rascunho = digitada;
    ficha.salvar();

    const salva = ficha.pessoas[ficha.pessoas.length - 1];
    expect(ficha.pessoas.length).toBe(5);
    expect('confirmarSenha' in salva).toBe(false);
    expect('endereco' in salva && salva.endereco !== digitada.endereco).toBe(true);
    expect(ficha.rascunho.nome).toBe('');
  });
});

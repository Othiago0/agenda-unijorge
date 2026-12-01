import { Pessoa } from './pessoa.model';

export const CURSOS_VALIDOS = [
  'Engenharia de Computação',
  'Sistemas de Informação',
  'Ciência da Computação'
];

export function validarNome(nome: string): string | null {
  const limpo = nome.trim();

  if (limpo.length < 3) {
    return 'O nome deve ter ao menos 3 caracteres.';
  }
  if (/\d/.test(limpo)) {
    return 'O nome não pode conter números.';
  }
  return null;
}

export function validarEmail(email: string): string | null {
  const limpo = email.trim();

  if (limpo.length === 0) {
    return 'O e-mail é obrigatório.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(limpo)) {
    return 'E-mail em formato inválido.';
  }
  return null;
}

export function validarTelefone(telefone?: string): string | null {
  // opcional: ausente (ou em branco) é válido
  if (telefone === undefined || telefone.trim() === '') {
    return null;
  }
  const digitos = telefone.replace(/\D/g, '');

  if (digitos.length < 10 || digitos.length > 11) {
    return 'O telefone deve ter 10 ou 11 dígitos, com DDD.';
  }
  return null;
}

export function validarCurso(curso: string): string | null {
  if (!CURSOS_VALIDOS.includes(curso)) {
    return `Curso não reconhecido: "${curso}".`;
  }
  return null;
}

export function validarPessoa(pessoa: Pessoa): string[] {
  return [
    validarNome(pessoa.nome),
    validarEmail(pessoa.email),
    validarTelefone(pessoa.telefone),
    validarCurso(pessoa.curso)
  ].filter((mensagem): mensagem is string => mensagem !== null);
}

// Desafio: precisa da lista inteira para saber se um id se repete
export function validarIdsUnicos(pessoas: Pessoa[]): string[] {
  const vistos = new Set<number>();
  const repetidos = new Set<number>();

  for (const pessoa of pessoas) {
    if (vistos.has(pessoa.id)) {
      repetidos.add(pessoa.id);
    }
    vistos.add(pessoa.id);
  }
  return [...repetidos].map(id => `O id ${id} está repetido.`);
}

import { CampoDoFormulario, ErrosPessoa, Pessoa, Rascunho } from '../pessoa.model';
import { obrigatorio, primeiroErro, quantidadeDeDigitos, tamanhoEntre } from '../validacao-generica';
import { validarCurso, validarEmail, validarNome, validarTelefone } from '../pessoa.validacao';

const DOMINIO_INSTITUCIONAL = '@unijorge.edu.br';

function validarCpf(cpf: string): string | null {
  const d = cpf.replace(/\D/g, '');
  // 11 dígitos e não pode ser o mesmo número repetido (111.111.111-11)
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return 'CPF inválido.';

  const digito = (quantidade: number) => {
    let soma = 0;
    for (let i = 0; i < quantidade; i++) {
      soma += Number(d[i]) * (quantidade + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return digito(9) === Number(d[9]) && digito(10) === Number(d[10]) ? null : 'CPF inválido.';
}

export function validarFicha(r: Rascunho, pessoas: Pessoa[] = []): ErrosPessoa {
  const erros: ErrosPessoa = {};

  // só cria a chave quando existe mensagem: ficha válida = objeto vazio
  const registrar = (campo: CampoDoFormulario, mensagem: string | null) => {
    if (mensagem !== null) erros[campo] = mensagem;
  };
  const texto = (campo: CampoDoFormulario, valor: string, rotulo: string, min: number, max: number) =>
    registrar(campo, primeiroErro(
      obrigatorio(valor, rotulo),
      tamanhoEntre(valor, min, max, rotulo)
    ));

  const aluno = r.vinculo === 'aluno';
  const professor = r.vinculo === 'professor';
  const e = r.endereco;

  // Identificação
  registrar('nome', validarNome(r.nome));
  registrar('dataNascimento', obrigatorio(r.dataNascimento, 'A data de nascimento'));
  registrar('sexo', obrigatorio(r.sexo, 'O sexo'));
  registrar('nacionalidade', obrigatorio(r.nacionalidade, 'A nacionalidade'));
  texto('nomeMae', r.nomeMae, 'O nome da mãe', 3, 80);

  // Documentos
  registrar('cpf', primeiroErro(obrigatorio(r.cpf, 'O CPF'), validarCpf(r.cpf)));
  // regra cruzada 1: passaporte depende da nacionalidade
  if (r.nacionalidade === 'estrangeira' && !r.passaporte?.trim()) {
    registrar('passaporte', 'Estrangeiro precisa informar o passaporte.');
  }

  // Contato
  registrar('email', validarEmail(r.email));
  if (!erros.email) {
    const email = r.email.trim().toLowerCase();
    // regra cruzada 3: e-mail institucional depende do vínculo
    if (professor && !email.endsWith(DOMINIO_INSTITUCIONAL)) {
      registrar('email', `Professor deve usar o e-mail ${DOMINIO_INSTITUCIONAL}.`);
    } else if (pessoas.some(p => p.email.toLowerCase() === email)) {
      registrar('email', 'Este e-mail já está cadastrado.');
    }
  }
  // regra cruzada 8: e-mail alternativo diferente do principal
  const alternativo = r.emailAlternativo?.trim() ?? '';
  if (alternativo) {
    registrar('emailAlternativo', alternativo.toLowerCase() === r.email.trim().toLowerCase()
      ? 'O e-mail alternativo deve ser diferente do principal.'
      : validarEmail(alternativo));
  }
  // regra cruzada 2: telefone obrigatório depende do vínculo
  registrar('telefone', primeiroErro(
    professor ? obrigatorio(r.telefone ?? '', 'O telefone') : null,
    validarTelefone(r.telefone)
  ));
  registrar('celular', primeiroErro(
    obrigatorio(r.celular, 'O celular'),
    quantidadeDeDigitos(r.celular, 11, 'O celular')
  ));

  // Endereço
  registrar('cep', primeiroErro(
    obrigatorio(e.cep, 'O CEP'),
    quantidadeDeDigitos(e.cep, 8, 'O CEP')
  ));
  texto('logradouro', e.logradouro, 'O logradouro', 3, 100);
  registrar('numero', obrigatorio(e.numero, 'O número'));
  texto('bairro', e.bairro, 'O bairro', 2, 60);
  texto('cidade', e.cidade, 'A cidade', 2, 60);
  registrar('uf', obrigatorio(e.uf, 'A UF'));

  // Vínculo acadêmico
  registrar('curso', validarCurso(r.curso));
  // regra cruzada 4: matrícula obrigatória para aluno
  if (aluno) {
    registrar('matricula', obrigatorio(r.matricula ?? '', 'A matrícula'));
  }
  // regra cruzada 5: semestre obrigatório para aluno
  const semestre = r.semestre ?? null;
  if (semestre === null) {
    if (aluno) registrar('semestre', 'O semestre não pode ficar em branco.');
  } else if (!Number.isInteger(semestre) || semestre < 1 || semestre > 12) {
    registrar('semestre', 'O semestre deve ser um número de 1 a 12.');
  }
  registrar('dataIngresso', obrigatorio(r.dataIngresso, 'A data de ingresso'));
  // regra cruzada 6: ingresso depois do nascimento (AAAA-MM-DD compara como texto, sem fuso)
  if (r.dataIngresso && r.dataNascimento && r.dataIngresso <= r.dataNascimento) {
    registrar('dataIngresso', 'O ingresso deve ser depois do nascimento.');
  }

  // Acesso e preferências
  texto('senha', r.senha, 'A senha', 8, 50);
  // regra cruzada 7: confirmação igual à senha
  registrar('confirmarSenha', primeiroErro(
    obrigatorio(r.confirmarSenha, 'A confirmação da senha'),
    r.confirmarSenha !== r.senha ? 'As senhas não conferem.' : null
  ));
  registrar('aceitaTermos', r.aceitaTermos ? null : 'É preciso aceitar os termos.');

  return erros;
}

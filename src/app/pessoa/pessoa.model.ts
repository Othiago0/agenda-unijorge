export type Vinculo = 'aluno' | 'professor' | 'convidado';

export interface Pessoa {
  id: number;
  nome: string;
  curso: string;
  email: string;
  telefone?: string;
  ativo: boolean;
  vinculo: Vinculo;
}

export interface Endereco {
  cep: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
}

export type Nacionalidade = '' | 'brasileira' | 'estrangeira';

export interface PessoaCompleta extends Pessoa {
  nomeSocial?: string;
  dataNascimento: string; // formato do <input type="date">: 2007-03-15
  sexo: string;
  estadoCivil?: string;
  nacionalidade: Nacionalidade;
  nomeMae: string;
  cpf: string;
  rg?: string;
  passaporte?: string;
  emailAlternativo?: string;
  celular: string;
  endereco: Endereco;
  matricula?: string;
  semestre?: number | null; // input type="number" vazio vira null
  dataIngresso: string;
  senha: string;
  aceitaTermos: boolean;
  receberNovidades: boolean;
}

// existe só enquanto se digita
export type Rascunho = PessoaCompleta & { confirmarSenha: string };

export type CampoDoFormulario =
  | keyof Omit<PessoaCompleta, 'endereco'>
  | keyof Endereco
  | 'confirmarSenha';

export type ErrosPessoa = Partial<Record<CampoDoFormulario, string>>;

export function fichaEmBranco(): Rascunho {
  return {
    id: 0, nome: '', nomeSocial: '', dataNascimento: '', sexo: '', estadoCivil: '',
    nacionalidade: '', nomeMae: '',
    cpf: '', rg: '', passaporte: '',
    email: '', emailAlternativo: '', telefone: '', celular: '',
    endereco: {
      cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', uf: ''
    },
    vinculo: 'aluno', curso: '', matricula: '', semestre: null, dataIngresso: '',
    senha: '', confirmarSenha: '', aceitaTermos: false, receberNovidades: false, ativo: true
  };
}

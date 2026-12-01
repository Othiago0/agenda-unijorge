// Cada função sabe uma regra só, e nada sobre pessoas.
// Devolve a mensagem de erro, ou null quando está tudo certo.

export function obrigatorio(valor: string, campo: string): string | null {
  return valor.trim().length === 0 ? `${campo} não pode ficar em branco.` : null;
}

// vazio devolve null de propósito: quem reclama de vazio é o obrigatorio
export function tamanhoEntre(valor: string, min: number, max: number, campo: string): string | null {
  const tamanho = valor.trim().length;
  if (tamanho === 0) return null;
  return tamanho < min || tamanho > max
    ? `${campo} deve ter de ${min} a ${max} caracteres.`
    : null;
}

export function quantidadeDeDigitos(valor: string, quantidade: number, campo: string): string | null {
  if (valor.trim().length === 0) return null;
  return valor.replace(/\D/g, '').length !== quantidade
    ? `${campo} deve ter ${quantidade} dígitos.`
    : null;
}

export function primeiroErro(...verificacoes: Array<string | null>): string | null {
  return verificacoes.find(mensagem => mensagem !== null) ?? null;
}

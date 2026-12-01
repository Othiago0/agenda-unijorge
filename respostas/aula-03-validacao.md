# Aula 03 · Validação

## Questões

**1.** O tipo real de `telefone` dentro da função é `string | undefined`. A primeira linha precisa tratar a ausência: `if (telefone === undefined || telefone.trim() === '') return null;`.

**2.** `JSON.parse` devolve `any`, e o `as Pessoa` só manda o compilador confiar que aquilo é uma `Pessoa`. Ele não converte nem confere nada quando o programa roda.

**3.** Três: nome, e-mail e curso (o telefone ausente é válido). O `id` com texto nem é conferido. Tipar ajuda enquanto se escreve o código; validar confere o dado que chega.

## Desafio

`validarIdsUnicos` não cabe em `validarPessoa` porque esta recebe uma pessoa só.
Saber se um id se repete exige comparar com a lista inteira.

## Experimento (fazer no seu computador para tirar o print)

1. No `src/app/pessoa/pessoa.ts`, logo depois dos imports, cole:

```ts
const jsonDaApi = '{ "id": "sete", "nome": "", "curso": "Medicina", '
  + '"email": "eva#exemplo", "vinculo": "aluno", "ativo": true }';
const pessoaFalsa = JSON.parse(jsonDaApi) as PessoaModel;
console.log(pessoaFalsa.nome.toUpperCase());
console.log(pessoaFalsa.id.toFixed(2));
console.log(validarPessoa(pessoaFalsa));
```

2. Rode `ng serve`, abra a página, aperte F12 e olhe o Console. A linha do `toFixed` dá erro (`toFixed is not a function`). Tire o print.
3. Como o erro interrompe o código, apague só a linha do `toFixed`, salve e veja as mensagens do `validarPessoa`.
4. **Apague o trecho inteiro** antes de entregar.

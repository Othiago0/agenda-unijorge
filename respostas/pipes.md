# Pipes

## Questões

**1.** Porque o dado mudaria de verdade: ao editar e salvar, iria `'Cartão de crédito'` no lugar de `'cartao'`, valor que o sistema não reconhece. O pipe muda só a tela.

**2.** "Pegue `evento.titulo`, passe por `slice`, usando 0 e 10; passe por `uppercase`." Para `'Semana de Tecnologia'` sai `SEMANA DE ` (10 caracteres, com o espaço no final).

**3.** Devolver o original não esconde a informação: a pessoa ainda lê o que foi guardado e percebe o que corrigir. Com `''` o dado some, e com `'inválido'` não se sabe qual era.

**4.** Para o teste controlar a data. Sem o parâmetro, o resultado mudaria a cada dia e não daria para testar "Hoje", "Amanhã" e "Encerrado" com datas fixas.

**5.** O pipe puro só roda de novo quando o valor de entrada muda. À meia-noite a data do evento continua a mesma, então o texto não é recalculado.

**6.** `computed`. Filtrar lista não é formatar um valor; o `computed` recalcula quando o signal da lista muda, enquanto um pipe puro não percebe um `push` na mesma lista.

## Desafio: mascaraEmail e a LGPD

O e-mail é um dado pessoal, e a LGPD pede que se exponha só o necessário.
O pipe não protege de verdade: o e-mail completo continua chegando ao navegador (Network e código); a proteção precisa ser feita no servidor.

---
description: Realizar uma validação funcional do Dashboard B3 antes de considerar uma etapa concluída.
---

# Testar Aplicação

## Objetivo

Realizar uma validação funcional do Dashboard B3 antes de considerar uma etapa concluída.

---

## 1. Executar aplicação

Inicie a aplicação utilizando o comando definido no projeto.

Verifique se a aplicação inicia sem erros.

---

## 2. Verificar console

Verifique:

- erros JavaScript;
- warnings relevantes;
- erros de rede;
- falhas de componentes;
- erros relacionados à API.

---

## 3. Testar tickers

Teste individualmente:

- PETR4;
- VALE3;
- ITUB4;
- MGLU3.

Para cada ticker verificar:

- preço atual;
- variação;
- máxima;
- mínima;
- volume;
- histórico;
- gráfico.

---

## 4. Testar seleção

Troque entre os quatro tickers.

Verifique se:

- os dados são atualizados;
- o gráfico é atualizado;
- não existem dados do ticker anterior sendo apresentados incorretamente.

---

## 5. Testar comparação

Selecione diferentes ações para comparação.

Verifique:

- dados corretos;
- legenda;
- gráfico;
- responsividade;
- interpretação adequada do desempenho.

---

## 6. Testar carteira

Crie pelo menos uma posição.

Verifique:

- ticker;
- quantidade;
- preço de compra;
- valor investido;
- valor atual;
- lucro ou prejuízo;
- rentabilidade.

Teste pelo menos um cenário de lucro e um cenário de prejuízo.

---

## 7. Testar múltiplas posições

Adicione mais de uma ação.

Verifique:

- soma do valor investido;
- soma do valor atual;
- resultado consolidado;
- rentabilidade consolidada.

---

## 8. Testar LocalStorage

1. Adicione uma posição.
2. Recarregue a página.
3. Verifique se a posição permanece.
4. Verifique se o preço atual continua vindo da API.
5. Verifique se os cálculos são atualizados.

---

## 9. Testar atualização

Utilize o botão de atualização.

Verifique:

- nova consulta à API;
- atualização dos dados;
- atualização da carteira;
- preservação das posições.

---

## 10. Testar erros

Verifique o comportamento quando:

- a API falhar;
- houver erro de rede;
- não houver dados;
- ocorrer uma resposta inesperada.

A aplicação deve apresentar uma mensagem compreensível.

---

## 11. Responsividade

Teste pelo menos:

- desktop;
- largura de tablet;
- celular.

Verifique:

- cards;
- gráficos;
- tabela;
- formulário;
- botões;
- textos;
- espaçamentos.

---

## 12. Resultado

Produza um relatório curto contendo:

### Testes executados

Lista dos testes realizados.

### Resultados

Indicar:

- aprovado;
- reprovado;
- parcialmente aprovado.

### Problemas encontrados

Descrever problemas encontrados.

### Próximas correções

Listar o que precisa ser corrigido.

Não alterar o código automaticamente durante este workflow, a menos que isso seja solicitado explicitamente.
---
trigger: always_on
---

# B3 Dashboard - Requisitos Obrigatórios do Desafio

## Objetivo

Esta regra contém os requisitos obrigatórios da atividade.

Estes requisitos devem ser tratados como critérios de aceitação da aplicação.

Nenhuma funcionalidade obrigatória deve ser removida ou ignorada sem autorização explícita do usuário.

---

## 1. Tickers disponíveis

A aplicação deve permitir consultar:

- PETR4
- VALE3
- ITUB4
- MGLU3

A busca livre por outros papéis da B3 não é obrigatória.

---

## 2. Dados da ação

Para a ação selecionada, apresentar:

- preço atual;
- variação percentual;
- máxima;
- mínima;
- volume negociado.

---

## 3. Seleção de ação

O usuário deve conseguir selecionar entre:

- PETR4;
- VALE3;
- ITUB4;
- MGLU3.

A seleção deve atualizar os dados apresentados na interface.

---

## 4. Histórico

A aplicação deve apresentar histórico de preços da ação selecionada.

O histórico deve ser obtido através da API.

---

## 5. Gráfico

A aplicação deve apresentar um gráfico visual do histórico de preços.

O gráfico deve ser responsivo e legível.

---

## 6. Comparação

A aplicação deve permitir comparar o desempenho de diferentes ações.

A comparação deve permitir analisar adequadamente a evolução dos ativos.

Quando apropriado, utilizar normalização para comparar desempenho percentual.

---

## 7. Carteira simulada

O usuário deve conseguir criar uma carteira de investimentos simulada.

Cada posição deve permitir informar:

- ticker;
- quantidade de ações;
- preço de compra.

---

## 8. Cálculos da carteira

A aplicação deve calcular automaticamente:

### Valor total investido

quantidade × preço de compra

### Valor atual

quantidade × preço atual

### Lucro ou prejuízo

valor atual - valor investido

### Rentabilidade percentual

((valor atual - valor investido) / valor investido) × 100

---

## 9. Resultado positivo e negativo

A interface deve diferenciar visualmente:

- lucro;
- prejuízo.

Os indicadores devem ser claros para o usuário.

---

## 10. LocalStorage

A carteira simulada deve utilizar LocalStorage.

Ao recarregar a página:

- as posições cadastradas devem permanecer;
- os preços atuais devem ser novamente obtidos da API;
- os cálculos devem ser atualizados com os preços atuais.

---

## 11. Atualização

A aplicação deve permitir realizar uma nova consulta à API.

Após a atualização:

- os dados atuais devem ser atualizados;
- os dados da carteira devem ser recalculados;
- as posições da carteira não podem desaparecer.

---

## 12. Erros

A aplicação deve apresentar mensagens de erro quando:

- uma ação não puder ser encontrada;
- houver problema na consulta da API;
- houver problema de rede;
- a resposta da API for inválida ou incompleta.

---

## 13. Interface

A interface deve ser:

- organizada;
- funcional;
- responsiva.

Deve funcionar adequadamente em desktop e dispositivos móveis.

---

## 14. Vibecoding

O desenvolvimento deve utilizar:

- Vibecoding;
- Inteligência Artificial;
- prompts direcionados pelo aluno;
- testes;
- identificação de erros;
- novos prompts para correções e melhorias.

---

## 15. Aplicação executável

Ao final:

- o projeto deve executar;
- as funcionalidades obrigatórias devem estar implementadas;
- a aplicação deve ser demonstrável.

---

## 16. README

O repositório deve possuir README.md.

O README deve apresentar alguns dos prompts utilizados durante o desenvolvimento, demonstrando como a Inteligência Artificial foi conduzida durante o processo.

---

## Critério de conclusão

Antes de considerar o projeto concluído, verificar todos os requisitos desta regra.

Nenhum item obrigatório deve permanecer sem implementação.
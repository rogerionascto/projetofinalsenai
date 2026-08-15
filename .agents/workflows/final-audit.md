---
description: Realizar uma auditoria completa do Dashboard B3 antes da entrega.
---

# Auditoria Final do Projeto

## Objetivo

Realizar uma auditoria completa do Dashboard B3 antes da entrega.

Não implementar correções automaticamente nesta etapa.

Primeiro identificar os problemas.

---

## 1. Requisitos funcionais

Verificar individualmente:

- [ ] PETR4
- [ ] VALE3
- [ ] ITUB4
- [ ] MGLU3
- [ ] preço atual
- [ ] variação percentual
- [ ] máxima
- [ ] mínima
- [ ] volume
- [ ] seleção de ticker
- [ ] histórico
- [ ] gráfico
- [ ] comparação entre ações
- [ ] carteira simulada
- [ ] ticker na carteira
- [ ] quantidade
- [ ] preço de compra
- [ ] valor investido
- [ ] valor atual
- [ ] lucro/prejuízo
- [ ] rentabilidade percentual
- [ ] indicadores positivos e negativos
- [ ] LocalStorage
- [ ] atualização dos dados
- [ ] mensagens de erro

---

## 2. API

Verificar:

- chamadas corretas;
- tratamento de erros;
- tratamento de loading;
- respostas vazias;
- respostas incompletas;
- ausência de dados;
- ausência de informações inventadas;
- atualização dos dados.

---

## 3. Cálculos

Validar manualmente alguns exemplos.

Para cada posição:

valor investido = quantidade × preço de compra

valor atual = quantidade × preço atual

resultado = valor atual - valor investido

rentabilidade = resultado / valor investido × 100

Verificar também a carteira consolidada.

---

## 4. LocalStorage

Verificar:

- salvamento;
- recuperação;
- atualização;
- remoção;
- comportamento quando não existe armazenamento;
- comportamento quando os dados armazenados são inválidos.

---

## 5. Interface

Verificar:

- organização;
- legibilidade;
- consistência visual;
- estados de carregamento;
- estados de erro;
- estados vazios;
- indicadores positivos;
- indicadores negativos;
- navegação;
- clareza das informações.

---

## 6. Responsividade

Verificar:

- desktop;
- tablet;
- celular.

Prestar atenção especialmente em:

- gráficos;
- cards;
- tabelas;
- formulários;
- botões;
- textos;
- overflow horizontal.

---

## 7. Código

Verificar:

- componentes excessivamente grandes;
- código duplicado;
- chamadas à API espalhadas;
- cálculos misturados com apresentação;
- variáveis com nomes pouco claros;
- imports desnecessários;
- dependências desnecessárias;
- erros de console.

Não realizar grandes refatorações automaticamente.

---

## 8. Segurança

Verificar se não existem no repositório:

- tokens;
- chaves privadas;
- senhas;
- credenciais;
- arquivos sensíveis.

---

## 9. README

Verificar se contém:

- descrição do projeto;
- objetivo;
- funcionalidades;
- stack;
- instruções de instalação;
- instruções para execução;
- API utilizada;
- processo de Vibecoding;
- exemplos de prompts;
- testes;
- deploy, quando disponível.

Não inventar informações ausentes.

---

## 10. Git

Verificar:

- arquivos desnecessários;
- arquivos sensíveis;
- organização dos commits;
- existência de .gitignore;
- ausência de credenciais.

Não executar comandos destrutivos.

---

## 11. Build

Executar o processo de build definido pelo projeto.

Verificar:

- erros;
- warnings relevantes;
- falhas de compilação;
- assets ausentes;
- problemas de configuração.

---

## 12. Resultado da auditoria

Produzir uma tabela:

| Área | Status | Problemas |
|---|---|---|
| Tickers | | |
| Dados da ação | | |
| Histórico | | |
| Gráficos | | |
| Comparação | | |
| Carteira | | |
| Cálculos | | |
| LocalStorage | | |
| Atualização | | |
| Erros | | |
| Responsividade | | |
| Interface | | |
| Código | | |
| README | | |
| Build | | |
| Segurança | | |

Utilizar os status:

- APROVADO
- PARCIAL
- REPROVADO

---

## 13. Critério de aprovação

O projeto somente deve ser considerado pronto para entrega quando:

- todos os requisitos obrigatórios estiverem implementados;
- não existirem erros críticos conhecidos;
- a aplicação executar corretamente;
- o build funcionar;
- a carteira persistir;
- os cálculos estiverem corretos;
- a API funcionar adequadamente;
- a interface estiver responsiva;
- o README estiver completo;
- os prompts utilizados estiverem documentados.

Se houver problemas, listar claramente as correções necessárias.

Não corrigir automaticamente nesta etapa.
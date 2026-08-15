---
description: Implementar uma nova funcionalidade do Dashboard B3 de forma incremental, segura e testável.
---

# Implementar Feature

## Objetivo

Implementar uma nova funcionalidade do Dashboard B3 de forma incremental, segura e testável.

---

## Procedimento

### Etapa 1 - Compreender

Antes de alterar o código:

1. Identifique exatamente qual requisito está sendo implementado.
2. Verifique os requisitos em `challenge-requirements.md`.
3. Analise a arquitetura existente.
4. Identifique os arquivos que provavelmente serão afetados.
5. Verifique se já existe código relacionado à funcionalidade.

Não altere o código nesta etapa.

---

### Etapa 2 - Planejar

Apresente um plano curto contendo:

- objetivo da alteração;
- componentes envolvidos;
- serviços envolvidos;
- possíveis impactos;
- estratégia de teste.

Se a alteração for pequena e não houver risco relevante, o plano pode ser resumido.

---

### Etapa 3 - Implementar

Implemente a funcionalidade respeitando:

- `b3-dashboard.md`;
- `challenge-requirements.md`;
- arquitetura existente;
- funcionalidades já implementadas.

Evite alterações não relacionadas à tarefa.

Não introduza dependências sem necessidade.

---

### Etapa 4 - Executar

Execute a aplicação.

Verifique:

- erros de compilação;
- erros no console;
- erros de runtime;
- comportamento da interface.

---

### Etapa 5 - Testar

Teste o comportamento esperado.

Quando a funcionalidade envolver ações, utilize preferencialmente:

- PETR4;
- VALE3;
- ITUB4;
- MGLU3.

Teste também cenários de erro quando aplicável.

---

### Etapa 6 - Corrigir

Se houver problemas:

1. identifique a causa;
2. corrija a causa;
3. execute novamente;
4. repita os testes.

Não esconder erros com valores padrão sem entender a causa.

---

### Etapa 7 - Regressão

Verifique se as funcionalidades anteriores continuam funcionando.

Especialmente:

- seleção de ações;
- dados da API;
- gráficos;
- comparação;
- carteira;
- LocalStorage.

---

### Etapa 8 - Resultado

Ao finalizar, informe:

- funcionalidade implementada;
- arquivos alterados;
- testes executados;
- resultado dos testes;
- problemas restantes, se houver.

Não declarar a funcionalidade concluída se os testes relevantes não tiverem sido realizados.
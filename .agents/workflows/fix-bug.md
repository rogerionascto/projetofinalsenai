---
description: Diagnosticar e corrigir um problema identificado durante o desenvolvimento ou teste do Dashboard B3.
---

# Corrigir Bug

## Objetivo

Diagnosticar e corrigir um problema identificado durante o desenvolvimento ou teste do Dashboard B3.

---

## 1. Reproduzir

Antes de corrigir:

1. reproduza o problema;
2. identifique exatamente quando ocorre;
3. registre o comportamento esperado;
4. registre o comportamento atual.

Não faça alterações aleatórias.

---

## 2. Investigar

Analise:

- console;
- logs;
- requisições HTTP;
- resposta da API;
- estado da aplicação;
- componente envolvido;
- funções relacionadas;
- dados utilizados.

Determine a causa provável do problema.

---

## 3. Verificar requisitos

Confirme se o problema está relacionado a algum requisito de `challenge-requirements.md`.

A correção não pode resolver um problema criando uma violação de outro requisito.

---

## 4. Planejar correção

Antes de alterar o código, descreva brevemente:

- causa identificada;
- arquivo ou componente afetado;
- correção proposta;
- risco de regressão.

Para bugs simples, essa descrição pode ser curta.

---

## 5. Implementar

Faça a menor alteração necessária para corrigir a causa raiz.

Evite:

- refatorações desnecessárias;
- alteração de arquitetura;
- instalação de dependências sem necessidade;
- remoção de funcionalidades;
- soluções que apenas escondam o erro.

---

## 6. Testar

Após a correção:

1. execute a aplicação;
2. reproduza o cenário que apresentava o problema;
3. confirme que o problema foi resolvido;
4. verifique o console;
5. execute testes relacionados.

---

## 7. Regressão

Verifique funcionalidades relacionadas.

Se o bug estiver relacionado à API, testar:

- PETR4;
- VALE3;
- ITUB4;
- MGLU3.

Se estiver relacionado à carteira, testar:

- adição;
- cálculo;
- remoção;
- LocalStorage;
- atualização.

---

## 8. Resultado

Informe:

- causa do bug;
- correção realizada;
- arquivos alterados;
- testes executados;
- resultado;
- possíveis limitações.

Não afirmar que o bug foi corrigido sem reproduzir o cenário após a alteração.
---
trigger: always_on
---

# B3 Dashboard - Regras Gerais de Desenvolvimento

## 1. Objetivo

Este projeto é um dashboard para acompanhamento de ações da Bolsa de Valores brasileira (B3), desenvolvido como parte de um desafio acadêmico utilizando Vibecoding e Inteligência Artificial.

A aplicação deverá utilizar a API pública brapi.dev para consultar dados das ações:

- PETR4
- VALE3
- ITUB4
- MGLU3

O objetivo é produzir uma aplicação funcional, organizada, responsiva, estável e demonstrável.

---

## 2. Stack

Utilizar preferencialmente:

- React
- Vite
- JavaScript
- CSS
- Recharts para gráficos
- Lucide React para ícones, quando necessário
- LocalStorage para persistência
- Fetch API ou biblioteca equivalente para HTTP
- Git para controle de versão

Evitar dependências desnecessárias.

Antes de adicionar uma nova biblioteca, verificar se a funcionalidade pode ser implementada utilizando as tecnologias já existentes.

---

## 3. Não inventar dados

Nunca inventar:

- dados financeiros;
- preços de ações;
- histórico;
- respostas da API;
- nomes de propriedades da API;
- endpoints;
- funcionalidades da brapi.dev;
- resultados de testes;
- informações de deploy.

Quando houver dúvida sobre a estrutura da API, verificar a documentação ou inspecionar a resposta real antes de implementar.

Não utilizar dados fictícios silenciosamente para mascarar falhas da API.

Dados mockados somente podem ser utilizados quando explicitamente solicitados para testes ou desenvolvimento.

---

## 4. API

Os dados financeiros devem ser obtidos da brapi.dev.

As chamadas à API devem ser isoladas em uma camada de serviço.

Não espalhar chamadas HTTP diretamente por diversos componentes da interface.

A camada de serviço deve ser responsável por:

- montar requisições;
- processar respostas;
- tratar erros;
- retornar dados em formato adequado para a aplicação.

---

## 5. Desenvolvimento incremental

Desenvolver uma funcionalidade por vez.

Para cada funcionalidade:

1. compreender o requisito;
2. analisar o código existente;
3. planejar a alteração;
4. implementar;
5. executar a aplicação;
6. testar;
7. corrigir problemas;
8. testar novamente;
9. verificar se funcionalidades anteriores continuam funcionando.

Não considerar uma funcionalidade concluída apenas porque o código foi escrito.

---

## 6. Preservação do projeto

Antes de alterar arquivos existentes, analisar sua implementação atual.

Evitar substituir arquivos inteiros quando uma alteração localizada for suficiente.

Não remover funcionalidades existentes sem autorização explícita.

Não alterar a arquitetura do projeto sem necessidade.

Não realizar refatorações grandes durante uma correção simples.

---

## 7. Arquitetura

Manter separação clara entre:

- componentes de interface;
- serviços de API;
- lógica de negócio;
- cálculos financeiros;
- persistência;
- estado da aplicação.

Uma estrutura preferencial é:

src/
├── components/
├── services/
├── hooks/
├── utils/
├── pages/
└── assets/

A estrutura pode ser adaptada quando houver justificativa técnica.

Evitar componentes excessivamente grandes.

Evitar duplicação de código.

Utilizar nomes claros e consistentes.

---

## 8. Estado da aplicação

Evitar armazenar no estado informações que podem ser derivadas de outras informações.

A carteira deve manter principalmente:

- ticker;
- quantidade;
- preço de compra.

O preço atual deve ser obtido novamente da API.

Não tratar o preço atual como informação permanente da carteira.

---

## 9. Cálculos financeiros

Os cálculos financeiros devem ficar separados da apresentação.

Para cada posição:

Valor investido:

quantidade × preço de compra

Valor atual:

quantidade × preço atual

Lucro ou prejuízo:

valor atual - valor investido

Rentabilidade:

((valor atual - valor investido) / valor investido) × 100

Para a carteira consolidada:

Rentabilidade da carteira:

((valor atual total - valor investido total) / valor investido total) × 100

Não calcular a rentabilidade total através da média simples das rentabilidades individuais.

---

## 10. Valores monetários

Valores financeiros devem ser tratados como números internamente.

Evitar realizar cálculos utilizando strings formatadas.

A formatação monetária deve ocorrer apenas na apresentação.

Utilizar formato monetário brasileiro quando apresentado ao usuário:

R$ 1.234,56

Percentuais devem utilizar formato adequado:

9,77%

---

## 11. Tratamento de erros

Toda chamada à API deve considerar:

- carregamento;
- sucesso;
- erro;
- resposta vazia;
- resposta incompleta;
- erro de rede;
- API indisponível.

Nunca apresentar:

- undefined;
- null;
- NaN;
- campos quebrados;
- valores incorretos

como se fossem dados válidos.

As mensagens de erro devem ser compreensíveis para usuários não técnicos.

---

## 12. Loading

Operações assíncronas devem possuir estado de carregamento.

Durante o carregamento:

- evitar apresentar dados parcialmente atualizados como se fossem definitivos;
- impedir ações duplicadas quando necessário;
- informar ao usuário que a operação está em andamento.

---

## 13. Atualização

O usuário deve poder solicitar uma nova consulta à API.

A atualização deve:

- buscar novamente os dados;
- atualizar as informações das ações;
- atualizar o histórico quando necessário;
- atualizar os preços atuais da carteira;
- recalcular os resultados da carteira.

A atualização não pode apagar as posições cadastradas pelo usuário.

---

## 14. LocalStorage

A carteira simulada deve ser persistida no LocalStorage.

Ao iniciar a aplicação:

1. verificar se existe uma carteira salva;
2. recuperar os dados;
3. validar os dados quando necessário;
4. apresentar a carteira.

Ao modificar a carteira:

1. atualizar o estado;
2. persistir os dados.

Ao recarregar a página, os dados da carteira devem permanecer disponíveis.

Não armazenar desnecessariamente dados temporários provenientes da API.

---

## 15. Interface

A interface deve ser:

- organizada;
- limpa;
- moderna;
- intuitiva;
- funcional;
- responsiva.

Priorizar clareza e facilidade de uso.

Evitar adicionar elementos puramente decorativos que prejudiquem a compreensão do dashboard.

---

## 16. Responsividade

A aplicação deve funcionar em:

- desktop;
- tablet;
- celular.

Testar especialmente:

- cards;
- gráficos;
- tabelas;
- formulários;
- botões;
- seletores;
- menus;
- textos;
- espaçamentos.

Não considerar o projeto concluído apenas porque funciona em desktop.

---

## 17. Indicadores visuais

Resultados positivos devem possuir indicação visual positiva.

Resultados negativos devem possuir indicação visual negativa.

Resultados neutros devem possuir indicação neutra.

Não depender exclusivamente de cores para transmitir informações importantes.

Quando apropriado, utilizar:

- sinais;
- ícones;
- texto;
- cores.

Exemplos:

↑ +9,77%

↓ -3,84%

---

## 18. Gráficos

Os gráficos devem:

- ser responsivos;
- possuir boa legibilidade;
- utilizar dados reais da API;
- apresentar informações suficientes para interpretação;
- possuir estados de carregamento e erro quando necessário.

Para comparação entre ações, utilizar normalização quando o objetivo for comparar desempenho percentual.

Evitar comparar diretamente preços absolutos de ações diferentes quando isso puder induzir a interpretações incorretas.

---

## 19. Acessibilidade

Sempre que possível:

- utilizar HTML semântico;
- utilizar labels nos campos;
- utilizar botões reais;
- garantir foco visível;
- fornecer mensagens claras;
- não depender somente de cores;
- manter contraste adequado.

---

## 20. Segurança

Nunca colocar no código:

- senhas;
- tokens privados;
- chaves secretas;
- credenciais;
- informações privadas.

Não tentar contornar autenticação ou limites da API.

Caso futuramente seja necessário utilizar uma chave de API, utilizar variáveis de ambiente apropriadas.

---

## 21. Dependências

Antes de instalar uma dependência:

1. verificar se já existe solução no projeto;
2. verificar se a biblioteca é realmente necessária;
3. avaliar compatibilidade;
4. evitar dependências redundantes.

Não instalar múltiplas bibliotecas para resolver o mesmo problema.

---

## 22. Git

Utilizar Git para controle de versão.

Preferir commits pequenos e semanticamente claros.

Nunca executar operações destrutivas sem autorização explícita.

Não executar automaticamente comandos destrutivos como:

git reset --hard

git clean -fd

ou equivalentes.

---

## 23. Testes

Sempre que uma funcionalidade relevante for implementada:

1. executar a aplicação;
2. testar a funcionalidade;
3. verificar o console;
4. verificar erros;
5. verificar o comportamento visual;
6. verificar regressões.

Quando um teste não puder ser executado, informar explicitamente.

---

## 24. Comunicação

Antes de alterações grandes, apresentar um plano curto.

Para alterações pequenas, executar diretamente.

Ao finalizar uma tarefa, informar:

- o que foi alterado;
- quais arquivos foram modificados;
- quais testes foram executados;
- quais problemas permanecem, se houver.

Não afirmar que algo está funcionando sem realizar uma verificação adequada.

---

## 25. Vibecoding

Este projeto deve ser desenvolvido de forma iterativa utilizando Inteligência Artificial.

A IA deve:

1. compreender o objetivo;
2. decompor o problema;
3. implementar;
4. testar;
5. analisar resultados;
6. corrigir;
7. melhorar.

Erros encontrados durante o desenvolvimento devem ser tratados através de diagnóstico e correção, e não simplesmente ocultados.

O processo deve gerar evidências suficientes para documentar o uso de Vibecoding no README.md.

---

## 26. README

O README.md deve permanecer atualizado.

Quando apropriado, documentar:

- objetivo;
- funcionalidades;
- stack;
- instalação;
- execução;
- API;
- arquitetura;
- testes;
- deploy;
- limitações;
- processo de Vibecoding;
- prompts utilizados.

Nunca inventar informações no README.

---

## 27. Regra final

A prioridade é:

1. atender aos requisitos obrigatórios;
2. manter a aplicação funcionando;
3. preservar funcionalidades existentes;
4. manter código organizado;
5. garantir responsividade;
6. testar antes de considerar concluído;
7. manter o projeto simples e demonstrável.

Não adicionar complexidade sem benefício claro.
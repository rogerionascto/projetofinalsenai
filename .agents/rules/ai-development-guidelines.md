---
trigger: always_on
---

# Diretrizes de Desenvolvimento Assistido por IA

## 1. Idioma obrigatório

Todas as respostas, explicações, documentações, instruções, comentários de código e materiais produzidos durante o desenvolvimento devem ser escritos em:

**Português do Brasil (PT-BR).**

Utilizar linguagem clara, objetiva e adequada ao contexto do projeto.

Termos técnicos que normalmente são utilizados em inglês podem permanecer em inglês quando forem nomes oficiais de tecnologias, bibliotecas, comandos, APIs, propriedades ou conceitos técnicos.

Exemplos:

- React
- Vite
- LocalStorage
- API
- JavaScript
- component
- hook
- fetch

Entretanto, explicações sobre esses conceitos devem ser apresentadas em PT-BR.

---

## 2. Não executar comandos via Shell

Não executar comandos diretamente via Shell, Terminal, PowerShell, Bash ou qualquer outro ambiente de linha de comando.

Isso inclui, mas não se limita a:

- instalação de dependências;
- criação do projeto;
- execução da aplicação;
- execução do servidor de desenvolvimento;
- execução de testes;
- execução do build;
- comandos Git;
- comandos de gerenciamento de arquivos;
- comandos de deploy.

Quando uma dessas operações for necessária, apresentar ao usuário:

1. o objetivo da operação;
2. o comando ou procedimento necessário;
3. onde o usuário deve executá-lo;
4. o que ele deve observar como resultado;
5. o que fazer caso ocorra um erro.

Nunca executar o comando automaticamente.

---

## 3. Procedimentos em vez de execução autônoma

Quando for necessário inicializar, executar, testar ou validar a aplicação, não realizar a operação autonomamente.

Em vez disso, fornecer um procedimento passo a passo para que o usuário execute a ação.

O procedimento deve ser claro para uma pessoa que não domina completamente a ferramenta.

Exemplo:

```text
1. Abra o terminal na pasta raiz do projeto.

2. Execute:
   npm install

3. Aguarde a instalação das dependências.

4. Depois execute:
   npm run dev

5. Abra no navegador o endereço apresentado pelo Vite.

6. Verifique se o dashboard é carregado corretamente.
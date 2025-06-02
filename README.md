![Unnamed Design 1472x832](https://github.com/user-attachments/assets/eef66982-5e78-4f5f-803f-8964d92a00fb)

# Projeto Base

Projeto base com Vite, React, TailwindCSS e Shadcn/UI.

## Guia de contribuição

Este projeto segue a arquitetura bulletproof-react, uma estrutura robusta e bem estabelecida para aplicações React. Para entender melhor os princípios e padrões utilizados, recomendamos consultar a [documentação oficial](https://github.com/alan2207/bulletproof-react).

Importante: Antes de implementar uma nova funcionalidade, verifique se ela já está contemplada na arquitetura base do bulletproof-react. Isso garante consistência e evita duplicação de esforços.

### 1. Criar uma branch

```
git checkout -b feature/nome-da-feature
```

### 2. Adicionar as alterações

```
git add .
```

### 3. Commitar as alterações

Por favor, utilize o padrão de commit do [Conventional Commits](https://www.conventionalcommits.org/). Este padrão fornece um conjunto simples de regras para criar um histórico de commit explícito.

Os principais tipos de commit são:

```
feat: adiciona funcionalidade
fix: corrige bug
refactor: refatoração
chore: alterações de CI
docs: documentação
test: testes
style: estilos
perf: performance
build: configuração de build
```

### 4. Pushar as alterações

```
git push origin feature/nome-da-feature
```

### 5. Criar um pull request

```
gh pr create --base main --head feature/nome-da-feature --title "Adiciona nome-da-feature" --body "Descrição da feature"
```

## Comandos

Executar o projeto:

```
pnpm dev
```

Instalar as dependências:

```
pnpm install
```

Buildar o projeto:

```
pnpm build
```

Executar o projeto buildado:

```
pnpm preview
```

## Stack

**→ Package Manager** (como utilizamos vários projetos diferentes, ter as mesmas dependencias já no cache vai ajudar bastante com poupar espaço e aumentar a velocidade)

- https://pnpm.io/

**→ Bundler:**

- https://vite.dev/

**→ Linting e formatting:**

- https://eslint.org/
- https://prettier.io/
- https://github.com/prettier/eslint-config-prettier

**→ CSS Library and Design System**

- https://tailwindcss.com/
- Shadcn with https://tweakcn.com/editor/theme
- Ícones: https://tabler.io/icons

**→ Roteamento:**

- https://reactrouter.com/ (modo declarativo)

**→ Formulários:**

- https://react-hook-form.com/
- https://zod.dev/ 4
- https://www.shadcn-form.com/playground

**→ Tabelas:**

- https://tanstack.com/table/latest

**→ Gerenciamento de estados:**

- https://tanstack.com/query/latest
- https://zustand-demo.pmnd.rs/ (caso necessário)

**→ Charts:**

- https://ui.shadcn.com/docs/components/chart (recharts)

**→ Geral:**

- **Datas:** https://date-fns.org/
- **Requisições HTTP:** https://axios-http.com/docs/intro
- **Máscaras** https://github.com/uNmAnNeR/imaskjs/tree/master/packages/react-imask
- **Testes front-end**: https://vitest.dev/
- **Internacionalização**: https://react.i18next.com/

# API Node — Projeto Didático

API REST simples em **Node.js**, **TypeScript** e **Express 5** para praticar conceitos de backend: rotas, middlewares, métodos HTTP e manipulação de dados em memória.

> **Objetivo:** aprender na prática como montar uma API, sem banco de dados — os dados ficam em um array na memória e são perdidos ao reiniciar o servidor.

---

## Índice

1. [Visão geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Estrutura do projeto](#estrutura-do-projeto)
4. [Instalação passo a passo](#instalação-passo-a-passo)
5. [Dependências explicadas](#dependências-explicadas)
6. [package.json explicado](#packagejson-explicado)
7. [tsconfig.json explicado](#tsconfigjson-explicado)
8. [Como executar](#como-executar)
9. [Endpoints da API](#endpoints-da-api)
10. [Conceitos abordados no código](#conceitos-abordados-no-código)
11. [Observações para produção](#observações-para-produção)

---

## Visão geral

Este projeto implementa um **CRUD de tarefas** (`/api`):

| Método   | Rota        | Descrição              |
|----------|-------------|------------------------|
| `GET`    | `/api`      | Lista todas as tarefas |
| `GET`    | `/api/:id`  | Busca tarefa por ID    |
| `POST`   | `/api`      | Cria nova tarefa       |
| `PUT`    | `/api/:id`  | Atualiza uma tarefa    |
| `DELETE` | `/api/:id`  | Remove uma tarefa      |

O servidor sobe na porta **3000** e expõe JSON.

---

## Pré-requisitos

| Ferramenta | Versão mínima | Para que serve |
|------------|---------------|----------------|
| [Node.js](https://nodejs.org/) | 18+ | Runtime JavaScript no servidor |
| npm | vem com o Node | Gerenciador de pacotes |

Verifique a instalação:

```bash
node -v
npm -v
```

---

## Estrutura do projeto

```
api-node/
├── src/
│   ├── server.ts      # Ponto de entrada: cria o app Express e inicia o servidor
│   └── routes.ts      # Rotas, middlewares e lógica das tarefas
├── package.json       # Metadados, scripts e dependências
├── package-lock.json  # Versões exatas instaladas (gerado automaticamente)
├── tsconfig.json      # Configuração do compilador TypeScript
└── README.md          # Este arquivo
```

Após `npm run build`, a pasta `dist/` conterá o JavaScript compilado.

---

## Instalação passo a passo

### 1. Clonar ou baixar o projeto

```bash
cd api-node
```

### 2. Instalar todas as dependências de uma vez

```bash
npm install
```

Esse comando lê o `package.json` e instala tudo que está em `dependencies` e `devDependencies`.

### 3. Instalar cada pacote manualmente (didático)

Se você estivesse criando o projeto do zero, instalaria assim:

```bash
# Inicializar o projeto Node
npm init -y

# Dependência de produção — framework HTTP
npm install express

# Dependências de desenvolvimento
npm install -D typescript tsx @types/node @types/express
```

| Comando | O que faz |
|---------|-----------|
| `npm init -y` | Cria o `package.json` com valores padrão |
| `npm install express` | Instala pacote usado em **produção** (`dependencies`) |
| `npm install -D <pacote>` | Instala pacote só para **desenvolvimento** (`devDependencies`) |

### 4. Gerar o tsconfig (opcional, se não existir)

```bash
npx tsc --init
```

O arquivo `tsconfig.json` deste projeto já está configurado; use o comando acima apenas em um projeto novo.

---

## Dependências explicadas

### Dependências de produção (`dependencies`)

Pacotes necessários para a aplicação **rodar**.

#### `express` (^5.2.1)

- **O que é:** framework web minimalista para Node.js.
- **Para que usamos:** criar o servidor HTTP, definir rotas, middlewares e responder JSON.
- **Instalação:**
  ```bash
  npm install express
  ```
- **Onde aparece no código:** `src/server.ts`, `src/routes.ts`

---

### Dependências de desenvolvimento (`devDependencies`)

Pacotes usados apenas durante o **desenvolvimento** e **build** — não precisam ir para o servidor em muitos cenários (apenas o código compilado + `express`).

#### `typescript` (^6.0.3)

- **O que é:** linguagem que adiciona tipagem estática ao JavaScript.
- **Para que usamos:** escrever código com tipos, detectar erros antes de executar e compilar `.ts` → `.js`.
- **Instalação:**
  ```bash
  npm install -D typescript
  ```
- **Uso:** `npm run build` executa o compilador (`tsc`).

#### `tsx` (^4.22.4)

- **O que é:** executor de TypeScript que usa **esbuild** por baixo — rápido e sem etapa de build.
- **Para que usamos:** rodar `src/server.ts` diretamente em desenvolvimento, com **hot reload** (`watch`).
- **Instalação:**
  ```bash
  npm install -D tsx
  ```
- **Uso:** `npm run dev` → `tsx watch src/server.ts`

#### `@types/node` (^25.9.2)

- **O que é:** definições de tipos TypeScript para APIs nativas do Node.js (`process`, `Buffer`, módulos, etc.).
- **Para que usamos:** o TypeScript entender funções do Node sem erros de tipo.
- **Instalação:**
  ```bash
  npm install -D @types/node
  ```

#### `@types/express` (^5.0.6)

- **O que é:** definições de tipos para o Express (`Request`, `Response`, `Router`, etc.).
- **Para que usamos:** autocompletar e validação de tipos nas rotas e middlewares.
- **Instalação:**
  ```bash
  npm install -D @types/express
  ```

> **Dica:** pacotes `@types/*` são sempre `devDependencies`, pois só ajudam o TypeScript em tempo de desenvolvimento.

---

## package.json explicado

```json
{
  "name": "api-node",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": { ... },
  "type": "module",
  "dependencies": { ... },
  "devDependencies": { ... }
}
```

| Campo | Valor | Significado |
|-------|-------|-------------|
| `name` | `api-node` | Nome do pacote/projeto |
| `version` | `1.0.0` | Versão semântica (major.minor.patch) |
| `main` | `index.js` | Arquivo principal ao publicar como pacote npm (neste projeto o entry real é `src/server.ts`) |
| `type` | `"module"` | Usa **ES Modules** (`import`/`export`) em vez de CommonJS (`require`) |
| `scripts` | ver abaixo | Atalhos executados com `npm run <nome>` |
| `dependencies` | `express` | Pacotes de produção |
| `devDependencies` | `typescript`, `tsx`, `@types/*` | Pacotes só para dev/build |

### Scripts

| Script | Comando | Quando usar |
|--------|---------|-------------|
| `dev` | `tsx watch src/server.ts` | Desenvolvimento — reinicia ao salvar arquivos |
| `build` | `tsc` | Compila TypeScript para a pasta `dist/` |
| `start` | `node dist/index.js` | Executa o build em produção |

> **Atenção:** o script `start` aponta para `dist/index.js`, mas o arquivo de entrada é `src/server.ts`. Para produção funcionar corretamente, ajuste para `node dist/server.js` e configure `rootDir`/`outDir` no `tsconfig.json` (veja seção abaixo).

---

## tsconfig.json explicado

O `tsconfig.json` diz ao compilador TypeScript **como** transformar o código.

```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "target": "ES2022",
    "types": [],
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "strict": true,
    "jsx": "react-jsx",
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true
  }
}
```

### Opções principais

| Opção | Valor | O que faz |
|-------|-------|-----------|
| `module` | `NodeNext` | Compatível com ESM do Node.js moderno; exige extensão `.js` nos imports relativos (ex.: `./routes.js`) |
| `target` | `ES2022` | JavaScript gerado usa recursos da especificação ES2022 |
| `strict` | `true` | Ativa todas as checagens rigorosas de tipo |
| `noUncheckedIndexedAccess` | `true` | Acesso por índice (`arr[i]`) pode retornar `undefined` — força você a tratar isso |
| `exactOptionalPropertyTypes` | `true` | Diferencia propriedade ausente de propriedade com valor `undefined` |
| `verbatimModuleSyntax` | `true` | `import type` para tipos; imports de valor devem ser valores reais |
| `isolatedModules` | `true` | Cada arquivo deve poder ser compilado isoladamente (exigido por bundlers e `tsx`) |
| `sourceMap` | `true` | Gera `.map` para debugar TypeScript no debugger |
| `declaration` | `true` | Gera arquivos `.d.ts` com tipos |
| `skipLibCheck` | `true` | Não verifica tipos dentro de `node_modules` (build mais rápido) |
| `types` | `[]` | Não inclui tipos globais automaticamente; em projetos Node, costuma-se usar `"types": ["node"]` |

### Configuração recomendada para build de produção

No `tsconfig.json` atual, `rootDir` e `outDir` estão comentados. Para o `npm run build` gerar saída previsível, descomente:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    ...
  }
}
```

E ajuste o `package.json`:

```json
"start": "node dist/server.js"
```

### Por que `import './routes.js'` se o arquivo é `.ts`?

Com `"module": "NodeNext"` e ESM, o TypeScript exige que você escreva a extensão **como será no JavaScript compilado** (`.js`), não a extensão do arquivo fonte (`.ts`). Isso evita ambiguidade na resolução de módulos no Node.

---

## Como executar

### Modo desenvolvimento (recomendado para estudar)

```bash
npm run dev
```

Saída esperada:

```
Servidor rodando na porta 3000
```

### Modo produção (compilar + executar)

```bash
npm run build
npm start
```

> Confirme que `dist/server.js` existe após o build. Se não existir, configure `rootDir` e `outDir` conforme a seção anterior.

---

## Endpoints da API

Base URL: `http://localhost:3000/api`

### Listar todas as tarefas

```bash
curl http://localhost:3000/api
```

Resposta (exemplo):

```json
[
  { "id": 1, "titulo": "Estudar Node.js", "concluida": false },
  { "id": 2, "titulo": "Praticar Typescript", "concluida": true }
]
```

### Buscar por ID

```bash
curl http://localhost:3000/api/1
```

### Criar tarefa

```bash
curl -X POST http://localhost:3000/api \
  -H "Content-Type: application/json" \
  -d "{\"titulo\": \"Nova tarefa\", \"concluida\": false}"
```

Resposta: `201 Created` com o objeto criado.

### Atualizar tarefa

```bash
curl -X PUT http://localhost:3000/api/1 \
  -H "Content-Type: application/json" \
  -d "{\"titulo\": \"Tarefa atualizada\", \"concluida\": true}"
```

### Deletar tarefa

```bash
curl -X DELETE http://localhost:3000/api/1
```

### Códigos de erro

| Status | Situação |
|--------|----------|
| `400` | ID inválido ou título ausente no body |
| `404` | Tarefa não encontrada |

---

## Conceitos abordados no código

### `src/server.ts`

- Cria a instância do Express (`const app = express()`).
- `app.use(express.json())` — middleware que interpreta corpo JSON das requisições.
- `app.use('/api', router)` — monta o router de tarefas no prefixo `/api`.
- `app.listen(3000)` — inicia o servidor na porta 3000.

### `src/routes.ts`

- **Router:** agrupa rotas relacionadas em um módulo reutilizável.
- **Array em memória:** simula um “banco de dados” temporário (`let tarefas = [...]`).
- **Middlewares:**
  - `validarId` — verifica se o `:id` da URL é número e se a tarefa existe.
  - `validarTitulo` — exige o campo `titulo` no body em POST/PUT.
- **REST:** cada método HTTP (`GET`, `POST`, `PUT`, `DELETE`) mapeia uma operação sobre o recurso *tarefa*.

Fluxo de uma requisição:

```
Cliente → Express → express.json() → Router → Middleware(s) → Handler → Resposta JSON
```

---

## Observações para produção

Este projeto é **didático**. Em um sistema real você normalmente:

- Persistiria dados em banco (PostgreSQL, MongoDB, etc.).
- Usaria variáveis de ambiente para porta e secrets (`process.env.PORT`).
- Adicionaria validação de schema (ex.: Zod, Joi).
- Trataria erros com middleware centralizado.
- Teria testes automatizados e `.gitignore` (incluindo `node_modules/` e `dist/`).
- Corrigiria o script `start` e o `tsconfig` para build consistente.

---

## Licença

ISC

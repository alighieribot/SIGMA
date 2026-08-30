# SIGMA — Sistema Integrado de Gestão Empresarial

[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Fastify](https://img.shields.io/badge/Fastify-v5-000000?logo=fastify&logoColor=white)](https://fastify.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-v7-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Material_UI](https://img.shields.io/badge/MUI-v6%2Fv7-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

Sistema ERP modular desenvolvido para gerenciamento integrado de estoque multi-armazém, catálogo de produtos com especificações dinâmicas por SKU, fluxo de pedidos de compra e venda, controle de acesso baseado em funções (RBAC) e trilha de auditoria completa.

---

## Sumário

- [Arquitetura e Tecnologias](#arquitetura-e-tecnologias)
- [Modelagem de Dados e UML](#modelagem-de-dados-e-uml)
- [Módulos e Regras de Negócio](#módulos-e-regras-de-negócio)
- [Segurança](#segurança)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação e Execução](#instalação-e-execução)
- [Documentação da API (Swagger)](#documentação-da-api-swagger)
- [Scripts Disponíveis](#scripts-disponíveis)

---

## Arquitetura e Tecnologias

O sistema é dividido em duas camadas desacopladas (Backend RESTful e Frontend SPA):

### Backend (`/SIGMA`)
- **Runtime:** Node.js (ESM)
- **Framework Web:** Fastify v5 (arquitetura assíncrona orientada a plugins e baixo overhead)
- **ORM & Banco de Dados:** Prisma ORM v7 com PostgreSQL 15
- **Validação de Dados:** Zod (validação estrita de contratos de entrada/saída e sanitização)
- **Criptografia & Autenticação:** Argon2id (hashing de credenciais com resistência a ataques paralelos/GPU) e `@fastify/jwt` (tokens JWT assinados)
- **Documentação de Rotas:** OpenAPI 3.0 via `@fastify/swagger` e interface interativa com `@fastify/swagger-ui`
- **Controle de Taxa & Headers:** `@fastify/rate-limit`, `@fastify/helmet` e `@fastify/cors`
- **Linting & Formatação:** Biome

### Frontend (`/SIGMA-FRONTEND/SIGMA`)
- **Biblioteca SPA:** React 19 + TypeScript
- **Bundler & Dev Server:** Vite
- **Interface & Componentes:** Material UI (MUI) com DataGrid avançado (`@mui/x-data-grid`)
- **Gerenciamento de Formulários:** React Hook Form integrado a `@hookform/resolvers/zod`
- **Roteamento:** React Router DOM v7 com controle de acesso dinâmico por permissão de rota
- **Cliente HTTP:** Axios com interceptors para injeção automática de Bearer Token e tratamento de sessão

---

## Modelagem de Dados e UML

O modelo de dados relacional foi projetado para garantir integridade referencial, histórico de movimentações e isolamento de entidades.

![Diagrama UML](diagrama_uml.png)

> O documento completo da modelagem em formato vetorial está disponível em [`UML.pdf`](UML.pdf).

### Principais Entidades:
- **`User` & `Role`:** Autenticação de operadores e controle de permissões por array de escopos (`permissions`).
- **`Category`, `Brand`, `Product` & `SKUItem`:** Catálogo hierárquico. O modelo `SKUItem` contém atributos flexíveis em formato JSON (`attributes`), peso e dimensões físicas.
- **`Warehouse` & `StockBalance`:** Suporte a múltiplos centros de distribuição com chave composta `(skuId, warehouseId)`, controlando quantidade disponível, reservada e estoque mínimo.
- **`InventoryTransaction`:** Histórico imutável de movimentações de inventário (`PURCHASE_RECEIPT`, `SALES_DISPATCH`, `MANUAL_ADJUSTMENT`, `INTERNAL_TRANSFER`).
- **`Supplier` & `Customer`:** Parceiros comerciais com identificação via CPF ou CNPJ e validação de formato de endereço.
- **`PurchaseOrder` & `PurchaseOrderItem`:** Pedidos de compra com estados de ciclo de vida (`DRAFT`, `ORDERED`, `RECEIVED`, `CANCELED`).
- **`SalesOrder` & `SalesOrderItem`:** Pedidos de venda com estados de ciclo de vida (`DRAFT`, `CONFIRMED`, `DISPATCHED`, `DELIVERED`, `CANCELED`).
- **`AuditLog`:** Trilha de auditoria das ações do sistema com vínculo ao operador, tipo de entidade e operação executada.

---

## Módulos e Regras de Negócio

### 1. Autenticação e RBAC
- Login via JWT com geração de payload contendo escopos do usuário.
- Proteção contra *timing attacks* na autenticação através de verificação temporal segura com hash simulado quando o usuário não existe.
- Middleware de autorização `requirePermission(...)` aplicado granularmente nos endpoints e no roteador do frontend.

### 2. Gestão de Catálogo e SKU
- Cadastro desacoplado de Produtos (conceito geral) e SKUs (itens comercializáveis com variações).
- Suporte a metadados dinâmicos por SKU (voltagem, cor, tamanho, lote) via campo `JSON`.
- Cálculos volumétricos a partir das dimensões físicas cadastradas.

### 3. Estoque e Multi-Armazém
- Rastreabilidade de saldos por armazém independente.
- Registro obrigatório de transação de inventário com operador responsável a cada alteração de estoque.
- Controle de estoque mínimo para disparo de alertas de reposição.

### 4. Suprimentos e Vendas
- Pedidos de compra com cálculo de custo unitário e atualização de saldo mediante recebimento (`RECEIVED`).
- Pedidos de venda com validação de cliente e itens associados.
- Transições de status estritas com validação de regras de transição.

### 5. Auditoria do Sistema
- Registro de operações críticas (`CREATE`, `UPDATE`, `DELETE`, `LOGIN`, `STATUS_CHANGE`).
- Armazenamento de detalhes da alteração e carimbo de data/hora (`timestamp`).

---

## Segurança

- **Proteção contra Injeção e XSS:** Sanitização e validação de tipos em tempo de execução via Zod.
- **Argon2id:** Algoritmo de derivação de chave de última geração para senhas.
- **Rate Limiting:** Limitação de requisições por IP via `@fastify/rate-limit` para contenção de ataques de força bruta.
- **CORS Estrito:** Whitelist configurável de origens permitidas via variável de ambiente.
- **Security Headers:** Configuração de CSP, X-Frame-Options e proteções de cabeçalho via `@fastify/helmet`.
- **Prevenção de Vazamentos:** Arquivos de variáveis (`.env`), diretórios de dados de banco (`volumes/`) e artefatos de compilação devidamente excluídos do controle de versão.

---

## Estrutura do Projeto

```text
SIGMA/
├── docker-compose.yaml        # Configuração do container PostgreSQL
├── package.json               # Dependências e scripts do backend
├── tsconfig.json              # Configuração do compilador TypeScript
├── biome.json                 # Configuração de linter e formatador Biome
├── prisma.config.ts           # Configuração de ambiente do Prisma
├── diagrama_uml.png           # Diagrama visual de entidades
├── UML.pdf                    # Modelagem conceitual completa
├── prisma/
│   ├── schema.prisma          # Definição do schema e modelos de dados
│   ├── migrations/            # Histórico de migrações SQL versionadas
│   └── seed.ts                # Seed inicial (administrador, papéis e catálogo)
└── src/
    ├── server.ts              # Ponto de entrada do servidor Fastify
    ├── app.ts                 # Configuração de rotas e plugins Fastify
    ├── controllers/           # Camada de controle de requisições HTTP
    ├── repositories/          # Camada de acesso a dados com Prisma
    ├── routers/               # Definição e mapeamento de rotas
    ├── schemas/               # Schemas de validação Zod e contratos OpenAPI
    └── lib/                   # Utilitários (JWT, RBAC, Swagger, Middlewares, Prisma)
```

---

## Instalação e Execução

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 20 ou superior)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)
- [npm](https://www.npmjs.com/) ou gerenciador de pacotes equivalente

### 1. Clonar o Repositório
```bash
git clone https://github.com/SEU_USUARIO/SIGMA.git
cd SIGMA
```

### 2. Configurar Variáveis de Ambiente
Copie o arquivo de exemplo e ajuste se necessário:
```bash
cp .env.example .env
```

Conteúdo padrão do `.env`:
```env
DATABASE_URL="postgresql://pblc01:pblc01@localhost:5432/pblc01?schema=public"
JWT_SECRET="e7f4421fe71e11943ec68bab7dccbf26ef79b289ec16100a2e6d4c3dc462af72bd72a4eb610e3e177e7fc27d507e8460"
JWT_EXPIRES_IN="8h"
NODE_ENV="development"
CORS_ORIGINS="http://localhost:5173,http://localhost:3000"
PORT=3001
HOST=0.0.0.0
```

### 3. Subir o Banco de Dados (Docker)
Inicie o container PostgreSQL:
```bash
docker compose up -d
```

### 4. Executar Migrações e Seed do Backend
Instale as dependências e aplique as tabelas no banco:
```bash
npm install
npm run db:migrate
npm run db:seed
```

O seed cria os seguintes dados iniciais para acesso:
- **E-mail:** `admin@sigma.com`
- **Senha:** `Admin@123456`
- **Papel:** `Administrador` (permissão `ALL`)

### 5. Iniciar a API (Backend)
```bash
npm run dev
```
A API estará disponível em: `http://localhost:3001`.

---

### 6. Executar o Frontend

Em outro terminal, navegue até a pasta do frontend e execute:
```bash
cd ../SIGMA-FRONTEND/SIGMA
npm install
cp .env.example .env
npm run dev
```
O frontend estará acessível em: `http://localhost:5173`.

---

## Documentação da API (Swagger)

Com o servidor backend em execução, acesse a documentação interativa OpenAPI no navegador:

```text
http://localhost:3001/docs
```

A interface do Swagger UI permite visualizar esquemas de requisição/resposta, parâmetros de rota e realizar testes autenticados inserindo o token JWT no botão **Authorize**.

---

## Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor backend em modo de desenvolvimento com hot-reload (tsx). |
| `npm run build` | Compila o projeto TypeScript para JavaScript na pasta `dist/`. |
| `npm run start` | Executa a versão compilada em produção a partir de `dist/server.js`. |
| `npm run db:migrate` | Executa as migrações pendentes no banco PostgreSQL. |
| `npm run db:seed` | Popula o banco com os dados iniciais do sistema. |
| `npm run check` | Executa análise estática de código com o Biome. |
| `npm run lint` | Corrige problemas automáticos de lint com o Biome. |
| `npm run format` | Formata o código-fonte de acordo com as regras do Biome. |

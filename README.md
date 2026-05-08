# FinTrack

Sistema full stack de demonstracao para controle financeiro pessoal, criado para evidenciar conhecimentos em Java 21, Spring Boot, API REST e frontend moderno.

## Sobre o Projeto

O FinTrack permite acessar um painel financeiro de teste, visualizar um resumo de receitas e despesas, listar movimentacoes e cadastrar novas transacoes. Nesta primeira etapa, os dados ficam em memoria para manter o foco na estrutura da aplicacao, no contrato da API e na integracao com a interface.

Na pagina de login, o sistema exibe um usuario de exemplo e deixa claro que a aplicacao tem finalidade demonstrativa.

## Tecnologias Utilizadas

- **Backend:** Java 21, Spring Boot 3, Spring Web e Bean Validation
- **Frontend:** React, Vite, JavaScript e CSS
- **Integracao:** API REST com JSON
- **Ferramentas:** Maven, npm e Git

## Funcionalidades

- Login demonstrativo com usuario de teste
- Dashboard com saldo, total de receitas e total de despesas
- Listagem de transacoes financeiras
- Cadastro de receitas e despesas
- Formatacao automatica de valores em Real brasileiro
- Layout responsivo para desktop e mobile

## Usuario de Teste

```text
Email: demo@fintrack.com
Senha: demo123
```

## Estrutura do Projeto

```text
fintrack/
 ├── backend/        # API Java 21 com Spring Boot
 └── frontend/       # Interface React com Vite
```

## Como Rodar Localmente

### 1. Backend

```bash
cd backend
mvn spring-boot:run
```

A API ficara disponivel em:

```text
http://localhost:8080
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

A interface ficara disponivel em:

```text
http://localhost:5173
```

## Endpoints Principais

```text
POST /api/auth/login
GET  /api/transactions
POST /api/transactions
GET  /api/transactions/summary
```

## Proximas Evolucoes

- Persistencia com PostgreSQL
- Autenticacao real com Spring Security e JWT
- Cadastro de usuarios
- Categorias por usuario
- Testes unitarios e de integracao
- Documentacao OpenAPI/Swagger
- Docker Compose para backend, frontend e banco

## Autor

Projeto desenvolvido por **Eneri Junior** para demonstracao de conhecimento full stack com foco em Java.

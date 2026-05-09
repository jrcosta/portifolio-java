# 🎯 Portfólio Java: FinTrack Full Stack

Este projeto é um laboratório prático full stack para controle financeiro pessoal, construído para demonstrar domínio de **Java 21**, **Spring Boot**, **API REST** e integração com uma interface moderna em **React**.

O objetivo é apresentar uma aplicação funcional, simples de executar e evolutiva, simulando um produto real com login demonstrativo, dashboard financeiro e cadastro de transações.

## 🛠️ Stack Tecnológica & Padrões

* **Java 21**: base do backend com recursos modernos da linguagem.
* **Spring Boot 3**: criação da API REST e configuração da aplicação.
* **Spring Data JPA**: persistência das transações financeiras.
* **PostgreSQL**: banco relacional da aplicação.
* **Flyway**: versionamento do schema do banco.
* **Bean Validation**: validação dos contratos de entrada da API.
* **React**: construção da interface web.
* **Vite**: ambiente leve para desenvolvimento frontend.
* **Docker Compose, Maven e npm**: infraestrutura local e execução do projeto.

### Padrões de Qualidade

* **Organização por domínio**: backend separado por pacotes como `auth` e `transaction`.
* **API REST clara**: endpoints objetivos para login, transações e resumo financeiro.
* **Persistência versionada**: schema criado por migration Flyway e validado pelo Hibernate.
* **Frontend integrado**: interface consome a API real localmente.
* **Evolução incremental**: login ainda demonstrativo, com base pronta para autenticação real.

---

## 🏗️ Estrutura do Projeto

```text
fintrack/
 ├── docker-compose.yml        # PostgreSQL local
 ├── backend/
 │   ├── src/main/java/br/com/portfolio/fintrack/
 │   │   ├── auth/             # Login demonstrativo
 │   │   └── transaction/      # Regras e endpoints financeiros
 │   ├── src/main/resources/db/migration/
 │   │   └── V1__create_transactions.sql
 │   └── pom.xml
 └── frontend/
     ├── src/
     │   ├── main.jsx          # Aplicação React
     │   └── styles.css        # Estilos globais
     └── package.json
```

---

## 🔐 Usuário de Demonstração

A tela de login informa que o sistema é demonstrativo e exibe as credenciais de teste:

```text
Email: demo@fintrack.com
Senha: demo123
```

---

## 🚀 Como Executar Localmente

### 1. Banco de Dados

Na raiz do projeto, suba o PostgreSQL:

```bash
docker compose up -d
```

O banco ficará disponível em:

```text
jdbc:postgresql://localhost:5432/fintrack
Usuário: fintrack
Senha: fintrack
```

### 2. Backend

Entre na pasta do backend e suba a API:

```bash
cd backend
mvn spring-boot:run
```

A API aplicará as migrations Flyway automaticamente e ficará disponível em:

```text
http://localhost:8080
```

### 3. Frontend

Em outro terminal, entre na pasta do frontend:

```bash
cd frontend
npm install
npm run dev
```

A interface ficará disponível em:

```text
http://localhost:5173
```

---

## 📌 Funcionalidades Implementadas

* Login demonstrativo com usuário de exemplo.
* Dashboard com saldo, receitas e despesas.
* Listagem de movimentações financeiras.
* Cadastro de receita ou despesa.
* Persistência das transações em PostgreSQL.
* Versionamento do schema com Flyway.
* Formatação automática de valor em Real brasileiro.
* Layout responsivo para desktop e mobile.

---

## 🔗 Endpoints Principais

```text
POST /api/auth/login
GET  /api/transactions
POST /api/transactions
GET  /api/transactions/summary
```

---

## 🧭 Próximas Evoluções

* Autenticação real com Spring Security e JWT.
* Cadastro de usuários.
* Categorias financeiras por usuário.
* Testes unitários e de integração.
* Documentação OpenAPI/Swagger.
* Docker Compose para backend, frontend e banco.

---

## 🔗 Sobre o Monorepo

> [!NOTE]
> Este projeto compõe a pasta `demonstracoes` do portfólio principal e também pode ser mantido como repositório independente para destacar a stack Java full stack.

🌐 Encontre-me no GitHub: [@jrcosta](https://github.com/jrcosta)

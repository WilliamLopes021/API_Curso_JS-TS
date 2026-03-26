# API de Gerenciamento de Usuários

Uma API REST robusta desenvolvida em **Node.js**, utilizando o padrão de módulos ES6 (`import/export`) para garantir um código moderno e organizado. O projeto foca em autenticação segura, persistência de dados relacional e manipulação de arquivos.

## 🛠️ Tecnologias Utilizadas

### Core & Servidor

- **Node.js**: Ambiente de execução Javascript server-side.
- **Express**: Framework web para gerenciamento de rotas e middlewares.
- **Dotenv**: Gerenciamento de variáveis de ambiente para segurança de credenciais.

### Banco de Dados (ORM)

- **MariaDB**: Sistema de gerenciamento de banco de dados relacional.
- **Sequelize & Sequelize-CLI**: ORM para abstração de queries SQL e controle de migrações (migrations).

### Segurança & Autenticação

- **JSON Web Token (JWT)**: Implementação de autenticação baseada em tokens.
- **BcryptJS**: Algoritmo de hash para armazenamento seguro de senhas.

### Utilitários & DevTools

- **Multer**: Middleware para upload e processamento de arquivos.
- **ESLint**: Ferramenta de linting para manter a padronização e qualidade do código.
- **Nodemon & Sucrase**: Ferramentas para automação do fluxo de desenvolvimento e transpilação rápida.

## 🚀 Como rodar o projeto

1. Instale as dependências:

   ```bash
   npm install
   ```

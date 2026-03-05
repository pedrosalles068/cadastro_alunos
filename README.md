# 🎓 Sistema de Cadastro de Alunos

Aplicação completa para gerenciar cadastro de alunos com regras de negócio, validações rigorosas e banco de dados PostgreSQL.

## ✨ Features

- ✅ **27 Testes Unitários** com cobertura completa
- ✅ **5 Regras de Negócio** implementadas
- ✅ **Banco de Dados PostgreSQL** com TypeORM
- ✅ **API REST** completa (CRUD)
- ✅ **Validações** de todos os campos
- ✅ **Docker Compose** para fácil setup
- ✅ **Desafio Extra** - Email único

## 📋 Regras de Negócio

| Regra | Validação | 
|-------|-----------|
| **Nome** | Não vazio, mínimo 3 caracteres |
| **Idade** | Entre 16 e 100 anos |
| **Email** | Deve conter @ e ponto, único |
| **Nota** | Entre 0 e 10 |
| **Status** | >= 7 → Aprovado, < 7 → Reprovado |

## 🚀 Quick Start

### Opção 1: Docker Compose (Recomendado)

```bash
# Instalar dependências
npm install

# Iniciar PostgreSQL com Docker
docker-compose up -d

# Iniciar a aplicação
npm run start:dev

# Rodar testes
npm test
```

### Opção 2: PostgreSQL Local

```bash
# Instalar dependências
npm install

# Configurar .env com credenciais PostgreSQL
# Ver exemplo em .env.example

# Iniciar aplicação
npm run start:dev

# Rodar testes
npm test
```

## 📦 Instalação

```bash
# Clonar e entrar no diretório
git clone <repo>
cd cadastro_alunos

# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env
```

## 🗄️ Configuração do Banco

```bash
# Iniciar PostgreSQL com Docker
docker-compose up -d

# Ou instalar manualmente em: https://www.postgresql.org/download/
```

A tabela será criada automaticamente na primeira execução!

## 🧪 Testes

```bash
# Rodar todos os testes
npm test

# Rodar com cobertura
npm test:cov

# Modo watch (recarrega ao salvar)
npm test:watch
```

**Resultado:** 27 testes passando ✅

## 🌐 API Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/alunos/cadastro` | Cadastrar novo aluno |
| GET | `/alunos` | Listar todos os alunos |
| GET | `/alunos/:id` | Obter aluno por ID |
| PUT | `/alunos/:id` | Atualizar aluno |
| DELETE | `/alunos/:id` | Remover aluno |

## 📝 Exemplos de Uso

### Cadastrar Aluno
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "idade": 20,
    "email": "joao@email.com",
    "notaFinal": 8.5
  }'
```

**Response:**
```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 20,
  "email": "joao@email.com",
  "notaFinal": 8.5,
  "status": "Aprovado",
  "dataCadastro": "2026-03-05T10:30:00Z"
}
```

### Listar Alunos
```bash
curl http://localhost:3000/alunos
```

### Obter por ID
```bash
curl http://localhost:3000/alunos/1
```

### Atualizar
```bash
curl -X PUT http://localhost:3000/alunos/1 \
  -H "Content-Type: application/json" \
  -d '{"notaFinal": 9.5}'
```

### Remover
```bash
curl -X DELETE http://localhost:3000/alunos/1
```

## 📚 Documentação

- [IMPLEMENTACAO.md](IMPLEMENTACAO.md) - Detalhes técnicos do sistema
- [BANCO_DADOS.md](BANCO_DADOS.md) - Configuração e uso do PostgreSQL
- [ENTREGA.md](ENTREGA.md) - Resumo da entrega da atividade

## 🛠️ Stack Tecnológico

- **Runtime:** Node.js
- **Framework:** NestJS 11
- **Linguagem:** TypeScript
- **Banco:** PostgreSQL + TypeORM
- **Testes:** Jest
- **Containerização:** Docker & Docker Compose

## 📖 Comandos Disponíveis

```bash
# Desenvolvimento
npm run start:dev        # Modo watch
npm run start:debug      # Modo debug

# Produção
npm run build            # Compilar
npm run start:prod       # Iniciar compilado

# Testes
npm test                 # Rodar testes
npm test:watch           # Modo watch
npm test:cov             # Com cobertura

# Lint
npm run lint             # Verificar código
npm run format           # Formatar código

# Banco de Dados
docker-compose up -d     # Iniciar PostgreSQL + pgAdmin
docker-compose down      # Parar containers
```

## 🐳 Docker & Docker Compose

### Verificar Status
```bash
docker-compose ps
```

### Acessar pgAdmin (GUI do Postgres)
- URL: http://localhost:5050
- Email: admin@example.com
- Senha: admin

### Parar Serviços
```bash
docker-compose down
```

### Ver Logs
```bash
docker-compose logs postgres
```

## 📋 Estrutura do Projeto

```
src/
├── aluno/
│   ├── aluno.ts                  # Entidade (com TypeORM decorators)
│   ├── aluno.service.ts          # Serviço com validações
│   ├── aluno.service.spec.ts     # 27 testes unitários
│   ├── aluno.controller.ts       # API endpoints
│   └── aluno.module.ts           # Módulo
├── database.config.ts            # Configuração TypeORM
├── app.module.ts                 # Módulo raiz
├── main.ts                       # Entrada da aplicação
└── ...
.env                             # Variáveis de ambiente
.env.example                     # Exemplo de variáveis
docker-compose.yml               # Configuração Docker
```

## ⚙️ Variáveis de Ambiente

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=cadastro_alunos
DB_LOGGING=false
NODE_ENV=development
```

## 🤝 Contribuição

Este é um projeto de aprendizado. Sinta-se livre para modificar e melhorar!

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido como atividade de Testes Unitários em Sistema de Cadastro de Alunos.

---

**Status:** ✅ Completo e Testado

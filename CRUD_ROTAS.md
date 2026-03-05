# 📚 Sistema de Cadastro de Alunos - Rotas CRUD

## 📌 Base URL
```
http://localhost:3000
```

---

## 1️⃣ CREATE - Cadastrar Aluno

### Endpoint
```
POST /alunos/cadastro
```

### Headers
```
Content-Type: application/json
```

### Request Body
```json
{
  "nome": "João Silva",
  "idade": 20,
  "email": "joao@email.com",
  "notaFinal": 8.5
}
```

### Response (201 Created)
```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 20,
  "email": "joao@email.com",
  "notaFinal": 8.5,
  "status": "Aprovado",
  "dataCadastro": "2026-03-05T10:30:00.000Z"
}
```

### Erros Possíveis

#### Nome vazio (400)
```json
{
  "statusCode": 400,
  "message": "Nome não pode ser vazio",
  "error": "Bad Request"
}
```

#### Nome com menos de 3 caracteres (400)
```json
{
  "statusCode": 400,
  "message": "Nome deve ter pelo menos 3 caracteres",
  "error": "Bad Request"
}
```

#### Idade menor que 16 (400)
```json
{
  "statusCode": 400,
  "message": "Idade deve ser maior ou igual a 16",
  "error": "Bad Request"
}
```

#### Idade maior que 100 (400)
```json
{
  "statusCode": 400,
  "message": "Idade deve ser menor ou igual a 100",
  "error": "Bad Request"
}
```

#### Email sem @ (400)
```json
{
  "statusCode": 400,
  "message": "Email deve conter @",
  "error": "Bad Request"
}
```

#### Email sem ponto (400)
```json
{
  "statusCode": 400,
  "message": "Email deve conter ponto",
  "error": "Bad Request"
}
```

#### Nota menor que 0 (400)
```json
{
  "statusCode": 400,
  "message": "Nota não pode ser menor que 0",
  "error": "Bad Request"
}
```

#### Nota maior que 10 (400)
```json
{
  "statusCode": 400,
  "message": "Nota não pode ser maior que 10",
  "error": "Bad Request"
}
```

#### Email duplicado (400)
```json
{
  "statusCode": 400,
  "message": "Email já cadastrado",
  "error": "Bad Request"
}
```

---

## 2️⃣ READ - Listar Alunos

### Endpoint
```
GET /alunos
```

### Response (200 OK)
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "idade": 20,
    "email": "joao@email.com",
    "notaFinal": 8.5,
    "status": "Aprovado",
    "dataCadastro": "2026-03-05T10:30:00.000Z"
  },
  {
    "id": 2,
    "nome": "Maria Santos",
    "idade": 22,
    "email": "maria@email.com",
    "notaFinal": 6.5,
    "status": "Reprovado",
    "dataCadastro": "2026-03-05T10:35:00.000Z"
  }
]
```

### Response (200 OK - Lista Vazia)
```json
[]
```

---

## 3️⃣ READ - Obter Aluno por ID

### Endpoint
```
GET /alunos/:id
```

### Exemplo
```
GET /alunos/1
```

### Response (200 OK)
```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 20,
  "email": "joao@email.com",
  "notaFinal": 8.5,
  "status": "Aprovado",
  "dataCadastro": "2026-03-05T10:30:00.000Z"
}
```

### Response (404 Not Found)
```json
{
  "statusCode": 404,
  "message": "Aluno não encontrado",
  "error": "Not Found"
}
```

---

## 4️⃣ UPDATE - Atualizar Aluno

### Endpoint
```
PUT /alunos/:id
```

### Exemplo
```
PUT /alunos/1
```

### Headers
```
Content-Type: application/json
```

### Request Body (Todos os campos são opcionais)
```json
{
  "nome": "João Silva Santos",
  "idade": 21,
  "email": "joao.silva@email.com",
  "notaFinal": 9.0
}
```

### Response (200 OK)
```json
{
  "id": 1,
  "nome": "João Silva Santos",
  "idade": 21,
  "email": "joao.silva@email.com",
  "notaFinal": 9.0,
  "status": "Aprovado",
  "dataCadastro": "2026-03-05T10:30:00.000Z",
  "dataAtualizacao": "2026-03-05T11:00:00.000Z"
}
```

### Response (404 Not Found)
```json
{
  "statusCode": 404,
  "message": "Aluno não encontrado",
  "error": "Not Found"
}
```

### Erros de Validação
Mesmos erros do CREATE, quando aplicáveis.

---

## 5️⃣ DELETE - Deletar Aluno

### Endpoint
```
DELETE /alunos/:id
```

### Exemplo
```
DELETE /alunos/1
```

### Response (200 OK)
```json
{
  "message": "Aluno deletado com sucesso",
  "id": 1
}
```

### Response (404 Not Found)
```json
{
  "statusCode": 404,
  "message": "Aluno não encontrado",
  "error": "Not Found"
}
```

---

## 📊 Exemplos de Uso com cURL

### 1. Criar Aluno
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

### 2. Listar Todos os Alunos
```bash
curl -X GET http://localhost:3000/alunos
```

### 3. Obter Aluno por ID
```bash
curl -X GET http://localhost:3000/alunos/1
```

### 4. Atualizar Aluno
```bash
curl -X PUT http://localhost:3000/alunos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "notaFinal": 9.0
  }'
```

### 5. Deletar Aluno
```bash
curl -X DELETE http://localhost:3000/alunos/1
```

---

## 🔍 Exemplos com Postman

### Importar Collection
Use o botão "Import" no Postman e cole os JSONs abaixo:

#### Create Request
```json
{
  "name": "Cadastrar Aluno",
  "request": {
    "method": "POST",
    "header": [
      {
        "key": "Content-Type",
        "value": "application/json"
      }
    ],
    "body": {
      "mode": "raw",
      "raw": "{\n  \"nome\": \"João Silva\",\n  \"idade\": 20,\n  \"email\": \"joao@email.com\",\n  \"notaFinal\": 8.5\n}"
    },
    "url": {
      "raw": "http://localhost:3000/alunos/cadastro",
      "protocol": "http",
      "host": ["localhost"],
      "port": "3000",
      "path": ["alunos", "cadastro"]
    }
  }
}
```

---

## 📋 Cenários de Teste

### ✅ Teste 1: Cadastro Válido
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Pedro Costa",
    "idade": 25,
    "email": "pedro@email.com",
    "notaFinal": 7.0
  }'
```

**Esperado:** Status 201, aluno criado com status "Aprovado"

---

### ❌ Teste 2: Nome Vazio
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "",
    "idade": 25,
    "email": "pedro@email.com",
    "notaFinal": 7.0
  }'
```

**Esperado:** Status 400, mensagem "Nome não pode ser vazio"

---

### ❌ Teste 3: Nome Curto
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Jo",
    "idade": 25,
    "email": "pedro@email.com",
    "notaFinal": 7.0
  }'
```

**Esperado:** Status 400, mensagem "Nome deve ter pelo menos 3 caracteres"

---

### ❌ Teste 4: Idade Inválida
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Ana Silva",
    "idade": 15,
    "email": "ana@email.com",
    "notaFinal": 8.0
  }'
```

**Esperado:** Status 400, mensagem "Idade deve ser maior ou igual a 16"

---

### ❌ Teste 5: Email Inválido (sem @)
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Carlos Lima",
    "idade": 22,
    "email": "carlosemail.com",
    "notaFinal": 6.5
  }'
```

**Esperado:** Status 400, mensagem "Email deve conter @"

---

### ❌ Teste 6: Nota Inválida
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Lucia Ferreira",
    "idade": 23,
    "email": "lucia@email.com",
    "notaFinal": 10.5
  }'
```

**Esperado:** Status 400, mensagem "Nota não pode ser maior que 10"

---

### ❌ Teste 7: Email Duplicado
```bash
# Primeiro cadastro
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Roberto Silva",
    "idade": 24,
    "email": "roberto@email.com",
    "notaFinal": 7.5
  }'

# Tentativa de cadastro com mesmo email
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Outro Nome",
    "idade": 20,
    "email": "roberto@email.com",
    "notaFinal": 8.0
  }'
```

**Esperado:** 
- Primeiro: Status 201, aluno criado
- Segundo: Status 400, mensagem "Email já cadastrado"

---

### ✅ Teste 8: Status Aprovado (nota >= 7)
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Aprovado Silva",
    "idade": 19,
    "email": "aprovado@email.com",
    "notaFinal": 7.0
  }'
```

**Esperado:** Status "Aprovado"

---

### ✅ Teste 9: Status Reprovado (nota < 7)
```bash
curl -X POST http://localhost:3000/alunos/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Reprovado Silva",
    "idade": 18,
    "email": "reprovado@email.com",
    "notaFinal": 6.9
  }'
```

**Esperado:** Status "Reprovado"

---

### ✅ Teste 10: Listar Todos os Alunos
```bash
curl -X GET http://localhost:3000/alunos
```

**Esperado:** Array com todos os alunos cadastrados

---

## 🚀 Como Testar Localmente

### 1. Iniciar o Servidor
```bash
npm run start:dev
```

### 2. Em outro terminal, fazer requisições
```bash
# Testar com cURL
curl -X GET http://localhost:3000/alunos

# Ou usar Postman, Insomnia ou outro cliente HTTP
```

### 3. Verificar banco de dados
```bash
# Conectar ao PostgreSQL
psql -U postgres -d cadastro_alunos

# Listar tabelas
\dt

# Verificar dados
SELECT * FROM aluno;
```

---

## 📝 Resumo das Rotas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/alunos/cadastro` | Criar novo aluno |
| GET | `/alunos` | Listar todos os alunos |
| GET | `/alunos/:id` | Obter aluno por ID |
| PUT | `/alunos/:id` | Atualizar aluno |
| DELETE | `/alunos/:id` | Deletar aluno |

---

## ⚠️ Status HTTP

| Código | Descrição |
|--------|-----------|
| 200 | OK - Sucesso na leitura/atualização/deleção |
| 201 | Created - Recurso criado com sucesso |
| 400 | Bad Request - Validação falhou |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro no servidor |

---

## 💡 Dicas de Teste

1. **Use Postman ou Insomnia** para visualizar respostas formatadas
2. **Copie os JSONs de exemplo** para suas requisições
3. **Teste os erros de validação** para confirmar o sistema
4. **Verifique os IDs retornados** para usar em GET/PUT/DELETE
5. **Lembre-se:** O banco de dados persiste os dados entre requisições


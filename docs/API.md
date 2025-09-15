# 📡 Documentação da API - CREvents

Documentação completa dos endpoints da API REST do sistema CREvents.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Autenticação](#autenticação)
- [Endpoints de Eventos](#endpoints-de-eventos)
- [Endpoints de Relatórios](#endpoints-de-relatórios)
- [Endpoints do Sistema](#endpoints-do-sistema)
- [Códigos de Status](#códigos-de-status)
- [Exemplos de Uso](#exemplos-de-uso)

## 🌐 Visão Geral

A API do CREvents segue os padrões REST e retorna dados em formato JSON.

**Base URL**: `http://localhost:3000/api`

**Content-Type**: `application/json`

## 🔐 Autenticação

Atualmente, a API não requer autenticação. Em versões futuras, será implementado JWT.

## 🎪 Endpoints de Eventos

### GET /events
Lista todos os eventos ordenados por data.

**Resposta**:
\`\`\`json
[
  {
    "id": 1,
    "nome": "Casamento Silva & Santos",
    "local": "Salão Nobre",
    "data": "2024-02-15T18:00:00.000Z",
    "valor": 15000.00,
    "gastos": 8000.00,
    "funcionarios": 4,
    "estrutura": "G",
    "observacoes": "Decoração em tons de rosa e dourado",
    "status": "pendente",
    "created_at": "2024-01-10T10:00:00.000Z",
    "updated_at": "2024-01-10T10:00:00.000Z"
  }
]
\`\`\`

### POST /events
Cria um novo evento.

**Body**:
\`\`\`json
{
  "nome": "Aniversário 50 anos",
  "local": "Chácara Bela Vista",
  "data": "2024-03-20T19:00:00.000Z",
  "valor": 8000.00,
  "gastos": 4500.00,
  "funcionarios": 3,
  "estrutura": "M",
  "observacoes": "Tema retrô anos 70",
  "status": "pendente"
}
\`\`\`

**Resposta** (201):
\`\`\`json
{
  "id": 6,
  "nome": "Aniversário 50 anos",
  "local": "Chácara Bela Vista",
  "data": "2024-03-20T19:00:00.000Z",
  "valor": 8000.00,
  "gastos": 4500.00,
  "funcionarios": 3,
  "estrutura": "M",
  "observacoes": "Tema retrô anos 70",
  "status": "pendente",
  "created_at": "2024-01-15T14:30:00.000Z",
  "updated_at": "2024-01-15T14:30:00.000Z"
}
\`\`\`

### GET /events/[id]
Busca um evento específico por ID.

**Parâmetros**:
- `id` (number): ID do evento

**Resposta** (200):
\`\`\`json
{
  "id": 1,
  "nome": "Casamento Silva & Santos",
  "local": "Salão Nobre",
  "data": "2024-02-15T18:00:00.000Z",
  "valor": 15000.00,
  "gastos": 8000.00,
  "funcionarios": 4,
  "estrutura": "G",
  "observacoes": "Decoração em tons de rosa e dourado",
  "status": "pendente",
  "created_at": "2024-01-10T10:00:00.000Z",
  "updated_at": "2024-01-10T10:00:00.000Z"
}
\`\`\`

**Resposta** (404):
\`\`\`json
{
  "error": "Evento não encontrado"
}
\`\`\`

### PUT /events/[id]
Atualiza um evento existente.

**Parâmetros**:
- `id` (number): ID do evento

**Body**:
\`\`\`json
{
  "nome": "Casamento Silva & Santos - ATUALIZADO",
  "local": "Salão Premium",
  "data": "2024-02-15T18:00:00.000Z",
  "valor": 18000.00,
  "gastos": 9000.00,
  "funcionarios": 5,
  "estrutura": "XL",
  "observacoes": "Decoração premium em tons de rosa e dourado",
  "status": "concluido"
}
\`\`\`

**Resposta** (200):
\`\`\`json
{
  "id": 1,
  "nome": "Casamento Silva & Santos - ATUALIZADO",
  "local": "Salão Premium",
  "data": "2024-02-15T18:00:00.000Z",
  "valor": 18000.00,
  "gastos": 9000.00,
  "funcionarios": 5,
  "estrutura": "XL",
  "observacoes": "Decoração premium em tons de rosa e dourado",
  "status": "concluido",
  "created_at": "2024-01-10T10:00:00.000Z",
  "updated_at": "2024-01-15T16:45:00.000Z"
}
\`\`\`

### DELETE /events/[id]
Deleta um evento.

**Parâmetros**:
- `id` (number): ID do evento

**Resposta** (200):
\`\`\`json
{
  "message": "Evento deletado com sucesso"
}
\`\`\`

**Resposta** (404):
\`\`\`json
{
  "error": "Evento não encontrado"
}
\`\`\`

### GET /events/status/[status]
Busca eventos por status.

**Parâmetros**:
- `status` (string): `pendente`, `concluido`, ou `cancelado`

**Resposta** (200):
\`\`\`json
[
  {
    "id": 1,
    "nome": "Casamento Silva & Santos",
    "status": "pendente",
    // ... outros campos
  }
]
\`\`\`

**Resposta** (400):
\`\`\`json
{
  "error": "Status inválido. Use: pendente, concluido ou cancelado"
}
\`\`\`

## 📊 Endpoints de Relatórios

### GET /reports/monthly
Gera relatório mensal com métricas e eventos.

**Query Parameters**:
- `month` (number): Mês (1-12)
- `year` (number): Ano (ex: 2024)

**Exemplo**: `/api/reports/monthly?month=2&year=2024`

**Resposta** (200):
\`\`\`json
{
  "report": {
    "receitaTotal": 45000.00,
    "gastosTotal": 23000.00,
    "eventosRealizados": 3,
    "margemLucro": 48.89,
    "mes": "Fevereiro",
    "ano": 2024
  },
  "events": [
    {
      "id": 1,
      "nome": "Casamento Silva & Santos",
      "data": "2024-02-15T18:00:00.000Z",
      "valor": 15000.00,
      "gastos": 8000.00,
      "status": "concluido"
      // ... outros campos
    }
  ]
}
\`\`\`

**Resposta** (400):
\`\`\`json
{
  "error": "Parâmetros obrigatórios: month e year"
}
\`\`\`

## 🔧 Endpoints do Sistema

### GET /health
Verifica o status do sistema e conexão com banco.

**Resposta** (200):
\`\`\`json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "connected",
  "version": "1.0.0"
}
\`\`\`

**Resposta** (500):
\`\`\`json
{
  "status": "error",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "disconnected",
  "error": "Falha na verificação de saúde"
}
\`\`\`

## 📋 Códigos de Status

| Código | Descrição |
|--------|-----------|
| 200 | OK - Sucesso |
| 201 | Created - Recurso criado |
| 400 | Bad Request - Dados inválidos |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro interno |

## 🔍 Exemplos de Uso

### JavaScript/Fetch

#### Buscar todos os eventos
\`\`\`javascript
const response = await fetch('/api/events');
const events = await response.json();
console.log(events);
\`\`\`

#### Criar novo evento
\`\`\`javascript
const newEvent = {
  nome: "Festa de Formatura",
  local: "Centro de Convenções",
  data: "2024-06-15T20:00:00.000Z",
  valor: 12000,
  gastos: 6000,
  funcionarios: 3,
  estrutura: "M",
  observacoes: "Formatura de Engenharia",
  status: "pendente"
};

const response = await fetch('/api/events', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(newEvent),
});

const createdEvent = await response.json();
console.log(createdEvent);
\`\`\`

#### Atualizar evento
\`\`\`javascript
const updatedData = {
  nome: "Festa de Formatura - CONFIRMADA",
  status: "concluido"
};

const response = await fetch('/api/events/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(updatedData),
});

const updatedEvent = await response.json();
console.log(updatedEvent);
\`\`\`

#### Deletar evento
\`\`\`javascript
const response = await fetch('/api/events/1', {
  method: 'DELETE',
});

const result = await response.json();
console.log(result.message);
\`\`\`

#### Buscar relatório mensal
\`\`\`javascript
const month = 2;
const year = 2024;

const response = await fetch(`/api/reports/monthly?month=${month}&year=${year}`);
const reportData = await response.json();

console.log('Receita Total:', reportData.report.receitaTotal);
console.log('Eventos:', reportData.events.length);
\`\`\`

### cURL

#### Buscar eventos por status
\`\`\`bash
curl -X GET "http://localhost:3000/api/events/status/pendente" \
  -H "Content-Type: application/json"
\`\`\`

#### Criar evento
\`\`\`bash
curl -X POST "http://localhost:3000/api/events" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Aniversário 30 anos",
    "local": "Restaurante Bella Vista",
    "data": "2024-04-10T19:30:00.000Z",
    "valor": 5000,
    "gastos": 2500,
    "funcionarios": 2,
    "estrutura": "P",
    "observacoes": "Jantar íntimo",
    "status": "pendente"
  }'
\`\`\`

#### Health check
\`\`\`bash
curl -X GET "http://localhost:3000/api/health"
\`\`\`

### Python/Requests

\`\`\`python
import requests
import json

# Base URL
BASE_URL = "http://localhost:3000/api"

# Buscar todos os eventos
response = requests.get(f"{BASE_URL}/events")
events = response.json()
print(f"Total de eventos: {len(events)}")

# Criar novo evento
new_event = {
    "nome": "Workshop de Tecnologia",
    "local": "Centro de Inovação",
    "data": "2024-05-20T14:00:00.000Z",
    "valor": 3000,
    "gastos": 1200,
    "funcionarios": 2,
    "estrutura": "P",
    "observacoes": "Workshop sobre IA",
    "status": "pendente"
}

response = requests.post(
    f"{BASE_URL}/events",
    headers={"Content-Type": "application/json"},
    data=json.dumps(new_event)
)

created_event = response.json()
print(f"Evento criado com ID: {created_event['id']}")

# Relatório mensal
response = requests.get(f"{BASE_URL}/reports/monthly?month=3&year=2024")
report = response.json()
print(f"Receita do mês: R$ {report['report']['receitaTotal']}")
\`\`\`

## 🚨 Tratamento de Erros

### Estrutura de Erro Padrão
\`\`\`json
{
  "error": "Mensagem de erro descritiva",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
\`\`\`

### Erros Comuns

#### Validação de Dados
\`\`\`json
{
  "error": "Campo obrigatório: nome",
  "code": "VALIDATION_ERROR"
}
\`\`\`

#### Recurso Não Encontrado
\`\`\`json
{
  "error": "Evento não encontrado",
  "code": "NOT_FOUND"
}
\`\`\`

#### Erro de Banco de Dados
\`\`\`json
{
  "error": "Erro interno do servidor",
  "code": "DATABASE_ERROR"
}
\`\`\`

---

**API documentada com ❤️ para o sistema CREvents**

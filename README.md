# CREvents - Sistema de Gerenciamento de Eventos

Sistema completo para gerenciamento de eventos corporativos, desenvolvido com Next.js 14, TypeScript e MySQL.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Configuração](#instalação-e-configuração)
- [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Endpoints](#api-endpoints)
- [Componentes Principais](#componentes-principais)
- [Troubleshooting](#troubleshooting)

## 🎯 Visão Geral

O CREvents é um sistema de CRM especializado em gerenciamento de eventos, permitindo controle completo sobre:

- **Gestão de Eventos**: Criação, edição e acompanhamento de eventos
- **Controle Financeiro**: Receitas, gastos e margem de lucro
- **Relatórios Mensais**: Análises detalhadas com gráficos interativos
- **Calendário Visual**: Visualização cronológica dos eventos
- **Status de Eventos**: Controle de pendentes, concluídos e cancelados

## ✨ Funcionalidades

### 🎪 Gestão de Eventos
- ✅ Criar novos eventos com informações completas
- ✅ Editar eventos existentes
- ✅ Excluir eventos
- ✅ Controle de status (Pendente, Concluído, Cancelado)
- ✅ Categorização por estrutura (P, M, G, XL)
- ✅ Controle de funcionários (1-5)
- ✅ Observações personalizadas

### 💰 Controle Financeiro
- ✅ Registro de valores e gastos
- ✅ Cálculo automático de lucro
- ✅ Margem de lucro percentual
- ✅ Relatórios financeiros mensais e anuais

### 📊 Relatórios e Analytics
- ✅ Gráficos de receita vs gastos
- ✅ Distribuição financeira (pizza)
- ✅ Status dos eventos por mês
- ✅ Comparação mensal com percentuais
- ✅ Resumo anual consolidado

### 📅 Calendário
- ✅ Visualização semanal
- ✅ Próximos eventos destacados
- ✅ Navegação por períodos

## 🛠 Tecnologias Utilizadas

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **shadcn/ui** - Componentes UI acessíveis
- **Recharts** - Gráficos e visualizações
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Sonner** - Notificações toast

### Backend
- **Next.js API Routes** - Endpoints REST
- **MySQL 8.0+** - Banco de dados relacional
- **mysql2** - Driver MySQL para Node.js

### Desenvolvimento
- **ESLint** - Linting de código
- **Prettier** - Formatação de código
- **TypeScript** - Verificação de tipos

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18.0 ou superior
- **npm** ou **yarn**
- **MySQL** 8.0 ou superior
- **MySQL Workbench** (recomendado para gerenciar o banco)

## 🚀 Instalação e Configuração

### 1. Clone o Repositório

\`\`\`bash
git clone <url-do-repositorio>
cd crevents-system
\`\`\`

### 2. Instale as Dependências

\`\`\`bash
npm install
# ou
yarn install
\`\`\`

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

\`\`\`env
# Configuração do Banco MySQL Local
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=CREvents

# URL de conexão completa (alternativa)
DATABASE_URL=mysql://root:sua_senha@127.0.0.1:3306/CREvents
\`\`\`

**⚠️ Importante**: Substitua `sua_senha_aqui` pela senha real do seu MySQL.

## 🗄️ Configuração do Banco de Dados

### 1. Criar o Banco de Dados

Abra o MySQL Workbench e execute o script localizado em `database/schema.sql`:

\`\`\`sql
-- Criar database se não existir
CREATE DATABASE IF NOT EXISTS CREvents;
USE CREvents;

-- Executar todo o conteúdo do arquivo schema.sql
\`\`\`

### 2. Verificar a Instalação

O script criará:
- ✅ Tabela `eventos` com todos os campos necessários
- ✅ 5 eventos de exemplo para teste
- ✅ Índices e constraints apropriados

### 3. Testar Conexão

Execute o endpoint de saúde para verificar a conexão:

\`\`\`bash
curl http://localhost:3000/api/health
\`\`\`

Resposta esperada:
\`\`\`json
{
  "status": "ok",
  "timestamp": "2024-02-15T10:30:00.000Z",
  "database": "connected",
  "version": "1.0.0"
}
\`\`\`

## ▶️ Como Executar

### Desenvolvimento

\`\`\`bash
npm run dev
# ou
yarn dev
\`\`\`

O sistema estará disponível em: `http://localhost:3000`

### Produção

\`\`\`bash
npm run build
npm start
# ou
yarn build
yarn start
\`\`\`

## 📁 Estrutura do Projeto

\`\`\`
crevents-system/
├── app/                          # App Router do Next.js 14
│   ├── api/                      # API Routes
│   │   ├── events/              # CRUD de eventos
│   │   │   ├── route.ts         # GET, POST /api/events
│   │   │   ├── [id]/route.ts    # GET, PUT, DELETE /api/events/[id]
│   │   │   └── status/[status]/ # GET /api/events/status/[status]
│   │   ├── reports/             # Relatórios
│   │   │   └── monthly/route.ts # GET /api/reports/monthly
│   │   └── health/route.ts      # Health check
│   ├── globals.css              # Estilos globais
│   ├── layout.tsx               # Layout raiz
│   └── page.tsx                 # Página principal
├── components/                   # Componentes React
│   ├── calendar/                # Componentes do calendário
│   │   └── weekly-calendar.tsx
│   ├── events/                  # Componentes de eventos
│   │   ├── event-card.tsx       # Card individual do evento
│   │   ├── event-form.tsx       # Formulário de evento
│   │   └── event-queue.tsx      # Lista de eventos
│   ├── layout/                  # Componentes de layout
│   │   └── sidebar.tsx          # Barra lateral de navegação
│   ├── reports/                 # Componentes de relatórios
│   │   └── monthly-reports.tsx  # Relatórios mensais
│   └── ui/                      # Componentes UI (shadcn/ui)
├── database/                    # Scripts do banco
│   └── schema.sql               # Schema MySQL
├── lib/                         # Utilitários e configurações
│   ├── hooks/                   # Custom hooks
│   │   ├── use-events.ts        # Hook para eventos
│   │   └── use-reports.ts       # Hook para relatórios
│   ├── services/                # Camada de serviços
│   │   └── event-service.ts     # Serviços de eventos
│   ├── utils/                   # Funções utilitárias
│   │   └── event-utils.ts       # Utilitários de eventos
│   ├── database.ts              # Configuração MySQL
│   └── types.ts                 # Definições TypeScript
├── .env.local                   # Variáveis de ambiente (criar)
├── package.json                 # Dependências do projeto
└── README.md                    # Esta documentação
\`\`\`

## 🔌 API Endpoints

### Eventos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/events` | Lista todos os eventos |
| `POST` | `/api/events` | Cria um novo evento |
| `GET` | `/api/events/[id]` | Busca evento por ID |
| `PUT` | `/api/events/[id]` | Atualiza evento |
| `DELETE` | `/api/events/[id]` | Deleta evento |
| `GET` | `/api/events/status/[status]` | Busca por status |

### Relatórios

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/reports/monthly?month=1&year=2024` | Relatório mensal |

### Sistema

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/health` | Status do sistema |

### Exemplos de Uso da API

#### Criar Evento
\`\`\`bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Casamento Silva",
    "local": "Salão Nobre",
    "data": "2024-03-15T18:00:00.000Z",
    "valor": 15000,
    "gastos": 8000,
    "funcionarios": 4,
    "estrutura": "G",
    "observacoes": "Decoração em tons de rosa",
    "status": "pendente"
  }'
\`\`\`

#### Buscar Eventos por Status
\`\`\`bash
curl http://localhost:3000/api/events/status/pendente
\`\`\`

#### Relatório Mensal
\`\`\`bash
curl "http://localhost:3000/api/reports/monthly?month=2&year=2024"
\`\`\`

## 🧩 Componentes Principais

### EventQueue
Componente principal que exibe a lista de eventos ordenados cronologicamente.

**Localização**: `components/events/event-queue.tsx`

**Funcionalidades**:
- Lista todos os eventos
- Destaque do próximo evento
- Ações de editar/deletar

### EventCard
Card individual que exibe informações de um evento.

**Localização**: `components/events/event-card.tsx`

**Funcionalidades**:
- Exibição de dados do evento
- Status colorido
- Cálculo de lucro
- Botões de ação

### EventForm
Formulário para criar/editar eventos.

**Localização**: `components/events/event-form.tsx`

**Funcionalidades**:
- Validação com Zod
- Campos obrigatórios
- Seleção de estrutura
- Controle de funcionários

### MonthlyReports
Componente de relatórios com gráficos e métricas.

**Localização**: `components/reports/monthly-reports.tsx`

**Funcionalidades**:
- Gráficos interativos
- KPIs financeiros
- Navegação mensal
- Comparações percentuais

### WeeklyCalendar
Visualização em calendário dos eventos.

**Localização**: `components/calendar/weekly-calendar.tsx`

**Funcionalidades**:
- Visualização semanal
- Navegação por períodos
- Eventos destacados

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Erro de Conexão com MySQL

**Sintoma**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Soluções**:
- Verifique se o MySQL está rodando: `sudo systemctl status mysql`
- Confirme a porta: `SHOW VARIABLES LIKE 'port';`
- Teste a conexão: `mysql -u root -p`

#### 2. Erro de Autenticação

**Sintoma**: `ER_ACCESS_DENIED_ERROR: Access denied for user 'root'@'localhost'`

**Soluções**:
- Verifique a senha no `.env.local`
- Teste login manual: `mysql -u root -p`
- Recrie o usuário se necessário

#### 3. Banco de Dados Não Encontrado

**Sintoma**: `ER_BAD_DB_ERROR: Unknown database 'CREvents'`

**Soluções**:
- Execute o script `database/schema.sql`
- Verifique se o banco foi criado: `SHOW DATABASES;`

#### 4. Tabela Não Encontrada

**Sintoma**: `ER_NO_SUCH_TABLE: Table 'CREvents.eventos' doesn't exist`

**Soluções**:
- Execute todo o conteúdo do `schema.sql`
- Verifique as tabelas: `USE CREvents; SHOW TABLES;`

#### 5. Erro de Dependências

**Sintoma**: Erros durante `npm install`

**Soluções**:
- Limpe o cache: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json`
- Execute `npm install` novamente

### Logs de Debug

Para ativar logs detalhados, adicione no `.env.local`:

\`\`\`env
NODE_ENV=development
DEBUG=true
\`\`\`

### Verificação do Sistema

Execute o health check para verificar o status:

\`\`\`bash
curl http://localhost:3000/api/health
\`\`\`

### Comandos Úteis MySQL

\`\`\`sql
-- Verificar conexões ativas
SHOW PROCESSLIST;

-- Verificar status do servidor
SHOW STATUS;

-- Verificar variáveis de configuração
SHOW VARIABLES LIKE '%port%';

-- Verificar usuários
SELECT User, Host FROM mysql.user;

-- Verificar permissões
SHOW GRANTS FOR 'root'@'localhost';
\`\`\`

## 📞 Suporte

Para problemas ou dúvidas:

1. Verifique a seção [Troubleshooting](#troubleshooting)
2. Consulte os logs do sistema
3. Teste a conexão com o banco
4. Verifique as variáveis de ambiente

## 📄 Licença

Este projeto é proprietário e confidencial.

---

**Desenvolvido com ❤️ usando Next.js 14 e MySQL**
